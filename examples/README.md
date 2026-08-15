# 起手代码仓

对标 AI-For-Beginners 的 notebook，但换成**测试即规格**的形式：

```text
跑 pnpm test → 一片红 → 照着测试实现 → 全绿 → 通关
```

测试文件就是这一周的验收标准，一条测试对应一条要求。你不需要猜「做到什么程度算完成」，绿灯就是完成。

## 已有的例子

| 目录 | 周次 | 测试数 | 你要实现什么 |
| --- | --- | --- | --- |
| [`week-03/`](./week-03/) | 第 3 周 · Tool Runtime | 26 | Registry、Permission Gate、沙箱路径校验、幂等键、审计脱敏、统一 Executor |
| [`week-04/`](./week-04/) | 第 4 周 · Agent Harness | 19 | Tool Call 去重、Agent Loop、三道拦截、统一事件流 |
| [`week-05/`](./week-05/) | 第 5 周 · RAG 数据管道 | 25 | 内容哈希去重、切分、增量重建、级联删除、上下文预算 |
| [`week-06/`](./week-06/) | 第 6 周 · 检索系统 | 24 | 权限前置过滤、RRF 融合、引用绑定、无答案检测 |
| [`week-09/`](./week-09/) | 第 9 周 · 平台化 | 30 | Agent Registry、能力协商、Trace 折叠与脱敏、Eval 门禁 |

合计 124 条测试。这五周是程序员基础版里最适合用这种方式学的：**逻辑密度高、不依赖任何外部服务、跑不跑得通有客观标准**。

不做的五周：第 2、7、8 周依赖真实 Provider 和基础设施（要么起容器要么 mock 掉一半，红绿信号就不干净了），第 1、10 周的产出是 ADR、架构图、压测报告、Runbook，本来就不是代码。

## 怎么开始

```bash
pnpm install
pnpm --filter @agent-os/example-week-03 test
```

然后打开对应目录的 README，它会告诉你从哪个函数开始、有哪几个坑。

边写边看：

```bash
pnpm --filter @agent-os/example-week-03 test:watch
```

## 目录结构

```text
week-03/
  src/tool-runtime.ts        ← 你改这个，里面全是 TODO
  src/tool-runtime.test.ts   ← 规格说明书，不要改
  solution/tool-runtime.ts   ← 参考解，卡死了再看
  vitest.config.ts           ← 用别名切换 src / solution
  README.md
```

`src` 和 `solution` 导出同一套接口，测试通过 `#impl` 别名引用其中一个：

```bash
pnpm --filter @agent-os/example-week-03 test           # 跑 src，应该红
pnpm --filter @agent-os/example-week-03 test:solution  # 跑 solution，应该绿
```

## 为什么要有 solution

不只是给学习者兜底，更重要的是**防止题目本身写错**。

一套规格如果没有任何实现验证过，很容易出现自相矛盾或者根本做不到的断言，学习者会卡在一道无解的题上还以为是自己菜。`test:solution` 全绿就是这套规格可满足的证明。改完规格记得在本地跑一遍：

```bash
pnpm examples:test:solution
```

## 和仓库主测试的关系

`examples/` **不参与**根目录的 `pnpm test` 和 `pnpm typecheck`。

原因很直白：起手代码本来就该是红的，让它进主测试会让整个仓库长期处于失败状态，`pnpm test` 就失去意义了。

```bash
pnpm test                    # 只跑 packages 和 apps，应该全绿
pnpm examples:test           # 跑起手代码的 stub，预期是红的
pnpm examples:test:solution  # 跑参考解，必须全绿
```

## 卡住了的顺序

1. **读测试**。测试名是需求描述，断言是验收条件。九成的卡住是没读懂要求，不是不会写
2. **看对应的 `packages/`**。`week-03` 对应 `packages/tool-runtime/`，`week-04` 对应 `packages/harness-native/`。注意它们只覆盖了一部分要求
3. **看 `solution/`**

看参考解之前先问自己：我是不知道怎么写，还是没读懂需求？后者的话回去读测试更有用。
