# AI Agent Senior / Staff 课程强化设计

## 状态

已批准，等待书面规格确认后实施。

## 日期

2026-07-18

## 背景

现有课程已经覆盖原生模型 API、Tool Runtime、无框架 Agent Loop、RAG、LangGraph、Mastra、Memory、MCP、异步任务、Observability、Eval、安全、Multi-Agent、A2A、Agent UI 与生产部署，并以 Agent OS 作为贯穿式毕业项目。

当前主要问题不是内容缺失，而是课程主线仍以“原生模型 API → LangChain / LangGraph → Mastra”表述。这个顺序容易让学习者把框架 API 当作核心知识，弱化模型之外更稳定的 Agent Harness 能力：上下文管理、工具执行、Session、事件、约束、验证、纠正、恢复与扩展机制。

本次强化需要同时满足以下约束：

- 保持 Senior / Staff Agent 工程与平台工程定位，不转型为通用 AI/ML 百科课程。
- 保持主线 24 周，不通过无限增加课时解决问题。
- 强化 Mastra 与 Pi，但明确二者解决的问题不同。
- 保留 LangGraph 的持久化状态编排价值。
- 保留 LangChain 的生态认知价值，降低重复 API 教学占比。
- Agent OS 的业务定义、事件协议、权限、Eval 与数据模型必须保持框架无关。
- 模型训练、多模态、Text-to-SQL 等继续按前置轨道或选修模块管理。

## 核心决策

课程采用“Mastra + Pi 双主线”方案：

- **Pi 是 Agent Harness 教材和参考实现。** 通过源码与实验学习最小 Agent Runtime、事件流、上下文转换、Session Tree、Compaction、Skills、Extensions、RPC 和 Coding Agent。
- **Mastra 是产品级 Agent 框架和 Agent OS 的主要实现框架。** 用于学习 TypeScript Agent 产品的 Agent、Tool、Workflow、Memory、Workspace、Durable Execution、Background Task、MCP、Eval、Observability、Server 与部署能力。
- **LangGraph 是复杂状态编排专项。** 重点学习显式状态图、Checkpoint、Interrupt、Human-in-the-loop、Replay、Subgraph 和长任务恢复。
- **LangChain 是生态兼容层。** 重点学习 Model、Message、Structured Output、Runnable、Retriever、Middleware、Callback/Trace，以及如何通过 Adapter 隔离框架类型。

新的课程主线表述为：

```text
模型与推理基础
→ 原生模型 API
→ Native Agent Harness
→ Pi Harness 参考实现
→ Context / Session / Skills / Extensions
→ RAG 与 Durable Workflow
→ LangGraph 专项
→ LangChain 生态 Adapter
→ Mastra 产品框架
→ Agent Runtime / Platform
→ Observability / Eval / Security
→ Multi-Agent / A2A / AG-UI
→ Production
```

## 五层课程架构

### 1. 模型层

覆盖 Transformer、tokenization、上下文窗口、采样、reasoning 模型、PEFT/LoRA、对齐、多模态和推理成本。目标为架构决策级理解，不要求主线学习者从零训练大模型。

### 2. Harness / Runtime 层

作为课程新的核心层，覆盖：

- Model Gateway 与 Provider 统一抽象；
- Context Assembly、Context Transform 与上下文预算；
- Tool Contract、Tool Runtime、Sandbox 和 Permission Gate；
- Agent Loop、Stop Policy、Budget、Cancellation 和 Recovery；
- Run / Turn / Message / Tool 生命周期事件；
- Session Event Log、branch、fork、replay 和 compaction；
- Skills 渐进式披露、Extensions 生命周期与动态工具加载；
- 约束、验证、纠正、幂等、回滚与人工接管。

### 3. 协议与互操作层

覆盖 MCP、A2A、AG-UI、自定义 Agent Event Protocol、RPC/JSONL，以及版本协商、安全边界和兼容性测试。

### 4. 编排与框架适配层

覆盖 LangGraph、LangChain、Mastra，但要求业务定义与平台策略不依赖框架私有类型。所有框架必须通过相同 Agent Definition、Tool Contract、Event Contract 和 Eval Dataset 进行对照。

### 5. 产品与平台层

覆盖 Agent Registry、Workflow Engine、Memory Service、RAG Service、MCP Hub、Eval Center、Policy Center、Approval Center、Cost/Quota、Job Center、Web Console 和生产部署。

## 框架教学边界

### Pi：主讲部分

- `pi-ai` 的统一模型与 Provider 抽象；
- `pi-agent-core` 的 Agent Loop、状态和事件流；
- Context Transform 与消息转换边界；
- Session JSONL、树形历史、branch/fork/replay；
- 自动 compaction 与 branch summarization；
- Skills 的按需加载和渐进式披露；
- Extensions 的生命周期事件、工具注册、拦截与自定义行为；
- RPC、JSON Event Stream 和 headless embedding；
- Coding Agent 的 read/search/edit/bash 工具及其权限边界；
- Pi 的包边界如何保持最小核心与高扩展性。

Pi 不主讲：TUI 主题、快捷键、终端美化、完整模型目录、所有扩展示例和具体 CLI 使用技巧。

### Mastra：主讲部分

- Agent、Tool 与结构化输出；
- Workflow、Suspend/Resume 与 Durable Execution；
- Memory、Storage 与 Workspace；
- Background Task、Schedule、Signal 与长任务控制；
- RAG 与 MCP 集成；
- Eval、Observability 和 Trace；
- Server、API、部署与 TypeScript 产品集成；
- 与 Agent OS Runtime Adapter、Policy、Event 和 Registry 的边界。

处于 Beta 或快速演进状态的 Durable Agents、Goals、Signals、Agent Controller 等能力必须以对照实验和观察项讲授，不作为毕业项目不可替换的架构前提。

Mastra 不主讲：每一种模型 Provider、存储后端、向量库适配和 Studio 的界面操作。

### LangGraph：主讲部分

- StateGraph 与显式状态建模；
- 条件、并行和循环；
- Checkpoint 与持久化线程；
- Interrupt 与 Human-in-the-loop；
- Replay、time travel、fork 和错误恢复；
- Subgraph 与复杂 Workflow；
- 副作用节点的幂等与恢复语义。

LangGraph 不主讲：所有预构建 Agent 和与主线重复的基础模型、Tool、Retriever API。

### LangChain：主讲部分

- Chat Model、Message 与 Structured Output；
- Runnable、Sequence、Parallel、Branch；
- Retriever 和文档生态；
- Middleware、Callback 和 Trace；
- 生态连接器的价值；
- Framework Adapter 和类型隔离。

LangChain 不主讲：重复的 Agent 高层封装、过多 Provider 细节和能由 Native Harness 更清楚解释的抽象。

## 24 周重排

| 周次 | 强化后的主题 | 主要实现或验收 |
|---|---|---|
| 1 | AI Agent 工程基线 | Monorepo、测试、基础设施、ADR、CI |
| 2 | 原生模型 API 与 Model Gateway | 多 Provider、结构化输出、stream、SLO 与成本 |
| 3 | Tool Runtime、Sandbox 与 Permission | Tool Contract、通用工具、审批、幂等、受保护路径 |
| 4 | Native Agent Harness 与事件协议 | Agent Loop、生命周期事件、预算、取消、恢复、验证器 |
| 5 | Pi Harness 架构与最小 Coding Agent | Pi 包边界、Agent Core、read/search/edit/bash、源码对照报告 |
| 6 | Context、Session、Compaction、Skills 与 Extensions | Context Transform、JSONL Session Tree、压缩评测、Skill/Extension Registry |
| 7 | RAG 数据管道 | 增量索引、删除一致性、来源与租户隔离 |
| 8 | 检索系统 | Dense/BM25/Metadata、融合、重排、指标 |
| 9 | RAG 生成、引用与评测 | Context Packing、引用、无答案检测、回归门禁 |
| 10 | LangGraph 状态图 | StateGraph、条件、并行、循环、节点测试 |
| 11 | LangGraph 持久化与 HITL | Checkpoint、Interrupt、Replay、幂等恢复 |
| 12 | LangChain 生态与 Framework Adapter | Runnable、Retriever、Middleware、Native/LangChain 对照 |
| 13 | Mastra Agent、Tool 与 Workspace | Agent/Tool、Workspace、同一业务契约对照 |
| 14 | Mastra Workflow、Durable 与异步能力 | Workflow、Suspend/Resume、Background、Schedule、Signal |
| 15 | Mastra Memory、RAG、MCP 与生产服务 | Memory、MCP、Eval/Observability 接口、Server |
| 16 | 事件驱动异步 Agent | steering、follow-up、Webhook、Hook、Cron、Heartbeat、队列与优先级 |
| 17 | Agent Runtime 平台化 | Agent Registry、Runtime Adapter、Policy、Artifact、Run Lifecycle |
| 18 | Tracing 与 Observability | OTel、框架 Trace 适配、成本、性能、脱敏 |
| 19 | Eval Center 与实验方法 | 确定性/语义/轨迹/业务评测、配对、消融、显著性、门禁 |
| 20 | Agent Security 与治理 | Prompt/Tool Injection、Sandbox、SSRF、权限、租户、审计 |
| 21 | Multi-Agent 设计 | Supervisor、上下文隔离、并行、成本质量收益证明 |
| 22 | A2A 与远程 Agent | 能力契约、远程调用、来源、认证、失败恢复 |
| 23 | AG-UI、流式协议与产品体验 | Runtime Event → AG-UI Adapter、状态快照/增量、审批、恢复 |
| 24 | 部署、压测、故障演练与答辩 | 多实例、故障注入、回滚、灰度、最终验收 |

## 贯穿式对照实验

课程不通过主观描述比较框架。以下能力必须由同一业务契约、数据集和验收测试验证：

1. Native Harness、Pi Agent Core、LangChain 与 Mastra 运行同一个 Tool Calling Agent。
2. LangGraph 与 Mastra 运行同一个商品上架 Workflow。
3. Native、Pi、LangGraph、Mastra 输出统一 Agent Event Contract。
4. 各实现使用同一 Tool Runtime、Policy Engine、Dataset 与 Eval Gate。
5. 对比开发复杂度、类型安全、恢复语义、事件完整性、可观测性、延迟、成本和供应商锁定。
6. 每个框架能力均可通过 feature flag 关闭，保留裸模型或 Native Harness 基线用于消融。

最终框架对照报告必须给出“何时选用”，不能只列功能：

- 最小、自定义 Coding Agent Harness：优先 Native/Pi 思路；
- TypeScript Agent 产品与平台快速落地：优先 Mastra；
- 复杂显式状态图和严格恢复路径：优先 LangGraph；
- 需要广泛连接器和既有 LangChain 生态：使用 LangChain Adapter；
- 平台核心契约和治理：保持框架无关。

## 课程文件改动范围

实施阶段修改以下文件：

- `README.md`
  - 修改课程主线、分层架构、框架定位、选型原则、项目仓库设计、24 周目录、里程碑、能力矩阵、学习顺序和参考资料；
  - 新增 Harness、Pi、Session/Compaction、Skills/Extensions、Sandbox、事件驱动 Agent、AG-UI 和框架对照实验；
  - 压缩重复的 LangChain/Mastra API 内容；
  - 保持前置轨道 F1–F6 和选修 E1–E4 的主体边界。
- `SYLLABUS.md`
  - 与新的 24 周目录、每周产物和验收条件完全同步；
  - 新增框架对照交付物。
- `docs/decisions/ADR-001-framework-teaching-strategy.md`
  - 记录 Pi、Mastra、LangGraph、LangChain 的教学职责、替代方案和后果。

本次不创建课程代码、不实现 Agent OS，也不将 README 拆分成完整的 `curriculum/` 目录。目录工程化作为后续独立变更，避免本次同时进行课程重排和仓库大迁移。

## 验收标准

课程文件修改完成后必须满足：

- README 和 SYLLABUS 均为 24 周，周次、名称和主产物一致；
- 主线不再表述为“LangChain / LangGraph → Mastra”，而是 Harness 优先；
- Pi 与 Mastra 都是主线，但职责不重叠；
- LangGraph 保留两周专项，LangChain 压缩为一周；
- Native Harness、Pi、LangChain、LangGraph、Mastra 均有明确主讲与不主讲边界；
- Agent OS 的 Agent Definition、Tool Contract、Event Contract、Policy 和 Eval 不绑定框架；
- Session、Compaction、Skills、Extensions、Sandbox、异步事件和 AG-UI 进入主线；
- Mastra Beta 能力被明确标记为观察项或实验项；
- 所有框架相关结论引用官方文档；
- Markdown 无断裂标题、未闭合代码块或临时占位标记；
- `git diff --check` 通过。

## 官方依据

- Pi Documentation: https://pi.dev/docs/latest
- Pi Agent Core: https://github.com/earendil-works/pi/tree/main/packages/agent
- Pi Coding Agent: https://github.com/earendil-works/pi/tree/main/packages/coding-agent
- Mastra Documentation: https://mastra.ai/docs
- LangGraph Documentation: https://docs.langchain.com/oss/javascript/langgraph/overview
- LangGraph Persistence: https://docs.langchain.com/oss/python/langgraph/persistence
- LangGraph Interrupts: https://docs.langchain.com/oss/python/langgraph/interrupts
- LangChain Documentation: https://docs.langchain.com/oss/javascript/langchain/overview
- MCP Specification: https://modelcontextprotocol.io/specification/latest
- AG-UI Documentation: https://docs.ag-ui.com/

## 后续独立事项

以下内容有价值，但不纳入本次实施：

- 将课程拆分为 `curriculum/core/week-*`、`labs/`、`rubrics/` 和机器可读 `catalog.yaml`；
- 自动生成 SYLLABUS 和课程目录；
- 实现 Native/Pi/Mastra/LangGraph 对照代码；
- 增加语音 Agent、Computer Use、GraphRAG 和 Generative UI 选修模块；
- 对课程引用源建立 commit lock 与自动更新检查。
