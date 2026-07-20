import type { AgentDefinition, ToolContract } from "@agent-os/contracts";
import { ToolRegistry } from "@agent-os/tool-runtime";
import { describe, expect, it } from "vitest";
import { z } from "zod";
import { toMastraAgent } from "./agent.js";

const addTool: ToolContract<{ a: number; b: number }, number> = {
  name: "add",
  description: "Add two numbers",
  inputSchema: z.object({ a: z.number(), b: z.number() }),
  execute: async (args) => args.a + args.b,
};

describe("toMastraAgent", () => {
  it("constructs a real Mastra Agent from an AgentDefinition", () => {
    const registry = new ToolRegistry();
    registry.register(addTool as ToolContract);

    const definition: AgentDefinition = {
      id: "calc-agent",
      name: "Calculator Agent",
      systemPrompt: "You are a calculator agent.",
      model: "openai/gpt-4o-mini",
      tools: [addTool as ToolContract],
    };

    const agent = toMastraAgent(definition, registry);

    expect(agent.id).toBe("calc-agent");
    expect(agent.name).toBe("Calculator Agent");
  });
});
