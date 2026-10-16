export const appName = 'AI Agent 工程师课程';
export const docsRoute = '/docs';
export const docsImageRoute = '/og/docs';
export const docsContentRoute = '/llms.mdx/docs';

export const gitConfig = {
  user: 'chuhemiao',
  repo: 'ai-agent-dev-staff',
  branch: 'main',
};

/**
 * 课程事实数字的单一出处。
 *
 * 约束：周期、课数、页数这类会随改版漂移的数字，页面里一律不要硬写，
 * 从这里读。首页曾因为自己写死课数和周期，在课程改版后过期两个多月。
 * 新增同类数字也加到这里，不要散回各页面。
 */
export const courseFacts = {
  hook: {
    /** 小白科普版的小课数量 */
    lessonCount: 12,
    /** 读完全部小课的预计时长 */
    readingTime: '约一小时',
  },
  basic: {
    /** 程序员基础版精简主线的周数，2026-07-21 改版压缩后的口径 */
    weekCount: 10,
  },
} as const;
