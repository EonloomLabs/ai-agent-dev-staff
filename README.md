# AI Agent 工程师完整课程（基础版 + 进阶版）

> **北极星准则：帮助学习者找到并胜任一份 AI Agent 开发工程师的工作。** 所有内容、验收与取舍都服务于这个目标。

课程分为两册，可独立交付与购买：

| 册 | 定位 | 课程文件 | 打卡表 |
| --- | --- | --- | --- |
| **基础版** | 就业上岗：约 19 周，完成可演示、可部署的 Agent OS 与求职作品集 | [COURSE-BASIC.md](./COURSE-BASIC.md) | [SYLLABUS-BASIC.md](./SYLLABUS-BASIC.md) |
| **进阶版** | Senior / Staff 竞争力：Pi 源码精读、LangChain Adapter、多框架配对与 exit drill、Runtime 平台化、Multi-Agent、A2A，附选修 F / E 轨道 | [COURSE-ADVANCED.md](./COURSE-ADVANCED.md) | [SYLLABUS-ADVANCED.md](./SYLLABUS-ADVANCED.md) |

以下两份为独立产品，服务不同目标与读者，不属于上述就业主线，也没有对应打卡表。根目录的 `COURSE-HOOK.md` / `COURSE-GENERAL.md` 是**内部制作手稿**（写作/起号素材，不部署），对外发布的完整版本在文档站 `/docs/hook`、`/docs/general`，与基础版/进阶版同级展示：

| 产品 | 定位 | 内部手稿（不部署） | 对外页面 |
| --- | --- | --- | --- |
| **小白科普版** | 写给完全不懂技术的人，10 分钟看懂 AI 和 AI Agent | [COURSE-HOOK.md](./COURSE-HOOK.md) | `/docs/hook` |
| **超级普通版** | 非程序员岗位（产品/运营/设计/财务等）AI 实战手册，只讲会用不讲原理 | [COURSE-GENERAL.md](./COURSE-GENERAL.md) | `/docs/general` |

## 主线架构

原生模型协议 → Native/Pi Agent Harness → LangGraph 专项 → LangChain Adapter → Mastra Agent OS → Production

毕业项目：**Agent OS（Agent Platform）**——两册共建同一个项目。基础版交付可上线的基础形态（Native / LangGraph / Mastra 三 Runtime），进阶版升级为五 Runtime 多框架平台并补齐生产级治理。

## 24 周总课表归属

| 周次 | 内容 | 归属 |
| --- | --- | --- |
| 1–4 | 工程基线、Model Gateway、Tool / Sandbox Runtime、Native Harness | 基础版 |
| 5 | Pi Harness 源码精读与最小 Coding Agent | 进阶版 A1 |
| 6 | Session / Compaction / Prompt Registry（Skills / Extensions → 进阶版 A1+） | 基础版 |
| 7–9 | RAG 管道、检索、生成与评测 | 基础版 |
| 10–11 | LangGraph 状态图、Checkpoint 与 HITL | 基础版 |
| 12 | LangChain 生态 Adapter | 进阶版 A2 |
| 13–15 | Mastra Agent / Workflow / Memory / MCP / Server | 基础版 |
| 16 | 事件驱动异步 Agent | 基础版 |
| 17 | Runtime 平台化（基础版最小实现；全集与 exit drill → 进阶版 A3） | 双册 |
| 18–19 | Tracing 与 Eval（核心档基础版；实验方法全集 → 进阶版附录 B / C） | 双册 |
| 20 | Security（核心档基础版；供应链治理 → 进阶版附录 B） | 双册 |
| 21–22 | Multi-Agent、A2A 与平台互操作 | 进阶版 A4 / A5 |
| 23–24 | AG-UI、生产部署与毕业答辩 | 基础版 |
| F1–F6 / E1–E4 | 模型基础轨道 / 扩展模块（微调、路由、多模态、Text-to-SQL） | 进阶版选修 |

## 验收分档约定

- **核心档**：证明机制正确的教学级验收（可运行、有测试、可演示），基础版毕业标准。
- **进阶档**：生产级验收（多框架配对、故障注入全集、供应链安全、exit drill），进阶版完成并回填。
- 评测门禁采用“相对基线”制：安全底线按绝对值执行，数值型指标以“相对已冻结基线不回归”为准。

## 设计决策

- [ADR-001：AI Agent 框架教学策略](docs/decisions/ADR-001-framework-teaching-strategy.md)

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
  adapter-langgraph/         # 第10-11周：LangGraph.js StateGraph 适配
  adapter-langchain/         # 第12周：LangChain.js 工具/消息 Anti-Corruption Layer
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

文档站四个页面（`/docs/basic`、`/docs/advanced`、`/docs/general`、`/docs/hook`）同级展示。基础版/进阶版页面目前是课表摘要，正文仍以根目录 `COURSE-BASIC.md` / `COURSE-ADVANCED.md` 为唯一权威版本；超级普通版/小白科普版页面是完整对外内容，不含"内部手稿"标注，也不引用 `/docs/manuscripts` 或"成品区"概念——根目录同名 `.md` 文件是内部编辑手稿，只保留在项目目录中，不会被这个文档站部署出去。
