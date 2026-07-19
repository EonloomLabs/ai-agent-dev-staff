# AI Agent 工程师课程 · 进阶版（Senior / Staff 竞争力）

> **前置要求：完成基础版（COURSE-BASIC.md）主线，Agent OS 基础形态可运行、可观测、可评测。**
>
> **课程总目标不变：帮助学习者拿到并胜任一份 AI Agent 开发工程师的工作；进阶版负责在候选人中建立 Senior / Staff 级差异化竞争力。**
>
> **建议周期：主线深化约 5 周（对应总课表第 5、12、17 全集、21、22 周）+ 各周进阶档验收回填 + 选修轨道（F1–F6、E1–E4）**

## 进阶版结构

| 模块 | 对应总课表 | 内容 |
|---|---|---|
| A1 | 第 5 周 | Pi Harness 源码精读与最小 Coding Agent |
| A1+ | 第 6 周进阶档 | Skills / Extensions Registry 与 pi-adapter Session 映射 |
| A2 | 第 12 周 | LangChain 生态与 Framework Adapter（建议压缩为 2–3 天） |
| A3 | 第 17 周全集 | 五类 Runtime Adapter、Control / Data Plane、framework exit drill |
| A4 | 第 21 周 | Multi-Agent 设计 |
| A5 | 第 22 周 | A2A、远程 Agent 与平台互操作 |
| 附录 B | 各周 | 进阶档验收清单汇总（回填） |
| 附录 C | — | 三组贯穿式对照实验与实验方法全集 |
| 第四部分 | 选修 | 模型与训练基础轨道 F1–F6 |
| 第五部分 | 选修 | 扩展模块 E1–E4（微调服务、模型路由、多模态、Text-to-SQL） |
| 第六部分 | — | Staff 能力矩阵与影响力代理证据 |

---

# 第一部分：主线深化模块

## 模块 A1（总课表第 5 周）

### 第 5 周：Pi Harness 架构与最小 Coding Agent

#### 学习目标

精读一个最小 Agent Harness 参考实现的包边界与源码（默认 Pi），并构建可控的 Coding Agent。

> **本周属于进阶版。** 参考实现默认使用 Pi；若 Pi 停止维护或大幅重构，可替换为 Claude Agent SDK、OpenAI Agents SDK 或 OpenCode 等最小 Harness 级实现做同等源码分析，学习目标与验收不变。基础版学习者可跳过本周，直接进入第 6 周的 Native 实现。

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

## 模块 A1+（总课表第 6 周进阶档）：Skills、Extensions 与 pi-adapter Session 映射

在基础版第 6 周 Native Session / Compaction / Prompt Registry 之上补齐：

- `SkillRegistry`：metadata 预览、按需正文加载、版本和信任等级；
- `ExtensionRuntime`：生命周期 Hook、动态工具、超时和隔离；
- `pi-adapter` 的 Session / Context 映射与 headless RPC / JSON Demo。

验收标准：

- 未信任 Skill / Extension 不可获得写权限或 Secret
- Extension 超时或失败不会破坏 Session Event Log
- Skill / Extension 具备版本、来源与信任等级，与 Prompt 一样可发布、可回滚

---

## 模块 A2（总课表第 12 周）

### 第 12 周：LangChain 生态与 Framework Adapter

#### 学习目标

掌握 LangChain 最有价值的组件生态，并用反腐层接入而不污染平台核心类型。

> **本周属于进阶版。** 建议把 LangChain Adapter 压缩为 2–3 天完成，剩余时间补做第 6 周延后的 Skills / Extensions（进阶档）。基础版学习者可跳过本周，第 8–9 周对应的 LangChain 回填验收一并跳过。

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

## 模块 A3（总课表第 17 周全集）：Runtime 平台化与 framework exit drill

基础版已完成 Agent Registry / Run API 的最小实现（Native / LangGraph / Mastra 三种 Runtime）。进阶版补齐：

1. Pi 与 LangChain Runtime Adapter，形成五类 Adapter 全集
2. Control Plane 与 Data Plane 分离
3. Adapter Capability Matrix 与版本协商
4. Tenant Quota、Concurrency、Rate Limit 与 Fairness 的平台化策略
5. Feature Flag、fallback 与 framework exit drill

验收标准：

- 可选择 Native / Pi / LangChain / LangGraph / Mastra 五种 Runtime
- Adapter 能力不足时显式失败，不能静默改变语义
- 关闭任一框架 Adapter 后，核心 Agent Definition、Dataset、Trace 与 UI 无需迁移
- 完成一次 Mastra 或 LangGraph 的 framework exit drill

---

## 阶段 9：Multi-Agent 与分布式 Agent（进阶版）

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

#### 框架实验

- 任选 LangGraph Subgraph 或 Mastra Agent / Workflow 组合完成一个实现
- 对未选框架提交设计评估文档（可选做双实现并配对对比）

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

> A2A 等 Agent 互操作协议仍在早期演进，每期课程按当期规范复核。本周的重点是协议无关的互操作设计原则（能力发现、信任、幂等、取消、审计），而不是绑定某个协议版本。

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

# 第二部分：附录 B——各周进阶档验收清单（回填）

以下条目按总课表周次回填到基础版已有的模块上；完成后基础版的对应能力升级为生产级。

**第 2 周（Model Gateway）**

- 两个 Provider 通过相同 Contract Test 与事件快照
- 配对基准报告（成功率、Schema 合规率、首 Token / 总延迟、成本）

**第 3 周（Tool Runtime / Sandbox）**

- 未批准网络访问被拒绝
- 取消请求后无残留子进程
- 对 Tool Description 和 MCP 元数据执行不可信输入测试

**第 4 周（Native Harness）**

- Hook 顺序、取消传播与错误分类有契约测试
- Validator 失败、纠正和最终失败均可回放

**第 6 周（Session / Skills / Extensions）**

- 见模块 A1+

**第 8–9 周（RAG，随模块 A2 与总课表第 15 周回填）**

- Native、LangChain、Mastra Retriever Adapter 通过同一 Contract Test
- 同一 Dataset 可比较 Native、LangChain 与 Mastra RAG 适配层

**第 13 周（Mastra Agent）**

- Pi、LangChain 补齐后四方通过同一契约测试
- 输出第一版 Framework Decision Matrix

**第 17 周（平台化）**

- 见模块 A3

**第 18 周（Tracing）**

- 补齐 Pi / LangChain Trace Adapter，五类 Runtime 事件映射统一 OTel Semantic Convention

**第 19 周（Eval）**

- Framework 可对比，所有框架对照使用同一输入、工具桩、随机种子策略与版本锁
- 结论包含 effect size 与置信区间；样本不足时明确标注不确定性
- 任一框架、Memory、RAG 或 Multi-Agent 能力可通过 feature flag 做消融
- Prompt 轻微改写和外部环境扰动不会造成未解释的质量断崖

**第 20 周（Security）**

- Skill / Extension 供应链：manifest、hash、签名校验与版本固定；未签名扩展不加载
- Dependency / Model / Prompt Provenance 与 SBOM
- Sandbox Escape、符号链接、DNS rebinding 与 egress 绕过攻击测试被阻断
- 审批疲劳、双人复核与 break-glass 流程

**第 24 周（毕业）**

- 任一框架 Adapter 关闭时，Native 基线、Trace、Eval 与 UI 仍能运行
- Pi Harness、LangGraph、LangChain、Mastra 的最终选型与退出策略报告

---

# 第三部分：附录 C——贯穿式对照实验与实验方法全集

三组贯穿式对照实验（第 1 组必做，第 2、3 组二选一，未选者以设计评估文档代替）：

1. Native Harness、Pi Agent Core、LangChain Adapter、Mastra Agent 运行同一个 Tool Calling Agent；
2. LangGraph 与 Mastra Workflow 运行同一个“商品上架 + 人工审批”流程；
3. Native、Pi、LangGraph、Mastra 输出统一事件流，并由同一 Dataset、Policy Engine、Trace Schema 与 Eval Gate 验收。

对照报告至少量化：实现复杂度、类型安全、恢复语义、事件完整性、延迟、成本、可观测性与退出成本。所有框架能力必须能通过 feature flag 关闭，以 Native Harness 作为消融基线。

实验方法要求（对应总课表第 19 周进阶档）：

- 配对样本 + Bootstrap 置信区间，报告 effect size，不只报告平均分
- 至少一次框架消融、一次 Tool / Memory 消融、一次 Prompt 扰动实验
- LLM Judge 有校准集与一致性监控；注意 Multiple Comparison 风险
- 所有对照使用同一输入、工具桩、随机种子策略与版本锁

---

# 第四部分：模型与训练基础轨道（F1–F6，选修）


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

# 第五部分：进阶扩展模块（E1–E4，选修）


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

# 第六部分：Staff 能力矩阵

## Staff 级要求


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

> 单人学习情境下，影响力维度以代理证据验收：两篇公开技术文章、30 分钟毕业答辩，以及至少一次公开的架构评审展示（社区分享或同伴评审）。

---

# 官方资料（进阶版相关）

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

## 备选 Harness 参考（Pi 不可用时替换教材，学习目标不变）

- Claude Agent SDK：https://docs.claude.com/en/api/agent-sdk
- OpenAI Agents SDK：https://developers.openai.com/api/docs/guides/agents
- OpenCode：https://github.com/sst/opencode

## A2A

- A2A 协议规范（早期演进中，按当期版本复核）：https://a2a-protocol.org/latest/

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

