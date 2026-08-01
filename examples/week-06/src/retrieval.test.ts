/**
 * 这个文件是规格说明书，不要改它。
 *
 * 每个 describe 对应第 6 周的一条验收标准。全绿即通关。
 */
import { describe, expect, it, vi } from "vitest";
import type { Doc, Ranked } from "#impl";
import {
  bindCitations,
  filterVisible,
  fuseRrf,
  search,
  shouldRefuse,
} from "#impl";

const corpus: Doc[] = [
  { id: "a", tenantId: "t1", text: "公开文档 A" },
  { id: "b", tenantId: "t1", text: "仅管理员可见 B", allowedRoles: ["admin"] },
  { id: "c", tenantId: "t2", text: "另一个租户的 C" },
  { id: "d", tenantId: "t1", text: "公开文档 D", allowedRoles: [] },
];

const member = { tenantId: "t1", role: "member" };
const admin = { tenantId: "t1", role: "admin" };

describe("验收：权限过滤在召回前执行", () => {
  it("跨租户的文档看不到", () => {
    expect(filterVisible(corpus, member).map((d) => d.id)).not.toContain("c");
  });

  it("角色不够的文档看不到", () => {
    expect(filterVisible(corpus, member).map((d) => d.id)).not.toContain("b");
  });

  it("allowedRoles 为空或未定义表示租户内公开", () => {
    expect(filterVisible(corpus, member).map((d) => d.id).sort()).toEqual([
      "a",
      "d",
    ]);
  });

  it("角色够时能看到受限文档", () => {
    expect(filterVisible(corpus, admin).map((d) => d.id).sort()).toEqual([
      "a",
      "b",
      "d",
    ]);
  });

  it("召回器只拿得到过滤后的文档，不是先召回再过滤", () => {
    const seen: string[][] = [];
    const spy = vi.fn((docs: readonly Doc[]): Ranked[] => {
      seen.push(docs.map((d) => d.id));
      return docs.map((d, i) => ({ docId: d.id, score: 1 - i * 0.1 }));
    });

    search({ corpus, retrievers: [spy] }, member, { minScore: 0 });

    // 召回器不该看到 b（角色不够）和 c（跨租户）
    expect(seen[0]).not.toContain("b");
    expect(seen[0]).not.toContain("c");
  });

  it("不同角色拿到的结果数量不同，但低权限用户无从得知隐藏了几条", () => {
    const retriever = (docs: readonly Doc[]): Ranked[] =>
      docs.map((d, i) => ({ docId: d.id, score: 1 - i * 0.1 }));

    const asMember = search({ corpus, retrievers: [retriever] }, member, {
      minScore: 0,
    });
    const asAdmin = search({ corpus, retrievers: [retriever] }, admin, {
      minScore: 0,
    });

    expect(asMember.hits.map((h) => h.docId)).not.toContain("b");
    expect(asAdmin.hits.map((h) => h.docId)).toContain("b");
  });
});

describe("验收：RRF 融合", () => {
  it("单路时保持原顺序", () => {
    const list: Ranked[] = [
      { docId: "x", score: 0.9 },
      { docId: "y", score: 0.5 },
    ];
    expect(fuseRrf([list]).map((r) => r.docId)).toEqual(["x", "y"]);
  });

  it("多路都命中的文档排到前面", () => {
    const dense: Ranked[] = [
      { docId: "a", score: 0.9 },
      { docId: "b", score: 0.8 },
    ];
    const bm25: Ranked[] = [
      { docId: "b", score: 12.3 },
      { docId: "c", score: 4.1 },
    ];
    // b 在两路都靠前，应该排第一
    expect(fuseRrf([dense, bm25])[0]!.docId).toBe("b");
  });

  it("只用排名不用分数：把分数放大一万倍，结果顺序不变", () => {
    const dense: Ranked[] = [
      { docId: "a", score: 0.9 },
      { docId: "b", score: 0.8 },
    ];
    const bm25: Ranked[] = [
      { docId: "b", score: 12.3 },
      { docId: "c", score: 4.1 },
    ];
    const inflated = bm25.map((r) => ({ ...r, score: r.score * 10000 }));

    expect(fuseRrf([dense, bm25]).map((r) => r.docId)).toEqual(
      fuseRrf([dense, inflated]).map((r) => r.docId),
    );
  });

  it("k 越大，头部排名的优势越淡", () => {
    const l1: Ranked[] = [{ docId: "a", score: 1 }];
    const l2: Ranked[] = [
      { docId: "b", score: 1 },
      { docId: "a", score: 0.5 },
    ];
    const small = fuseRrf([l1, l2], { k: 1 });
    const large = fuseRrf([l1, l2], { k: 1000 });

    const gap = (rs: Ranked[]) =>
      Math.abs(rs.find((r) => r.docId === "a")!.score -
        rs.find((r) => r.docId === "b")!.score);

    expect(gap(large)).toBeLessThan(gap(small));
  });

  it("topN 生效", () => {
    const list: Ranked[] = [
      { docId: "a", score: 1 },
      { docId: "b", score: 1 },
      { docId: "c", score: 1 },
    ];
    expect(fuseRrf([list], { topN: 2 })).toHaveLength(2);
  });

  it("空输入返回空数组", () => {
    expect(fuseRrf([])).toEqual([]);
    expect(fuseRrf([[], []])).toEqual([]);
  });

  it("总分相同时按 docId 字典序，保证结果稳定", () => {
    const l1: Ranked[] = [{ docId: "z", score: 1 }];
    const l2: Ranked[] = [{ docId: "a", score: 1 }];
    expect(fuseRrf([l1, l2]).map((r) => r.docId)).toEqual(["a", "z"]);
  });
});

describe("验收：每个回答包含引用，无证据时不猜测", () => {
  it("有效 ID 变成 citation", () => {
    const out = bindCitations("参考 [[a]] 的说法", corpus);
    expect(out.citations).toEqual([{ docId: "a", text: "公开文档 A" }]);
    expect(out.invalidIds).toEqual([]);
  });

  it("模型编造的 ID 收进 invalidIds，不进 citations", () => {
    const out = bindCitations("参考 [[nope]]", corpus);
    expect(out.citations).toEqual([]);
    expect(out.invalidIds).toEqual(["nope"]);
  });

  it("有效和无效混在一起时各归各的", () => {
    const out = bindCitations("[[a]] 和 [[ghost]] 和 [[d]]", corpus);
    expect(out.citations.map((c) => c.docId)).toEqual(["a", "d"]);
    expect(out.invalidIds).toEqual(["ghost"]);
  });

  it("同一个 ID 出现多次只产生一条 citation", () => {
    const out = bindCitations("[[a]] 又见 [[a]]", corpus);
    expect(out.citations).toHaveLength(1);
  });

  it("answer 原样保留，标记不要删", () => {
    const text = "参考 [[a]] 的说法";
    expect(bindCitations(text, corpus).answer).toBe(text);
  });

  it("没有引用标记时 citations 为空", () => {
    const out = bindCitations("我不知道", corpus);
    expect(out.citations).toEqual([]);
    expect(out.invalidIds).toEqual([]);
  });
});

describe("验收：无答案检测", () => {
  it("最高分低于阈值时拒答", () => {
    expect(
      shouldRefuse([{ docId: "a", score: 0.1 }], { minScore: 0.5 }),
    ).toBe(true);
  });

  it("最高分够时不拒答", () => {
    expect(
      shouldRefuse([{ docId: "a", score: 0.9 }], { minScore: 0.5 }),
    ).toBe(false);
  });

  it("一条都没召回时拒答", () => {
    expect(shouldRefuse([], { minScore: 0 })).toBe(true);
  });

  it("召回条数不够 minHits 时拒答", () => {
    expect(
      shouldRefuse([{ docId: "a", score: 0.9 }], { minScore: 0.5, minHits: 2 }),
    ).toBe(true);
  });

  it("端到端：证据不足时 search 返回 refused", () => {
    const weak = (docs: readonly Doc[]): Ranked[] =>
      docs.map((d) => ({ docId: d.id, score: 0.01 }));

    const result = search({ corpus, retrievers: [weak] }, member, {
      minScore: 0.5,
    });
    expect(result.refused).toBe(true);
  });
});
