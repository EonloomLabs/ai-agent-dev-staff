import { Agent } from "@mastra/core/agent";
import type { AgentDefinition } from "@agent-os/contracts";
import type { ToolRegistry } from "@agent-os/tool-runtime";
import { toMastraTool } from "./tool.js";

/**
 * Translates the framework-agnostic `AgentDefinition` (ADR-001's stable
 * core) into a real Mastra `Agent`. Calling `.generate()` / `.stream()` on
 * the result still needs a real model provider configured — that is week
 * 13-15 course content, not this scaffold.
 */
export function toMastraAgent(definition: AgentDefinition, registry: ToolRegistry) {
  const allowedTools = definition.tools.map((tool) => tool.name);
  const tools = Object.fromEntries(
    definition.tools.map((tool) => [
      tool.name,
      toMastraTool(tool, registry, allowedTools),
    ]),
  );

  return new Agent({
    id: definition.id,
    name: definition.name,
    instructions: definition.systemPrompt,
    model: definition.model,
    tools,
  });
}
