"""最小 AgentOS 服务，供进阶版模块 A10 使用。

这个文件只做一件事：把一个 Agent 和一个 Team 通过 A2A 暴露出去，让
TypeScript 侧的 `@agent-os/runtime-agno` 能把它当成第六个 Runtime 调度。

它不是一个 Agno 教程。Agno 自己的文档比这里写得全，这里只保留跨进程接入
必须的那几个参数，并把两种 Tool Governance 方案摆在一起做对照。
"""

from __future__ import annotations

import os

from agno.agent import Agent
from agno.db.sqlite import SqliteDb
from agno.os import AgentOS
from agno.team import Team

from thin_tools import lookup_order, thin_toolkit

DB_FILE = os.getenv("AGENT_OS_DB", "agentos.db")
MODEL_ID = os.getenv("AGENT_OS_MODEL", "openai:gpt-5.5")

db = SqliteDb(db_file=DB_FILE)


# ---------------------------------------------------------------------------
# 方案一 · 薄工具回调
#
# 这个 Agent 只拿到没有执行逻辑的工具，每次调用都回调 TypeScript 侧的
# Tool Runtime。Permission Gate、沙箱、工具级 Trace 全部保留，代价是每次
# 工具调用多一次网络往返，而且 Agno 那一百多个内置 toolkit 用不上。
# ---------------------------------------------------------------------------
gated_agent = Agent(
    name="Gated Researcher",
    id="gated-researcher",
    model=MODEL_ID,
    db=db,
    tools=thin_toolkit(),
    instructions=(
        "你只能使用提供给你的工具，不要假设自己能直接访问网络或文件系统。"
        "如果需要的信息拿不到，直接说明缺什么，不要编造。"
    ),
)


# ---------------------------------------------------------------------------
# 方案二 · 受限租户
#
# 这个 Agent 用 Agno 自带的 toolkit，工具在 Python 进程里直接执行，
# 不经过 TypeScript 侧的 Permission Gate。治理靠进程边界：网络出口白名单、
# 只读挂载、独立凭证、租户级配额，全部在容器和网络层做，不在这个文件里。
#
# 这正是 A10 动手挑战要观察的对象：把平台策略调到最严，让它去调一个联网
# toolkit，请求会成功而审批日志为空。
#
# 默认不装任何内置 toolkit，需要做对照实验时按下面的注释打开。
# ---------------------------------------------------------------------------
ungated_agent = Agent(
    name="Ungated Researcher",
    id="ungated-researcher",
    model=MODEL_ID,
    db=db,
    # 打开这一行做绕过实验：
    # tools=[DuckDuckGoTools()],
    tools=[],
    instructions="做检索和总结，不要执行任何写操作。",
)


# Team 用于 A6 的第三种编排范式（模型分派）对照。
# mode="coordinate" 是 leader 分派并汇总；另外两种是 "route" 和 "tasks"。
# 做对照实验时注意：同一输入两次运行的分派路径可能不同，这个不稳定性本身
# 就是要量化的东西。
research_team = Team(
    name="Research Team",
    id="research-team",
    members=[gated_agent, ungated_agent],
    model=MODEL_ID,
    db=db,
    mode="coordinate",
    instructions="按问题类型分派给合适的成员，然后汇总他们的结论。",
)


agent_os = AgentOS(
    agents=[gated_agent, ungated_agent],
    teams=[research_team],
    db=db,
    tracing=True,
    # 这一个参数是整个跨进程接入的入口。开启后每个 agent / team 会得到：
    #   /a2a/agents/{id}/.well-known/agent-card.json
    #   /a2a/agents/{id}/v1/message:stream
    #   /a2a/agents/{id}/v1/message:send
    a2a_interface=True,
)

app = agent_os.get_app()


if __name__ == "__main__":
    agent_os.serve(app="agent_os:app", reload=True, port=int(os.getenv("PORT", "7777")))
