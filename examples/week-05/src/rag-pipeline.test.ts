/**
 * 这个文件是规格说明书，不要改它。
 *
 * 每个 describe 对应第 5 周的一条验收标准。全绿即通关。
 */
import { describe, expect, it } from "vitest";
import type { SourceDocument } from "#impl";
import {
  contentHash,
  createChunkStore,
  packContext,
  splitText,
} from "#impl";

const doc = (over: Partial<SourceDocument> = {}): SourceDocument => ({
  documentId: "doc-1",
  tenantId: "tenant-a",
  text: "abcdefghij",
  sourceUrl: "https://example.com/doc-1",
  ...over,
});

const opts = { size: 4 };

describe("验收：同一文件重复上传不会重复索引", () => {
  it("同样的内容得到同样的哈希", () => {
    expect(contentHash("hello")).toBe(contentHash("hello"));
  });

  it("不同内容得到不同的哈希", () => {
    expect(contentHash("hello")).not.toBe(contentHash("hello!"));
  });

  it("第二次上传同一份内容会被短路", () => {
    const store = createChunkStore();
    const first = store.ingest(doc(), opts);
    const second = store.ingest(doc(), opts);

    expect(first.skipped).toBe(false);
    expect(first.chunks.length).toBeGreaterThan(0);
    expect(second.skipped).toBe(true);
    expect(second.chunks).toHaveLength(0);
  });

  it("短路时 Chunk 总数不变，不会翻倍", () => {
    const store = createChunkStore();
    store.ingest(doc(), opts);
    const sizeAfterFirst = store.size();
    store.ingest(doc(), opts);
    expect(store.size()).toBe(sizeAfterFirst);
  });
});

describe("验收：文件更新可增量重建", () => {
  it("内容变了会重新索引", () => {
    const store = createChunkStore();
    store.ingest(doc(), opts);
    const result = store.ingest(doc({ text: "完全不同的新内容" }), opts);

    expect(result.skipped).toBe(false);
    expect(result.chunks.length).toBeGreaterThan(0);
  });

  it("重建后不能新旧 Chunk 并存", () => {
    const store = createChunkStore();
    store.ingest(doc({ text: "aaaaaaaaaaaaaaaa" }), opts);
    store.ingest(doc({ text: "bb" }), opts);

    const all = store.listByTenant("tenant-a");
    expect(all.every((c) => c.text.includes("b"))).toBe(true);
    expect(store.size()).toBe(all.length);
  });
});

describe("验收：每个 Chunk 可追溯原文", () => {
  it("Chunk 带 documentId、chunkIndex 和 sourceUrl", () => {
    const store = createChunkStore();
    const { chunks } = store.ingest(doc(), opts);

    for (const [i, chunk] of chunks.entries()) {
      expect(chunk.documentId).toBe("doc-1");
      expect(chunk.chunkIndex).toBe(i);
      expect(chunk.sourceUrl).toBe("https://example.com/doc-1");
    }
  });

  it("Chunk 带 contentHash，能判断它属于哪一版文档", () => {
    const store = createChunkStore();
    const { chunks } = store.ingest(doc(), opts);
    const expected = contentHash("abcdefghij");
    expect(chunks.every((c) => c.contentHash === expected)).toBe(true);
  });

  it("Chunk id 在同一份文档内不重复", () => {
    const store = createChunkStore();
    const { chunks } = store.ingest(doc(), opts);
    expect(new Set(chunks.map((c) => c.id)).size).toBe(chunks.length);
  });
});

describe("验收：租户之间数据隔离", () => {
  it("listByTenant 只返回本租户的 Chunk", () => {
    const store = createChunkStore();
    store.ingest(doc({ documentId: "d-a", tenantId: "tenant-a" }), opts);
    store.ingest(doc({ documentId: "d-b", tenantId: "tenant-b" }), opts);

    const a = store.listByTenant("tenant-a");
    expect(a.length).toBeGreaterThan(0);
    expect(a.every((c) => c.tenantId === "tenant-a")).toBe(true);
  });

  it("每个 Chunk 都带 tenantId，少一个都不行", () => {
    const store = createChunkStore();
    const { chunks } = store.ingest(doc(), opts);
    expect(chunks.every((c) => c.tenantId === "tenant-a")).toBe(true);
  });
});

describe("验收：删除文件同步删除 Chunk", () => {
  it("删除后 listByTenant 查不到", () => {
    const store = createChunkStore();
    store.ingest(doc(), opts);
    store.deleteDocument("doc-1");
    expect(store.listByTenant("tenant-a")).toHaveLength(0);
  });

  it("deleteDocument 返回删掉的数量", () => {
    const store = createChunkStore();
    const { chunks } = store.ingest(doc(), opts);
    expect(store.deleteDocument("doc-1")).toBe(chunks.length);
  });

  it("删除一份文档不影响另一份", () => {
    const store = createChunkStore();
    store.ingest(doc({ documentId: "d-1" }), opts);
    store.ingest(doc({ documentId: "d-2" }), opts);
    store.deleteDocument("d-1");

    const left = store.listByTenant("tenant-a");
    expect(left.length).toBeGreaterThan(0);
    expect(left.every((c) => c.documentId === "d-2")).toBe(true);
  });

  it("删干净之后再上传同一份文档，不会被去重短路", () => {
    // 删除必须连 contentHash 记录一起清掉，
    // 只删 Chunk 不删记录的话，用户删完再传会发现传不进去
    const store = createChunkStore();
    store.ingest(doc(), opts);
    store.deleteDocument("doc-1");
    const again = store.ingest(doc(), opts);

    expect(again.skipped).toBe(false);
    expect(again.chunks.length).toBeGreaterThan(0);
  });
});

describe("验收：切分行为正确", () => {
  it("按 size 切分，最后一段保留", () => {
    expect(splitText("abcdefghij", { size: 4 })).toEqual(["abcd", "efgh", "ij"]);
  });

  it("overlap 生效", () => {
    expect(splitText("abcdefgh", { size: 4, overlap: 2 })).toEqual([
      "abcd",
      "cdef",
      "efgh",
    ]);
  });

  it("空文本返回空数组", () => {
    expect(splitText("", { size: 4 })).toEqual([]);
  });

  it("文本比 size 短时返回一段", () => {
    expect(splitText("ab", { size: 4 })).toEqual(["ab"]);
  });

  it("overlap 大于等于 size 时抛错，不能死循环", () => {
    // 断言具体消息而不是「抛了错」，否则 stub 里的 TODO Error 也能让这条假绿
    expect(() => splitText("abcdef", { size: 4, overlap: 4 })).toThrow(
      /overlap/i,
    );
  });
});

describe("验收：上下文预算裁剪", () => {
  const items = [
    { priority: 1, tokens: 30, text: "低" },
    { priority: 9, tokens: 50, text: "高" },
    { priority: 5, tokens: 20, text: "中" },
  ];

  it("按 priority 从高到低装", () => {
    const result = packContext(items, 100);
    expect(result.items.map((i) => i.text)).toEqual(["高", "中", "低"]);
    expect(result.tokensUsed).toBe(100);
    expect(result.dropped).toBe(0);
  });

  it("装不下的被丢掉", () => {
    const result = packContext(items, 70);
    expect(result.items.map((i) => i.text)).toEqual(["高", "中"]);
    expect(result.tokensUsed).toBe(70);
    expect(result.dropped).toBe(1);
  });

  it("遇到装不下的要继续看后面有没有更小的能装进去", () => {
    // 预算 60：高(50) 装下，中(20) 装不下，但低(30)？也装不下。
    // 换个数据更清楚：预算 55，高(50)装下，中(20)装不下，小(5)要能装进去
    const withSmall = [
      { priority: 9, tokens: 50, text: "高" },
      { priority: 5, tokens: 20, text: "中" },
      { priority: 1, tokens: 5, text: "小" },
    ];
    const result = packContext(withSmall, 55);
    expect(result.items.map((i) => i.text)).toEqual(["高", "小"]);
    expect(result.tokensUsed).toBe(55);
    expect(result.dropped).toBe(1);
  });

  it("同 priority 时保持输入顺序", () => {
    const same = [
      { priority: 5, tokens: 10, text: "先" },
      { priority: 5, tokens: 10, text: "后" },
    ];
    expect(packContext(same, 100).items.map((i) => i.text)).toEqual([
      "先",
      "后",
    ]);
  });

  it("预算为 0 时全丢", () => {
    const result = packContext(items, 0);
    expect(result.items).toHaveLength(0);
    expect(result.dropped).toBe(3);
  });
});
