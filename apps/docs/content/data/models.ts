/**
 * 前沿模型的易变事实，/docs/models 的事实表从这里读。
 *
 * 为什么要有这个文件：易变的事实一旦散进正文，维护成本就按页数增长，
 * 结果是干脆不写，该给判断依据的地方一个事实也不给。集中到这里之后，
 * 每季度只改这一个文件和 asof，五十多页正文一行不动。
 *
 * 维护约定：
 *
 * 1. 只放会过期的事实。上下文长度、价格、是否支持视觉输入、是否支持工具调用
 *    写在这里；怎么选、怎么测、怎么读 model card 写在页面正文里，那部分不会过期。
 * 2. 不放跑分和排名。榜单的保鲜期比价格还短，而且和学习者的真实任务相关性很弱，
 *    写进来等于提供一个会骗人的事实。选型靠自己那套对照测试，不靠这张表。
 * 3. 每条记录必须带 source，指向厂商第一手页面。这张表的作用是告诉学习者
 *    该核哪几个字段，默认动作是点开 source 自己核一遍，而不是信这里的数字。
 * 4. 查不到确切数字的字段留 undefined，不要补一个猜出来的值。页面会把它渲染成
 *    未公开，这比一个看起来精确的假数字诚实，而且空白本身就是教学内容：
 *    厂商没公开的字段，你在选型报告里也不能当事实用。
 * 5. 价格一律是标准档、按百万 token 计的美元价，不含批量档和缓存折扣。
 *    分段计价、长上下文加价这类结构写进 note，因为结构比数字稳定。
 *
 * 核对方式见 /docs/models 上半段，那一段讲的就是这些字段各自去哪查。
 */

/** 数据截止日期。改任何一条记录都要同时改这里，页面顶部的日期戳读的是它。 */
export const asof = '2026-10-16';

/** 托管模型（闭源权重，只能通过厂商 API 调用）。每家取旗舰、主力、小模型三档。 */
export const hostedModels = [
  {
    vendor: 'Anthropic',
    model: 'Claude Fable 5.1',
    id: 'claude-fable-5-1',
    tier: '旗舰',
    context: '1M',
    priceIn: 10,
    priceOut: 50,
    vision: true,
    tools: true,
    note: '思考不可关闭，深度用 effort 档位控制',
    source: 'https://platform.claude.com/docs/en/about-claude/pricing',
  },
  {
    vendor: 'Anthropic',
    model: 'Claude Opus 5.5',
    id: 'claude-opus-5-5',
    tier: '主力',
    context: '1M',
    priceIn: 4,
    priceOut: 20,
    vision: true,
    tools: true,
    note: undefined,
    source: 'https://platform.claude.com/docs/en/about-claude/pricing',
  },
  {
    vendor: 'Anthropic',
    model: 'Claude Sonnet 5.5',
    id: 'claude-sonnet-5-5',
    tier: '主力（偏速度）',
    context: '1M',
    priceIn: 2,
    priceOut: 10,
    vision: true,
    tools: true,
    note: undefined,
    source: 'https://platform.claude.com/docs/en/about-claude/pricing',
  },
  {
    vendor: 'Anthropic',
    model: 'Claude Haiku 5.5',
    id: 'claude-haiku-5-5',
    tier: '小模型',
    context: '1M',
    priceIn: 0.1,
    priceOut: 0.5,
    vision: true,
    tools: true,
    note: '这个价位是十万 token 以内的提示，超过之后另一档',
    source: 'https://platform.claude.com/docs/en/about-claude/pricing',
  },
  {
    vendor: 'OpenAI',
    model: 'GPT-6 Astra',
    id: 'gpt-6-astra',
    tier: '旗舰',
    context: '1.05M',
    priceIn: 10,
    priceOut: 50,
    vision: true,
    tools: true,
    note: '输入超过 27.2 万 token 走长上下文价',
    source: 'https://developers.openai.com/api/docs/pricing',
  },
  {
    vendor: 'OpenAI',
    model: 'GPT-6.1 Sol',
    id: 'gpt-6.1-sol',
    tier: '主力',
    context: '1.05M',
    priceIn: 2,
    priceOut: 10,
    vision: true,
    tools: true,
    note: undefined,
    source: 'https://developers.openai.com/api/docs/pricing',
  },
  {
    vendor: 'OpenAI',
    model: 'GPT-6 Luna',
    id: 'gpt-6-luna',
    tier: '小模型',
    context: '1.05M',
    priceIn: 0.1,
    priceOut: 0.5,
    vision: true,
    tools: true,
    note: undefined,
    source: 'https://developers.openai.com/api/docs/pricing',
  },
  {
    vendor: 'Google',
    model: 'Gemini 4 Argon',
    id: 'gemini-4-argon',
    tier: '旗舰',
    context: undefined,
    priceIn: 2,
    priceOut: 10,
    vision: true,
    tools: true,
    note: '定价页只写了生成侧可到 1M，没标输入窗口，要去模型页核。部分价格 2026-12-01 起翻倍',
    source: 'https://ai.google.dev/gemini-api/docs/pricing',
  },
  {
    vendor: 'Google',
    model: 'Gemini 3.1 Pro Preview',
    id: 'gemini-3.1-pro-preview',
    tier: '主力',
    context: undefined,
    priceIn: 2,
    priceOut: 12,
    vision: true,
    tools: true,
    note: '分段计价：提示超过 20 万 token 后输入 4、输出 18',
    source: 'https://ai.google.dev/gemini-api/docs/pricing',
  },
  {
    vendor: 'Google',
    model: 'Gemini 3.8 Flash',
    id: 'gemini-3.8-flash',
    tier: '小模型',
    context: undefined,
    priceIn: 0.75,
    priceOut: 3.75,
    vision: true,
    tools: true,
    note: '2027-01-01 起输入涨到 1.5',
    source: 'https://ai.google.dev/gemini-api/docs/pricing',
  },
] as const;

/**
 * 开放权重模型（权重可下载，可以自己部署）。
 *
 * 注意这里写的是开放权重，不是开源。这几家公开的都是权重加一份技术报告，
 * 训练数据不公开，许可证也各家各样，和 MIT 那种开源不是一回事。
 *
 * license 和 context 留空的那几行不是漏了，是官方模型卡里确实没有给出
 * 可直接引用的字段。选型报告里遇到这种情况，正确做法是去仓库读 LICENSE
 * 原文和 config.json，而不是抄第三方汇总页。
 */
export const openWeightModels = [
  {
    family: 'DeepSeek V4',
    org: 'DeepSeek',
    scale: 'Pro 1.6T 总参 / 49B 激活，Flash 285B / 13B',
    context: '1M',
    license: 'MIT',
    vision: undefined,
    tools: true,
    note: '开放权重里许可最宽松的一档，权重和代码都是 MIT',
    source: 'https://huggingface.co/deepseek-ai/DeepSeek-V4-Pro',
  },
  {
    family: 'Qwen3.8',
    org: '阿里 Qwen',
    scale: '27B 稠密，另有 2.4T / 95B 激活的 MoE',
    context: '262144 原生，YaRN 可扩到 1M',
    license: undefined,
    vision: false,
    tools: true,
    note: '开放权重版是纯文本，没有托管版 Max 的视觉输入和默认 1M 窗口。同名不等于同能力，这是这张表最该记住的一条。许可以仓库 LICENSE 为准，前代 Qwen3 是 Apache-2.0',
    source: 'https://huggingface.co/Qwen/Qwen3.8-27B',
  },
  {
    family: 'Kimi K3',
    org: '月之暗面',
    scale: '2.8T 总参 / 104B 激活',
    context: '1M',
    license: 'Kimi K3 License（自有许可）',
    vision: true,
    tools: true,
    note: '原生视觉输入。许可对月活过亿或月收入超两千万美元的商业产品有附加条件，MaaS 另需单独协议，内部使用豁免',
    source: 'https://huggingface.co/moonshotai/Kimi-K3',
  },
  {
    family: 'GLM-5.3',
    org: 'Z.ai',
    scale: 'MoE，官方卡未给出可直接引用的总参口径',
    context: undefined,
    license: undefined,
    vision: undefined,
    tools: true,
    note: '官方卡里 1M 和 30 万两个数字都出现在评测脚注里，是评测设定不是原生窗口，所以这里留空。许可以仓库 LICENSE 为准，前代 GLM-5.2 是 MIT',
    source: 'https://huggingface.co/zai-org/GLM-5.3',
  },
] as const;

/**
 * 可私有化部署的推理方案。
 *
 * 这几个都暴露 OpenAI 兼容的 /v1/chat/completions，所以在你第 2 周的
 * Model Gateway 里它们就是第三个 Provider，换个 baseURL 的事，不需要新抽象。
 *
 * 要留意的不是怎么接，是接上之后少了什么：结构化输出、严格工具调用、
 * 并行工具调用这几项在本地端点上经常缺失或者只是提示词层面的模拟。
 * 这正是 capability 预检存在的理由。
 */
export const servingRuntimes = [
  {
    name: 'vLLM',
    role: '数据中心级吞吐，多卡 GPU',
    openaiCompatible: true,
    fit: '生产私有化交付的默认选择，连续批处理和 PagedAttention 的吞吐优势在并发上来之后才体现',
    source: 'https://docs.vllm.ai/en/latest/serving/openai_compatible_server.html',
  },
  {
    name: 'SGLang',
    role: '集群服务与模型网关',
    openaiCompatible: true,
    fit: '和 vLLM 同一量级的选择，前缀缓存命中率高的场景（长系统提示、多轮）更占优',
    source: 'https://docs.sglang.ai/',
  },
  {
    name: 'llama.cpp',
    role: '单机或边缘，GGUF 量化',
    openaiCompatible: true,
    fit: 'CPU 或单卡就能跑，llama-server 子命令直接给出兼容端点，适合做本地冒烟测试',
    source: 'https://github.com/ggml-org/llama.cpp',
  },
  {
    name: 'Ollama',
    role: '本地单机，开箱即用',
    openaiCompatible: true,
    fit: '上手最快，默认是自家 /api/chat，要走兼容层得用 /v1，接 Gateway 时注意这个差别',
    source: 'https://docs.ollama.com/openai',
  },
] as const;

/**
 * computer use 这一类工具的厂商侧现状。
 *
 * 为什么它在这个文件里：工具的 type 字符串、作用面、支持哪些模型，这几项
 * 换一个季度就不一样，正是最该集中的那类事实。而它在 Agent 里是什么位置、
 * 为什么路径白名单在它身上失效，这些是方法，写在进阶版 A1 的正文里。
 *
 * 三家有一条完全一致的结构，表里没有单独列，因为它不会过期，写进了 A1 正文：
 * 模型只回动作，动作一律由你的应用执行。所以权限只能拦在你这一侧。
 */
export const computerUseTools = [
  {
    vendor: 'Anthropic',
    tool: 'computer 工具集',
    type: 'computer_toolset_20260801',
    surface: '整个桌面',
    actions: '17 个成员工具，截图、点击、拖拽、按键、滚动、等待',
    availability: 'Claude API 与 Google Cloud 正式可用，Bedrock 与 Microsoft Foundry 仍是 beta',
    note: 'type 字符串带日期后缀，换版本等于换工具名。5.5 之后的模型调用旧的 computer_20251124 会直接报错，升级模型时会撞上',
    source: 'https://platform.claude.com/docs/en/agents-and-tools/tool-use/computer-use-tool',
  },
  {
    vendor: 'Anthropic',
    tool: 'browser 工具集',
    type: 'browser_toolset_20260801',
    surface: '一个浏览器',
    actions: '默认 27 个成员工具，另有 4 个默认关闭：执行 JS、上传文件、读控制台、读网络',
    availability: 'Claude API 与 Google Cloud',
    note: '能读无障碍树和元素引用，不只靠像素，所以策略层拿得到比坐标更有语义的东西。默认关掉的那 4 个正是权限面积最大的 4 个，这个默认值本身就是一条设计示范',
    source: 'https://platform.claude.com/docs/en/agents-and-tools/tool-use/browser-use-tool',
  },
  {
    vendor: 'OpenAI',
    tool: 'computer 工具',
    type: 'computer',
    surface: '浏览器或操作系统，取决于你的动作处理器接到哪里',
    actions: '点击、双击、拖拽、移动、滚动、按键、输入、等待、截图',
    availability: undefined,
    note: '一次 computer_call 回的是一个有序动作数组，不是单个动作，所以执行器要按序执行并且中途可中断。这一页没有列支持的模型清单，要去模型页核',
    source: 'https://developers.openai.com/api/docs/guides/tools-computer-use',
  },
  {
    vendor: 'Google',
    tool: 'computer_use 工具',
    type: 'computer_use',
    surface: 'browser / mobile / desktop 三档，由 environment 参数选',
    actions: '预定义动作，可以用 excluded_predefined_functions 剔掉再换成自己的',
    availability: 'Gemini 4 Argon、Gemini 3.8 Flash（官方推荐）、Gemini 3.5 Flash-Lite、Gemini 3 Flash Preview',
    note: '坐标归一化成 0 到 999 的整数，由你的客户端换算到真实视口。注入检测 enable_prompt_injection_detection 默认关闭，要自己打开',
    source: 'https://ai.google.dev/gemini-api/docs/computer-use',
  },
] as const;

export type HostedModel = (typeof hostedModels)[number];
export type OpenWeightModel = (typeof openWeightModels)[number];
export type ServingRuntime = (typeof servingRuntimes)[number];
export type ComputerUseTool = (typeof computerUseTools)[number];
