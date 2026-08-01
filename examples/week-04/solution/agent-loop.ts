/**
 * 第 4 周参考解。
 *
 * 先自己写 `src/agent-loop.ts`。这一周的价值全在你自己把三道拦截
 * 摆到正确位置的那个过程里，抄一遍等于没学。
 */
import type { AgentEvent } from "@agent-os/contracts";

/**
 * `Omit` 不会在联合类型上分配，直接写 `Omit<AgentEvent, "runId" | "timestamp">`
 * 会把联合塌成一个只剩公共字段的对象，`type: "message"` 需要的 `role`
 * 和 `turn_start` 需要的 `turn` 全都没了。这个分配版才是你要的。
 *
 * 这个类型已经给好，不用改。
 */
type DistributiveOmit<T, K extends PropertyKey> = T extends unknown
  ? Omit<T, K>
  : never;

/** 发事件时你只需要提供除 runId / timestamp 之外的字段 */
export type EmittableEvent = DistributiveOmit<AgentEvent, "runId" | "timestamp">;

export interface ModelToolCall {
  callId: string;
  name: string;
  args: unknown;
}

export type ModelResponse =
  | { kind: "final"; text: string; tokens: number }
  | { kind: "tool_calls"; calls: ModelToolCall[]; tokens: number };

export interface LoopMessage {
  role: "user" | "assistant" | "tool";
  content: string;
  toolCallId?: string;
}

export interface ModelStub {
  (messages: readonly LoopMessage[]): Promise<ModelResponse>;
}

export interface ToolStub {
  (name: string, args: unknown): Promise<string>;
}

export interface Budget {
  maxSteps?: number;
  maxTokens?: number;
}

export type LoopStopReason =
  | "final"
  | "max_steps"
  | "max_tokens"
  | "duplicate_tool_call"
  | "cancelled";

export interface RunOptions {
  runId: string;
  input: string;
  model: ModelStub;
  tool: ToolStub;
  budget?: Budget;
  signal?: AbortSignal;
}

export interface RunResult {
  answer?: string;
  stopReason: LoopStopReason;
  steps: number;
  tokensUsed: number;
  events: AgentEvent[];
}

/** 键排序后再序列化，让 {a,b} 和 {b,a} 得到同一个指纹 */
function fingerprint(value: unknown): string {
  if (value === null || typeof value !== "object") return JSON.stringify(value);
  if (Array.isArray(value)) return `[${value.map(fingerprint).join(",")}]`;
  const entries = Object.entries(value as Record<string, unknown>).sort(
    ([a], [b]) => a.localeCompare(b),
  );
  return `{${entries.map(([k, v]) => `${k}:${fingerprint(v)}`).join(",")}}`;
}

export function isDuplicateCall(
  call: ModelToolCall,
  previous: readonly ModelToolCall[],
): boolean {
  const target = `${call.name}::${fingerprint(call.args)}`;
  return previous.some((p) => `${p.name}::${fingerprint(p.args)}` === target);
}

/** 循环停止原因 → 契约 StopReason。契约里没有预算类的值，统一落到 error */
function toContractStopReason(
  reason: LoopStopReason,
): "stop" | "aborted" | "error" {
  if (reason === "final") return "stop";
  if (reason === "cancelled") return "aborted";
  return "error";
}

export async function runAgentLoop(options: RunOptions): Promise<RunResult> {
  const { runId, input, model, tool, budget = {}, signal } = options;
  const maxSteps = budget.maxSteps ?? 10;

  const events: AgentEvent[] = [];
  const emit = (event: EmittableEvent) =>
    void events.push({ ...event, runId, timestamp: Date.now() } as AgentEvent);

  const messages: LoopMessage[] = [{ role: "user", content: input }];
  const seenCalls: ModelToolCall[] = [];

  let steps = 0;
  let tokensUsed = 0;
  let answer: string | undefined;

  emit({ type: "run_start" });

  const finish = (reason: LoopStopReason): RunResult => {
    emit({ type: "run_end", stopReason: toContractStopReason(reason) });
    return { answer, stopReason: reason, steps, tokensUsed, events };
  };

  // 取消要在进循环之前先查一次，否则已经 abort 的 signal 还会白调一次模型
  if (signal?.aborted) return finish("cancelled");

  while (true) {
    if (signal?.aborted) return finish("cancelled");
    if (steps >= maxSteps) return finish("max_steps");

    emit({ type: "turn_start", turn: steps });
    const response = await model(messages);
    steps += 1;
    tokensUsed += response.tokens;

    if (response.kind === "final") {
      answer = response.text;
      messages.push({ role: "assistant", content: response.text });
      emit({ type: "message", role: "assistant", content: response.text });
      emit({ type: "turn_end", turn: steps - 1 });
      return finish("final");
    }

    // token 预算在拿到本步用量之后才判定，这样超限的那一步也会被计入
    if (budget.maxTokens !== undefined && tokensUsed >= budget.maxTokens) {
      emit({ type: "turn_end", turn: steps - 1 });
      return finish("max_tokens");
    }

    for (const call of response.calls) {
      if (isDuplicateCall(call, seenCalls)) {
        emit({
          type: "error",
          message: `重复调用 ${call.name}，参数与之前完全相同`,
        });
        emit({ type: "turn_end", turn: steps - 1 });
        return finish("duplicate_tool_call");
      }
      seenCalls.push(call);

      emit({
        type: "tool_call_start",
        callId: call.callId,
        toolName: call.name,
      });

      let content: string;
      let isError = false;
      try {
        content = await tool(call.name, call.args);
      } catch (error) {
        isError = true;
        content = error instanceof Error ? error.message : String(error);
      }

      emit({
        type: "tool_call_end",
        callId: call.callId,
        toolName: call.name,
        isError,
      });

      // 工具失败不终止 Run，把错误当作反馈回灌，让模型自己换个办法
      messages.push({ role: "tool", content, toolCallId: call.callId });
      emit({ type: "message", role: "tool", content });
    }

    emit({ type: "turn_end", turn: steps - 1 });
  }
}
