import { z } from "zod";

export const PolicyDecisionSchema = z.object({
  action: z.enum(["allow", "deny", "require_approval"]),
  reason: z.string().optional(),
});
export type PolicyDecision = z.infer<typeof PolicyDecisionSchema>;

export interface PolicyContext {
  toolName: string;
  args: unknown;
  runId: string;
}

export type PolicyEvaluator = (
  context: PolicyContext,
) => PolicyDecision | Promise<PolicyDecision>;
