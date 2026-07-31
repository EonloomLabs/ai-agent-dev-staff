> ⚠️ **本文件已于 2026-07-31 归档。** 课程不再维护独立打卡表，进度以文档站基础版各页面的验收标准为准。本文件保留作历史快照，不再更新。说明见 [归档区 README](./README.md)。

---

# AI Agent 工程师学习打卡表 · 基础版（就业上岗）

> 配套文档站 [`/docs/basic`](https://github.com/chuhemiao/ai-agent-dev-staff/tree/main/apps/docs/content/docs/basic) 使用（正文唯一事实来源；旧版单文件 `COURSE-BASIC.md` 已于 2026-07-31 移入 [`docs/archive/`](./docs/archive/)）。每个模块勾选四类产物（代码 / 测试 / 文档 / 演示）与核心档验收即视为通关。
> 课程总目标：找到一份 AI Agent 开发工程师的工作。
>
> **2026-07-21 修订**：基础版从约 19 周压缩为约 10 周精简主线——原第 10–11 周 LangGraph、第 23 周 AG-UI 自定义前端整体迁移进阶版；Session/Compaction、RAG 评测、Eval、Security 只保留精简版，深度全集在 [`SYLLABUS-ADVANCED.md`](./SYLLABUS-ADVANCED.md)。下表周次是压缩后的新编号，括号内注明对应原 24 周总课表编号，方便和进阶版、README 对照。
>
> 建议每周复盘一次，记录最严重的失败案例与根因（对应各周页面的复习与延伸段落）。文档与演示产物可在每个阶段结束时合并交付。

## 进度总览

- [ ] **第 1 周**（原第 1 周）工程基线
- [ ] **第 2 周**（原第 2 周）原生模型 API 与 Model Gateway
- [ ] **第 3 周**（原第 3 周）Tool Runtime、Sandbox 与 Permission
- [ ] **第 4 周**（原第 4 周）Native Agent Harness 与事件协议
- [ ] **第 5 周**（原第 6、7 周）Session / Context 精简版 + RAG 数据管道
- [ ] **第 6 周**（原第 8、9 周）检索系统 + RAG 生成与引用（评测精简版）
- [ ] **第 7 周**（原第 13、14 周）Mastra Agent / Tool / Workspace + Workflow / Durable
- [ ] **第 8 周**（原第 15、16 周）Mastra Memory / RAG / MCP / Server + 事件驱动异步 Agent
- [ ] **第 9 周**（原第 17–20 周）Runtime 平台化最小实现 + 可观测性 / Eval / Security 基线（均为精简版）
- [ ] **第 10 周**（原第 24 周）部署、压测与毕业答辩

---

## 主线（核心档）

> 每周固定流程：设计稳定契约 → 实现（Schema First / 可取消 / 可超时 / 可追踪 / 可重试）→ 验证（测试 / 事件快照 / 基本回归）→ 复盘。
> 凡涉及 Pi、LangGraph、LangChain、多框架配对、exit drill、Eval 方法论全集、Security 完整攻击测试集或 AG-UI 自定义前端的条目在进阶版完成，基础版不要求。

### 第 1 周 · AI Agent 工程基线
- [ ] 代码：创建 Agent OS Monorepo，共享日志 / 错误包
- [ ] 代码：ESLint / Prettier / Vitest / Husky，PostgreSQL / Redis / MinIO
- [ ] 测试：`pnpm test` 可运行
- [ ] 文档：ADR《Harness-first 与框架 Adapter》+ 系统图 + 威胁模型 + 统一事件词典
- [ ] 契约：Agent / Tool / Event / Policy / Eval 第一版与至少 10 条架构不变量
- [ ] 验收：`docker compose up` 启动基础设施；所有服务有 `/health`；主分支启用自动测试

### 第 2 周 · 原生模型 API 与 Model Gateway
- [ ] 代码：`packages/model-gateway`（capabilities / generate / stream / generateObject / generateWithTools）
- [ ] 代码：支持 ≥2 个 Provider，Timeout / Retry / Backoff / Circuit Breaker / Fallback
- [ ] 测试：能力预检、取消流式、错误分类的单元 / 集成测试
- [ ] 文档：Model Gateway 设计文档
- [ ] 验收：可切换 Provider；可取消流式；记录首 Token / 总延迟 / Token / 成本 / 错误；业务层无 Provider 私有类型

### 第 3 周 · Tool Runtime、Sandbox 与 Permission
- [ ] 代码：`ToolDefinition`（Schema / risk / permissions）+ Registry + Executor + Sandbox + Permission Gate
- [ ] 代码：read / search / edit / bash + 五个业务工具，统一经受控 Executor 运行
- [ ] 文档：Tool Security 设计文档
- [ ] 测试：路径穿越 / Protected Path / 危险命令 / Secret 泄漏
- [ ] 验收：非法参数不可执行；写操作幂等；高风险审批；Workspace 隔离

### 第 4 周 · Native Agent Harness 与事件协议
- [ ] 代码：`agent-core` + `context-engine` + 版本化 `event-protocol`
- [ ] 代码：Loop / Budget / Stop / Hook / Validator / Correction / Cancellation / steering / follow-up
- [ ] 测试：20 条 Agent 测试 + JSONL 事件快照
- [ ] 验收：预算与重复检测生效；Validator 纠正可见；可注入 Stop Policy；可中途取消

### 第 5 周 · Session / Context 精简版 + RAG 数据管道

> Session 深度实现（JSONL 树、branch / fork / replay、压缩保真度测试）在进阶版 A2，本周只要求基本可用的上下文管理。

- [ ] 代码：`ContextEngine`（budget / transform）+ 基本 JSONL Session Log（记录多轮对话上下文，不要求 branch / fork / replay）
- [ ] 代码：Upload → Storage → Parse → Clean → Split → Metadata → Embedding → Index（PDF/MD/HTML/CSV）+ Document / Chunk Contract
- [ ] 测试：基本上下文预算测试 + RAG 管道增量 / 删除一致性测试
- [ ] 验收：Session 能正确维护多轮上下文；RAG 增量与删除一致；Chunk 可溯源；租户隔离；不依赖框架 Document 私有类型

### 第 6 周 · 检索系统 + RAG 生成与引用（评测精简版）

> 四层评测方法论、消融、统计显著性在进阶版附录 C，本周只要求基本回归测试集。

- [ ] 代码：三路召回（Dense / BM25 / Metadata）+ RRF + Reranker + Framework-neutral Retriever Registry
- [ ] 代码：Context Packing + Citation Binding + 无答案检测
- [ ] 测试：基本固定测试集回归（不要求四层方法论全集）
- [ ] 验收：权限预过滤；返回可解释分数；每答含引用；无证据不猜测

### 第 7 周 · Mastra Agent、Tool、Workspace + Workflow、Durable
- [ ] 代码：`mastra-adapter` + 商品运营 Agent；复用统一 Tool / Sandbox / Workspace / Event
- [ ] 代码：Mastra 重写商品上架 Workflow + Suspend / Resume + Background / Schedule / Signal Demo
- [ ] 测试：Native / Mastra 双方 Tool Agent 配对实验；重启 / 重复 Signal / 审批超时 / 节点失败故障注入
- [ ] 验收：双实现共用 Policy / Dataset；Workspace 越权被阻断；核心无 Mastra 私有类型；副作用幂等；状态可迁移

### 第 8 周 · Mastra Memory、RAG、MCP、生产服务 + 事件驱动异步 Agent
- [ ] 代码：三层 Memory + provenance / retention / deletion + Mastra RAG Adapter
- [ ] 代码：`ecommerce-mcp-server`（7 个工具，create_draft_listing 仅草稿）+ MCP Hub + Mastra Server
- [ ] 代码：BullMQ + Job Center + steering / follow-up + Webhook / Cron / Heartbeat
- [ ] 安全：MCP description / annotation / result 按不可信输入处理
- [ ] 测试：重复事件 / worker crash / cancel / dead letter
- [ ] 验收：Memory 可纠正 / 删除 / 导出；MCP 最小权限且不直连主库；steering 即时、follow-up 排队；副作用不重复

### 第 9 周 · Runtime 平台化最小实现 + 可观测性 / Eval / Security 基线

> 五 Runtime 全集（含 LangGraph / LangChain / Pi）在进阶版 A5；Eval 方法论全集在附录 C；Security 完整攻击测试集与供应链治理在附录 B，本周三项都只要求最小可行版本。

- [ ] 代码：Agent Registry + Run API + 两类 Runtime Adapter（Native / Mastra）
- [ ] 代码：Agent Event → OTel Span + 基本 Trace Explorer
- [ ] 代码：基本自动化回归测试集（确定性 + 语义两层即可）
- [ ] 代码：Policy Center 基础版 + Credential Broker
- [ ] 测试：Prompt / Tool 投毒基本测试；非法参数拒绝测试
- [ ] 验收：Definition 与 Runtime 解耦；每个 Run 固定版本；完整执行树可查看；Secret / PII 脱敏；质量回归有基本门禁；不可信元数据不能扩大权限

### 第 10 周 · 部署、压测、故障演练与毕业答辩

> 自定义 AG-UI 流式前端在进阶版 A8，基础版毕业项目用简化 API / CLI 演示替代。

- [ ] 代码：Docker 生产模拟 + GitHub Actions 发布 + 多实例 + Worker 扩展
- [ ] 代码：简化 API / CLI Demo（展示 steering / follow-up / cancel / approval 基本流程，不要求自定义流式前端）
- [ ] 测试：并发压测 + Provider / 组件故障 + Session / Event / Checkpoint 恢复
- [ ] 文档：生产部署 + SLI / SLO / Error Budget + 压测报告
- [ ] 答辩：完成 30 分钟技术答辩
- [ ] 毕业验收：Native / Mastra 双 Runtime 基线可运行；COURSE-BASIC 最终验收核心条目达标

---

## 基础版求职作品集打卡

- [ ] 1. Agent OS GitHub 仓库
- [ ] 2. Agent OS 架构文档
- [ ] 3. Model Gateway + Agent Event Protocol 设计文档
- [ ] 4. RAG 管道与检索报告
- [ ] 5. Mastra Agent OS 简化 Demo（API / CLI，含 steering / follow-up / cancel / approval）
- [ ] 6. 生产 SLO / 压测报告
- [ ] 7. 10 分钟产品演示 + 30 分钟技术答辩材料
- [ ] 8. （可选）技术文章《生产级 Agent 的质量、安全与成本治理》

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
