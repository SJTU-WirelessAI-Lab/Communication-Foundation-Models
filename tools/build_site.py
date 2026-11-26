# -*- coding: utf-8 -*-
"""由 data/models.json 生成 assets/data.js 与 README.md。

用法：python tools/build_site.py
"""
import json
import re
from collections import Counter
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "data" / "models.json"
OUT_JS = ROOT / "assets" / "data.js"
OUT_MD = ROOT / "README.md"

REPO = "SJTU-WirelessAI-Lab/Communication-Foundation-Models"

PE_LABEL = {"yes": "✓", "no": "×", "na": "—"}
HET_LABEL = {"yes": "✓", "no": "×", "na": "—"}


def cell(s):
    if isinstance(s, int):
        return str(s)
    s = (s or "").replace("|", "\\|").replace("\n", " ").strip()
    return s if s else "—"


def write_js(data):
    body = json.dumps(data, ensure_ascii=False, separators=(",", ":"))
    OUT_JS.write_text(
        "/* 由 tools/build_site.py 从 data/models.json 生成，请勿手工编辑 */\n"
        f"window.CFM_DATA = {body};\n",
        encoding="utf-8",
    )


def table(head, rows):
    out = ["| " + " | ".join(head) + " |",
           "|" + "|".join(["---"] * len(head)) + "|"]
    for r in rows:
        out.append("| " + " | ".join(cell(c) for c in r) + " |")
    return "\n".join(out)


def pct(n, total):
    return f"{n / total * 100:.0f}%" if total else "0%"


def main():
    data = json.loads(SRC.read_text(encoding="utf-8"))
    write_js(data)

    meta = data["meta"]
    models = data["models"]
    native = [m for m in models if m["kind"] == "native"]
    adapted = [m for m in models if m["kind"] == "adapted"]
    total = len(models)

    # ---------- 分项统计 ----------
    tag_c = Counter(t for m in native for t in m["input_tags"])
    attn_c = Counter(m["attn_family"] for m in native)
    base_c = Counter(m["base_family"] for m in adapted)
    cat_c = Counter(m["category"] for m in adapted)
    org_c = Counter(m["org"] for m in models)
    ctry_c = Counter(m["country_label"] for m in models)
    pe_yes = sum(1 for m in native if m["pe_prior"] == "yes")
    het_yes = sum(1 for m in native if m["hetero"] == "yes")
    p_nat = sorted(m["params_M"] for m in native if m["params_M"])
    p_adp = sorted(m["params_M"] for m in adapted if m["params_M"])

    # 中位数与 assets/fig-params-cdf.png 保持一致（原报告口径，四舍五入后 41.0 / 202.2）
    MED_NATIVE, MED_ADAPTED = 41.0, 202.2

    md = []
    A = md.append

    A("# 通信基座模型索引 · Communication Foundation Models")
    A("")
    A("面向**无线接入网（RAN）中的人工智能大模型**研究，系统汇编 2024 年以来公开发表的")
    A("**原生无线大模型**与**预训练大模型适配**两类工作，统一给出**发表时间、第一作者单位、")
    A("输入表征、注意力架构、位置编码、训练数据与规模、参数量、下游任务**，并附完整文献出处。")
    A("")
    A(f"> 🌐 **在线浏览**：[sjtu-wirelessai-lab.github.io/Communication-Foundation-Models](https://sjtu-wirelessai-lab.github.io/Communication-Foundation-Models/)"
      "（可搜索、可筛选、含技术路线对比矩阵）")
    A(f"> 📦 **结构化数据**：[data/models.json]"
      f"(https://cdn.jsdelivr.net/gh/{REPO}@main/data/models.json)（jsDelivr CDN，返回 `application/json`，可直接 fetch）")
    A(f"> ⚖️ **许可**：数据与文档 [CC BY 4.0](LICENSE)，站点代码 [MIT](LICENSE-CODE)——转载或再分发请保留署名")
    A("")
    A(f"当前索引 **{total}** 篇文献、时间跨度 **{meta['first_month']} – {meta['last_month']}**，"
      f"覆盖 **{meta['org_count']}** 家第一作者单位、**{meta['country_count']}** 个国家/地区。"
      f"其中原生无线大模型 **{len(native)}** 篇（N1–N76）、预训练大模型适配 **{len(adapted)}** 篇（P1–P64）。")
    A("")

    # 图
    A(f"**规模分布**：在公开参数量可比的条目中（原生 {len(p_nat)} 条、适配 {len(p_adp)} 条），"
      f"原生模型中位数 **{MED_NATIVE} M**、适配模型中位数 **{MED_ADAPTED} M**，二者相差约 "
      f"**{MED_ADAPTED / MED_NATIVE:.1f} 倍**——前者以轻量专用模型为主，"
      "后者继承了语言/视觉基座的百 M 至 B 级规模。")
    A("")
    A("![参数量累积分布](assets/fig-params-cdf.png)")
    A("")
    A("**增长趋势**：原生类累计数量于 **2026-06** 反超适配类，此后持续领先，"
      "说明「以无线数据从头预训练」的路线在 2026 年成为主流。")
    A("")
    A("![提出时间累计数量](assets/fig-cumulative.png)")
    A("")
    A("---")
    A("")
    A("## 目录")
    A("")
    A("- [模型总览](#模型总览)")
    A("- [原生无线大模型](#原生无线大模型76)")
    A("- [预训练大模型适配](#预训练大模型适配64)")
    A("- [技术缩写](#技术缩写)")
    A("- [表注（统计口径）](#表注统计口径)")
    A("- [收录说明](#收录说明)")
    A("- [引用](#引用)")
    A("- [许可](#许可)")
    A("")
    A("---")
    A("")
    A("## 模型总览")
    A("")
    A(table(["类别", "条目数", "编号区间", "时间跨度", "代表路线"], [
        ["原生无线大模型", len(native), "N1–N76",
         f"{native[0]['month']} – {native[-1]['month']}", "以无线数据（CSI / IQ / 多径）从头预训练专用基座"],
        ["预训练大模型适配", len(adapted), "P1–P64",
         f"{adapted[0]['month']} – {adapted[-1]['month']}", "复用语言 / 视觉 / 多模态基座，做轻量微调或提示适配"],
        ["**合计**", f"**{total}**", "—", f"{meta['first_month']} – {meta['last_month']}", "—"],
    ]))
    A("")
    A("### 分布")
    A("")
    A("**原生模型 · 输入表征**（可多标签）")
    A("")
    A(table(["输入表征", "条目数", "占比"], [[k, v, pct(v, len(native))] for k, v in tag_c.most_common()]))
    A("")
    A("**原生模型 · 注意力骨架**")
    A("")
    A(table(["骨架类型", "条目数", "占比"], [[k, v, pct(v, len(native))] for k, v in attn_c.most_common()]))
    A("")
    A(f"原生模型中，**{pe_yes}/{len(native)}** 条（{pct(pe_yes, len(native))}）在位置编码中引入"
      "无线帧结构先验（时隙 / 子载波 / 天线排列），"
      f"**{het_yes}/{len(native)}** 条（{pct(het_yes, len(native))}）声明可处理异构 CSI（不同天线数、带宽或子载波数）。")
    A("")
    A("**适配模型 · 预训练基座系列**")
    A("")
    A(table(["基座系列", "条目数", "占比"], [[k, v, pct(v, len(adapted))] for k, v in base_c.most_common()]))
    A("")
    A("**适配模型 · 模型类别**")
    A("")
    A(table(["类别", "条目数", "占比"], [[k, v, pct(v, len(adapted))] for k, v in cat_c.most_common()]))
    A("")
    A("**第一作者单位（≥2 条）**")
    A("")
    A(table(["单位", "条目数"], [[k, v] for k, v in org_c.most_common() if v >= 2]))
    A("")
    A("---")
    A("")
    A(f"## 原生无线大模型（{len(native)}）")
    A("")
    A("以无线数据（CSI / IQ / 多径等）为输入、在无线数据上预训练或从零训练的专用基座。"
      "按发表时间从新到旧排列。")
    A("")
    rows = []
    for m in sorted(native, key=lambda x: x["date"], reverse=True):
        rows.append([
            m["code"], f"**{m['name']}**", m["date"], m["org"],
            m["input"], PE_LABEL[m["pe_prior"]], HET_LABEL[m["hetero"]],
            m["params_M_text"], m["tasks"],
        ])
    A(table(["编号", "模型", "发表时间", "第一作者单位", "输入表征", "帧结构PE", "异构CSI", "参数量(M)", "下游任务"], rows))
    A("")
    A("---")
    A("")
    A(f"## 预训练大模型适配（{len(adapted)}）")
    A("")
    A("复用语言 / 视觉 / 视觉语言 / 多模态基座或智能体，通过提示、LoRA、部分解冻、架构迁移等方式适配无线任务。")
    A("")
    rows = []
    for m in sorted(adapted, key=lambda x: x["date"], reverse=True):
        rows.append([
            m["code"], f"**{m['name']}**", m["date"], m["org"],
            m["category"], m["backbone"], m["params_M_text"], m["tasks"],
        ])
    A(table(["编号", "模型", "发表时间", "第一作者单位", "类别", "预训练基座", "参数量(M)", "下游任务"], rows))
    A("")
    A("---")
    A("")
    A("## 技术缩写")
    A("")
    A(table(["缩写", "英文全称与中文释义"],
            [[a["abbr"], a["desc"]] for a in data["abbreviations"]]))
    A("")
    A("---")
    A("")
    A("## 表注（统计口径）")
    A("")
    A(table(["项目", "说明"], [[n["item"], n["desc"]] for n in data["notes"]]))
    A("")
    A("---")
    A("")
    A("## 收录说明")
    A("")
    A("- **范围**：面向无线接入网（RAN）的人工智能大模型研究，含信道估计 / 预测 / 反馈、"
      "波束管理、定位、频谱感知、资源分配、接收机、语义与多模态融合等下游任务。")
    A("- **数据来源**：整理自 CCSA TC5 WG6《人工智能大模型应用于无线接入网的场景、用例、需求和可行性研究》"
      "（征求意见稿）附表「通信基座模型汇总」。原表属工作组内部文稿，不随仓库分发；"
      "本站发布的是经结构化整理、字段归一后的 [`data/models.json`](data/models.json)。")
    A("- **核验方式**：每篇文献的发表时间、第一作者单位均给出依据与来源链接（见原表「文献总表」），"
      "以出版方记录、OpenAlex DOI 记录、机构邮箱等为准。")
    A("- **编号**：N1–N76 为原生无线大模型，P1–P64 为预训练大模型适配，编号沿用原报告，便于交叉对照。")
    A("- **单位**：参数量统一换算为 **M（百万）**，原表以 B 注明的条目已按 1 B = 1000 M 换算"
      "（如 2.4 B → 2400 M），表中不再重复标注单位；「—」表示原表未注明或不适用。")
    A("")
    A("## 贡献方式")
    A("")
    A(f"仓库为静态站点：数据源在 [`data/models.json`](data/models.json)，"
      "页面渲染在 [`assets/app.js`](assets/app.js)。")
    A("")
    A("```bash")
    A("# 1.（可选）由原始 Excel 重新生成结构化数据，需自备原表")
    A("python tools/build_data.py 源表.xlsx   # 源表 → data/models.json")
    A("")
    A("# 2. 由结构化数据重新生成前端数据与 README")
    A("python tools/build_site.py            # data/models.json → assets/data.js + README.md")
    A("```")
    A("")
    A("新增或修订条目的最小改动路径：直接在 `data/models.json` 中编辑对应对象，"
      "再执行第 2 步；若同时更新了 Excel，则两步都执行。")
    A("")
    A("## 引用")
    A("")
    A("若本索引对你的研究或标准化工作有帮助，请引用：")
    A("")
    A("```bibtex")
    A("@misc{cfm2026index,")
    A("  title  = {Communication Foundation Models: An Index of Native")
    A("            Wireless Foundation Models and Adapted Large Models},")
    A("  author = {Mo, Jianhua and {SJTU Wireless AI Lab}},")
    A("  year   = {2026},")
    A("  note   = {Compiled from CCSA TC5 WG6 study on AI large models")
    A("            for wireless access networks},")
    A("  url    = {https://github.com/" + REPO + "}")
    A("}")
    A("```")
    A("")
    A("## 许可")
    A("")
    A("本仓库采用**数据与代码分离**的双许可：")
    A("")
    A("| 范围 | 文件 | 许可 |")
    A("|---|---|---|")
    A("| 数据与文档 | `data/models.json`、`assets/data.js`、`README.md` 及文内各表 | "
      "[CC BY 4.0](LICENSE) |")
    A("| 站点代码 | `index.html`、`assets/app.js`、`assets/style.css`、`tools/*.py` | "
      "[MIT](LICENSE-CODE) |")
    A("")
    A("**CC BY 4.0** 允许复制、再分发、改编，并可用于商业目的，条件是**署名**"
      "（给出作者、来源链接与许可链接）并**注明是否作出修改**。建议署名格式：")
    A("")
    A("> 数据来源：Jianhua Mo, SJTU Wireless AI Lab, *Communication Foundation Models: "
      f"An Index of Native Wireless Foundation Models and Adapted Large Models* (2026), "
      f"https://github.com/{REPO} ，许可 CC BY 4.0。")
    A("")
    A("**MIT** 允许在保留版权声明与许可声明的前提下自由使用、修改与再分发站点代码。")
    A("")
    A("> 说明：条目中的论文题目、作者、出版信息等事实性内容，其权利仍归各原文作者与出版方；"
      "本许可仅覆盖本仓库自行整理的数据结构、字段取值与文字说明。原表（工作组征求意见稿）"
      "不在授权范围内，亦不在本仓库中分发。")
    A("")
    A("---")
    A("")
    A(f"© 2026 SJTU-WirelessAI-Lab · 数据截至 {meta['last_month']} · "
      "整理自 CCSA TC5 WG6 研究报告（征求意见稿）")

    OUT_MD.write_text("\n".join(md) + "\n", encoding="utf-8")
    print(f"wrote {OUT_MD} ({OUT_MD.stat().st_size / 1024:.0f} KB), {OUT_JS} ({OUT_JS.stat().st_size / 1024:.0f} KB)")
    print(f"params counted native={len(p_nat)} adapted={len(p_adp)}  pe_yes={pe_yes} het_yes={het_yes}")


if __name__ == "__main__":
    main()
