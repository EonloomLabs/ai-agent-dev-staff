# @agent-os/runtime-agno

第六个 Runtime Adapter，也是唯一一个**跨语言跨进程**的。对应进阶版模块 [A10](../../apps/docs/content/docs/advanced/a10-agno.mdx)。

Python 侧的服务在 [`services/agno-os/`](../../services/agno-os/)。

## 和另外五个 Adapter 有什么不同

`harness-native`、`harness-pi`、`adapter-langchain`、`adapter-langgraph`、`adapter-mastra` 都是 TypeScript 同进程，共用同一个 `@agent-os/tool-runtime`。它们全部通过契约测试**只能证明抽象 TypeScript 无关**，因为三件事是被语言和进程免费兜住的：

| | 同进程五个 | 这一个 |
| --- | --- | --- |
| 类型对齐 | 编译期 | 运行期，边界上用 Zod 校验 |
| 取消 | `AbortSignal`，百分之百可靠 | 远端中断请求，**可能确认不了** |
| 事件 | 直接构造对象，不会丢 | 解析 SSE，会丢会乱序 |
| 工具执行 | 统一 `@agent-os/tool-runtime` | **不统一，Permission Gate 失效** |

这个包的四个模块，就是这四行各对应一个。

## 四个模块

### `agent-card.ts` · 能力协商

在执行之前读 Agent Card 并校验。能力不足时**显式失败**，不静默降级。

请求要流式而远端没声明 `streaming` 时，这里会抛错而不是悄悄改用 `message:send`。静默降级看起来像成功，是平台最难排查的一类问题。

### `events.ts` · 事件映射

`MapResult` 的 `dropped` 是一等公民。诱人的捷径是把认不出的远端事件塞进最像的本地类型，那样产出的 Trace 和 Eval 数据集**错但看起来完整**，这是最糟的失败模式。

`DEFAULT_EVENT_MAP` 是数据不是逻辑，可以从一段录下来的事件流重新推导，也可以按版本注入覆盖。表过期了会在 `MappingReport.droppedByName` 里立刻显形。

工具事件缺 `tool_call_id` 时同样直接丢弃，不合成 id：关联不上的 `tool_call_start` 会污染轨迹评测。

### `policy-coverage.ts` · 这个包最值钱的一个数

策略覆盖率的定义：

```text
策略覆盖率 = 真正过了 Permission Gate 的工具调用 / 实际发生的工具调用
```

另外五个 Adapter 永远算不出这个数，因为它们的分母和分子恒等。这里会给出一个小于 1 的值，**那个值就是你抽象的真实边界**，也是[附录 C 第 4 组](../../apps/docs/content/docs/advanced/appendix-c.mdx)的头条指标。

没有观察到工具调用时返回 `null`，不返回 `1.0`。零次调用说明不了任何事，报 1.0 和拿空库做 exit drill 是同一种自欺。

### `client.ts` · A2A 客户端

发现、流式、取消。`CancelOutcome` 有 `unconfirmed` 这一档：本地永远可以停止读取，但远端有没有真停是另一个问题，把「本地已停止读取」报成「已取消」，就是 A5 禁止的静默降级。

## 用法

```ts
import {
  AgnoRuntimeClient,
  emptyMappingReport,
  emptyCoverageReport,
  recordRemoteToolCall,
  formatCoverage,
} from "@agent-os/runtime-agno";

const client = new AgnoRuntimeClient({
  baseUrl: "http://localhost:7777",
  agentId: "gated-researcher",
});

const mapping = emptyMappingReport();
const coverage = emptyCoverageReport();

for await (const event of client.stream("查一下 SKU-1024 的库存", runId, mapping)) {
  bus.publish(event);
  if (event.type === "tool_call_start") {
    recordRemoteToolCall(coverage, event.toolName, toolRuntime.sawCall(event.callId));
  }
}

console.log(formatCoverage(coverage));
console.log(`dropped: ${mapping.dropped}`, mapping.droppedByName);
```

最后两行输出就是这个 Adapter 要交的两份数据：策略覆盖率和事件缺口。

## 跑测试

```bash
pnpm --filter @agent-os/runtime-agno test
```

29 条，全部不依赖网络：`fetch` 和时钟都是注入的。测的是**机制**（丢弃而非强塞、显式失败而非降级、确认不了就说确认不了），不是某个版本的事件名。
