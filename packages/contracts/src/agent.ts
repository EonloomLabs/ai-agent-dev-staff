import type { ToolContract } from "./tool.js";

/**
 * Business definition of an agent. Deliberately holds no framework-private
 * types (no Pi `Agent`, no LangGraph `StateGraph`, no Mastra `Agent`) so the
 * same definition can be run through any Runtime Adapter — see ADR-001.
 */
export interface AgentDefinition {
  id: string;
  name: string;
  systemPrompt: string;
  model: string;
  tools: ToolContract[];
  maxTurns?: number;
}
