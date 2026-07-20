import type { AgentEvent as PiAgentEvent } from "@earendil-works/pi-agent-core";
import { describe, expect, it } from "vitest";
import { createTurnCounter, toContractsEvent } from "./event-adapter.js";

describe("toContractsEvent", () => {
  it("maps agent_start to run_start", () => {
    const turns = createTurnCounter();
    const mapped = toContractsEvent(
      { type: "agent_start" } as PiAgentEvent,
      "run-1",
      turns,
    );
    expect(mapped).toMatchObject({ type: "run_start", runId: "run-1" });
  });

  it("assigns increasing turn numbers across turn_start/turn_end pairs", () => {
    const turns = createTurnCounter();
    const start1 = toContractsEvent(
      { type: "turn_start" } as PiAgentEvent,
      "run-1",
      turns,
    );
    const end1 = toContractsEvent(
      { type: "turn_end" } as PiAgentEvent,
      "run-1",
      turns,
    );
    const start2 = toContractsEvent(
      { type: "turn_start" } as PiAgentEvent,
      "run-1",
      turns,
    );

    expect(start1).toMatchObject({ type: "turn_start", turn: 0 });
    expect(end1).toMatchObject({ type: "turn_end", turn: 0 });
    expect(start2).toMatchObject({ type: "turn_start", turn: 1 });
  });

  it("extracts text content from a message_start event", () => {
    const turns = createTurnCounter();
    const mapped = toContractsEvent(
      {
        type: "message_start",
        message: {
          role: "assistant",
          content: [{ type: "text", text: "hello" }],
        },
      } as unknown as PiAgentEvent,
      "run-1",
      turns,
    );
    expect(mapped).toMatchObject({ type: "message", content: "hello" });
  });

  it("drops event types this adapter does not yet map", () => {
    const turns = createTurnCounter();
    const mapped = toContractsEvent(
      { type: "message_update" } as unknown as PiAgentEvent,
      "run-1",
      turns,
    );
    expect(mapped).toBeNull();
  });
});
