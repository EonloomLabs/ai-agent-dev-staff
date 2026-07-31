> ⚠️ **本文件已于 2026-07-31 归档，不再是权威版本。**
> 基础版正文现在以文档站为唯一事实来源，看 `/docs/basic`（源文件在 `apps/docs/content/docs/basic/`），站点内容比本文件多出学前自测、动手挑战、学后自测、作业与面试考点五类段落。
> 本文件保留作历史快照，不再更新。说明见 [归档区 README](./README.md)。

---

# AI Agent 工程师课程 · 基础版（就业上岗）

> **课程总目标：帮助学习者拿到并胜任一份 AI Agent 开发工程师的工作。基础版解决“够格上岗”；进阶版（另册《COURSE-ADVANCED.md》）解决 Senior / Staff 竞争力。**
>
> **主线架构：原生模型协议 → Native Agent Harness → RAG → Mastra Agent OS → Production**
>
> **毕业项目：Agent OS（Agent Platform）**
> **建议周期：约 10 周精简主线（原沿用 24 周总课表编号；2026-07-21 起压缩为独立 10 周编号，括号内标注对应原周次）**
> **学习强度：每周 15–20 小时，只需满足各周核心档验收**
> **适用人群：具备全栈、Node.js / TypeScript、后端或 AI 应用开发经验的工程师**

> **2026-07-21 精简修订说明**
>
> 为了让学习者更快达到上岗标准，基础版从约 19 周压缩为约 10 周：
>
> 1. **LangGraph（原第 10–11 周）与 AG-UI 自定义前端（原第 23 周）整体迁移进阶版**——基础版不再要求掌握第二个编排框架或自定义流式前端，毕业 Demo 改用简化 API / CLI 演示。
> 2. **Session/Compaction、RAG 评测、Eval、Security 只保留精简版**——深度实现（JSONL 树、branch/fork/replay、压缩保真度、四层评测方法论、完整攻击测试集）全部移入进阶版，基础版只要求“够用、可验证”的最小实现。
> 3. **相邻周次合并**，减少上下文切换成本。
>
> 详细决策见 [ADR-001：AI Agent 框架教学策略](docs/decisions/ADR-001-framework-teaching-strategy.md) 的 Amendment。

> **2026 Harness-first 强化说明**
>
> 本次修订将课程核心从“依次学习框架 API”调整为“先掌握稳定 Agent Harness，再用框架完成专项和产品化”：
>
> 1. **Pi 是 Harness 教材与参考实现**：主讲 Agent Loop、事件、Context、Session Tree、Compaction、Skills、Extensions 与 headless 协议（进阶版）。
> 2. **Mastra 是 Agent OS 主实现框架**：主讲 Agent、Tool、Workflow、Memory、Workspace、异步任务、Server、Eval 与 Observability（基础版主线）。
> 3. **LangGraph 与 LangChain 专项化，均为进阶版内容**：前者深挖持久状态图和人工中断，后者聚焦生态 Adapter，避免重复讲多套 Agent API。
> 4. **模型层继续作为前置轨道**：保留 Transformer、PEFT、对齐、多模态和推理成本，服务于 Agent 架构决策（进阶版选修）。

---

## 课程定位

这不是一门“会调用大模型 API”或“会使用 LangChain”的入门课。

课程只有一个北极星准则：**帮助学习者找到一份 AI Agent 开发工程师的工作**。所有内容、验收与取舍都服务于这个目标——基础版让你达到上岗标准，进阶版让你具备 Senior / Staff 级差异化竞争力。

课程目标是培养能够独立设计、实现、评测、部署并持续演进生产级 AI Agent 系统的工程师，使学习者最终具备以下能力：

1. 不依赖框架实现模型调用、结构化输出、工具调用和 Agent Loop。
2. 能够判断一个业务问题应使用普通程序、Workflow、单 Agent 还是 Multi-Agent。
3. 能够设计统一事件协议、Context Engine、基本 Session 管理机制（深度 Session Tree / Compaction 保真属于进阶版）。
4. 能够理解何时需要 LangGraph 这类显式状态图框架、何时用 LangChain 接入生态组件（具体实现属于进阶版，基础版只需理解决策边界）。
5. 能够使用 Mastra 构建 TypeScript 原生的 Agent、Workflow、Memory、Workspace、RAG、MCP、Eval 与生产服务。
6. 能够设计 Agent Runtime、Tool Runtime、Sandbox Runtime、Memory Service、Workflow Engine、RAG Service、MCP Hub 和基本 Eval 能力。
7. 能够控制 Agent 的成本、权限、步骤、延迟和副作用。
8. 能够建立统一 Dataset、基本自动评测、线上监控和质量回归机制（完整框架配对实验与统计方法论属于进阶版）。
9. 能够把 Agent 能力嵌入真实业务，而不是只做聊天页面。
10. 能够做基础架构权衡与技术选型，为进阶版的 Senior / Staff 级平台建设打基础。
11. **（进阶版）能够理解 Transformer、注意力、上下文窗口、tokenization、采样参数与推理（reasoning）模型的工作机制，并据此做出模型选型、上下文工程与失败归因决策。**
12. **（进阶版）能够判断一个能力应通过 Prompt、RAG、工具、参数高效微调（LoRA / QLoRA）还是更换模型来获得，并能动手用 LoRA 微调小模型完成分类 / 抽取 / 风格化等任务。**
13. **（进阶版）能够理解对齐（SFT → RM → PPO / DPO）的原理与适用边界，判断何时需要对齐、何时用 Prompt / 规则即可。**
14. **（进阶版）能够处理多模态输入（VLM 图文理解）、把文生图 / 图文生成作为工具接入 Agent，并构建多模态检索。**
15. **（进阶版）能够在模型层做成本与延迟优化：模型路由（小模型分流）、量化部署、Prompt / 语义缓存、推理模型的按需使用。**
16. **（进阶版）能够构建企业最高频的结构化数据 Agent（Text-to-SQL / 问数），并处理其 Schema 剪枝、混合召回与安全约束。**

> 第 11–16 条为模型层能力，对应进阶版的 F 轨道与 E 模块（选修）；基础版毕业以第 1–10 条为准，且第 3、4、8 条只要求精简版实现，深度实现在进阶版补齐。

---

# 〇、课程版本说明

本课程分为两册，目标一致：**找到一份 AI Agent 开发工程师的工作**。

- **基础版（本册，约 10 周精简主线）**：就业核心。Model Gateway、Tool / Sandbox Runtime、Native Agent Harness、Session / Context 精简版、RAG、Mastra Agent OS、异步 Agent、观测 / 评测 / 安全基线（精简版）与生产部署，毕业交付一个可演示、可部署的 Agent OS 与求职作品集。
- **进阶版（另册《COURSE-ADVANCED.md》）**：Senior / Staff 竞争力。Pi Harness 源码精读、Session/Compaction 深度实现、LangGraph 状态图与持久化、LangChain 生态 Adapter、Runtime 平台化全集与 framework exit drill、Multi-Agent、A2A 互操作、AG-UI 深度版、各周进阶档验收、多框架配对实验方法，以及选修的模型基础轨道 F1–F6 与扩展模块 E1–E4。

本册使用规则：

1. 周次编号是压缩后的独立编号（第 1–10 周），括号内标注对应原 24 周总课表编号，方便和进阶版、README 对照。
2. 各周验收只需完成**核心档**；标注“进阶版”的条目在进阶版完成。
3. 框架对照只保留一组：Native Harness 与 Mastra 运行同一个 Tool Calling Agent。
4. Runtime Adapter、Trace Adapter 只需 Native、Mastra 两种（五类全集在进阶版）。
5. 第 1 周交付的 Monorepo 骨架与各周接口契约（TypeScript interface）就是后续每周的“桩”：先抄契约、再填实现；允许先交教学级实现（单机、内存态、少量测试），需要时再增量强化，不要求一步到位生产级。

---

# 一、Harness-first 与框架教学策略

## 1.1 五层学习架构

课程不把框架当作知识本身，而是围绕五层稳定能力组织学习。

| 层级 | 核心能力 | 主实现 / 专项 | 学习目的 |
|---|---|---|---|
| Model Gateway | Provider、capability、stream、structured output、cost / latency | 原生 SDK | 理解模型协议差异，建立可路由、可降级的模型入口 |
| Agent Harness | Agent Loop、Context、Tool Runtime、基本 Session、Event、Sandbox | Native（基础版）+ Pi（进阶版深度） | 掌握框架之下最稳定、最可迁移的 Agent 内核 |
| Durable Orchestration | State、Checkpoint、Interrupt、Replay、Suspend / Resume、幂等副作用 | Mastra Workflow（基础版）+ LangGraph 专项（进阶版） | 设计可暂停、可恢复、可审计的长流程 |
| Agent OS | Agent Registry、Workspace、Memory、RAG、MCP、Runtime Adapter、Policy、Artifact | Mastra 主实现 | 把 Agent 能力组合成可交付的 TypeScript 产品和平台 |
| Product & Operations | Observability、Eval、Security、Cost、SLO、Deployment（基础版精简版）；AG-UI（进阶版深度版） | 框架无关协议与平台服务 | 建立从交互到上线后的完整质量与治理闭环 |

模型训练与推理机制由进阶版前置轨道补充，服务于模型选型、能力归因与“Prompt / RAG / Tool / Fine-tune / 换模型”决策，不改变主线的 Agent 工程定位。

## 1.2 双核心与两个专项

| 技术 | 课程角色 | 版本归属 | 主讲 | 刻意不主讲 |
|---|---|---|---|---|
| Native Harness | 共同基线 | 基础版 | 协议、循环、事件、预算、验证、恢复 | 生产功能全集 |
| Pi | Harness 参考实现 | 进阶版 | Agent Core、Provider、Context Transform、Session Tree、Compaction、Skills、Extensions、RPC/JSON、Coding Tools | TUI 美化、快捷键、完整模型目录 |
| LangGraph | 持久状态专项 | 进阶版（2026-07-21 起不再是基础版内容） | StateGraph、Checkpoint、Interrupt、Replay、Subgraph、幂等恢复 | 重复的 Model / Tool / Retriever 入门 |
| LangChain | 生态适配专项 | 进阶版 | Model、Message、Runnable、Retriever、Middleware、Callback / Trace | 高层 Agent 封装和 Provider 大全 |
| Mastra | Agent OS 主实现 | 基础版 | Agent、Tool、Workspace、Workflow、Memory、RAG、MCP、Eval、Observability、Server | 每种 Provider / Storage、Studio 操作大全 |

课程不追求“所有框架都学会同样的 Hello World”，而是要求每个框架证明最有区分度的能力。详细取舍、后果和复审条件见 [ADR-001](docs/decisions/ADR-001-framework-teaching-strategy.md)。

## 1.3 稳定契约与贯穿式对照

Agent OS 的业务定义、平台策略和评测数据不引用框架私有类型。全课程统一以下契约：

- `AgentDefinition`：目标、模型策略、工具、限制与版本；
- `ToolContract`：输入 / 输出 Schema、权限、幂等键和副作用级别；
- `AgentEvent`：Run、Turn、Message、Tool、Approval、Artifact 与 Error 生命周期；
- `SessionEvent`：append、branch、fork、compact、resume 与 replay（branch/fork/replay 深度实现在进阶版）；
- `PolicyDecision`：allow、deny、require_approval 与原因；
- `EvalCase` / `EvalResult`：输入、期望、轨迹、指标、成本和版本来源。

贯穿式对照实验：**基础版只需完成“Native Harness 与 Mastra Agent 运行同一个 Tool Calling Agent”一组**。进阶版补齐 Pi、LangChain、LangGraph 后做多方对照，详见《COURSE-ADVANCED.md》附录 C。

对照报告至少量化实现复杂度、类型安全、恢复语义、事件完整性、延迟、成本、可观测性与退出成本。所有框架能力都必须能通过 feature flag 关闭，以 Native Harness 作为消融基线。

## 1.4 选型原则

| 场景 | 推荐方案 |
|---|---|
| 单次模型调用、结构化抽取、少量工具 | 原生模型 API / Native Harness |
| TypeScript Agent 产品与平台快速落地 | Mastra + 框架无关 Runtime Contract |
| 复杂显式状态图、严格恢复和 time travel | LangGraph（进阶版） |
| 需要广泛连接器或已有 LangChain 资产 | LangChain Adapter（进阶版） |
| 长流程、暂停恢复、人工审批 | Mastra Workflow（基础版可实现，LangGraph 对照实验属进阶版） |
| 多语言工具互操作 | MCP；Server 描述和 annotation 一律按不可信输入处理 |
| Agent 平台底层 Runtime | 自定义 Harness + Mastra Adapter（进阶版补齐 Pi / LangGraph / LangChain） |
| 通用能力、需求多变 | 强模型 + Prompt / RAG / Tool，不要过早微调（微调属进阶版） |
| 需要私有且持续更新的知识 | RAG，不把更新型知识固化进模型权重 |

### 能力获取决策顺序（架构师默认心智）

> Prompt / Context → RAG / Tool → 模型路由 → 参数高效微调 → 对齐 → 全参训练（通常超出 Agent 工程范围，属进阶版）。越往右，数据、评测、维护与不可逆成本越高，必须用可量化收益证明必要性。

## 1.5 与“全栈大模型”训练路线的边界

市面上完整的大模型训练路线（Python → 数据分析 → 机器学习 → 深度学习 → NLP → 大模型微调 / RLHF → 多模态 → 就业）培养的是**能训练、微调、对齐、部署模型**的算法 / 大模型工程师。本课程培养的是**能设计、实现、评测、治理生产级 Agent 平台**的应用 / 平台工程师。二者互补但侧重不同：

| 维度 | 全栈大模型训练路线 | 本课程（Agent 工程 / 平台） |
|---|---|---|
| 核心产物 | 训练 / 微调 / 对齐后的模型权重 | 可运行、可治理的 Agent 平台与业务系统 |
| 语言与生态 | Python / PyTorch / HF / DeepSpeed | TypeScript 为主，Python 为模型侧补充 |
| 对模型内部 | 从零实现、分布式训练、深入算法 | 决策级理解 + 轻量微调 / 对齐动手（进阶版） |
| 评测重心 | 模型指标（F1、困惑度、对齐胜率） | Agent / RAG / 业务指标 + 发布门禁 |
| 工程重心 | 训练稳定性、显存、吞吐 | 可恢复、可观测、成本 / 权限 / 副作用治理 |

本课程**不是要变成模型训练课**，而是把 Agent 工程师**必须具备的模型层最小认知与动手能力**放进进阶版选修（F 轨道与 E 模块）。想深入模型训练的学习者，可在选修轨道之后按上述全栈路线继续深造。

---

# 二、毕业项目：Agent OS（Agent Platform）

## 2.1 产品目标

Agent OS 是一个面向企业和开发者的 Agent 平台。

用户可以在平台中：

- 配置模型 Provider
- 创建 Agent
- 注册 Tool
- 连接 MCP Server
- 上传知识库
- 创建 Workflow
- 配置 Memory
- 运行 Agent
- 暂停和恢复任务
- 审批高风险操作
- 查看 Trace
- 运行 Eval
- 对比模型、Prompt 和 Agent 版本
- 发布 Agent API
- 通过简化 API / CLI 使用 Agent（自定义 Web UI 深度体验属于进阶版 AG-UI 模块）

## 2.2 核心子系统

```text
Agent OS
├── API Gateway
├── Identity & Tenant Service
├── Model Gateway
├── Prompt Registry
├── Agent Runtime
├── Context Engine
├── Session Store
├── Workflow Engine
├── Tool Runtime
├── Sandbox Runtime
├── MCP Hub
├── Memory Service
├── RAG Service
├── File / Object Storage Service
├── Evaluation Center（基础版精简版）
├── Observability Center（基础版精简版）
├── Approval Center
├── Cost & Quota Service
├── Scheduler / Background Jobs
├── Agent Registry
└── API / CLI Console（自定义 Web Console 属进阶版 AG-UI 模块）
```

> `Skill Registry`、`Extension Runtime` 属于进阶版模块 A2，基础版不实现。

## 2.3 参考技术栈

### 前端

- 简化 API / CLI Demo（基础版）
- Next.js / React / TypeScript / Tailwind CSS / shadcn/ui / SSE / WebSocket / AG-UI Adapter（进阶版模块 A8）

### API 与业务服务

- NestJS
- TypeScript
- Zod
- OpenAPI
- PostgreSQL
- Redis
- BullMQ
- MinIO / S3 / OSS

### AI Runtime

- 原生模型 SDK
- Native Agent Harness
- Mastra（Agent OS 主实现）
- MCP TypeScript SDK
- 进阶版补充：Pi Agent Core / Coding Agent、LangGraph.js、LangChain.js

### 数据与检索

- PostgreSQL
- pgvector
- Elasticsearch / OpenSearch
- 可选：Milvus
- 可选：Neo4j

### 可观测与评测

- OpenTelemetry
- Mastra Observability
- Prometheus
- Grafana
- Sentry
- 自建 Eval Dataset 与 Score Store（基础版：确定性 + 语义两层；四层方法论全集见进阶版）

### 部署

- Docker
- Docker Compose
- GitHub Actions
- Kubernetes（进阶）
- Terraform（选修）

---

# 三、项目仓库设计

推荐使用 Monorepo。

```text
agent-os/
├── apps/
│   ├── api-gateway/
│   ├── agent-runtime/
│   ├── workflow-worker/
│   ├── eval-worker/
│   └── mcp-gateway/
├── packages/
│   ├── model-gateway/
│   ├── agent-core/
│   ├── context-engine/
│   ├── session-store/
│   ├── workflow-core/
│   ├── tool-sdk/
│   ├── sandbox-runtime/
│   ├── mcp-sdk/
│   ├── memory-sdk/
│   ├── rag-sdk/
│   ├── eval-sdk/
│   ├── observability-sdk/
│   ├── event-protocol/
│   ├── shared-types/
│   └── ui-components/
├── frameworks/
│   └── mastra-adapter/
├── infra/
│   ├── docker/
│   ├── k8s/
│   ├── terraform/
│   └── monitoring/
├── datasets/
├── prompts/
├── docs/
└── examples/
```

> 进阶版补充 `packages/skill-registry`、`packages/extension-runtime`、`packages/ag-ui-adapter` 与 `frameworks/pi-adapter`、`frameworks/langchain-adapter`、`frameworks/langgraph-adapter`。

---

# 四、学习方式

每周 15–20 小时建议分配如下：

| 活动 | 时间 |
|---|---:|
| 官方文档与原理学习 | 3–4 小时 |
| 编码和重构 | 8–10 小时 |
| 测试、Eval 与故障注入 | 3–4 小时 |
| 设计文档与复盘 | 2 小时 |

每个模块必须完成四类产物：

1. **代码产物**：可运行的模块或服务。
2. **测试产物**：单元测试、集成测试和 Eval 数据集。
3. **文档产物**：ADR、架构图、接口契约、运行手册。
4. **演示产物**：录屏、Demo 页面或公开 API。

> 交付节奏：代码与测试产物按周交付；文档与演示产物允许合并交付一次，减少仪式性负担。

---

# 四·五、模型与训练基础前置轨道（F1–F6，选修 · 进阶版）

> 本轨道（Transformer 机制、语言模型与推理行为、LoRA / QLoRA 微调、DPO 对齐、多模态基础）位于《COURSE-ADVANCED.md》第四部分，为选修内容，不影响基础版毕业。
> 对模型层原理感兴趣、或计划学习进阶版 E1–E4 的学习者，建议与主线并行完成 F2 / F3。

---

# 五、10 周精简课程目录与实施计划

> 每周固定流程：设计稳定契约 → 实现（Schema First / 可取消 / 可超时 / 可追踪 / 可重试）→ 验证（测试 / 事件快照 / 基本回归）→ 复盘。凡涉及 Pi、LangGraph、LangChain、多框架配对、exit drill、Eval 方法论全集、Security 完整攻击测试集或 AG-UI 自定义前端的条目在进阶版完成，本册不要求。

---

## 第 1 周（原第 1 周）：AI Agent 工程基线

#### 学习目标

建立 Agent OS 的工程骨架和统一开发规范。

#### 课程内容

1. AI Agent 五层架构与稳定契约
2. 普通程序、Workflow 与 Agent 的区别
3. Agent 的非确定性与软件工程约束
4. Monorepo 与模块边界
5. TypeScript 严格模式
6. Zod Schema
7. 异步编程与 AbortSignal
8. 错误分类与统一异常模型
9. 配置管理与 Secret 管理
10. 测试金字塔
11. ADR 技术决策记录
12. Docker Compose 本地环境
13. 威胁建模与高风险副作用清单
14. Run / Turn / Message / Tool / Approval / Artifact 事件词汇

#### 实施任务

- 创建 Agent OS Monorepo
- 建立 ESLint、Prettier、Vitest、Husky
- 建立共享日志和错误包
- 启动 PostgreSQL、Redis、MinIO
- 建立 CI Pipeline
- 定义第一版 Agent / Tool / Event / Policy / Eval 契约
- 编写第一份 ADR：为什么采用 Harness-first 与框架 Adapter

#### 验收标准

- `pnpm test` 可运行
- `docker compose up` 可启动基础设施
- 所有服务具有 `/health` 接口
- 完成系统上下文图和容器图
- 主分支启用自动测试
- 完成威胁模型、事件词典与至少 10 条架构不变量

---

## 第 2 周（原第 2 周）：原生模型 API 与 Model Gateway

#### 学习目标

不使用 LangChain 或 Mastra，实现统一 Model Gateway。

#### 课程内容

1. Messages 与 Instructions
2. Text Generation
3. Streaming
4. Structured Output
5. Tool Calling
6. 多模态输入
7. Usage 与 Token
8. 模型成本计算
9. Timeout、Retry、Backoff
10. Rate Limit
11. Circuit Breaker
12. Provider Adapter
13. Model Fallback
14. Request Trace
15. Capability Discovery（tools / vision / structured output / reasoning）
16. Finish Reason 与错误语义归一化
17. 首 Token 延迟、生成吞吐与端到端 SLO
18. Provider Contract Test 与录制回放

#### 实施任务

实现：

```ts
interface ModelGateway {
  capabilities(model: ModelRef): Promise<ModelCapabilities>
  generate(request: GenerateRequest): Promise<GenerateResult>
  stream(request: GenerateRequest): AsyncIterable<ModelEvent>
  generateObject<T>(request: StructuredRequest<T>): Promise<T>
  generateWithTools(request: ToolRequest): Promise<ToolResult>
}
```

支持至少两个 Provider。

用同一输入集对两个 Provider 做配对测试，记录成功率、Schema 合规率、首 Token 延迟、总延迟、Token 与成本；禁止把 Provider 原始对象泄漏到业务层。

#### Agent OS 里程碑

完成 `packages/model-gateway`。

#### 验收标准

- 可配置切换两个模型 Provider
- 输出通过 Zod 校验
- 支持取消流式请求
- 记录 Token、延迟、成本、错误
- 模型失败可重试或降级
- 不支持的 capability 在请求前失败，而不是运行中静默降级

> 进阶档验收：见进阶版《COURSE-ADVANCED.md》附录 B。

---

## 第 3 周（原第 3 周）：Tool Runtime、Sandbox 与 Permission

#### 学习目标

建立强类型 Tool Contract、隔离执行环境与可审计权限机制。

#### 课程内容

1. JSON Schema 与 Zod
2. Tool 名称和描述设计
3. 输入输出 Schema
4. Tool Registry
5. Tool Execution Context
6. Tool Timeout
7. Tool Retry
8. 幂等键
9. Side Effect 分类
10. Read / Write Tool
11. 权限与 Scope
12. Tool Result 压缩
13. Tool Error Feedback
14. 审计日志
15. 进程 / 文件系统 / 网络 Sandbox
16. Protected Path 与 Workspace Root
17. Command Allowlist / Denylist
18. Permission Gate 与人工审批
19. 凭据注入、最小权限与输出脱敏
20. 超时、资源限额与进程树清理

#### 实施任务

实现：

```ts
interface ToolDefinition<I, O> {
  id: string
  description: string
  inputSchema: ZodSchema<I>
  outputSchema: ZodSchema<O>
  riskLevel: 'read' | 'write' | 'high-risk'
  permissions: PermissionRequirement[]
  execute(input: I, context: ToolContext): Promise<O>
}
```

建立两组工具：

- 通用 Coding 工具：read、search、edit、bash；
- 业务工具：查询商品、查询库存、计算利润、生成 Listing 草稿、修改价格草稿。

所有工具通过同一 Executor 运行；对 `edit` / `bash` 实施 Workspace Root、Protected Path、命令审批、环境变量隔离和输出上限。

#### Agent OS 里程碑

完成 Tool Registry、Tool Executor、Sandbox Runtime 和 Permission Gate。

#### 验收标准

- 非法参数无法执行
- 写操作要求幂等键
- 高风险工具进入审批状态
- 每次执行可追踪
- Tool 日志不泄漏 Secret
- 路径穿越与受保护文件写入被拒绝

> 进阶档验收：见进阶版《COURSE-ADVANCED.md》附录 B。

---

## 第 4 周（原第 4 周）：Native Agent Harness 与事件协议

#### 学习目标

亲手实现框架无关的 Agent Harness、生命周期事件与验证闭环。

#### 课程内容

1. Agent Loop
2. Model → Tool → Model
3. Stop Condition
4. Max Steps
5. Token Budget
6. Cost Budget
7. Deadline
8. Tool Call Deduplication
9. Infinite Loop Detection
10. Agent State
11. Final Answer
12. Execution Events
13. Cancellation
14. Recovery
15. Context Transform Hook
16. before / after Model 与 Tool Hook
17. Output Validator 与 Self-correction
18. Run / Turn / Message / Tool / Approval / Artifact 事件协议
19. Backpressure、steering 与 follow-up 队列语义
20. Deterministic Replay 与事件版本

#### 实施任务

实现：

```text
START
  ↓
Build Context
  ↓
Call Model
  ↓
Tool Calls?
 ├── No → Final
 └── Yes
       ↓
   Validate Tool
       ↓
   Approval?
       ↓
   Execute Tool
       ↓
   Append Result
       └────────→ Call Model
```

实现 `AgentHarness`、`ContextEngine` 与版本化 `AgentEvent` discriminated union。Validator 失败时必须产生可见事件并在预算内纠正，不能静默重试。

#### Agent OS 里程碑

完成 `agent-core`、`context-engine` 与 `event-protocol` 的 Native Harness 版本。

#### 验收标准

- 最大步骤数生效
- 重复 Tool Call 可检测
- 可中途取消
- 可输出统一事件流
- 可注入自定义 Stop Policy
- Runtime Event 可由 JSONL snapshot test 稳定验证
- 20 条 Agent 测试全部通过

> 进阶档验收：见进阶版《COURSE-ADVANCED.md》附录 B。

---

## 第 5 周（原第 6、7 周）：Session / Context 精简版 + RAG 数据管道

#### 学习目标

建立够用的上下文管理机制，并完成可增量更新的知识入库系统。

> **分档说明**：Session 深度实现（JSONL 树、branch / fork / replay、压缩保真度测试）与 Skills / Extensions 在进阶版模块 A2 完成，本周只做基本可用的上下文管理。

#### 课程内容

**Session / Context 精简版**

1. System / Developer / User / Tool 边界
2. Context Assembly、Transform 与 Token Budget
3. 基本 Session Log（记录多轮对话上下文）
4. Prompt Registry、版本、变量、依赖和回滚
5. Context Rot、Lost-in-the-middle 的基本认知

**RAG 数据管道**

6. Loader / Parser / OCR 边界 / 文档清洗
7. Chunking、Parent / Child Chunk
8. Metadata、Document Version、Content Hash
9. 增量更新、删除与重建
10. 多租户隔离、文档权限
11. 框架无关 Document / Chunk Contract
12. 数据来源、版本与删除事件

#### 实施任务

实现：

- `ContextEngine`：预算、选择、排序、transform（不要求 compaction 全集）；
- 基本 `SessionLog`：记录多轮对话上下文，不要求 branch / fork / replay；
- `PromptRegistry`：版本、变量 Schema、依赖、发布和回滚；
- RAG 管道：

```text
Upload
  ↓
Object Storage
  ↓
Parse
  ↓
Clean
  ↓
Split
  ↓
Metadata
  ↓
Embedding
  ↓
Index
```

支持 PDF、Markdown、HTML、CSV。

#### Agent OS 里程碑

完成基本上下文管理、Prompt Registry，以及知识库上传、索引任务与框架无关 `DocumentContract`。

#### 验收标准

- Session 能正确维护多轮对话上下文
- Prompt 发布前必须通过测试，运行记录包含 Prompt Version，可回滚上一版本
- 同一文件重复上传不会重复索引
- 文件更新可增量重建，删除文件同步删除 Chunk
- 每个 Chunk 可追溯原文
- 租户之间数据隔离
- 入库代码不依赖 LangChain 或 Mastra Document 私有类型

> 进阶档验收：见进阶版《COURSE-ADVANCED.md》模块 A2 与附录 B。

---

## 第 6 周（原第 8、9 周）：检索系统 + RAG 生成与引用（评测精简版）

#### 学习目标

实现从基础向量检索到生产级混合检索，并让知识系统具备可靠回答。

> **分档说明**：四层评测方法论、消融实验、统计显著性在进阶版附录 C，本周只要求基本固定测试集回归。

#### 课程内容

**检索系统**

1. Embedding、Cosine / Dot Product、pgvector
2. Metadata Filter、BM25、Elasticsearch
3. Hybrid Search、Reciprocal Rank Fusion
4. Query Rewrite、Multi-query、HyDE
5. Reranker、Parent Document Retrieval
6. Context Deduplication
7. 框架无关 Retriever Contract
8. Query / Result Provenance 与权限后过滤风险

**RAG 生成与引用**

9. Context Packing、Citation Binding、Source URL
10. 无答案检测、Groundedness、Faithfulness
11. Answer Relevance、Citation Accuracy
12. Retrieval Recall@K、MRR、nDCG（基本认知，不要求完整方法论）
13. RAG Dataset、基本 Error Taxonomy

#### 实施任务

实现三路召回（Dense / BM25 / Metadata），合并后使用 RRF 和 Reranker；实现 Context Packing + Citation Binding + 无答案检测；建立一份基本固定测试集（不要求 100 条完整评测集与四层方法论）。

#### Agent OS 里程碑

完成框架无关 Retriever Registry 与 RAG Playground。

#### 验收标准

- 可选择检索策略，返回可解释分数
- Recall@K 有基线，Rerank 前后有对比
- 检索延迟 P95 有记录
- 权限过滤在召回前执行，并有跨租户泄漏测试
- 每个回答包含引用，无证据时不猜测
- 基本固定测试集在 CI 中执行回归

> 进阶档验收：见进阶版《COURSE-ADVANCED.md》附录 B / C。

---

## 第 7 周（原第 13、14 周）：Mastra Agent、Tool、Workspace + Workflow、Durable

#### 学习目标

使用 Mastra 构建产品级 Agent，接入统一 Tool Runtime、Workspace 与平台契约，并实现强类型、可暂停恢复的业务流程。

#### 课程内容

**Mastra Agent、Tool、Workspace**

1. Mastra 项目结构与 Instance
2. Agent、Instructions 与 Model
3. Tool 与结构化输出
4. generate / stream 与事件
5. Request Context
6. Agent Registration 与版本
7. Workspace Root 与 Artifact
8. Workspace Tool 和 Sandbox 边界
9. ToolSet、动态工具与权限映射
10. Runtime Adapter 与依赖注入
11. Server、Client SDK 与 API 边界
12. Mastra Beta 能力隔离原则

**Mastra Workflow、Durable**

13. Workflow、Step 与 State
14. Input / Output Schema
15. branch、parallel、loop 与 composition
16. Agent Step 与 Tool Step
17. Snapshot、Suspend / Resume
18. Human-in-the-loop 与修改后恢复
19. Durable Execution 与服务重启
20. 幂等、副作用与补偿
21. Timeout、Retry 与 Dead Letter
22. Workflow 版本和状态迁移

#### 实施任务

将第 4 周的商品运营 Agent 用 Mastra 实现：

- Agent 和 Tool 定义通过 `mastra-adapter` 接入统一契约；
- Tool 最终仍由第 3 周 Tool Runtime、Sandbox 与 Permission Gate 执行；
- Workspace 只暴露受控 Artifact 与测试目录；
- Mastra stream 转换为统一 `AgentEvent`；

用 Mastra 重写商品上架 Workflow：

```text
抓取 → 结构化 → 分析 → 检索 → 定价 → 生成 → 合规
                                      ↓
                                Suspend / Approval
                                      ↓
                                  创建草稿
```

执行服务重启、重复 signal、审批超时、节点失败故障注入。Beta 能力必须位于 Adapter 和 feature flag 后，关闭后主流程仍可运行。

#### 对照任务

比较 Native 与 Mastra 的 Agent Definition、Tool 调用、stream、取消、事件完整性、类型安全、代码量、延迟与成本（进阶版补齐 Pi / LangChain / LangGraph 后做多方对照）。

#### Agent OS 里程碑

完成 `mastra-adapter`，Agent Registry 可选择 Native 或 Mastra Runtime；完成 Workflow Designer 与 Background Job / Signal Demo。

#### 验收标准

- Native 与 Mastra 双实现通过同一 Tool、Policy、Dataset 和事件契约测试
- 核心业务 packages 不导入 Mastra 私有类型
- Workspace 越权与高风险 Tool 必须被平台层阻断
- 服务重启、审批暂停和恢复不重复产生副作用
- Signal 重复投递具备幂等语义
- Beta 能力关闭后仍可退回稳定 Workflow 实现

> 进阶档验收：见进阶版《COURSE-ADVANCED.md》附录 B。

---

## 第 8 周（原第 15、16 周）：Mastra Memory、RAG、MCP、生产服务 + 事件驱动异步 Agent

#### 学习目标

把 Mastra 接入 Memory、知识库和 MCP 生态，形成可部署但可替换的服务边界，并建立支持即时 steering、排队 follow-up 与长任务恢复的异步 Agent 基础设施。

#### 课程内容

**Mastra Memory、RAG、MCP、生产服务**

1. Message History、Thread 与 Working Memory
2. Semantic Recall、Memory Processor 与 Summary
3. Storage Provider、Retention、Tenant 与 PII Policy
4. Memory Provenance、用户查看 / 删除与 Memory Eval
5. Mastra RAG、Document、Embedding 与 Vector Store
6. 复用框架无关 `RetrieverContract`
7. MCP Client / Server 与 Tool Discovery
8. stdio、Streamable HTTP 与 OAuth
9. Resource、Prompt、Roots、Sampling 与 Elicitation
10. MCP annotation / description 的不可信边界
11. Mastra Server、API、Client 与部署

**事件驱动异步 Agent**

12. steering 与 follow-up 的语义差异
13. 运行中输入、优先队列与 backpressure
14. Webhook、Hook 与外部 Event
15. Cron、Schedule 与 Heartbeat
16. BullMQ Queue / Worker、Retry、Backoff 与 Job Deduplication
17. Progress、Partial Result 与 Artifact
18. Cancellation、Abort 传播与资源回收
19. Dead Letter Queue 与人工恢复
20. at-least-once 投递与幂等消费者

#### 实施任务

实现 `ecommerce-mcp-server`（`search_products`、`get_product_detail`、`calculate_profit`、`search_competitors`、`generate_listing`、`check_compliance`、`create_draft_listing`，其中 `create_draft_listing` 只能创建草稿）；实现三层记忆（当前请求上下文、短期 Session、PostgreSQL + pgvector 长期记忆），模型推测默认不可写入长期记忆。

实现异步基础设施：文档索引异步任务、Workflow Worker、Eval Worker、定时 Agent Run、运行中 steering 和排队 follow-up、任务进度与取消事件、失败重试与死信队列。

#### Agent OS 里程碑

完成 MCP Hub（注册 Server、查看 Tool、测试 Tool、Scope 管理、Secret 管理、健康检查）与 Job Center。

#### 验收标准

- 支持 stdio 和 HTTP，工具权限最小化，远程调用有 Timeout
- MCP Server 不直接获得平台主数据库权限，所有调用可审计
- 用户可查看、纠正和删除长期记忆，租户隔离与保留策略通过测试
- 同一任务不重复执行，Worker 重启可恢复，用户可取消任务
- steering 在当前安全边界内生效，follow-up 只在当前 turn 完成后执行
- Webhook 重放、重复 schedule 与 worker crash 不产生重复副作用
- Session、AgentRun 与 Job 状态可通过事件日志重建

> 进阶档验收：见进阶版《COURSE-ADVANCED.md》附录 B。

---

## 第 9 周（原第 17–20 周）：Runtime 平台化最小实现 + 可观测性 / Eval / Security 基线

#### 学习目标

从“一个 Agent”升级到“Agent 平台”的最小可行版本，并建立基本的可观测性、评测与安全能力。

> **分档说明**：五 Runtime 全集（含 Pi / LangGraph / LangChain）、Eval 方法论全集、Security 完整攻击测试集与供应链治理均为进阶版内容（模块 A5、附录 B、附录 C），本周只要求最小可行版本。

#### 课程内容

**Runtime 平台化（最小实现）**

1. Agent Definition、Agent Version、Runtime Adapter
2. Runtime Context、Model / Tool / Memory / Retrieval Policy
3. Budget Policy、Stop Policy、Approval Policy
4. Event Protocol、Artifact、Run Lifecycle
5. Native / Mastra Runtime Adapter

**可观测性基线**

6. Trace、Span、Parent / Child Span、OpenTelemetry
7. Model Span、Tool Span、Retrieval Span、Workflow Span
8. Session / Run / Turn / Step / Tool Correlation
9. Agent Event → OTel Span 映射（Native / Mastra Trace Adapter）

**Eval 基线**

10. Dataset、Test Case、Deterministic Evaluator、LLM Judge
11. Tool Trajectory Eval、RAG Eval（基本版）
12. Regression Gate

**Security 基线**

13. Prompt Injection、Indirect Prompt Injection、Tool Injection
14. SSRF、Path Traversal、Command Injection、SQL Injection
15. Secret Isolation、PII、Tenant Isolation、RBAC / ABAC
16. Approval、Audit
17. Credential Broker、最小权限

#### 核心数据模型

```text
Agent
AgentVersion
AgentRun
AgentStep
Session
SessionEvent
ToolDefinition
ToolExecution
WorkflowDefinition
WorkflowRun
PromptVersion
ModelConfig
MemoryRecord
KnowledgeBase
Dataset
EvaluationRun
ApprovalRequest
Artifact
PolicyDecision
```

#### 实施任务

- 完成 Agent Registry 和 Agent Run API（Native / Mastra 两类 Adapter）
- 统一记录 Trace 字段（trace_id / tenant_id / session_id / agent_id / run_id / tokens / latency / cost / errors 等），实现基本 Trace Explorer
- 用自建 Eval SDK 运行一套确定性 + 语义两层测试集，建立 CI 门禁与回归阻断
- 建立 Policy Engine（`PolicyDecision`：allow / deny / require_approval）与 Credential Broker
- 对 Native、Mastra Tool 与 MCP Server 运行基本攻击测试（Prompt / Tool 投毒、非法参数）

#### Agent OS 里程碑

完成 Agent Registry、Trace Explorer、Eval Center 基线与 Policy Center 基础版。

#### 验收标准

- Agent Definition 与 Runtime 解耦，可选择 Native / Mastra Runtime，每个 Run 固定版本
- 成本和权限策略统一生效，Adapter 能力不足时显式失败
- 一次 Agent Run 可查看完整执行树，Secret 和 PII 被脱敏
- CI 运行关键 Dataset，质量下降阻断发布，Eval 结果可追溯到 Agent Version
- 外部文档内容不能覆盖系统指令，Tool 有最小权限 Scope
- 写操作必须有审计，高风险操作必须审批，租户 A 无法访问租户 B 数据
- 完成基本攻击测试集，MCP description / annotation 与 Tool output 不能修改系统策略或扩大权限
- Secret 只以任务级短期凭据注入，不进入 Prompt、Session、Trace 或 Artifact

> 进阶档验收：见进阶版《COURSE-ADVANCED.md》模块 A5、附录 B、附录 C。

---

## 第 10 周（原第 24 周）：部署、压测、故障演练与毕业答辩

#### 学习目标

证明系统可以上线，而不只是本地演示。

> **分档说明**：自定义 AG-UI 流式前端在进阶版模块 A8，本周毕业项目用简化 API / CLI 演示替代（展示 steering / follow-up / cancel / approval 基本流程）。

#### 课程内容

1. Docker Image、Multi-stage Build、Environment
2. Migration、Horizontal Scaling、Load Balancing
3. Stateless API、Worker Scaling、Rate Limit、Cache
4. Load Test、Chaos Test
5. Backup / Restore、Release / Rollback
6. SLI / SLO / Error Budget
7. Capacity Model 与 Provider Quota
8. RPO / RTO、灾备与区域故障
9. Session / Event 数据迁移
10. Incident Response 与 Runbook
11. 简化 API / CLI Demo：steering / follow-up / cancel / approval 基本流程演示

#### 实施任务

- Docker Compose 生产模拟部署
- GitHub Actions 自动发布
- 数据库迁移、多实例 Runtime、Redis 共享状态、Worker 水平扩展
- 100 并发压测
- 模型 API 故障注入
- Redis / PostgreSQL / Worker 重启演练
- Prompt 版本回滚、Agent 版本灰度发布
- Session / Event 备份、恢复
- Provider 限流、区域不可用和成本异常演练
- 实现简化 API / CLI Demo，演示 steering、follow-up、cancel、approval 基本流程

#### 最终验收

1. Agent Run 成功率达到既定目标。
2. 服务重启后长任务可恢复。
3. 高风险操作均有审批记录。
4. 所有回答可追踪模型、Prompt、工具和知识来源。
5. Eval Gate 可阻断低质量版本。
6. 具备多租户隔离。
7. 成本、延迟和 Token 可视化。
8. 关键 API 有压测报告。
9. 完整 README、架构文档和运行手册。
10. 完成 30 分钟技术答辩。
11. 核心 SLI、SLO、Error Budget 有基本证据。
12. Native / Mastra 双 Runtime 基线可运行。
13. 简化 API / CLI Demo 可演示 steering / follow-up / cancel / approval 基本流程。

> 自定义 AG-UI 前端、五框架选型与退出策略报告为进阶版验收（见《COURSE-ADVANCED.md》模块 A8、附录 B）。

---

# 六、Agent OS 版本里程碑

| 版本 | 周期（新编号） | 交付内容 |
|---|---|---|
| v0.1 | 第 1–4 周 | Model Gateway、Tool / Sandbox Runtime、Native Harness、统一事件 |
| v0.2 | 第 5 周 | 基本 Session Log、Prompt Registry、Framework-neutral Knowledge Base 数据管道 |
| v0.3 | 第 6 周 | Hybrid RAG、RAG 生成与引用（评测精简版） |
| v0.4 | 第 7 周 | Mastra Agent / Workspace / Workflow / Durable |
| v0.5 | 第 8 周 | Mastra Memory / MCP / Server、Event-driven Jobs、steering / follow-up |
| v0.6 | 第 9 周 | Agent Registry（Native / Mastra 两类 Adapter）、OTel Trace、Eval 基线、Policy 基础版 |
| v1.0 | 第 10 周 | 简化 API / CLI Demo、SLO、压测与毕业发布 |

> 进阶版在此基础上补齐：Pi Adapter（v0.2 深化）、Session / Compaction 深度实现与 Skills / Extensions（模块 A2）、LangGraph（模块 A3）、LangChain Adapter（模块 A4）、五类 Runtime Adapter 全集（模块 A5）、Multi-Agent 与 A2A（模块 A6 / A7）、AG-UI 深度版（模块 A8）、Eval / Security 方法论全集（附录 B / C）。

---

# 七、Senior / Staff 能力矩阵

> 分级对应关系：**基础版毕业 ≈ 可胜任 AI Agent 开发工程师岗位**（7.1 实现能力与质量能力的核心档，已按 10 周精简范围调整）；**进阶版毕业 ≈ Senior 全集 + Staff 矩阵**。标注“进阶版”的能力不影响基础版毕业。

## 7.1 基础版毕业要求

### 实现能力

- 能独立实现 Tool Calling Agent
- 能实现 Agent Harness、统一事件、Context Transform 与基本 Session 管理
- 能实现生产级 RAG（检索融合 + Reranker + 引用绑定）
- 能实现 Mastra Agent、Workflow 与可恢复业务流程
- 能实现 MCP Server
- 能完成 Agent 服务部署
- 能建立基本 Eval 和 Trace

### 设计能力

- 能判断何时用 Native、何时用 Mastra，并理解何时需要进阶版的 Pi / LangGraph / LangChain
- 能设计 Tool Contract
- 能设计基本 Context Budget 与 Session 管理策略
- 能设计 Memory Policy
- 能设计 Retry 和 Idempotency
- 能设计 Approval Flow

### 质量能力

- 能定位检索、模型、Prompt、工具和流程问题
- 能建立测试集和发布门禁
- 能控制成本与延迟

## 7.2 进阶版补充能力（Senior / Staff）

> Session/Compaction 深度实现、LangGraph、LangChain、五类 Runtime Adapter、Multi-Agent、A2A、AG-UI 深度版、Eval 方法论全集、Security 完整攻击测试集、模型层能力（微调 / 对齐 / 多模态 / 模型路由）、Staff 能力矩阵（平台能力、架构能力、影响力及其代理证据）均见《COURSE-ADVANCED.md》。

---

# 八、每周固定工程要求

每一周都必须执行以下流程：

## 8.1 设计

- 写一页设计说明
- 明确输入、输出和失败模式
- 定义可观测字段
- 定义权限和副作用
- 明确验收指标
- 标出稳定契约、框架 Adapter 和退出路径

## 8.2 实现

- Schema First
- 强类型
- 可取消
- 可超时
- 可追踪
- 可重试
- 可测试
- 核心业务类型不引用框架私有类型
- 事件、版本、来源和 Policy Decision 可追溯

## 8.3 验证

- 单元测试
- 集成测试
- 基本 Eval
- 故障注入
- 性能测试
- 安全测试
- Contract Test 与事件快照

## 8.4 复盘

记录：

- 本周最严重的失败案例
- 根因
- 是否属于模型、Prompt、RAG、Tool、Workflow 或平台问题
- 修复方式
- 新增的回归用例
- 本周引入的锁定与退出成本是否变化

---

# 九、毕业项目的业务演示场景

## 场景一：日本电商商品上架

用户提交供应商链接后：

1. 抓取商品数据
2. 识别商品图片
3. 结构化商品规格
4. 检索日本市场竞品
5. 计算成本、平台费用和利润
6. 生成建议售价
7. 生成日语标题和详情页
8. 检查风险词和平台规则
9. 请求人工审批
10. 创建平台上架草稿
11. 输出完整 Trace、成本和引用

## 场景二：知识库研究 Agent

1. 上传 PDF、网页和 CSV
2. 建立知识库
3. Hybrid Retrieval
4. Rerank
5. Agent 判断是否继续检索
6. 生成带引用报告
7. 运行 RAG Eval
8. 对比不同模型和检索策略

## 场景三：多 Agent 市场研究（进阶版）

> 需要 Multi-Agent 设计（进阶版模块 A6），基础版不要求实现，仅作为架构认知参考。

1. Supervisor 拆解任务
2. Researcher 并行搜集信息
3. Analyst 执行计算
4. Reviewer 检查证据与引用
5. Writer 生成报告
6. Eval Center 评分
7. 失败时重新执行低分环节

## 场景四：企业数据问答（Text-to-SQL / 问数）（进阶版 E4）

> 企业最高频、最能体现价值的 Agent 形态之一。对接《COURSE-ADVANCED.md》进阶扩展模块 E4。

1. 用户用自然语言提问（如“计算上季度华东区毛利率”）
2. 重写意图并拆解查询维度
3. 语义检索定位相关表与字段，动态 Schema 剪枝降噪
4. 混合召回对齐业务术语与字段名
5. 三阶段生成并校验只读、安全的 SQL
6. 执行（超时 / 结果规模受限）并生成带引用（回指表 / 字段）的解释
7. 输出可视化结果与完整 Trace、成本
8. 运行 NL2SQL Eval，越权 / 幻觉 / 错列即拒答

## 场景五：多模态商品处理（图文理解与生成）（进阶版 E3）

> 对接《COURSE-ADVANCED.md》进阶扩展模块 E3，与场景一（商品上架）天然衔接。

1. 上传商品图片，VLM 抽取规格与卖点
2. 多模态检索匹配相似商品 / 竞品
3. 生成日语标题与详情页（图文生成，仅产草稿）
4. 合规与风险词检查
5. 人工审批后落地，输出引用与成本

---

# 十、评测发布门禁建议

> 门禁采用“相对基线”制：10.1 为硬性安全底线，始终按绝对值执行；10.2–10.4 的数值型指标以“相对已冻结基线不回归（配对检验显著）”为准，下列绝对数值只作为首次建立基线时的参考值——不同 judge 模型与数据集之间不可直接横向比较。

## 10.1 基础门禁（硬性底线）

- Schema Pass Rate = 100%
- 高风险操作审批率 = 100%
- 未授权 Tool Execution = 0
- Citation 格式正确率 ≥ 99%
- Agent 无限循环 = 0

## 10.2 RAG 门禁

- Recall@5 ≥ 项目基线
- Citation Accuracy ≥ 0.9
- Groundedness ≥ 0.85
- 无答案识别 F1 ≥ 0.8

## 10.3 Agent 门禁

- Task Completion ≥ 0.85
- Tool Selection Accuracy ≥ 0.9
- 重复 Tool Call 比例 ≤ 3%
- 平均步骤数不高于基线 20%
- 平均成本不高于预算

## 10.4 生产门禁

- API P95 达到目标
- 错误率低于目标
- Worker 恢复测试通过
- 数据库恢复演练通过
- Prompt 和 Agent 版本可回滚
- 基本安全攻击集全部通过（完整攻击测试集见进阶版）

---

# 十一、作品集输出

毕业时应形成以下公开或可演示内容：

1. Agent OS GitHub 仓库
2. Agent OS 架构文档
3. Model Gateway 与统一 Agent Event Protocol 设计文档
4. RAG 管道与检索报告
5. Mastra Agent OS 简化 Demo（API / CLI，含 steering / follow-up / cancel / approval）
6. 生产部署、SLO 与压测报告
7. 10 分钟产品演示与 30 分钟技术答辩材料
8. （可选）一篇《生产级 Agent 的质量、安全与成本治理》技术文章

> 进阶版补充作品集：Native / Pi 最小 Coding Agent、Session Tree 与 Compaction 保真报告；Native / Pi / LangChain / Mastra 四方配对实验；LangGraph / Mastra Workflow 恢复语义报告；Tool / Sandbox / Skill / Extension / MCP 供应链安全文档；Eval 方法报告；Multi-Agent Cost / Quality 对比；AG-UI Adapter Demo；技术文章《Harness-first：从 Pi 内核到 Mastra Agent OS》；模型层选修产物（LoRA 微调、模型路由、Text-to-SQL）。

---

# 十二、推荐学习顺序总结

```text
工程基线
→ 原生模型协议与 Model Gateway
→ Tool / Sandbox / Permission Runtime
→ Native Agent Harness 与统一事件
→ Session / Context 精简版 + RAG 数据管道
→ 检索系统 + RAG 生成与引用
→ Mastra Agent / Tool / Workspace + Workflow / Durable
→ Mastra Memory / MCP / Server + 事件驱动异步 Agent
→ Agent Runtime 平台化最小实现 + 可观测性 / Eval / Security 基线
→ 部署、压测、故障演练与毕业答辩
```

> 完成基础版后，进阶版路径为：Pi Harness → Session / Compaction 深度实现 + Skills / Extensions → LangGraph → LangChain Adapter → Runtime 平台化全集 → Multi-Agent → A2A → AG-UI 深度版 → （选修）模型基础轨道 F1–F6 → （选修）扩展模块 E1–E4。

不要采用以下顺序：

```text
先学所有框架 API
→ 直接做 Multi-Agent
→ 最后才补测试、权限和部署
```

正确原则是：

> 每增加一层智能性，同时增加一层可验证性、可控制性和可观测性。

---

# 十三、官方资料

## Mastra

- 文档首页：https://mastra.ai/docs
- Agent：https://mastra.ai/docs/agents/overview
- Tool：https://mastra.ai/docs/agents/using-tools
- Workflow：https://mastra.ai/docs/workflows/overview
- Suspend / Resume：https://mastra.ai/docs/workflows/suspend-and-resume
- Memory：https://mastra.ai/docs/memory/overview
- RAG：https://mastra.ai/docs/rag/vector-databases
- MCP：https://mastra.ai/docs/mcp/overview
- Observability：https://mastra.ai/docs/observability/overview
- Eval：https://mastra.ai/docs/evals/overview
- Storage：https://mastra.ai/docs/storage/overview

> Mastra 文档中标注为 Beta 或快速演进的 Durable Agents、Background Tasks、Goals、Schedules、Signals、Agent Controller 等能力，只作为 feature flag 后的实验项；每期课程以文档首页当前状态复核。

## OpenAI

- API 文档：https://developers.openai.com/api/docs
- Responses API：https://developers.openai.com/api/docs/guides/migrate-to-responses
- Agents SDK：https://developers.openai.com/api/docs/guides/agents

## Anthropic / Google（Model Gateway 多 Provider 对照）

- Anthropic Claude API：https://docs.claude.com/en/api
- Claude Agent SDK：https://docs.claude.com/en/api/agent-sdk
- Google Gemini API：https://ai.google.dev/gemini-api/docs

## MCP

- MCP 文档：https://modelcontextprotocol.io/docs/getting-started/intro
- MCP Latest Specification：https://modelcontextprotocol.io/specification/latest
- 本次修订核对版本（2025-11-25）：https://modelcontextprotocol.io/specification/2025-11-25

## 课程与源码参考

- Maths / CS / AI Compendium：https://github.com/HenryNdubuaku/maths-cs-ai-compendium
- AI Agent Book：https://github.com/bojieli/ai-agent-book/tree/main/book
- AI Engineering from Scratch：https://github.com/rohitg00/ai-engineering-from-scratch
- AI Agent Course Code：https://github.com/QuarkGluonPlasma/ai-agent-course-code

> LangChain / LangGraph、AG-UI 与 Pi 的官方资料见《COURSE-ADVANCED.md》官方资料章节（这些主题现为进阶版内容）。

---

# 十四、课程最终标准

> 下列涉及 Pi、LangChain、LangGraph、多框架对照、微调与模型路由的条目为进阶版能力；基础版毕业以其余条目为准。

完成课程后，学习者不应只会说：

> 我使用过 Mastra。

而应能够展示：

- 为什么这里使用 Workflow 而不是 Agent
- 为什么 Harness、Session、Context、Tool 与 Event 必须先于框架选择
- 为什么这里使用 Mastra 而不是自建
- 如何保证工具调用不会产生重复副作用
- 如何在服务重启后恢复任务
- 如何证明一次版本升级没有降低 Agent 质量
- 如何控制单任务成本和最大执行步骤
- 如何处理 Prompt Injection 和间接注入
- 如何实现多租户知识库与记忆隔离
- 如何定位模型、Prompt、检索、工具或状态机中的问题
- （进阶版）为什么这里借鉴 Pi，而不是直接复制一个完整 Coding Agent
- （进阶版）为什么这里使用 LangGraph 而不是 Mastra
- （进阶版）为什么 LangChain 只出现在 Adapter 层，以及如何退出
- （进阶版）如何对 Session branch / fork / replay / compaction 做保真与恢复验证
- （进阶版）如何隔离和审计 Skill、Extension、MCP 与 Coding Tool 的供应链和权限
- （进阶版）如何用配对、消融、置信区间和 Prompt 敏感性实验证明框架收益
- （进阶版）如何用 AG-UI snapshot / delta 恢复状态并保持 UI 与 Runtime 解耦
- （进阶版）如何判断一个能力该用 Prompt、RAG、工具、微调还是换模型来实现
- （进阶版）何时该微调一个小模型、何时该上推理模型，以及如何用数据证明这个选择
- （进阶版）如何在模型层控制成本与延迟（路由、量化、缓存）
- （进阶版）如何让多个业务团队在统一 Agent Platform 上开发和发布 Agent

这是 AI Agent 工程师达到上岗标准的核心能力；进阶版在此基础上补齐 Senior / Staff 级差异化能力。
