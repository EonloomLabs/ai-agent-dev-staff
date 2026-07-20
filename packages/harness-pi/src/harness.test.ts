import type { AgentEvent } from "@agent-os/contracts";
import { describe, expect, it } from "vitest";
import { createPiHarness } from "./harness.js";

describe("createPiHarness", () => {
  it("constructs a real Pi Agent and exposes a working unsubscribe function", () => {
    const events: AgentEvent[] = [];
    const harness = createPiHarness("run-1", (event) => events.push(event));

    expect(harness.agent).toBeDefined();
    expect(typeof harness.unsubscribe).toBe("function");

    harness.unsubscribe();
  });
});
