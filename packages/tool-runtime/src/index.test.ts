import type { ToolContract } from "@agent-os/contracts";
import { describe, expect, it } from "vitest";
import { z } from "zod";
import { createAllowListPolicy } from "./policy-gate.js";
import { executeTool } from "./execute.js";
import { ToolRegistry } from "./registry.js";

const calculatorTool: ToolContract<{ a: number; b: number }, number> = {
  name: "add",
  description: "Add two numbers",
  inputSchema: z.object({ a: z.number(), b: z.number() }),
  execute: async (args) => args.a + args.b,
};

const slowTool: ToolContract<Record<string, never>, string> = {
  name: "slow",
  description: "Never resolves in time",
  inputSchema: z.object({}),
  execute: () => new Promise((resolve) => setTimeout(() => resolve("done"), 200)),
};

function buildRegistry() {
  const registry = new ToolRegistry();
  registry.register(calculatorTool as ToolContract);
  registry.register(slowTool as ToolContract);
  return registry;
}

describe("executeTool", () => {
  it("runs an allowed tool and returns its result", async () => {
    const registry = buildRegistry();
    const policy = createAllowListPolicy(["add"]);

    const result = await executeTool(registry, policy, "add", { a: 2, b: 3 }, {
      runId: "run-1",
      callId: "call-1",
    });

    expect(result.isError).toBe(false);
    expect(result.content).toBe("5");
  });

  it("denies a tool that is not on the allow-list", async () => {
    const registry = buildRegistry();
    const policy = createAllowListPolicy(["add"]);

    const result = await executeTool(registry, policy, "slow", {}, {
      runId: "run-1",
      callId: "call-2",
    });

    expect(result.isError).toBe(true);
    expect(result.content).toMatch(/not on the allow-list/);
  });

  it("returns an error result for an unknown tool", async () => {
    const registry = buildRegistry();
    const policy = createAllowListPolicy(["add", "does-not-exist"]);

    const result = await executeTool(
      registry,
      policy,
      "does-not-exist",
      {},
      { runId: "run-1", callId: "call-3" },
    );

    expect(result.isError).toBe(true);
    expect(result.content).toMatch(/Unknown tool/);
  });

  it("times out a slow tool instead of hanging forever", async () => {
    const registry = buildRegistry();
    const policy = createAllowListPolicy(["add", "slow"]);

    const result = await executeTool(registry, policy, "slow", {}, {
      runId: "run-1",
      callId: "call-4",
      timeoutMs: 20,
    });

    expect(result.isError).toBe(true);
    expect(result.content).toMatch(/timed out/);
  });
});
