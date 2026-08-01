# 第 4 周 · Native Agent Harness 与事件协议

对应课程页：[`/docs/basic/week-04`](../../apps/docs/content/docs/basic/week-04.mdx)

**这是整个程序员基础版最核心的一周。** 写完这个循环，你看任何 Agent 框架都能立刻定位它在哪一层做了什么。

## 怎么用

```bash
pnpm --filter @agent-os/example-week-04 test
```

第一次跑 **19 个全红**。只改 `src/agent-loop.ts`，不要改测试。

模型和工具都是桩，这一周不需要任何 API Key。

## 两个要实现的东西

| # | 函数 | 对应验收标准 |
| --- | --- | --- |
| 1 | `isDuplicateCall` | 重复 Tool Call 可检测 |
| 2 | `runAgentLoop` | 最大步骤数生效、可中途取消、可输出统一事件流 |

先写 `isDuplicateCall`（五条测试，独立且简单），再写循环。

## 三个容易翻车的地方

**取消要在进循环前先查一次。** 只在循环体里查的话，一个已经 abort 的 signal 还会白白调一次模型。测试专门测了这条。

**去重不能只比 `JSON.stringify`。** `{a:1,b:2}` 和 `{b:2,a:1}` 是同一个调用，但字符串不同。键排序后再序列化。

**工具抛错不该终止整个 Run。** 把错误当作反馈回灌给模型，让它自己换个办法。测试里有一条专门测这个：工具炸了之后模型应该还能给出最终答案。

## 一个真实的契约缺口

`@agent-os/contracts` 的 `StopReason` 是 `"stop" | "tool_call" | "length" | "error" | "aborted"`，描述的是**模型为什么停**。但你的循环停止原因是「预算超了」「检测到重复调用」，契约里根本没有对应值。

发 `run_end` 事件时你得做一次映射，映射规则见测试。这个缺口不是题目设计得不好，是真实存在的：**事件协议一旦上线就很难改**，所以第 4 周就要给它带版本号。第 9 周做 Trace Explorer 时你会再遇到它。

## 卡住了怎么办

1. 读测试。测试名就是需求，断言就是验收
2. 参考 `packages/harness-native/src/agent-loop.ts`
3. 实在过不去看 `solution/agent-loop.ts`

## 验证参考解

```bash
pnpm --filter @agent-os/example-week-04 test:solution
```

19 全绿，证明这套规格可满足。CI 会跑它。
