import type {
  PolicyContext,
  PolicyDecision,
  PolicyEvaluator,
} from "@agent-os/contracts";

/**
 * Simplest useful Permission Gate: an explicit allow-list, deny everything
 * else by default. Real deployments would replace this with a richer
 * PolicyEvaluator (per-tenant, per-argument, approval-required rules) without
 * changing anything in `tool-runtime` or `harness-*` — this is the seam
 * ADR-001 calls the Policy Engine.
 */
export function createAllowListPolicy(allowedTools: string[]): PolicyEvaluator {
  const allowed = new Set(allowedTools);
  return (context: PolicyContext): PolicyDecision => {
    if (allowed.has(context.toolName)) {
      return { action: "allow" };
    }
    return {
      action: "deny",
      reason: `Tool "${context.toolName}" is not on the allow-list`,
    };
  };
}
