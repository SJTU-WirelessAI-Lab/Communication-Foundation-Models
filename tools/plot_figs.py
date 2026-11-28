# -*- coding: utf-8 -*-
"""由 data/models.json 生成 README / 站点用的两张统计图（中英双语）。

    python tools/plot_figs.py

产物（覆盖写入）：
    assets/fig-params-cdf.png       两类模型的参数量累积分布（CDF，横轴对数）
    assets/fig-cumulative.png       两类模型按发表月份的累计数量曲线
    assets/fig-params-cdf-en.png    同上，英文标注
    assets/fig-cumulative-en.png    同上，英文标注

口径：
* 图 1 取「公开可核验参数量」的条目，含全部条目；每个模型取其报告的最大规模，
  B 已按 1 B = 1000 M 换算；标注「—」或仅说明闭源 / 不适用的记录不计入。
* 图 2 计入全部条目；发表时间只精确到年的按该年 1 月 1 日计（与表注一致）。
"""
import json
from datetime import date
from pathlib import Path

import numpy as np
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
import matplotlib.dates as mdates

ROOT = Path(__file__).resolve().parent.parent
MODELS = json.loads((ROOT / "data" / "models.json").read_text(encoding="utf-8"))["models"]

C_NAT, C_ADP = "#2E5C8A", "#C0504D"

TXT = {
    "zh": {
        "font": ["Microsoft YaHei"],
        "legend_nat": "原生无线大模型（n={n}，中位数 {med:.1f} M）",
        "legend_adp": "预训练大模型适配（n={n}，中位数 {med:.1f} M）",
        "x1": "模型参数量 / M（对数坐标）",
        "y1": "累积概率 CDF",
        "ratio": "中位数相差 {r:.1f} 倍",
        "note1": "注：每个模型取其公开报告的最大规模；B 已按 1 B = 1000 M 换算；"
                 "标注“—”或仅说明闭源/不适用的记录未计入",
        "legend_nat_cum": "原生无线大模型（累计 {n} 篇）",
        "legend_adp_cum": "预训练大模型适配（累计 {n} 篇）",
        "x2": "提出时间（按文献发表年月）",
        "y2": "累计模型数量 / 篇",
        "end": "{n} 篇",
        "cross": "原生类累计反超（{m}）",
        "note2": "注：纵轴为截至该时点已提出的模型累计数量（按文献发表年月计，口径见表注）；"
                 "同月多条在同一点累加",
        "ls": 9.0,
    },
    "en": {
        "font": ["DejaVu Sans"],
        "legend_nat": "Native wireless FMs (n={n}, median {med:.1f} M)",
        "legend_adp": "Adapted large models (n={n}, median {med:.1f} M)",
        "x1": "Model parameters / M (log scale)",
        "y1": "Cumulative probability (CDF)",
        "ratio": "Median ratio {r:.1f}×",
        "note1": "Note: each model is counted at its largest publicly reported size; B converted at 1 B = 1000 M;\n"
                 "records marked “—” or described only as proprietary / not applicable are excluded",
        "legend_nat_cum": "Native wireless FMs ({n} in total)",
        "legend_adp_cum": "Adapted large models ({n} in total)",
        "x2": "Publication month",
        "y2": "Cumulative number of models",
        "end": "{n}",
        "cross": "Native count overtakes ({m})",
        "note2": "Note: the vertical axis gives the cumulative number of models proposed up to that point (by publication\n"
                 "year and month, see the table notes); several models from the same month accumulate at a single point",
        "ls": 8.4,
    },
}


def pdate(s):
    """'2024-01-08' / '2026-05' / '2026' → date（缺月日按 1 月 1 日/当月 1 日）。"""
    y, _, rest = str(s).partition("-")
    m, _, d = rest.partition("-")
    return date(int(y), int(m or 1), int(d or 1))


def cdf(vals):
    v = np.sort(np.asarray(vals, dtype=float))
    return v, np.arange(1, len(v) + 1) / len(v)


def cum(items):
    v = np.array([mdates.date2num(t) for t in items])
    return v, np.arange(1, len(v) + 1)


# ---------------------------------------------------------------- 数据
nat_p = sorted(m["params_M"] for m in MODELS
               if m["kind"] == "native" and m["params_M"])
adp_p = sorted(m["params_M"] for m in MODELS
               if m["kind"] == "adapted" and m["params_M"])
nat_d = sorted(pdate(m["date"]) for m in MODELS if m["kind"] == "native")
adp_d = sorted(pdate(m["date"]) for m in MODELS if m["kind"] == "adapted")

med_n, med_a = float(np.median(nat_p)), float(np.median(adp_p))
ymax = int(np.ceil((max(len(nat_d), len(adp_d)) + 5) / 10.0) * 10)


def fig_cdf(lang):
    t = TXT[lang]
    plt.rcParams["font.family"] = t["font"]
    plt.rcParams["axes.unicode_minus"] = False
    plt.rcParams["mathtext.fontset"] = "dejavusans"

    fig, ax = plt.subplots(figsize=(7.0, 4.7), dpi=300)
    for vals, color, label in (
        (nat_p, C_NAT, t["legend_nat"].format(n=len(nat_p), med=med_n)),
        (adp_p, C_ADP, t["legend_adp"].format(n=len(adp_p), med=med_a)),
    ):
        x, y = cdf(vals)
        ax.step(x, y, where="post", color=color, lw=1.9, label=label)
        ax.plot(x, y, "o", ms=3.0, mfc="white", mec=color, mew=1.0, zorder=5)

    ax.set_xscale("log")
    ax.set_xlim(0.25, 1.2e5)
    ax.set_ylim(0, 1.22)
    ax.xaxis.set_major_locator(matplotlib.ticker.FixedLocator([1e-1, 1e0, 1e1, 1e2, 1e3, 1e4, 1e5]))
    ax.xaxis.set_major_formatter(matplotlib.ticker.LogFormatterMathtext(base=10))
    ax.xaxis.set_minor_locator(matplotlib.ticker.FixedLocator(
        [m * 10 ** e for e in range(-1, 5) for m in (2, 3, 4, 5, 6, 7, 8, 9)]))

    ax.set_yticks(np.arange(0, 1.01, 0.2))
    ax.set_xlabel(t["x1"], fontsize=11)
    ax.set_ylabel(t["y1"], fontsize=11)
    ax.grid(True, which="major", color="#D9D9D9", lw=0.7)
    ax.grid(True, which="minor", axis="x", color="#EFEFEF", lw=0.5)
    ax.set_axisbelow(True)
    for s in ("top", "right"):
        ax.spines[s].set_visible(False)
    ax.tick_params(labelsize=9.5)

    for med, color in ((med_n, C_NAT), (med_a, C_ADP)):
        ax.axvline(med, color=color, ls=":", lw=1.1, alpha=0.85)
    ax.annotate(t["ratio"].format(r=med_a / med_n),
                xy=(1.8e3, 0.30), fontsize=9.5, color="#444444", ha="left")

    ax.legend(loc="upper left", fontsize=t["ls"], frameon=True, facecolor="white",
              edgecolor="none", framealpha=1.0, ncol=1,
              handlelength=1.8, handletextpad=0.6, borderaxespad=0.2)
    multi = "\n" in t["note1"]
    fig.text(0.012, 0.012 if multi else 0.030, t["note1"], fontsize=7.8, color="#666666",
             ha="left", va="bottom", linespacing=1.5)
    fig.subplots_adjust(left=0.11, right=0.97, top=0.93, bottom=0.245 if multi else 0.215)

    name = "fig-params-cdf.png" if lang == "zh" else "fig-params-cdf-en.png"
    out = ROOT / "assets" / name
    fig.savefig(out, dpi=300, facecolor="white")
    plt.close(fig)
    return out


def fig_cumulative(lang):
    t = TXT[lang]
    plt.rcParams["font.family"] = t["font"]
    plt.rcParams["axes.unicode_minus"] = False

    fig, ax = plt.subplots(figsize=(7.0, 4.7), dpi=300)
    xv_n, yv_n = cum(nat_d)
    xv_a, yv_a = cum(adp_d)
    ax.step(xv_n, yv_n, where="post", color=C_NAT, lw=1.9,
            label=t["legend_nat_cum"].format(n=len(nat_d)))
    ax.step(xv_a, yv_a, where="post", color=C_ADP, lw=1.9,
            label=t["legend_adp_cum"].format(n=len(adp_d)))

    ax.set_xlim(mdates.date2num(date(2023, 11, 15)), mdates.date2num(date(2027, 2, 10)))
    ax.set_ylim(0, ymax)
    ax.set_yticks(np.arange(0, ymax + 1, 10))
    ax.xaxis.set_major_locator(mdates.MonthLocator(bymonth=[1, 7]))
    ax.xaxis.set_major_formatter(mdates.DateFormatter("%Y-%m"))
    ax.xaxis.set_minor_locator(mdates.MonthLocator())
    ax.tick_params(axis="x", labelsize=9)
    ax.tick_params(axis="x", which="minor", length=2.5)
    ax.tick_params(axis="y", labelsize=9.5)
    ax.set_xlabel(t["x2"], fontsize=11)
    ax.set_ylabel(t["y2"], fontsize=11)
    ax.grid(True, which="major", color="#D9D9D9", lw=0.7)
    ax.grid(True, which="minor", axis="x", color="#F2F2F2", lw=0.5)
    ax.set_axisbelow(True)
    for s in ("top", "right"):
        ax.spines[s].set_visible(False)

    ax.annotate(t["end"].format(n=len(nat_d)), xy=(xv_n[-1], yv_n[-1]), xytext=(5, -2),
                textcoords="offset points", color=C_NAT, fontsize=9.5, va="center")
    ax.annotate(t["end"].format(n=len(adp_d)), xy=(xv_a[-1], yv_a[-1]), xytext=(5, -2),
                textcoords="offset points", color=C_ADP, fontsize=9.5, va="center")

    # 反超点：逐日网格判定，只取 2025-06 之后的最后一次穿越
    grid = np.arange(mdates.date2num(date(2024, 1, 1)), mdates.date2num(date(2026, 12, 31)), 1.0)
    cn = np.array([np.sum(xv_n <= g) for g in grid])
    ca = np.array([np.sum(xv_a <= g) for g in grid])
    sc = np.sign(cn - ca)
    cross = [(grid[i], cn[i]) for i in range(1, len(grid))
             if sc[i] != sc[i - 1] and grid[i] > mdates.date2num(date(2025, 6, 1))]
    cross_month = ""
    if cross:
        gx, gy = cross[-1]
        cross_month = f"{mdates.num2date(gx):%Y-%m}"
        ax.plot(gx, gy, "o", ms=6, mfc="white", mec="#7F7F7F", mew=1.4, zorder=6)
        ax.annotate(t["cross"].format(m=cross_month),
                    xy=(gx, gy), xytext=(mdates.date2num(date(2025, 8, 15)), ymax * 0.88),
                    fontsize=9, color="#555555", ha="left", va="center",
                    arrowprops=dict(arrowstyle="-", color="#9A9A9A", lw=0.8,
                                    shrinkA=2, shrinkB=5,
                                    connectionstyle="arc3,rad=-0.15"))

    ax.legend(loc="upper left", fontsize=t["ls"] + 0.2, frameon=True, facecolor="white",
              edgecolor="none", framealpha=0.92)
    multi = "\n" in t["note2"]
    fig.text(0.012, 0.012 if multi else 0.030, t["note2"], fontsize=7.8, color="#666666",
             ha="left", va="bottom", linespacing=1.5)
    fig.subplots_adjust(left=0.105, right=0.975, top=0.96, bottom=0.245 if multi else 0.215)

    name = "fig-cumulative.png" if lang == "zh" else "fig-cumulative-en.png"
    out = ROOT / "assets" / name
    fig.savefig(out, dpi=300, facecolor="white")
    plt.close(fig)
    return out, cross_month


def main():
    out1 = fig_cdf("zh")
    out2, cross_month = fig_cumulative("zh")
    out1e = fig_cdf("en")
    out2e, _ = fig_cumulative("en")
    print("saved:", out1.name, out2.name, out1e.name, out2e.name)
    print(f"参数量 CDF：原生 n={len(nat_p)} 中位数 {med_n:.1f} M；"
          f"适配 n={len(adp_p)} 中位数 {med_a:.1f} M；相差 {med_a / med_n:.1f} 倍")
    print(f"累计曲线：原生 {len(nat_d)} 篇、适配 {len(adp_d)} 篇；反超月份 {cross_month}")


if __name__ == "__main__":
    main()
