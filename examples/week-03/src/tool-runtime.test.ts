/**
 * 这个文件是规格说明书，不要改它。
 *
 * 每个 describe 对应第 3 周的一条验收标准。全绿即通关。
 */
import { describe, expect, it, vi } from "vitest";
import { z } from "zod";
import type { ToolContract } from "@agent-os/contracts";
import {
  assertWritablePath,
  createAuditLog,
  createIdempotencyStore,
  createRiskPolicy,
  executeTool,
  redact,
  SandboxViolationError,
  ToolRegistry,
} from "#impl";

const echoTool: ToolContract<{ text: string }, string> = {
  name: "echo",
  description: "回显输入",
  inputSchema: z.object({ text: z.string() }),
  execute: async ({ text }) => text,
};

const deleteTool: ToolContract<{ id: string }, string> = {
  name: "delete_order",
  description: "删除订单（高风险）",
  inputSchema: z.object({ id: z.string() }),
  execute: async ({ id }) => `deleted ${id}`,
};

const baseOptions = { runId: "run-1", callId: "call-1" };

describe("验收：非法参数无法执行", () => {
  it("Registry 拒绝重名注册", () => {
    const registry = new ToolRegistry();
    registry.register(echoTool);
    expect(() => registry.register(echoTool)).toThrow(/already registered|已注册/);
  });

  it("get 拿不到未注册的工具", () => {
    const registry = new ToolRegistry();
    expect(registry.get("nope")).toBeUndefined();
  });

  it("list 返回全部已注册工具", () => {
    const registry = new ToolRegistry();
    registry.register(echoTool);
    registry.register(deleteTool);
    expect(registry.list().map((t) => t.name).sort()).toEqual([
      "delete_order",
      "echo",
    ]);
  });

  it("参数不符合 Schema 时返回错误而不是抛异常", async () => {
    const registry = new ToolRegistry();
    registry.register(echoTool);
    const result = await executeTool(
      {
        registry,
        policy: createRiskPolicy({ riskLevels: { echo: "read" } }),
        audit: createAuditLog(),
      },
      "echo",
      { text: 123 },
      baseOptions,
    );
    expect(result.isError).toBe(true);
  });

  it("未知工具返回错误", async () => {
    const result = await executeTool(
      {
        registry: new ToolRegistry(),
        policy: createRiskPolicy({ riskLevels: {} }),
        audit: createAuditLog(),
      },
      "ghost",
      {},
      baseOptions,
    );
    expect(result.isError).toBe(true);
    expect(result.content).toMatch(/ghost/);
  });
});

describe("验收：高风险工具进入审批状态", () => {
  // 注意：不能在 describe 体里直接调 createRiskPolicy。
  // describe 体在收集阶段就会执行，stub 抛错会让整个文件一个测试都跑不起来，
  // 你会看到 "no tests" 而不是红色的 TODO 清单。
  const makePolicy = () =>
    createRiskPolicy({
      riskLevels: {
        echo: "read",
        update_price: "write",
        delete_order: "high-risk",
      },
    });

  it("read 放行", async () => {
    expect(
      await makePolicy()({ toolName: "echo", args: {}, runId: "r" }),
    ).toMatchObject({ action: "allow" });
  });

  it("write 放行", async () => {
    expect(
      await makePolicy()({ toolName: "update_price", args: {}, runId: "r" }),
    ).toMatchObject({ action: "allow" });
  });

  it("high-risk 需要审批", async () => {
    expect(
      await makePolicy()({ toolName: "delete_order", args: {}, runId: "r" }),
    ).toMatchObject({ action: "require_approval" });
  });

  it("未登记的工具默认拒绝", async () => {
    expect(
      await makePolicy()({ toolName: "unknown_tool", args: {}, runId: "r" }),
    ).toMatchObject({ action: "deny" });
  });

  it("require_approval 的工具不会被真的执行", async () => {
    const spy = vi.fn(async () => "should not run");
    const registry = new ToolRegistry();
    registry.register({ ...deleteTool, execute: spy });

    const result = await executeTool(
      { registry, policy: makePolicy(), audit: createAuditLog() },
      "delete_order",
      { id: "o-1" },
      baseOptions,
    );

    expect(spy).not.toHaveBeenCalled();
    expect(result.isError).toBe(true);
  });
});

describe("验收：路径穿越与受保护文件写入被拒绝", () => {
  const opts = {
    workspaceRoot: "/workspace",
    protectedPaths: [".env", "config/secrets.json"],
  };

  it("workspace 内的普通路径放行", () => {
    expect(() => assertWritablePath("/workspace/src/a.ts", opts)).not.toThrow();
  });

  it("相对路径穿越被拒绝", () => {
    expect(() =>
      assertWritablePath("/workspace/../etc/passwd", opts),
    ).toThrow(SandboxViolationError);
  });

  it("workspace 之外的绝对路径被拒绝", () => {
    expect(() => assertWritablePath("/etc/passwd", opts)).toThrow(
      SandboxViolationError,
    );
  });

  it("前缀相同但不在 workspace 内的路径被拒绝", () => {
    // /workspace-evil 以 /workspace 开头，但不是它的子目录
    expect(() => assertWritablePath("/workspace-evil/x", opts)).toThrow(
      SandboxViolationError,
    );
  });

  it("受保护路径被拒绝", () => {
    expect(() => assertWritablePath("/workspace/.env", opts)).toThrow(
      SandboxViolationError,
    );
    expect(() =>
      assertWritablePath("/workspace/config/secrets.json", opts),
    ).toThrow(SandboxViolationError);
  });

  it("绕一圈回到受保护路径也被拒绝", () => {
    expect(() =>
      assertWritablePath("/workspace/src/../.env", opts),
    ).toThrow(SandboxViolationError);
  });
});

describe("验收：写操作要求幂等键", () => {
  it("同一个 key 只执行一次", async () => {
    const store = createIdempotencyStore();
    const fn = vi.fn(async () => "done");

    const a = await store.runOnce("key-1", fn);
    const b = await store.runOnce("key-1", fn);

    expect(fn).toHaveBeenCalledTimes(1);
    expect(a).toBe("done");
    expect(b).toBe("done");
  });

  it("不同 key 各执行一次", async () => {
    const store = createIdempotencyStore();
    const fn = vi.fn(async () => "done");
    await store.runOnce("a", fn);
    await store.runOnce("b", fn);
    expect(fn).toHaveBeenCalledTimes(2);
  });

  it("Executor 传了 idempotencyKey 时，重复调用不重复执行", async () => {
    const spy = vi.fn(async () => "created");
    const registry = new ToolRegistry();
    registry.register({
      name: "create_draft",
      description: "创建草稿",
      inputSchema: z.object({}),
      execute: spy,
    });
    const deps = {
      registry,
      policy: createRiskPolicy({ riskLevels: { create_draft: "write" } }),
      audit: createAuditLog(),
      idempotency: createIdempotencyStore(),
    };

    await executeTool(deps, "create_draft", {}, { ...baseOptions, idempotencyKey: "k" });
    await executeTool(deps, "create_draft", {}, { ...baseOptions, idempotencyKey: "k" });

    expect(spy).toHaveBeenCalledTimes(1);
  });
});

describe("验收：Tool 日志不泄漏 Secret", () => {
  it("常见敏感字段名被脱敏", () => {
    const out = redact({
      apiKey: "sk-real-secret",
      password: "hunter2",
      access_token: "tok",
      normalField: "keep me",
    }) as Record<string, unknown>;

    expect(out.apiKey).toBe("[REDACTED]");
    expect(out.password).toBe("[REDACTED]");
    expect(out.access_token).toBe("[REDACTED]");
    expect(out.normalField).toBe("keep me");
  });

  it("嵌套对象里的敏感字段也要脱敏", () => {
    const out = redact({ nested: { secret: "s", ok: 1 } }) as {
      nested: Record<string, unknown>;
    };
    expect(out.nested.secret).toBe("[REDACTED]");
    expect(out.nested.ok).toBe(1);
  });

  it("脱敏不修改原对象", () => {
    const input = { token: "abc" };
    redact(input);
    expect(input.token).toBe("abc");
  });
});

describe("验收：每次执行可追踪", () => {
  it("成功、拒绝、审批三种结局都落审计", async () => {
    const registry = new ToolRegistry();
    registry.register(echoTool);
    registry.register(deleteTool);
    const audit = createAuditLog();
    const deps = {
      registry,
      policy: createRiskPolicy({
        riskLevels: { echo: "read", delete_order: "high-risk" },
      }),
      audit,
    };

    await executeTool(deps, "echo", { text: "hi" }, baseOptions);
    await executeTool(deps, "delete_order", { id: "o" }, baseOptions);
    await executeTool(deps, "ghost", {}, baseOptions);

    const actions = audit.entries().map((e) => e.decision);
    expect(audit.entries()).toHaveLength(3);
    expect(actions).toContain("allow");
    expect(actions).toContain("require_approval");
    expect(actions).toContain("deny");
  });

  it("审计里的参数已经脱敏", async () => {
    const registry = new ToolRegistry();
    registry.register({
      name: "login",
      description: "登录",
      inputSchema: z.object({ password: z.string() }),
      execute: async () => "ok",
    });
    const audit = createAuditLog();

    await executeTool(
      {
        registry,
        policy: createRiskPolicy({ riskLevels: { login: "write" } }),
        audit,
      },
      "login",
      { password: "hunter2" },
      baseOptions,
    );

    expect(JSON.stringify(audit.entries())).not.toContain("hunter2");
  });
});

describe("验收：超时与取消", () => {
  it("超时返回错误而不是一直挂着", async () => {
    const registry = new ToolRegistry();
    registry.register({
      name: "slow",
      description: "很慢",
      inputSchema: z.object({}),
      execute: () => new Promise(() => {}),
    });

    const result = await executeTool(
      {
        registry,
        policy: createRiskPolicy({ riskLevels: { slow: "read" } }),
        audit: createAuditLog(),
      },
      "slow",
      {},
      { ...baseOptions, timeoutMs: 20 },
    );

    expect(result.isError).toBe(true);
    expect(result.content).toMatch(/timed out|超时/i);
  });

  it("工具自己抛错时返回错误结果，不向外抛", async () => {
    const registry = new ToolRegistry();
    registry.register({
      name: "boom",
      description: "会炸",
      inputSchema: z.object({}),
      execute: async () => {
        throw new Error("kaboom");
      },
    });

    const result = await executeTool(
      {
        registry,
        policy: createRiskPolicy({ riskLevels: { boom: "read" } }),
        audit: createAuditLog(),
      },
      "boom",
      {},
      baseOptions,
    );

    expect(result.isError).toBe(true);
    expect(result.content).toMatch(/kaboom/);
  });
});
