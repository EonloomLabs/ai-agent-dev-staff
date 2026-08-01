/**
 * 第 3 周 · Tool Runtime、Sandbox 与 Permission
 *
 * 这个文件里全是 TODO。跑 `pnpm test` 会看到一片红，
 * 你的任务是把它们一条条实现到绿。
 *
 * 测试文件 `tool-runtime.test.ts` 就是规格说明书，不要改它。
 * 卡住的时候先读测试，测试描述了每个函数该有什么行为。
 *
 * 参考实现：`packages/tool-runtime/`（只覆盖了这里约六成的要求，
 * 沙箱路径校验和幂等键那两块需要你自己写）
 */
import type {
  PolicyDecision,
  PolicyEvaluator,
  ToolContract,
  ToolResult,
} from "@agent-os/contracts";


/**
 * Registry 要存放参数类型各不相同的工具，而 `ToolContract` 在 `execute`
 * 的参数上是逆变的，`ToolContract<{a:number}>` 并不能赋给 `ToolContract<unknown>`。
 * 用这个宽松别名把方差抹掉，调用方就不用到处写 `as ToolContract` 了。
 */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type AnyToolContract = ToolContract<any, any>;

/* ------------------------------------------------------------------ *
 * 1. Tool Registry
 * ------------------------------------------------------------------ */

export class ToolRegistry {
  register(_tool: AnyToolContract): void {
    throw new Error("TODO(week-03): 实现 register，重名要抛错");
  }

  get(_name: string): AnyToolContract | undefined {
    throw new Error("TODO(week-03): 实现 get");
  }

  list(): AnyToolContract[] {
    throw new Error("TODO(week-03): 实现 list");
  }
}

/* ------------------------------------------------------------------ *
 * 2. Permission Gate
 * ------------------------------------------------------------------ */

export type RiskLevel = "read" | "write" | "high-risk";

export interface RiskPolicyOptions {
  /** 工具名到风险等级的映射，没列出的工具一律 deny */
  riskLevels: Record<string, RiskLevel>;
}

/**
 * 按风险等级判定：
 *   read      → allow
 *   write     → allow
 *   high-risk → require_approval
 *   未登记的工具 → deny
 */
export function createRiskPolicy(_options: RiskPolicyOptions): PolicyEvaluator {
  throw new Error("TODO(week-03): 实现按 riskLevel 判定的 Permission Gate");
}

/* ------------------------------------------------------------------ *
 * 3. Sandbox 路径校验
 * ------------------------------------------------------------------ */

/**
 * 沙箱校验失败时必须抛这个错误，不能抛普通 Error。
 * 这个类已经写好了，你不用改它。
 *
 * 为什么要专门定一个类型：测试断言的是 `toThrow(SandboxViolationError)`。
 * 如果只断言「抛了错」，那么 stub 里的 TODO Error 也能让测试变绿，
 * 你会以为自己通过了，其实一行都没实现。
 */
export class SandboxViolationError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "SandboxViolationError";
  }
}

export interface SandboxOptions {
  workspaceRoot: string;
  /** 即使在 workspaceRoot 内也不许写的路径（相对 workspaceRoot） */
  protectedPaths?: string[];
}

/**
 * 校验一个路径能不能写。
 *
 * 要挡住的情况见测试，至少包括：`../` 穿越、绝对路径逃逸、
 * 受保护路径、以及看起来在根内但规范化之后跑出去的路径。
 *
 * 提示：`node:path` 的 `resolve` 和 `relative` 够用了。
 * 失败时抛 `SandboxViolationError`。
 */
export function assertWritablePath(
  _filePath: string,
  _options: SandboxOptions,
): void {
  throw new Error("TODO(week-03): 实现 Workspace Root 与 Protected Path 校验");
}

/* ------------------------------------------------------------------ *
 * 4. 幂等键
 * ------------------------------------------------------------------ */

export interface IdempotencyStore {
  /**
   * 第一次见到这个 key 返回 undefined 并记下它；
   * 之后再见到同一个 key，直接返回上次的结果，不重复执行。
   */
  runOnce<T>(key: string, fn: () => Promise<T>): Promise<T>;
}

export function createIdempotencyStore(): IdempotencyStore {
  throw new Error("TODO(week-03): 实现幂等键，重复的 key 不能重复执行");
}

/* ------------------------------------------------------------------ *
 * 5. 审计日志
 * ------------------------------------------------------------------ */

export interface AuditEntry {
  runId: string;
  callId: string;
  toolName: string;
  decision: PolicyDecision["action"];
  isError: boolean;
  /** 脱敏后的参数，不能包含 Secret */
  args: unknown;
}

export interface AuditLog {
  record(entry: AuditEntry): void;
  entries(): AuditEntry[];
}

export function createAuditLog(): AuditLog {
  throw new Error("TODO(week-03): 实现审计日志");
}

/**
 * 把参数里的敏感字段替换成 `[REDACTED]`。
 * 敏感字段名的判定规则见测试。
 */
export function redact(_args: unknown): unknown {
  throw new Error("TODO(week-03): 实现参数脱敏");
}

/* ------------------------------------------------------------------ *
 * 6. 统一 Executor
 * ------------------------------------------------------------------ */

export interface ExecuteOptions {
  runId: string;
  callId: string;
  timeoutMs?: number;
  signal?: AbortSignal;
  idempotencyKey?: string;
}

export interface ExecutorDeps {
  registry: ToolRegistry;
  policy: PolicyEvaluator;
  audit: AuditLog;
  idempotency?: IdempotencyStore;
}

/**
 * 所有工具调用的唯一入口。串起前面五块：
 * 查 Registry → 过 Policy → 校验参数 → 幂等 → 带超时执行 → 落审计。
 *
 * 任何一步失败都返回 isError 的 ToolResult，不要抛异常出去。
 */
export async function executeTool(
  _deps: ExecutorDeps,
  _toolName: string,
  _args: unknown,
  _options: ExecuteOptions,
): Promise<ToolResult> {
  throw new Error("TODO(week-03): 实现统一 Executor");
}
