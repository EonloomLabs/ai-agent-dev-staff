import type { AgentEvent, EvalCase, EvalResult } from "@agent-os/contracts";

/**
 * Weeks 18-19 reference: the same EvalCase/EvalResult contract runs against
 * events from *any* Runtime Adapter (Native, Pi, LangGraph, LangChain,
 * Mastra) — this is the "unified contract, five implementations" experiment
 * from ADR-001, not a framework-specific eval tool.
 */
export function evaluate(evalCase: EvalCase, events: AgentEvent[]): EvalResult {
  const actualToolCalls = events
    .filter(
      (event): event is Extract<AgentEvent, { type: "tool_call_start" }> =>
        event.type === "tool_call_start",
    )
    .map((event) => event.toolName);

  const missing = evalCase.expectedToolCalls.filter(
    (name) => !actualToolCalls.includes(name),
  );
  const forbidden = evalCase.mustNotCallTools.filter((name) =>
    actualToolCalls.includes(name),
  );

  const passed = missing.length === 0 && forbidden.length === 0;
  const notes = [
    missing.length ? `missing expected tool calls: ${missing.join(", ")}` : null,
    forbidden.length ? `called forbidden tools: ${forbidden.join(", ")}` : null,
  ]
    .filter((note): note is string => note !== null)
    .join("; ");

  return {
    caseId: evalCase.id,
    passed,
    actualToolCalls,
    events,
    notes: notes || undefined,
  };
}

export function evaluateBatch(
  cases: EvalCase[],
  eventsByCaseId: Map<string, AgentEvent[]>,
): EvalResult[] {
  return cases.map((evalCase) =>
    evaluate(evalCase, eventsByCaseId.get(evalCase.id) ?? []),
  );
}
