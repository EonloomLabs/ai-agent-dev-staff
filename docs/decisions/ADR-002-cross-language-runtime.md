# ADR-002：跨语言 Runtime 的教学定位（Agno / AgentOS）

## Status

Accepted

## Date

2026-08-01

## Context

[ADR-001](./ADR-001-framework-teaching-strategy.md) 确立了 Harness-first、Mastra + Pi 双核心的教学策略，并规定所有框架通过 Adapter 接入同一套稳定内核。截至本 ADR 之前，进阶版的五个 Runtime（Native / Pi / LangChain / LangGraph / Mastra）**全部是 TypeScript 且全部同进程**。

这带来两个此前没有被正视的问题。

### 问题一：现有的 exit drill 证明力不足

A5 的 framework exit drill 被当作「抽象是否框架无关」的检验手段。但五个 Adapter 共享三样东西：

1. 同一个 `@agent-os/tool-runtime`，因此 Permission Gate、沙箱、工具级 Trace 一次实现处处生效
2. 同一套 TypeScript 编译期类型，契约错配在编译期就被拦住
3. 同一个进程，取消是 `AbortSignal`，事件是直接构造对象，两者都不会丢

换句话说，**现有 exit drill 只证明了抽象「TypeScript 无关」，没有证明它「框架无关」**。很多本该由抽象承担的工作，是被语言和进程免费兜住的。这个证明力缺口在课程宣称「不被任何单一框架绑架」时构成实质性夸大。

### 问题二：就业面覆盖不全

课程北极星是帮学习者拿到并胜任一份 AI Agent 开发工程师的工作。当前主线全 TypeScript，而 AI Agent 岗位中 Python 岗占比不低，简历上只有 TS 栈会被直接过滤掉一批机会。

### 为什么是 Agno

评估维度是工程完成度而非流行度：

- SDK、AgentOS 运行时、控制台三层齐全，不是只有一个库
- AgentOS 自带 MCP、A2A、AG-UI 三个接口，**正好是本课程第 8 周、A7、A8 已教授的协议**，接入面在学习者的知识范围内，不需要新学私有协议
- 抽象层次与课程既有概念一一对应：`Agent` / `Team` / `Workflow` 对应课程的 Agent / Multi-Agent / Workflow，`db` / `knowledge` / `memory` 对应 Session Store / RAG / Memory
- Apache-2.0，四万余 star，迭代频繁

### 一条必须写进 ADR 的事实核查

**Agno 只有 Python SDK。** 官方文档索引（`docs.agno.com/llms.txt`）无 TypeScript / JavaScript 章节，GitHub 仓库为 Python 项目。

网络上存在「Agno 构建在某个 TypeScript agent harness 之上」的文章，该说法在官方文档与仓库中均无依据，**课程内容不得采信**。教学页面已就此加了明确提示。

## Decision

**引入 Agno 作为课程的第六个 Runtime，并将其定义为独立的一类：跨语言跨进程 Runtime。**

### 一、不改变的部分

ADR-001 的稳定内核、Pi 双核心、Mastra 主实现框架、LangChain 生态适配专项四项原始决策全部不变。`AgentDefinition`、`AgentEvent`、`ToolContract`、`PolicyDecision` 等契约不因引入 Python 运行时而调整。

### 二、基础版：认知加选做，不进毕业线

基础版保持约 10 周精简主线，**毕业标准十条一条不变**。新增两处：

| 位置 | 内容 | 性质 |
| --- | --- | --- |
| 第 7 周 | Mastra / Agno / LangGraph 三框架对照表 | 必读，认得出即可，不要求动手 |
| 第 9 周 | 「选做：接一个不在你语言里的 Runtime」整节 | **选做**，不进毕业线 |

第 9 周选做包含一个必做的观察实验：把 Policy Center 调到最严，让 Agno 侧 Agent 调用联网 toolkit，观察它成功且审批日志无记录。**基础版到此为止，只要求知道有这回事并能在面试里说清楚。**

理由：主线时间已经压缩到 10 周，不能为一个框架再加载荷。但让学习者亲眼见过抽象失效，成本极低而认知收益极高。

### 三、进阶版：新增模块 A10

新增 [A10 · Agno / AgentOS 与跨语言 Runtime](../../apps/docs/content/docs/advanced/a10-agno.mdx)，建议 4 到 5 天。模块字母**不重新编号**，A10 追加在 A9 之后，A1 到 A9 的既有编号全部保持不变（与 ADR-001 Amendment 那次重编号不同，本次是纯追加）。

A10 的核心不是 Agno 的 API，而是回答一个前五个 Adapter 回避掉的问题：**当工具执行不再经过你的 Tool Runtime，平台治理靠什么延续。**

给出的两种方案及其代价必须在作业中二选一并说明理由：

| 方案 | 做法 | 保住什么 | 失去什么 |
| --- | --- | --- | --- |
| 薄工具回调 | Agno 侧注册无执行逻辑的工具，回调打回平台 Tool Runtime | Permission Gate、沙箱、工具级 Trace | 每次调用多一次往返；放弃 Agno 的 toolkit 生态 |
| 受限租户 | 把 Agno 进程当租户，只在边界做网络出口白名单、只读挂载、独立凭证、配额 | 生态可用，无额外延迟 | 工具级审批做不了，内部调用不可见 |

实践中多为混合：读类工具走受限租户，写类和高风险工具走薄工具回调。

### 四、接入方式的选型顺序

**先用 A2A 跑通，再按缺口局部下沉到 REST。** 直接调 AgentOS 私有 REST 会让 Adapter 长满私有字段，退出成本失控，且浪费 A7 已教授的协议能力。

A2A 三个端点：

```text
/a2a/agents/{id}/.well-known/agent-card.json   发现
/a2a/agents/{id}/v1/message:stream             流式执行
/a2a/agents/{id}/v1/message:send               同步执行
```

### 五、Capability Matrix 扩列

A5 的 Capability Matrix 新增三列，五个同进程 Adapter 在 A5 先各自填一遍，A10 由 Agno 填满：

- **进程边界**：同进程 / 跨进程
- **语言边界**：TypeScript / 其他
- **故障域**：与平台同生共死 / 独立可部分可用

### 六、exit drill 的成本必须拆成两半

跨语言 exit drill 报告必须**分别记录代码迁移成本与数据迁移成本**。

典型结果是代码几十分钟、数据几天，因为 session、memory、knowledge 在 AgentOS 自己的库里，schema 与平台不一致。**跨进程依赖在代码上更容易退出，在数据上更难退出**，只算代码那一半会系统性低估依赖风险。

如果演练中数据迁移也只花了几十分钟，需要检查是否根本没往 Agno 库里写过真实数据。空库迁移是零成本的，不构成有效演练。

### 七、仓库工具链边界

`services/agno-os/` 是仓库唯一的非 TypeScript 目录，边界如下：

| 项 | 决定 | 理由 |
| --- | --- | --- |
| pnpm workspace | **不加入**（`pnpm-workspace.yaml` 只有 `apps/*`、`packages/*`、`examples/*`） | 它没有 `package.json`，加进去只会污染依赖图 |
| `pnpm test` / `pnpm typecheck` | **不参与** | Turborepo 任务图是 TS 的，塞 Python 进去要引入第二套构建概念 |
| `turbo.json` | **不加 task** | 同上 |
| 独立校验 | **加一条 `pnpm agno:check`** | 见下 |

`pnpm agno:check` 执行 `python3 -m py_compile services/agno-os/*.py`。它是 opt-in 的独立脚本，不进 `turbo run`，不被 `pnpm test` 触发，因此不违反上面三条排除。

**它的证明力边界必须和它一起被记录**：只证明语法可解析，不证明可导入、不证明 `AgentOS(...)` 参数与已安装 Agno 版本兼容、不证明服务可启动。要覆盖这三条只能按 `services/agno-os/README.md` 的「起服务」实跑一遍，那需要真依赖和真 API Key，因此不做自动化。

**加这条校验而不是零校验的理由**：这两个文件交付时从未被执行过。零成本的语法校验能挡掉最低级的一类错误，代价是可能制造虚假安全感，所以证明力边界写进了文档而不是只写命令。

### 八、CI 现状

**本仓库当前没有接任何 CI**（`.github/` 下只有 Discussion 模板，无 `workflows/`）。

本 ADR 及 README 中出现的「不进 CI」是**将来接 CI 时的约束**，不是对现状的描述。接 CI 时按第七条的表执行：TS 侧跑 `pnpm test` / `pnpm typecheck` / `pnpm examples:test:solution`，Python 侧最多跑 `pnpm agno:check`，不要为了「完整」而在 CI 里装 Agno 依赖。

## Consequences

### 正面

- exit drill 从「证明 TypeScript 无关」升级为「证明框架无关」，A5 的核心论点第一次有了真实检验
- 覆盖 Python 岗位面试场景，「你只会 TypeScript 吗」有了可交付的回答
- A7 的 A2A 客户端第一次有了真实的第三方对端，此前只能自己发布自己调用，无法验证协议理解
- A6 的多 Agent 编排增加第三种范式（模型分派），与显式状态图、代码编排形成完整对照

### 负面与已接受的代价

- **课程引入第二门语言。** A10 需要学习者写约两百行 Python。已通过把它限定在单一模块、且基础版仅作选做来控制影响面
- **进阶版建议周期从约 7 周增加到约 8 周**
- **Agno 迭代频繁，API 有过期风险。** 教学页面只写核心抽象与接入协议，不写细节 API 清单；A2A 端点路径相对稳定，是首选接入面
- **AgentOS 的数据模型进入了课程的关注范围。** 这是跨进程集成的固有代价，通过在 A10 显式讲授三条 Trace 归一化路径（双写 / 只认边界 / 拉取）来处理，不假装它不存在

### 明确不做的

- **不把课程主线改为 Python。** 主线仍是 TypeScript
- **不在基础版毕业标准中加入任何 Agno 相关要求**
- **不教授 Agno 的完整 API 面。** 一百多个 toolkit、各类 db 后端、完整 Workflow 原语只做概念对照，不做逐项讲解
- **不为 Agno 重新编号 A1 到 A9**

## Review Triggers

出现以下任一情况时重新评估本 ADR：

1. Agno 发布官方 TypeScript / JavaScript SDK（届时跨语言这一教学价值的载体需要更换，模块的核心论点要重写）
2. AgentOS 的 A2A 接口发生破坏性变更，或 A2A 协议本身大版本演进
3. 招聘市场上 Python Agent 岗位占比显著下降
4. 出现工程完成度更高、且同样自带标准协议接口的 Python 框架
5. 每个课程大版本发布前

## References

- [ADR-001：AI Agent 框架教学策略](./ADR-001-framework-teaching-strategy.md)
- [Agno 官方文档](https://docs.agno.com)
- [AgentOS 的 A2A 接口](https://docs.agno.com/agent-os/interfaces/a2a/introduction)
- [agno-agi/agno](https://github.com/agno-agi/agno)
- 课程页面：[进阶版 A10](../../apps/docs/content/docs/advanced/a10-agno.mdx)、[基础版第 7 周](../../apps/docs/content/docs/basic/week-07.mdx)、[基础版第 9 周](../../apps/docs/content/docs/basic/week-09.mdx)
