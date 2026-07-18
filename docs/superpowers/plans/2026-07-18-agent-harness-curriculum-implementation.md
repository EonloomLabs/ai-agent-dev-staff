# Agent Harness 课程强化实施计划

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan.

**Goal:** 将课程改造成以 Harness-first 为主线、Mastra 与 Pi 双核心、LangGraph 与 LangChain 分工清晰的 24 周高级 AI Agent 工程课程。

**Architecture:** `README.md` 作为完整课程正文，`SYLLABUS.md` 作为逐周执行清单，ADR 记录框架选择和迁移边界。本次只调整课程与决策文档，不引入业务代码或拆分现有目录。

**Tech Stack:** Markdown、Git、`rg`、Shell 校验命令。

---

## 全局约束

- 保留 24 周课程长度与 Senior/Staff 目标。
- Pi 主讲 Agent Harness、会话与上下文工程；Mastra 主讲产品化 Agent OS。
- LangGraph 只承担持久状态图和人工中断；LangChain 只承担生态适配。
- 框架实验必须连接到统一事件、状态、工具和评测契约，避免四套互不兼容的项目。
- Mastra Beta 能力只作为实验或观察项，不成为不可替换的架构依赖。
- 所有章节必须有可验收产物，README 与 SYLLABUS 的周次、标题和交付物保持一致。

### Task 1：记录框架教学策略 ADR

**Files:**
- Create: `docs/decisions/ADR-001-framework-teaching-strategy.md`
- Reference: `docs/superpowers/specs/2026-07-18-agent-harness-curriculum-design.md`

**Step 1: 编写决策背景与状态**

写明日期、Accepted 状态、课程受众、框架快速演化造成的教学风险，以及为何需要稳定内核与可替换适配器。

**Step 2: 写明四个框架的职责边界**

- Pi：Harness 参考实现、事件循环、Session、Compaction、Skills、Extensions、RPC/JSON。
- Mastra：Agent/Tool、Workflow、Memory、Workspace、异步任务、服务化与部署。
- LangGraph：显式持久状态图、Interrupt、恢复与回放。
- LangChain：Model/Retriever/Tool 生态适配。

**Step 3: 记录备选方案与后果**

比较 Mastra-only、Pi-only/Native-only、四框架平均用力三类方案，说明已选方案的迁移成本、教学收益和复审触发条件。

**Step 4: 校验 ADR**

Run: `rg -n '^#|^## ' docs/decisions/ADR-001-framework-teaching-strategy.md`

Expected: 包含 Status、Context、Decision、Alternatives、Consequences、Review Triggers、References。

Run: `git diff --check`

Expected: 无输出，退出码为 0。

### Task 2：重写 README 的课程定位与系统架构

**Files:**
- Modify: `README.md`
- Reference: `docs/decisions/ADR-001-framework-teaching-strategy.md`

**Step 1: 将课程主线改为 Harness-first**

把原有“原生模型 API → LangChain / LangGraph → Mastra”改为“原生协议 → Pi/Harness → LangGraph 专项 → LangChain 适配 → Mastra Agent OS → 生产系统”。

**Step 2: 增加五层课程架构**

明确 Model Gateway、Agent Harness、Durable Orchestration、Agent OS、Product & Operations 五层及其稳定契约。

**Step 3: 增加框架选择矩阵**

列出各框架的课程角色、主讲内容、刻意不主讲内容、退出成本和生产适用场景，并链接 ADR。

**Step 4: 更新参考项目结构**

纳入 Context Engine、Session Store、Skill Registry、Extension Runtime、Sandbox Runtime、Pi Adapter、AG-UI Adapter；保留可替换边界。

**Step 5: 校验定位变化**

Run: `rg -n 'Harness-first|Pi|Mastra|LangGraph|LangChain|ADR-001' README.md | head -80`

Expected: 新主线、双核心和 ADR 链接都可见；旧主线不再作为课程总纲。

### Task 3：重排 README 第 1–17 周

**Files:**
- Modify: `README.md`

**Step 1: 强化第 1–4 周原生基础**

- W1：建立基线、威胁模型和统一事件词汇。
- W2：模型网关、能力发现、流式协议、成本与延迟。
- W3：工具运行时、Schema、沙箱、权限与审批。
- W4：原生 Harness、生命周期事件、Hook 与验证闭环。

**Step 2: 新增第 5–6 周 Pi 主线**

- W5：阅读 Pi 包边界与事件循环，构建最小 Coding Agent。
- W6：Session Tree、JSONL、Compaction、Context Transform、Skills、Extensions、RPC/JSON。

**Step 3: 保持第 7–9 周 RAG 框架中立**

继续覆盖检索、重排、图/结构化 RAG 与评测，但通过统一 Retriever 契约连接框架。

**Step 4: 明确第 10–12 周专项分工**

- W10–11：LangGraph 的状态图、Checkpoint、Interrupt、恢复与回放。
- W12：LangChain 的 Model/Retriever/Tool 适配和迁移测试。

**Step 5: 重写第 13–15 周 Mastra 主线**

- W13：Agent、Tool、Workspace 与统一契约。
- W14：Workflow、Durable Execution、异步任务与信号。
- W15：Memory、RAG、MCP、服务化、评测和部署边界。

**Step 6: 调整第 16–17 周生产运行时**

- W16：事件驱动异步 Agent、队列、幂等和恢复。
- W17：多租户运行时、适配器、策略平面和资源治理。

**Step 7: 校验周次唯一性**

Run: `rg '^## 第 [0-9]+ 周' README.md`

Expected: 第 1–24 周各出现一次，顺序连续。

### Task 4：强化 README 第 18–24 周及全局验收

**Files:**
- Modify: `README.md`

**Step 1: 连接可观测性与统一事件协议**

第 18 周增加 Pi/Mastra/LangGraph trace adapter、OTel span 映射、Session/Run/Step 关联。

**Step 2: 强化评测方法论**

第 19 周加入配对对照、消融实验、置信区间、显著性、Prompt 敏感性、模拟与回归门禁。

**Step 3: 扩大安全模型**

第 20 周加入工具投毒、MCP 不可信元数据、沙箱逃逸、Skill/Extension 供应链、凭据和审批审计。

**Step 4: 完成协议与产品层**

- W21：多 Agent 拓扑、预算和失败隔离。
- W22：A2A 能力发现、任务生命周期与跨系统互操作。
- W23：AG-UI snapshot/delta、steering、resume 和人机协作。
- W24：部署、SLO、容量、灾备和架构答辩。

**Step 5: 同步里程碑与作品集**

更新阶段成果、固定要求、能力矩阵、毕业项目和官方参考，确保 Pi/Mastra 双主线贯穿。

### Task 5：同步 SYLLABUS 执行清单

**Files:**
- Modify: `SYLLABUS.md`
- Reference: `README.md`

**Step 1: 同步 24 周标题与交付物**

逐周对齐 README，尤其是 W5–6 Pi、W12 LangChain、W13–15 Mastra、W23 AG-UI。

**Step 2: 更新阶段验收与作品集**

加入 Harness、Session/Compaction、框架适配对照、Mastra Agent OS、统一评测和生产运维证据。

**Step 3: 校验清单完整性**

Run: `rg '^## 第 [0-9]+ 周' SYLLABUS.md`

Expected: 第 1–24 周各出现一次，顺序连续。

### Task 6：全局一致性与链接校验

**Files:**
- Verify: `README.md`
- Verify: `SYLLABUS.md`
- Verify: `docs/decisions/ADR-001-framework-teaching-strategy.md`
- Verify: `docs/superpowers/specs/2026-07-18-agent-harness-curriculum-design.md`

**Step 1: 比较两份课程周标题**

Run: `diff <(rg '^## 第 [0-9]+ 周' README.md) <(rg '^## 第 [0-9]+ 周' SYLLABUS.md)`

Expected: 无差异。

**Step 2: 检查框架教学配额**

Run: `rg -n 'Pi|Mastra|LangGraph|LangChain|AG-UI' README.md SYLLABUS.md docs/decisions/ADR-001-framework-teaching-strategy.md`

Expected: 四框架和 AG-UI 都有明确位置，Pi/Mastra 为核心，其他为专项。

**Step 3: 检查内部链接与 Markdown 质量**

Run: `test -f docs/decisions/ADR-001-framework-teaching-strategy.md && test -f docs/superpowers/specs/2026-07-18-agent-harness-curriculum-design.md`

Expected: 退出码为 0。

Run: `git diff --check`

Expected: 无输出，退出码为 0。

**Step 4: 检查遗留占位文本**

Run: `rg -n 'TODO|TBD|待补充|待定' README.md SYLLABUS.md docs/decisions docs/superpowers/plans || true`

Expected: 无本次新增的占位文本。

**Step 5: 审阅最终差异**

Run: `git diff --stat && git diff -- README.md SYLLABUS.md docs/decisions/ADR-001-framework-teaching-strategy.md`

Expected: 变更只覆盖已批准的课程强化范围，无意外文件修改。
