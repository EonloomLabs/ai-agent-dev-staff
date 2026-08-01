/**
 * 第 6 周参考解。
 *
 * 先自己写 `src/retrieval.ts`。这一周最值得自己踩的坑是 RRF 为什么
 * 只能用排名不能用分数，以及权限过滤放错位置会泄漏什么。
 */

export interface Doc {
  id: string;
  tenantId: string;
  text: string;
  allowedRoles?: string[];
}

export interface Ranked {
  docId: string;
  score: number;
}

export interface Principal {
  tenantId: string;
  role: string;
}

export function filterVisible(
  docs: readonly Doc[],
  principal: Principal,
): Doc[] {
  return docs.filter((doc) => {
    if (doc.tenantId !== principal.tenantId) return false;
    const roles = doc.allowedRoles;
    if (!roles || roles.length === 0) return true;
    return roles.includes(principal.role);
  });
}

export interface RrfOptions {
  k?: number;
  topN?: number;
}

export function fuseRrf(
  lists: readonly (readonly Ranked[])[],
  options: RrfOptions = {},
): Ranked[] {
  const { k = 60, topN } = options;

  // 只累加 1/(k+rank+1)，完全不碰各路的原始分数。
  // 各路量纲不同（余弦 0~1、BM25 无上界），直接加权求和是错的。
  const totals = new Map<string, number>();
  for (const list of lists) {
    list.forEach((item, rank) => {
      totals.set(
        item.docId,
        (totals.get(item.docId) ?? 0) + 1 / (k + rank + 1),
      );
    });
  }

  const fused = [...totals.entries()]
    .map(([docId, score]) => ({ docId, score }))
    .sort((a, b) =>
      // 总分相同时按 docId 字典序，否则结果不稳定，测试会随机飘
      b.score === a.score ? a.docId.localeCompare(b.docId) : b.score - a.score,
    );

  return topN === undefined ? fused : fused.slice(0, topN);
}

export interface Citation {
  docId: string;
  text: string;
}

export interface BoundAnswer {
  answer: string;
  citations: Citation[];
  invalidIds: string[];
}

export function bindCitations(
  answer: string,
  corpus: readonly Doc[],
): BoundAnswer {
  const byId = new Map(corpus.map((d) => [d.id, d]));
  const citations: Citation[] = [];
  const invalidIds: string[] = [];
  const seen = new Set<string>();

  for (const match of answer.matchAll(/\[\[([^\]]+)\]\]/g)) {
    const id = match[1]!;
    if (seen.has(id)) continue;
    seen.add(id);

    const doc = byId.get(id);
    // 模型能编造的只有 ID 字符串，而无效 ID 在这里直接被拦住，
    // 它没有机会编造引用的正文
    if (doc) citations.push({ docId: doc.id, text: doc.text });
    else invalidIds.push(id);
  }

  return { answer, citations, invalidIds };
}

export interface NoAnswerOptions {
  minScore: number;
  minHits?: number;
}

export function shouldRefuse(
  hits: readonly Ranked[],
  options: NoAnswerOptions,
): boolean {
  const { minScore, minHits = 1 } = options;
  if (hits.length < minHits) return true;
  const best = Math.max(...hits.map((h) => h.score));
  return best < minScore;
}

export interface SearchDeps {
  corpus: readonly Doc[];
  retrievers: readonly ((docs: readonly Doc[]) => Ranked[])[];
}

export interface SearchResult {
  hits: Ranked[];
  refused: boolean;
}

export function search(
  deps: SearchDeps,
  principal: Principal,
  options: NoAnswerOptions & RrfOptions,
): SearchResult {
  // 先过滤再召回。反过来的话，召回 10 条过滤掉 8 条只剩 2 条，
  // 而且攻击者能通过结果数量的变化推断出有哪些他看不到的文档。
  const visible = filterVisible(deps.corpus, principal);
  const lists = deps.retrievers.map((retrieve) => retrieve(visible));
  const hits = fuseRrf(lists, options);
  return { hits, refused: shouldRefuse(hits, options) };
}
