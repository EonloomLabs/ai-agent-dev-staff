'use client';

import { Check, Copy, ThumbsDown, ThumbsUp } from 'lucide-react';
import { useState, type ReactNode } from 'react';

/**
 * 可一键复制的提示词卡片。手册型产品的核心交互。
 *
 * 提示词必须走 `text` prop 而不是 children：MDX 会把正文里的 `{占位符}`
 * 当成 JSX 表达式求值，导致渲染期 ReferenceError。
 */
export function PromptCard({
  title,
  scene,
  text: raw,
}: {
  title: string;
  scene?: string;
  text: string;
}) {
  const [copied, setCopied] = useState(false);
  const text = raw.trim();

  // 把 {占位符} 高亮出来，让读者一眼看到哪些地方需要自己填
  const parts = text.split(/(\{[^{}]+\})/g);

  return (
    <div className="not-prose my-6 overflow-hidden rounded-xl border border-fd-border bg-fd-card">
      <div className="flex items-start justify-between gap-3 border-b border-fd-border bg-fd-muted/40 px-4 py-3">
        <div className="min-w-0">
          <p className="text-sm font-semibold text-fd-card-foreground">{title}</p>
          {scene ? (
            <p className="mt-0.5 text-xs text-fd-muted-foreground">{scene}</p>
          ) : null}
        </div>
        <button
          type="button"
          onClick={() => {
            void navigator.clipboard.writeText(text).then(() => {
              setCopied(true);
              setTimeout(() => setCopied(false), 1600);
            });
          }}
          className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-fd-border bg-fd-background px-2.5 py-1.5 text-xs font-medium text-fd-muted-foreground transition-colors hover:bg-fd-accent hover:text-fd-accent-foreground"
        >
          {copied ? <Check className="size-3.5" /> : <Copy className="size-3.5" />}
          {copied ? '已复制' : '复制'}
        </button>
      </div>
      <pre className="overflow-x-auto px-4 py-3 text-[13px] leading-relaxed whitespace-pre-wrap text-fd-card-foreground">
        {parts.map((part, i) =>
          /^\{[^{}]+\}$/.test(part) ? (
            <span
              key={i}
              className="rounded bg-fd-primary/12 px-1 py-0.5 font-medium text-fd-primary"
            >
              {part}
            </span>
          ) : (
            part
          ),
        )}
      </pre>
    </div>
  );
}

/** 差的问法 / 好的问法 并排对比。 */
export function Compare({
  badLabel = '大多数人这样问',
  goodLabel = '换成这样问',
  bad,
  good,
  note,
}: {
  badLabel?: string;
  goodLabel?: string;
  bad: ReactNode;
  good: ReactNode;
  note?: ReactNode;
}) {
  return (
    <div className="not-prose my-6">
      <div className="grid gap-3 md:grid-cols-2">
        <div className="rounded-xl border border-red-500/25 bg-red-500/[0.04] p-4">
          <p className="mb-2 flex items-center gap-1.5 text-xs font-semibold text-red-600 dark:text-red-400">
            <ThumbsDown className="size-3.5" />
            {badLabel}
          </p>
          <div className="text-sm leading-relaxed text-fd-foreground/85">{bad}</div>
        </div>
        <div className="rounded-xl border border-emerald-500/25 bg-emerald-500/[0.04] p-4">
          <p className="mb-2 flex items-center gap-1.5 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
            <ThumbsUp className="size-3.5" />
            {goodLabel}
          </p>
          <div className="text-sm leading-relaxed text-fd-foreground/85">{good}</div>
        </div>
      </div>
      {note ? (
        <p className="mt-2.5 text-xs leading-relaxed text-fd-muted-foreground">{note}</p>
      ) : null}
    </div>
  );
}

/** 带批注的人机对话回放。让读者看见过程，而不是只看见结论。 */
export function Dialog({ children }: { children: ReactNode }) {
  return <div className="not-prose my-6 space-y-2.5">{children}</div>;
}

export function Turn({
  who,
  note,
  children,
}: {
  who: 'user' | 'ai';
  note?: string;
  children: ReactNode;
}) {
  const isUser = who === 'user';
  return (
    <div className={isUser ? 'flex justify-end' : 'flex justify-start'}>
      <div className={`max-w-[85%] ${isUser ? 'items-end' : 'items-start'} flex flex-col`}>
        <span className="mb-1 px-1 text-[11px] font-medium text-fd-muted-foreground">
          {isUser ? '你' : 'AI'}
        </span>
        <div
          className={`rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed ${
            isUser
              ? 'rounded-br-sm bg-fd-primary text-fd-primary-foreground'
              : 'rounded-bl-sm border border-fd-border bg-fd-card text-fd-card-foreground'
          }`}
        >
          {children}
        </div>
        {note ? (
          <span className="mt-1 px-1 text-[11px] leading-relaxed text-fd-muted-foreground">
            ↑ {note}
          </span>
        ) : null}
      </div>
    </div>
  );
}

/** 图解包装：统一边框、留白与图注。SVG 直接写在 MDX 里，用 fd- 变量跟随主题。 */
export function Figure({
  caption,
  children,
}: {
  caption?: ReactNode;
  children: ReactNode;
}) {
  return (
    <figure className="not-prose my-6 rounded-xl border border-fd-border bg-fd-card p-4">
      <div className="[&_svg]:w-full [&_svg]:max-w-full">{children}</div>
      {caption ? (
        <figcaption className="mt-3 text-center text-xs leading-relaxed text-fd-muted-foreground">
          {caption}
        </figcaption>
      ) : null}
    </figure>
  );
}

/** 任务能否交给 AI 的二维光谱：横轴规则明确度，纵轴出错代价。 */
export function Spectrum({
  items,
}: {
  items: { label: string; rule: number; cost: number }[];
}) {
  const zone = (rule: number, cost: number) =>
    cost > 60 ? 'high' : rule > 55 ? 'safe' : 'check';
  const color = {
    safe: 'fill-emerald-500/85',
    check: 'fill-amber-500/85',
    high: 'fill-red-500/85',
  } as const;

  return (
    <div className="not-prose my-6 rounded-xl border border-fd-border bg-fd-card p-4">
      <svg viewBox="0 0 400 300" className="w-full" role="img" aria-label="任务适配光谱图">
        <defs>
          <marker id="ar" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
            <path d="M0,0 L7,3.5 L0,7 z" className="fill-fd-muted-foreground" />
          </marker>
        </defs>
        <rect x="45" y="20" width="330" height="230" rx="6" className="fill-fd-muted/30" />
        <line x1="210" y1="20" x2="210" y2="250" className="stroke-fd-border" strokeDasharray="4 4" />
        <line x1="45" y1="135" x2="375" y2="135" className="stroke-fd-border" strokeDasharray="4 4" />
        <text x="215" y="36" className="fill-fd-muted-foreground text-[9px]">出错代价高 · 必须人工把关</text>
        <text x="215" y="246" className="fill-fd-muted-foreground text-[9px]">规则明确 + 代价低 · 放心交给 AI</text>
        <line x1="45" y1="250" x2="375" y2="250" className="stroke-fd-muted-foreground" markerEnd="url(#ar)" />
        <line x1="45" y1="250" x2="45" y2="20" className="stroke-fd-muted-foreground" markerEnd="url(#ar)" />
        <text x="300" y="268" className="fill-fd-foreground text-[10px] font-medium">规则越明确 →</text>
        <text x="12" y="120" className="fill-fd-foreground text-[10px] font-medium" transform="rotate(-90 12 120)">
          出错代价越高 →
        </text>
        {items.map((it) => {
          const cx = 45 + (it.rule / 100) * 330;
          const cy = 250 - (it.cost / 100) * 230;
          return (
            <g key={it.label}>
              <circle cx={cx} cy={cy} r="6" className={color[zone(it.rule, it.cost)]} />
              <text
                x={cx}
                y={cy - 11}
                textAnchor="middle"
                className="fill-fd-foreground text-[10px]"
              >
                {it.label}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}
