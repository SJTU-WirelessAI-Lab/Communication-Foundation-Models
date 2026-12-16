# -*- coding: utf-8 -*-
"""由 data/models.json 生成 assets/data.js、README.md 与 README.en.md。

用法：python tools/build_site.py
"""
import json
import re
from collections import Counter
from statistics import median
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "data" / "models.json"
I18N_DIR = ROOT / "data" / "i18n"
OUT_JS = ROOT / "assets" / "data.js"
OUT_MD = ROOT / "README.md"
OUT_MD_EN = ROOT / "README.en.md"

REPO = "SJTU-WirelessAI-Lab/Communication-Foundation-Models"

HET_LABEL = {"yes": "✓", "no": "×", "na": "—"}

# 中英对照：字段 → 所在文件（terms.json 内按子键取）
FIELD_FILES = {
    "name": ("terms.json", "name"),
    "org": ("org.json", None),
    "country_label": ("terms.json", "country"),
    "input": ("terms.json", "input"),
    "attn": ("terms.json", "attn"),
    "attn_family": ("terms.json", "attn_family"),
    "pe": ("terms.json", "pe"),
    "category": ("terms.json", "category"),
    "base_family": ("terms.json", "base_family"),
    "backbone": ("terms.json", "backbone"),
    "params_note": ("terms.json", "params_note"),
    "params_M_text": ("terms.json", "params_text"),
    "tasks": ("tasks.json", None),
    "dataset": ("dataset.json", None),
    "data_size": ("data_size.json", None),
}

# 缩写释义：去掉中文括注后仍需人工给出的少数条目
ABBR_OVERRIDE = {
    "Wi-Fi": "IEEE 802.11 wireless local area network",
    "MIMO-OFDM": "Combination of MIMO and orthogonal frequency-division multiplexing",
    "CVX": "Convex optimization modeling and solver toolbox (used here to generate optimization labels)",
    "U-Net": "U-shaped encoder–decoder network",
}


def cell(s):
    if isinstance(s, int):
        return str(s)
    s = (s or "").replace("|", "\\|").replace("\n", " ").strip()
    return s if s else "—"


def write_js(data, i18n):
    body = json.dumps(data, ensure_ascii=False, separators=(",", ":"))
    # README 专用的表注译文不进前端，只带 fields / abbr / tags
    i18n_body = json.dumps({k: i18n[k] for k in ("fields", "abbr", "tags")},
                           ensure_ascii=False, separators=(",", ":"))
    OUT_JS.write_text(
        "/* 由 tools/build_site.py 从 data/models.json 与 data/i18n/*.json 生成，请勿手工编辑 */\n"
        f"window.CFM_DATA = {body};\n"
        f"window.CFM_I18N = {i18n_body};\n",
        encoding="utf-8",
    )


def abbr_en(desc, abbr):
    """由「English（中文释义）」取英文全称。"""
    if abbr in ABBR_OVERRIDE:
        return ABBR_OVERRIDE[abbr]
    s = re.sub(r"（[^）]*）", "", desc or "").strip()
    s = s.replace("／", " / ")
    return re.sub(r"\s+", " ", s).strip()


def load_i18n(data):
    """载入中英对照表，并校验每个出现过的取值都有译文。"""
    cache = {}

    def load(name):
        if name not in cache:
            cache[name] = json.loads((I18N_DIR / name).read_text(encoding="utf-8"))
        return cache[name]

    fields, missing = {}, []
    for field, (fname, sub) in FIELD_FILES.items():
        table = load(fname)
        table = table[sub] if sub else table
        fields[field] = table
        for value in {m[field] for m in data["models"] if m.get(field)}:
            # 纯 ASCII 数值 / 拉丁文本本身即为两语通用，无需对照
            if re.search(r"[\u4e00-\u9fff]", str(value)) and value not in table:
                missing.append(f"  {field}: {value}")
    if missing:
        raise SystemExit("缺少英文对照（请在 data/i18n/ 中补齐）：\n" + "\n".join(missing))

    abbr = {a["abbr"]: abbr_en(a["desc"], a["abbr"]) for a in data["abbreviations"]}

    # README 的「表注」逐条给出英文（键为中文项目名，便于与 models.json 对齐）
    notes_en = load("readme.json")["notes"]
    for n in data["notes"]:
        if n["item"] not in notes_en:
            missing.append(f"  notes: {n['item']}")
    if missing:
        raise SystemExit("缺少英文对照（请在 data/i18n/ 中补齐）：\n" + "\n".join(missing))

    return {"fields": fields, "abbr": abbr, "tags": load("terms.json")["tags"],
            "notes": notes_en}


def table(head, rows):
    out = ["| " + " | ".join(head) + " |",
           "|" + "|".join(["---"] * len(head)) + "|"]
    for r in rows:
        out.append("| " + " | ".join(cell(c) for c in r) + " |")
    return "\n".join(out)


def pct(n, total):
    return f"{n / total * 100:.0f}%" if total else "0%"


def by_code(m):
    """按编号数值排序：N001 < N002 < … < N103（字符串序会把 N101 排到 N099 前）。"""
    return int(re.sub(r"\D", "", m["code"]))


def main():
    data = json.loads(SRC.read_text(encoding="utf-8"))
    i18n = load_i18n(data)
    write_js(data, i18n)

    meta = data["meta"]
    models = data["models"]
    native = [m for m in models if m["kind"] == "native"]
    adapted = [m for m in models if m["kind"] == "adapted"]
    total = len(models)
    nat_curated = [m for m in native if not m.get("supplement")]
    nat_by_code = sorted(native, key=by_code)
    adp_by_code = sorted(adapted, key=by_code)

    # ---------- 分项统计 ----------
    tag_c = Counter(t for m in native for t in m["input_tags"])
    attn_c = Counter(m["attn_family"] for m in native)
    base_c = Counter(m["base_family"] for m in adapted)
    cat_c = Counter(m["category"] for m in adapted)
    org_c = Counter(m["org"] for m in models)
    ctry_c = Counter(m["country_label"] for m in models)
    het_yes = sum(1 for m in native if m["hetero"] == "yes")
    het_no = sum(1 for m in native if m["hetero"] == "no")
    het_na = len(native) - het_yes - het_no
    # 参数量口径：只算公开可核验的（与 tools/plot_figs.py 图 1 同源）
    p_nat = sorted(m["params_M"] for m in native if m["params_M"])
    p_adp = sorted(m["params_M"] for m in adapted if m["params_M"])
    MED_NATIVE, MED_ADAPTED = round(median(p_nat), 1), round(median(p_adp), 1)
    MED_RATIO = median(p_adp) / median(p_nat)  # 与图 1 的倍数标注同源

    # 累计曲线反超月份（与图 2 的判定一致：按月累计、跳过 2025-06 之前的早期交叉）
    c_nat = Counter(m["month"] for m in native)
    c_adp = Counter(m["month"] for m in adapted)
    acc_n = acc_a = 0
    CROSS = ""
    for mo in sorted(set(c_nat) | set(c_adp)):
        acc_n += c_nat[mo]
        acc_a += c_adp[mo]
        if not CROSS and acc_n > acc_a and mo > "2025-06":
            CROSS = mo

    md = []
    A = md.append

    A("# 无线通信基座模型索引 · Wireless Foundation Models")
    A("")
    A("> [!IMPORTANT]")
    A("> 🌐 **在线浏览**")
    A(">")
    A("> **[sjtu-wirelessai-lab.github.io/Communication-Foundation-Models](https://sjtu-wirelessai-lab.github.io/Communication-Foundation-Models/)**")
    A(">")
    A("> 可搜索、可筛选、可排序，含技术路线对比矩阵，右上角可切换中文 / English；下文 Markdown 表格为静态版本。")
    A("")
    A("**中文** ｜ [English](README.en.md)")
    A("")
    A("面向**无线接入网（RAN）中的人工智能大模型**研究，系统汇编 2024 年以来公开发表的")
    A("**原生无线大模型**与**预训练大模型适配**两类工作，统一给出**发表时间、第一作者单位、")
    A("输入表征、注意力架构、位置编码、训练数据与规模、参数量、下游任务**，并附完整文献出处。")
    A("")
    A(f"> 📦 **结构化数据**：[data/models.json]"
      f"(https://cdn.jsdelivr.net/gh/{REPO}@main/data/models.json)（jsDelivr CDN，返回 `application/json`，可直接 fetch）")
    A(f"> ⚖️ **许可**：数据与文档 [CC BY 4.0](LICENSE)，站点代码 [MIT](LICENSE-CODE)——转载或再分发请保留署名")
    A("")
    A(f"当前索引 **{total}** 篇文献、时间跨度 **{meta['first_month']} – {meta['last_month']}**，"
      f"覆盖 **{meta['org_count']}** 家第一作者单位、**{meta['country_count']}** 个国家/地区。"
      f"其中原生无线大模型 **{len(native)}** 篇（N001–N{len(native):03d}）、预训练大模型适配 **{len(adapted)}** 篇（P001–P{len(adapted):03d}）。")
    A("")

    # 图
    A(f"**规模分布**：在公开参数量可比的条目中（原生 {len(p_nat)} 条、适配 {len(p_adp)} 条），"
      f"原生模型中位数 **{MED_NATIVE} M**、适配模型中位数 **{MED_ADAPTED} M**，二者相差约 "
      f"**{MED_RATIO:.1f} 倍**——前者以轻量专用模型为主，"
      "后者继承了语言/视觉基座的百 M 至 B 级规模。")
    A("")
    A("![参数量累积分布](assets/fig-params-cdf.png)")
    A("")
    A(f"**增长趋势**：在本索引的收录范围内，原生类累计条目数于 **{CROSS}** 超过适配类。")
    A("")
    A("![提出时间累计数量](assets/fig-cumulative.png)")
    A("")
    A("---")
    A("")
    A("## 目录")
    A("")
    A("- [模型总览](#模型总览)")
    A(f"- [原生无线大模型](#原生无线大模型{len(native)})")
    A(f"- [预训练大模型适配](#预训练大模型适配{len(adapted)})")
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
        ["原生无线大模型", len(native), f"N001–N{len(native):03d}",
         f"{nat_by_code[0]['month']} – {nat_by_code[-1]['month']}", "以无线数据（CSI / IQ / 多径）从头预训练专用基座"],
        ["预训练大模型适配", len(adapted), f"P001–P{len(adapted):03d}",
         f"{adp_by_code[0]['month']} – {adp_by_code[-1]['month']}", "复用语言 / 视觉 / 多模态基座，做轻量微调或提示适配"],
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
    A(f"在 {len(native)} 条原生模型中，**{het_yes}** 条（{pct(het_yes, len(native))}）"
      f"声明可处理异构 CSI（不同天线数、带宽或子载波数）；{het_no} 条明确不支持，"
      f"其余 {het_na} 条未标注。")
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
      "按发表时间从旧到新排列，与编号顺序一致。")
    A("")
    rows = []
    for m in sorted(native, key=by_code):
        rows.append([
            m["code"], f"**{m['name']}**", m["date"], m["org"],
            m["input"], HET_LABEL[m["hetero"]],
            m["params_M_text"], m["tasks"],
        ])
    A(table(["编号", "模型", "发表时间", "第一作者单位", "输入表征", "异构CSI", "参数量(M)", "下游任务"], rows))
    A("")
    for m in sorted(native, key=by_code):
        if m.get("params_note"):
            A(f"> 注：{m['name']}（{m['code']}）的参数量为{m['params_note']}。")
    A("---")
    A("")
    A(f"## 预训练大模型适配（{len(adapted)}）")
    A("")
    A("复用语言 / 视觉 / 视觉语言 / 多模态基座或智能体，通过提示、LoRA、部分解冻、架构迁移等方式适配无线任务。"
      "按发表时间从旧到新排列，与编号顺序一致。")
    A("")
    rows = []
    for m in sorted(adapted, key=by_code):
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
    A("- **数据来源**：条目信息取自各论文原文与出版方记录，字段经统一归一后以 "
      "[`data/models.json`](data/models.json) 发布，可直接引用或二次加工。")
    A("- **核验方式**：每篇文献的发表时间、第一作者单位均给出依据与来源链接，"
      "以出版方记录、OpenAlex DOI 记录、机构邮箱等为准。")
    A("- **去重**：同一工作若同时存在预印本与正式版、会议版与期刊版，"
      "只保留正式发表的一条，优先级为期刊 > 会议 > arXiv；"
      "同一模型的两篇不同论文（如 IEEE Network 短文与 JSAC 长文）按独立条目分别保留，"
      "参数量与下游任务分别按各自原文核对；技术路线不同的续作（如 WiFo-2、CSI-CLIP++）同样保留。")
    A(f"- **编号**：N001–N{len(native):03d} 为原生无线大模型，P001–P{len(adapted):03d} 为预训练大模型适配，"
      "两组各自独立编号。编号按**发表时间从旧到新**编排，最早的一条为 001，统一三位补零（N001、P001…）；"
      "时间只精确到月或年时按该月/该年首日排序，同一排序值沿用原表次序。"
      "原始编号保留在数据文件的 `orig_code` 字段，便于与既有表格、报告 PDF 交叉对照。")
    A("- **单位**：参数量统一换算为 **M（百万）**，原表以 B 注明的条目已按 1 B = 1000 M 换算"
      "（如 2.4 B → 2400 M），表中不再重复标注单位。")
    A("- **缺省项**：原文未披露的字段以「—」表示，不做推算；已披露的参数量按原值计入规模统计与图表，"
      "各项数据均以原文摘要、表格与实验章节为准。")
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
    A(f"# 2. 由结构化数据重新生成前端数据与中英文 README")
    A("python tools/build_site.py            # data/models.json → assets/data.js + README.md + README.en.md")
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
    A("  title  = {Wireless Foundation Models: An Index of Native")
    A("            Models and Adapted Large Models},")
    A("  author = {Mo, Jianhua and {SJTU Wireless AI Lab}},")
    A("  year   = {2026},")
    A("  note   = {An index of native wireless foundation models")
    A("            and adapted large models for wireless access networks},")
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
    A("| 数据与文档 | `data/models.json`、`data/i18n/*.json`、`assets/data.js`、`README.md`、`README.en.md` 及文内各表 | "
      "[CC BY 4.0](LICENSE) |")
    A("| 站点代码 | `index.html`、`assets/app.js`、`assets/style.css`、`tools/*.py` | "
      "[MIT](LICENSE-CODE) |")
    A("")
    A("**CC BY 4.0** 允许复制、再分发、改编，并可用于商业目的，条件是**署名**"
      "（给出作者、来源链接与许可链接）并**注明是否作出修改**。建议署名格式：")
    A("")
    A("> 数据来源：Jianhua Mo, SJTU Wireless AI Lab, *Wireless Foundation Models: "
      f"An Index of Native Models and Adapted Large Models* (2026), "
      f"https://github.com/{REPO} ，许可 CC BY 4.0。")
    A("")
    A("**MIT** 允许在保留版权声明与许可声明的前提下自由使用、修改与再分发站点代码。")
    A("")
    A("> 说明：条目中的论文题目、作者、出版信息等事实性内容，其权利仍归各原文作者与出版方；"
      "本许可仅覆盖本仓库自行整理的数据结构、字段取值与文字说明；"
      "原始汇总表不在授权范围内，亦不在本仓库中分发。")
    A("")
    A("---")
    A("")
    A(f"© 2026 SJTU-WirelessAI-Lab · 维护者：莫建华（上海交通大学集成电路学院）· 数据截至 {meta['last_month']}")

    # ==================== 英文版 README.en.md ====================
    F = i18n["fields"]

    def tr(field, value):
        """取英文字段值；无对照（纯数字、缩写等）时原样返回。"""
        if value is None:
            return "—"
        table = F.get(field, {})
        return table.get(value, value)

    en = []
    B = en.append

    B("# Wireless Foundation Models · An Index")
    B("")
    B("> [!IMPORTANT]")
    B("> 🌐 **Browse online**")
    B(">")
    B("> **[sjtu-wirelessai-lab.github.io/Communication-Foundation-Models](https://sjtu-wirelessai-lab.github.io/Communication-Foundation-Models/)**")
    B(">")
    B("> Searchable, filterable and sortable, with a technical-route comparison matrix and a 中文 / English switch; the Markdown tables below are the static version.")
    B("")
    B("[中文](README.md) ｜ **English**")
    B("")
    B("A systematic compilation of publicly released work on **artificial-intelligence foundation")
    B("models for wireless access networks (RAN)** since 2024, covering both **native wireless")
    B("foundation models** and **adaptations of pre-trained large models**, with harmonised fields")
    B("for **publication date, first-author institution, input representation, attention")
    B("architecture, positional encoding, training data and scale, parameter count, and downstream")
    B("tasks**, together with full bibliographic sources.")
    B("")
    B("> 📦 **Structured data**: [data/models.json]"
      f"(https://cdn.jsdelivr.net/gh/{REPO}@main/data/models.json)"
      " (jsDelivr CDN, served as `application/json`, ready to fetch)")
    B("> ⚖️ **License**: data and documentation [CC BY 4.0](LICENSE), site code [MIT](LICENSE-CODE)"
      " — please retain attribution when reusing or redistributing")
    B("")
    B(f"The index currently covers **{total}** papers spanning **{meta['first_month']} – {meta['last_month']}**, "
      f"with **{meta['org_count']}** first-author institutions in **{meta['country_count']}** countries/regions: "
      f"**{len(native)}** native wireless foundation models (N001–N{len(native):03d}) and "
      f"**{len(adapted)}** adapted pre-trained models (P001–P{len(adapted):03d}).")
    B("")
    B(f"**Parameter scale.** Among entries with a publicly comparable parameter count "
      f"({len(p_nat)} native, {len(p_adp)} adapted), the median is **{MED_NATIVE} M** for native models "
      f"and **{MED_ADAPTED} M** for adapted models — a gap of about **{MED_RATIO:.1f}×**. "
      "Native models are mostly lightweight and task-specific, whereas adapted models inherit the "
      "hundred-million to billion scale of language and vision backbones.")
    B("")
    B("![Cumulative distribution of parameter counts](assets/fig-params-cdf-en.png)")
    B("")
    B(f"**Growth trend.** Within the scope of this index, the cumulative number of native entries "
      f"overtakes that of adapted entries in **{CROSS}**.")
    B("")
    B("![Cumulative number of models by publication date](assets/fig-cumulative-en.png)")
    B("")
    B("---")
    B("")
    B("## Contents")
    B("")
    B("- [Overview](#overview)")
    B(f"- [Native wireless foundation models](#native-wireless-foundation-models-{len(native)})")
    B(f"- [Adapted pre-trained models](#adapted-pre-trained-models-{len(adapted)})")
    B("- [Abbreviations](#abbreviations)")
    B("- [Table notes (statistical conventions)](#table-notes-statistical-conventions)")
    B("- [Inclusion notes](#inclusion-notes)")
    B("- [Citation](#citation)")
    B("- [License](#license)")
    B("")
    B("---")
    B("")
    B("## Overview")
    B("")
    B(table(["Category", "Entries", "Code range", "Time span", "Representative route"], [
        ["Native wireless foundation models", len(native), f"N001–N{len(native):03d}",
         f"{nat_by_code[0]['month']} – {nat_by_code[-1]['month']}",
         "Dedicated backbones pre-trained from scratch on wireless data (CSI / IQ / multipath)"],
        ["Adapted pre-trained models", len(adapted), f"P001–P{len(adapted):03d}",
         f"{adp_by_code[0]['month']} – {adp_by_code[-1]['month']}",
         "Language / vision / multimodal backbones reused with lightweight fine-tuning or prompt adaptation"],
        ["**Total**", f"**{total}**", "—", f"{meta['first_month']} – {meta['last_month']}", "—"],
    ]))
    B("")
    B("### Distribution")
    B("")
    B("**Native models · input representation** (multi-label)")
    B("")
    B(table(["Input representation", "Entries", "Share"],
            [[i18n["tags"].get(k, k), v, pct(v, len(native))] for k, v in tag_c.most_common()]))
    B("")
    B("**Native models · attention backbone**")
    B("")
    B(table(["Backbone type", "Entries", "Share"],
            [[tr("attn_family", k), v, pct(v, len(native))] for k, v in attn_c.most_common()]))
    B("")
    B(f"Of the {len(native)} native models, **{het_yes}** ({pct(het_yes, len(native))}) state that they "
      "can handle heterogeneous CSI (varying numbers of antennas, bandwidths, or subcarriers); "
      f"{het_no} explicitly do not, and the remaining {het_na} are unlabelled.")
    B("")
    B("**Adapted models · pre-trained backbone family**")
    B("")
    B(table(["Backbone family", "Entries", "Share"],
            [[tr("base_family", k), v, pct(v, len(adapted))] for k, v in base_c.most_common()]))
    B("")
    B("**Adapted models · model category**")
    B("")
    B(table(["Category", "Entries", "Share"],
            [[tr("category", k), v, pct(v, len(adapted))] for k, v in cat_c.most_common()]))
    B("")
    B("**First-author institutions (≥2 entries)**")
    B("")
    B(table(["Institution", "Entries"], [[tr("org", k), v] for k, v in org_c.most_common() if v >= 2]))
    B("")
    B("---")
    B("")
    B(f"## Native wireless foundation models ({len(native)})")
    B("")
    B("Dedicated backbones that take wireless data (CSI / IQ / multipath) as input and are "
      "pre-trained or trained from scratch on wireless data. Ordered by publication date, oldest "
      "first, matching the code order.")
    B("")
    rows_en = []
    for m in sorted(native, key=by_code):
        rows_en.append([
            m["code"], f"**{tr('name', m['name'])}**", m["date"], tr("org", m["org"]),
            tr("input", m["input"]), HET_LABEL[m["hetero"]],
            tr("params_M_text", m["params_M_text"]), tr("tasks", m["tasks"]),
        ])
    B(table(["Code", "Model", "Published", "First-author institution", "Input",
             "Heterogeneous CSI", "Params (M)", "Downstream tasks"], rows_en))
    B("")
    for m in sorted(native, key=by_code):
        if m.get("params_note"):
            B(f"> Note: {tr('name', m['name'])} ({m['code']}) — {tr('params_note', m['params_note'])}.")
    B("---")
    B("")
    B(f"## Adapted pre-trained models ({len(adapted)})")
    B("")
    B("Language / vision / vision-language / multimodal backbones or agents reused for wireless "
      "tasks through prompting, LoRA, partial unfreezing, or architecture transfer. Ordered by "
      "publication date, oldest first, matching the code order.")
    B("")
    rows_en = []
    for m in sorted(adapted, key=by_code):
        rows_en.append([
            m["code"], f"**{tr('name', m['name'])}**", m["date"], tr("org", m["org"]),
            tr("category", m["category"]), tr("backbone", m["backbone"]),
            tr("params_M_text", m["params_M_text"]), tr("tasks", m["tasks"]),
        ])
    B(table(["Code", "Model", "Published", "First-author institution", "Category",
             "Pre-trained backbone", "Params (M)", "Downstream tasks"], rows_en))
    B("")
    B("---")
    B("")
    B("## Abbreviations")
    B("")
    B(table(["Abbreviation", "Full name"],
            [[re.sub(r"\s*／\s*", " / ", a["abbr"]), i18n["abbr"][a["abbr"]]]
             for a in data["abbreviations"]]))
    B("")
    B("---")
    B("")
    B("## Table notes (statistical conventions)")
    B("")
    B(table(["Item", "Description"],
            [[i18n["notes"][n["item"]]["item"], i18n["notes"][n["item"]]["desc"]] for n in data["notes"]]))
    B("")
    B("---")
    B("")
    B("## Inclusion notes")
    B("")
    B("- **Scope**: AI foundation-model research for the radio access network (RAN), including "
      "channel estimation / prediction / feedback, beam management, positioning, spectrum sensing, "
      "resource allocation, receivers, and semantic and multimodal fusion.")
    B("- **Data sources**: Entry information is taken from the papers themselves and from publisher "
      "records; fields are normalised and released as [`data/models.json`](data/models.json), ready "
      "for citation or further processing.")
    B("- **Verification**: For every entry, the publication date and first-author institution are "
      "backed by a source link, using publisher records, OpenAlex DOI records, and institutional "
      "e-mail domains.")
    B("- **Deduplication**: Where a work exists as both a preprint and a version of record, or as "
      "both a conference and a journal paper, only the formally published version is kept, in the "
      "order journal > conference > arXiv. Two distinct papers on the same model (for example an "
      "IEEE Network letter and a JSAC paper) are kept as separate entries, with parameter counts "
      "and tasks checked against each paper; follow-up work with a different technical route "
      "(such as WiFo-2 or CSI-CLIP++) is likewise retained.")
    B(f"- **Codes**: N001–N{len(native):03d} are native wireless foundation models and "
      f"P001–P{len(adapted):03d} adapted pre-trained models, numbered independently in each group. "
      "Codes follow **publication date, oldest first**, starting at 001 with three-digit zero "
      "padding (N001, P001, …); dates known only to the month or year are sorted by the first day "
      "of that month or year, and entries sharing a sort key keep their original order. Original "
      "codes are preserved in the `orig_code` field for cross-reference with existing tables and "
      "report PDFs.")
    B("- **Units**: Parameter counts are converted to **M (million)**; entries given in B are "
      "converted at 1 B = 1000 M (for example 2.4 B → 2400 M), and the unit is not repeated in "
      "the tables.")
    B("- **Missing values**: Fields not disclosed in the source are shown as “—” and are not "
      "estimated; disclosed parameter counts enter the scale statistics and figures at their "
      "stated values, and all figures follow the abstracts, tables, and experimental sections of "
      "the original papers.")
    B("")
    B("## Contributing")
    B("")
    B("The repository is a static site: the data source is [`data/models.json`](data/models.json) "
      "and rendering lives in [`assets/app.js`](assets/app.js).")
    B("")
    B("```bash")
    B("# 1. (optional) rebuild the structured data from the original spreadsheet (source file required)")
    B("python tools/build_data.py source.xlsx   # spreadsheet → data/models.json")
    B("")
    B("# 2. rebuild the front-end data and both READMEs from the structured data")
    B("python tools/build_site.py               # data/models.json → assets/data.js + README.md + README.en.md")
    B("```")
    B("")
    B("The minimal path for adding or revising an entry: edit the corresponding object in "
      "`data/models.json` and run step 2; if you also updated the spreadsheet, run both steps.")
    B("")
    B("## Citation")
    B("")
    B("If this index is useful for your research or standardisation work, please cite:")
    B("")
    B("```bibtex")
    B("@misc{cfm2026index,")
    B("  title  = {Wireless Foundation Models: An Index of Native")
    B("            Models and Adapted Large Models},")
    B("  author = {Mo, Jianhua and {SJTU Wireless AI Lab}},")
    B("  year   = {2026},")
    B("  note   = {An index of native wireless foundation models")
    B("            and adapted large models for wireless access networks},")
    B("  url    = {https://github.com/" + REPO + "}")
    B("}")
    B("```")
    B("")
    B("## License")
    B("")
    B("This repository uses a **split license** for data and code:")
    B("")
    B("| Scope | Files | License |")
    B("|---|---|---|")
    B("| Data and documentation | `data/models.json`, `data/i18n/*.json`, `assets/data.js`, "
      "`README.md`, `README.en.md` and the tables therein | [CC BY 4.0](LICENSE) |")
    B("| Site code | `index.html`, `assets/app.js`, `assets/style.css`, `tools/*.py` | "
      "[MIT](LICENSE-CODE) |")
    B("")
    B("**CC BY 4.0** permits copying, redistribution, and adaptation, including for commercial "
      "purposes, provided that you give **attribution** (author, source link, and license link) "
      "and **indicate whether changes were made**. Suggested form:")
    B("")
    B("> Data source: Jianhua Mo, SJTU Wireless AI Lab, *Wireless Foundation Models: "
      f"An Index of Native Models and Adapted Large Models* (2026), "
      f"https://github.com/{REPO} , licensed under CC BY 4.0.")
    B("")
    B("**MIT** permits free use, modification, and redistribution of the site code provided the "
      "copyright and license notices are retained.")
    B("")
    B("> Note: factual content such as paper titles, authors, and publication details remains the "
      "property of the respective authors and publishers; this license covers only the data "
      "structure, field values, and descriptive text compiled in this repository. The original "
      "summary spreadsheet is not covered and is not distributed here.")
    B("")
    B("---")
    B("")
    B(f"© 2026 SJTU-WirelessAI-Lab · Maintainer: Jianhua Mo (School of Integrated Circuits, Shanghai Jiao Tong University) · Data current as of {meta['last_month']}")

    OUT_MD_EN.write_text("\n".join(en) + "\n", encoding="utf-8")

    OUT_MD.write_text("\n".join(md) + "\n", encoding="utf-8")
    print(f"wrote {OUT_MD} ({OUT_MD.stat().st_size / 1024:.0f} KB), {OUT_JS} ({OUT_JS.stat().st_size / 1024:.0f} KB)")
    print(f"params counted native={len(p_nat)} adapted={len(p_adp)}  het_yes={het_yes}")


if __name__ == "__main__":
    main()
