import { tool } from "@langchain/core/tools";
import type { ToolContract } from "@agent-os/contracts";
import {
  createAllowListPolicy,
  executeTool,
  type ToolRegistry,
} from "@agent-os/tool-runtime";

/**
 * LangChain's `tool()` typings expect a concrete Zod *object* schema;
 * `ToolContract.inputSchema` is intentionally generic (`z.ZodType<Args>`) so
 * it isn't tied to any one framework's schema shape (ADR-001). That generic
 * type is exactly what a LangChain `tool()` call cannot accept as-is, so the
 * `as never` below is the Anti-Corruption Layer absorbing the mismatch — it
 * stays in this one adapter file instead of leaking into `contracts`.
 *
 * Execution itself is still routed through `@agent-os/tool-runtime`'s
 * `executeTool`, so the Permission Gate and Sandbox rules apply the same way
 * regardless of which framework is calling the tool.
 */
export function toLangChainTool(
  toolContract: ToolContract,
  registry: ToolRegistry,
  allowedTools: string[],
) {
  const policy = createAllowListPolicy(allowedTools);

  return tool(
    async (input: unknown) => {
      const result = await executeTool(
        registry,
        policy,
        toolContract.name,
        input,
        { runId: "adapter-langchain", callId: crypto.randomUUID() },
      );
      if (result.isError) {
        throw new Error(result.content);
      }
      return result.content;
    },
    {
      name: toolContract.name,
      description: toolContract.description,
      schema: toolContract.inputSchema,
    } as never,
  );
}
