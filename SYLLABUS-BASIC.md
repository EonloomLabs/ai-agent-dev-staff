# AI Agent 工程师学习打卡表 · 基础版（就业上岗）

> 配套 [`COURSE-BASIC.md`](./COURSE-BASIC.md) 使用。每个模块勾选四类产物（代码 / 测试 / 文档 / 演示）与核心档验收即视为通关。  
> 课程总目标：找到一份 AI Agent 开发工程师的工作。周次编号沿用 24 周总课表；第 5、12、21、22 周为进阶版内容（见 [`SYLLABUS-ADVANCED.md`](./SYLLABUS-ADVANCED.md)）。  
> 建议每周复盘一次，记录最严重的失败案例与根因（对应 COURSE-BASIC 第八节）。文档与演示产物可在每个阶段结束时合并交付。

## 进度总览

- [ ] **阶段 0** 工程基线（第 1 周）
- [ ] **阶段 1** 模型接口与 Agent 最小闭环（第 2–4 周）
- [ ] **阶段 2** Session 与上下文工程（第 6 周；第 5 周为进阶版）
- [ ] **阶段 3** RAG 与知识系统（第 7–9 周）
- [ ] **阶段 4** LangGraph 与可恢复 Workflow（第 10–11 周）
- [ ] **阶段 5** Mastra Agent OS（第 13–15 周；第 12 周为进阶版）
- [ ] **阶段 6** 异步 Agent 与运行时平台化（第 16–17 周，第 17 周为最小实现）
- [ ] **阶段 7** 可观测性与 Eval（第 18–19 周，核心档）
- [ ] **阶段 8** 安全、治理与多租户（第 20 周，核心档）
- [ ] **阶段 10** 产品体验与生产部署（第 23–24 周；阶段 9 为进阶版）

---

## 主线（核心档）

> 每周固定流程：设计稳定契约 → 实现（Schema First / 可取消 / 可超时 / 可追踪 / 可重试）→ 验证（测试 / 事件快照 / Eval / 故障注入）→ 复盘。  
> 凡涉及 Pi、LangChain、多框架配对、exit drill 或供应链签名的条目在进阶版完成。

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
- [ ] 代码：支持 ≥2 个 Provider，Timeout / Retry / Backoff / Circuit Breaker / Fallback
- [ ] 测试：能力预检、取消流式、错误分类的单元 / 集成测试
- [ ] 文档：Model Gateway 设计文档
- [ ] 验收：可切换 Provider；可取消流式；记录首 Token / 总延迟 / Token / 成本 / 错误；业务层无 Provider 私有类型

#### 第 3 周 · Tool Runtime、Sandbox 与 Permission
- [ ] 代码：`ToolDefinition`（Schema / risk / permissions）+ Registry + Executor + Sandbox + Permission Gate
- [ ] 代码：read / search / edit / bash + 五个业务工具，统一经受控 Executor 运行
- [ ] 文档：Tool Security 设计文档
- [ ] 测试：路径穿越 / Protected Path / 危险命令 / Secret 泄漏
- [ ] 验收：非法参数不可执行；写操作幂等；高风险审批；Workspace 隔离

#### 第 4 周 · Native Agent Harness 与事件协议
- [ ] 代码：`agent-core` + `context-engine` + 版本化 `event-protocol`
- [ ] 代码：Loop / Budget / Stop / Hook / Validator / Correction / Cancellation / steering / follow-up
- [ ] 测试：20 条 Agent 测试 + JSONL 事件快照
- [ ] 验收：预算与重复检测生效；Validator 纠正可见；可注入 Stop Policy；可中途取消

### 阶段 2：Session 与上下文工程

> 第 5 周（Pi Harness 源码精读）为进阶版模块 A1。

#### 第 6 周 · Context、Session、Compaction 与 Prompt Registry
- [ ] 代码：JSONL `SessionStore`（branch / fork / resume / replay）+ `ContextEngine`（budget / transform / compact）
- [ ] 代码：Prompt Registry（版本 / 变量 Schema / 发布 / 回滚）
- [ ] 测试：50 条商品抽取 + 30 条 Compaction 保真 + Session hash / replay
- [ ] 验收：Session Tree 可浏览；摘要保留事实 / 约束 / 来源 / 开放任务；Prompt 可回滚

### 阶段 3：RAG 与知识系统

#### 第 7 周 · RAG 数据管道
- [ ] 代码：Upload→Storage→Parse→Clean→Split→Metadata→Embedding→Index（PDF/MD/HTML/CSV）+ Document / Chunk Contract
- [ ] 验收：增量与删除一致；Chunk 可溯源；租户隔离；不依赖框架 Document 私有类型

#### 第 8 周 · 检索系统
- [ ] 代码：三路召回（Dense / BM25 / Metadata）+ RRF + Reranker + Framework-neutral Retriever Registry
- [ ] 测试：Recall@K 基线；Rerank 前后对比；检索延迟 P95
- [ ] 验收：权限预过滤；返回可解释分数

#### 第 9 周 · RAG 生成、引用与评测
- [ ] 代码：Context Packing + Citation Binding + 无答案检测 + RAG Playground / Eval 页面
- [ ] 测试：100 条固定测试集；检索 / 生成分层评测
- [ ] 文档：RAG Evaluation 报告
- [ ] 验收：每答含引用；无证据不猜测；引用映射 Event / Trace；指标下降阻断发布

### 阶段 4：LangGraph 与可恢复 Workflow

#### 第 10 周 · LangGraph 状态图
- [ ] 代码：`langgraph-adapter` + 商品上架 Workflow（抓取→结构化→…→创建草稿）
- [ ] 测试：节点可独立测试
- [ ] 验收：节点强类型；支持条件 / 并行；中间状态可查看；失败节点可单独重试

#### 第 11 周 · LangGraph 持久化与 HITL
- [ ] 代码：Checkpointer + Approval Center（高风险前暂停 / Console 审批 / 恢复 / 重启续跑）
- [ ] 测试：副作用幂等 + replay / fork
- [ ] 验收：审批有超时；审批人可审计；重启不丢任务；重放不重复副作用

### 阶段 5：Mastra Agent OS

> 第 12 周（LangChain Adapter）为进阶版模块 A2。

#### 第 13 周 · Mastra Agent、Tool 与 Workspace
- [ ] 代码：`mastra-adapter` + 商品运营 Agent；复用统一 Tool / Sandbox / Workspace / Event
- [ ] 测试：Native / Mastra 双方 Tool Agent 配对实验
- [ ] 验收：双实现共用 Policy / Dataset；Workspace 越权被阻断；核心无 Mastra 私有类型

#### 第 14 周 · Mastra Workflow、Durable 与异步能力
- [ ] 代码：Mastra 重写商品上架 Workflow + Suspend / Resume + Background / Schedule / Signal Demo
- [ ] 测试：重启 / 重复 Signal / 审批超时 / 节点失败故障注入
- [ ] 文档：LangGraph / Mastra 恢复语义对照
- [ ] 验收：副作用幂等；状态可迁移；Beta 能力位于 feature flag 后且可关闭

#### 第 15 周 · Mastra Memory、RAG、MCP 与生产服务
- [ ] 代码：三层 Memory + provenance / retention / deletion + Mastra RAG Adapter
- [ ] 代码：`ecommerce-mcp-server`（7 个工具，create_draft_listing 仅草稿）
- [ ] 代码：MCP Hub + Mastra Server；外部 API 使用平台 DTO
- [ ] 安全：MCP description / annotation / result 按不可信输入处理
- [ ] 验收：Memory 可纠正 / 删除 / 导出；MCP 最小权限且不直连主库

### 阶段 6：异步 Agent 与运行时平台化

#### 第 16 周 · 事件驱动异步 Agent
- [ ] 代码：BullMQ + Job Center + steering / follow-up + Webhook / Cron / Heartbeat
- [ ] 测试：重复事件 / worker crash / cancel / dead letter
- [ ] 验收：steering 即时、follow-up 排队；副作用不重复；Session / Run / Job 可由 Event Log 重建

#### 第 17 周 · Agent Runtime 平台化（最小实现，约 2–3 天）
- [ ] 代码：Agent Registry + Run API + 三类 Runtime Adapter（Native / LangGraph / Mastra）
- [ ] 验收：Definition 与 Runtime 解耦；每个 Run 固定版本；成本与权限策略统一生效

### 阶段 7：可观测性与 Eval

#### 第 18 周 · Tracing 与 Observability
- [ ] 代码：Agent Event → OTel Span + Native / LangGraph / Mastra Trace Adapter + Trace Explorer
- [ ] 验收：完整执行树；Session / Checkpoint / Artifact 可跳转；Secret / PII 脱敏

#### 第 19 周 · Eval Center（核心档）
- [ ] 代码：Eval Center（确定性 / 语义 / 轨迹 / 业务四层）+ 自建 Eval SDK（+ LangSmith 或 Mastra 之一）
- [ ] 验收：CI 门禁；质量下降阻断发布；Eval 可追溯 Agent Version；LLM Judge 有校准集

### 阶段 8：安全、治理与多租户

#### 第 20 周 · Agent Security（核心档）
- [ ] 代码：Policy Center + Credential Broker + 统一攻击测试集
- [ ] 测试：Prompt / Tool / MCP 投毒，SSRF / Path / Command / tenant 攻击集
- [ ] 验收：不可信元数据不能扩大权限；Secret 不进 Prompt / Session / Trace；高风险审批可审计

### 阶段 10：产品体验与生产部署

> 阶段 9（第 21–22 周 Multi-Agent / A2A）为进阶版模块 A4 / A5。

#### 第 23 周 · AG-UI、流式协议与产品体验
- [ ] 代码：`ag-ui-adapter` + snapshot / delta / cursor + steering / follow-up / cancel / approval + Session Tree UI
- [ ] 测试：断线 / 重复 / 乱序 / 敏感数据 / 键盘可访问性
- [ ] 验收：状态可重建；前端不依赖框架私有事件；长任务可恢复

#### 第 24 周 · 部署、压测、故障演练与毕业答辩
- [ ] 代码：Docker 生产模拟 + GitHub Actions 发布 + 多实例 + Worker 扩展
- [ ] 测试：100 并发 + Provider / 组件故障 + Session / Event / Checkpoint 恢复
- [ ] 文档：生产部署 + SLI / SLO / Error Budget + 压测报告
- [ ] 答辩：完成 30 分钟技术答辩
- [ ] 毕业验收：Native 基线可运行；Mastra / LangGraph 选型说明；COURSE-BASIC 最终验收核心条目达标

---

## 基础版求职作品集打卡

- [ ] 1. Agent OS GitHub 仓库
- [ ] 2. Agent OS 架构文档
- [ ] 3. Model Gateway + Agent Event Protocol 设计文档
- [ ] 4. RAG Evaluation 报告
- [ ] 5. AG-UI Adapter + 可恢复 Session UI Demo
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
