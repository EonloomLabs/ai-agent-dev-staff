> ⚠️ **本文件已于 2026-07-31 归档。** 课程不再维护独立打卡表，进度以文档站进阶版各页面的验收标准为准。本文件保留作历史快照，不再更新。说明见 [归档区 README](./README.md)。

---

# AI Agent 工程师学习打卡表 · 进阶版（Senior / Staff）

> 配套文档站 [`/docs/advanced`](https://github.com/chuhemiao/ai-agent-dev-staff/tree/main/apps/docs/content/docs/advanced) 使用（正文唯一事实来源；旧版单文件 `COURSE-ADVANCED.md` 已于 2026-07-31 移入 [`docs/archive/`](./docs/archive/)）。前置要求：完成基础版主线（见 [`SYLLABUS-BASIC.md`](./SYLLABUS-BASIC.md)，约 10 周精简版）。
> 目标不变：在 Agent 开发工程师就业目标之上，建立 Senior / Staff 级差异化竞争力。
>
> **2026-07-21 修订**：基础版压缩为约 10 周精简主线后，LangGraph（原第 10–11 周）与 AG-UI 自定义前端（原第 23 周）整体迁移进阶版；Session / Compaction 深度实现、Eval 方法论全集、Security 完整攻击测试集也只在进阶版覆盖。模块字母因此重新编号，见 [ADR-001 Amendment](docs/decisions/ADR-001-framework-teaching-strategy.md)。

## 进度总览

- [ ] **A1** Pi Harness 源码精读与最小 Coding Agent（总课表第 5 周）
- [ ] **A2** Session / Compaction 深度实现 + Skills / Extensions 与 pi-adapter Session 映射（第 6 周进阶档）
- [ ] **A3** LangGraph 状态图、持久化与 HITL（第 10–11 周，原基础版内容整体迁移）
- [ ] **A4** LangChain 生态与 Framework Adapter（第 12 周，建议 2–3 天）
- [ ] **A5** Runtime 平台化全集与 framework exit drill（第 17 周全集）
- [ ] **A6** Multi-Agent 设计（第 21 周）
- [ ] **A7** A2A、远程 Agent 与平台互操作（第 22 周）
- [ ] **A8** AG-UI、流式协议与产品体验深度版（第 23 周，原基础版内容整体迁移）
- [ ] **A9** Agent 责任边界与合规（2026-07-31 新增，无前置依赖）
- [ ] **附录 B** 各周进阶档验收回填（含 Eval 方法论全集、Security 完整攻击测试集）
- [ ] **附录 C** 贯穿对照实验与实验方法
- [ ] **F 轨道** 模型基础 F1–F6（选修）
- [ ] **E 模块** E1–E4（选修）

---

## A1 · Pi Harness 架构与最小 Coding Agent
- [ ] 源码：阅读 Pi `packages/ai`、`packages/agent`、`packages/coding-agent` 的入口、状态和失败路径
- [ ] 代码：`pi-adapter` + 受控 read / search / edit / bash Coding Agent
- [ ] 测试：Native / Pi 共用 Tool、Policy、Dataset 与事件快照；注入模型 / 工具 / 取消 / 越权失败
- [ ] 文档：Pi 包边界、Event Mapping、权限边界与 Native 对照报告
- [ ] 验收：同一 Agent Definition 可经 Native / Pi 运行；Workspace 与 Secret 攻击测试通过

## A2 · Session / Compaction 深度实现 + Skills、Extensions 与 pi-adapter Session 映射

> 基础版第 6 周只教精简版 Context Assembly + 基本 Session Log；本模块补齐深度实现，是进阶版与基础版的核心分水岭之一。

- [ ] 代码：JSONL Session Store 深度实现——树形历史、branch、fork、resume、replay
- [ ] 代码：Compaction 与 branch summarization，含压缩保真度测试（事实 / 约束 / 来源 / 开放任务不丢失）
- [ ] 代码：Skill Registry + Extension Runtime + Pi headless RPC / JSON Demo
- [ ] 安全：Skill / Extension 版本、来源、信任等级、权限与 Secret 隔离
- [ ] 验收：Session Tree 可浏览、可 branch/fork/replay；压缩前后关键信息不丢失；未信任 Skill / Extension 无写权限；Extension 故障不破坏 Session Event Log

## A3 · LangGraph 状态图、持久化与 HITL

> 原总课表第 10–11 周内容，2026-07-21 起整体迁移进阶版，基础版不再教授。

- [ ] 代码：`langgraph-adapter` + 商品上架 Workflow（抓取→结构化→…→创建草稿），节点强类型、支持条件 / 并行
- [ ] 代码：Checkpointer + Approval Center（高风险前暂停 / Console 审批 / 恢复 / 重启续跑）
- [ ] 测试：节点可独立测试；副作用幂等 + replay / fork
- [ ] 验收：中间状态可查看；失败节点可单独重试；审批有超时且可审计；重启不丢任务；重放不重复副作用

## A4 · LangChain 生态与 Framework Adapter
- [ ] 代码：`langchain-adapter`，映射 Model / Message / Tool / Retriever / Runnable / Callback 到统一契约
- [ ] 测试：Native / LangChain 共用 Tool Runtime、Dataset、Eval Gate 与事件快照；升级兼容测试
- [ ] 文档：生态价值、类型反腐层、退出成本与“何时直接用原生 SDK”报告
- [ ] 回填：第 8–9 周 Retriever / RAG 三方 Adapter Contract Test
- [ ] 验收：同一 Definition 双 Runtime 运行；核心 packages 不导入 LangChain 类型

## A5 · Runtime 平台化全集
- [ ] 代码：Pi / LangGraph / LangChain Runtime Adapter 补齐五类 + Control / Data Plane + Capability Matrix
- [ ] 测试：capability / version negotiation + feature flag / fallback + framework exit drill
- [ ] 验收：五种 Runtime 可选；Adapter 能力不足显式失败；关闭任一 Adapter 后 Definition / Dataset / Trace / UI 不迁移

## A6 · Multi-Agent 设计
- [ ] 代码：日本电商运营多 Agent（Supervisor + 4 子 Agent），任选 LangGraph 或 Mastra 实现（另一框架交设计评估，可选双实现）
- [ ] 文档：Multi-Agent Cost / Quality 对比
- [ ] 测试：Context / Tool / Memory / Credential 隔离 + budget propagation + partial failure / bulkhead
- [ ] 验收：父子 Run 可追踪；递归委派受限；失败不耗尽全局预算；有量化收益否则回退单 Agent

## A7 · A2A、远程 Agent 与平台互操作
- [ ] 代码：发布远程研究 Agent，被 Mastra 与 LangGraph Agent 调用
- [ ] 测试：Task lifecycle / cancel / reconnect / duplicate callback / version mismatch / forged Agent Card
- [ ] 验收：内部工具不暴露；能力发现可信；远程 Task 幂等可恢复；Artifact 含来源并关联本地 Trace / Budget

## A8 · AG-UI、流式协议与产品体验深度版

> 原总课表第 23 周内容，2026-07-21 起整体迁移进阶版；基础版毕业项目改用简化 API / CLI 演示替代。

- [ ] 代码：`ag-ui-adapter` + snapshot / delta / cursor + steering / follow-up / cancel / approval + Session Tree UI
- [ ] 测试：断线 / 重复 / 乱序 / 敏感数据 / 键盘可访问性
- [ ] 验收：状态可重建；前端不依赖框架私有事件；长任务可恢复

## A9 · Agent 责任边界与合规

> 2026-07-31 新增模块，对标 microsoft/AI-For-Beginners 的 Responsible AI 一课，但全部落成可测试可审计的工程能力。无前置依赖，可随时插入。

- [ ] 代码：`DecisionRecord` 记录与聚合查询（决策、自主性等级、证据、策略命中、审批人、可逆性）
- [ ] 代码：可解释性 API，对 user / operator / auditor 三类受众输出不同粒度
- [ ] 代码：数据权利端点（导出 / 更正 / 删除），删除级联到摘要、向量、缓存、评测集
- [ ] 测试：级联删除的自动化验证（删除后检索为空）
- [ ] 测试：偏见分组对照测试集，至少三类分组，进 CI 有基线
- [ ] 文档：RACI 责任矩阵、自主性分级表、高风险场景与人工介入要求
- [ ] 文档：模拟听证会三轮问答记录（用户 / 运营主管 / 外部审计）
- [ ] 验收：决策可追溯到当时生效的 Prompt 版本、策略版本与 Agent 版本

## 附录 B · 各周进阶档验收回填

> Eval 方法论全集与 Security 完整攻击测试集只在这里覆盖，基础版第 18–20 周只保留精简版。

- [ ] 第 2 周：双 Provider Contract Test + 事件快照 + 配对基准报告
- [ ] 第 3 周：网络隔离 / 进程树清理 / Tool Description 投毒测试
- [ ] 第 4 周：Hook 顺序 / 取消传播契约测试；Validator 全路径可回放
- [ ] 第 8–9 周：Retriever / RAG 三方 Adapter 对照（随 A4 与第 15 周回填）
- [ ] 第 13 周：四方配对 + Framework Decision Matrix
- [ ] 第 18 周：Pi / LangGraph / LangChain Trace Adapter，五类 Runtime 映射统一 OTel
- [ ] 第 19 周：Eval 方法论全集——框架配对 + 消融 + Prompt 扰动 + effect size / 置信区间
- [ ] 第 20 周：Security 完整攻击测试集——供应链签名 / SBOM / DNS rebinding / break-glass
- [ ] 第 24 周：Adapter 关闭演练 + 五框架选型与退出策略报告

## 附录 C · 对照实验
- [ ] 实验 1（必做）：Native / Pi / LangChain / Mastra 四方 Tool Calling Agent 配对
- [ ] 实验 2 或 3（二选一）：LangGraph vs Mastra Workflow 恢复语义 / 统一事件流全链路验收
- [ ] 报告：实现复杂度、类型安全、恢复语义、事件完整性、延迟、成本、可观测性、退出成本

## F 轨道（选修）

### F1 数学与机器学习最小基础（可选）
- [ ] 笔记：线代 / 概率 / 梯度下降 / 过拟合 / 评估指标
- [ ] 实验：逻辑回归完成一次“训练—评估—调参”闭环

### F2 深度学习与 Transformer 机制
- [ ] 笔记：注意力（Q/K/V）、多头、位置编码、tokenization、KV Cache
- [ ] 实验：从零实现极简注意力 / 单层 Transformer

### F3 语言模型、主流架构与推理行为
- [ ] 笔记：base / instruct / reasoning、采样参数、幻觉来源、context rot
- [ ] 实验：三类模型 + 不同采样参数对比报告

### F4 微调与参数高效方法（PEFT）
- [ ] 实验：LoRA / QLoRA 微调小模型 + vLLM 部署 + 前后指标与成本对比

### F5 对齐与偏好优化（RLHF / DPO）
- [ ] 实验：DPO 偏好对齐 + “Prompt / 规则能否达成同样目标”的边界结论

### F6 多模态基础
- [ ] 实验：文搜图 / 图生文最小闭环，封装为 Agent 可调用工具

## E 模块（选修）

### E1 模型定制与微调服务
- [ ] F4 LoRA 模型注册为 Provider；大模型 vs 微调小模型三方对比；走同一 Eval Gate

### E2 推理模型、模型路由与成本 / 延迟优化
- [ ] Model Router + 语义缓存；路由前后成本 / 延迟 / 质量对比；可配置 / 可回退

### E3 多模态 Agent 与 VLM
- [ ] 商品图片规格抽取（VLM）+ 文搜图检索 + 图文生成（仅草稿 + 审批）

### E4 结构化数据 Agent（Text-to-SQL）
- [ ] 三阶段 NL2SQL + Schema 剪枝 + 只读 / 行列级权限；50–100 条评测集（含拒答）

---

## 进阶作品集打卡

- [ ] Native / Pi Coding Agent + Session Tree + Compaction 保真报告
- [ ] Native / Pi / LangChain / Mastra 四方 Tool Agent 配对实验报告
- [ ] LangGraph / Mastra Workflow 恢复、故障与退出报告
- [ ] Tool / Sandbox / Skill / Extension / MCP 供应链安全文档
- [ ] Eval 方法报告（配对 / 消融 / Prompt 敏感性 / 置信区间）
- [ ] Multi-Agent Cost / Quality 对比
- [ ] AG-UI 深度版产品体验 Demo
- [ ] 文章《Harness-first：从 Pi 内核到 Mastra Agent OS》
- [ ] （选修）LoRA 微调决策报告 / 模型路由实测报告 / Text-to-SQL Eval 报告
