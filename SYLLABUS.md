# AI Agent 工程师（Senior / Staff）学习打卡表

> 配套 [`README.md`](./README.md) 使用。每个模块勾选四类产物（代码 / 测试 / 文档 / 演示）与关键验收项即视为通关。  
> 建议每周复盘一次，记录最严重的失败案例与根因（对应 README 第八节）。

## 进度总览

- [ ] **前置轨道** 模型基础 F1–F6（4–6 周，可并行）
- [ ] **阶段 0** 工程基线（第 1 周）
- [ ] **阶段 1** 模型接口与 Agent 最小闭环（第 2–4 周）
- [ ] **阶段 2** LangChain 基础与框架对照（第 5–6 周）
- [ ] **阶段 3** RAG 与知识系统（第 7–9 周）
- [ ] **阶段 4** LangGraph 与可恢复 Workflow（第 10–11 周）
- [ ] **阶段 5** Mastra 核心（第 12–15 周）
- [ ] **阶段 6** Memory、任务与运行时平台化（第 16–17 周）
- [ ] **阶段 7** 可观测性与 Eval（第 18–19 周）
- [ ] **阶段 8** 安全、治理与多租户（第 20 周）
- [ ] **阶段 9** Multi-Agent 与分布式 Agent（第 21–22 周）
- [ ] **阶段 10** 产品体验与生产部署（第 23–24 周）
- [ ] **阶段 11** 进阶扩展模块 E1–E4（选修）

---

## 前置轨道：模型与训练基础（F1–F6）

> 目标为“决策级 + 轻量动手级”。每模块产物：原理笔记（1–2 页）+ 最小可运行实验 + 一条“对 Agent 架构的意义”。  
> 建议至少完成 F2、F3 再进入主线第 2 周。

### F1 数学与机器学习最小基础（可选）
- [ ] 笔记：线代 / 概率 / 梯度下降 / 过拟合 / 评估指标
- [ ] 实验：逻辑回归完成一次“训练—评估—调参”闭环
- [ ] 结论：数据分布 / 指标 / 过拟合与后续微调 & Eval 的关系

### F2 深度学习与 Transformer 机制
- [ ] 笔记：注意力（Q/K/V）、多头、位置编码、tokenization、KV Cache
- [ ] 实验：从零实现极简注意力 / 单层 Transformer
- [ ] 结论：上下文窗口成本、“中间遗忘”、token = 钱与延迟

### F3 语言模型、主流架构与推理行为
- [ ] 笔记：GPT/LLaMA/Qwen 差异、base/instruct/reasoning、采样参数、幻觉来源、context rot
- [ ] 实验：base / instruct / reasoning + 不同采样参数的对比报告
- [ ] 结论：为模型选型、Prompt Registry、成本治理提供底座

### F4 微调与参数高效方法（PEFT）
- [ ] 笔记：数据格式（Alpaca/ShareGPT）、数据治理、LoRA/QLoRA、量化、vLLM、微调 vs RAG vs Prompt 决策矩阵
- [ ] 实验：LoRA/QLoRA 微调一个小模型（分类 / 抽取 / 改写）
- [ ] 部署：用 vLLM 或等价方式部署为 HTTP 推理服务
- [ ] 对比：微调前后指标 + 成本 / 延迟对比

### F5 对齐与偏好优化（RLHF / DPO）
- [ ] 笔记：RLHF 三阶段（SFT→RM→PPO）、DPO/GRPO、KL/GAE/PPO-Clip 的作用
- [ ] 实验：用 DPO（或最小 PPO）在小模型上做一次偏好对齐
- [ ] 结论：同目标用 Prompt / 规则能否达成、边界在哪

### F6 多模态基础
- [ ] 笔记：ViT、CLIP（文搜图）、VLM、Diffusion/ControlNet/LoRA/IP-Adapter、多模态 RAG
- [ ] 实验：实现“文搜图”或“图生文标题”最小闭环
- [ ] 封装：作为可被 Agent 调用的工具接口

---

## 主线 24 周

> 每周固定流程：设计（1 页说明）→ 实现（Schema First / 可取消 / 可超时 / 可追踪 / 可重试）→ 验证（单测 / 集成 / Eval / 故障注入 / 性能 / 安全）→ 复盘。

### 阶段 0：工程基线与架构准备

#### 第 1 周 · AI Agent 工程基线
- [ ] 代码：创建 Agent OS Monorepo，共享日志 / 错误包
- [ ] 代码：ESLint / Prettier / Vitest / Husky，PostgreSQL / Redis / MinIO
- [ ] 测试：`pnpm test` 可运行
- [ ] 文档：ADR《为什么同时保留 LangGraph 与 Mastra》+ 系统上下文图 / 容器图
- [ ] 验收：`docker compose up` 启动基础设施；所有服务有 `/health`；主分支启用自动测试

### 阶段 1：模型接口与 Agent 最小闭环

#### 第 2 周 · 原生模型 API 与 Model Gateway
- [ ] 代码：`packages/model-gateway`（generate / stream / generateObject / generateWithTools）
- [ ] 代码：支持 ≥2 个 Provider，Timeout/Retry/Backoff/Circuit Breaker/Fallback
- [ ] 测试：覆盖率 ≥80%
- [ ] 文档：Model Gateway 设计文档
- [ ] 验收：可切换 Provider；输出过 Zod 校验；可取消流式；记录 Token/延迟/成本/错误；可重试或降级

#### 第 3 周 · 结构化输出与 Tool Runtime
- [ ] 代码：`ToolDefinition`（含 riskLevel）+ Tool Registry + Executor
- [ ] 代码：五个工具（查询商品 / 库存 / 计算利润 / 生成 Listing 草稿 / 修改价格草稿）
- [ ] 文档：Tool Security 设计文档
- [ ] 验收：非法参数不可执行；写操作要求幂等键；高风险进审批；可追踪；日志不泄漏 Secret

#### 第 4 周 · 无框架 Agent Loop
- [ ] 代码：`agent-core` 无框架版本（Max Steps / Token & Cost Budget / Deadline / 去重 / 死循环检测）
- [ ] 代码：统一事件流 + 可注入 Stop Policy + Cancellation + Recovery
- [ ] 测试：20 条 Agent 测试全部通过
- [ ] 验收：最大步骤生效；重复 Tool Call 可检测；可中途取消

### 阶段 2：LangChain 基础与框架对照

#### 第 5 周 · LangChain Core
- [ ] 代码：`langchain-adapter`，用 LangChain 重写第 4 周部分能力
- [ ] 文档：对照报告（隐藏了什么 / 保留在平台层 / 交给框架 / 如何解耦类型）
- [ ] 验收：同一 Agent Definition 可经自建 Runtime 与 LangChain Adapter 运行

#### 第 6 周 · Prompt Registry 与上下文工程
- [ ] 代码：Prompt Registry（ID/Version/Env/Variables Schema/Model 兼容/Change Log/Status）
- [ ] 代码：Web Console 查看与发布 Prompt 版本
- [ ] 测试：50 条商品抽取测试集
- [ ] 验收：发布前必过测试；运行记录含 Prompt Version；可回滚

### 阶段 3：RAG 与知识系统

#### 第 7 周 · RAG 数据管道
- [ ] 代码：Upload→Storage→Parse→Clean→Split→Metadata→Embedding→Index（PDF/MD/HTML/CSV）
- [ ] 验收：重复上传不重复索引；更新可增量；删除同步删 Chunk；Chunk 可溯源；租户隔离

#### 第 8 周 · 检索系统
- [ ] 代码：三路召回（Dense / BM25 / Metadata）+ RRF + Reranker + Retriever Registry
- [ ] 测试：Recall@K 基线；Rerank 前后对比；检索延迟 P95
- [ ] 验收：可选策略；返回可解释分数

#### 第 9 周 · RAG 生成、引用与评测
- [ ] 代码：Context Packing + Citation Binding + 无答案检测 + RAG Playground / Eval 页面
- [ ] 测试：100 条固定测试集；检索与生成分别评测
- [ ] 文档：RAG Evaluation 报告
- [ ] 验收：每答含引用；无证据不猜测；CI 跑 RAG 回归；指标下降阻断发布

### 阶段 4：LangGraph 与可恢复 Workflow

#### 第 10 周 · LangGraph 状态图
- [ ] 代码：`langgraph-adapter` + 商品上架 Workflow（抓取→结构化→…→创建草稿）
- [ ] 测试：节点可独立测试
- [ ] 验收：节点强类型；支持条件 / 并行；中间状态可查看；失败节点可单独重试

#### 第 11 周 · 持久化、Checkpoint 与 Human-in-the-loop
- [ ] 代码：Checkpointer + Approval Center（高风险前暂停 / Console 审批 / 恢复 / 重启续跑）
- [ ] 验收：审批有超时；审批人可审计;重启不丢任务；重放不重复副作用

### 阶段 5：Mastra 核心

#### 第 12 周 · Mastra Agent 与 Tool
- [ ] 代码：`mastra-adapter`，商品运营 Agent 用 Mastra 实现
- [ ] 文档：框架对照表（自建 / LangChain / Mastra）
- [ ] 验收：同一业务 Agent 可在 LangChain 与 Mastra 运行

#### 第 13 周 · Mastra Workflow
- [ ] 代码：用 Mastra 重写商品上架 Workflow；Workflow Designer 可选 Runtime
- [ ] 文档：Framework Decision Matrix（State/Checkpoint/Interrupt/Streaming/类型/恢复）
- [ ] 验收：两实现过同一套业务验收测试

#### 第 14 周 · Mastra Memory 与 Storage
- [ ] 代码：三层记忆（L1 请求 / L2 Redis / L3 PG+pgvector）+ Memory Service
- [ ] 验收：用户可查看 / 删除记忆；记忆有来源与时间；不自动写推测；多租户隔离；语义召回可评测

#### 第 15 周 · Mastra RAG、MCP 与外部能力
- [ ] 代码：`ecommerce-mcp-server`（7 个工具，create_draft_listing 仅草稿）
- [ ] 代码：MCP Hub（注册 / 查看 / 测试 / Scope / Secret / 健康检查）
- [ ] 验收：支持 stdio+HTTP；权限最小化；远程有 Timeout；MCP 不直连主库；调用可审计

### 阶段 6：Memory、任务与运行时平台化

#### 第 16 周 · Redis、队列与长任务
- [ ] 代码：BullMQ + Job Center（文档索引 / Workflow / Eval Worker / 定时 Run / 死信队列）
- [ ] 验收：任务不重复；Worker 重启可恢复；可取消；失败可查看；积压有告警

#### 第 17 周 · Agent Runtime 平台化
- [ ] 代码：Agent Registry + Agent Run API + 核心数据模型 + 各类 Policy
- [ ] 验收：Definition 与 Runtime 解耦；可选 Native/LangChain/LangGraph/Mastra；Run 固定版本；历史可复现

### 阶段 7：可观测性与 Eval

#### 第 18 周 · Tracing 与 Observability
- [ ] 代码：OpenTelemetry 全链路 Span + Trace Explorer；接入 LangSmith / Mastra Observability
- [ ] 验收：完整执行树；可按租户 / 模型 / Agent 查询；可定位慢节点；单次成本；Secret/PII 脱敏

#### 第 19 周 · Eval Center
- [ ] 代码：Eval Center（确定性 / 语义 / 轨迹 / 业务四层）+ 自建 Eval SDK
- [ ] 测试：LangSmith / Mastra / 自建跑同一数据集
- [ ] 验收：CI 跑关键 Dataset；质量下降阻断发布；可对比 Prompt/Model/Framework；LLM Judge 有校准集

### 阶段 8：安全、治理与多租户

#### 第 20 周 · Agent Security
- [ ] 代码：Policy Engine + Policy Center（注入 / SSRF / 越权 / PII / RBAC/ABAC）
- [ ] 测试：攻击测试集
- [ ] 验收：外部内容不能覆盖系统指令；最小权限；写操作有审计；高风险审批；租户隔离

### 阶段 9：Multi-Agent 与分布式 Agent

#### 第 21 周 · Multi-Agent 设计
- [ ] 代码：日本电商运营多 Agent（Supervisor + 4 子 Agent）；LangGraph 与 Mastra 双实现
- [ ] 文档：Multi-Agent Cost / Quality 对比
- [ ] 验收：子 Agent Context 隔离；不重复派发；可并行；失败可重试；有量化收益否则回退单 Agent

#### 第 22 周 · A2A、远程 Agent 与平台互操作
- [ ] 代码：发布远程研究 Agent，被 Mastra 与 LangGraph Agent 调用
- [ ] 验收：内部工具不暴露；调用方只看能力契约；超时 / 失败可恢复；结果含来源与运行 ID

### 阶段 10：产品体验与生产部署

#### 第 23 周 · Agent UI、流式协议与产品化
- [ ] 代码：统一 `AgentEvent` 事件协议 + 可用 Web Console
- [ ] 验收：刷新后可恢复 Run；工具调用可折叠；审批可 UI 完成；引用可打开；长任务可离开后返回

#### 第 24 周 · 部署、压测、故障演练与毕业答辩
- [ ] 代码：Docker 生产模拟 + GitHub Actions 发布 + 多实例 + Worker 扩展
- [ ] 测试：100 并发压测 + 模型故障注入 + 组件重启演练 + Prompt/Agent 回滚 & 灰度
- [ ] 文档：生产部署与压测报告
- [ ] 答辩：完成 30 分钟技术答辩
- [ ] 毕业验收：README 最终验收 10 项全部达标

---

## 阶段 11：进阶扩展模块（选修）

### E1 模型定制与微调服务
- [ ] 代码：把 F4 的 LoRA 小模型注册为 Agent OS Provider，接入 Model Gateway
- [ ] 测试：某任务“大模型 → 微调小模型”的准确率 / 延迟 / 成本三方对比
- [ ] 文档：《何时该微调 / 何时不该微调》判据 + 模型血缘（数据集→训练→权重→评估）
- [ ] 验收：微调模型可按版本选用；可追溯数据集与评估；走同一 Eval Gate

### E2 推理模型、模型路由与成本 / 延迟优化
- [ ] 代码：Model Router（简单任务→小模型，复杂推理→推理模型）+ 语义缓存
- [ ] 测试：路由前后成本 / 延迟 / 质量对比
- [ ] 文档：《模型路由与成本 / 延迟优化》实测报告
- [ ] 验收：策略可配置 / 可观测 / 可回退；缓存不污染实时结果；质量不低于门禁

### E3 多模态 Agent 与 VLM
- [ ] 代码：商品图片→规格抽取（VLM）工具 + 文搜图检索工具
- [ ] 代码：图文生成作为高风险工具（仅草稿 + 审批 + 合规）
- [ ] 验收：多模态工具遵循同一套 Schema/权限/审计；生成默认产草稿；检索有可解释分数与延迟

### E4 结构化数据 Agent（Text-to-SQL / 问数）
- [ ] 代码：`text-to-sql` 工具 / 子 Agent，接多表业务库，强制“拆解→定位表/列→生成 SQL”三阶段
- [ ] 代码：Schema 剪枝 + 混合召回（向量 + 倒排）+ 只读 / 行列级权限 / 注入防护 / 超时
- [ ] 测试：50–100 条 NL2SQL 评测集（含难例与应拒答样本）
- [ ] 文档：Text-to-SQL Agent + NL2SQL Eval 报告
- [ ] 验收：权限不可绕过；回答可回溯表 / 字段；执行正确率与拒答 F1 有基线并入 Eval Gate

---

## 作品集产出打卡

- [ ] 1. Agent OS GitHub 仓库
- [ ] 2. Agent OS 架构文档
- [ ] 3. LangGraph 与 Mastra 对比报告
- [ ] 4. Model Gateway 设计文档
- [ ] 5. Tool Security 设计文档
- [ ] 6. RAG Evaluation 报告
- [ ] 7. Multi-Agent Cost / Quality 对比
- [ ] 8. 生产部署和压测报告
- [ ] 9. 10 分钟产品演示
- [ ] 10. 30 分钟技术答辩材料
- [ ] 11. 文章《从 LangChain 到 Mastra：构建 Agent OS》
- [ ] 12. 文章《生产级 Agent 的质量、安全与成本治理》
- [ ] 13. LoRA 微调小模型 + 微调 vs RAG vs Prompt 决策报告
- [ ] 14. 《模型路由与成本 / 延迟优化》实测报告
- [ ] 15. Text-to-SQL / 问数 Agent + NL2SQL Eval 报告

---

## 每周复盘记录（可复制粘贴）

```text
第 __ 周复盘
- 本周最严重失败案例：
- 根因（模型 / Prompt / RAG / Tool / Workflow / 平台）：
- 修复方式：
- 新增回归用例：
- 下周风险与调整：
```
