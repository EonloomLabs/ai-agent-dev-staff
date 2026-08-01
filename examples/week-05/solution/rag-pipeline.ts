/**
 * 第 5 周参考解。
 *
 * 先自己写 `src/rag-pipeline.ts`。这一周最有价值的两个坑是
 * 「删除要连 contentHash 记录一起清」和「packContext 不能装满就停」，
 * 抄一遍会错过它们。
 */
import { createHash } from "node:crypto";

export interface SourceDocument {
  documentId: string;
  tenantId: string;
  text: string;
  sourceUrl?: string;
}

export interface Chunk {
  id: string;
  documentId: string;
  tenantId: string;
  chunkIndex: number;
  text: string;
  contentHash: string;
  sourceUrl?: string;
}

export interface IngestResult {
  chunks: Chunk[];
  skipped: boolean;
}

export function contentHash(text: string): string {
  return createHash("sha256").update(text, "utf8").digest("hex");
}

export interface ChunkOptions {
  size: number;
  overlap?: number;
}

export function splitText(text: string, options: ChunkOptions): string[] {
  const { size, overlap = 0 } = options;
  if (size <= 0) throw new Error("size 必须为正数");
  // 不校验这一条的话，step <= 0 会让下面的循环永远走不到头
  if (overlap >= size) throw new Error("overlap 必须小于 size，否则切不完");
  if (text.length === 0) return [];

  const step = size - overlap;
  const out: string[] = [];
  for (let start = 0; start < text.length; start += step) {
    out.push(text.slice(start, start + size));
    if (start + size >= text.length) break;
  }
  return out;
}

export interface ChunkStore {
  ingest(doc: SourceDocument, options: ChunkOptions): IngestResult;
  listByTenant(tenantId: string): Chunk[];
  deleteDocument(documentId: string): number;
  size(): number;
}

export function createChunkStore(): ChunkStore {
  let chunks: Chunk[] = [];
  /** documentId → 上次入库时的 contentHash */
  const hashes = new Map<string, string>();

  const dropDocument = (documentId: string): number => {
    const before = chunks.length;
    chunks = chunks.filter((c) => c.documentId !== documentId);
    return before - chunks.length;
  };

  return {
    ingest(doc, options) {
      const hash = contentHash(doc.text);
      if (hashes.get(doc.documentId) === hash) {
        return { chunks: [], skipped: true };
      }

      // 内容变了：先清掉旧版本，避免新旧并存
      dropDocument(doc.documentId);

      const created = splitText(doc.text, options).map<Chunk>((text, i) => ({
        id: `${doc.documentId}#${i}`,
        documentId: doc.documentId,
        tenantId: doc.tenantId,
        chunkIndex: i,
        text,
        contentHash: hash,
        sourceUrl: doc.sourceUrl,
      }));

      chunks.push(...created);
      hashes.set(doc.documentId, hash);
      return { chunks: created, skipped: false };
    },

    listByTenant(tenantId) {
      return chunks.filter((c) => c.tenantId === tenantId);
    },

    deleteDocument(documentId) {
      const removed = dropDocument(documentId);
      // 关键：哈希记录也要删。只删 Chunk 的话，
      // 用户删完再上传同一份文档会被去重短路，永远传不进去。
      hashes.delete(documentId);
      return removed;
    },

    size() {
      return chunks.length;
    },
  };
}

export interface ContextItem {
  priority: number;
  tokens: number;
  text: string;
}

export interface PackResult {
  items: ContextItem[];
  tokensUsed: number;
  dropped: number;
}

export function packContext(
  items: readonly ContextItem[],
  budgetTokens: number,
): PackResult {
  // 稳定排序：Array.prototype.sort 在现代 V8 上是稳定的，
  // 同 priority 的条目会保持输入顺序
  const ordered = [...items].sort((a, b) => b.priority - a.priority);

  const picked: ContextItem[] = [];
  let used = 0;
  for (const item of ordered) {
    // 装不下就跳过这一条，继续看后面的——
    // 后面可能有更小的条目还能塞进去，直接 break 会浪费预算
    if (used + item.tokens > budgetTokens) continue;
    picked.push(item);
    used += item.tokens;
  }

  return {
    items: picked,
    tokensUsed: used,
    dropped: items.length - picked.length,
  };
}
