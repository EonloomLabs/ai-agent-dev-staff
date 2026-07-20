import type { PolicyEvaluator, ToolResult } from "@agent-os/contracts";
import type { ToolRegistry } from "./registry.js";

export interface ExecuteToolOptions {
  runId: string;
  callId: string;
  timeoutMs?: number;
  signal?: AbortSignal;
}

const DEFAULT_TIMEOUT_MS = 30_000;

/**
 * Sandbox + Permission Gate + Tool Contract orchestration in one place, so
 * every framework adapter routes tool calls through the same checks instead
 * of re-implementing them.
 */
export async function executeTool(
  registry: ToolRegistry,
  policy: PolicyEvaluator,
  toolName: string,
  args: unknown,
  options: ExecuteToolOptions,
): Promise<ToolResult> {
  const tool = registry.get(toolName);
  if (!tool) {
    return {
      callId: options.callId,
      toolName,
      isError: true,
      content: `Unknown tool "${toolName}"`,
    };
  }

  const decision = await policy({ toolName, args, runId: options.runId });
  if (decision.action !== "allow") {
    return {
      callId: options.callId,
      toolName,
      isError: true,
      content: decision.reason ?? `Tool "${toolName}" was denied by policy`,
    };
  }

  const parsedArgs = tool.inputSchema.parse(args);
  const timeoutMs = options.timeoutMs ?? DEFAULT_TIMEOUT_MS;

  let outcome: { ok: true; value: unknown } | { ok: false; error: string };
  try {
    const value = await Promise.race([
      tool.execute(parsedArgs, {
        runId: options.runId,
        callId: options.callId,
        signal: options.signal,
      }),
      new Promise<never>((_, reject) => {
        setTimeout(
          () =>
            reject(
              new Error(`Tool "${toolName}" timed out after ${timeoutMs}ms`),
            ),
          timeoutMs,
        );
      }),
    ]);
    outcome = { ok: true, value };
  } catch (error) {
    outcome = {
      ok: false,
      error: error instanceof Error ? error.message : String(error),
    };
  }

  if (!outcome.ok) {
    return {
      callId: options.callId,
      toolName,
      isError: true,
      content: outcome.error,
    };
  }

  return {
    callId: options.callId,
    toolName,
    isError: false,
    content:
      typeof outcome.value === "string"
        ? outcome.value
        : JSON.stringify(outcome.value),
    details: outcome.value,
  };
}
