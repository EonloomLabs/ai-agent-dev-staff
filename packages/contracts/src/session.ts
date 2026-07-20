import { z } from "zod";
import { AgentEventSchema } from "./event.js";

/**
 * Append-only session log entry (JSONL-friendly). `seq` is a per-session
 * monotonically increasing counter used for branch/fork/replay ordering.
 */
export const SessionEventSchema = z.object({
  sessionId: z.string(),
  seq: z.number().int().nonnegative(),
  event: AgentEventSchema,
});
export type SessionEvent = z.infer<typeof SessionEventSchema>;
