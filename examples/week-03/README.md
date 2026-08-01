# 第 3 周 · Tool Runtime、Sandbox 与 Permission

对应课程页：[`/docs/basic/week-03`](../../apps/docs/content/docs/basic/week-03.mdx)

## 怎么用

```bash
pnpm --filter @agent-os/example-week-03 test
```

第一次跑会看到 **26 个全红**。这 26 条测试就是第 3 周的验收标准，一条条实现到绿即通关。

只改 `src/tool-runtime.ts`。**不要改测试文件**，它是规格说明书。

想边写边看：

```bash
pnpm --filter @agent-os/example-week-03 test:watch
```

## 六块要实现的东西

| # | 模块 | 对应验收标准 |
| --- | --- | --- |
| 1 | `ToolRegistry` | 非法参数无法执行 |
| 2 | `createRiskPolicy` | 高风险工具进入审批状态 |
| 3 | `assertWritablePath` | 路径穿越与受保护文件写入被拒绝 |
| 4 | `createIdempotencyStore` | 写操作要求幂等键 |
| 5 | `createAuditLog` + `redact` | 每次执行可追踪、日志不泄漏 Secret |
| 6 | `executeTool` | 把前五块串成唯一入口 |

建议顺序就是 1 到 6。前五块互相独立，第 6 块把它们装配起来。

## 三个容易翻车的地方

**路径校验不要用 `startsWith`。** `/workspace-evil/x` 以 `/workspace` 开头，但它不是子目录。测试里专门有一条测这个。用 `path.relative` 判断。

**幂等要存 Promise 而不是结果值。** 存结果值的话，两个并发调用会同时发现「还没结果」，然后都执行一遍。测试目前只测串行，但生产环境这个坑一定会踩到。

**审批和拒绝也要落审计。** 只记成功的调用，出事时你会发现最需要的那条记录恰好没有。

## 卡住了怎么办

1. 先读测试。测试名就是需求描述，断言就是验收条件
2. 参考 `packages/tool-runtime/`，它实现了这里的 Registry、Policy 和 Executor 部分（沙箱和幂等没有，那两块得你自己写）
3. 实在过不去再看 `solution/tool-runtime.ts`

看参考解之前先确认一件事：你是**不知道怎么写**，还是**没读懂需求**。后者的话，回去读测试比看答案有用。

## 验证参考解

```bash
pnpm --filter @agent-os/example-week-03 test:solution
```

这条命令用 `solution/` 里的实现跑同一份测试，应该 26 全绿。它的作用是证明这套规格确实可满足，避免题目本身写错了却没人发现。CI 会跑它。
