import { describe, expect, it } from "vitest";
import {
  AgentEventSchema,
  EvalResultSchema,
  ModelResponseSchema,
  PolicyDecisionSchema,
  SessionEventSchema,
  ToolResultSchema,
} from "./index.js";

describe("AgentEventSchema", () => {
  it("accepts a well-formed run_start event", () => {
    const parsed = AgentEventSchema.parse({
      type: "run_start",
      runId: "run-1",
      timestamp: 0,
    });
    expect(parsed.type).toBe("run_start");
  });

  it("rejects an event missing the discriminant-specific field", () => {
    expect(() =>
      AgentEventSchema.parse({
        type: "run_end",
        runId: "run-1",
        timestamp: 0,
        // missing stopReason
      }),
    ).toThrow();
  });

  it("rejects an unknown event type", () => {
    expect(() =>
      AgentEventSchema.parse({
        type: "not_a_real_event",
        runId: "run-1",
        timestamp: 0,
      }),
    ).toThrow();
  });
});

describe("ToolResultSchema", () => {
  it("defaults isError to false", () => {
    const parsed = ToolResultSchema.parse({
      callId: "call-1",
      toolName: "calculator",
      content: "4",
    });
    expect(parsed.isError).toBe(false);
  });
});

describe("ModelResponseSchema", () => {
  it("defaults toolCalls to an empty array", () => {
    const parsed = ModelResponseSchema.parse({
      message: { role: "assistant", content: "hi" },
      stopReason: "stop",
    });
    expect(parsed.toolCalls).toEqual([]);
  });
});

describe("SessionEventSchema", () => {
  it("wraps a valid AgentEvent with sessionId/seq", () => {
    const parsed = SessionEventSchema.parse({
      sessionId: "session-1",
      seq: 0,
      event: { type: "run_start", runId: "run-1", timestamp: 0 },
    });
    expect(parsed.seq).toBe(0);
  });
});

describe("PolicyDecisionSchema", () => {
  it("accepts require_approval with a reason", () => {
    const parsed = PolicyDecisionSchema.parse({
      action: "require_approval",
      reason: "destructive action",
    });
    expect(parsed.action).toBe("require_approval");
  });
});

describe("EvalResultSchema", () => {
  it("accepts a passing eval result with an empty event list", () => {
    const parsed = EvalResultSchema.parse({
      caseId: "case-1",
      passed: true,
      actualToolCalls: [],
      events: [],
    });
    expect(parsed.passed).toBe(true);
  });
});
