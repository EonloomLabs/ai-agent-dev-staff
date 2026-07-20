import { z } from "zod";
import { AgentEventSchema } from "./event.js";

export const EvalCaseSchema = z.object({
  id: z.string(),
  input: z.string(),
  expectedToolCalls: z.array(z.string()).default([]),
  mustNotCallTools: z.array(z.string()).default([]),
});
export type EvalCase = z.infer<typeof EvalCaseSchema>;

export const EvalResultSchema = z.object({
  caseId: z.string(),
  passed: z.boolean(),
  actualToolCalls: z.array(z.string()),
  events: z.array(AgentEventSchema),
  notes: z.string().optional(),
});
export type EvalResult = z.infer<typeof EvalResultSchema>;
