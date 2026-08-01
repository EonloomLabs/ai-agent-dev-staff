/**
 * 这个文件是规格说明书，不要改它。
 *
 * 每个 describe 对应第 4 周的一条验收标准。全绿即通关。
 */
import { describe, expect, it, vi } from "vitest";
import { AgentEventSchema } from "@agent-os/contracts";
import type { LoopMessage, ModelResponse, ModelToolCall } from "#impl";
import { isDuplicateCall, runAgentLoop } from "#impl";

/** 按剧本依次返回的模型桩 */
function scriptedModel(script: ModelResponse[]) {
  let i = 0;
  return vi.fn(
    async (_messages: readonly LoopMessage[]): Promise<ModelResponse> =>
      script[Math.min(i++, script.length - 1)]!,
  );
}

const finalStep = (text: string, tokens = 10): ModelResponse => ({
  kind: "final",
  text,
  tokens,
});

const callStep = (
  name: string,
  args: unknown,
  callId = "c1",
  tokens = 10,
): ModelResponse => ({
  kind: "tool_calls",
  calls: [{ callId, name, args }],
  tokens,
});

const okTool = vi.fn(async (name: string) => `${name} 的结果`);

const base = { runId: "run-1", input: "帮我查一下" };

describe("验收：正常路径", () => {
  it("模型直接给最终答案时，一步结束", async () => {
    const result = await runAgentLoop({
      ...base,
      model: scriptedModel([finalStep("答案")]),
      tool: okTool,
    });

    expect(result.answer).toBe("答案");
    expect(result.stopReason).toBe("final");
    expect(result.steps).toBe(1);
  });

  it("有工具调用时，结果回灌上下文后再调一次模型", async () => {
    const model = scriptedModel([
      callStep("search", { q: "x" }),
      finalStep("最终答案"),
    ]);
    const tool = vi.fn(async () => "搜索结果");

    const result = await runAgentLoop({ ...base, model, tool });

    expect(tool).toHaveBeenCalledWith("search", { q: "x" });
    expect(result.answer).toBe("最终答案");
    expect(result.steps).toBe(2);

    // 第二次调模型时，消息里必须能看到工具结果，否则模型等于没拿到信息
    const secondCallMessages = model.mock.calls[1]![0];
    expect(JSON.stringify(secondCallMessages)).toContain("搜索结果");
  });

  it("累计 token 正确", async () => {
    const result = await runAgentLoop({
      ...base,
      model: scriptedModel([callStep("t", {}, "c1", 30), finalStep("done", 12)]),
      tool: okTool,
    });
    expect(result.tokensUsed).toBe(42);
  });
});

describe("验收：最大步骤数生效", () => {
  it("模型一直要调工具时，在 maxSteps 停下", async () => {
    let n = 0;
    const model = vi.fn(async (): Promise<ModelResponse> => {
      n += 1;
      return callStep("loop", { n }, `c${n}`);
    });

    const result = await runAgentLoop({
      ...base,
      model,
      tool: okTool,
      budget: { maxSteps: 3 },
    });

    expect(result.stopReason).toBe("max_steps");
    expect(result.steps).toBe(3);
    expect(model).toHaveBeenCalledTimes(3);
    expect(result.answer).toBeUndefined();
  });
});

describe("验收：Token 预算生效", () => {
  it("累计 token 超过上限时停下", async () => {
    let n = 0;
    const model = vi.fn(async (): Promise<ModelResponse> => {
      n += 1;
      return callStep("loop", { n }, `c${n}`, 40);
    });

    const result = await runAgentLoop({
      ...base,
      model,
      tool: okTool,
      budget: { maxTokens: 100, maxSteps: 50 },
    });

    expect(result.stopReason).toBe("max_tokens");
    expect(result.tokensUsed).toBeGreaterThanOrEqual(100);
    // 超了就得停，不能继续烧
    expect(result.tokensUsed).toBeLessThan(200);
  });
});

describe("验收：重复 Tool Call 可检测", () => {
  const a: ModelToolCall = { callId: "1", name: "search", args: { q: "x", n: 1 } };

  it("同名同参算重复", () => {
    expect(isDuplicateCall({ ...a, callId: "2" }, [a])).toBe(true);
  });

  it("参数键顺序不同但语义相同，也算重复", () => {
    const b: ModelToolCall = { callId: "2", name: "search", args: { n: 1, q: "x" } };
    expect(isDuplicateCall(b, [a])).toBe(true);
  });

  it("参数不同不算重复", () => {
    const b: ModelToolCall = { callId: "2", name: "search", args: { q: "y", n: 1 } };
    expect(isDuplicateCall(b, [a])).toBe(false);
  });

  it("工具名不同不算重复", () => {
    const b: ModelToolCall = { callId: "2", name: "other", args: { q: "x", n: 1 } };
    expect(isDuplicateCall(b, [a])).toBe(false);
  });

  it("历史为空时不算重复", () => {
    expect(isDuplicateCall(a, [])).toBe(false);
  });

  it("循环里检测到重复调用就停下，工具不会被调第二次", async () => {
    const model = vi.fn(async () => callStep("search", { q: "same" }));
    const tool = vi.fn(async () => "结果");

    const result = await runAgentLoop({
      ...base,
      model,
      tool,
      budget: { maxSteps: 10 },
    });

    expect(result.stopReason).toBe("duplicate_tool_call");
    expect(tool).toHaveBeenCalledTimes(1);
  });
});

describe("验收：可中途取消", () => {
  it("已经 abort 的 signal，模型一次都不调", async () => {
    const controller = new AbortController();
    controller.abort();
    const model = vi.fn(async () => finalStep("不该跑到这"));

    const result = await runAgentLoop({
      ...base,
      model,
      tool: okTool,
      signal: controller.signal,
    });

    expect(result.stopReason).toBe("cancelled");
    expect(model).not.toHaveBeenCalled();
  });

  it("跑到一半 abort，下一步就停", async () => {
    const controller = new AbortController();
    let n = 0;
    const model = vi.fn(async (): Promise<ModelResponse> => {
      n += 1;
      if (n === 2) controller.abort();
      return callStep("loop", { n }, `c${n}`);
    });

    const result = await runAgentLoop({
      ...base,
      model,
      tool: okTool,
      signal: controller.signal,
      budget: { maxSteps: 10 },
    });

    expect(result.stopReason).toBe("cancelled");
    expect(result.steps).toBeLessThanOrEqual(3);
  });
});

describe("验收：可输出统一事件流", () => {
  it("所有事件都符合 AgentEventSchema", async () => {
    const result = await runAgentLoop({
      ...base,
      model: scriptedModel([callStep("search", { q: "x" }), finalStep("ok")]),
      tool: okTool,
    });

    for (const event of result.events) {
      expect(() => AgentEventSchema.parse(event)).not.toThrow();
    }
  });

  it("首尾是 run_start 和 run_end", async () => {
    const result = await runAgentLoop({
      ...base,
      model: scriptedModel([finalStep("ok")]),
      tool: okTool,
    });

    expect(result.events.at(0)?.type).toBe("run_start");
    expect(result.events.at(-1)?.type).toBe("run_end");
  });

  it("每个事件都带 runId 和 timestamp", async () => {
    const result = await runAgentLoop({
      ...base,
      model: scriptedModel([finalStep("ok")]),
      tool: okTool,
    });

    for (const event of result.events) {
      expect(event.runId).toBe("run-1");
      expect(typeof event.timestamp).toBe("number");
    }
  });

  it("工具调用产生成对的 start / end 事件", async () => {
    const result = await runAgentLoop({
      ...base,
      model: scriptedModel([callStep("search", { q: "x" }), finalStep("ok")]),
      tool: okTool,
    });

    const starts = result.events.filter((e) => e.type === "tool_call_start");
    const ends = result.events.filter((e) => e.type === "tool_call_end");
    expect(starts).toHaveLength(1);
    expect(ends).toHaveLength(1);
    expect(starts[0]).toMatchObject({ toolName: "search", callId: "c1" });
    expect(ends[0]).toMatchObject({ toolName: "search", isError: false });
  });

  it("工具抛错时，tool_call_end 的 isError 为 true，循环继续", async () => {
    const model = scriptedModel([
      callStep("boom", {}),
      finalStep("我改用别的办法"),
    ]);
    const tool = vi.fn(async () => {
      throw new Error("工具炸了");
    });

    const result = await runAgentLoop({ ...base, model, tool });

    const end = result.events.find((e) => e.type === "tool_call_end");
    expect(end).toMatchObject({ isError: true });
    // 工具失败不该终止整个 Run，模型应该拿到错误反馈继续
    expect(result.stopReason).toBe("final");
  });

  it("run_end 把循环停止原因映射成契约里的 stopReason", async () => {
    // 契约的 StopReason 没有预算类的值，映射规则：
    //   final     → "stop"
    //   cancelled → "aborted"
    //   其余（预算超限、重复调用）→ "error"
    const okRun = await runAgentLoop({
      ...base,
      model: scriptedModel([finalStep("ok")]),
      tool: okTool,
    });
    expect(okRun.events.at(-1)).toMatchObject({
      type: "run_end",
      stopReason: "stop",
    });

    const controller = new AbortController();
    controller.abort();
    const cancelledRun = await runAgentLoop({
      ...base,
      model: scriptedModel([finalStep("x")]),
      tool: okTool,
      signal: controller.signal,
    });
    expect(cancelledRun.events.at(-1)).toMatchObject({
      type: "run_end",
      stopReason: "aborted",
    });

    const cappedRun = await runAgentLoop({
      ...base,
      model: vi.fn(async () => callStep("loop", { r: Math.random() })),
      tool: okTool,
      budget: { maxSteps: 2 },
    });
    expect(cappedRun.events.at(-1)).toMatchObject({
      type: "run_end",
      stopReason: "error",
    });
  });
});
