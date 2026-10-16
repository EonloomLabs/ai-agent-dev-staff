import type { ReactNode } from 'react';
import {
  asof,
  computerUseTools,
  hostedModels,
  openWeightModels,
  servingRuntimes,
  type HostedModel,
} from '@/content/data/models';

/**
 * 模型事实表的渲染组件。
 *
 * 全部字段来自 content/data/models.ts，这里一个事实都不硬写，
 * 包括日期戳。每季度改数据文件，这几个组件不用动。
 */

/** 未公开字段的统一呈现。留空是诚实，不是缺陷，所以要显式说出来。 */
function Unknown() {
  return <span className="text-fd-muted-foreground/70">未公开</span>;
}

function price(n: number) {
  return n < 1 ? n.toFixed(2) : String(n);
}

function Yes() {
  return <span className="text-emerald-600 dark:text-emerald-400">支持</span>;
}

function No() {
  return <span className="text-fd-muted-foreground">不支持</span>;
}

function Cap({ value }: { value: boolean | undefined }) {
  if (value === undefined) return <Unknown />;
  return value ? <Yes /> : <No />;
}

/** 页面顶部的数据截止日期戳。 */
export function ModelsAsOf() {
  return (
    <div className="not-prose my-6 rounded-xl border border-fd-border bg-fd-muted/40 px-4 py-3">
      <p className="text-sm text-fd-card-foreground">
        本页下半段事实表的数据截止 <strong>{asof}</strong>。
      </p>
      <p className="mt-1 text-xs leading-relaxed text-fd-muted-foreground">
        价格和上下文长度几周就可能变一次，看到这个日期离今天很远，就只把表当字段清单用，数字去每行链接的官方页面核。
      </p>
    </div>
  );
}

const th = 'px-3 py-2 text-left text-xs font-semibold text-fd-muted-foreground';
const td = 'px-3 py-2.5 align-top text-sm text-fd-card-foreground';

function Shell({ children }: { children: ReactNode }) {
  return (
    <div className="not-prose my-6 overflow-x-auto rounded-xl border border-fd-border bg-fd-card">
      <table className="w-full min-w-[46rem] border-collapse">{children}</table>
    </div>
  );
}

/** 托管模型表，按厂商分组。 */
export function HostedModelTable() {
  const vendors = [...new Set(hostedModels.map((m) => m.vendor))];

  return (
    <Shell>
      <thead>
        <tr className="border-b border-fd-border bg-fd-muted/40">
          <th className={th}>模型</th>
          <th className={th}>档位</th>
          <th className={th}>上下文</th>
          <th className={th}>输入 / 输出</th>
          <th className={th}>视觉输入</th>
          <th className={th}>工具调用</th>
        </tr>
      </thead>
      {vendors.map((vendor) => (
        <tbody key={vendor} className="border-t border-fd-border">
          <tr>
            <th
              colSpan={6}
              className="bg-fd-muted/20 px-3 py-1.5 text-left text-xs font-semibold text-fd-foreground"
            >
              {vendor}
            </th>
          </tr>
          {hostedModels
            .filter((m) => m.vendor === vendor)
            .map((m: HostedModel) => (
              <tr key={m.id} className="border-t border-fd-border/60">
                <td className={td}>
                  <a
                    href={m.source}
                    target="_blank"
                    rel="noreferrer"
                    className="font-medium text-fd-primary hover:underline"
                  >
                    {m.model}
                  </a>
                  <p className="mt-0.5 font-mono text-[11px] text-fd-muted-foreground">
                    {m.id}
                  </p>
                  {m.note ? (
                    <p className="mt-1 max-w-[18rem] text-xs leading-relaxed text-fd-muted-foreground">
                      {m.note}
                    </p>
                  ) : null}
                </td>
                <td className={td}>{m.tier}</td>
                <td className={td}>{m.context ?? <Unknown />}</td>
                <td className={td}>
                  ${price(m.priceIn)} / ${price(m.priceOut)}
                </td>
                <td className={td}>
                  <Cap value={m.vision} />
                </td>
                <td className={td}>
                  <Cap value={m.tools} />
                </td>
              </tr>
            ))}
        </tbody>
      ))}
      <tfoot>
        <tr className="border-t border-fd-border">
          <td colSpan={6} className="px-3 py-2 text-xs leading-relaxed text-fd-muted-foreground">
            价格是标准档、每百万 token 的美元价，不含批量档和缓存折扣。点模型名进官方定价页。
          </td>
        </tr>
      </tfoot>
    </Shell>
  );
}

/** 开放权重模型表。 */
export function OpenWeightTable() {
  return (
    <Shell>
      <thead>
        <tr className="border-b border-fd-border bg-fd-muted/40">
          <th className={th}>家族</th>
          <th className={th}>规模</th>
          <th className={th}>上下文</th>
          <th className={th}>许可证</th>
          <th className={th}>视觉输入</th>
          <th className={th}>工具调用</th>
        </tr>
      </thead>
      <tbody>
        {openWeightModels.map((m) => (
          <tr key={m.family} className="border-t border-fd-border/60">
            <td className={td}>
              <a
                href={m.source}
                target="_blank"
                rel="noreferrer"
                className="font-medium text-fd-primary hover:underline"
              >
                {m.family}
              </a>
              <p className="mt-0.5 text-[11px] text-fd-muted-foreground">{m.org}</p>
              {m.note ? (
                <p className="mt-1 max-w-[22rem] text-xs leading-relaxed text-fd-muted-foreground">
                  {m.note}
                </p>
              ) : null}
            </td>
            <td className={`${td} max-w-[12rem]`}>{m.scale}</td>
            <td className={td}>{m.context ?? <Unknown />}</td>
            <td className={td}>{m.license ?? <Unknown />}</td>
            <td className={td}>
              <Cap value={m.vision} />
            </td>
            <td className={td}>
              <Cap value={m.tools} />
            </td>
          </tr>
        ))}
      </tbody>
      <tfoot>
        <tr className="border-t border-fd-border">
          <td colSpan={6} className="px-3 py-2 text-xs leading-relaxed text-fd-muted-foreground">
            开放权重不等于开源，这几家公开的是权重加技术报告，训练数据不公开。许可证一律以仓库里的 LICENSE 原文为准。
          </td>
        </tr>
      </tfoot>
    </Shell>
  );
}

/** 私有化部署的推理方案表。 */
export function ServingTable() {
  return (
    <div className="not-prose my-6 overflow-x-auto rounded-xl border border-fd-border bg-fd-card">
      <table className="w-full min-w-[40rem] border-collapse">
        <thead>
          <tr className="border-b border-fd-border bg-fd-muted/40">
            <th className={th}>方案</th>
            <th className={th}>定位</th>
            <th className={th}>OpenAI 兼容端点</th>
            <th className={th}>什么时候选它</th>
          </tr>
        </thead>
        <tbody>
          {servingRuntimes.map((r) => (
            <tr key={r.name} className="border-t border-fd-border/60">
              <td className={td}>
                <a
                  href={r.source}
                  target="_blank"
                  rel="noreferrer"
                  className="font-medium text-fd-primary hover:underline"
                >
                  {r.name}
                </a>
              </td>
              <td className={`${td} max-w-[11rem]`}>{r.role}</td>
              <td className={td}>
                <Cap value={r.openaiCompatible} />
              </td>
              <td className={`${td} max-w-[22rem] leading-relaxed`}>{r.fit}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** computer use 这一类工具的厂商侧现状表。 */
export function ComputerUseTable() {
  return (
    <div className="not-prose my-6 overflow-x-auto rounded-xl border border-fd-border bg-fd-card">
      <table className="w-full min-w-[52rem] border-collapse">
        <thead>
          <tr className="border-b border-fd-border bg-fd-muted/40">
            <th className={th}>工具</th>
            <th className={th}>作用面</th>
            <th className={th}>动作词汇</th>
            <th className={th}>可用性</th>
          </tr>
        </thead>
        <tbody>
          {computerUseTools.map((t) => (
            <tr key={`${t.vendor}-${t.type}`} className="border-t border-fd-border/60">
              <td className={td}>
                <a
                  href={t.source}
                  target="_blank"
                  rel="noreferrer"
                  className="font-medium text-fd-primary hover:underline"
                >
                  {t.tool}
                </a>
                <p className="mt-0.5 text-[11px] text-fd-muted-foreground">{t.vendor}</p>
                <p className="mt-0.5 font-mono text-[11px] text-fd-muted-foreground">{t.type}</p>
                <p className="mt-1 max-w-[20rem] text-xs leading-relaxed text-fd-muted-foreground">
                  {t.note}
                </p>
              </td>
              <td className={`${td} max-w-[10rem]`}>{t.surface}</td>
              <td className={`${td} max-w-[14rem] leading-relaxed`}>{t.actions}</td>
              <td className={`${td} max-w-[14rem] leading-relaxed`}>
                {t.availability ?? <Unknown />}
              </td>
            </tr>
          ))}
        </tbody>
        <tfoot>
          <tr className="border-t border-fd-border">
            <td colSpan={4} className="px-3 py-2 text-xs leading-relaxed text-fd-muted-foreground">
              三家共有一条不会过期的结构，所以没列进表：模型只回动作，动作一律由你的应用执行。它决定了权限只能拦在你这一侧，展开在进阶版 A1。
            </td>
          </tr>
        </tfoot>
      </table>
    </div>
  );
}
