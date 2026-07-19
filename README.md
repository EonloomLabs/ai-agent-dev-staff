# AI Agent 工程师完整课程（基础版 + 进阶版）

> **北极星准则：帮助学习者找到并胜任一份 AI Agent 开发工程师的工作。** 所有内容、验收与取舍都服务于这个目标。

课程分为两册，可独立交付与购买：

| 册 | 定位 | 课程文件 | 打卡表 |
|---|---|---|---|
| **基础版** | 就业上岗：约 19 周，完成可演示、可部署的 Agent OS 与求职作品集 | [COURSE-BASIC.md](./COURSE-BASIC.md) | [SYLLABUS-BASIC.md](./SYLLABUS-BASIC.md) |
| **进阶版** | Senior / Staff 竞争力：Pi 源码精读、LangChain Adapter、多框架配对与 exit drill、Runtime 平台化、Multi-Agent、A2A，附选修 F / E 轨道 | [COURSE-ADVANCED.md](./COURSE-ADVANCED.md) | [SYLLABUS-ADVANCED.md](./SYLLABUS-ADVANCED.md) |

## 主线架构

原生模型协议 → Native/Pi Agent Harness → LangGraph 专项 → LangChain Adapter → Mastra Agent OS → Production

毕业项目：**Agent OS（Agent Platform）**——两册共建同一个项目。基础版交付可上线的基础形态（Native / LangGraph / Mastra 三 Runtime），进阶版升级为五 Runtime 多框架平台并补齐生产级治理。

## 24 周总课表归属

| 周次 | 内容 | 归属 |
|---|---|---|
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
