# AI Agent 工程师（Senior / Staff）完整课程规划

> **主线框架：原生模型 API → LangChain / LangGraph → Mastra**  
> **毕业项目：Agent OS（Agent Platform）**  
> **建议周期：24 周**  
> **学习强度：每周 15–20 小时，总投入约 420 小时**  
> **适用人群：具备全栈、Node.js / TypeScript、后端或 AI 应用开发经验的工程师**

---

## 课程定位

这不是一门“会调用大模型 API”或“会使用 LangChain”的入门课。

课程目标是培养能够独立设计、实现、评测、部署并持续演进生产级 AI Agent 系统的工程师，使学习者最终具备以下能力：

1. 不依赖框架实现模型调用、结构化输出、工具调用和 Agent Loop。
2. 能够判断一个业务问题应使用普通程序、Workflow、单 Agent 还是 Multi-Agent。
3. 能够使用 LangChain / LangGraph 构建可恢复、可观测、可人工介入的复杂执行流程。
4. 能够使用 Mastra 构建 TypeScript 原生的 Agent、Workflow、Memory、RAG、MCP、Eval 与生产服务。
5. 能够设计 Agent Runtime、Tool Runtime、Memory Service、Workflow Engine、RAG Service、MCP Hub 和 Eval Center。
6. 能够控制 Agent 的成本、权限、步骤、延迟和副作用。
7. 能够建立离线数据集、自动评测、线上监控和质量回归机制。
8. 能够把 Agent 能力嵌入真实业务，而不是只做聊天页面。
9. 能够做架构权衡、技术选型、标准制定和跨团队平台建设，达到 Senior / Staff 级别要求。

---

# 一、为什么同时学习 LangChain / LangGraph 与 Mastra

## 1.1 三层学习结构

课程不把框架当作知识本身，而是把它们放在三层架构中学习。

| 层级 | 技术 | 学习目的 |
|---|---|---|
| 原理层 | 原生模型 API、JSON Schema、Tool Calling、Streaming | 理解模型和 Agent 的真实运行机制 |
| 编排层 | LangChain、LangGraph | 学习成熟的 Agent 抽象、状态图、持久化执行和复杂编排 |
| 产品工程层 | Mastra | 用 TypeScript 一体化实现 Agent、Workflow、Memory、RAG、Eval、Observability 与服务化 |

## 1.2 LangChain / LangGraph 的定位

LangChain 适合学习和使用模型、Prompt、Tool、Retriever、Runnable 等通用组件。

LangGraph 更适合：

- 显式状态管理
- 确定性 Workflow
- 动态 Agent Loop
- Checkpoint
- Human-in-the-loop
- 长任务恢复
- Subgraph 与 Multi-Agent
- 复杂条件路由
- 深度定制的 Agent Runtime

## 1.3 Mastra 的定位

Mastra 是面向 TypeScript / JavaScript 产品团队的 AI Agent 框架，提供：

- Agent
- Tool
- Workflow
- Memory
- RAG
- MCP Client / Server
- Eval / Scorer / Dataset
- Observability
- Storage
- Server
- Studio
- 部署能力

课程中不会用 Mastra 替代 LangGraph，而是要求学习者掌握二者的边界。

## 1.4 选型原则

| 场景 | 推荐方案 |
|---|---|
| 单次模型调用 + 少量工具 | 原生模型 API |
| 简单 Tool Calling Agent | 原生 API、LangChain Agent 或 Mastra Agent |
| TypeScript 产品快速落地 | Mastra |
| 复杂状态图、深度定制执行路径 | LangGraph |
| 长流程、暂停恢复、人工审批 | LangGraph 或 Mastra Workflow |
| 多语言工具生态 | MCP |
| 强类型 TypeScript Agent SaaS | Mastra + NestJS / Next.js |
| Python 数据和模型生态 | LangChain / LangGraph Python |
| Agent 平台底层 Runtime | 自定义 Runtime + LangGraph / Mastra Adapter |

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
├── Workflow Engine
├── Tool Runtime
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
- AI SDK UI 或自定义 Agent Event Protocol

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
- LangChain.js
- LangGraph.js
- Mastra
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
│   ├── workflow-core/
│   ├── tool-sdk/
│   ├── mcp-sdk/
│   ├── memory-sdk/
│   ├── rag-sdk/
│   ├── eval-sdk/
│   ├── observability-sdk/
│   ├── event-protocol/
│   ├── shared-types/
│   └── ui-components/
├── frameworks/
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

# 五、24 周完整课程目录与实施计划

---

## 阶段 0：工程基线与架构准备

### 第 1 周：AI Agent 工程基线

#### 学习目标

建立 Agent OS 的工程骨架和统一开发规范。

#### 课程内容

1. AI 应用九层架构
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

#### 实施任务

- 创建 Agent OS Monorepo
- 建立 ESLint、Prettier、Vitest、Husky
- 建立共享日志和错误包
- 启动 PostgreSQL、Redis、MinIO
- 建立 CI Pipeline
- 编写第一份 ADR：为什么同时保留 LangGraph 与 Mastra

#### 验收标准

- `pnpm test` 可运行
- `docker compose up` 可启动基础设施
- 所有服务具有 `/health` 接口
- 完成系统上下文图和容器图
- 主分支启用自动测试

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

#### 实施任务

实现：

```ts
interface ModelGateway {
  generate(request: GenerateRequest): Promise<GenerateResult>
  stream(request: GenerateRequest): AsyncIterable<ModelEvent>
  generateObject<T>(request: StructuredRequest<T>): Promise<T>
  generateWithTools(request: ToolRequest): Promise<ToolResult>
}
```

支持至少两个 Provider。

#### Agent OS 里程碑

完成 `packages/model-gateway`。

#### 验收标准

- 可配置切换两个模型 Provider
- 输出通过 Zod 校验
- 支持取消流式请求
- 记录 Token、延迟、成本、错误
- 模型失败可重试或降级
- 测试覆盖率不低于 80%

---

### 第 3 周：结构化输出与 Tool Runtime

#### 学习目标

建立强类型 Tool Contract 和安全执行机制。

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

#### 实施任务

实现：

```ts
interface ToolDefinition<I, O> {
  id: string
  description: string
  inputSchema: ZodSchema<I>
  outputSchema: ZodSchema<O>
  riskLevel: 'read' | 'write' | 'high-risk'
  execute(input: I, context: ToolContext): Promise<O>
}
```

建立五个工具：

- 查询商品
- 查询库存
- 计算利润
- 生成 Listing 草稿
- 修改价格草稿

#### Agent OS 里程碑

完成 Tool Registry 和 Tool Executor。

#### 验收标准

- 非法参数无法执行
- 写操作要求幂等键
- 高风险工具进入审批状态
- 每次执行可追踪
- Tool 日志不泄漏 Secret

---

### 第 4 周：无框架 Agent Loop

#### 学习目标

亲手实现 Agent 的最小运行时。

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

#### Agent OS 里程碑

完成 `agent-core` 的无框架版本。

#### 验收标准

- 最大步骤数生效
- 重复 Tool Call 可检测
- 可中途取消
- 可输出统一事件流
- 可注入自定义 Stop Policy
- 20 条 Agent 测试全部通过

---

## 阶段 2：LangChain 基础与框架对照

### 第 5 周：LangChain Core

#### 学习目标

理解 LangChain 组件抽象，并与自建 Runtime 对照。

#### 课程内容

1. Chat Model
2. Message
3. Prompt Template
4. Structured Output
5. Tool
6. Runnable
7. RunnableSequence
8. RunnableParallel
9. RunnableBranch
10. LCEL
11. Invoke、Batch、Stream
12. Callback 与 Trace
13. Middleware
14. 自定义 Runnable

#### 实施任务

将第 4 周 Agent Loop 的部分能力用 LangChain 重写。

#### 对照报告

必须回答：

- LangChain 隐藏了哪些细节？
- 哪些能力应保留在自建平台层？
- 哪些能力适合交给框架？
- 如何避免业务代码绑定 LangChain 类型？

#### Agent OS 里程碑

完成 `langchain-adapter`。

#### 验收标准

同一 Agent Definition 可通过自建 Runtime 与 LangChain Adapter 运行。

---

### 第 6 周：Prompt Registry 与上下文工程

#### 学习目标

把 Prompt 从代码字符串升级为可版本化资产。

#### 课程内容

1. System / Developer / User 边界
2. Prompt 模块化
3. Prompt Template
4. Few-shot
5. Dynamic Examples
6. Context Assembly
7. Prompt Version
8. Prompt Variables
9. Prompt Dependency
10. Prompt Test
11. Prompt Injection
12. Untrusted Context Delimiter
13. Prompt Rollback
14. A/B Test

#### 实施任务

实现 Prompt Registry：

- Prompt ID
- Version
- Environment
- Variables Schema
- Model Compatibility
- Change Log
- Status
- Evaluation Result

#### Agent OS 里程碑

Web Console 可查看和发布 Prompt 版本。

#### 验收标准

- Prompt 发布前必须通过测试
- 运行记录包含 Prompt Version
- 可回滚上一版本
- 建立 50 条商品抽取测试集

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

完成知识库上传和索引任务。

#### 验收标准

- 同一文件重复上传不会重复索引
- 文件更新可增量重建
- 删除文件同步删除 Chunk
- 每个 Chunk 可追溯原文
- 租户之间数据隔离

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

#### 实施任务

实现三路召回：

- Dense Retrieval
- BM25 Retrieval
- Metadata Retrieval

合并后使用 RRF 和 Reranker。

#### Agent OS 里程碑

完成 Retriever Registry。

#### 验收标准

- 可选择检索策略
- 返回可解释分数
- Recall@K 有基线
- Rerank 前后有对比
- 检索延迟 P95 有记录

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

### 第 11 周：持久化、Checkpoint 与 Human-in-the-loop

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

---

## 阶段 5：Mastra 核心

### 第 12 周：Mastra Agent 与 Tool

#### 学习目标

使用 Mastra 重建单 Agent 和工具系统。

#### 课程内容

1. Mastra 项目结构
2. Mastra Instance
3. Agent
4. Instructions
5. Model
6. Tool
7. Structured Output
8. Streaming
9. Memory
10. Request Context
11. Agent Registration
12. Studio
13. Server
14. Client SDK

#### 实施任务

将商品运营 Agent 使用 Mastra 实现。

#### 框架对照

| 能力 | 自建 Runtime | LangChain | Mastra |
|---|---|---|---|
| Model Adapter | 自定义 | ChatModel | Model Provider |
| Tool | ToolDefinition | tool() | createTool() |
| Agent | Agent Loop | createAgent | Agent |
| Streaming | Event Protocol | Stream Events | Agent Stream |
| Structured Output | Zod | withStructuredOutput | structuredOutput |
| Trace | 自建 | Callback / LangSmith | Mastra Observability |

#### Agent OS 里程碑

完成 `mastra-adapter`。

#### 验收标准

同一业务 Agent 可在 LangChain 和 Mastra 两种 Runtime 中运行。

---

### 第 13 周：Mastra Workflow

#### 学习目标

使用 Mastra Workflow 实现强类型、可暂停恢复的流程。

#### 课程内容

1. Workflow
2. Step
3. Workflow State
4. Input / Output Schema
5. Control Flow
6. Parallel
7. Branch
8. Loop
9. Agent Step
10. Tool Step
11. Snapshot
12. Suspend / Resume
13. Human-in-the-loop
14. Time Travel

#### 实施任务

使用 Mastra 重写商品上架 Workflow。

#### 对照任务

比较：

- LangGraph State 与 Mastra Workflow State
- LangGraph Checkpoint 与 Mastra Snapshot
- Interrupt 与 Suspend
- Subgraph 与 Workflow Composition
- Streaming Event 差异
- 类型推导体验
- 生产恢复机制

#### Agent OS 里程碑

Workflow Designer 可选择 Runtime：LangGraph 或 Mastra。

#### 验收标准

- 两个实现通过同一套业务验收测试
- 记录功能、性能、可维护性差异
- 输出 Framework Decision Matrix

---

### 第 14 周：Mastra Memory 与 Storage

#### 学习目标

实现 Agent 的短期记忆、长期记忆和语义召回。

#### 课程内容

1. Message History
2. Thread
3. Working Memory
4. Semantic Recall
5. Memory Processor
6. Context Window
7. Summary
8. User Profile
9. Storage Provider
10. PostgreSQL Storage
11. Tenant Isolation
12. Memory Retention
13. PII Policy
14. Memory Eval

#### 实施任务

设计三层记忆：

```text
L1：当前请求上下文
L2：Redis 短期会话
L3：PostgreSQL + pgvector 长期记忆
```

#### Agent OS 里程碑

完成 Memory Service。

#### 验收标准

- 用户可查看和删除记忆
- 记忆有来源和更新时间
- 不把模型推测自动写入长期记忆
- 多租户隔离
- 语义召回准确率可评测

---

### 第 15 周：Mastra RAG、MCP 与外部能力

#### 学习目标

把 Mastra 接入知识库和 MCP 生态。

#### 课程内容

1. Mastra RAG
2. Vector Store
3. Document
4. Embedding
5. Retriever
6. MCP Client
7. MCP Server
8. Tool Discovery
9. stdio
10. Streamable HTTP
11. OAuth
12. Resource
13. Prompt
14. MCP Security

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

#### Agent OS 里程碑

完成 MCP Hub：

- 注册 Server
- 查看 Tool
- 测试 Tool
- Scope 管理
- Secret 管理
- 健康检查

#### 验收标准

- 支持 stdio 和 HTTP
- 工具权限最小化
- 远程调用有 Timeout
- MCP Server 不直接获得平台主数据库权限
- 所有调用可审计

---

## 阶段 6：Memory、任务与运行时平台化

### 第 16 周：Redis、队列与长任务

#### 学习目标

建立生产级异步执行基础设施。

#### 课程内容

1. Redis 数据结构
2. TTL
3. Session
4. Distributed Lock
5. BullMQ
6. Queue
7. Worker
8. Retry
9. Backoff
10. Job Deduplication
11. Progress
12. Cancellation
13. Dead Letter Queue
14. Scheduler

#### 实施任务

- 文档索引异步任务
- Workflow Worker
- Eval Worker
- 定时 Agent Run
- 任务进度事件
- 失败重试与死信队列

#### Agent OS 里程碑

完成 Job Center。

#### 验收标准

- 同一任务不重复执行
- Worker 重启可恢复
- 用户可取消任务
- 失败原因可查看
- 队列积压有告警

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

#### 核心数据模型

```text
Agent
AgentVersion
AgentRun
AgentStep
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
```

#### Agent OS 里程碑

完成 Agent Registry 和 Agent Run API。

#### 验收标准

- Agent Definition 与 Runtime 解耦
- 可选择 Native、LangChain、LangGraph、Mastra
- 每个 Run 固定版本
- 历史运行可复现
- 成本和权限策略统一生效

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

#### 实施任务

统一记录：

```text
trace_id
tenant_id
user_id
session_id
agent_id
agent_version
runtime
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

#### Agent OS 里程碑

完成 Trace Explorer。

#### 验收标准

- 一次 Agent Run 可查看完整执行树
- 可按租户、模型、Agent 查询
- 可定位慢节点
- 可查看单次成本
- Secret 和 PII 被脱敏

---

### 第 19 周：Eval Center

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

#### Agent OS 里程碑

完成 Eval Center。

#### 验收标准

- CI 运行关键 Dataset
- 质量下降阻断发布
- Prompt / Model / Framework 可对比
- Eval 结果可追溯到 Agent Version
- LLM Judge 自身有校准集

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

#### 实施任务

建立 Policy Engine：

```ts
interface PolicyDecision {
  allowed: boolean
  reason: string
  approvalRequired: boolean
  redactions: Redaction[]
}
```

#### Agent OS 里程碑

完成 Policy Center。

#### 验收标准

- 外部文档内容不能覆盖系统指令
- Tool 有最小权限 Scope
- 写操作必须有审计
- 高风险操作必须审批
- 租户 A 无法访问租户 B 数据
- 完成攻击测试集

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

#### 实施任务

- Agent OS 发布一个远程研究 Agent
- 另一个 Agent 通过协议调用它
- Mastra Agent 调用外部 Agent
- LangGraph Agent 调用同一远程 Agent

#### 验收标准

- 远程 Agent 内部工具不暴露
- 调用方只看到能力契约
- 超时和失败可恢复
- 结果包含来源和运行 ID

---

## 阶段 10：产品体验与生产部署

### 第 23 周：Agent UI、流式协议与产品化

#### 学习目标

把 Runtime Event 转换成用户可理解的交互。

#### 课程内容

1. SSE
2. WebSocket
3. Event Schema
4. Text Delta
5. Tool Start / End
6. Workflow State
7. Approval Event
8. Artifact Event
9. Citation Event
10. Error Event
11. Reconnect
12. Optimistic UI
13. Conversation UI
14. Run Detail UI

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

#### Agent OS 里程碑

完成用户可用的 Web Console。

#### 验收标准

- 页面刷新后可恢复 Run
- 工具调用可折叠查看
- 审批可在 UI 完成
- 文档引用可打开
- 长任务可离开后返回查看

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

---

# 六、Agent OS 版本里程碑

| 版本 | 周期 | 交付内容 |
|---|---|---|
| v0.1 | 第 1–4 周 | Model Gateway、Tool Runtime、Native Agent Loop |
| v0.2 | 第 5–6 周 | LangChain Adapter、Prompt Registry |
| v0.3 | 第 7–9 周 | Knowledge Base、Hybrid RAG、RAG Eval |
| v0.4 | 第 10–11 周 | LangGraph Workflow、Checkpoint、Approval |
| v0.5 | 第 12–15 周 | Mastra Agent、Workflow、Memory、MCP |
| v0.6 | 第 16–17 周 | Queue、Scheduler、Agent Registry、Runtime Adapter |
| v0.7 | 第 18–20 周 | Trace、Eval、Policy、Security |
| v0.8 | 第 21–22 周 | Multi-Agent、Remote Agent、A2A |
| v1.0 | 第 23–24 周 | Web Console、部署、压测、毕业发布 |

---

# 七、Senior / Staff 能力矩阵

## 7.1 Senior 级要求

### 实现能力

- 能独立实现 Tool Calling Agent
- 能实现生产级 RAG
- 能实现可恢复 Workflow
- 能实现 MCP Server
- 能完成 Agent 服务部署
- 能建立 Eval 和 Trace

### 设计能力

- 能选择 Native、LangChain、LangGraph 或 Mastra
- 能设计 Tool Contract
- 能设计 Agent State
- 能设计 Memory Policy
- 能设计 Retry 和 Idempotency
- 能设计 Approval Flow

### 质量能力

- 能定位检索、模型、Prompt、工具和流程问题
- 能建立测试集和发布门禁
- 能控制成本与延迟

## 7.2 Staff 级要求

### 平台能力

- 设计多团队共享的 Agent Platform
- 设计 Runtime Adapter
- 建立 Tool、Prompt、Agent、Workflow 标准
- 建立多租户隔离和权限模型
- 建立统一 Trace 与 Eval 标准
- 建立平台 SLO

### 架构能力

- 能判断何时自研，何时使用框架
- 能处理长任务、分布式状态和恢复
- 能设计跨语言 MCP 与跨框架 Agent 互操作
- 能推动 Agent 安全、成本和质量治理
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

## 8.2 实现

- Schema First
- 强类型
- 可取消
- 可超时
- 可追踪
- 可重试
- 可测试

## 8.3 验证

- 单元测试
- 集成测试
- Eval
- 故障注入
- 性能测试
- 安全测试

## 8.4 复盘

记录：

- 本周最严重的失败案例
- 根因
- 是否属于模型、Prompt、RAG、Tool、Workflow 或平台问题
- 修复方式
- 新增的回归用例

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
3. LangGraph 与 Mastra 对比报告
4. Model Gateway 设计文档
5. Tool Security 设计文档
6. RAG Evaluation 报告
7. Multi-Agent Cost / Quality 对比
8. 生产部署和压测报告
9. 10 分钟产品演示
10. 30 分钟技术答辩材料
11. 一篇《从 LangChain 到 Mastra：构建 Agent OS》的技术文章
12. 一篇《生产级 Agent 的质量、安全与成本治理》的技术文章

---

# 十二、推荐学习顺序总结

```text
工程基线
→ 原生模型 API
→ Structured Output
→ Tool Runtime
→ Native Agent Loop
→ LangChain Core
→ Prompt Registry
→ RAG
→ LangGraph Workflow
→ Mastra Agent
→ Mastra Workflow
→ Memory
→ MCP
→ Queue / Scheduler
→ Agent Platform
→ Observability
→ Eval
→ Security
→ Multi-Agent
→ A2A
→ UI
→ Production
```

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

## LangChain / LangGraph

- LangChain 文档：https://docs.langchain.com
- LangGraph JS：https://docs.langchain.com/oss/javascript/langgraph/overview
- Workflow 与 Agent：https://docs.langchain.com/oss/python/langgraph/workflows-agents
- Persistence：https://docs.langchain.com/oss/python/langgraph/persistence
- Agentic RAG：https://docs.langchain.com/oss/python/langgraph/agentic-rag

## OpenAI

- API 文档：https://developers.openai.com/api/docs
- Responses API：https://developers.openai.com/api/docs/guides/migrate-to-responses
- Agents SDK：https://developers.openai.com/api/docs/guides/agents

## MCP

- MCP 文档：https://modelcontextprotocol.io/docs/getting-started/intro
- MCP Specification：https://modelcontextprotocol.io/specification/2025-11-25

---

# 十四、课程最终标准

完成课程后，学习者不应只会说：

> 我使用过 LangChain、LangGraph 和 Mastra。

而应能够展示：

- 为什么这里使用 Workflow 而不是 Agent
- 为什么这里使用 LangGraph 而不是 Mastra
- 为什么这里使用 Mastra 而不是自建
- 如何保证工具调用不会产生重复副作用
- 如何在服务重启后恢复任务
- 如何证明一次版本升级没有降低 Agent 质量
- 如何控制单任务成本和最大执行步骤
- 如何处理 Prompt Injection 和间接注入
- 如何实现多租户知识库与记忆隔离
- 如何定位模型、Prompt、检索、工具或状态机中的问题
- 如何让多个业务团队在统一 Agent Platform 上开发和发布 Agent

这才是 AI Agent 工程师从中级走向 Senior / Staff 的核心能力。
