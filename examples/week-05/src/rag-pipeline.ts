/**
 * 第 5 周 · Session / Context 精简版 + RAG 数据管道
 *
 * 这一周的核心不是「把文件塞进向量库」，是**让它可增量、可溯源、可删干净**。
 * 前者一个下午就能写完，后者才是生产和玩具的分界线。
 *
 * `rag-pipeline.test.ts` 是规格说明书，不要改它。
 */

/* ------------------------------------------------------------------ *
 * 已给好的类型，不用改
 * ------------------------------------------------------------------ */

export interface SourceDocument {
  documentId: string;
  tenantId: string;
  /** 原文，测试里用纯文本 */
  text: string;
  sourceUrl?: string;
}

export interface Chunk {
  id: string;
  documentId: string;
  tenantId: string;
  /** 在原文里的序号，从 0 开始 */
  chunkIndex: number;
  text: string;
  /** 原文的内容哈希，用来判断这份文档有没有变过 */
  contentHash: string;
  sourceUrl?: string;
}

export interface IngestResult {
  /** 这次实际写入的 Chunk。命中去重时为空数组 */
  chunks: Chunk[];
  /** 是否因为内容没变而整条管道短路 */
  skipped: boolean;
}

/* ------------------------------------------------------------------ *
 * 1. 内容哈希
 * ------------------------------------------------------------------ */

/**
 * 对文本算一个稳定哈希。同样的内容必须得到同样的值，
 * 不同内容必须得到不同的值（碰撞不在这一周的考虑范围）。
 *
 * 提示：`node:crypto` 的 `createHash("sha256")` 够用。
 */
export function contentHash(_text: string): string {
  throw new Error("TODO(week-05): 实现内容哈希");
}

/* ------------------------------------------------------------------ *
 * 2. 切分
 * ------------------------------------------------------------------ */

export interface ChunkOptions {
  /** 每个 chunk 的最大字符数 */
  size: number;
  /** 相邻 chunk 的重叠字符数，默认 0 */
  overlap?: number;
}

/**
 * 把长文本切成若干段。
 *
 * 要求见测试，重点是：重叠要真的重叠、最后一段不能丢、
 * 空文本返回空数组、overlap 不能大于等于 size（否则会切不完导致死循环）。
 */
export function splitText(_text: string, _options: ChunkOptions): string[] {
  throw new Error("TODO(week-05): 实现文本切分");
}

/* ------------------------------------------------------------------ *
 * 3. 索引存储
 * ------------------------------------------------------------------ */

export interface ChunkStore {
  /**
   * 入库一份文档。
   *
   * 关键行为：如果这个 documentId 已经存在且 contentHash 没变，
   * 直接短路返回 `{ chunks: [], skipped: true }`，不重复索引。
   * 内容变了则先删掉旧 Chunk 再写新的，不能新旧并存。
   */
  ingest(doc: SourceDocument, options: ChunkOptions): IngestResult;

  /** 按租户列出全部 Chunk */
  listByTenant(tenantId: string): Chunk[];

  /**
   * 级联删除一份文档的全部痕迹。
   * 返回删掉的 Chunk 数量。
   */
  deleteDocument(documentId: string): number;

  /** 全部 Chunk 数量，用来验证删干净了没有 */
  size(): number;
}

export function createChunkStore(): ChunkStore {
  throw new Error("TODO(week-05): 实现 ChunkStore");
}

/* ------------------------------------------------------------------ *
 * 4. 上下文预算
 * ------------------------------------------------------------------ */

export interface ContextItem {
  /** 越大越重要 */
  priority: number;
  /** 这条占多少 token，测试里直接给数 */
  tokens: number;
  text: string;
}

export interface PackResult {
  items: ContextItem[];
  tokensUsed: number;
  /** 因为放不下被丢掉的条数 */
  dropped: number;
}

/**
 * 在 token 预算内挑选上下文条目。
 *
 * 要求：按 priority 从高到低装，装不下就丢；
 * 同 priority 时保持输入顺序（稳定）；预算为 0 时全丢。
 *
 * 注意不是「装满为止」——遇到一条装不下的，要继续看后面有没有更小的能装进去。
 * 这一条测试专门测了。
 */
export function packContext(
  _items: readonly ContextItem[],
  _budgetTokens: number,
): PackResult {
  throw new Error("TODO(week-05): 实现上下文预算裁剪");
}
