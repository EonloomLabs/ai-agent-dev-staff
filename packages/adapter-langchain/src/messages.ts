import {
  AIMessage,
  type BaseMessage,
  HumanMessage,
  SystemMessage,
  ToolMessage,
} from "@langchain/core/messages";
import type { ModelMessage } from "@agent-os/contracts";

/** Week 12 reference: the Message anti-corruption layer, one direction. */
export function toLangChainMessage(message: ModelMessage): BaseMessage {
  switch (message.role) {
    case "system":
      return new SystemMessage(message.content);
    case "user":
      return new HumanMessage(message.content);
    case "assistant":
      return new AIMessage(message.content);
    case "tool":
      return new ToolMessage({
        content: message.content,
        tool_call_id: message.toolCallId ?? "",
      });
  }
}

const ROLE_BY_LANGCHAIN_TYPE: Record<string, ModelMessage["role"]> = {
  system: "system",
  human: "user",
  ai: "assistant",
  tool: "tool",
};

/** ...and the other direction. */
export function fromLangChainMessage(message: BaseMessage): ModelMessage {
  return {
    role: ROLE_BY_LANGCHAIN_TYPE[message.type] ?? "assistant",
    content: message.text,
  };
}
