import type {
  AgentDefinition,
  AgentEvent,
  ModelMessage,
  ModelRequest,
  ModelResponse,
  PolicyEvaluator,
} from "@agent-os/contracts";
import type { ToolRegistry } from "@agent-os/tool-runtime";
import { executeTool } from "@agent-os/tool-runtime";

export interface AgentLoopOptions {
  definition: AgentDefinition;
  model: (request: ModelRequest) => Promise<ModelResponse>;
  toolRuntime: {
    registry: ToolRegistry;
    policy: PolicyEvaluator;
  };
  onEvent?: (event: AgentEvent) => void;
}

const DEFAULT_MAX_TURNS = 8;

/**
 * Week 4 reference implementation: a framework-free Agent Loop running the
 * observe (build context) → think (call the model) → act (execute tools)
 * cycle until the model stops requesting tools or the turn budget runs out.
 * `maxTurns` is the Stop Policy / Budget; there is no cancellation or
 * mid-run recovery here yet — those are separate week-4 exercises.
 */
export async function runAgentLoop(
  options: AgentLoopOptions,
  input: string,
): Promise<ModelMessage[]> {
  const { definition, model, toolRuntime, onEvent } = options;
  const runId = crypto.randomUUID();
  const maxTurns = definition.maxTurns ?? DEFAULT_MAX_TURNS;
  const emit = (event: AgentEvent) => onEvent?.(event);

  emit({ type: "run_start", runId, timestamp: Date.now() });

  const messages: ModelMessage[] = [
    { role: "system", content: definition.systemPrompt },
    { role: "user", content: input },
  ];

  for (let turn = 0; turn < maxTurns; turn++) {
    emit({ type: "turn_start", runId, timestamp: Date.now(), turn });

    const response = await model({
      model: definition.model,
      messages,
      tools: definition.tools.map((tool) => ({
        name: tool.name,
        description: tool.description,
      })),
    });

    messages.push(response.message);
    emit({
      type: "message",
      runId,
      timestamp: Date.now(),
      role: "assistant",
      content: response.message.content,
    });

    if (response.stopReason !== "tool_call" || response.toolCalls.length === 0) {
      emit({ type: "turn_end", runId, timestamp: Date.now(), turn });
      emit({
        type: "run_end",
        runId,
        timestamp: Date.now(),
        stopReason: response.stopReason,
      });
      return messages;
    }

    for (const call of response.toolCalls) {
      emit({
        type: "tool_call_start",
        runId,
        timestamp: Date.now(),
        callId: call.id,
        toolName: call.name,
      });

      const result = await executeTool(
        toolRuntime.registry,
        toolRuntime.policy,
        call.name,
        call.arguments,
        { runId, callId: call.id },
      );

      emit({
        type: "tool_call_end",
        runId,
        timestamp: Date.now(),
        callId: call.id,
        toolName: call.name,
        isError: result.isError,
      });

      messages.push({
        role: "tool",
        content: result.content,
        toolCallId: call.id,
      });
    }

    emit({ type: "turn_end", runId, timestamp: Date.now(), turn });
  }

  emit({
    type: "run_end",
    runId,
    timestamp: Date.now(),
    stopReason: "length",
  });
  return messages;
}
