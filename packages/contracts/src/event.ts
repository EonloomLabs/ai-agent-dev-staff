import { z } from "zod";
import { StopReasonSchema } from "./model.js";

const BaseEvent = z.object({
  runId: z.string(),
  timestamp: z.number(),
});

/**
 * Unified Agent Event Contract (ADR-001). Native, Pi, LangGraph, LangChain
 * and Mastra runs must all be translated into this discriminated union so
 * the same Event Bus / Tracing / Eval pipeline can consume any of them.
 */
export const AgentEventSchema = z.discriminatedUnion("type", [
  BaseEvent.extend({ type: z.literal("run_start") }),
  BaseEvent.extend({
    type: z.literal("run_end"),
    stopReason: StopReasonSchema,
  }),
  BaseEvent.extend({
    type: z.literal("turn_start"),
    turn: z.number().int().nonnegative(),
  }),
  BaseEvent.extend({
    type: z.literal("turn_end"),
    turn: z.number().int().nonnegative(),
  }),
  BaseEvent.extend({
    type: z.literal("message"),
    role: z.enum(["assistant", "tool", "user", "system"]),
    content: z.string(),
  }),
  BaseEvent.extend({
    type: z.literal("tool_call_start"),
    callId: z.string(),
    toolName: z.string(),
  }),
  BaseEvent.extend({
    type: z.literal("tool_call_end"),
    callId: z.string(),
    toolName: z.string(),
    isError: z.boolean(),
  }),
  BaseEvent.extend({
    type: z.literal("error"),
    message: z.string(),
  }),
]);
export type AgentEvent = z.infer<typeof AgentEventSchema>;
