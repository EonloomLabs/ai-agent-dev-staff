# ADR-001：AI Agent 框架教学策略

## Status

Amended（见下方 2026-07-21 Amendment，原决策的稳定内核与 Pi/Mastra/LangChain 教学边界保持 Accepted）

## Date

2026-07-18（Amendment：2026-07-21）

## Amendment（2026-07-21）：LangGraph 与 AG-UI 深度实现整体迁移进阶版

触发条件对应 Review Triggers 中的“每个课程大版本发布前”一条：基础版需要从约 19 周压缩到约 10 周精简主线，以缩短求职上岗周期。压缩后基础版只保留找工作面试高频考察的最小必要能力，原属于基础版的以下内容整体迁移进阶版，不再回填基础版：

- **LangGraph（原总课表第 10–11 周）**：状态图、Checkpoint、Interrupt、HITL、Replay、time travel、Subgraph 全部内容整体移入进阶版新模块 A3，基础版不再教授 LangGraph，主线不再要求学习者掌握第二个编排框架。
- **AG-UI 自定义前端（原总课表第 23 周）**：整体移入进阶版新模块 A8，基础版毕业项目改用简化 API / CLI 演示替代自定义流式前端。
- **Session / Compaction 深度实现**（JSONL 树、branch / fork / replay、压缩保真度测试）：基础版第 6 周只保留精简版（Context Assembly + 基本 Session Log），深度实现并入进阶版 A2（原 A1+）。
- **Eval 四层方法论与统计显著性全集**、**Security 完整攻击测试集与供应链治理**：基础版第 18–20 周只保留基本追踪、自动化回归测试与基本权限沙箱，方法论全集保留在进阶版附录 B / C（该部分本就以进阶版为主，此次进一步收窄基础版范围）。

进阶版模块字母因插入 LangGraph（A3）与 AG-UI（A8）整体重新编号：A1 Pi（不变）、A2 Session/Compaction/Skills/Extensions 深度实现（原 A1+）、A3 LangGraph（新增）、A4 LangChain（原 A2）、A5 Runtime 平台化全集（原 A3）、A6 Multi-Agent（原 A4）、A7 A2A（原 A5）、A8 AG-UI 深度版（新增）。

本次修订不改变“稳定内核”“Pi 双核心”“Mastra 主实现框架”“LangChain 生态适配专项”的原始决策，只收窄基础版覆盖范围、加深进阶版覆盖范围，详见 [README 24 周总课表归属](../../README.md#24-周总课表归属内容基准不代表基础版实际学习周期) 与 [基础版精简学习节奏](../../README.md#基础版精简学习节奏约-10-周)。

## Context

本课程面向 Senior / Staff AI Agent 工程师，目标是训练可迁移的系统设计、运行时、评测与生产治理能力，而不是让学习者记住某个框架当前版本的 API。

原课程以“原生模型 API → LangChain / LangGraph → Mastra”为主线，容易造成三个问题：

1. 将 Agent Loop、Context、Session、Tool Runtime、事件和恢复等稳定能力隐藏在框架抽象之下；
2. LangChain、LangGraph 与 Mastra 的基础 Agent API 重复，教学时间没有换来相同比例的系统能力；
3. 课程核心模型若直接依赖框架私有类型，框架升级或替换会同时影响业务定义、运行时、评测和 UI。

Pi 与 Mastra 都有较高的课程价值，但服务于不同层次。Pi 适合用于研究最小 Agent Harness、会话和扩展机制；Mastra 适合用于构建 TypeScript 产品中的 Agent、Workflow、Memory 与服务端能力。LangGraph 在显式持久状态图和人工中断方面仍有独特价值；LangChain 的主要价值则是广泛生态与连接器。

## Decision

课程采用 **Harness-first、Mastra + Pi 双核心** 的教学策略，并通过框架无关契约连接全部实现。

### 稳定内核

Agent OS 的以下对象不引用框架私有类型：

- `AgentDefinition`
- `ModelRequest` / `ModelResponse`
- `ToolContract` / `ToolResult`
- `AgentEvent`
- `SessionEvent`
- `PolicyDecision`
- `EvalCase` / `EvalResult`

Pi、Mastra、LangGraph 与 LangChain 通过 Adapter 接入同一 Tool Runtime、Session Store、Policy Engine、Event Bus 和 Eval Dataset。每个框架实现必须保留 Native Harness 基线，并能通过 feature flag 切换。

### Pi：Agent Harness 参考实现

Pi 占两周主线，重点讲授：

- Provider 抽象、Agent Loop、状态与生命周期事件；
- Context Transform、消息转换和上下文预算；
- JSONL Session、树形历史、branch、fork、replay；
- compaction 与 branch summarization；
- Skills 的渐进式披露与 Extensions 的生命周期、工具注册和拦截；
- RPC、JSON Event Stream 与 headless embedding；
- Coding Agent 的 read、search、edit、bash 工具及权限边界；
- 最小核心、包边界与可扩展架构。

不把 TUI 美化、快捷键、完整模型目录或全部扩展示例列为主线要求。

### Mastra：产品级 Agent OS 主实现框架

Mastra 占三周主线，重点讲授：

- Agent、Tool、结构化输出与 Workspace；
- Workflow、Suspend / Resume、Durable Execution；
- Memory、Storage、RAG 与 MCP；
- Background Task、Schedule、Signal 等长任务控制能力；
- Eval、Observability、Server、API 与部署边界；
- 与 Agent Registry、Runtime Adapter、Policy、Event 和 Artifact 的集成。

Durable Agents、Goals、Signals、Agent Controller 等 Beta 或快速演进能力只用于对照实验和趋势观察，不成为毕业项目的不可替换前提。

### LangGraph：持久状态编排专项（进阶版 A3，2026-07-21 起不再是基础版内容）

LangGraph 占两周，重点讲授 StateGraph、条件与循环、Checkpoint、Interrupt、Human-in-the-loop、Replay、time travel、Subgraph、幂等副作用和错误恢复。不重复讲授通用 Model、Tool、Retriever 入门。基础版毕业不要求掌握 LangGraph，只需理解“显式状态图编排”这一类问题的存在，具体实现留给进阶版。

### LangChain：生态适配专项

LangChain 占一周主线，重点讲授 Chat Model、Message、Structured Output、Runnable、Retriever、Middleware、Callback / Trace，以及如何用 Anti-Corruption Layer 隔离框架类型。不使用其高层 Agent 封装替代 Native Harness 教学。

### 课程顺序

课程主线为：

```text
原生模型协议
→ Native Agent Harness
→ Pi Harness 与 Context / Session / Extension（进阶版）
→ RAG
→ LangGraph 持久状态专项（进阶版，2026-07-21 起不含基础版）
→ LangChain 生态 Adapter（进阶版）
→ Mastra Agent OS（基础版主线）
→ Runtime / Observability / Eval / Security（基础版精简 + 进阶版全集）
→ Multi-Agent / A2A / AG-UI（进阶版）
→ Production
```

## Alternatives

### Mastra-only

优点是 TypeScript 产品开发路径最短，课程表面一致性高。缺点是学习者难以看清 Harness 内核，课程对 Mastra API 和生命周期的变化过于敏感，也缺少显式状态图的深入训练。因此不采用。

### Native / Pi-only

优点是原理透明、可控性强、锁定较低。缺点是学习者需要自行补齐 Workflow、Memory、服务端、部署与产品集成，无法充分训练快速交付生产 Agent 产品的能力。因此不采用。

### 四个框架平均分配

优点是表面覆盖广。缺点是重复学习基础 API，容易形成四套互不兼容的作业，且没有时间深入 Session、恢复、评测和治理。因此不采用。

## Consequences

### Positive

- 学习者先理解稳定内核，再理解框架如何实现和取舍这些能力；
- Pi 与 Mastra 的潜力都被纳入主线，但职责互补而不重复；
- LangGraph 和 LangChain 保留最有区分度的价值；
- 统一契约、事件和评测数据支持可量化的框架对照与迁移；
- 框架升级不会迫使 Agent OS 的业务定义、Policy、Eval 或 UI 全面改写。

### Negative

- 课程需要维护 Native、Pi、LangGraph、LangChain、Mastra 多个 Adapter；
- 学习者必须理解契约设计与反腐层，前期心智负担高于单框架教程；
- Pi 源码和 Mastra Beta 能力快速演进，需要定期复核课程实验；
- 对照实验增加测试、可观测性和样例数据的维护成本。

## Review Triggers

出现以下任一条件时复审本 ADR：

- Pi 的 Agent Core、Session 或 Extension 契约发生不兼容变化；
- Mastra 的核心 Agent / Workflow / Memory API 出现重大稳定性变化；
- Mastra Beta 能力转为稳定，或被替代、移除；
- LangGraph 的持久化、Interrupt 或恢复模型发生根本变化；
- LangChain 生态适配价值明显下降，或统一 SDK 覆盖大多数连接器；
- 统一对照实验显示某框架无法满足事件完整性、恢复、成本或可迁移性门禁；
- 每个课程大版本发布前，或至少每 6 个月一次。

## References

- [课程强化设计](../superpowers/specs/2026-07-18-agent-harness-curriculum-design.md)
- [Pi Documentation](https://pi.dev/docs/latest)
- [Pi Agent Core](https://github.com/earendil-works/pi/tree/main/packages/agent)
- [Pi Coding Agent](https://github.com/earendil-works/pi/tree/main/packages/coding-agent)
- [Mastra Documentation](https://mastra.ai/docs)
- [LangGraph Overview](https://docs.langchain.com/oss/javascript/langgraph/overview)
- [LangGraph Persistence](https://docs.langchain.com/oss/python/langgraph/persistence)
- [LangGraph Interrupts](https://docs.langchain.com/oss/python/langgraph/interrupts)
- [LangChain Overview](https://docs.langchain.com/oss/javascript/langchain/overview)
- [MCP Specification](https://modelcontextprotocol.io/specification/latest)
- [AG-UI Documentation](https://docs.ag-ui.com/)
