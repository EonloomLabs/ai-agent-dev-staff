import { Annotation, END, START, StateGraph } from "@langchain/langgraph";
import type { ModelMessage, ModelToolCall } from "@agent-os/contracts";
import {
  createAllowListPolicy,
  executeTool,
  type ToolRegistry,
} from "@agent-os/tool-runtime";

/**
 * Weeks 10-11 reference: the same `messages` state that the Native Harness
 * threads through a plain loop, expressed as an explicit LangGraph
 * StateGraph instead — this is the point of the framework-adapter pairing
 * from ADR-001 (same business contract, different orchestration model).
 */
export const AgentState = Annotation.Root({
  messages: Annotation<ModelMessage[]>({
    reducer: (current, update) => [...current, ...update],
    default: () => [],
  }),
  pendingToolCall: Annotation<ModelToolCall | undefined>({
    reducer: (_current, update) => update,
    default: () => undefined,
  }),
});

export interface ModelStep {
  message: ModelMessage;
  toolCall?: ModelToolCall;
}

export interface BuildAgentGraphOptions {
  model: (messages: ModelMessage[]) => Promise<ModelStep>;
  registry: ToolRegistry;
  allowedTools: string[];
}

export function buildAgentGraph(options: BuildAgentGraphOptions) {
  const policy = createAllowListPolicy(options.allowedTools);

  const graph = new StateGraph(AgentState)
    .addNode("agent", async (state) => {
      const step = await options.model(state.messages);
      return { messages: [step.message], pendingToolCall: step.toolCall };
    })
    .addNode("tools", async (state) => {
      const call = state.pendingToolCall;
      if (!call) {
        return { messages: [] };
      }

      const result = await executeTool(
        options.registry,
        policy,
        call.name,
        call.arguments,
        { runId: "adapter-langgraph", callId: call.id },
      );

      return {
        messages: [
          {
            role: "tool" as const,
            content: result.content,
            toolCallId: call.id,
          },
        ],
        pendingToolCall: undefined,
      };
    })
    .addEdge(START, "agent")
    .addConditionalEdges(
      "agent",
      (state) => (state.pendingToolCall ? "tools" : END),
      { tools: "tools", [END]: END },
    )
    .addEdge("tools", "agent");

  return graph.compile();
}
