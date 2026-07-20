import type { AgentEvent as PiAgentEvent } from "@earendil-works/pi-agent-core";
import type { AgentEvent } from "@agent-os/contracts";

/**
 * Tracks the turn index locally because Pi's `turn_start` / `turn_end`
 * events (as of pi-agent-core 0.80.x) don't carry a turn number themselves —
 * our contract requires one, so the adapter is responsible for counting.
 */
export function createTurnCounter() {
  let current = -1;
  return {
    start: () => {
      current += 1;
      return current;
    },
    current: () => current,
  };
}

function extractText(message: unknown): string {
  if (message && typeof message === "object" && "content" in message) {
    const content = (message as { content: unknown }).content;
    if (Array.isArray(content)) {
      return content
        .filter(
          (block): block is { type: "text"; text: string } =>
            typeof block === "object" &&
            block !== null &&
            (block as { type?: unknown }).type === "text",
        )
        .map((block) => block.text)
        .join("");
    }
  }
  return "";
}

/**
 * Maps Pi's `AgentEvent` union onto the framework-agnostic `AgentEvent`
 * contract (ADR-001). Only the event types this course has verified against
 * pi-agent-core 0.80.x are mapped; everything else is dropped (`null`)
 * rather than guessed at — extending this to Pi's full event union
 * (`message_update`, `tool_execution_*`, ...) is a week 5-6 source-reading
 * exercise, not part of this scaffold.
 *
 * `agent_end` is mapped with a hardcoded `stopReason: "stop"` because the
 * shallow slice of Pi's event type used to build this adapter did not
 * surface a stop-reason field on `agent_end` — verify against the real
 * source during week 5-6 and correct this if a richer field exists.
 */
export function toContractsEvent(
  event: PiAgentEvent,
  runId: string,
  turns: ReturnType<typeof createTurnCounter>,
): AgentEvent | null {
  const timestamp = Date.now();

  switch (event.type) {
    case "agent_start":
      return { type: "run_start", runId, timestamp };
    case "agent_end":
      return { type: "run_end", runId, timestamp, stopReason: "stop" };
    case "turn_start":
      return { type: "turn_start", runId, timestamp, turn: turns.start() };
    case "turn_end":
      return {
        type: "turn_end",
        runId,
        timestamp,
        turn: Math.max(turns.current(), 0),
      };
    case "message_start":
      return {
        type: "message",
        runId,
        timestamp,
        role: "assistant",
        content: extractText(event.message),
      };
    default:
      return null;
  }
}
