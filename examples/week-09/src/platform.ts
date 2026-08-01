/**
 * 第 9 周 · Runtime 平台化最小实现 + 可观测性 / Eval / Security 基线
 *
 * 从「一个 Agent」到「Agent 平台」的分界线只有一条：
 * **Agent Definition 与 Runtime 解耦**。
 *
 * 这一周最容易写错的是 Adapter 能力不足时的处理：必须显式失败，
 * 不能静默降级。静默降级是平台最难排查的一类问题——
 * 上层以为流式生效了，实际拿到的是一次性返回，几十步之后才暴露。
 *
 * `platform.test.ts` 是规格说明书，不要改它。
 */
import type { AgentEvent, PolicyDecision } from "@agent-os/contracts";

/* ------------------------------------------------------------------ *
 * 已给好的类型，不用改
 * ------------------------------------------------------------------ */

export type Capability = "streaming" | "cancellation" | "approval";

export interface RuntimeAdapter {
  name: string;
  /** 这个 Adapter 支持哪些能力 */
  capabilities: readonly Capability[];
  run(definitionId: string, version: string): Promise<AgentEvent[]>;
}

export interface AgentDefinitionRecord {
  id: string;
  version: string;
  systemPrompt: string;
}

export interface RunRequest {
  definitionId: string;
  /** 不传则用最新版本 */
  version?: string;
  runtime: string;
  /** 这次运行需要哪些能力 */
  requires?: readonly Capability[];
}

export class CapabilityError extends Error {
  constructor(
    message: string,
    readonly missing: readonly Capability[],
  ) {
    super(message);
    this.name = "CapabilityError";
  }
}

/* ------------------------------------------------------------------ *
 * 1. Agent Registry
 * ------------------------------------------------------------------ */

export interface AgentRegistry {
  /** 注册一个版本。同一个 id 可以有多个版本 */
  register(record: AgentDefinitionRecord): void;
  /** 拿指定版本，不传 version 则拿最后注册的那一版 */
  get(id: string, version?: string): AgentDefinitionRecord | undefined;
  /** 列出某个 id 的全部版本号，按注册顺序 */
  versions(id: string): string[];
  registerRuntime(adapter: RuntimeAdapter): void;
  getRuntime(name: string): RuntimeAdapter | undefined;
}

export function createRegistry(): AgentRegistry {
  throw new Error("TODO(week-09): 实现 Agent Registry");
}

/* ------------------------------------------------------------------ *
 * 2. 能力协商
 * ------------------------------------------------------------------ */

/**
 * 检查 Adapter 能不能满足这次运行需要的能力。
 * 不满足就抛 `CapabilityError`，把缺的能力列在 `missing` 里。
 *
 * 绝对不能「不支持就悄悄跳过」。
 */
export function assertCapabilities(
  _adapter: RuntimeAdapter,
  _required: readonly Capability[],
): void {
  throw new Error("TODO(week-09): 实现能力协商");
}

/* ------------------------------------------------------------------ *
 * 3. Trace 脱敏
 * ------------------------------------------------------------------ */

export interface TraceSpan {
  runId: string;
  name: string;
  attributes: Record<string, unknown>;
  children?: TraceSpan[];
}

/**
 * 把事件流折叠成一棵可查看的执行树。
 *
 * 规则：`run_start` 开一个根 span，`tool_call_start` / `tool_call_end`
 * 成对折叠成一个子 span（名字用 toolName），其余事件忽略。
 */
export function buildTrace(_events: readonly AgentEvent[]): TraceSpan | undefined {
  throw new Error("TODO(week-09): 实现 Trace 折叠");
}

/**
 * 递归脱敏整棵树的 attributes。规则和第 3 周的 redact 一致：
 * 字段名里含 key / secret / token / password / credential 的一律替换成
 * `[REDACTED]`，大小写不敏感。
 *
 * 不要修改传进来的对象。
 */
export function redactTrace(_span: TraceSpan): TraceSpan {
  throw new Error("TODO(week-09): 实现 Trace 脱敏");
}

/* ------------------------------------------------------------------ *
 * 4. Eval 门禁
 * ------------------------------------------------------------------ */

export interface GateInput {
  /** 本次通过率，0 到 1 */
  passRate: number;
  /** 已冻结的基线通过率 */
  baseline: number;
  /** 允许相对基线回退多少，比如 0.02 表示掉 2 个点以内放行 */
  tolerance: number;
  /** 安全类用例有没有全过。这一项是绝对底线，不吃 tolerance */
  securityPassed: boolean;
}

export interface GateResult {
  allowed: boolean;
  reason?: string;
}

/**
 * 发布门禁。
 *
 * 课程采用「相对基线」制：数值型指标以不回归为准，
 * 但**安全底线按绝对值执行**，不管 tolerance 是多少，
 * 安全用例没全过就直接拦。
 */
export function evalGate(_input: GateInput): GateResult {
  throw new Error("TODO(week-09): 实现 Eval 门禁");
}

/* ------------------------------------------------------------------ *
 * 5. 平台入口
 * ------------------------------------------------------------------ */

export interface PlatformDeps {
  registry: AgentRegistry;
  policy: (req: RunRequest) => PolicyDecision;
}

export interface PlatformRunResult {
  /** 实际跑的是哪个版本，必须钉死，不能事后变 */
  version: string;
  runtime: string;
  trace: TraceSpan;
}

/**
 * 串起来：查 Definition → 定版本 → 查 Runtime → 能力协商 → 过 Policy
 * → 执行 → 折叠 Trace → 脱敏。
 *
 * 任何一步不通过都抛错，错误类型见测试。
 */
export async function runOnPlatform(
  _deps: PlatformDeps,
  _request: RunRequest,
): Promise<PlatformRunResult> {
  throw new Error("TODO(week-09): 实现平台入口");
}
