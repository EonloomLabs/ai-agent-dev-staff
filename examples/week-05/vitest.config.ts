import path from "node:path";
import { defineConfig } from "vitest/config";

/**
 * 同一份测试可以跑两种实现：
 *   pnpm test           → 跑 src/ 里的 stub，应该全红
 *   pnpm test:solution  → 跑 solution/ 里的参考解，应该全绿
 *
 * 参考解跑绿这件事由 CI 保证，作用是证明这套规格确实可满足，
 * 避免题目本身写错了却没人发现。
 */
const useSolution = process.env.IMPL === "solution";

export default defineConfig({
  resolve: {
    alias: {
      "#impl": path.resolve(
        import.meta.dirname,
        useSolution ? "solution/rag-pipeline.ts" : "src/rag-pipeline.ts",
      ),
    },
  },
});
