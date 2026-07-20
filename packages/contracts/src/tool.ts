import { z } from "zod";

export interface ToolExecutionContext {
  runId: string;
  callId: string;
  signal?: AbortSignal;
}

/**
 * The one tool shape every Runtime / framework adapter must convert
 * to and from. `inputSchema` is a Zod schema so both the Native Harness
 * and framework adapters (LangChain `tool()`, Mastra `createTool`, ...)
 * can generate their own JSON-schema/tool-definition views from it.
 */
export interface ToolContract<Args = unknown, Result = unknown> {
  name: string;
  description: string;
  inputSchema: z.ZodType<Args>;
  execute: (args: Args, context: ToolExecutionContext) => Promise<Result>;
}

export const ToolResultSchema = z.object({
  callId: z.string(),
  toolName: z.string(),
  isError: z.boolean().default(false),
  content: z.string(),
  details: z.unknown().optional(),
});
export type ToolResult = z.infer<typeof ToolResultSchema>;
