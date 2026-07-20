import { createTool } from "@mastra/core/tools";
import type { ToolContract } from "@agent-os/contracts";
import {
  createAllowListPolicy,
  executeTool,
  type ToolRegistry,
} from "@agent-os/tool-runtime";

/**
 * Weeks 13-15 reference: Mastra is the Agent OS's main implementation
 * framework (ADR-001), but tool *execution* still goes through
 * `@agent-os/tool-runtime`'s `executeTool` — same Permission Gate, same
 * Sandbox rules as every other adapter, only the tool *declaration* shape
 * (`createTool`) is Mastra-specific.
 */
export function toMastraTool(
  toolContract: ToolContract,
  registry: ToolRegistry,
  allowedTools: string[],
) {
  const policy = createAllowListPolicy(allowedTools);

  return createTool({
    id: toolContract.name,
    description: toolContract.description,
    inputSchema: toolContract.inputSchema,
    execute: async (inputData: unknown) => {
      const result = await executeTool(
        registry,
        policy,
        toolContract.name,
        inputData,
        { runId: "adapter-mastra", callId: crypto.randomUUID() },
      );
      if (result.isError) {
        throw new Error(result.content);
      }
      return result.content;
    },
  });
}
