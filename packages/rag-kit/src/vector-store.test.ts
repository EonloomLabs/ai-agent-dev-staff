import { describe, expect, it } from "vitest";
import { InMemoryVectorStore } from "./vector-store.js";

describe("InMemoryVectorStore", () => {
  it("ranks the closest chunk first", async () => {
    const store = new InMemoryVectorStore();
    store.add({ id: "cat", text: "cat", embedding: [1, 0] });
    store.add({ id: "dog", text: "dog", embedding: [0.9, 0.1] });
    store.add({ id: "car", text: "car", embedding: [0, 1] });

    const results = await store.retrieve([1, 0], 2);

    expect(results).toHaveLength(2);
    expect(results[0].id).toBe("cat");
    expect(results[1].id).toBe("dog");
    expect(results[0].score).toBeGreaterThan(results[1].score);
  });

  it("removes a chunk by id", async () => {
    const store = new InMemoryVectorStore();
    store.add({ id: "a", text: "a", embedding: [1, 0] });
    store.remove("a");
    expect(store.size()).toBe(0);
  });
});
