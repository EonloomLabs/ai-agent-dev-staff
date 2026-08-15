"""薄工具回调：让 Agno 的工具调用回到 TypeScript 侧的 Tool Runtime。

这是 A10 两种 Tool Governance 方案里的第一种。核心思路只有一句：
**Agno 侧注册的工具没有执行逻辑，函数体是一次 HTTP 回调。**

保住的：Permission Gate、沙箱、工具级 Trace，和另外五个 Runtime 完全一致。
付出的：每次工具调用多一次网络往返，而且 Agno 自带的 toolkit 用不上。

延迟开销要实测，不要估。A10 的作业里要求给出单次往返的毫秒数，以及在高
工具调用密度任务上的累加值。下面的 `_call_tool_runtime` 已经把耗时打进
返回值，直接采就行。
"""

from __future__ import annotations

import os
import time
from typing import Any

import httpx

TOOL_RUNTIME_URL = os.getenv("TOOL_RUNTIME_URL", "http://localhost:3001/tools")
TOOL_RUNTIME_TOKEN = os.getenv("TOOL_RUNTIME_TOKEN", "")
TIMEOUT_SECONDS = float(os.getenv("TOOL_RUNTIME_TIMEOUT", "30"))


def _call_tool_runtime(tool_name: str, arguments: dict[str, Any]) -> str:
    """把一次工具调用打回 TypeScript 侧，等结果再返回给 Agno。

    这里刻意不吞异常。工具执行失败要让 Agent 看见，它才有机会换个做法；
    悄悄返回一个空结果会让 Agent 以为工具跑通了，然后基于空结果继续推理。
    """
    started = time.perf_counter()
    headers = {"content-type": "application/json"}
    if TOOL_RUNTIME_TOKEN:
        headers["authorization"] = f"Bearer {TOOL_RUNTIME_TOKEN}"

    try:
        response = httpx.post(
            TOOL_RUNTIME_URL,
            json={"tool": tool_name, "arguments": arguments},
            headers=headers,
            timeout=TIMEOUT_SECONDS,
        )
    except httpx.RequestError as exc:
        return f"[tool-runtime unreachable] {tool_name}: {exc}"

    elapsed_ms = (time.perf_counter() - started) * 1000

    # 403 是 Permission Gate 拒绝，不是故障。要把它和网络错误区分开，
    # 否则 Agent 会以为是临时问题然后重试，而重试同样会被拒。
    if response.status_code == 403:
        detail = response.text.strip() or "denied by policy"
        return f"[denied] {tool_name}: {detail}"

    if response.status_code >= 400:
        return f"[tool-runtime error {response.status_code}] {tool_name}: {response.text}"

    payload = response.json()
    result = payload.get("result", payload)
    # 把耗时带回来，方便直接采薄工具回调的延迟开销。
    return f"{result}\n\n[thin-tool round trip: {elapsed_ms:.1f}ms]"


def lookup_order(order_id: str) -> str:
    """查询一笔订单的状态与明细。

    Args:
        order_id: 订单号。
    """
    return _call_tool_runtime("lookup_order", {"orderId": order_id})


def search_products(keyword: str, limit: int = 10) -> str:
    """按关键词检索商品。

    Args:
        keyword: 检索关键词。
        limit: 返回条数上限。
    """
    return _call_tool_runtime("search_products", {"keyword": keyword, "limit": limit})


def update_price(sku: str, price: float) -> str:
    """调整某个 SKU 的售价。

    这是一个写操作，一定要走薄工具回调，让它落到 Permission Gate 上。
    受限租户方案对写操作是不够的：进程级隔离拦不住一次合法凭证下的错误写入。

    Args:
        sku: 商品 SKU。
        price: 新售价。
    """
    return _call_tool_runtime("update_price", {"sku": sku, "price": price})


def thin_toolkit() -> list:
    """交给 Agent 的工具集合，全部没有本地执行逻辑。"""
    return [lookup_order, search_products, update_price]
