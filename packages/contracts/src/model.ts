import { z } from "zod";

/**
 * Framework-agnostic chat message. Every framework adapter (Native, Pi,
 * LangGraph, LangChain, Mastra) must translate its own message type into
 * this shape at the boundary — see ADR-001.
 */
export const ModelMessageSchema = z.object({
  role: z.enum(["system", "user", "assistant", "tool"]),
  content: z.string(),
  toolCallId: z.string().optional(),
});
export type ModelMessage = z.infer<typeof ModelMessageSchema>;

export const ModelToolCallSchema = z.object({
  id: z.string(),
  name: z.string(),
  arguments: z.record(z.string(), z.unknown()),
});
export type ModelToolCall = z.infer<typeof ModelToolCallSchema>;

export const ModelRequestSchema = z.object({
  model: z.string(),
  messages: z.array(ModelMessageSchema),
  tools: z
    .array(z.object({ name: z.string(), description: z.string() }))
    .optional(),
  maxTokens: z.number().int().positive().optional(),
  temperature: z.number().min(0).max(2).optional(),
});
export type ModelRequest = z.infer<typeof ModelRequestSchema>;

export const StopReasonSchema = z.enum([
  "stop",
  "tool_call",
  "length",
  "error",
  "aborted",
]);
export type StopReason = z.infer<typeof StopReasonSchema>;

export const ModelResponseSchema = z.object({
  message: ModelMessageSchema,
  toolCalls: z.array(ModelToolCallSchema).default([]),
  stopReason: StopReasonSchema,
  usage: z
    .object({
      inputTokens: z.number().int().nonnegative(),
      outputTokens: z.number().int().nonnegative(),
    })
    .optional(),
});
export type ModelResponse = z.infer<typeof ModelResponseSchema>;
