# AI Agent 工程师（Senior / Staff）完整课程规划

> **主线架构：原生模型协议 → Native/Pi Agent Harness → LangGraph 专项 → LangChain Adapter → Mastra Agent OS → Production**
>
> **毕业项目：Agent OS（Agent Platform）**  
> **建议周期：主线 24 周 + 模型基础前置轨道 4–6 周（可并行）+ 进阶扩展模块（选修）**  
> **学习强度：每周 15–20 小时，主线约 420 小时，含前置与扩展约 520–560 小时**  
> **适用人群：具备全栈、Node.js / TypeScript、后端或 AI 应用开发经验的工程师**

> **2026 Harness-first 强化说明**
>
> 本次修订保持 24 周与 Senior / Staff 定位，将课程核心从“依次学习框架 API”调整为“先掌握稳定 Agent Harness，再用框架完成专项和产品化”：
>
> 1. **Pi 是 Harness 教材与参考实现**：主讲 Agent Loop、事件、Context、Session Tree、Compaction、Skills、Extensions 与 headless 协议。
> 2. **Mastra 是 Agent OS 主实现框架**：主讲 Agent、Tool、Workflow、Memory、Workspace、异步任务、Server、Eval 与 Observability。
> 3. **LangGraph 与 LangChain 专项化**：前者深挖持久状态图和人工中断，后者聚焦生态 Adapter，避免重复讲四套 Agent API。
> 4. **模型层继续作为前置轨道**：保留 Transformer、PEFT、对齐、多模态和推理成本，服务于 Agent 架构决策。
>
> 详细决策见 [ADR-001：AI Agent 框架教学策略](docs/decisions/ADR-001-framework-teaching-strategy.md)。

---

## 课程定位

这不是一门“会调用大模型 API”或“会使用 LangChain”的入门课。

课程目标是培养能够独立设计、实现、评测、部署并持续演进生产级 AI Agent 系统的工程师，使学习者最终具备以下能力：

1. 不依赖框架实现模型调用、结构化输出、工具调用和 Agent Loop。
2. 能够判断一个业务问题应使用普通程序、Workflow、单 Agent 还是 Multi-Agent。
3. 能够借鉴 Pi 设计 Agent Harness、统一事件协议、Context Engine、Session、Compaction、Skill 与 Extension Runtime。
4. 能够使用 LangGraph 构建持久状态图，使用 LangChain Adapter 接入生态组件，并能解释何时不应使用它们。
5. 能够使用 Mastra 构建 TypeScript 原生的 Agent、Workflow、Memory、Workspace、RAG、MCP、Eval 与生产服务。
6. 能够设计 Agent Runtime、Tool Runtime、Sandbox Runtime、Memory Service、Workflow Engine、RAG Service、MCP Hub 和 Eval Center。
7. 能够控制 Agent 的成本、权限、步骤、延迟和副作用。
8. 能够建立统一 Dataset、框架对照实验、自动评测、线上监控和质量回归机制。
9. 能够把 Agent 能力嵌入真实业务，而不是只做聊天页面。
10. 能够做架构权衡、技术选型、标准制定和跨团队平台建设，达到 Senior / Staff 级别要求。
11. **能够理解 Transformer、注意力、上下文窗口、tokenization、采样参数与推理（reasoning）模型的工作机制，并据此做出模型选型、上下文工程与失败归因决策。**
12. **能够判断一个能力应通过 Prompt、RAG、工具、参数高效微调（LoRA / QLoRA）还是更换模型来获得，并能动手用 LoRA 微调小模型完成分类 / 抽取 / 风格化等任务。**
13. **能够理解对齐（SFT → RM → PPO / DPO）的原理与适用边界，判断何时需要对齐、何时用 Prompt / 规则即可。**
14. **能够处理多模态输入（VLM 图文理解）、把文生图 / 图文生成作为工具接入 Agent，并构建多模态检索。**
15. **能够在模型层做成本与延迟优化：模型路由（小模型分流）、量化部署、Prompt / 语义缓存、推理模型的按需使用。**
16. **能够构建企业最高频的结构化数据 Agent（Text-to-SQL / 问数），并处理其 Schema 剪枝、混合召回与安全约束。**

---

# 一、Harness-first 与框架教学策略

## 1.1 五层学习架构

课程不把框架当作知识本身，而是围绕五层稳定能力组织学习。

| 层级 | 核心能力 | 主实现 / 专项 | 学习目的 |
|---|---|---|---|
| Model Gateway | Provider、capability、stream、structured output、cost / latency | 原生 SDK | 理解模型协议差异，建立可路由、可降级的模型入口 |
| Agent Harness | Agent Loop、Context、Tool Runtime、Session、Event、Compaction、Skill、Extension、Sandbox | Native + Pi | 掌握框架之下最稳定、最可迁移的 Agent 内核 |
| Durable Orchestration | State、Checkpoint、Interrupt、Replay、Suspend / Resume、幂等副作用 | LangGraph 专项 + Mastra Workflow | 设计可暂停、可恢复、可审计的长流程 |
| Agent OS | Agent Registry、Workspace、Memory、RAG、MCP、Runtime Adapter、Policy、Artifact | Mastra 主实现 | 把 Agent 能力组合成可交付的 TypeScript 产品和平台 |
| Product & Operations | AG-UI、Observability、Eval、Security、Cost、SLO、Deployment | 框架无关协议与平台服务 | 建立从交互到上线后的完整质量与治理闭环 |

模型训练与推理机制仍由前置轨道补充。它们服务于模型选型、能力归因与“Prompt / RAG / Tool / Fine-tune / 换模型”决策，不改变主线的 Agent 工程定位。

## 1.2 双核心与两个专项

| 技术 | 课程角色 | 主讲 | 刻意不主讲 | 适用场景 / 退出边界 |
|---|---|---|---|---|
| Native Harness | 共同基线 | 协议、循环、事件、预算、验证、恢复 | 生产功能全集 | 用最少抽象解释机制；所有框架都必须能退回这条基线 |
| Pi | Harness 参考实现 | Agent Core、Provider、Context Transform、Session Tree、Compaction、Skills、Extensions、RPC/JSON、Coding Tools | TUI 美化、快捷键、完整模型目录 | 最小 Coding Agent、嵌入式 Harness、源码级扩展；通过 `pi-adapter` 隔离 |
| LangGraph | 持久状态专项 | StateGraph、Checkpoint、Interrupt、Replay、Subgraph、幂等恢复 | 重复的 Model / Tool / Retriever 入门 | 复杂显式状态图与严格恢复路径；通过 `workflow-adapter` 隔离 |
| LangChain | 生态适配专项 | Model、Message、Runnable、Retriever、Middleware、Callback / Trace | 高层 Agent 封装和 Provider 大全 | 复用连接器与既有生态；通过反腐层隔离私有类型 |
| Mastra | Agent OS 主实现 | Agent、Tool、Workspace、Workflow、Memory、RAG、MCP、Eval、Observability、Server | 每种 Provider / Storage、Studio 操作大全 | TypeScript Agent 产品与平台快速落地；Beta 能力只作实验 |

课程不追求“四个框架都学会同样的 Hello World”，而是要求每个框架证明最有区分度的能力。详细取舍、后果和复审条件见 [ADR-001](docs/decisions/ADR-001-framework-teaching-strategy.md)。

## 1.3 稳定契约与贯穿式对照

Agent OS 的业务定义、平台策略和评测数据不引用框架私有类型。全课程统一以下契约：

- `AgentDefinition`：目标、模型策略、工具、限制与版本；
- `ToolContract`：输入 / 输出 Schema、权限、幂等键和副作用级别；
- `AgentEvent`：Run、Turn、Message、Tool、Approval、Artifact 与 Error 生命周期；
- `SessionEvent`：append、branch、fork、compact、resume 与 replay；
- `PolicyDecision`：allow、deny、require_approval 与原因；
- `EvalCase` / `EvalResult`：输入、期望、轨迹、指标、成本和版本来源。

必须完成三组贯穿式对照实验：

1. Native Harness、Pi Agent Core、LangChain Adapter、Mastra Agent 运行同一个 Tool Calling Agent；
2. LangGraph 与 Mastra Workflow 运行同一个“商品上架 + 人工审批”流程；
3. Native、Pi、LangGraph、Mastra 输出统一事件流，并由同一 Dataset、Policy Engine、Trace Schema 与 Eval Gate 验收。

对照报告至少量化实现复杂度、类型安全、恢复语义、事件完整性、延迟、成本、可观测性与退出成本。所有框架能力都必须能通过 feature flag 关闭，以 Native Harness 作为消融基线。

## 1.4 选型原则

| 场景 | 推荐方案 |
|---|---|
| 单次模型调用、结构化抽取、少量工具 | 原生模型 API / Native Harness |
| 最小、自定义 Coding Agent 或嵌入式 Agent | Native / Pi 思路 |
| TypeScript Agent 产品与平台快速落地 | Mastra + 框架无关 Runtime Contract |
| 复杂显式状态图、严格恢复和 time travel | LangGraph |
| 需要广泛连接器或已有 LangChain 资产 | LangChain Adapter |
| 长流程、暂停恢复、人工审批 | LangGraph 或 Mastra Workflow，以恢复语义实验选型 |
| 多语言工具互操作 | MCP；Server 描述和 annotation 一律按不可信输入处理 |
| Agent 平台底层 Runtime | 自定义 Harness + Pi / LangGraph / Mastra Adapter |
| 通用能力、需求多变 | 强模型 + Prompt / RAG / Tool，不要过早微调 |
| 固定、窄、高频、低延迟、可造数据的任务 | LoRA / QLoRA 微调小模型，并用基线证明收益 |
| 需要私有且持续更新的知识 | RAG，不把更新型知识固化进模型权重 |
| 复杂多步推理、规划、数学 / 代码 | 按需使用 reasoning 模型，纳入成本与延迟预算 |
| 图文理解、含图文档解析 | VLM + 多模态检索，以工具契约接入 Harness |

### 能力获取决策顺序（架构师默认心智）

> Prompt / Context → RAG / Tool → 模型路由 → 参数高效微调 → 对齐 → 全参训练（通常超出 Agent 工程范围）。越往右，数据、评测、维护与不可逆成本越高，必须用可量化收益证明必要性。

## 1.5 与“全栈大模型”训练路线的边界

市面上完整的大模型训练路线（Python → 数据分析 → 机器学习 → 深度学习 → NLP → 大模型微调 / RLHF → 多模态 → 就业）培养的是**能训练、微调、对齐、部署模型**的算法 / 大模型工程师。本课程培养的是**能设计、实现、评测、治理生产级 Agent 平台**的应用 / 平台工程师。二者互补但侧重不同：

| 维度 | 全栈大模型训练路线 | 本课程（Agent 工程 / 平台） |
|---|---|---|
| 核心产物 | 训练 / 微调 / 对齐后的模型权重 | 可运行、可治理的 Agent 平台与业务系统 |
| 语言与生态 | Python / PyTorch / HF / DeepSpeed | TypeScript 为主，Python 为模型侧补充 |
| 对模型内部 | 从零实现、分布式训练、深入算法 | 决策级理解 + 轻量微调 / 对齐动手 |
| 评测重心 | 模型指标（F1、困惑度、对齐胜率） | Agent / RAG / 业务指标 + 发布门禁 |
| 工程重心 | 训练稳定性、显存、吞吐 | 可恢复、可观测、成本 / 权限 / 副作用治理 |

本次修订**不是要把本课程变成模型训练课**，而是把 Agent 工程师**必须具备的模型层最小认知与动手能力**补进来（见“模型与训练基础前置轨道”与“进阶扩展模块”）。想深入模型训练的学习者，可在前置轨道之后按上述全栈路线继续深造。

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
- 在 Web UI 中使用 Agent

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
├── Skill Registry
├── Extension Runtime
├── MCP Hub
├── Memory Service
├── RAG Service
├── File / Object Storage Service
├── Evaluation Center
├── Observability Center
├── Approval Center
├── Cost & Quota Service
├── Scheduler / Background Jobs
├── Agent Registry
└── Web Console / Agent UI
```

## 2.3 参考技术栈

### 前端

- Next.js
- React
- TypeScript
- Tailwind CSS
- shadcn/ui
- SSE
- WebSocket
- AG-UI Adapter、AI SDK UI 或自定义 Agent Event Protocol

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
- Pi Agent Core / Coding Agent（源码学习与 Adapter）
- LangGraph.js（持久状态图专项）
- LangChain.js（生态 Adapter）
- Mastra（Agent OS 主实现）
- MCP TypeScript SDK

### 数据与检索

- PostgreSQL
- pgvector
- Elasticsearch / OpenSearch
- 可选：Milvus
- 可选：Neo4j

### 可观测与评测

- OpenTelemetry
- LangSmith
- Mastra Observability
- Prometheus
- Grafana
- Sentry
- 自建 Eval Dataset 与 Score Store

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
│   ├── web-console/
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
│   ├── skill-registry/
│   ├── extension-runtime/
│   ├── mcp-sdk/
│   ├── memory-sdk/
│   ├── rag-sdk/
│   ├── eval-sdk/
│   ├── observability-sdk/
│   ├── event-protocol/
│   ├── ag-ui-adapter/
│   ├── shared-types/
│   └── ui-components/
├── frameworks/
│   ├── pi-adapter/
│   ├── langchain-adapter/
│   ├── langgraph-adapter/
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

---

# 四·五、模型与训练基础前置轨道（新增，建议 4–6 周，可与主线并行）

## 为什么需要这条轨道

Senior / Staff 级别的架构决策，很多都建立在“知道模型内部大致如何工作”之上：为什么长上下文会“中间遗忘”、为什么同一 Prompt 换模型行为差异巨大、为什么某任务微调一个小模型比堆大模型更划算、为什么推理模型更慢更贵但更准。**这条轨道的目标是决策级 + 轻量动手级，不是从零训练大模型。** 语言以 Python 为主（模型侧生态在 Python），与主线的 TypeScript 平台通过服务接口对接。

> 完成本轨道后，主线第 2 周“原生模型 API”会从“会调 API”升级为“理解自己在调什么”。已具备扎实 ML/DL 背景者可跳过 F1–F2，直接从 F3 开始。

## 前置轨道产物总纲

每个模块产出：一份 1–2 页原理笔记（用自己的话解释机制）+ 一个最小可运行实验（notebook 或脚本）+ 一条“这对 Agent 架构意味着什么”的结论。

---

### F1：数学与机器学习最小基础（可选，按需补齐）

- **目的**：能读懂论文与调参，不追求推导深度。
- **关键主题**：线性代数（向量 / 矩阵 / 范数）、概率（分布 / 贝叶斯 / 极大似然）、梯度与梯度下降、过拟合 / 正则化、评估指标（准确率 / 精确率 / 召回率 / F1 / AUC）、训练 / 验证 / 测试划分。
- **产物**：用逻辑回归 + 一个真实数据集完成一次完整“训练—评估—调参”闭环。
- **对 Agent 的意义**：理解“数据分布 / 指标 / 过拟合”是后续微调与 Eval 的共同语言。

### F2：深度学习与 Transformer 机制

- **目的**：能画出并解释 Transformer 的数据流。
- **关键主题**：神经网络 / 反向传播、词向量与 Embedding、注意力（Q/K/V）与多头注意力、位置编码、Transformer 编码器 / 解码器、tokenization（BPE / 子词，中英文差异）、上下文窗口的由来与代价、KV Cache。
- **产物**：从零实现一个极简注意力 / 单层 Transformer（可参照教程），并写清“注意力为什么能建模长依赖、代价是什么”。
- **对 Agent 的意义**：解释上下文窗口成本、长上下文“中间遗忘”、为什么 token 数直接等于钱与延迟。

### F3：语言模型、主流架构与推理行为

- **目的**：理解“预训练→指令模型→推理模型”的能力来源与差异。
- **关键主题**：GPT / LLaMA / Qwen 等主流架构差异；预训练 vs 指令微调；base / instruct / reasoning 模型的区别；采样参数（temperature、top-p、重复惩罚）；确定性与幻觉的来源；推理（reasoning / thinking）模型的机制、优势与成本；上下文工程（context engineering）与上下文腐化（context rot）。
- **产物**：同一任务在 base / instruct / reasoning 三类模型 + 不同采样参数下的对比实验报告。
- **对 Agent 的意义**：这是主线“模型选型、Prompt Registry、成本 / 延迟治理”的理论底座。

### F4：微调与参数高效方法（PEFT）

- **目的**：能判断“该不该微调”，并能动手用 LoRA 微调一个可用小模型。
- **关键主题**：指令数据集格式（Alpaca 指令跟随、ShareGPT 多轮）；数据收集 / 清洗 / 去偏 / 均衡（下采样 + 大模型数据增强）；PEFT / Prompt-Tuning / P-Tuning；LoRA / QLoRA；量化（int8 / int4）；全参微调与 DeepSpeed 概念（了解即可）；训练环境、超参、评估；模型合并、打包与 vLLM 高性能部署；何时微调 vs RAG vs Prompt 的决策矩阵。
- **产物**：用 LoRA / QLoRA 微调一个小模型（如 `bert-base-chinese` 做层级分类，或一个小型 LLM 做抽取 / 改写），给出微调前后指标对比与成本 / 延迟对比，并用 vLLM 或等价方式部署为一个 HTTP 推理服务。
- **对 Agent 的意义**：直接对接主线“进阶扩展模块 E1：微调服务”，让 Agent OS 能挂载自训小模型。

### F5：对齐与偏好优化（RLHF / DPO）

- **目的**：理解对齐三阶段与偏好优化，能判断何时需要对齐。
- **关键主题**：强化学习基础（MDP、策略梯度、Actor-Critic，了解即可）；RLHF 三阶段（SFT → 奖励模型 → PPO）；DPO / GRPO 与“无需奖励模型”的偏好优化；KL 惩罚 / GAE / PPO-Clip 等稳定性技巧的作用；对齐与安全 / 合规 / 风格控制的关系。
- **产物**：用 DPO（或最小 PPO）在一个小模型上做一次偏好对齐实验（如“稳定输出正向 / 合规文案”），并说明“同样目标用 Prompt / 规则能否达成、边界在哪”。
- **对 Agent 的意义**：为主线第 20 周 Security 与业务风格 / 合规控制提供“模型层手段”的判断力。

### F6：多模态基础

- **目的**：理解图文理解与生成，能把多模态能力作为工具接入 Agent。
- **关键主题**：ViT 与图像表征；CLIP 与图文对齐（文搜图）；VLM 图文理解；Diffusion / 条件扩散与文生图（ControlNet / LoRA / IP-Adapter 概念）；多模态检索（图像向量化 + 近似最近邻，如 HNSW）；多模态 RAG。
- **产物**：实现一个“文搜图”或“图生文标题”的最小闭环（可用 CLIP-Chinese / 现成 VLM），并封装为一个可被 Agent 调用的工具接口。
- **对 Agent 的意义**：直接对接主线“进阶扩展模块 E3：多模态 Agent”与业务场景中的图文处理。

---

# 五、24 周完整课程目录与实施计划

---

## 阶段 0：工程基线与架构准备

### 第 1 周：AI Agent 工程基线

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

## 阶段 1：模型接口与 Agent 最小闭环

### 第 2 周：原生模型 API 与 Model Gateway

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
- 两个 Provider 通过相同 Contract Test 与事件快照
- 测试覆盖率不低于 80%

---

### 第 3 周：Tool Runtime、Sandbox 与 Permission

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
- 路径穿越、受保护文件写入与未批准网络访问被拒绝
- 取消请求后无残留子进程
- 对 Tool Description 和 MCP 元数据执行不可信输入测试

---

### 第 4 周：Native Agent Harness 与事件协议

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
- Hook 顺序、取消传播与错误分类有契约测试
- Validator 失败、纠正和最终失败均可回放
- Runtime Event 可由 JSONL snapshot test 稳定验证
- 20 条 Agent 测试全部通过

---

## 阶段 2：Pi Harness、Session 与上下文工程

### 第 5 周：Pi Harness 架构与最小 Coding Agent

#### 学习目标

通过 Pi 的包边界和源码理解最小 Agent Harness，并构建可控的 Coding Agent。

#### 课程内容

1. `pi-ai` Provider 与统一消息边界
2. `pi-agent-core` 状态、循环和事件流
3. Agent Core 与 Coding Agent 的包边界
4. Tool 注册、调用与结果回注
5. Context Transform 与消息转换
6. streaming、abort 与错误传播
7. read / search / edit / bash 工具
8. Workspace Root、Protected Path 与 Permission Gate
9. headless embedding 与 JSON Event Stream
10. 最小核心和可扩展性的架构取舍
11. 源码阅读方法：入口、状态、不变量、失败路径
12. Native Harness 与 Pi 事件映射

#### 实施任务

完成以下任务：

- 阅读 Pi `packages/ai`、`packages/agent` 与 `packages/coding-agent` 的关键入口；
- 用 Pi Agent Core 接入第 2–3 周的 Model Gateway 与 Tool Runtime；
- 实现一个只允许在测试 Workspace 内 read / search / edit / bash 的最小 Coding Agent；
- 编写 `pi-adapter`，把 Pi 事件转换为统一 `AgentEvent`；
- 注入模型失败、工具失败、取消和越权写入，验证失败路径。

#### 对照报告

必须回答：

- Pi 的最小核心保留了哪些职责，又把哪些能力交给宿主？
- Pi Event 与课程统一 Event Contract 有哪些一对一或一对多映射？
- Coding Agent 的工具边界在哪，哪些权限必须由平台而非 Prompt 控制？
- Native Harness 与 Pi 在复杂度、事件完整性、取消和扩展性上的差异是什么？

#### Agent OS 里程碑

完成 `pi-adapter` 和最小 Coding Agent Demo。

#### 验收标准

- 同一 Agent Definition 可通过 Native Harness 与 Pi Adapter 运行
- 两种实现通过同一 Tool Contract、Dataset 和事件快照
- 文件系统越权、危险命令和 Secret 泄漏测试全部通过
- 提交 Pi 源码架构图与不少于 2 页的对照报告

---

### 第 6 周：Context、Session、Compaction、Skills 与 Extensions

#### 学习目标

把短生命周期 Prompt 拼装升级为可分支、可压缩、可扩展和可回放的长期会话系统。

#### 课程内容

1. System / Developer / User / Tool 边界
2. Context Assembly、Transform 与 Token Budget
3. Session JSONL Event Log
4. 树形历史、branch、fork、resume 与 replay
5. 自动 Compaction 与 Branch Summarization
6. 压缩前后事实、指令、开放任务与来源保真
7. Skills 的渐进式披露和按需加载
8. Extensions 生命周期、Hook、Tool 注册与拦截
9. Skill / Extension Registry、版本和信任等级
10. RPC / JSON headless 协议
11. Prompt Registry、版本、变量、依赖和回滚
12. Prompt / Context Injection 与不可信边界
13. Context Rot、Lost-in-the-middle 与敏感性测试
14. Session 数据保留、删除和租户隔离

#### 实施任务

实现：

- `SessionStore`：append-only JSONL、branch、fork、replay；
- `ContextEngine`：预算、选择、排序、transform 与 compaction；
- `SkillRegistry`：metadata 预览、按需正文加载、版本和信任等级；
- `ExtensionRuntime`：生命周期 Hook、动态工具、超时和隔离；
- `PromptRegistry`：版本、变量 Schema、依赖、发布和回滚；
- `pi-adapter` 的 Session / Context 映射与 headless RPC Demo。

#### Agent OS 里程碑

Web Console 可浏览 Session Tree、对比分支、查看 compaction 摘要并发布 Prompt / Skill 版本。

#### 验收标准

- Prompt 发布前必须通过测试
- 运行记录包含 Prompt Version
- 可回滚上一版本
- Session 可 branch / fork / resume / replay，事件哈希可校验
- Compaction 后关键事实、约束、来源和未完成任务保真率达到门禁
- 未信任 Skill / Extension 不可获得写权限或 Secret
- Extension 超时或失败不会破坏 Session Event Log
- 建立 50 条商品抽取测试集与 30 条 Compaction 保真测试集

---

## 阶段 3：RAG 与知识系统

### 第 7 周：RAG 数据管道

#### 学习目标

完成可增量更新的知识入库系统。

#### 课程内容

1. Loader
2. Parser
3. OCR 边界
4. 文档清洗
5. Chunking
6. Parent / Child Chunk
7. Metadata
8. Document Version
9. Content Hash
10. 增量更新
11. 删除与重建
12. 多租户隔离
13. 文档权限
14. 对象存储
15. 框架无关 Document / Chunk Contract
16. 数据来源、版本与删除事件

#### 实施任务

实现：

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

完成知识库上传、索引任务与框架无关 `DocumentContract`。

#### 验收标准

- 同一文件重复上传不会重复索引
- 文件更新可增量重建
- 删除文件同步删除 Chunk
- 每个 Chunk 可追溯原文
- 租户之间数据隔离
- 删除和权限变化通过事件同步到所有索引
- 入库代码不依赖 LangChain 或 Mastra Document 私有类型

---

### 第 8 周：检索系统

#### 学习目标

实现从基础向量检索到生产级混合检索。

#### 课程内容

1. Embedding
2. Cosine / Dot Product
3. pgvector
4. Metadata Filter
5. BM25
6. Elasticsearch
7. Hybrid Search
8. Reciprocal Rank Fusion
9. Query Rewrite
10. Multi-query
11. HyDE
12. Reranker
13. Parent Document Retrieval
14. Context Deduplication
15. 框架无关 Retriever Contract
16. Query / Result Provenance 与权限后过滤风险

#### 实施任务

实现三路召回：

- Dense Retrieval
- BM25 Retrieval
- Metadata Retrieval

合并后使用 RRF 和 Reranker。

#### Agent OS 里程碑

完成框架无关 Retriever Registry；LangChain 与 Mastra 只能通过 Adapter 使用。

#### 验收标准

- 可选择检索策略
- 返回可解释分数
- Recall@K 有基线
- Rerank 前后有对比
- 检索延迟 P95 有记录
- Native、LangChain、Mastra Retriever Adapter 通过同一 Contract Test
- 权限过滤在召回前执行，并有跨租户泄漏测试

---

### 第 9 周：RAG 生成、引用与评测

#### 学习目标

让知识系统具备可靠回答和质量度量。

#### 课程内容

1. Context Packing
2. Citation Binding
3. Source URL
4. 无答案检测
5. Groundedness
6. Faithfulness
7. Answer Relevance
8. Citation Accuracy
9. Retrieval Recall@K
10. MRR
11. nDCG
12. RAG Dataset
13. Error Taxonomy
14. RAG Regression
15. Context Budget 与 Citation Event
16. Retriever / Generator 分层消融

#### 实施任务

建立 100 条固定测试集。

#### Agent OS 里程碑

完成 RAG Playground 与 Eval 页面。

#### 验收标准

- 每个回答包含引用
- 无证据时不猜测
- 检索和生成分别评测
- CI 中执行 RAG 回归
- 指标下降自动阻断发布
- 同一 Dataset 可比较 Native、LangChain 与 Mastra RAG 适配层
- 引用、检索结果和生成过程映射到统一 Agent Event / Trace

---

## 阶段 4：LangGraph 与可恢复 Workflow

### 第 10 周：LangGraph 状态图

#### 学习目标

掌握确定性 Workflow 和显式状态管理。

#### 课程内容

1. State
2. Reducer
3. Node
4. Edge
5. Conditional Edge
6. Parallel Branch
7. Loop
8. Subgraph
9. Input / Output Schema
10. Error Node
11. Retry Node
12. Interrupt
13. Stream
14. Graph Visualization

#### 实施任务

实现日本电商商品上架 Workflow：

```text
抓取商品
→ 结构化
→ 市场分析
→ 竞品检索
→ 利润计算
→ 定价建议
→ 日语内容
→ 合规检查
→ 人工审批
→ 创建上架草稿
```

#### Agent OS 里程碑

完成 `langgraph-adapter`。

#### 验收标准

- 每个节点有强类型输入输出
- 节点可独立测试
- 支持条件分支和并行
- 中间状态可查看
- 失败节点可单独重试

---

### 第 11 周：LangGraph 持久化与 HITL

#### 学习目标

让 Workflow 可跨进程、跨重启运行。

#### 课程内容

1. Checkpointer
2. Thread
3. Checkpoint
4. Resume
5. Interrupt
6. Approval
7. Rejection
8. Compensation
9. Time Travel
10. Replay
11. Idempotency
12. Durable Execution
13. Timeout
14. Dead Letter
15. Side-effect Node 的幂等与两阶段提交
16. Checkpoint Schema Migration
17. Replay / fork 与统一 Session Event 的映射

#### 实施任务

- 高风险工具前暂停
- Web Console 审批
- 审批后从原节点恢复
- 服务重启后继续执行
- 支持拒绝和修改后重试

#### Agent OS 里程碑

完成 Approval Center。

#### 验收标准

- 审批请求有超时时间
- 审批人和操作人可审计
- 服务重启不丢任务
- 重放不会产生重复副作用
- Checkpoint 升级、损坏和并发恢复有故障注入测试
- LangGraph 事件可转换为统一 `AgentEvent` 与 OTel Span

---

## 阶段 5：LangChain Adapter 与 Mastra Agent OS

### 第 12 周：LangChain 生态与 Framework Adapter

#### 学习目标

掌握 LangChain 最有价值的组件生态，并用反腐层接入而不污染平台核心类型。

#### 课程内容

1. Chat Model、Message 与 Structured Output
2. RunnableSequence / Parallel / Branch
3. invoke、batch、stream 与 cancellation
4. Tool 与 Retriever 生态
5. Document Loader 和 Parser 适配边界
6. Middleware、Callback 与 Trace
7. Config、metadata 与 runtime context
8. Framework Adapter / Anti-Corruption Layer
9. LangChain 类型到统一契约的映射
10. Provider 与 Retriever 连接器的价值
11. 版本升级和 contract test
12. 何时直接使用原生 SDK
13. 何时避免高层 Agent 封装
14. 依赖退出与迁移策略

#### 实施任务

实现 `langchain-adapter`：

- 把统一 `ModelRequest`、`ToolContract`、`RetrieverContract` 转换为 LangChain 类型；
- 使用 Runnable 组合商品研究流程，但复用第 3 周 Tool Runtime；
- 将 Callback / Stream Event 转换为统一 `AgentEvent`；
- 运行 Native 与 LangChain 配对基准，并执行升级兼容测试。

#### 框架对照

| 维度 | Native Harness | LangChain Adapter |
|---|---|---|
| 类型边界 | 平台统一契约 | 只在 Adapter 内出现 LangChain 类型 |
| Tool 执行 | 自建 Tool Runtime | 仍调用同一 Tool Runtime |
| Retriever | `RetrieverContract` | 复用 Loader / Retriever 生态 |
| 事件 | `AgentEvent` | Callback / Stream Event 转换 |
| 退出成本 | 基线 | 删除 Adapter 后业务定义不变 |

#### Agent OS 里程碑

完成 `langchain-adapter` 与迁移测试报告。

#### 验收标准

- 同一 Agent Definition 可通过 Native 与 LangChain Adapter 运行
- 核心 packages 不导入 LangChain 类型
- 两种实现使用同一 Tool Runtime、Dataset 和 Eval Gate
- 对照报告量化代码量、延迟、事件完整性与升级成本

---

### 第 13 周：Mastra Agent、Tool 与 Workspace

#### 学习目标

使用 Mastra 构建产品级 Agent，并接入统一 Tool Runtime、Workspace 与平台契约。

#### 课程内容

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
11. Agent Network / Controller 观察项
12. Server、Client SDK 与 API 边界
13. Eval / Observability 接口预留
14. Mastra Beta 能力隔离原则

#### 实施任务

将第 5 周商品运营 / Coding Agent 用 Mastra 实现：

- Agent 和 Tool 定义通过 `mastra-adapter` 接入统一契约；
- Tool 最终仍由第 3 周 Tool Runtime、Sandbox 与 Permission Gate 执行；
- Workspace 只暴露受控 Artifact 与测试目录；
- Mastra stream 转换为统一 `AgentEvent`；
- 与 Native、Pi、LangChain 运行同一 Dataset。

#### 对照任务

比较 Native、Pi、LangChain 与 Mastra 的 Agent Definition、Tool 调用、stream、取消、事件完整性、类型安全、代码量、延迟与成本。

#### Agent OS 里程碑

完成 `mastra-adapter`，Agent Registry 可选择 Native、Pi、LangChain 或 Mastra Runtime。

#### 验收标准

- 四种 Agent 实现通过同一 Tool、Policy、Dataset 和事件契约测试
- 核心业务 packages 不导入 Mastra 私有类型
- Workspace 越权与高风险 Tool 必须被平台层阻断
- 输出第一版 Framework Decision Matrix

---

### 第 14 周：Mastra Workflow、Durable 与异步能力

#### 学习目标

使用 Mastra Workflow 实现强类型、可暂停恢复的业务流程，并验证 Durable 与异步能力的边界。

#### 课程内容

1. Workflow、Step 与 State
2. Input / Output Schema
3. branch、parallel、loop 与 composition
4. Agent Step 与 Tool Step
5. Snapshot、Suspend / Resume
6. Human-in-the-loop 与修改后恢复
7. Durable Execution 与服务重启
8. Background Task 与进度事件
9. Schedule、Signal 与取消
10. 幂等、副作用与补偿
11. Timeout、Retry 与 Dead Letter
12. Workflow 版本和状态迁移
13. Goals / Durable Agents 等 Beta 能力观察实验
14. LangGraph / Mastra 恢复语义对照

#### 实施任务

用 Mastra 重写商品上架 Workflow：

```text
抓取 → 结构化 → 分析 → 检索 → 定价 → 生成 → 合规
                                      ↓
                                Suspend / Approval
                                      ↓
                                  创建草稿
```

执行服务重启、重复 signal、审批超时、节点失败、状态升级和重放故障注入。Beta 能力必须位于 Adapter 和 feature flag 后，关闭后主流程仍可运行。

#### Agent OS 里程碑

Workflow Designer 可选择 LangGraph 或 Mastra Runtime；完成 Background Job 与 Signal Demo。

#### 验收标准

- LangGraph 与 Mastra 通过同一业务验收和故障注入测试
- 服务重启、审批暂停和恢复不重复产生副作用
- Signal 重复投递具备幂等语义
- 状态 Schema 升级有迁移或拒绝策略
- Beta 能力关闭后仍可退回稳定 Workflow 实现
- 输出恢复语义、类型体验、事件完整性和锁定成本对照报告

---

### 第 15 周：Mastra Memory、RAG、MCP 与生产服务

#### 学习目标

把 Mastra 接入 Memory、知识库和 MCP 生态，并形成可部署但可替换的 Agent OS 服务边界。

#### 课程内容

1. Message History、Thread 与 Working Memory
2. Semantic Recall、Memory Processor 与 Summary
3. Storage Provider、Retention、Tenant 与 PII Policy
4. Memory Provenance、用户查看 / 删除与 Memory Eval
5. Mastra RAG、Document、Embedding 与 Vector Store
6. 复用框架无关 `RetrieverContract`
7. MCP Client / Server 与 Tool Discovery
8. stdio、Streamable HTTP 与 OAuth
9. Resource、Prompt、Roots、Sampling 与 Elicitation
10. Progress、Cancellation 与错误语义
11. MCP annotation / description 的不可信边界
12. Mastra Server、API、Client 与部署
13. Eval / Observability Adapter
14. Storage、Memory、RAG 的退出与数据迁移策略

#### 实施任务

实现 `ecommerce-mcp-server`：

- `search_products`
- `get_product_detail`
- `calculate_profit`
- `search_competitors`
- `generate_listing`
- `check_compliance`
- `create_draft_listing`

`create_draft_listing` 只能创建草稿。

同时实现三层记忆与数据治理：当前请求上下文、短期 Session、PostgreSQL + pgvector 长期记忆。模型推测默认不可写入长期记忆；每条记录包含来源、时间、Agent / Prompt / Model 版本与删除策略。

#### Agent OS 里程碑

完成 MCP Hub：

- 注册 Server
- 查看 Tool
- 测试 Tool
- Scope 管理
- Secret 管理
- 健康检查

通过 Mastra Server 暴露 Agent / Workflow API，但外部 API 使用平台统一 DTO，不直接暴露 Mastra 类型。

#### 验收标准

- 支持 stdio 和 HTTP
- 工具权限最小化
- 远程调用有 Timeout
- MCP Server 不直接获得平台主数据库权限
- 所有调用可审计
- 用户可查看、纠正和删除长期记忆，租户隔离与保留策略通过测试
- MCP Server 描述、annotation 与返回内容经过不可信输入和 Prompt Injection 测试
- Roots、Sampling、Elicitation、进度与取消均有权限和超时边界
- Mastra Storage 可导出到框架无关数据模型
- API、Trace 与 Eval 不绑定 Mastra 私有类型

---

## 阶段 6：异步 Agent 与运行时平台化

### 第 16 周：事件驱动异步 Agent

#### 学习目标

建立支持即时 steering、排队 follow-up、外部事件和长任务恢复的异步 Agent 基础设施。

#### 课程内容

1. steering 与 follow-up 的语义差异
2. 运行中输入、优先队列与 backpressure
3. Webhook、Hook 与外部 Event
4. Cron、Schedule 与 Heartbeat
5. Redis 数据结构、TTL 与 Distributed Lock
6. BullMQ Queue / Worker
7. Retry、Backoff 与 Job Deduplication
8. Progress、Partial Result 与 Artifact
9. Cancellation、Abort 传播与资源回收
10. Dead Letter Queue 与人工恢复
11. Session / Run / Job 状态一致性
12. at-least-once 投递与幂等消费者
13. Tenant Fairness、Priority 与 Rate Limit
14. Queue SLO、积压预测与降级

#### 实施任务

- 文档索引异步任务
- Workflow Worker
- Eval Worker
- 定时 Agent Run、Heartbeat 与 Webhook 触发
- 运行中 steering 和排队 follow-up
- 任务进度、Artifact 与取消事件
- 失败重试与死信队列

#### Agent OS 里程碑

完成 Job Center。

#### 验收标准

- 同一任务不重复执行
- Worker 重启可恢复
- 用户可取消任务
- 失败原因可查看
- 队列积压有告警
- steering 在当前安全边界内生效，follow-up 只在当前 turn 完成后执行
- Webhook 重放、重复 schedule 与 worker crash 不产生重复副作用
- 高优先级任务不会导致普通租户永久饥饿
- Session、AgentRun 与 Job 状态可通过事件日志重建

---

### 第 17 周：Agent Runtime 平台化

#### 学习目标

从“一个 Agent”升级到“Agent 平台”。

#### 课程内容

1. Agent Definition
2. Agent Version
3. Runtime Adapter
4. Runtime Context
5. Model Policy
6. Tool Policy
7. Memory Policy
8. Retrieval Policy
9. Budget Policy
10. Stop Policy
11. Approval Policy
12. Event Protocol
13. Artifact
14. Run Lifecycle
15. Context / Session / Skill / Extension Policy
16. Native / Pi / LangChain / LangGraph / Mastra Runtime Adapter
17. Control Plane 与 Data Plane
18. Tenant Quota、Concurrency、Rate Limit 与 Fairness
19. Adapter Capability Matrix 与版本协商
20. Feature Flag、fallback 与 framework exit drill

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
SkillVersion
ExtensionVersion
PolicyDecision
```

#### Agent OS 里程碑

完成 Agent Registry 和 Agent Run API。

#### 验收标准

- Agent Definition 与 Runtime 解耦
- 可选择 Native、Pi、LangChain、LangGraph、Mastra
- 每个 Run 固定版本
- 历史运行可复现
- 成本和权限策略统一生效
- Adapter 能力不足时显式失败，不能静默改变语义
- 关闭任一框架 Adapter 后，核心 Agent Definition、Dataset、Trace 与 UI 无需迁移
- 完成一次 Mastra 或 LangGraph 的 framework exit drill

---

## 阶段 7：可观测性与 Eval

### 第 18 周：Tracing 与 Observability

#### 学习目标

建立从请求到模型、工具、检索、工作流的全链路观测。

#### 课程内容

1. Trace
2. Span
3. Parent / Child Span
4. OpenTelemetry
5. Correlation ID
6. Model Span
7. Tool Span
8. Retrieval Span
9. Workflow Span
10. Prompt Version
11. Token / Cost
12. Error
13. P95 / P99
14. Dashboard
15. Session / Run / Turn / Step / Tool Correlation
16. Agent Event → OTel Span 映射
17. Native / Pi / LangGraph / Mastra Trace Adapter
18. Trace Sampling、Cardinality 与成本
19. Event / Trace 一致性校验

#### 实施任务

统一记录：

```text
trace_id
tenant_id
user_id
session_id
session_branch
agent_id
agent_version
runtime
run_id
turn_id
step_id
model
prompt_version
tool_calls
retrieved_documents
tokens
latency
cost
errors
final_status
human_feedback
```

接入：

- LangSmith
- Mastra Observability
- OpenTelemetry

实现 Native、Pi、LangGraph、Mastra Trace Adapter。同一 `AgentEvent` 必须产生语义一致的 Span，并能从 Trace 跳回 Session Tree、Checkpoint、Artifact 与审批记录。

#### Agent OS 里程碑

完成 Trace Explorer。

#### 验收标准

- 一次 Agent Run 可查看完整执行树
- 可按租户、模型、Agent 查询
- 可定位慢节点
- 可查看单次成本
- Secret 和 PII 被脱敏
- 四种 Runtime 的核心事件均能映射到统一 OTel Semantic Convention
- Event Log 与 Trace 的 run / step 数量、状态和因果关系可自动对账
- 采样开启后仍保留错误、审批和高风险 Tool 的完整 Trace

---

### 第 19 周：Eval Center 与实验方法

#### 学习目标

让 Agent 的质量变化可量化。

#### 课程内容

1. Dataset
2. Test Case
3. Deterministic Evaluator
4. LLM Judge
5. Pairwise Comparison
6. Tool Trajectory Eval
7. RAG Eval
8. Safety Eval
9. Cost Eval
10. Latency Eval
11. Online Eval
12. Human Feedback
13. Regression Gate
14. Experiment Tracking
15. Paired Comparison 与 Bootstrap Confidence Interval
16. Ablation、Feature Flag 与 Native Baseline
17. Statistical Significance 与 Multiple Comparison 风险
18. Prompt Sensitivity / Perturbation
19. Simulation、User Model 与 Environment Stub
20. Evaluator Agreement、Bias 与 Drift

#### 评测层次

### 确定性评测

- JSON Schema
- 字段完整性
- Tool 参数
- 权限
- SQL 安全
- 引用格式

### 语义评测

- Relevance
- Completeness
- Groundedness
- Style
- Compliance

### Agent 轨迹评测

- Tool 选择
- Tool 顺序
- 重复调用
- 步骤数
- 是否完成任务

### 业务评测

- 人工修改率
- 审批通过率
- Listing 发布成功率
- 平均任务成本
- 平均完成时间

#### 实施任务

分别用：

- LangSmith Dataset / Evaluation
- Mastra Dataset / Scorer / Experiment
- 自建 Eval SDK

运行同一套数据集。

对 Native、Pi、LangChain、LangGraph、Mastra 使用配对样本；至少完成一次框架消融、一次 Tool / Memory 消融、一次 Prompt 扰动实验。报告 effect size、置信区间、失败分类和运行成本，不只报告平均分。

#### Agent OS 里程碑

完成 Eval Center。

#### 验收标准

- CI 运行关键 Dataset
- 质量下降阻断发布
- Prompt / Model / Framework 可对比
- Eval 结果可追溯到 Agent Version
- LLM Judge 自身有校准集
- 所有框架对照使用同一输入、工具桩、随机种子策略与版本锁
- 结论包含 effect size 与置信区间；样本不足时明确标注不确定性
- 任一框架、Memory、RAG 或 Multi-Agent 能力可通过 feature flag 做消融
- Prompt 轻微改写和外部环境扰动不会造成未解释的质量断崖

---

## 阶段 8：安全、治理与多租户

### 第 20 周：Agent Security

#### 学习目标

建立 Agent 平台的安全边界。

#### 课程内容

1. Prompt Injection
2. Indirect Prompt Injection
3. Tool Injection
4. Data Exfiltration
5. SSRF
6. Path Traversal
7. Command Injection
8. SQL Injection
9. Secret Isolation
10. PII
11. Tenant Isolation
12. RBAC / ABAC
13. Approval
14. Audit
15. Tool Description / Output Poisoning
16. MCP Server、annotation、Resource 与 Prompt 信任边界
17. Sandbox Escape 与 Process / Network Isolation
18. Skill / Extension 供应链、签名与版本固定
19. Dependency / Model / Prompt Provenance 与 SBOM
20. Confused Deputy、Capability Token 与最小授权
21. Credential Broker、短期凭据与 egress policy
22. 审批疲劳、双人复核与 break-glass

#### 实施任务

建立 Policy Engine：

```ts
interface PolicyDecision {
  outcome: 'allow' | 'deny' | 'require_approval'
  reason: string
  policyVersion: string
  redactions: Redaction[]
}
```

对 Native、Pi Extension、Mastra Tool、LangChain Tool 与 MCP Server 运行同一攻击测试集；建立 Skill / Extension manifest、来源、hash、权限和签名校验。

#### Agent OS 里程碑

完成 Policy Center。

#### 验收标准

- 外部文档内容不能覆盖系统指令
- Tool 有最小权限 Scope
- 写操作必须有审计
- 高风险操作必须审批
- 租户 A 无法访问租户 B 数据
- 完成攻击测试集
- MCP description / annotation 与 Tool output 不能修改系统策略或扩大权限
- 未签名或 hash 不匹配的 Skill / Extension 无法加载
- Sandbox Escape、符号链接、进程树、DNS rebinding 与 egress 绕过测试被阻断
- Secret 只以任务级短期凭据注入，不进入 Prompt、Session、Trace 或 Artifact
- 审批决定记录 Policy、Tool、输入摘要、审批人和不可抵赖时间戳

---

## 阶段 9：Multi-Agent 与分布式 Agent

### 第 21 周：Multi-Agent 设计

#### 学习目标

理解什么时候不应该使用 Multi-Agent。

#### 课程内容

1. Single Agent Limits
2. Router
3. Handoff
4. Supervisor / Worker
5. Planner / Executor
6. Researcher / Analyst / Reviewer
7. Shared State
8. Isolated Context
9. Subagent Tool
10. Parallel Delegation
11. Result Aggregation
12. Conflict Resolution
13. Multi-Agent Eval
14. Cost Control
15. Context、Tool、Memory 与 Credential Isolation
16. Budget Propagation 与 Child Run Lineage
17. Partial Failure、Circuit Breaker 与 Bulkhead
18. Fan-out / Fan-in、Quorum 与 Straggler Control
19. Recursive Delegation / Agent Loop Prevention

#### 实施任务

实现日本电商运营多 Agent：

- Supervisor
- Market Researcher
- Pricing Analyst
- Japanese Copywriter
- Compliance Reviewer

#### 双框架实验

- LangGraph Subgraph 实现
- Mastra Agent / Workflow 组合实现

#### 验收标准

- 子 Agent Context 隔离
- Supervisor 不重复派发
- 子任务可并行
- 失败子任务可重试
- Multi-Agent 相比单 Agent 有量化收益，否则回退单 Agent
- 子 Agent 只获得任务所需 Context、Tool、Memory 与短期凭据
- 父子 Run、预算、Trace、Artifact 和失败责任可关联
- 单个子 Agent 超时、失控或失败不会耗尽全局预算
- 在相同成功率下报告单 Agent 与 Multi-Agent 的成本、延迟和复杂度差异

---

### 第 22 周：A2A、远程 Agent 与平台互操作

#### 学习目标

理解 Tool 协议与 Agent 协议的差异。

#### 课程内容

1. MCP 与 A2A 的区别
2. Remote Agent
3. Agent Card
4. Capability Discovery
5. Delegation
6. Authentication
7. Authorization
8. Streaming
9. Artifact Exchange
10. Failure Semantics
11. Timeout
12. Idempotency
13. Versioning
14. Cross-framework Interop
15. Task Lifecycle、Status 与 Cancellation
16. Push Notification / Reconnect
17. Artifact Provenance 与内容安全
18. Agent Card 信任、缓存与版本协商
19. Remote Policy、Quota 与审计边界

#### 实施任务

- Agent OS 发布一个远程研究 Agent
- 另一个 Agent 通过协议调用它
- Mastra Agent 调用外部 Agent
- LangGraph Agent 调用同一远程 Agent
- 将 A2A Task / Artifact / Status 转换为统一 Agent Event
- 模拟远端超时、重复回调、版本不兼容、伪造 Agent Card 和部分 Artifact

#### 验收标准

- 远程 Agent 内部工具不暴露
- 调用方只看到能力契约
- 超时和失败可恢复
- 结果包含来源和运行 ID
- 能力发现结果经过信任校验，不能因远端描述自动扩大 Tool / Network 权限
- 重试、回调和断线重连不会创建重复远程任务
- 调用方可取消、查询和恢复远程 Task，并关联本地 Trace / Budget
- 跨 Mastra / LangGraph 调用通过相同协议契约测试

---

## 阶段 10：产品体验与生产部署

### 第 23 周：AG-UI、流式协议与产品体验

#### 学习目标

把统一 Runtime Event 通过 AG-UI Adapter 转换成可恢复、可 steering、可人工协作的产品体验。

#### 课程内容

1. AG-UI Event 与 Agent / Client State
2. Snapshot、Delta 与 Patch
3. Text / Thinking / Tool / State 事件
4. Activity、Artifact、Citation 与 Custom Event
5. SSE、WebSocket 与 transport 取舍
6. Runtime Event → AG-UI Adapter
7. Native / Pi / LangGraph / Mastra Event 归一化
8. steering、follow-up 与 interrupt
9. Approval、Human-in-the-loop 与 editable state
10. reconnect、resume、event cursor 与去重
11. optimistic UI、backpressure 与 slow consumer
12. Conversation / Run / Session Tree UI
13. Error Recovery、Partial Result 与 Offline State
14. Accessibility、Sensitive Data 与前端权限边界

#### 实施任务

实现统一事件协议：

```ts
type AgentEvent =
  | { type: 'run.started'; runId: string }
  | { type: 'text.delta'; text: string }
  | { type: 'tool.started'; tool: string; input: unknown }
  | { type: 'tool.completed'; tool: string; output: unknown }
  | { type: 'workflow.step'; step: string; status: string }
  | { type: 'approval.required'; approvalId: string }
  | { type: 'artifact.created'; artifact: Artifact }
  | { type: 'citation'; citation: Citation }
  | { type: 'run.completed'; result: unknown }
  | { type: 'run.failed'; error: PublicError }
```

实现 `ag-ui-adapter`，将统一 `AgentEvent` 映射为 AG-UI snapshot / delta 事件；前端通过 cursor 恢复流，能在运行中发送 steering、排队 follow-up、完成审批，并浏览 Session branch / replay。自定义事件必须命名空间化和版本化。

#### Agent OS 里程碑

完成用户可用的 Web Console。

#### 验收标准

- 页面刷新后可恢复 Run
- 工具调用可折叠查看
- 审批可在 UI 完成
- 文档引用可打开
- 长任务可离开后返回查看
- snapshot + delta 可在断线、重复包和乱序包后重建一致状态
- steering、follow-up、cancel 与 approval 的语义在所有已注册 Runtime 中一致
- 页面不直接依赖 Pi、LangGraph 或 Mastra 私有事件
- 慢客户端不会阻塞 Runtime，敏感 Tool 输入默认不发送到浏览器
- 通过键盘可完成运行、检查、审批和恢复流程

---

### 第 24 周：部署、压测、故障演练与毕业答辩

#### 学习目标

证明系统可以上线，而不只是本地演示。

#### 课程内容

1. Docker Image
2. Multi-stage Build
3. Environment
4. Migration
5. Horizontal Scaling
6. Load Balancing
7. Stateless API
8. Worker Scaling
9. Rate Limit
10. Cache
11. Load Test
12. Chaos Test
13. Backup / Restore
14. Release / Rollback
15. SLI / SLO / Error Budget
16. Capacity Model 与 Provider Quota
17. RPO / RTO、灾备与区域故障
18. Runtime Adapter 灰度与回退
19. Session / Event / Checkpoint 数据迁移
20. Incident Response 与 Runbook

#### 实施任务

- Docker Compose 生产模拟部署
- GitHub Actions 自动发布
- 数据库迁移
- 多实例 Runtime
- Redis 共享状态
- Worker 水平扩展
- 100 并发压测
- 模型 API 故障注入
- Redis / PostgreSQL / Worker 重启演练
- Prompt 版本回滚
- Agent 版本灰度发布
- Runtime Adapter 灰度、熔断与回退演练
- Session / Event / Checkpoint 备份、恢复和 Schema Migration
- Provider 限流、区域不可用和成本异常演练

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
11. 核心 SLI、SLO、Error Budget、容量模型、RPO 与 RTO 有证据。
12. 任一框架 Adapter 关闭时，Native 基线、Trace、Eval 与 UI 仍能运行。
13. 完成 Pi Harness、LangGraph、LangChain、Mastra 的最终选型与退出策略报告。

---

## 阶段 11：进阶扩展模块（选修，建议主线之后或与主线并行）

> 这些模块把“模型层能力”真正接入 Agent OS，是从“会用别人模型的 Agent 工程师”走向“能定制模型、控成本、做多模态与结构化数据的 Staff”的关键。每个模块产物同样遵循“代码 / 测试 / 文档 / 演示”四类。

### E1：模型定制与微调服务（Fine-tuning Service）

#### 学习目标

让 Agent OS 支持挂载自训 / 微调模型，并把“何时微调”变成可复用的平台能力。

#### 课程内容

1. 微调 vs RAG vs Prompt 决策矩阵
2. 训练数据来源与治理（线上 Trace 转数据集、数据均衡、大模型数据增强）
3. LoRA / QLoRA 训练流水线
4. 训练任务的队列化与 GPU 资源管理
5. 模型注册、版本与血缘（数据集 → 训练 → 权重 → 评估）
6. 微调模型的离线评估与与基线大模型对比
7. vLLM / 量化部署与 Model Gateway 接入
8. 微调模型的灰度、回滚与成本核算

#### 实施任务

- 用 F4 产出的 LoRA 小模型（分类 / 抽取）在 Agent OS 中注册为一个 Provider
- 通过 Model Gateway 让某个工具 / 节点使用该微调模型
- 记录“该任务从大模型切到微调小模型”的准确率、延迟、成本三方对比

#### 验收标准

- 微调模型可被 Agent Definition 按版本选用
- 每个微调模型可追溯训练数据集与评估结果
- 有明确的“何时该微调 / 何时不该微调”判据文档
- 微调模型上线走同一套 Eval Gate

---

### E2：推理模型、模型路由与成本 / 延迟优化

#### 学习目标

在模型层建立成本与延迟的主动治理能力。

#### 课程内容

1. 推理（reasoning）模型的适用与不适用场景
2. 模型路由：按任务难度 / 类型分流到不同规模模型
3. 级联（cascade）：小模型先答，不确定再升级大模型
4. Prompt 缓存与语义缓存
5. 结构化输出 / 约束解码降低重试成本
6. 批处理与并发对吞吐的影响
7. Token 预算、上下文压缩与 compaction
8. 成本 / 延迟 / 质量的三角权衡与 SLO

#### 实施任务

- 实现一个 Model Router：把简单意图 / 抽取分流到小模型，复杂推理走推理模型
- 接入语义缓存，度量命中率与成本下降
- 输出一份“同一业务任务，路由前后成本 / 延迟 / 质量”对比报告

#### 验收标准

- 路由策略可配置、可观测、可回退
- 缓存不污染需要实时性的结果
- 成本下降有数据支撑且质量不低于基线门禁

---

### E3：多模态 Agent 与 VLM

#### 学习目标

让 Agent 具备图文理解与图文生成能力，并可被安全治理。

#### 课程内容

1. VLM 图文理解工具（图片 → 结构化信息）
2. 多模态检索（图像向量化 + HNSW，文搜图 / 图搜图）
3. 文生图 / 图文生成作为受控工具（草稿、水印、合规）
4. 多模态 RAG（图文混排文档解析、OCR 边界）
5. 多模态输入的成本、延迟与安全（图片注入 / 敏感内容）

#### 实施任务

- 为电商场景实现“商品图片 → 规格抽取”工具（VLM）
- 实现“文搜图”检索工具并接入 Agent
- 把“详情页 / 标题生成”类图文生成作为高风险工具，纳入审批与合规检查

#### 验收标准

- 多模态工具遵循与文本工具同一套 Schema / 权限 / 审计规范
- 生成类工具默认只产草稿并可审批
- 多模态检索有可解释分数与延迟记录

---

### E4：结构化数据 Agent（Text-to-SQL / 问数）

#### 学习目标

构建企业最高频的自然语言查询数据库能力，且可控、可审计。

#### 课程内容

1. Text-to-SQL 的“重写 → 思考 → 生成”多阶段推理
2. Schema 语义检索与动态 Schema 剪枝（列过滤降噪）
3. 混合召回：向量检索（Schema / 术语）+ 倒排（精确值）
4. 业务术语与字段名的语义对齐（词库 / HyDE）
5. SQL 安全：只读、行级 / 列级权限、注入防护、执行超时与结果规模限制
6. 结果解释、可视化与引用（回指原表 / 原字段）
7. 高并发异步执行与缓存
8. NL2SQL 专用 Eval（执行正确性、结果一致性、拒答）

#### 实施任务

- 实现一个 `text-to-sql` 工具 / 子 Agent，接入一个多表业务库
- 强制“先拆解意图、再定位表 / 列、再生成 SQL”的三阶段
- 建立 50–100 条 NL2SQL 评测集（含难例与应拒答样本）

#### 验收标准

- 只读与权限边界不可被绕过
- 复杂多表查询有 Schema 剪枝与混合召回支撑
- 每个回答可回溯到具体表 / 字段
- NL2SQL 执行正确率与拒答 F1 有基线并纳入 Eval Gate

---

# 六、Agent OS 版本里程碑

| 版本 | 周期 | 交付内容 |
|---|---|---|
| v0.1 | 第 1–4 周 | Model Gateway、Tool / Sandbox Runtime、Native Harness、统一事件 |
| v0.2 | 第 5–6 周 | Pi Adapter、Coding Agent、Session Tree、Compaction、Skill / Extension Registry |
| v0.3 | 第 7–9 周 | Framework-neutral Knowledge Base、Hybrid RAG、RAG Eval |
| v0.4 | 第 10–11 周 | LangGraph State、Checkpoint、Interrupt、Replay、Approval |
| v0.5 | 第 12–15 周 | LangChain Adapter、Mastra Agent / Workspace / Workflow / Memory / MCP / Server |
| v0.6 | 第 16–17 周 | Event-driven Jobs、steering / follow-up、Agent Registry、五类 Runtime Adapter |
| v0.7 | 第 18–20 周 | OTel Trace Adapter、实验方法、Policy、供应链与 Sandbox Security |
| v0.8 | 第 21–22 周 | Multi-Agent、Remote Agent、A2A 与跨框架互操作 |
| v1.0 | 第 23–24 周 | AG-UI Adapter、Web Console、SLO、灾备、压测与毕业发布 |
| F 轨道 | 前置 / 并行 | 模型认知、LoRA 微调、DPO 对齐、多模态基础（前置轨道 F1–F6） |
| v1.1 | 扩展 E1–E2 | 微调服务、模型路由与成本 / 延迟优化 |
| v1.2 | 扩展 E3–E4 | 多模态 Agent、Text-to-SQL / 问数 Agent |

---

# 七、Senior / Staff 能力矩阵

## 7.1 Senior 级要求

### 实现能力

- 能独立实现 Tool Calling Agent
- 能实现 Agent Harness、统一事件、Context Transform 与可回放 Session
- 能实现受控 Coding Agent、Compaction、Skill / Extension Registry
- 能实现生产级 RAG
- 能实现可恢复 Workflow
- 能实现 MCP Server
- 能完成 Agent 服务部署
- 能建立 Eval 和 Trace
- 能用 LoRA / QLoRA 微调一个可用小模型并部署为推理服务
- 能构建可控、可审计的 Text-to-SQL / 问数 Agent

### 设计能力

- 能按证据选择 Native、Pi、LangChain、LangGraph 或 Mastra，并设计退出路径
- 能设计 Tool Contract
- 能设计 Agent State、Session Event、Context Budget 与 Compaction Policy
- 能设计 Memory Policy
- 能设计 Retry 和 Idempotency
- 能设计 Approval Flow
- 能判断能力应通过 Prompt、RAG、工具、微调还是换模型获得
- 能设计模型路由与成本 / 延迟优化策略

### 质量能力

- 能定位检索、模型、Prompt、工具和流程问题
- 能建立测试集和发布门禁
- 能控制成本与延迟
- 能用配对、消融、置信区间和故障注入支持架构结论

## 7.2 Staff 级要求

### 平台能力

- 设计多团队共享的 Agent Platform
- 设计 Runtime Adapter
- 建立 Tool、Prompt、Agent、Workflow、Session、Event、Skill、Extension 标准
- 建立多租户隔离和权限模型
- 建立统一 Trace 与 Eval 标准
- 建立平台 SLO
- 设计 Control Plane / Data Plane、Sandbox、Policy 和框架退出演练

### 架构能力

- 能判断何时自研，何时使用框架
- 能判断何时用模型能力（微调 / 对齐 / 换模型），何时用工程手段（Prompt / RAG / 规则）
- 能处理长任务、分布式状态和恢复
- 能设计 branch / fork / replay / compaction 及跨 Runtime 的事件语义
- 能设计跨语言 MCP 与跨框架 Agent 互操作
- 能设计 A2A 与 AG-UI Adapter，保持远端 Agent 和前端不绑定 Runtime 私有事件
- 能推动 Agent 安全、成本和质量治理
- 能在模型层建立成本 / 延迟 / 质量的三角权衡与 SLO
- 能为多个业务团队提供可复用基础设施

### 影响力

- 编写 RFC 和 ADR
- 主导架构评审
- 建立代码规范和发布标准
- 指导其他工程师
- 用指标证明架构收益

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
- 声明 capability、版本与 Beta 依赖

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
- Eval
- 故障注入
- 性能测试
- 安全测试
- Contract Test 与事件快照
- 配对基线或消融实验

## 8.4 复盘

记录：

- 本周最严重的失败案例
- 根因
- 是否属于模型、Prompt、RAG、Tool、Workflow 或平台问题
- 修复方式
- 新增的回归用例
- 框架是否带来可量化收益，关闭 Adapter 后基线是否仍成立
- 本周引入的锁定、Beta 风险与退出成本是否变化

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

## 场景三：多 Agent 市场研究

1. Supervisor 拆解任务
2. Researcher 并行搜集信息
3. Analyst 执行计算
4. Reviewer 检查证据与引用
5. Writer 生成报告
6. Eval Center 评分
7. 失败时重新执行低分环节

## 场景四：企业数据问答（Text-to-SQL / 问数）

> 企业最高频、最能体现价值的 Agent 形态之一。对接“进阶扩展模块 E4”。

1. 用户用自然语言提问（如“计算上季度华东区毛利率”）
2. 重写意图并拆解查询维度
3. 语义检索定位相关表与字段，动态 Schema 剪枝降噪
4. 混合召回对齐业务术语与字段名
5. 三阶段生成并校验只读、安全的 SQL
6. 执行（超时 / 结果规模受限）并生成带引用（回指表 / 字段）的解释
7. 输出可视化结果与完整 Trace、成本
8. 运行 NL2SQL Eval，越权 / 幻觉 / 错列即拒答

## 场景五：多模态商品处理（图文理解与生成）

> 对接“进阶扩展模块 E3”，与场景一（商品上架）天然衔接。

1. 上传商品图片，VLM 抽取规格与卖点
2. 多模态检索匹配相似商品 / 竞品
3. 生成日语标题与详情页（图文生成，仅产草稿）
4. 合规与风险词检查
5. 人工审批后落地，输出引用与成本

---

# 十、评测发布门禁建议

## 10.1 基础门禁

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
- 安全攻击集全部通过

---

# 十一、作品集输出

毕业时应形成以下公开或可演示内容：

1. Agent OS GitHub 仓库
2. Agent OS 架构文档
3. Native / Pi 最小 Coding Agent、Session Tree 与 Compaction 保真报告
4. Native / Pi / LangChain / Mastra Tool Agent 四方配对实验
5. LangGraph 与 Mastra Workflow 的恢复语义、故障注入与退出策略报告
6. Model Gateway 与统一 Agent Event Protocol 设计文档
7. Tool / Sandbox / Skill / Extension / MCP 供应链安全设计文档
8. RAG Evaluation 与 Retriever Adapter 报告
9. Eval 方法报告：配对、消融、Prompt 敏感性、置信区间与回归门禁
10. Multi-Agent Cost / Quality 对比
11. AG-UI Adapter、可恢复 Session UI 与 Human-in-the-loop Demo
12. 生产部署、SLO、容量、灾备和压测报告
13. 10 分钟产品演示与 30 分钟技术答辩材料
14. 一篇《Harness-first：从 Pi 内核到 Mastra Agent OS》的技术文章
15. 一篇《生产级 Agent 的质量、安全与成本治理》的技术文章
16. 一个 LoRA 微调小模型 + 微调 vs RAG vs Prompt 决策报告（前置 F4 / 扩展 E1）
17. 一份《模型路由与成本 / 延迟优化》实测报告（扩展 E2）
18. 一个 Text-to-SQL / 问数 Agent 及其 NL2SQL Eval 报告（扩展 E4）

---

# 十二、推荐学习顺序总结

```text
[前置 / 并行] 模型基础：DL & Transformer → 语言模型与推理行为 → PEFT/LoRA 微调 → 对齐(DPO) → 多模态
→ 工程基线
→ 原生模型协议与 Model Gateway
→ Tool / Sandbox / Permission Runtime
→ Native Agent Harness 与统一事件
→ Pi Agent Core 与最小 Coding Agent
→ Context / Session Tree / Compaction / Skills / Extensions
→ RAG
→ LangGraph State / Checkpoint / Interrupt / Replay
→ LangChain 生态 Adapter
→ Mastra Agent / Tool / Workspace
→ Mastra Workflow / Durable / Async
→ Mastra Memory / RAG / MCP / Server
→ Event-driven Async Agent
→ Agent Runtime Platform
→ OTel Observability
→ Eval 与实验方法
→ Security 与供应链治理
→ Multi-Agent
→ A2A
→ AG-UI 与可恢复产品体验
→ Production
[进阶扩展] 微调服务 → 模型路由与成本优化 → 多模态 Agent → Text-to-SQL / 问数
```

> 模型基础是前置 / 并行轨道：不必全部学完再进主线，但建议至少完成 F2（Transformer）与 F3（语言模型与推理行为）后再进入主线第 2 周，主线体验会显著不同。微调 / 对齐 / 多模态（F4–F6）可与主线并行，并在“进阶扩展模块”中落地为平台能力。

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

## Pi / Agent Harness

- Pi 文档：https://pi.dev/docs/latest
- Session：https://pi.dev/docs/latest/sessions
- Compaction：https://pi.dev/docs/latest/compaction
- Skills：https://pi.dev/docs/latest/skills
- Extensions：https://pi.dev/docs/latest/extensions
- RPC：https://pi.dev/docs/latest/rpc
- JSON Event Mode：https://pi.dev/docs/latest/json
- Pi Agent Core：https://github.com/earendil-works/pi/tree/main/packages/agent
- Pi Coding Agent：https://github.com/earendil-works/pi/tree/main/packages/coding-agent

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

## LangChain / LangGraph

- LangChain 文档：https://docs.langchain.com
- LangGraph JS：https://docs.langchain.com/oss/javascript/langgraph/overview
- Workflow 与 Agent：https://docs.langchain.com/oss/python/langgraph/workflows-agents
- Persistence：https://docs.langchain.com/oss/python/langgraph/persistence
- Interrupts：https://docs.langchain.com/oss/python/langgraph/interrupts
- Agentic RAG：https://docs.langchain.com/oss/python/langgraph/agentic-rag

## OpenAI

- API 文档：https://developers.openai.com/api/docs
- Responses API：https://developers.openai.com/api/docs/guides/migrate-to-responses
- Agents SDK：https://developers.openai.com/api/docs/guides/agents

## MCP

- MCP 文档：https://modelcontextprotocol.io/docs/getting-started/intro
- MCP Latest Specification：https://modelcontextprotocol.io/specification/latest
- 本次修订核对版本（2025-11-25）：https://modelcontextprotocol.io/specification/2025-11-25

## AG-UI

- AG-UI 文档：https://docs.ag-ui.com/

## 课程与源码参考

- Maths / CS / AI Compendium：https://github.com/HenryNdubuaku/maths-cs-ai-compendium
- AI Agent Book：https://github.com/bojieli/ai-agent-book/tree/main/book
- AI Engineering from Scratch：https://github.com/rohitg00/ai-engineering-from-scratch
- AI Agent Course Code：https://github.com/QuarkGluonPlasma/ai-agent-course-code
- Pi：https://github.com/earendil-works/pi

## 模型层（前置轨道与进阶扩展）

- Hugging Face Transformers：https://huggingface.co/docs/transformers
- PEFT（LoRA / QLoRA）：https://huggingface.co/docs/peft
- TRL（SFT / DPO / PPO 对齐）：https://huggingface.co/docs/trl
- vLLM 高性能推理部署：https://docs.vllm.ai
- The Illustrated Transformer（图解注意力）：https://jalammar.github.io/illustrated-transformer/
- LLaMA / Qwen 模型卡与技术报告：https://huggingface.co/meta-llama · https://huggingface.co/Qwen
- CLIP：https://openai.com/research/clip
- Diffusers（文生图 / ControlNet / LoRA）：https://huggingface.co/docs/diffusers

---

# 十四、课程最终标准

完成课程后，学习者不应只会说：

> 我使用过 Pi、LangChain、LangGraph 和 Mastra。

而应能够展示：

- 为什么这里使用 Workflow 而不是 Agent
- 为什么 Harness、Session、Context、Tool 与 Event 必须先于框架选择
- 为什么这里借鉴 Pi，而不是直接复制一个完整 Coding Agent
- 为什么这里使用 LangGraph 而不是 Mastra
- 为什么这里使用 Mastra 而不是自建
- 为什么 LangChain 只出现在 Adapter 层，以及如何退出
- 如何保证工具调用不会产生重复副作用
- 如何在服务重启后恢复任务
- 如何证明一次版本升级没有降低 Agent 质量
- 如何控制单任务成本和最大执行步骤
- 如何处理 Prompt Injection 和间接注入
- 如何实现多租户知识库与记忆隔离
- 如何定位模型、Prompt、检索、工具或状态机中的问题
- 如何对 Session branch / fork / replay / compaction 做保真与恢复验证
- 如何隔离和审计 Skill、Extension、MCP 与 Coding Tool 的供应链和权限
- 如何用配对、消融、置信区间和 Prompt 敏感性实验证明框架收益
- 如何用 AG-UI snapshot / delta 恢复状态并保持 UI 与 Runtime 解耦
- 如何判断一个能力该用 Prompt、RAG、工具、微调还是换模型来实现
- 何时该微调一个小模型、何时该上推理模型，以及如何用数据证明这个选择
- 如何在模型层控制成本与延迟（路由、量化、缓存）
- 如何让多个业务团队在统一 Agent Platform 上开发和发布 Agent

这才是 AI Agent 工程师从中级走向 Senior / Staff 的核心能力。
