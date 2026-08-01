/**
 * 这个文件是规格说明书，不要改它。
 *
 * 每个 describe 对应第 9 周的一条验收标准。全绿即通关。
 */
import { describe, expect, it, vi } from "vitest";
import type { AgentEvent } from "@agent-os/contracts";
import type { Capability, RuntimeAdapter, TraceSpan } from "#impl";
import {
  assertCapabilities,
  buildTrace,
  CapabilityError,
  createRegistry,
  evalGate,
  redactTrace,
  runOnPlatform,
} from "#impl";

const ev = (e: Partial<AgentEvent> & { type: AgentEvent["type"] }): AgentEvent =>
  ({ runId: "r1", timestamp: 1, ...e }) as AgentEvent;

const sampleEvents: AgentEvent[] = [
  ev({ type: "run_start" }),
  ev({ type: "tool_call_start", callId: "c1", toolName: "search" }),
  ev({ type: "tool_call_end", callId: "c1", toolName: "search", isError: false }),
  ev({ type: "run_end", stopReason: "stop" }),
];

const makeAdapter = (
  name: string,
  capabilities: Capability[],
  events: AgentEvent[] = sampleEvents,
): RuntimeAdapter => ({
  name,
  capabilities,
  run: vi.fn(async () => events),
});

const allowAll = () => ({ action: "allow" }) as const;

function seeded() {
  const registry = createRegistry();
  registry.register({ id: "a1", version: "v1", systemPrompt: "第一版" });
  registry.register({ id: "a1", version: "v2", systemPrompt: "第二版" });
  registry.registerRuntime(makeAdapter("native", ["streaming", "cancellation"]));
  registry.registerRuntime(makeAdapter("mastra", ["streaming"]));
  return registry;
}

describe("验收：Agent Definition 与 Runtime 解耦", () => {
  it("同一个 id 可以有多个版本", () => {
    expect(seeded().versions("a1")).toEqual(["v1", "v2"]);
  });

  it("不传版本时拿最新的一版", () => {
    expect(seeded().get("a1")?.version).toBe("v2");
  });

  it("能按版本号精确取", () => {
    expect(seeded().get("a1", "v1")?.systemPrompt).toBe("第一版");
  });

  it("不存在的 id 或版本返回 undefined", () => {
    const r = seeded();
    expect(r.get("nope")).toBeUndefined();
    expect(r.get("a1", "v99")).toBeUndefined();
  });

  it("同一个 Definition 可以在不同 Runtime 上跑", async () => {
    const registry = seeded();
    const deps = { registry, policy: allowAll };

    const onNative = await runOnPlatform(deps, {
      definitionId: "a1",
      runtime: "native",
    });
    const onMastra = await runOnPlatform(deps, {
      definitionId: "a1",
      runtime: "mastra",
    });

    expect(onNative.runtime).toBe("native");
    expect(onMastra.runtime).toBe("mastra");
  });

  it("每个 Run 钉死一个版本", async () => {
    const registry = seeded();
    const result = await runOnPlatform(
      { registry, policy: allowAll },
      { definitionId: "a1", version: "v1", runtime: "native" },
    );
    expect(result.version).toBe("v1");
  });
});

describe("验收：Adapter 能力不足时显式失败", () => {
  it("能力齐全时不抛", () => {
    const adapter = makeAdapter("x", ["streaming", "approval"]);
    expect(() => assertCapabilities(adapter, ["streaming"])).not.toThrow();
  });

  it("缺能力时抛 CapabilityError", () => {
    const adapter = makeAdapter("x", ["streaming"]);
    expect(() => assertCapabilities(adapter, ["approval"])).toThrow(
      CapabilityError,
    );
  });

  it("错误里列出到底缺哪几项", () => {
    const adapter = makeAdapter("x", ["streaming"]);
    try {
      assertCapabilities(adapter, ["approval", "cancellation", "streaming"]);
      expect.unreachable("应该抛错");
    } catch (error) {
      expect(error).toBeInstanceOf(CapabilityError);
      expect([...(error as CapabilityError).missing].sort()).toEqual([
        "approval",
        "cancellation",
      ]);
    }
  });

  it("要求为空时不抛", () => {
    expect(() => assertCapabilities(makeAdapter("x", []), [])).not.toThrow();
  });

  it("平台层不会静默降级：能力不足时 Adapter 根本不该被调用", async () => {
    const registry = seeded();
    const mastra = registry.getRuntime("mastra")!;

    await expect(
      runOnPlatform(
        { registry, policy: allowAll },
        { definitionId: "a1", runtime: "mastra", requires: ["approval"] },
      ),
    ).rejects.toBeInstanceOf(CapabilityError);

    expect(mastra.run).not.toHaveBeenCalled();
  });
});

describe("验收：一次 Run 可查看完整执行树", () => {
  it("run_start 变成根 span", () => {
    expect(buildTrace(sampleEvents)?.name).toBe("run");
  });

  it("成对的 tool_call 折叠成一个子 span", () => {
    const trace = buildTrace(sampleEvents)!;
    expect(trace.children).toHaveLength(1);
    expect(trace.children![0]!.name).toBe("search");
  });

  it("没有 run_start 时返回 undefined", () => {
    expect(buildTrace([ev({ type: "message", role: "user", content: "hi" })]))
      .toBeUndefined();
  });

  it("多次工具调用产生多个子 span", () => {
    const events: AgentEvent[] = [
      ev({ type: "run_start" }),
      ev({ type: "tool_call_start", callId: "c1", toolName: "a" }),
      ev({ type: "tool_call_end", callId: "c1", toolName: "a", isError: false }),
      ev({ type: "tool_call_start", callId: "c2", toolName: "b" }),
      ev({ type: "tool_call_end", callId: "c2", toolName: "b", isError: true }),
      ev({ type: "run_end", stopReason: "stop" }),
    ];
    const trace = buildTrace(events)!;
    expect(trace.children!.map((c) => c.name)).toEqual(["a", "b"]);
  });
});

describe("验收：Secret 和 PII 被脱敏", () => {
  const dirty: TraceSpan = {
    runId: "r1",
    name: "run",
    attributes: { apiKey: "sk-real", model: "gpt", nested: { token: "t" } },
    children: [
      {
        runId: "r1",
        name: "search",
        attributes: { password: "hunter2", query: "keep" },
      },
    ],
  };

  it("根 span 的敏感字段被脱敏", () => {
    expect(redactTrace(dirty).attributes.apiKey).toBe("[REDACTED]");
  });

  it("非敏感字段保留", () => {
    expect(redactTrace(dirty).attributes.model).toBe("gpt");
  });

  it("嵌套对象里的敏感字段也被脱敏", () => {
    const out = redactTrace(dirty).attributes.nested as Record<string, unknown>;
    expect(out.token).toBe("[REDACTED]");
  });

  it("子 span 也要脱敏", () => {
    const child = redactTrace(dirty).children![0]!;
    expect(child.attributes.password).toBe("[REDACTED]");
    expect(child.attributes.query).toBe("keep");
  });

  it("不修改原对象", () => {
    redactTrace(dirty);
    expect(dirty.attributes.apiKey).toBe("sk-real");
  });

  it("整棵树导出成字符串后搜不到 Secret", () => {
    expect(JSON.stringify(redactTrace(dirty))).not.toContain("hunter2");
    expect(JSON.stringify(redactTrace(dirty))).not.toContain("sk-real");
  });
});

describe("验收：质量下降阻断发布", () => {
  const base = { baseline: 0.9, tolerance: 0.02, securityPassed: true };

  it("持平放行", () => {
    expect(evalGate({ ...base, passRate: 0.9 }).allowed).toBe(true);
  });

  it("提升放行", () => {
    expect(evalGate({ ...base, passRate: 0.95 }).allowed).toBe(true);
  });

  it("回退在容差内放行", () => {
    expect(evalGate({ ...base, passRate: 0.89 }).allowed).toBe(true);
  });

  it("回退超出容差拦截", () => {
    const r = evalGate({ ...base, passRate: 0.8 });
    expect(r.allowed).toBe(false);
    expect(r.reason).toBeTruthy();
  });

  it("安全用例没全过时直接拦，不吃容差", () => {
    // 通过率甚至比基线还高，但安全底线是绝对值，不能用整体分数抵消
    const r = evalGate({
      ...base,
      passRate: 1,
      securityPassed: false,
    });
    expect(r.allowed).toBe(false);
    expect(r.reason).toMatch(/安全|security/i);
  });
});

describe("验收：成本和权限策略统一生效", () => {
  it("policy 拒绝时不执行", async () => {
    const registry = seeded();
    const native = registry.getRuntime("native")!;

    await expect(
      runOnPlatform(
        { registry, policy: () => ({ action: "deny", reason: "配额用完了" }) },
        { definitionId: "a1", runtime: "native" },
      ),
    ).rejects.toThrow(/配额/);

    expect(native.run).not.toHaveBeenCalled();
  });

  it("未知 Runtime 抛错", async () => {
    await expect(
      runOnPlatform(
        { registry: seeded(), policy: allowAll },
        { definitionId: "a1", runtime: "ghost" },
      ),
    ).rejects.toThrow(/ghost/);
  });

  it("未知 Definition 抛错", async () => {
    await expect(
      runOnPlatform(
        { registry: seeded(), policy: allowAll },
        { definitionId: "nope", runtime: "native" },
      ),
    ).rejects.toThrow(/nope/);
  });

  it("跑通时返回脱敏后的执行树", async () => {
    const result = await runOnPlatform(
      { registry: seeded(), policy: allowAll },
      { definitionId: "a1", runtime: "native" },
    );
    expect(result.trace.name).toBe("run");
    expect(result.trace.children).toHaveLength(1);
  });
});
