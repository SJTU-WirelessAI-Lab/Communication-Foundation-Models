# -*- coding: utf-8 -*-
"""把参考站（Low-Altitude-Dataset）的 style.css 作为基底，追加本站扩展样式。

用法：python tools/build_css.py <参考站 style.css 路径>
"""
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DST = ROOT / "assets" / "style.css"

EXT = r'''

/* ==========================================================================
   Communication Foundation Models — 站点扩展
   ========================================================================== */

html { scroll-padding-top: 76px; }
.brand-mark { font-size: 12.5px; letter-spacing: .04em; }
.hero h1 { font-weight: 780; }

.badge-code {
  font-family: var(--mono); font-size: 11px; font-weight: 600; color: var(--text-3);
  background: var(--bg-alt); padding: 3px 8px; border-radius: 6px; letter-spacing: .02em;
}

/* ---------- 卡片键值行 ---------- */
.kv { display: flex; flex-direction: column; gap: 5px; }
.kv-row { display: grid; grid-template-columns: 58px 1fr; gap: 8px; font-size: 12.5px; line-height: 1.5; }
.kv-k {
  color: var(--text-3); font-weight: 650; font-size: 11.5px;
  letter-spacing: .02em; padding-top: 1px;
}
.kv-v { color: var(--text-2); min-width: 0; overflow-wrap: anywhere; }
.kv-v.mono { font-family: var(--mono); font-size: 12px; }

/* ---------- 折叠详情 ---------- */
details.more { border-top: 1px dashed var(--border); padding-top: 10px; }
details.more summary {
  cursor: pointer; font-size: 12px; font-weight: 600; color: var(--text-3);
  list-style: none; display: flex; align-items: center; gap: 6px; user-select: none;
}
details.more summary::-webkit-details-marker { display: none; }
details.more summary::before {
  content: "\25B8"; font-size: 10px; transition: transform .15s; color: var(--text-3);
}
details.more[open] summary::before { transform: rotate(90deg); }
details.more summary:hover { color: var(--accent); }
details.more .more-body { margin-top: 9px; display: flex; flex-direction: column; gap: 6px; }
details.more .more-body p { margin: 0; font-size: 12px; color: var(--text-2); line-height: 1.55; overflow-wrap: anywhere; }
details.more .more-body .lbl { color: var(--text-3); font-weight: 650; }

.mod.none { background: #f1f2f5; color: var(--text-3); border-color: #e2e5ec; }

/* ---------- 图例补充 ---------- */
.chips-hint { font-size: 11.5px; color: var(--text-3); margin-left: 2px; }
.toolbar-row.is-off { opacity: .45; pointer-events: none; }

/* ---------- 矩阵段 ---------- */
table.matrix td.l, table.matrix th.l { text-align: left; }
table.matrix td.wrap, table.matrix th.wrap { white-space: normal; min-width: 158px; }
table.matrix th, table.matrix td { padding: 10px 12px; }
table.matrix td.p {
  font-family: var(--mono); font-size: 11.5px; color: var(--text-2);
  white-space: normal; max-width: 168px; text-align: right;
}
table.matrix td.mid { font-family: var(--mono); font-size: 12px; color: var(--text-2); }
table.matrix td .sub { display: block; font-size: 10.5px; color: var(--text-3); font-weight: 500; margin-top: 1px; }
table.matrix td.name .code {
  font-family: var(--mono); font-size: 10.5px; color: var(--text-3);
  background: var(--bg-alt); padding: 1px 5px; border-radius: 4px; margin-right: 7px; font-weight: 600;
}
table.matrix tbody tr:hover { background: #f8f9fc; }
table.matrix thead th.sortable { cursor: pointer; user-select: none; }
table.matrix thead th.sortable:hover { color: var(--accent); }
table.matrix td.dim { color: var(--text-3); }

/* ---------- 统计图 ---------- */
.fig-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(420px, 1fr)); gap: 16px; }
figure.fig {
  margin: 0; background: var(--surface); border: 1px solid var(--border);
  border-radius: var(--radius); padding: 14px 14px 16px; box-shadow: var(--shadow-sm);
}
figure.fig img { display: block; width: 100%; height: auto; border-radius: 8px; background: #fff; }
figure.fig figcaption { margin-top: 10px; font-size: 12.5px; color: var(--text-3); line-height: 1.55; }
figure.fig figcaption b { color: var(--text-2); font-weight: 650; }

/* ---------- 关键观察 ---------- */
.findings { display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 14px; margin-bottom: 22px; }
.finding {
  background: var(--surface); border: 1px solid var(--border); border-left: 3px solid var(--accent);
  border-radius: var(--radius); padding: 16px 18px; box-shadow: var(--shadow-sm);
}
.finding.alt { border-left-color: var(--accent-2); }
.finding.warn { border-left-color: #f0a02a; }
.finding .fnum { font-family: var(--mono); font-size: 22px; font-weight: 750; letter-spacing: -.02em; line-height: 1.1; }
.finding .fnum small { font-size: 12px; font-weight: 600; color: var(--text-3); margin-left: 3px; }
.finding h4 { margin: 6px 0 5px; font-size: 13px; font-weight: 700; letter-spacing: -.01em; }
.finding p { margin: 0; font-size: 12.5px; color: var(--text-2); line-height: 1.55; }

/* ---------- 缩写表 ---------- */
.abbr-tools { display: flex; flex-wrap: wrap; gap: 12px; align-items: center; margin-bottom: 14px; }
.abbr-tools .search-box { max-width: 360px; }
.abbr-count { font-size: 12.5px; color: var(--text-3); }
table.abbr { width: 100%; border-collapse: collapse; font-size: 13.5px; }
table.abbr thead th {
  background: var(--surface-2); text-align: left; font-size: 12.5px; font-weight: 650;
  color: var(--text-2); padding: 10px 14px; border-bottom: 1px solid var(--border-strong);
  position: sticky; top: 0; z-index: 2;
}
table.abbr td { padding: 8px 14px; border-bottom: 1px solid var(--border); vertical-align: top; }
table.abbr tbody tr:hover { background: #f8f9fc; }
table.abbr td:first-child {
  font-family: var(--mono); font-size: 12.5px; font-weight: 650; color: var(--accent);
  white-space: nowrap; width: 168px;
}
table.abbr td:last-child { color: var(--text-2); }

/* ---------- 页脚 ---------- */
.site-footer .wrap .note { font-size: 12px; color: var(--text-3); }

@media (max-width: 720px) {
  .fig-grid { grid-template-columns: 1fr; }
  .kv-row { grid-template-columns: 52px 1fr; }
}
'''

def main():
    ref = Path(sys.argv[1]) if len(sys.argv) > 1 else None
    head = "/* 基底样式沿用 Low-Altitude-Dataset（SJTU-WirelessAI-Lab），本站扩展见文件末尾 */\n"
    base = ""
    if ref and ref.exists():
        base = ref.read_text(encoding="utf-8")
    DST.write_text(head + base + EXT, encoding="utf-8")
    print(f"wrote {DST} ({DST.stat().st_size / 1024:.0f} KB)")


if __name__ == "__main__":
    main()
