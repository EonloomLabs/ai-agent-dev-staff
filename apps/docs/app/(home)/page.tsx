import Link from 'next/link';
import { Card, Cards } from 'fumadocs-ui/components/card';
import {
  Sparkles,
  Briefcase,
  GraduationCap,
  Rocket,
} from 'lucide-react';
import { courseFacts } from '@/lib/shared';

// 周期、课数、页数这类数字不要在本文件里硬写，一律从 lib/shared.ts 的
// courseFacts 读，否则课程改版后首页会悄悄过期。
const products = [
  {
    href: '/docs/hook',
    icon: <Sparkles />,
    title: 'AI 小白科普版',
    description: `写给完全不懂技术的你。${courseFacts.hook.lessonCount} 节小课看懂 AI 和 AI Agent 到底是什么，不教编程，只求讲透。`,
    tag: '零基础 · 科普',
  },
  {
    href: '/docs/general',
    icon: <Briefcase />,
    title: 'AI 超级普通版',
    description:
      '产品/运营/设计/财务/销售/客服/HR/行政等非程序员岗位的 AI 实战手册，只讲会用不讲原理。',
    tag: '非程序员 · 实战',
  },
  {
    href: '/docs/basic',
    icon: <GraduationCap />,
    title: '程序员基础版',
    description:
      '就业上岗课程，交付可演示、可部署的 Agent OS，目标是找到一份 AI Agent 开发工程师的工作。',
    tag: '工程师 · 就业',
  },
  {
    href: '/docs/advanced',
    icon: <Rocket />,
    title: '程序员进阶版',
    description:
      'Senior / Staff 竞争力：Pi 源码精读、多框架配对、Runtime 平台化、Multi-Agent、A2A。',
    tag: '工程师 · 进阶',
  },
];

export default function HomePage() {
  return (
    <div className="flex flex-col items-center">
      <section className="flex flex-col items-center text-center gap-4 px-4 pt-16 pb-10 max-w-2xl">
        <h1 className="text-3xl md:text-4xl font-bold">AI Agent 课程体系</h1>
        <p className="text-fd-muted-foreground text-base md:text-lg">
          从完全不懂技术到 AI Agent 开发工程师，四条产品线覆盖不同起点和目标。
          按自己现在所在的位置选一条路径开始，不需要从头读到尾。
        </p>
        <div className="flex flex-wrap justify-center gap-3 mt-2">
          <Link
            href="/docs/hook"
            className="rounded-full bg-fd-primary text-fd-primary-foreground px-5 py-2 text-sm font-medium"
          >
            零基础？从科普版开始
          </Link>
          <Link
            href="/docs/basic"
            className="rounded-full border border-fd-border px-5 py-2 text-sm font-medium"
          >
            想转行做工程师？看程序员基础版课表
          </Link>
        </div>
      </section>

      <section className="w-full max-w-4xl px-4 pb-16">
        <Cards>
          {products.map((product) => (
            <Card
              key={product.href}
              icon={product.icon}
              title={
                <span className="flex items-center gap-2">
                  {product.title}
                  <span className="text-xs font-normal text-fd-muted-foreground">
                    {product.tag}
                  </span>
                </span>
              }
              description={product.description}
              href={product.href}
            />
          ))}
        </Cards>
      </section>

      <section className="w-full max-w-4xl px-4 pb-20">
        <h2 className="text-xl font-semibold mb-4 text-center">四条产品线怎么选</h2>
        <ol className="flex flex-col gap-3 text-sm text-fd-muted-foreground">
          <li>
            <strong className="text-fd-foreground">完全没接触过 AI</strong> → 先看
            《AI 小白科普版》，{courseFacts.hook.readingTime}建立 AI 和 AI Agent
            的基本认知。
          </li>
          <li>
            <strong className="text-fd-foreground">日常工作想用上 AI，但不是程序员</strong> →
            看《AI 超级普通版》，按岗位挑模板直接套用。
          </li>
          <li>
            <strong className="text-fd-foreground">想转行做 AI Agent 开发工程师</strong> →
            从《程序员基础版》开始，约 {courseFacts.basic.weekCount} 周搭出一个可上线的
            Agent OS，作为求职作品集。
          </li>
          <li>
            <strong className="text-fd-foreground">已有基础，想要 Senior / Staff 竞争力</strong> →
            完成程序员基础版主线后接《程序员进阶版》，补齐 Pi 源码、多框架配对与平台化能力。
          </li>
        </ol>
      </section>
    </div>
  );
}
