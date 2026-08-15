import { describe, expect, it } from "vitest";
import { AgentCardSchema, a2aEndpoints, checkCapabilities } from "./agent-card.js";

describe("AgentCardSchema", () => {
  it("accepts a card that carries fields we do not model", () => {
    const parsed = AgentCardSchema.safeParse({
      name: "Researcher",
      capabilities: { streaming: true, somethingNew: 1 },
      futureField: "ok",
    });
    expect(parsed.success).toBe(true);
  });

  it("rejects a card missing a field we drive on", () => {
    const parsed = AgentCardSchema.safeParse({ capabilities: { streaming: true } });
    expect(parsed.success).toBe(false);
  });
});

describe("checkCapabilities", () => {
  it("passes when the remote declares what the request needs", () => {
    const check = checkCapabilities(
      { name: "Researcher", capabilities: { streaming: true } },
      { streaming: true },
    );
    expect(check.ok).toBe(true);
  });

  it("fails explicitly when streaming is not declared", () => {
    // A5's rule: a capability gap must be an explicit failure. Accepting the
    // run and answering a stream request from `message:send` would look like
    // success and be near-impossible to debug.
    const check = checkCapabilities({ name: "Researcher" }, { streaming: true });
    expect(check.ok).toBe(false);
    if (!check.ok) {
      expect(check.missing).toEqual(["streaming"]);
      expect(check.reason).toContain("Refusing the run");
    }
  });

  it("treats an absent capabilities block as not declared, not as permissive", () => {
    const check = checkCapabilities(
      { name: "Researcher", capabilities: {} },
      { streaming: true },
    );
    expect(check.ok).toBe(false);
  });
});

describe("a2aEndpoints", () => {
  it("builds the three AgentOS A2A paths", () => {
    expect(a2aEndpoints("http://localhost:7777", "researcher")).toEqual({
      card: "http://localhost:7777/a2a/agents/researcher/.well-known/agent-card.json",
      stream: "http://localhost:7777/a2a/agents/researcher/v1/message:stream",
      send: "http://localhost:7777/a2a/agents/researcher/v1/message:send",
    });
  });

  it("tolerates a trailing slash on the base url", () => {
    const { card } = a2aEndpoints("http://localhost:7777/", "researcher");
    expect(card).toBe(
      "http://localhost:7777/a2a/agents/researcher/.well-known/agent-card.json",
    );
  });
});
