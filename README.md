# AI Agent 工程师完整课程（程序员基础版 + 程序员进阶版）

> **北极星准则：帮助学习者找到并胜任一份 AI Agent 开发工程师的工作。** 所有内容、验收与取舍都服务于这个目标。

[English README](./README.en.md) · 课程正文为中文

课程分为两册。**文档站是唯一事实来源**（2026-07-31 起）：

| 册 | 定位 | 源文件 | 站点路径 |
| --- | --- | --- | --- |
| **程序员基础版** | 就业上岗：约 10 周精简主线，完成可演示、可部署的 Agent OS 与求职作品集 | [`apps/docs/content/docs/basic/`](./apps/docs/content/docs/basic/) | `/docs/basic` |
| **程序员进阶版** | Senior / Staff 竞争力：Pi 源码精读、LangGraph 状态编排、LangChain Adapter、多框架配对与 exit drill、Runtime 平台化、Multi-Agent、A2A、AG-UI 深度版、责任与合规、Agno 跨语言 Runtime，附选修 F / E 轨道 | [`apps/docs/content/docs/advanced/`](./apps/docs/content/docs/advanced/) | `/docs/advanced` |

课程不再维护独立打卡表，学习进度以各页面的验收标准为准。旧的单文件 `COURSE-BASIC.md`、`COURSE-ADVANCED.md`、`SYLLABUS*.md` 全部移入 [`docs/archive/`](./docs/archive/)，只作历史快照，不再更新。要改课程，改站点的 MDX。

以下两份为独立产品，服务不同目标与读者，不属于上述就业主线。根目录的 `COURSE-HOOK.md` / `COURSE-GENERAL.md` 是**内部制作手稿**（写作/起号素材，不部署），对外发布的完整版本在文档站 `/docs/hook`、`/docs/general`，与程序员基础版/程序员进阶版同级展示：

| 产品 | 定位 | 内部手稿（不部署） | 对外页面 |
| --- | --- | --- | --- |
| **小白科普版** | 写给完全不懂技术的人，12 节小课看懂 AI 和 AI Agent，约一小时 | [COURSE-HOOK.md](./COURSE-HOOK.md) | `/docs/hook` |
| **超级普通版** | 非程序员岗位（产品/运营/设计/财务等）AI 实战手册，只讲会用不讲原理 | [COURSE-GENERAL.md](./COURSE-GENERAL.md) | `/docs/general` |

## 主线架构

原生模型协议 → Native Agent Harness → RAG → Mastra Agent OS → Production（程序员基础版主线，不含 LangGraph/AG-UI 深度实现）

毕业项目：**Agent OS（Agent Platform）**——两册共建同一个项目，但不再共用同一条 24 周时间轴。程序员基础版交付可上线的精简形态（Native / Mastra 双 Runtime），程序员进阶版升级为六 Runtime 多框架平台（Native / Pi / LangChain / LangGraph / Mastra 五个同进程 TypeScript，加上 Agno 这一个跨语言跨进程）并补齐生产级治理与自定义 AG-UI 前端。

## 24 周总课表归属（内容基准，不代表程序员基础版实际学习周期）

24 周编号仍是两册内容对照的基准坐标，但**程序员基础版不再要求 24 周／19 周实际学习时间**——原属于程序员基础版的 LangGraph、AG-UI 深度前端已整体迁移程序员进阶版；Session/Compaction、RAG 评测、Eval、Security 四周保留精简版本，深度全集只在程序员进阶版。程序员基础版按下方"精简学习节奏"合并学习。

| 周次 | 内容 | 归属 |
| --- | --- | --- |
| 1–4 | 工程基线、Model Gateway、Tool / Sandbox Runtime、Native Harness | 程序员基础版 |
| 5 | Pi Harness 源码精读与最小 Coding Agent | 程序员进阶版 A1 |
| 6 | Session / Compaction / Prompt Registry（程序员基础版精简版；JSONL 树 / branch / fork / replay / 压缩保真度全集 + Skills / Extensions → 程序员进阶版 A2） | 双册（程序员基础版精简） |
| 7–9 | RAG 管道、检索、生成与引用（程序员基础版精简版；四层评测方法论 / 统计显著性全集 → 程序员进阶版附录 C） | 双册（程序员基础版精简） |
| 10–11 | LangGraph 状态图、Checkpoint 与 HITL | 程序员进阶版 A3（原程序员基础版内容整体迁移，程序员基础版不再教授） |
| 12 | LangChain 生态 Adapter | 程序员进阶版 A4 |
| 13–15 | Mastra Agent / Workflow / Memory / MCP / Server | 程序员基础版 |
| 16 | 事件驱动异步 Agent | 程序员基础版 |
| 17 | Runtime 平台化（程序员基础版最小实现，仅 Native / Mastra 双 Adapter；五个同进程 Adapter 全集与 exit drill → 程序员进阶版 A5，第六个跨语言 Runtime → A10） | 双册 |
| 18–19 | Tracing 与 Eval（程序员基础版仅基本追踪 + 自动化回归测试；四层 Eval Center / 消融 / 置信区间全集 → 程序员进阶版附录 B / C） | 双册（程序员基础版精简） |
| 20 | Security（程序员基础版仅基本权限沙箱与输入校验；完整攻击测试集与供应链治理 → 程序员进阶版附录 B） | 双册（程序员基础版精简） |
| 21–22 | Multi-Agent、A2A 与平台互操作 | 程序员进阶版 A6 / A7 |
| 23 | AG-UI、流式协议与产品体验 | 程序员进阶版 A8（原程序员基础版内容整体迁移，程序员基础版不再要求自定义前端） |
| 24 | 生产部署、压测与毕业答辩（程序员基础版用简化 API / CLI 演示替代自定义 AG-UI 前端） | 程序员基础版 |
| F1–F6 / E1–E4 | 模型基础轨道 / 扩展模块（微调、路由、多模态、Text-to-SQL） | 程序员进阶版选修 |

## 程序员基础版精简学习节奏（约 10 周）

程序员基础版学习者不按 24 周编号逐周学习，而是按下表合并、加速：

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

- **核心档**：证明机制正确的教学级验收（可运行、有测试、可演示），程序员基础版毕业标准；相比修订前范围更窄，只保留找工作面试高频考察的最小必要能力。
- **进阶档**：生产级验收（多框架配对、LangGraph 状态编排、故障注入全集、供应链安全、AG-UI 自定义前端、exit drill），程序员进阶版完成并回填。
- 评测门禁采用“相对基线”制：安全底线按绝对值执行，数值型指标以“相对已冻结基线不回归”为准。

## 社区与交付

**答疑走会员群**，不走 GitHub Discussions。仓库保持 private，Discussions 只有协作者可见，实际用途是维护者之间的课程内容讨论（模板见 [.github/DISCUSSIONS.md](./.github/DISCUSSIONS.md)）。

**文字内容全部免费公开**，收费产品是视频，以 YouTube 私有链接在会员群分发。规划见 [docs/VIDEO-PLAN.md](./docs/VIDEO-PLAN.md)。

## 设计决策

- [ADR-001：AI Agent 框架教学策略](docs/decisions/ADR-001-framework-teaching-strategy.md)
- [ADR-002：跨语言 Runtime 的教学定位（Agno / AgentOS）](docs/decisions/ADR-002-cross-language-runtime.md)
- [课程优化路线图（对标 microsoft/AI-For-Beginners）](docs/COURSE-ROADMAP.md)
- [视频规划](docs/VIDEO-PLAN.md)：文字免费公开，视频是收费产品，两者怎么分工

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
  adapter-langgraph/         # 第10-11周（程序员进阶版 A3，程序员基础版不再教授）：LangGraph.js StateGraph 适配
  adapter-langchain/         # 第12周（程序员进阶版 A4）：LangChain.js 工具/消息 Anti-Corruption Layer
  adapter-mastra/            # 第13-15周：Mastra Agent OS 主实现适配
  runtime-agno/              # 进阶版 A10：跨进程跨语言 Runtime，A2A 客户端 + 事件映射 + 策略覆盖率
  eval-kit/                  # 第18-19周：统一 EvalCase/EvalResult 对照实验工具
services/
  agno-os/                   # 进阶版 A10 的 Python 侧：最小 AgentOS 服务（唯一的非 TS 目录，不进 workspace）
```

技术栈：packages 与 apps 全部 TypeScript，pnpm workspaces + Turborepo。唯一例外是 `services/agno-os/`（Python），它不在 pnpm workspace 里，也不进 `pnpm test` / `pnpm typecheck`，理由见 [ADR-002](docs/decisions/ADR-002-cross-language-runtime.md)。它有一条独立的语法校验 `pnpm agno:check`。语言与 LangGraph/LangChain 用 JS 版本、Mastra 用 `@mastra/core`（不是 CLI 包 `mastra`）、Pi 用 `@earendil-works/pi-ai` / `@earendil-works/pi-agent-core`（注意：npm 上无 scope 的 `pi-ai` / `pi-agent-core` 是无关的占位包，不要误装）。每个包都已验证 `pnpm typecheck` / `pnpm test` 通过，`adapter-*` 与 `harness-pi` 都在跑真实的 LangGraph / LangChain / Mastra / Pi 依赖，只是还不需要真实模型 API Key（工具执行走 `@agent-os/tool-runtime`，模型调用点留给对应周次的课程练习去接真实 Provider）。

```bash
pnpm install
pnpm docs:dev      # 启动文档站开发服务器
pnpm docs:build    # 构建文档站
pnpm build         # 通过 turbo 跑全仓 build（含所有 packages 的 typecheck）
pnpm test          # 跑全仓测试（不含 examples）
pnpm agno:check    # services/agno-os 的 Python 语法校验（不含依赖与运行期）
```

**关于 CI**：本仓库目前**没有接任何 CI**（`.github/` 下只有 Discussion 模板，无 `workflows/`）。上面这些命令需要在本地跑。文档里出现的「不进 CI」是给将来接 CI 时的约束，不是对现状的描述。

## 起手代码仓（examples/）

对标 AI-For-Beginners 的 notebook，形式是**测试即规格**：跑测试看红灯，实现到绿灯即通关。测试文件就是那一周的验收标准。

| 目录 | 周次 | 测试数 |
| --- | --- | --- |
| `examples/week-03/` | 第 3 周 · Tool Runtime | 26 |
| `examples/week-04/` | 第 4 周 · Agent Harness | 19 |
| `examples/week-05/` | 第 5 周 · RAG 数据管道 | 25 |
| `examples/week-06/` | 第 6 周 · 检索系统 | 24 |
| `examples/week-09/` | 第 9 周 · 平台化 | 30 |

```bash
pnpm --filter @agent-os/example-week-03 test   # 起手，预期全红
pnpm examples:test:solution                    # 参考解，必须全绿
```

`examples/` **不参与**根目录的 `pnpm test` 和 `pnpm typecheck`：起手代码本来就该是红的，让它进主测试会让整个仓库长期处于失败状态。每个例子的 `src/` 是 stub、`solution/` 是参考解，测试通过 `#impl` 别名切换，同一份规格两边都能跑——`solution` 全绿是这套规格可满足的证明。详见 [examples/README.md](./examples/README.md)。

文档站共 54 个页面，四条产品线全部按课 / 按模块拆页：

```text
/docs                          总览与选课判断
/docs/hook                     小白科普版导读
  /docs/hook/lesson-01..12     12 节小课（认知 → 边界 → Agent → 判断 → 动手）
/docs/general                  超级普通版导读 + 提示词公式
  /docs/general/common         人人必会 18 场景
  /docs/general/{8 个岗位}      product / operation / design / finance
                               sales / service / hr / admin，各 18 场景
  /docs/general/workflow       把单次提问串成流程
  /docs/general/checklist      交付前自查清单
/docs/basic                    程序员基础版导读
  /docs/basic/week-01..10      逐周页面
/docs/advanced                 程序员进阶版导读与选模块建议
  /docs/advanced/a1..a10       主线模块（A9 责任与合规、A10 跨语言 Runtime 为新增）
  /docs/advanced/appendix-b    各周进阶档验收清单
  /docs/advanced/appendix-c    对照实验与实验方法全集
  /docs/advanced/track-f       模型与训练基础（选修）
  /docs/advanced/track-e       进阶扩展模块（选修）
  /docs/advanced/staff-matrix  Staff 能力矩阵
/docs/portfolio                作品集与结业自查
```

**程序员基础版和程序员进阶版**每页采用统一教学模板：

```text
学前自测 → 学习目标 → 课程内容 → 实施任务 → 动手挑战
        → 验收标准 → 学后自测 → 作业 → 面试考点 → 复习与延伸
```

模板参考 [microsoft/AI-For-Beginners](https://github.com/microsoft/AI-For-Beginners) 的单课结构，并按就业导向加了**面试考点**一段。全站另有 22 张内联 SVG 架构图（对标 AFB 的 sketchnote），程序员基础版 8 张、程序员进阶版 7 张、小白科普版 7 张。

**小白科普版**每课配折叠自测，七节课有 SVG 图解。**超级普通版**每个岗位 18 个场景（8 个岗位页 + 人人必会页，共 162 个场景），每张提示词卡片都内置「必须避免」和「信息不足先问」两个强化块，全站共 178 张提示词卡片。

对标分析与分期路线图见[课程优化路线图](docs/COURSE-ROADMAP.md)。

### 教学展示组件

`apps/docs/components/course.tsx` 提供五个自定义 MDX 组件，另在 `mdx.tsx` 注册了 fumadocs 自带的 `Accordions` / `Steps` / `Tabs`：

| 组件 | 用途 |
| --- | --- |
| `PromptCard` | 一键复制提示词，`{占位符}` 自动高亮 |
| `Compare` | 差 / 好并排对照 |
| `Dialog` + `Turn` | 带批注的人机对话回放 |
| `Spectrum` | 任务适配二维光谱图 |
| `Figure` | 图解包装，内联 SVG 跟随明暗主题 |

> **注意**：提示词必须走 `PromptCard` 的 `text` prop，不能放 children。MDX 会把正文里的 `{占位符}` 当成 JSX 表达式求值，导致渲染期 `ReferenceError`。

根目录的 `COURSE-HOOK.md` / `COURSE-GENERAL.md` 是内部编辑手稿（写作与起号素材），只保留在项目目录中，不会被文档站部署出去。
