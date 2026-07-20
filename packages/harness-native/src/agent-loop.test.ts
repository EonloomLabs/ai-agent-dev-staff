import type { AgentDefinition, AgentEvent, ToolContract } from "@agent-os/contracts";
import { createAllowListPolicy, ToolRegistry } from "@agent-os/tool-runtime";
import { describe, expect, it } from "vitest";
import { z } from "zod";
import { runAgentLoop } from "./agent-loop.js";

const addTool: ToolContract<{ a: number; b: number }, number> = {
  name: "add",
  description: "Add two numbers",
  inputSchema: z.object({ a: z.number(), b: z.number() }),
  execute: async (args) => args.a + args.b,
};

function buildDefinition(): AgentDefinition {
  return {
    id: "calc-agent",
    name: "Calculator Agent",
    systemPrompt: "You are a calculator agent.",
    model: "test-model",
    tools: [addTool as ToolContract],
    maxTurns: 4,
  };
}

describe("runAgentLoop", () => {
  it("calls a tool, feeds the result back, and finishes with the final answer", async () => {
    let call = 0;
    const events: AgentEvent[] = [];

    const messages = await runAgentLoop(
      {
        definition: buildDefinition(),
        toolRuntime: {
          registry: (() => {
            const registry = new ToolRegistry();
            registry.register(addTool as ToolContract);
            return registry;
          })(),
          policy: createAllowListPolicy(["add"]),
        },
        onEvent: (event) => events.push(event),
        model: async (request) => {
          call += 1;
          if (call === 1) {
            return {
              message: { role: "assistant", content: "" },
              toolCalls: [{ id: "call-1", name: "add", arguments: { a: 2, b: 3 } }],
              stopReason: "tool_call",
            };
          }
          const toolResult = request.messages.find((m) => m.role === "tool");
          return {
            message: {
              role: "assistant",
              content: `The result is ${toolResult?.content}`,
            },
            toolCalls: [],
            stopReason: "stop",
          };
        },
      },
      "What is 2 + 3?",
    );

    const finalMessage = messages.at(-1);
    expect(finalMessage?.content).toBe("The result is 5");

    const eventTypes = events.map((event) => event.type);
    expect(eventTypes[0]).toBe("run_start");
    expect(eventTypes.at(-1)).toBe("run_end");
    expect(eventTypes.filter((type) => type === "tool_call_start")).toHaveLength(1);
    expect(eventTypes.filter((type) => type === "tool_call_end")).toHaveLength(1);

    const runEnd = events.at(-1);
    expect(runEnd).toMatchObject({ type: "run_end", stopReason: "stop" });
  });

  it("stops at the turn budget instead of looping forever", async () => {
    const definition = { ...buildDefinition(), maxTurns: 2 };
    const events: AgentEvent[] = [];

    await runAgentLoop(
      {
        definition,
        toolRuntime: {
          registry: (() => {
            const registry = new ToolRegistry();
            registry.register(addTool as ToolContract);
            return registry;
          })(),
          policy: createAllowListPolicy(["add"]),
        },
        onEvent: (event) => events.push(event),
        model: async () => ({
          message: { role: "assistant", content: "" },
          toolCalls: [{ id: "call-x", name: "add", arguments: { a: 1, b: 1 } }],
          stopReason: "tool_call",
        }),
      },
      "loop forever please",
    );

    const runEnd = events.at(-1);
    expect(runEnd).toMatchObject({ type: "run_end", stopReason: "length" });
    expect(events.filter((event) => event.type === "turn_start")).toHaveLength(2);
  });
});
