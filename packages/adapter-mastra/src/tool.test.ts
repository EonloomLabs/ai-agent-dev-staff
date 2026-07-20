import type { ToolContract } from "@agent-os/contracts";
import { ToolRegistry } from "@agent-os/tool-runtime";
import { describe, expect, it } from "vitest";
import { z } from "zod";
import { toMastraTool } from "./tool.js";

const addTool: ToolContract<{ a: number; b: number }, number> = {
  name: "add",
  description: "Add two numbers",
  inputSchema: z.object({ a: z.number(), b: z.number() }),
  execute: async (args) => args.a + args.b,
};

function buildRegistry() {
  const registry = new ToolRegistry();
  registry.register(addTool as ToolContract);
  return registry;
}

describe("toMastraTool", () => {
  it("routes execution through @agent-os/tool-runtime and returns the result", async () => {
    const mastraTool = toMastraTool(addTool as ToolContract, buildRegistry(), [
      "add",
    ]);
    const result = await mastraTool.execute?.({ a: 2, b: 3 }, {} as never);
    expect(result).toBe("5");
  });

  it("throws when the tool is not on the allow-list", async () => {
    const mastraTool = toMastraTool(addTool as ToolContract, buildRegistry(), []);
    await expect(
      mastraTool.execute?.({ a: 2, b: 3 }, {} as never),
    ).rejects.toThrow(/not on the allow-list/);
  });
});
