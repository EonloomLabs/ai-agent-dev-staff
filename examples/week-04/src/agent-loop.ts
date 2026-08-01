/**
 * 第 4 周 · Native Agent Harness 与事件协议
 *
 * 这是整个基础版最核心的一周。写完这个循环，你看任何 Agent 框架
 * 都能立刻定位它在哪一层做了什么。
 *
 * `agent-loop.test.ts` 是规格说明书，不要改它。
 * 模型和工具都用了桩，所以这一周不需要任何 API Key。
 */
import type { AgentEvent } from "@agent-os/contracts";

/* ------------------------------------------------------------------ *
 * 模型与工具的桩接口（已给好，不用改）
 * ------------------------------------------------------------------ */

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

/** 模型这一步要么给最终答案，要么要求调工具 */
export type ModelResponse =
  | { kind: "final"; text: string; tokens: number }
  | { kind: "tool_calls"; calls: ModelToolCall[]; tokens: number };

export interface ModelStub {
  (messages: readonly LoopMessage[]): Promise<ModelResponse>;
}

export interface LoopMessage {
  role: "user" | "assistant" | "tool";
  content: string;
  toolCallId?: string;
}

export interface ToolStub {
  (name: string, args: unknown): Promise<string>;
}

/* ------------------------------------------------------------------ *
 * 预算与停止条件
 * ------------------------------------------------------------------ */

export interface Budget {
  /** 最多跑几步（一步 = 一次模型调用） */
  maxSteps?: number;
  /** 累计 token 上限 */
  maxTokens?: number;
}

/**
 * 循环级的停止原因。
 *
 * 注意它和 `@agent-os/contracts` 里的 `StopReason`
 * （"stop" | "tool_call" | "length" | "error" | "aborted"）**对不上**：
 * 契约那套描述的是「模型为什么停」，这里描述的是「循环为什么停」，
 * 预算超限、重复调用这类原因契约里根本没有对应值。
 *
 * 这是一个真实的事件契约缺口。发 `run_end` 事件时你得做一次映射，
 * 映射规则见测试。第 9 周做 Trace Explorer 时这个缺口会再次出现，
 * 到时候你就知道为什么事件协议要带版本号了。
 */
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
  /** 有最终答案就是它，被拦下来就是 undefined */
  answer?: string;
  stopReason: LoopStopReason;
  steps: number;
  tokensUsed: number;
  events: AgentEvent[];
}

/* ------------------------------------------------------------------ *
 * 要实现的东西
 * ------------------------------------------------------------------ */

/**
 * 判断这次工具调用是不是和之前某次完全一样（同名 + 同参数）。
 * 用来做 Tool Call 去重。
 *
 * 提示：参数是任意对象，直接比引用没用；也不能只比 JSON.stringify，
 * 因为对象键顺序不同但语义相同的情况要算重复。
 */
export function isDuplicateCall(
  _call: ModelToolCall,
  _previous: readonly ModelToolCall[],
): boolean {
  throw new Error("TODO(week-04): 实现 Tool Call 去重判定");
}

/**
 * Agent Loop 本体。
 *
 * 循环结构：构建上下文 → 调模型 → 有没有工具调用
 *   没有 → 返回 final
 *   有   → 去重检查 → 执行工具 → 结果追加回消息 → 回到调模型
 *
 * 三道拦截（预算超限、重复调用、取消）在循环的任意一步命中，
 * 都要立刻停下并给出对应的 stopReason，不能继续烧钱。
 *
 * 事件：每一步都要往 events 里追加，具体要求见测试。
 */
export async function runAgentLoop(_options: RunOptions): Promise<RunResult> {
  throw new Error("TODO(week-04): 实现 Agent Loop");
}
