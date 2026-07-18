# AI Agent 工程师（Senior / Staff）学习打卡表

> 配套 [`README.md`](./README.md) 使用。每个模块勾选四类产物（代码 / 测试 / 文档 / 演示）与关键验收项即视为通关。  
> 建议每周复盘一次，记录最严重的失败案例与根因（对应 README 第八节）。

## 进度总览

- [ ] **前置轨道** 模型基础 F1–F6（4–6 周，可并行）
- [ ] **阶段 0** 工程基线（第 1 周）
- [ ] **阶段 1** 模型接口与 Agent 最小闭环（第 2–4 周）
- [ ] **阶段 2** Pi Harness、Session 与上下文工程（第 5–6 周）
- [ ] **阶段 3** RAG 与知识系统（第 7–9 周）
- [ ] **阶段 4** LangGraph 与可恢复 Workflow（第 10–11 周）
- [ ] **阶段 5** LangChain Adapter 与 Mastra Agent OS（第 12–15 周）
- [ ] **阶段 6** 异步 Agent 与运行时平台化（第 16–17 周）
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

> 每周固定流程：设计稳定契约与退出路径 → 实现（Schema First / 可取消 / 可超时 / 可追踪 / 可重试）→ 验证（Contract Test / 事件快照 / Eval / 故障注入 / 性能 / 安全 / 消融）→ 复盘框架收益与锁定风险。

### 阶段 0：工程基线与架构准备

#### 第 1 周 · AI Agent 工程基线
- [ ] 代码：创建 Agent OS Monorepo，共享日志 / 错误包
- [ ] 代码：ESLint / Prettier / Vitest / Husky，PostgreSQL / Redis / MinIO
- [ ] 测试：`pnpm test` 可运行
- [ ] 文档：ADR《Harness-first 与框架 Adapter》+ 系统图 + 威胁模型 + 统一事件词典
- [ ] 契约：Agent / Tool / Event / Policy / Eval 第一版与至少 10 条架构不变量
- [ ] 验收：`docker compose up` 启动基础设施；所有服务有 `/health`；主分支启用自动测试

### 阶段 1：模型接口与 Agent 最小闭环

#### 第 2 周 · 原生模型 API 与 Model Gateway
- [ ] 代码：`packages/model-gateway`（capabilities / generate / stream / generateObject / generateWithTools）
- [ ] 代码：支持 ≥2 个 Provider，Timeout/Retry/Backoff/Circuit Breaker/Fallback
- [ ] 测试：两个 Provider 的 Contract Test、事件快照与配对基准；覆盖率 ≥80%
- [ ] 文档：Model Gateway 设计文档
- [ ] 验收：能力预检；可切换 Provider；可取消流式；记录首 Token / 总延迟 / Token / 成本 / 错误；业务层无 Provider 私有类型

#### 第 3 周 · Tool Runtime、Sandbox 与 Permission
- [ ] 代码：`ToolDefinition`（Schema / risk / permissions）+ Registry + Executor + Sandbox + Permission Gate
- [ ] 代码：read / search / edit / bash + 五个业务工具，统一经受控 Executor 运行
- [ ] 文档：Tool Security 设计文档
- [ ] 测试：路径穿越 / Protected Path / 危险命令 / 进程树 / 网络 / Secret / Tool Description 投毒
- [ ] 验收：非法参数不可执行；写操作幂等；高风险审批；Workspace 隔离；取消后无残留进程

#### 第 4 周 · Native Agent Harness 与事件协议
- [ ] 代码：`agent-core` + `context-engine` + 版本化 `event-protocol`
- [ ] 代码：Loop / Budget / Stop / Hook / Validator / Correction / Cancellation / Recovery / steering / follow-up
- [ ] 测试：20 条 Agent 测试 + Hook 顺序 + 取消传播 + 错误分类 + JSONL 事件快照
- [ ] 验收：预算与重复检测生效；Validator 纠正可见；运行可回放；可注入 Stop Policy

### 阶段 2：Pi Harness、Session 与上下文工程

#### 第 5 周 · Pi Harness 架构与最小 Coding Agent
- [ ] 源码：阅读 Pi `packages/ai`、`packages/agent`、`packages/coding-agent` 的入口、状态和失败路径
- [ ] 代码：`pi-adapter` + 受控 read / search / edit / bash Coding Agent
- [ ] 测试：Native / Pi 共用 Tool、Policy、Dataset 与事件快照；注入模型 / 工具 / 取消 / 越权失败
- [ ] 文档：Pi 包边界、Event Mapping、权限边界与 Native 对照报告
- [ ] 验收：同一 Agent Definition 可经 Native / Pi 运行；Workspace 与 Secret 攻击测试通过

#### 第 6 周 · Context、Session、Compaction、Skills 与 Extensions
- [ ] 代码：JSONL `SessionStore`（branch / fork / resume / replay）+ `ContextEngine`（budget / transform / compact）
- [ ] 代码：Skill Registry + Extension Runtime + Prompt Registry + Pi headless RPC / JSON Demo
- [ ] 测试：50 条商品抽取 + 30 条 Compaction 保真 + Session hash / replay + Extension 故障
- [ ] 安全：Skill / Extension 版本、来源、信任等级、权限与 Secret 隔离
- [ ] 验收：Session Tree 可浏览；摘要保留事实 / 约束 / 来源 / 开放任务；Prompt / Skill 可回滚

### 阶段 3：RAG 与知识系统

#### 第 7 周 · RAG 数据管道
- [ ] 代码：Upload→Storage→Parse→Clean→Split→Metadata→Embedding→Index（PDF/MD/HTML/CSV）+ Document / Chunk Contract
- [ ] 验收：增量与删除一致；Chunk 可溯源；租户隔离；不依赖框架 Document 私有类型

#### 第 8 周 · 检索系统
- [ ] 代码：三路召回（Dense / BM25 / Metadata）+ RRF + Reranker + Framework-neutral Retriever Registry
- [ ] 测试：Recall@K 基线；Rerank 前后对比；检索延迟 P95
- [ ] 验收：Native / LangChain / Mastra Adapter 过同一 Contract Test；权限预过滤；返回可解释分数

#### 第 9 周 · RAG 生成、引用与评测
- [ ] 代码：Context Packing + Citation Binding + 无答案检测 + RAG Playground / Eval 页面
- [ ] 测试：100 条固定测试集；检索 / 生成分层评测；Native / LangChain / Mastra 配对与消融
- [ ] 文档：RAG Evaluation 报告
- [ ] 验收：每答含引用；无证据不猜测；引用映射 Event / Trace；指标下降阻断发布

### 阶段 4：LangGraph 与可恢复 Workflow

#### 第 10 周 · LangGraph 状态图
- [ ] 代码：`langgraph-adapter` + 商品上架 Workflow（抓取→结构化→…→创建草稿）
- [ ] 测试：节点可独立测试
- [ ] 验收：节点强类型；支持条件 / 并行；中间状态可查看；失败节点可单独重试

#### 第 11 周 · LangGraph 持久化与 HITL
- [ ] 代码：Checkpointer + Approval Center（高风险前暂停 / Console 审批 / 恢复 / 重启续跑）
- [ ] 测试：Checkpoint 升级 / 损坏 / 并发恢复 + 副作用幂等 + replay / fork
- [ ] 验收：审批有超时；审批人可审计；重启不丢任务；重放不重复副作用；事件映射统一契约

### 阶段 5：LangChain Adapter 与 Mastra Agent OS

#### 第 12 周 · LangChain 生态与 Framework Adapter
- [ ] 代码：`langchain-adapter`，映射 Model / Message / Tool / Retriever / Runnable / Callback 到统一契约
- [ ] 测试：Native / LangChain 共用 Tool Runtime、Dataset、Eval Gate 与事件快照；升级兼容测试
- [ ] 文档：生态价值、类型反腐层、退出成本与“何时直接用原生 SDK”报告
- [ ] 验收：同一 Definition 双 Runtime 运行；核心 packages 不导入 LangChain 类型

#### 第 13 周 · Mastra Agent、Tool 与 Workspace
- [ ] 代码：`mastra-adapter` + 商品运营 / Coding Agent；复用统一 Tool / Sandbox / Workspace / Event
- [ ] 测试：Native / Pi / LangChain / Mastra 四方 Tool Agent 配对实验
- [ ] 文档：Agent / Tool / stream / cancel / event / type / cost Framework Decision Matrix
- [ ] 验收：四实现共用 Policy / Dataset；Workspace 越权被阻断；核心无 Mastra 私有类型

#### 第 14 周 · Mastra Workflow、Durable 与异步能力
- [ ] 代码：Mastra 重写商品上架 Workflow + Suspend / Resume + Background / Schedule / Signal Demo
- [ ] 测试：重启 / 重复 Signal / 审批超时 / 节点失败 / 状态升级 / replay 故障注入
- [ ] 文档：LangGraph / Mastra 恢复语义、事件完整性、类型体验与锁定成本对照
- [ ] 验收：副作用幂等；状态可迁移；Beta 能力位于 feature flag 后且可关闭

#### 第 15 周 · Mastra Memory、RAG、MCP 与生产服务
- [ ] 代码：三层 Memory + provenance / retention / deletion + Mastra RAG / Eval / Observability Adapter
- [ ] 代码：`ecommerce-mcp-server`（7 个工具，create_draft_listing 仅草稿）
- [ ] 代码：MCP Hub + Mastra Server；外部 API 使用平台 DTO
- [ ] 安全：Roots / Sampling / Elicitation / progress / cancel；description / annotation / result 按不可信输入处理
- [ ] 验收：Memory 可纠正 / 删除 / 导出；MCP 最小权限且不直连主库；API / Trace / Eval 不绑定 Mastra 类型

### 阶段 6：异步 Agent 与运行时平台化

#### 第 16 周 · 事件驱动异步 Agent
- [ ] 代码：BullMQ + Job Center + steering / follow-up + Webhook / Hook / Cron / Heartbeat
- [ ] 测试：重复事件 / worker crash / cancel / slow consumer / priority / fairness / dead letter
- [ ] 验收：steering 即时、follow-up 排队；副作用不重复；Session / Run / Job 可由 Event Log 重建

#### 第 17 周 · Agent Runtime 平台化
- [ ] 代码：Agent Registry + Run API + Control / Data Plane + Policy + Artifact + 五类 Runtime Adapter
- [ ] 测试：capability / version negotiation + feature flag / fallback + framework exit drill
- [ ] 验收：可选 Native / Pi / LangChain / LangGraph / Mastra；Definition / Dataset / Trace / UI 与 Runtime 解耦

### 阶段 7：可观测性与 Eval

#### 第 18 周 · Tracing 与 Observability
- [ ] 代码：Agent Event → OTel Span + Native / Pi / LangGraph / Mastra Trace Adapter + Trace Explorer
- [ ] 测试：Event / Trace 的 Run / Turn / Step / Tool 因果与状态自动对账
- [ ] 验收：完整执行树；Session / Checkpoint / Artifact 可跳转；错误 / 审批 / 高风险 Tool 不被采样丢失；Secret / PII 脱敏

#### 第 19 周 · Eval Center 与实验方法
- [ ] 代码：Eval Center（确定性 / 语义 / 轨迹 / 业务四层）+ 自建 Eval SDK
- [ ] 测试：框架配对 + Tool / Memory / Multi-Agent 消融 + Prompt 扰动 + simulation
- [ ] 文档：effect size、Bootstrap 置信区间、显著性、失败分类、成本与不确定性
- [ ] 验收：CI 门禁；同一 Dataset / Tool Stub / 版本锁；LLM Judge 有校准集和一致性监控

### 阶段 8：安全、治理与多租户

#### 第 20 周 · Agent Security
- [ ] 代码：Policy Center + Sandbox / Credential Broker + Skill / Extension manifest / hash / signature
- [ ] 测试：Prompt / Tool / MCP 投毒，SSRF / Path / Command / Sandbox Escape / supply-chain / tenant 攻击集
- [ ] 验收：不可信元数据不能扩大权限；短期 Secret 不进 Prompt / Session / Trace；高风险审批可审计；未签名扩展不加载

### 阶段 9：Multi-Agent 与分布式 Agent

#### 第 21 周 · Multi-Agent 设计
- [ ] 代码：日本电商运营多 Agent（Supervisor + 4 子 Agent）；LangGraph 与 Mastra 双实现
- [ ] 文档：Multi-Agent Cost / Quality 对比
- [ ] 测试：Context / Tool / Memory / Credential 隔离 + budget propagation + partial failure / bulkhead
- [ ] 验收：父子 Run 可追踪；递归委派受限；失败不耗尽全局预算；有量化收益否则回退单 Agent

#### 第 22 周 · A2A、远程 Agent 与平台互操作
- [ ] 代码：发布远程研究 Agent，被 Mastra 与 LangGraph Agent 调用
- [ ] 测试：Task lifecycle / cancel / reconnect / duplicate callback / version mismatch / forged Agent Card
- [ ] 验收：内部工具不暴露；能力发现可信；远程 Task 幂等可恢复；Artifact 含来源并关联本地 Trace / Budget

### 阶段 10：产品体验与生产部署

#### 第 23 周 · AG-UI、流式协议与产品体验
- [ ] 代码：`ag-ui-adapter` + snapshot / delta / cursor + steering / follow-up / cancel / approval + Session Tree UI
- [ ] 测试：断线 / 重复 / 乱序 / 慢客户端 / Runtime 切换 / 敏感数据 / 键盘可访问性
- [ ] 验收：状态可重建；所有已注册 Runtime 交互语义一致；前端不依赖框架私有事件；长任务可恢复

#### 第 24 周 · 部署、压测、故障演练与毕业答辩
- [ ] 代码：Docker 生产模拟 + GitHub Actions 发布 + 多实例 + Worker 扩展
- [ ] 测试：100 并发 + Provider / 区域 / 组件故障 + Adapter 回退 + Session / Event / Checkpoint 恢复
- [ ] 文档：生产部署 + SLI / SLO / Error Budget + 容量 + RPO / RTO + 灾备 + 压测报告
- [ ] 答辩：完成 30 分钟技术答辩
- [ ] 毕业验收：Native 基线可运行；Pi / LangGraph / LangChain / Mastra 选型与退出报告完整；README 最终验收全部达标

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
- [ ] 3. Native / Pi Coding Agent + Session Tree + Compaction 保真报告
- [ ] 4. Native / Pi / LangChain / Mastra Tool Agent 配对实验
- [ ] 5. LangGraph / Mastra Workflow 恢复、故障与退出报告
- [ ] 6. Model Gateway + Agent Event Protocol 设计文档
- [ ] 7. Tool / Sandbox / Skill / Extension / MCP 安全文档
- [ ] 8. RAG Evaluation + Retriever Adapter 报告
- [ ] 9. 配对 / 消融 / Prompt 敏感性 / 置信区间 Eval 方法报告
- [ ] 10. Multi-Agent Cost / Quality 对比
- [ ] 11. AG-UI Adapter + 可恢复 Session UI Demo
- [ ] 12. 生产 SLO / 容量 / 灾备 / 压测报告
- [ ] 13. 10 分钟产品演示 + 30 分钟技术答辩材料
- [ ] 14. 文章《Harness-first：从 Pi 内核到 Mastra Agent OS》
- [ ] 15. 文章《生产级 Agent 的质量、安全与成本治理》
- [ ] 16. LoRA 微调小模型 + 微调 vs RAG vs Prompt 决策报告
- [ ] 17. 《模型路由与成本 / 延迟优化》实测报告
- [ ] 18. Text-to-SQL / 问数 Agent + NL2SQL Eval 报告

---

## 每周复盘记录（可复制粘贴）

```text
第 __ 周复盘
- 本周最严重失败案例：
- 根因（模型 / Prompt / RAG / Tool / Workflow / 平台）：
- 修复方式：
- 新增回归用例：
- 框架收益 / 锁定 / Beta 风险与退出路径：
- 下周风险与调整：
```
