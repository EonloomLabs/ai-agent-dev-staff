# services/agno-os

进阶版模块 [A10](../../apps/docs/content/docs/advanced/a10-agno.mdx) 的 Python 侧，也是基础版[第 9 周选做](../../apps/docs/content/docs/basic/week-09.mdx)用的最小服务。

TypeScript 侧的 Adapter 在 [`packages/runtime-agno/`](../../packages/runtime-agno/)。

## 这个服务做什么

一个最小 AgentOS 服务，把两个 Agent 和一个 Team 通过 A2A 暴露出去，让平台能把它当成**第六个 Runtime** 调度。

这是整个课程里唯一不使用主线语言的目录。**它不参与 pnpm workspace，也不进 `pnpm test` 和 `pnpm typecheck`**，只有一条独立的 `pnpm agno:check`（见下面的「校验」）。运行它需要单独准备 Python 环境。

## 起服务

前置条件：

- 一个 Python 环境，版本要求以 Agno 当期文档为准
- 一个模型 Provider 的 API Key

`requirements.txt` 没有锁定 Provider 包，因为选哪家由你决定。**只装 `requirements.txt` 跑不起来**，第 3 步必须做。

1. 创建并激活虚拟环境。

   ```bash
   python -m venv .venv && source .venv/bin/activate
   ```

2. 安装基础依赖。

   ```bash
   pip install -r requirements.txt
   ```

3. 安装你要用的 Provider 包。默认模型是 `openai:gpt-5.5`，对应 `openai`；换 Anthropic 就装 `anthropic`，同时改第 4 步里的 `AGENT_OS_MODEL`。

   ```bash
   pip install openai
   ```

4. 复制配置模板，填入对应的 API Key。

   ```bash
   cp .env.example .env
   ```

5. 启动服务。默认端口 7777，用 `PORT` 覆盖。

   ```bash
   python agent_os.py
   ```

   预期结果：终端出现 uvicorn 的监听日志。

6. 确认 Agent Card 可以取到。

   ```bash
   curl -s localhost:7777/a2a/agents/gated-researcher/.well-known/agent-card.json
   ```

   预期结果：返回一段 JSON，其中含 `name` 字段。返回 404 说明 `a2a_interface=True` 没生效，先检查 `agent_os.py` 里的 `AgentOS(...)` 参数，再往下做。

## 校验

这个目录不进 `pnpm test` 和 `pnpm typecheck`（理由见 [ADR-002](../../docs/decisions/ADR-002-cross-language-runtime.md)），但有一条不需要装依赖就能跑的检查：

```bash
pnpm agno:check
```

它做的是 `python3 -m py_compile services/agno-os/*.py`。

**它证明什么**：两个文件语法可解析，不会因为手滑的缩进或括号在启动时立刻崩。

**它证明不了**（这一段比上一段重要）：

- 不证明能导入。第三方包缺失、包名写错，这条命令一律看不出来
- 不证明 `AgentOS(...)` 的参数和你装的 Agno 版本兼容。Agno 迭代快，参数改名不会被语法检查发现
- 不证明服务能起来，更不证明 A2A 端点可用

**要覆盖上面这三条，只有一个办法**：按「起服务」走一遍，跑到第 6 步 curl 拿到 Agent Card。这一步需要真装依赖和真 API Key，所以没有做成自动化。

## 两个 Agent 分别演什么

| Agent | 对应方案 | 工具怎么执行 | 用来看什么 |
| --- | --- | --- | --- |
| `gated-researcher` | 薄工具回调 | 每次调用回调 TS 侧 Tool Runtime | 治理完整保留，代价是延迟 |
| `ungated-researcher` | 受限租户 | Agno 内置 toolkit，在 Python 进程里直接跑 | 治理失效，代价是可见性 |

`research-team` 用于 [A6](../../apps/docs/content/docs/advanced/a6-multi-agent.mdx) 第三种编排范式（模型分派）的对照实验，当前 `mode="coordinate"`。

## 实验：验证工具调用绕过 Permission Gate

这是 A10 的动手挑战，约三十分钟。做完再往下做后面的模块。

1. 在 [`agent_os.py`](./agent_os.py) 里解除 `ungated_agent` 的 `tools=[DuckDuckGoTools()]` 这一行注释，然后重启服务。
2. 在平台侧把 Policy Center 调到最严，拒绝一切网络出口工具。
3. 通过 A2A 给 `ungated-researcher` 发一个会触发搜索的请求。

   预期结果：**请求成功返回，而平台的审批日志里没有任何记录。**

4. 用同一个问题请求 `gated-researcher`。

   预期结果：**这次的工具调用出现在审批日志里**，因为薄工具回调把执行打回了 TypeScript 侧的 Tool Runtime。

步骤 3 的结果不是配置错误。`ungated-researcher` 的工具在这个 Python 进程内执行，不经过 TypeScript 侧的 Permission Gate。

两次请求的策略覆盖率用 [`policy-coverage.ts`](../../packages/runtime-agno/src/policy-coverage.ts) 的 `formatCoverage()` 打印，两个百分比就是[附录 C](../../apps/docs/content/docs/advanced/appendix-c.mdx) 第 4 组要的数字。

可选的第二步实验：用防火墙规则封掉这个进程的网络出口，重跑步骤 3，观察错误从哪一层返回、平台收到的是哪个事件。这一步能看清受限租户方案的隔离粒度。

## 测量薄工具回调的延迟开销

[`thin_tools.py`](./thin_tools.py) 的 `_call_tool_runtime` 已经把单次往返耗时打进返回值：

```text
[thin-tool round trip: 18.3ms]
```

A10 作业要两个数：单次往返毫秒数，以及在高工具调用密度任务上的累加值。**两个数都要实测，不接受估算。**

## exit drill 前必读

`AGENT_OS_DB` 指向的 SQLite 文件存放 session、memory 和 trace。跨语言 exit drill 时，删除代码通常只要几十分钟，**迁移这个库通常要几天**，因为 AgentOS 的表结构和平台自己的不一样。

演练之前先往这个库里写入足够的真实数据。**空库迁移的成本是零，那不构成有效演练。**

## Agno 升级后要核对什么

Agno 迭代很快。跨大版本升级之后核对两件事：

1. A2A 三个端点的路径有没有变。
2. 事件名有没有变。变了要同步更新 [`events.ts`](../../packages/runtime-agno/src/events.ts) 里的 `DEFAULT_EVENT_MAP`。

`DEFAULT_EVENT_MAP` 是数据不是逻辑，可以从一段录下来的事件流重新推导，不必去读 Agno 源码。映射不上的事件会被显式丢弃并计数，**不会被写成最接近的那个类型**，所以这张表过期时 `MappingReport` 会立刻反映出来，而不是产出一份看起来完整但内容错误的 Trace。
