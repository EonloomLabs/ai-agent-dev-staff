/**
 * 第 9 周参考解。
 *
 * 先自己写 `src/platform.ts`。这一周最值得自己想清楚的是
 * 「能力不足时 Adapter 一次都不该被调用」和「安全底线不吃容差」。
 */
import type { AgentEvent, PolicyDecision } from "@agent-os/contracts";

export type Capability = "streaming" | "cancellation" | "approval";

export interface RuntimeAdapter {
  name: string;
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
  version?: string;
  runtime: string;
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

export interface AgentRegistry {
  register(record: AgentDefinitionRecord): void;
  get(id: string, version?: string): AgentDefinitionRecord | undefined;
  versions(id: string): string[];
  registerRuntime(adapter: RuntimeAdapter): void;
  getRuntime(name: string): RuntimeAdapter | undefined;
}

export function createRegistry(): AgentRegistry {
  const defs = new Map<string, AgentDefinitionRecord[]>();
  const runtimes = new Map<string, RuntimeAdapter>();

  return {
    register(record) {
      const list = defs.get(record.id) ?? [];
      list.push(record);
      defs.set(record.id, list);
    },
    get(id, version) {
      const list = defs.get(id);
      if (!list || list.length === 0) return undefined;
      if (version === undefined) return list[list.length - 1];
      return list.find((r) => r.version === version);
    },
    versions(id) {
      return (defs.get(id) ?? []).map((r) => r.version);
    },
    registerRuntime(adapter) {
      runtimes.set(adapter.name, adapter);
    },
    getRuntime(name) {
      return runtimes.get(name);
    },
  };
}

export function assertCapabilities(
  adapter: RuntimeAdapter,
  required: readonly Capability[],
): void {
  const have = new Set(adapter.capabilities);
  const missing = required.filter((cap) => !have.has(cap));
  if (missing.length > 0) {
    throw new CapabilityError(
      `Runtime "${adapter.name}" 不支持：${missing.join(", ")}`,
      missing,
    );
  }
}

export interface TraceSpan {
  runId: string;
  name: string;
  attributes: Record<string, unknown>;
  children?: TraceSpan[];
}

export function buildTrace(
  events: readonly AgentEvent[],
): TraceSpan | undefined {
  const start = events.find((e) => e.type === "run_start");
  if (!start) return undefined;

  const children: TraceSpan[] = [];
  const open = new Map<string, TraceSpan>();

  for (const event of events) {
    if (event.type === "tool_call_start") {
      const span: TraceSpan = {
        runId: event.runId,
        name: event.toolName,
        attributes: { callId: event.callId },
      };
      open.set(event.callId, span);
      children.push(span);
    }
    if (event.type === "tool_call_end") {
      const span = open.get(event.callId);
      if (span) span.attributes.isError = event.isError;
    }
  }

  return { runId: start.runId, name: "run", attributes: {}, children };
}

const SENSITIVE = /(key|secret|token|password|passwd|credential)/i;

function redactValue(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(redactValue);
  if (value === null || typeof value !== "object") return value;
  const out: Record<string, unknown> = {};
  for (const [k, v] of Object.entries(value as Record<string, unknown>)) {
    out[k] = SENSITIVE.test(k) ? "[REDACTED]" : redactValue(v);
  }
  return out;
}

export function redactTrace(span: TraceSpan): TraceSpan {
  return {
    ...span,
    attributes: redactValue(span.attributes) as Record<string, unknown>,
    children: span.children?.map(redactTrace),
  };
}

export interface GateInput {
  passRate: number;
  baseline: number;
  tolerance: number;
  securityPassed: boolean;
}

export interface GateResult {
  allowed: boolean;
  reason?: string;
}

export function evalGate(input: GateInput): GateResult {
  // 安全底线先判，且按绝对值执行。
  // 放在后面或者让它吃 tolerance，就等于允许用整体通过率抵消安全问题。
  if (!input.securityPassed) {
    return { allowed: false, reason: "安全用例未全部通过，安全底线不接受容差" };
  }
  if (input.passRate < input.baseline - input.tolerance) {
    return {
      allowed: false,
      reason: `通过率 ${input.passRate} 相对基线 ${input.baseline} 回退超过容差 ${input.tolerance}`,
    };
  }
  return { allowed: true };
}

export interface PlatformDeps {
  registry: AgentRegistry;
  policy: (req: RunRequest) => PolicyDecision;
}

export interface PlatformRunResult {
  version: string;
  runtime: string;
  trace: TraceSpan;
}

export async function runOnPlatform(
  deps: PlatformDeps,
  request: RunRequest,
): Promise<PlatformRunResult> {
  const definition = deps.registry.get(request.definitionId, request.version);
  if (!definition) {
    throw new Error(
      `未知 Agent Definition "${request.definitionId}"${
        request.version ? ` @ ${request.version}` : ""
      }`,
    );
  }

  const adapter = deps.registry.getRuntime(request.runtime);
  if (!adapter) throw new Error(`未知 Runtime "${request.runtime}"`);

  // 能力协商必须排在执行之前。放到后面就成了静默降级：
  // 调用方以为流式生效了，实际拿到的是一次性返回。
  assertCapabilities(adapter, request.requires ?? []);

  const decision = deps.policy(request);
  if (decision.action !== "allow") {
    throw new Error(decision.reason ?? "策略拒绝了这次运行");
  }

  const events = await adapter.run(definition.id, definition.version);
  const trace = buildTrace(events);
  if (!trace) throw new Error("事件流里没有 run_start，无法构建执行树");

  return {
    version: definition.version,
    runtime: adapter.name,
    trace: redactTrace(trace),
  };
}
