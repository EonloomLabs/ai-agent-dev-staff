#!/usr/bin/env python3
"""把 MDX 里的内联 SVG 抽出来渲染成 PNG，用于检查几何布局。
用法: python3 svgcheck.py <mdx路径> [第几个svg,默认0] [输出名]
"""
import re, subprocess, sys, pathlib

OUT = pathlib.Path(__file__).parent

COLORS = {
    'fill-fd-muted/60': '#ececec', 'fill-fd-muted/50': '#f0f0f0', 'fill-fd-muted/40': '#f3f3f3',
    'fill-fd-muted/30': '#f6f6f6', 'fill-fd-muted/60': '#ececec',
    'stroke-fd-border': '#d4d4d4', 'fill-fd-card': '#ffffff',
    'fill-fd-primary/10': '#e9e9f8', 'fill-fd-primary/12': '#e6e6f7',
    'fill-fd-primary/[0.07]': '#f0f0fb', 'stroke-fd-primary/30': '#9a9ad0',
    'stroke-fd-primary/35': '#9a9ad0', 'stroke-fd-primary/25': '#b0b0dd',
    'fill-emerald-500/12': '#ddf6e8', 'fill-emerald-500/10': '#e2f7eb',
    'stroke-emerald-500/35': '#4ade80', 'stroke-emerald-500/40': '#4ade80',
    'stroke-emerald-500/25': '#86efac', 'fill-emerald-500/85': '#22c55e',
    'fill-emerald-500/20': '#d1fae5', 'fill-emerald-500': '#22c55e',
    'fill-amber-500/12': '#fdf1d8', 'stroke-amber-500/40': '#f59e0b',
    'stroke-amber-500/35': '#f59e0b', 'fill-amber-500/85': '#f59e0b',
    'fill-amber-500': '#f59e0b', 'fill-amber-500/10': '#fef3e2',
    'fill-red-500/[0.05]': '#fdecec', 'fill-red-500/[0.06]': '#fdeaea',
    'fill-red-500/10': '#fde8e8', 'fill-red-500/12': '#fde5e5',
    'stroke-red-500/25': '#ef4444', 'stroke-red-500/20': '#f87171',
    'fill-red-500/70': '#ef4444', 'fill-red-500/85': '#ef4444', 'fill-red-500': '#ef4444',
    'stroke-fd-primary': '#5b5bab', 'fill-fd-primary': '#5b5bab',
    'stroke-red-500': '#ef4444', 'stroke-fd-muted-foreground': '#8a8a8a',
    'fill-fd-foreground': '#171717', 'fill-fd-muted-foreground': '#737373',
    'fill-fd-card-foreground': '#171717',
    'stroke-amber-500': '#f59e0b', 'stroke-emerald-500': '#22c55e',
    'stroke-fd-card': '#ffffff', 'fill-fd-background': '#ffffff',
    'fill-red-600': '#dc2626', 'fill-emerald-600': '#16a34a', 'fill-white': '#ffffff',
    'fill-amber-600': '#d97706',
    'fill-emerald-500/[0.07]': '#eefaf3', 'fill-amber-500/[0.07]': '#fef7ea',
    'stroke-emerald-500/30': '#86efac',
}


UNKNOWN = set()


def conv(m):
    fill = stroke = None
    weight = ''
    size = '11'
    for tok in m.group(1).split():
        if tok.startswith('dark:'):
            continue
        if tok.startswith('text-['):
            size = re.search(r'\[(\d+)px\]', tok).group(1)
            continue
        if tok == 'font-medium':
            weight = ' font-weight="500"'
            continue
        if tok == 'font-bold':
            weight = ' font-weight="700"'
            continue
        c = COLORS.get(tok)
        if c is None:
            UNKNOWN.add(tok)
            continue
        if tok.startswith('fill'):
            fill = c
        else:
            stroke = c
    out = ''
    if fill:
        out += f' fill="{fill}"'
    if stroke:
        out += f' stroke="{stroke}"'
    return f'{out} font-size="{size}"{weight}'


def main():
    mdx = pathlib.Path(sys.argv[1])
    idx = int(sys.argv[2]) if len(sys.argv) > 2 else 0
    name = sys.argv[3] if len(sys.argv) > 3 else mdx.stem
    svgs = re.findall(r'(<svg viewBox.*?</svg>)', mdx.read_text(encoding='utf-8'), re.S)
    if not svgs:
        print('no svg found')
        return 1
    svg = svgs[idx]
    svg = re.sub(r'\sclassName="([^"]*)"', conv, svg)
    # JSX 驼峰属性 → SVG 连字符属性（React 会自动做，独立 SVG 必须手工转）
    for camel, kebab in [
        ('textAnchor', 'text-anchor'), ('strokeWidth', 'stroke-width'),
        ('strokeDasharray', 'stroke-dasharray'), ('markerEnd', 'marker-end'),
        ('markerStart', 'marker-start'), ('markerWidth', 'markerWidth'),
        ('strokeLinecap', 'stroke-linecap'), ('fontWeight', 'font-weight'),
        ('dominantBaseline', 'dominant-baseline'), ('clipPath', 'clip-path'),
    ]:
        svg = svg.replace(f'{camel}=', f'{kebab}=')
    svg = svg.replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" '
                      'style="font-family:-apple-system,sans-serif;background:#fff" ', 1)
    leftover = svg.count('className')
    p = OUT / f'{name}.svg'
    p.write_text(svg, encoding='utf-8')
    png = OUT / f'{name}.svg.png'
    png.unlink(missing_ok=True)
    subprocess.run(['qlmanage', '-t', '-s', '1240', '-o', str(OUT), str(p)],
                   capture_output=True)
    print(f'{png}  (未转换的 className: {leftover})')
    if UNKNOWN:
        print('  ⚠ 色值表里没有的 class（脚本会丢样式，浏览器里可能是正常的）:', sorted(UNKNOWN))
    return 0


if __name__ == '__main__':
    sys.exit(main())
