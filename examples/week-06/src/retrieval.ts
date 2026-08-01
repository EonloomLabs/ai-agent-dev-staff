/**
 * 第 6 周 · 检索系统 + RAG 生成与引用
 *
 * 这一周只有一件事不能挪位置：**权限过滤必须在召回之前**。
 * 放到召回之后不但结果质量塌方，攻击者还能通过结果数量的变化
 * 推断出有哪些他看不到的文档存在。测试专门测了这条。
 *
 * `retrieval.test.ts` 是规格说明书，不要改它。
 */

/* ------------------------------------------------------------------ *
 * 已给好的类型，不用改
 * ------------------------------------------------------------------ */

export interface Doc {
  id: string;
  tenantId: string;
  text: string;
  /** 允许访问这份文档的角色，空数组表示所有人可见 */
  allowedRoles?: string[];
}

/** 一路召回的结果，按相关性从高到低排好序 */
export interface Ranked {
  docId: string;
  /** 各路的分数量纲不同，不可直接比较，这也是要用 RRF 的原因 */
  score: number;
}

export interface Principal {
  tenantId: string;
  role: string;
}

/* ------------------------------------------------------------------ *
 * 1. 权限前置过滤
 * ------------------------------------------------------------------ */

/**
 * 在任何召回发生之前，把这个 principal 看不到的文档剔掉。
 *
 * 规则：租户必须相同；`allowedRoles` 为空或未定义表示租户内所有人可见，
 * 否则必须命中角色。
 */
export function filterVisible(
  _docs: readonly Doc[],
  _principal: Principal,
): Doc[] {
  throw new Error("TODO(week-06): 实现权限前置过滤");
}

/* ------------------------------------------------------------------ *
 * 2. RRF 融合
 * ------------------------------------------------------------------ */

export interface RrfOptions {
  /** 平滑常数，默认 60。越大越淡化头部排名的优势 */
  k?: number;
  /** 只返回前 n 条，不传则全返 */
  topN?: number;
}

/**
 * Reciprocal Rank Fusion：把多路召回结果合成一个排序。
 *
 * 公式：每一路里排第 r 位（从 0 开始）的文档贡献 1 / (k + r + 1)，
 * 同一个文档在多路的贡献相加，按总分从高到低排。
 *
 * 关键：**只用排名不用分数**。各路分数量纲不同，
 * Dense 是 0 到 1 的余弦，BM25 没有上界，直接加权求和是错的。
 *
 * 总分相同时按 docId 字典序排，保证结果稳定可测。
 */
export function fuseRrf(
  _lists: readonly (readonly Ranked[])[],
  _options?: RrfOptions,
): Ranked[] {
  throw new Error("TODO(week-06): 实现 RRF 融合");
}

/* ------------------------------------------------------------------ *
 * 3. 引用绑定
 * ------------------------------------------------------------------ */

export interface Citation {
  docId: string;
  text: string;
}

export interface BoundAnswer {
  answer: string;
  citations: Citation[];
  /** 模型给了但根本不存在的引用 ID */
  invalidIds: string[];
}

/**
 * 模型只被允许输出 `[[docId]]` 形式的引用标记，不允许自由生成引用文本。
 * 这个函数把标记映射回真实文档。
 *
 * 要求：
 * - 命中的 ID 变成 citation
 * - 不存在的 ID 收进 invalidIds，且**不能**出现在 citations 里
 * - 同一个 ID 出现多次只产生一条 citation
 * - answer 里的标记原样保留，不要删
 */
export function bindCitations(
  _answer: string,
  _corpus: readonly Doc[],
): BoundAnswer {
  throw new Error("TODO(week-06): 实现引用绑定");
}

/* ------------------------------------------------------------------ *
 * 4. 无答案检测
 * ------------------------------------------------------------------ */

export interface NoAnswerOptions {
  /** 最高分低于这个值就判定为证据不足 */
  minScore: number;
  /** 召回条数少于这个值就判定为证据不足，默认 1 */
  minHits?: number;
}

/**
 * 判断证据够不够回答。够不够比答得对不对更重要：
 * 能稳定说「不知道」的系统才可以被信任。
 *
 * 返回 true 表示**应该拒答**。
 */
export function shouldRefuse(
  _hits: readonly Ranked[],
  _options: NoAnswerOptions,
): boolean {
  throw new Error("TODO(week-06): 实现无答案检测");
}

/* ------------------------------------------------------------------ *
 * 5. 端到端检索
 * ------------------------------------------------------------------ */

export interface SearchDeps {
  corpus: readonly Doc[];
  /** 三路召回，各自只看得到传进去的文档 */
  retrievers: readonly ((docs: readonly Doc[]) => Ranked[])[];
}

export interface SearchResult {
  hits: Ranked[];
  refused: boolean;
}

/**
 * 串起来：权限前置过滤 → 三路召回 → RRF 融合 → 无答案检测。
 *
 * 注意召回器拿到的必须是**已经过滤过的文档**，
 * 不能先召回再过滤。
 */
export function search(
  _deps: SearchDeps,
  _principal: Principal,
  _options: NoAnswerOptions & RrfOptions,
): SearchResult {
  throw new Error("TODO(week-06): 实现端到端检索");
}
