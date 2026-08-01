/**
 * 第 3 周参考解。
 *
 * 先自己写 `src/tool-runtime.ts`，卡住了再看这里。
 * 直接抄一遍学不到东西，这个模块的价值全在你自己踩过的那几个坑上
 * （尤其是路径校验的第 4 条和幂等的并发情况）。
 */
import path from "node:path";
import type {
  PolicyContext,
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

/* ---------------------------------------------------------------- *
 * 1. Tool Registry
 * ---------------------------------------------------------------- */

export class ToolRegistry {
  private tools = new Map<string, AnyToolContract>();

  register(tool: AnyToolContract): void {
    if (this.tools.has(tool.name)) {
      throw new Error(`Tool "${tool.name}" is already registered`);
    }
    this.tools.set(tool.name, tool);
  }

  get(name: string): AnyToolContract | undefined {
    return this.tools.get(name);
  }

  list(): AnyToolContract[] {
    return [...this.tools.values()];
  }
}

/* ---------------------------------------------------------------- *
 * 2. Permission Gate
 * ---------------------------------------------------------------- */

export type RiskLevel = "read" | "write" | "high-risk";

export interface RiskPolicyOptions {
  riskLevels: Record<string, RiskLevel>;
}

export function createRiskPolicy(options: RiskPolicyOptions): PolicyEvaluator {
  return (context: PolicyContext): PolicyDecision => {
    const level = options.riskLevels[context.toolName];
    if (!level) {
      return {
        action: "deny",
        reason: `Tool "${context.toolName}" 未登记风险等级，默认拒绝`,
      };
    }
    if (level === "high-risk") {
      return {
        action: "require_approval",
        reason: `Tool "${context.toolName}" 是高风险操作，需要人工审批`,
      };
    }
    return { action: "allow" };
  };
}

/* ---------------------------------------------------------------- *
 * 3. Sandbox 路径校验
 * ---------------------------------------------------------------- */

export class SandboxViolationError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "SandboxViolationError";
  }
}

export interface SandboxOptions {
  workspaceRoot: string;
  protectedPaths?: string[];
}

export function assertWritablePath(
  filePath: string,
  options: SandboxOptions,
): void {
  const root = path.resolve(options.workspaceRoot);
  const target = path.resolve(root, filePath);

  // 关键：用 relative 判断包含关系，不要用 startsWith。
  // startsWith 会把 /workspace-evil 误判成 /workspace 的子目录。
  const rel = path.relative(root, target);
  const escapes = rel.startsWith("..") || path.isAbsolute(rel);
  if (escapes) {
    throw new SandboxViolationError(
      `路径 ${filePath} 超出 Workspace Root ${root}`,
    );
  }

  for (const protectedPath of options.protectedPaths ?? []) {
    const protectedAbs = path.resolve(root, protectedPath);
    if (target === protectedAbs) {
      throw new SandboxViolationError(`路径 ${filePath} 是受保护路径，不可写`);
    }
  }
}

/* ---------------------------------------------------------------- *
 * 4. 幂等键
 * ---------------------------------------------------------------- */

export interface IdempotencyStore {
  runOnce<T>(key: string, fn: () => Promise<T>): Promise<T>;
}

export function createIdempotencyStore(): IdempotencyStore {
  // 存 Promise 而不是结果值：这样并发调用同一个 key 时，
  // 第二个调用会挂在第一个的 Promise 上，而不是又执行一遍。
  const inflight = new Map<string, Promise<unknown>>();
  return {
    async runOnce<T>(key: string, fn: () => Promise<T>): Promise<T> {
      const existing = inflight.get(key);
      if (existing) return existing as Promise<T>;
      const promise = fn();
      inflight.set(key, promise);
      return promise;
    },
  };
}

/* ---------------------------------------------------------------- *
 * 5. 审计日志
 * ---------------------------------------------------------------- */

export interface AuditEntry {
  runId: string;
  callId: string;
  toolName: string;
  decision: PolicyDecision["action"];
  isError: boolean;
  args: unknown;
}

export interface AuditLog {
  record(entry: AuditEntry): void;
  entries(): AuditEntry[];
}

export function createAuditLog(): AuditLog {
  const rows: AuditEntry[] = [];
  return {
    record: (entry) => void rows.push(entry),
    entries: () => [...rows],
  };
}

const SENSITIVE = /^(.*(key|secret|token|password|passwd|credential).*)$/i;

export function redact(args: unknown): unknown {
  if (Array.isArray(args)) return args.map(redact);
  if (args === null || typeof args !== "object") return args;

  const out: Record<string, unknown> = {};
  for (const [k, v] of Object.entries(args as Record<string, unknown>)) {
    out[k] = SENSITIVE.test(k) ? "[REDACTED]" : redact(v);
  }
  return out;
}

/* ---------------------------------------------------------------- *
 * 6. 统一 Executor
 * ---------------------------------------------------------------- */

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

const DEFAULT_TIMEOUT_MS = 30_000;

export async function executeTool(
  deps: ExecutorDeps,
  toolName: string,
  args: unknown,
  options: ExecuteOptions,
): Promise<ToolResult> {
  const safeArgs = redact(args);
  const fail = (
    content: string,
    decision: PolicyDecision["action"],
  ): ToolResult => {
    deps.audit.record({
      runId: options.runId,
      callId: options.callId,
      toolName,
      decision,
      isError: true,
      args: safeArgs,
    });
    return { callId: options.callId, toolName, isError: true, content };
  };

  const tool = deps.registry.get(toolName);
  if (!tool) return fail(`Unknown tool "${toolName}"`, "deny");

  const decision = await deps.policy({ toolName, args, runId: options.runId });
  if (decision.action !== "allow") {
    return fail(
      decision.reason ?? `Tool "${toolName}" 未被放行`,
      decision.action,
    );
  }

  const parsed = tool.inputSchema.safeParse(args);
  if (!parsed.success) {
    return fail(`参数校验失败：${parsed.error.message}`, "allow");
  }

  const timeoutMs = options.timeoutMs ?? DEFAULT_TIMEOUT_MS;
  const run = () =>
    Promise.race([
      tool.execute(parsed.data, {
        runId: options.runId,
        callId: options.callId,
        signal: options.signal,
      }),
      new Promise<never>((_, reject) =>
        setTimeout(
          () => reject(new Error(`Tool "${toolName}" timed out after ${timeoutMs}ms`)),
          timeoutMs,
        ),
      ),
    ]);

  try {
    const value =
      options.idempotencyKey && deps.idempotency
        ? await deps.idempotency.runOnce(options.idempotencyKey, run)
        : await run();

    deps.audit.record({
      runId: options.runId,
      callId: options.callId,
      toolName,
      decision: "allow",
      isError: false,
      args: safeArgs,
    });

    return {
      callId: options.callId,
      toolName,
      isError: false,
      content: typeof value === "string" ? value : JSON.stringify(value),
      details: value,
    };
  } catch (error) {
    return fail(error instanceof Error ? error.message : String(error), "allow");
  }
}
