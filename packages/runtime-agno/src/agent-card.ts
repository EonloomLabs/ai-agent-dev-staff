import { z } from "zod";

/**
 * A2A Agent Card, validated at the boundary.
 *
 * The other five Runtime Adapters are in-process TypeScript, so a mismatched
 * contract is a compile error. Agno runs in another process in another
 * language: nothing here is checked until runtime, so every payload crossing
 * the wire is parsed with Zod. See module A10.
 *
 * Extra fields are kept (`.passthrough`-style via `.loose()`) because the
 * remote may legitimately publish more than we model. Missing *required*
 * fields, on the other hand, mean we cannot safely drive this agent.
 */
export const AgentCardSchema = z
  .object({
    name: z.string(),
    description: z.string().optional(),
    url: z.string().optional(),
    version: z.string().optional(),
    capabilities: z
      .object({
        streaming: z.boolean().optional(),
        pushNotifications: z.boolean().optional(),
        stateTransitionHistory: z.boolean().optional(),
      })
      .loose()
      .optional(),
    skills: z
      .array(z.object({ id: z.string(), name: z.string() }).loose())
      .optional(),
  })
  .loose();
export type AgentCard = z.infer<typeof AgentCardSchema>;

/** What this adapter needs from a remote agent before it will run anything. */
export interface RequiredCapabilities {
  streaming: boolean;
}

export type CapabilityCheck =
  | { ok: true }
  | { ok: false; missing: string[]; reason: string };

/**
 * Capability negotiation, run *before* execution.
 *
 * The platform rule (A5) is: when a Runtime cannot do what the request needs,
 * fail explicitly. Never accept the request and silently degrade — a stream
 * request quietly answered by `message:send` looks like success and is close
 * to impossible to debug later.
 */
export function checkCapabilities(
  card: AgentCard,
  required: RequiredCapabilities,
): CapabilityCheck {
  const missing: string[] = [];
  if (required.streaming && card.capabilities?.streaming !== true) {
    missing.push("streaming");
  }
  if (missing.length === 0) return { ok: true };
  return {
    ok: false,
    missing,
    reason:
      `remote agent "${card.name}" does not declare: ${missing.join(", ")}. ` +
      "Refusing the run instead of silently degrading.",
  };
}

/** Endpoint layout published by Agno AgentOS when `a2a_interface=True`. */
export function a2aEndpoints(baseUrl: string, agentId: string) {
  const root = `${baseUrl.replace(/\/+$/, "")}/a2a/agents/${agentId}`;
  return {
    card: `${root}/.well-known/agent-card.json`,
    stream: `${root}/v1/message:stream`,
    send: `${root}/v1/message:send`,
  };
}
