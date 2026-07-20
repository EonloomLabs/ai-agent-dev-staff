import { Agent } from "@earendil-works/pi-agent-core";
import type { AgentEvent } from "@agent-os/contracts";
import { createTurnCounter, toContractsEvent } from "./event-adapter.js";

export interface PiHarness {
  agent: Agent;
  unsubscribe: () => void;
}

/**
 * Constructs a real Pi `Agent` and republishes its lifecycle events through
 * `@agent-os/contracts`. Calling `.prompt()` on `harness.agent` still needs a
 * real model/API key — that belongs to week 5-6 course exercises, not this
 * scaffold, so it is intentionally left to the caller.
 */
export function createPiHarness(
  runId: string,
  onEvent?: (event: AgentEvent) => void,
): PiHarness {
  const agent = new Agent();
  const turns = createTurnCounter();

  const unsubscribe = agent.subscribe((event) => {
    const mapped = toContractsEvent(event, runId, turns);
    if (mapped) onEvent?.(mapped);
  });

  return { agent, unsubscribe };
}
