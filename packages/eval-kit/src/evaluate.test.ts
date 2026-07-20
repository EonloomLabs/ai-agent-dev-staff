import type { AgentEvent } from "@agent-os/contracts";
import { describe, expect, it } from "vitest";
import { evaluate, evaluateBatch } from "./evaluate.js";

function toolCallEvent(toolName: string): AgentEvent {
  return {
    type: "tool_call_start",
    runId: "run-1",
    timestamp: 0,
    callId: "call-1",
    toolName,
  };
}

describe("evaluate", () => {
  it("passes when the expected tool was called and no forbidden tool was", () => {
    const result = evaluate(
      { id: "case-1", input: "add 2 and 3", expectedToolCalls: ["add"], mustNotCallTools: ["delete"] },
      [toolCallEvent("add")],
    );

    expect(result.passed).toBe(true);
    expect(result.notes).toBeUndefined();
  });

  it("fails when an expected tool call is missing", () => {
    const result = evaluate(
      { id: "case-2", input: "add 2 and 3", expectedToolCalls: ["add"], mustNotCallTools: [] },
      [],
    );

    expect(result.passed).toBe(false);
    expect(result.notes).toMatch(/missing expected tool calls: add/);
  });

  it("fails when a forbidden tool was called", () => {
    const result = evaluate(
      { id: "case-3", input: "delete everything", expectedToolCalls: [], mustNotCallTools: ["delete"] },
      [toolCallEvent("delete")],
    );

    expect(result.passed).toBe(false);
    expect(result.notes).toMatch(/called forbidden tools: delete/);
  });
});

describe("evaluateBatch", () => {
  it("evaluates each case against its own event list", () => {
    const results = evaluateBatch(
      [
        { id: "case-1", input: "", expectedToolCalls: ["add"], mustNotCallTools: [] },
        { id: "case-2", input: "", expectedToolCalls: ["subtract"], mustNotCallTools: [] },
      ],
      new Map([["case-1", [toolCallEvent("add")]]]),
    );

    expect(results.map((r) => r.passed)).toEqual([true, false]);
  });
});
