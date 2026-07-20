import type { ToolContract } from "@agent-os/contracts";
import { ToolRegistry } from "@agent-os/tool-runtime";
import { describe, expect, it } from "vitest";
import { z } from "zod";
import { buildAgentGraph } from "./graph.js";

const addTool: ToolContract<{ a: number; b: number }, number> = {
  name: "add",
  description: "Add two numbers",
  inputSchema: z.object({ a: z.number(), b: z.number() }),
  execute: async (args) => args.a + args.b,
};

describe("buildAgentGraph", () => {
  it("routes through the tools node once, then ends once the model stops requesting a tool", async () => {
    const registry = new ToolRegistry();
    registry.register(addTool as ToolContract);

    let call = 0;
    const app = buildAgentGraph({
      registry,
      allowedTools: ["add"],
      model: async (messages) => {
        call += 1;
        if (call === 1) {
          return {
            message: { role: "assistant", content: "" },
            toolCall: { id: "call-1", name: "add", arguments: { a: 2, b: 3 } },
          };
        }
        const toolMessage = messages.find((m) => m.role === "tool");
        return {
          message: {
            role: "assistant",
            content: `Result: ${toolMessage?.content}`,
          },
        };
      },
    });

    const result = await app.invoke({
      messages: [{ role: "user", content: "What is 2 + 3?" }],
    });

    const final = result.messages.at(-1);
    expect(final?.content).toBe("Result: 5");
    expect(call).toBe(2);
  });
});
