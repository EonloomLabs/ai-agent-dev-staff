import { describe, expect, it } from "vitest";
import { fromLangChainMessage, toLangChainMessage } from "./messages.js";

describe("message conversion", () => {
  it("round-trips a user message", () => {
    const lc = toLangChainMessage({ role: "user", content: "hi" });
    expect(fromLangChainMessage(lc)).toEqual({ role: "user", content: "hi" });
  });

  it("round-trips an assistant message", () => {
    const lc = toLangChainMessage({ role: "assistant", content: "hello there" });
    expect(fromLangChainMessage(lc)).toEqual({
      role: "assistant",
      content: "hello there",
    });
  });

  it("round-trips a tool message, keeping the tool call id out of the contract shape", () => {
    const lc = toLangChainMessage({
      role: "tool",
      content: "5",
      toolCallId: "call-1",
    });
    const back = fromLangChainMessage(lc);
    expect(back.role).toBe("tool");
    expect(back.content).toBe("5");
  });
});
