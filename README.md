# AI Agent 工程师完整课程（基础版 + 进阶版）

> **北极星准则：帮助学习者找到并胜任一份 AI Agent 开发工程师的工作。** 所有内容、验收与取舍都服务于这个目标。

课程分为两册，可独立交付与购买。**文档站是唯一事实来源**（2026-07-31 起）：

| 册 | 定位 | 源文件 | 站点路径 |
| --- | --- | --- | --- |
| **基础版** | 就业上岗：约 10 周精简主线，完成可演示、可部署的 Agent OS 与求职作品集 | [`apps/docs/content/docs/basic/`](./apps/docs/content/docs/basic/) | `/docs/basic` |
| **进阶版** | Senior / Staff 竞争力：Pi 源码精读、LangGraph 状态编排、LangChain Adapter、多框架配对与 exit drill、Runtime 平台化、Multi-Agent、A2A、AG-UI 深度版、责任与合规，附选修 F / E 轨道 | [`apps/docs/content/docs/advanced/`](./apps/docs/content/docs/advanced/) | `/docs/advanced` |

课程不再维护独立打卡表，学习进度以各页面的验收标准为准。旧的单文件 `COURSE-BASIC.md`、`COURSE-ADVANCED.md`、`SYLLABUS*.md` 全部移入 [`docs/archive/`](./docs/archive/)，只作历史快照，不再更新。要改课程，改站点的 MDX。

以下两份为独立产品，服务不同目标与读者，不属于上述就业主线。根目录的 `COURSE-HOOK.md` / `COURSE-GENERAL.md` 是**内部制作手稿**（写作/起号素材，不部署），对外发布的完整版本在文档站 `/docs/hook`、`/docs/general`，与基础版/进阶版同级展示：

| 产品 | 定位 | 内部手稿（不部署） | 对外页面 |
| --- | --- | --- | --- |
| **小白科普版** | 写给完全不懂技术的人，10 分钟看懂 AI 和 AI Agent | [COURSE-HOOK.md](./COURSE-HOOK.md) | `/docs/hook` |
| **超级普通版** | 非程序员岗位（产品/运营/设计/财务等）AI 实战手册，只讲会用不讲原理 | [COURSE-GENERAL.md](./COURSE-GENERAL.md) | `/docs/general` |

## 主线架构

原生模型协议 → Native Agent Harness → RAG → Mastra Agent OS → Production（基础版主线，不含 LangGraph/AG-UI 深度实现）

毕业项目：**Agent OS（Agent Platform）**——两册共建同一个项目，但不再共用同一条 24 周时间轴。基础版交付可上线的精简形态（Native / Mastra 双 Runtime），进阶版升级为五 Runtime 多框架平台（含 Pi / LangGraph / LangChain）并补齐生产级治理与自定义 AG-UI 前端。

## 24 周总课表归属（内容基准，不代表基础版实际学习周期）

24 周编号仍是两册内容对照的基准坐标，但**基础版不再要求 24 周／19 周实际学习时间**——原属于基础版的 LangGraph、AG-UI 深度前端已整体迁移进阶版；Session/Compaction、RAG 评测、Eval、Security 四周保留精简版本，深度全集只在进阶版。基础版按下方"精简学习节奏"合并学习。

| 周次 | 内容 | 归属 |
| --- | --- | --- |
| 1–4 | 工程基线、Model Gateway、Tool / Sandbox Runtime、Native Harness | 基础版 |
| 5 | Pi Harness 源码精读与最小 Coding Agent | 进阶版 A1 |
| 6 | Session / Compaction / Prompt Registry（基础版精简版；JSONL 树 / branch / fork / replay / 压缩保真度全集 + Skills / Extensions → 进阶版 A2） | 双册（基础版精简） |
| 7–9 | RAG 管道、检索、生成与引用（基础版精简版；四层评测方法论 / 统计显著性全集 → 进阶版附录 C） | 双册（基础版精简） |
| 10–11 | LangGraph 状态图、Checkpoint 与 HITL | 进阶版 A3（原基础版内容整体迁移，基础版不再教授） |
| 12 | LangChain 生态 Adapter | 进阶版 A4 |
| 13–15 | Mastra Agent / Workflow / Memory / MCP / Server | 基础版 |
| 16 | 事件驱动异步 Agent | 基础版 |
| 17 | Runtime 平台化（基础版最小实现，仅 Native / Mastra 双 Adapter；五 Runtime 全集与 exit drill → 进阶版 A5） | 双册 |
| 18–19 | Tracing 与 Eval（基础版仅基本追踪 + 自动化回归测试；四层 Eval Center / 消融 / 置信区间全集 → 进阶版附录 B / C） | 双册（基础版精简） |
| 20 | Security（基础版仅基本权限沙箱与输入校验；完整攻击测试集与供应链治理 → 进阶版附录 B） | 双册（基础版精简） |
| 21–22 | Multi-Agent、A2A 与平台互操作 | 进阶版 A6 / A7 |
| 23 | AG-UI、流式协议与产品体验 | 进阶版 A8（原基础版内容整体迁移，基础版不再要求自定义前端） |
| 24 | 生产部署、压测与毕业答辩（基础版用简化 API / CLI 演示替代自定义 AG-UI 前端） | 基础版 |
| F1–F6 / E1–E4 | 模型基础轨道 / 扩展模块（微调、路由、多模态、Text-to-SQL） | 进阶版选修 |

## 基础版精简学习节奏（约 10 周）

基础版学习者不按 24 周编号逐周学习，而是按下表合并、加速：

| 精简周次 | 对应 24 周编号 | 内容 |
| --- | --- | --- |
| 第 1 周 | 第 1 周 | 工程基线 |
| 第 2 周 | 第 2 周 | Model Gateway |
| 第 3 周 | 第 3 周 | Tool Runtime、Sandbox 与 Permission |
| 第 4 周 | 第 4 周 | Native Agent Harness 与事件协议 |
| 第 5 周 | 第 6、7 周 | Session / Context 精简版 + RAG 数据管道 |
| 第 6 周 | 第 8、9 周 | 检索系统 + RAG 生成与引用（评测精简版） |
| 第 7 周 | 第 13、14 周 | Mastra Agent / Tool / Workspace + Workflow / Durable |
| 第 8 周 | 第 15、16 周 | Mastra Memory / RAG / MCP / Server + 事件驱动异步 Agent |
| 第 9 周 | 第 17–20 周 | Runtime 平台化最小实现 + 可观测性 / Eval / Security 基线（均为精简版） |
| 第 10 周 | 第 24 周 | 部署、压测与毕业答辩 |

## 验收分档约定

- **核心档**：证明机制正确的教学级验收（可运行、有测试、可演示），基础版毕业标准；相比修订前范围更窄，只保留找工作面试高频考察的最小必要能力。
- **进阶档**：生产级验收（多框架配对、LangGraph 状态编排、故障注入全集、供应链安全、AG-UI 自定义前端、exit drill），进阶版完成并回填。
- 评测门禁采用“相对基线”制：安全底线按绝对值执行，数值型指标以“相对已冻结基线不回归”为准。

## 设计决策

- [ADR-001：AI Agent 框架教学策略](docs/decisions/ADR-001-framework-teaching-strategy.md)
- [课程优化路线图（对标 microsoft/AI-For-Beginners）](docs/COURSE-ROADMAP.md)

## 仓库结构（Monorepo）

本仓库以 pnpm workspaces + Turborepo 管理：

```text
apps/
  docs/                     # Fumadocs + Next.js 文档站，四条课程线的导航与概览页
packages/
  contracts/                # 框架无关核心类型：AgentDefinition/ModelRequest.../AgentEvent/SessionEvent/PolicyDecision/EvalCase（ADR-001 稳定内核）
  tool-runtime/              # 第3周：Tool Registry、Permission Gate、Sandbox 超时执行
  harness-native/            # 第4周：Native Agent Loop（observe-think-act）参考实现
  harness-pi/                # 第5-6周：Pi（@earendil-works/pi-agent-core）事件适配器
  rag-kit/                   # 第7-9周：内存向量库与余弦相似度检索
  adapter-langgraph/         # 第10-11周（进阶版 A3，基础版不再教授）：LangGraph.js StateGraph 适配
  adapter-langchain/         # 第12周（进阶版 A4）：LangChain.js 工具/消息 Anti-Corruption Layer
  adapter-mastra/            # 第13-15周：Mastra Agent OS 主实现适配
  eval-kit/                  # 第18-19周：统一 EvalCase/EvalResult 对照实验工具
```

技术栈：TS-only（全仓 TypeScript），pnpm workspaces + Turborepo。语言与 LangGraph/LangChain 用 JS 版本、Mastra 用 `@mastra/core`（不是 CLI 包 `mastra`）、Pi 用 `@earendil-works/pi-ai` / `@earendil-works/pi-agent-core`（注意：npm 上无 scope 的 `pi-ai` / `pi-agent-core` 是无关的占位包，不要误装）。每个包都已验证 `pnpm typecheck` / `pnpm test` 通过，`adapter-*` 与 `harness-pi` 都在跑真实的 LangGraph / LangChain / Mastra / Pi 依赖，只是还不需要真实模型 API Key（工具执行走 `@agent-os/tool-runtime`，模型调用点留给对应周次的课程练习去接真实 Provider）。

```bash
pnpm install
pnpm docs:dev      # 启动文档站开发服务器
pnpm docs:build    # 构建文档站
pnpm build         # 通过 turbo 跑全仓 build（含所有 packages 的 typecheck）
pnpm test          # 跑全仓测试
```

文档站共 29 个页面，四条产品线同级展示：

```text
/docs                       总览与选课判断
/docs/hook                  小白科普版（单页）
/docs/general               超级普通版（单页）
/docs/basic                 基础版导读
  /docs/basic/week-01..10   逐周页面
/docs/advanced              进阶版导读与选模块建议
  /docs/advanced/a1..a9     主线模块（A9 责任与合规为 2026-07-31 新增）
  /docs/advanced/appendix-b 各周进阶档验收清单
  /docs/advanced/appendix-c 对照实验与实验方法全集
  /docs/advanced/track-f    模型与训练基础（选修）
  /docs/advanced/track-e    进阶扩展模块（选修）
  /docs/advanced/staff-matrix  Staff 能力矩阵
```

基础版和进阶版的每一页都采用统一教学模板：

```text
学前自测 → 学习目标 → 课程内容 → 实施任务 → 动手挑战
        → 验收标准 → 学后自测 → 作业 → 面试考点 → 复习与延伸
```

模板参考 [microsoft/AI-For-Beginners](https://github.com/microsoft/AI-For-Beginners) 的单课结构，并按就业导向加了**面试考点**一段。对标分析与分期路线图见[课程优化路线图](docs/COURSE-ROADMAP.md)。

超级普通版和小白科普版页面是完整对外内容，不含内部手稿标注；根目录同名 `.md` 文件是内部编辑手稿（写作与起号素材），只保留在项目目录中，不会被这个文档站部署出去。
