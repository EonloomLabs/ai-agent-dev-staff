# 内容分发素材库

这个目录用来把 `COURSE-HOOK.md`（小白科普版）和 `COURSE-GENERAL.md`（超级普通版）里的内容，改写成各平台能直接发布的素材。和根目录的 `COURSE-*.md`、`apps/docs` 是两套东西：

| 目录 | 定位 | 是否对外发布 |
| --- | --- | --- |
| 根目录 `COURSE-HOOK.md` / `COURSE-GENERAL.md` | 课程内部编辑手稿 | 不发布，只在仓库里 |
| `apps/docs`（`/docs/hook`、`/docs/general`） | 课程正文的对外网页 | 发布 |
| 本目录 `content/` | 把课程内容拆解、改写成的各平台营销素材 | **仅 `content/blog/` 之后会同步一份对外**，其余目录内容手动发到对应平台，仓库里只留素材 |

## 目录结构

```text
content/
  video/         视频脚本（口播稿、分镜提示、时长标注）
  xiaohongshu/   小红书图文笔记（含标题 A/B、封面文案建议）
  blog/          长文，微信公众号和博客共用同一份，不单独改写；后续挑选部分同步到 apps/docs 或独立 blog 页面对外发布
  other/         尚未固定平台的素材（视频号、知乎等），先放这里，成型后再拆专属目录
```

每个平台目录下按产品拆文件，例如 `video/hook.md`、`video/general.md`，对应 `COURSE-HOOK.md` / `COURSE-GENERAL.md` 两条产品线。

## 写作规则

沿用课程正文的写作规则（详见 `COURSE-HOOK.md` / `COURSE-GENERAL.md` 开头的使用说明）：减少破折号和引号滥用，语气自然，像人写的。可复制的提示词/文案模板优先用代码框呈现。
