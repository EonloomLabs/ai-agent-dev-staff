# 第 9 周 · Runtime 平台化 + 可观测性 / Eval / Security 基线

对应课程页：[`/docs/basic/week-09`](../../apps/docs/content/docs/basic/week-09.mdx)

```bash
pnpm --filter @agent-os/example-week-09 test
```

30 条测试，是几个例子里最多的一周。只改 `src/platform.ts`。

## 五块要实现的东西

| # | 函数 | 对应验收标准 |
| --- | --- | --- |
| 1 | `createRegistry` | Agent Definition 与 Runtime 解耦 |
| 2 | `assertCapabilities` | Adapter 能力不足时显式失败 |
| 3 | `buildTrace` | 一次 Run 可查看完整执行树 |
| 4 | `redactTrace` | Secret 和 PII 被脱敏 |
| 5 | `evalGate` | 质量下降阻断发布 |
| 6 | `runOnPlatform` | 串成平台入口 |

## 两个必须想清楚的设计

**能力协商要排在执行之前。** 放到后面就成了静默降级：调用方以为流式生效了，实际拿到的是一次性返回，几十步之后才暴露问题，而且日志里没有任何线索指向真实原因。测试里有一条验证「能力不足时 Adapter 的 `run` 一次都不该被调用」。

**安全底线不吃容差。** 课程采用相对基线制，数值型指标以不回归为准。但安全用例是绝对值，`securityPassed` 为 false 时直接拦，哪怕整体通过率比基线还高。测试专门构造了这个场景：通过率 100%，但安全没过，必须拦住。允许用整体分数抵消安全问题，等于没有安全门禁。

## 卡住了

```bash
pnpm --filter @agent-os/example-week-09 test:solution   # 30 全绿
```
