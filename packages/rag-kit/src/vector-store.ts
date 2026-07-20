import { cosineSimilarity } from "./similarity.js";

export interface Chunk {
  id: string;
  text: string;
  embedding: number[];
  metadata?: Record<string, unknown>;
}

export interface RetrievedChunk extends Chunk {
  score: number;
}

export interface EmbeddingProvider {
  embed(text: string): Promise<number[]>;
}

/**
 * Weeks 7-9 reference retriever: a naive brute-force in-memory store.
 * Real deployments swap this for a dense index (pgvector, Qdrant, ...),
 * but the retrieve() contract — query embedding in, ranked chunks out —
 * stays the same, which is the point of the exercise.
 */
export class InMemoryVectorStore {
  private chunks: Chunk[] = [];

  add(chunk: Chunk): void {
    this.chunks.push(chunk);
  }

  remove(id: string): void {
    this.chunks = this.chunks.filter((chunk) => chunk.id !== id);
  }

  size(): number {
    return this.chunks.length;
  }

  async retrieve(
    queryEmbedding: number[],
    k: number,
  ): Promise<RetrievedChunk[]> {
    return this.chunks
      .map((chunk) => ({
        ...chunk,
        score: cosineSimilarity(queryEmbedding, chunk.embedding),
      }))
      .sort((a, b) => b.score - a.score)
      .slice(0, k);
  }
}
