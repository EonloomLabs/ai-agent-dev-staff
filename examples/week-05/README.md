# 第 5 周 · Session / Context 精简版 + RAG 数据管道

对应课程页：[`/docs/basic/week-05`](../../apps/docs/content/docs/basic/week-05.mdx)

```bash
pnpm --filter @agent-os/example-week-05 test
```

25 条测试。只改 `src/rag-pipeline.ts`，不要改测试。

## 四块要实现的东西

| # | 函数 | 对应验收标准 |
| --- | --- | --- |
| 1 | `contentHash` | 同一文件重复上传不会重复索引 |
| 2 | `splitText` | 每个 Chunk 可追溯原文 |
| 3 | `createChunkStore` | 增量重建、租户隔离、级联删除 |
| 4 | `packContext` | 上下文预算裁剪 |

## 这一周真正的难点

不是「把文件塞进向量库」，那个一下午就写完了。难点是**让它可增量、可溯源、可删干净**，这才是生产和玩具的分界线。

**删除要连 contentHash 记录一起清。** 只删 Chunk 不删记录的话，用户删完再上传同一份文档会被去重短路，永远传不进去。测试里有一条专门测这个，也是最多人第一版会漏的。

**`packContext` 不能装满就停。** 遇到一条装不下的，要继续看后面有没有更小的能装进去。直接 `break` 会白白浪费预算。

**`overlap >= size` 要抛错。** 不校验的话 `step <= 0`，循环永远走不到头。

## 卡住了

读测试 → 看 `packages/rag-kit/` → 最后才看 `solution/rag-pipeline.ts`。

```bash
pnpm --filter @agent-os/example-week-05 test:solution   # 25 全绿
```
