# -*- coding: utf-8 -*-
"""从「通信基座模型汇总.xlsx」生成 data/models.json。

用法：
    python tools/build_data.py <xlsx 路径>           # 读指定文件（常见做法）
    python tools/build_data.py                      # 读 data/source.xlsx

注意：原始 Excel 属工作组内部文稿，**不随仓库分发**（data/source.xlsx 已在
.gitignore 中）；仓库对外发布的是它生成的结构化结果 data/models.json。
维护者本地如需重跑本脚本，请把原表放到 data/source.xlsx，或用参数指定路径。

产物 data/models.json 是本站的唯一数据源，后续 tools/build_site.py
由它生成 assets/data.js 与 README.md。
"""
import json
import re
import sys
import unicodedata
from datetime import datetime
from pathlib import Path

import openpyxl

ROOT = Path(__file__).resolve().parent.parent
DEFAULT_XLSX = ROOT / "data" / "source.xlsx"  # 内部原表，不纳入版本控制
OUT = ROOT / "data" / "models.json"

# ---------------------------------------------------------------- 机构简称
# 顺序敏感：先匹配长的、具体的，再匹配通用的。
ORG_MAP = [
    ("Zhejiang Provincial Laboratory of Multi-Modal", "浙江大学全省多模态通信网络与智能信息处理重点实验室", "CN"),
    ("Zhejiang University of Technology", "浙江工业大学", "CN"),
    ("Zhejiang University", "浙江大学", "CN"),
    ("Shanghai Jiao Tong University", "上海交通大学", "CN"),
    ("Shanghai University", "上海大学", "CN"),
    ("Tsinghua University", "清华大学", "CN"),
    ("Peking University", "北京大学", "CN"),
    ("Southeast University", "东南大学", "CN"),
    ("Beijing University of Posts and Telecommunications", "北京邮电大学", "CN"),
    ("Beijing Jiaotong University", "北京交通大学", "CN"),
    ("Nanjing University of Aeronautics and Astronautics", "南京航空航天大学", "CN"),
    ("Nanjing University", "南京大学", "CN"),
    ("Huazhong University of Science and Technology", "华中科技大学", "CN"),
    ("Xidian University", "西安电子科技大学", "CN"),
    ("Xi’an Jiaotong-Liverpool University", "西交利物浦大学", "CN"),
    ("Xi'an Jiaotong University", "西安交通大学", "CN"),
    ("Xi’an Jiaotong University", "西安交通大学", "CN"),
    ("Harbin Institute of Technology", "哈尔滨工业大学", "CN"),
    ("University of Science and Technology of China", "中国科学技术大学", "CN"),
    ("Southern University of Science and Technology", "南方科技大学", "CN"),
    ("Guangdong University of Technology", "广东工业大学", "CN"),
    ("Dalian University of Technology", "大连理工大学", "CN"),
    ("Jinan University", "暨南大学", "CN"),
    ("Hunan Normal University", "湖南师范大学", "CN"),
    ("Pengcheng Laboratory", "鹏城实验室", "CN"),
    ("China Mobile Research Institute", "中国移动研究院", "CN"),
    ("China Mobile Group Shaanxi", "中国移动陕西公司", "CN"),
    ("The Chinese University of Hong Kong, Shenzhen", "香港中文大学（深圳）", "CN"),
    ("The Hong Kong University of Science and Technology", "香港科技大学", "CN"),
    ("University of Hong Kong", "香港大学", "CN"),
    ("Great Bay University", "大湾区大学", "CN"),
    ("Rocket Force University of Engineering", "火箭军工程大学", "CN"),
    ("Innovation Academy for Microsatellites", "中科院微小卫星创新研究院", "CN"),
    ("National Taiwan University", "台湾大学", "CN"),
    ("Nanyang Technological University", "南洋理工大学", "SG"),
    ("National University of Sciences and Technology", "巴基斯坦国立科技大学", "PK"),
    ("MediaTek Research", "联发科研究院", "UK"),
    ("Qualcomm AI Research", "高通 AI 研究", "US"),
    ("ADT Research", "ADT Research", "—"),
    ("Arizona State University", "亚利桑那州立大学", "US"),
    ("Princeton University", "普林斯顿大学", "US"),
    ("Georgia Institute of Technology", "佐治亚理工学院", "US"),
    ("Georgia State University", "佐治亚州立大学", "US"),
    ("North Carolina State University", "北卡罗来纳州立大学", "US"),
    ("Virginia Tech", "弗吉尼亚理工大学", "US"),
    ("University of Nebraska-Lincoln", "内布拉斯加大学林肯分校", "US"),
    ("University of Calgary", "卡尔加里大学", "CA"),
    ("University of Ottawa", "渥太华大学", "CA"),
    ("Polytechnique Montreal", "蒙特利尔理工学院", "CA"),
    ("University of New South Wales", "新南威尔士大学", "AU"),
    ("The University of Sydney", "悉尼大学", "AU"),
    ("University of Stavanger", "斯塔万格大学", "NO"),
    ("Aalto University", "阿尔托大学", "FI"),
    ("Chalmers University of Technology", "查尔姆斯理工大学", "SE"),
    ("KTH Royal Institute of Technology", "瑞典皇家理工学院", "SE"),
    ("Ben-Gurion University", "本-古里安大学", "IL"),
    ("Imperial College London", "帝国理工学院", "UK"),
    ("Queen Mary University of London", "伦敦玛丽女王大学", "UK"),
    ("University of Luxembourg", "卢森堡大学", "LU"),
    ("Technical University of Munich", "慕尼黑工业大学", "DE"),
    ("Technische Universität (TU) Wien", "维也纳工业大学", "AT"),
    ("Fraunhofer", "弗劳恩霍夫集成电路研究所", "DE"),
    ("Technische Hochschule OWL", "东威斯特法伦-利珀应用科学大学", "DE"),
    ("Ghent University", "根特大学", "BE"),
    ("Korea University", "高丽大学", "KR"),
    ("Seoul National University", "首尔大学", "KR"),
]

COUNTRY_LABEL = {
    "CN": "中国", "US": "美国", "CA": "加拿大", "UK": "英国", "DE": "德国",
    "SG": "新加坡", "AU": "澳大利亚", "SE": "瑞典", "FI": "芬兰", "NO": "挪威",
    "BE": "比利时", "AT": "奥地利", "KR": "韩国", "LU": "卢森堡", "IL": "以色列",
    "PK": "巴基斯坦", "—": "未标注",
}


def short_org(aff: str):
    for pat, short, ctry in ORG_MAP:
        if pat in aff:
            return short, ctry
    return aff.split(",")[0][:40], "—"


# ---------------------------------------------------------------- 文本清洗
def clean_name(raw: str):
    """'MSM Foun- dationModel [N72]' -> ('MSM FoundationModel', 'N72')

    这里的 N72 是原表编号；成品编号在 main() 末尾统一重排。
    """
    m = re.search(r"\[([NP]\d+)\]", raw)
    code = m.group(1) if m else ""
    name = raw[: m.start()] if m else raw
    name = name.replace("$^2$", "²").replace("$", "").strip()
    # 行末断词的连字符：字母-空格+小写 → 去掉连字符；字母-空格+大写 → 只去空格
    name = re.sub(r"(?<=[A-Za-z])-\s+(?=[a-z])", "", name)
    name = re.sub(r"(?<=[A-Za-z])-\s+(?=[A-Z])", "-", name)
    name = re.sub(r"\s{2,}", " ", name).strip()
    return name, code


def tidy(s: str) -> str:
    if s is None:
        return ""
    s = str(s).strip()
    if s in ("—", "-", "－"):
        return "—"
    return re.sub(r"\s{2,}", " ", s)


# ---------------------------------------------------------------- 参数量
UNIT = {"K": 1e-3, "M": 1.0, "B": 1e3}

def to_M(text: str) -> str:
    """把「参数量」格子里的单位统一成 M（百万）：B×1000、K÷1000、M 去掉后缀。

    只替换「数字 + 单位」且单位后不是字母数字的位置（避免 5G / 3GPP 一类误伤），
    单位本身由列标题给出，故 M 后缀一并去掉。
    """
    s = tidy(text)
    if not s or s == "—":
        return s

    def fmt(v: float) -> str:
        v = round(v, 4)
        return str(int(v)) if abs(v - int(v)) < 1e-9 else ("%g" % v)

    def rep(m):
        num, unit = m.group(1), m.group(2)
        try:
            val = float(num)
        except ValueError:
            return m.group(0)
        if unit == "B":
            return fmt(val * 1000)
        if unit == "K":
            return fmt(val / 1000)
        return fmt(val)  # 已是 M

    return re.sub(r"(\d+(?:\.\d+)?)\s*([KMB])(?![A-Za-z0-9])", rep, s)


# 原表这些格子里的数字不是「模型参数量」（分别是注意力块维度、样本数），不参与统计
NOT_PARAMS = {"P15", "P42"}  # 按原表编号判断，重编号发生在 main() 末尾


def parse_params(raw: str, code: str = ""):
    """返回 (max_M, min_M) —— 单位 M；无法解析返回 (None, None)。"""
    s = tidy(raw)
    if not s or s == "—" or "未公开" in s or code in NOT_PARAMS:
        return None, None
    # 先抓「数字 + 可选单位」，排除 5G/3GPP/3G 一类的制式编号
    nums = []
    for m in re.finditer(r"(\d+(?:\.\d+)?)\s*([KMB])?(?![0-9A-Za-z])", s):
        val, unit = m.group(1), m.group(2)
        tail = s[m.end(): m.end() + 2]
        if unit is None and tail.startswith("G"):
            continue
        try:
            v = float(val)
        except ValueError:
            continue
        nums.append(v * UNIT.get(unit or "M", 1.0))
    if not nums:
        return None, None
    # 以 B 计的条目常写成「约2.4B」，单位已抓到；没有单位的按 M
    return max(nums), min(nums)


# ---------------------------------------------------------------- 派生标签
def input_tags(txt: str):
    t = txt or ""
    tags = []
    if "CSI" in t:
        tags.append("CSI")
    if "CIR" in t:
        tags.append("CIR")
    if re.search(r"IQ|频谱", t):
        tags.append("IQ/频谱")
    if re.search(r"点云|RGB|图像|LiDAR|视觉|轨迹|地图|CKM|位姿|路损", t):
        tags.append("视觉/多模态")
    if re.search(r"流量|RSRP|时序", t):
        tags.append("时序")
    return tags or ["其他"]


def attn_family(txt: str):
    t = txt or ""
    if re.search(r"MoE|S-R|稀疏", t):
        return "稀疏 / MoE Transformer"
    if re.search(r"Mamba|SSM|状态空间", t):
        return "线性 / SSM（Mamba）"
    if re.search(r"无（|无\(|CNN|U-Net|ResNet|ShuffleNet|ConvLSTM", t):
        return "非注意力骨干（CNN / SSM）"
    if re.search(r"轴|窗口|层叠|局部", t):
        return "局部 / 轴向注意力"
    if re.search(r"全局|MHA|自注意力|交叉注意力|Transformer", t):
        return "全局 Transformer 注意力"
    return "其他"


def base_family(txt: str):
    t = txt or ""
    if re.search(r"GPT-4|o1|o4|Claude|Gemini|DeepSeek|闭源", t):
        return "闭源大模型 / 智能体"
    if re.search(r"Llama|LLaMA", t):
        return "LLaMA 系列"
    if re.search(r"Qwen", t):
        return "Qwen 系列"
    if re.search(r"Gemma", t):
        return "Gemma 系列"
    if re.search(r"OPT-", t):
        return "OPT 系列"
    if re.search(r"GPT-2|GPT2", t):
        return "GPT-2 系列"
    if re.search(r"BERT|ByT5|T5", t):
        return "BERT / T5 系列"
    if re.search(r"Mamba", t):
        return "Mamba 系列"
    if re.search(r"DINO|ImageGPT|ConvNeXt|ViT|LLaVA|视觉", t):
        return "视觉 / 多模态骨干"
    if re.search(r"自建|沿用|架构|Transformer", t):
        return "自建 / 架构迁移"
    return "其他"


def month_key(d: str):
    return d[:7] if d and len(d) >= 7 else ""


def load_sheet(ws):
    rows = list(ws.iter_rows(values_only=True))
    head = [tidy(c) for c in rows[0]]
    body = []
    for r in rows[1:]:
        if not r or not r[0]:
            continue
        body.append({head[i]: r[i] for i in range(len(head))})
    return body


def fmt_date(v):
    if isinstance(v, datetime):
        return v.strftime("%Y-%m-%d")
    s = str(v or "").strip()
    m = re.match(r"(\d{4})-(\d{2})-(\d{2})", s)
    return f"{m.group(1)}-{m.group(2)}-{m.group(3)}" if m else s


def main():
    xlsx = Path(sys.argv[1]) if len(sys.argv) > 1 else DEFAULT_XLSX
    if not xlsx.exists():
        sys.exit(
            f"找不到源表：{xlsx}\n"
            "原始 Excel 属工作组内部文稿，不随仓库分发，因此克隆下来的仓库里没有这个文件。\n"
            "仓库已包含它生成的结果 data/models.json，可直接运行 tools/build_site.py；\n"
            "若要重新解析，请把原表放到 data/source.xlsx，或执行：\n"
            "    python tools/build_data.py <xlsx 路径>"
        )
    wb = openpyxl.load_workbook(xlsx, data_only=True)

    # ---- 文献总表：编号 -> 元数据
    refs = {}
    for r in load_sheet(wb["文献总表"]):
        code = tidy(r.get("文献编号"))
        if not code:
            continue
        refs[code] = {
            "title": tidy(r.get("论文题目")),
            "authors": tidy(r.get("全部作者（署名顺序）")),
            "first_author": tidy(r.get("第一作者")),
            "venue": tidy(r.get("出版信息")),
            "url": tidy(r.get("文献链接")),
        }

    models = []

    # ---- 表1：原生无线大模型
    for r in load_sheet(wb["原生无线大模型"]):
        name, code = clean_name(tidy(r.get("模型／文献")))
        aff = tidy(r.get("第一作者单位"))
        org, ctry = short_org(aff)
        pe_raw = tidy(r.get("含帧结构先验的PE"))
        het = tidy(r.get("异构CSI"))
        p_raw = tidy(r.get("参数量（M）"))
        pmax, pmin = parse_params(p_raw, code)
        ref = refs.get(code, {})
        models.append({
            "code": code,
            "name": name,
            "kind": "native",
            "date": fmt_date(r.get("发表时间")),
            "month": month_key(fmt_date(r.get("发表时间"))),
            "affiliation": aff,
            "org": org,
            "country": ctry,
            "country_label": COUNTRY_LABEL.get(ctry, "未标注"),
            "input": tidy(r.get("模型输入")),
            "input_tags": input_tags(tidy(r.get("模型输入"))),
            "attn": tidy(r.get("注意力模块")),
            "attn_family": attn_family(tidy(r.get("注意力模块"))),
            "pe": pe_raw,
            "pe_prior": "yes" if pe_raw.startswith("✓") else ("na" if pe_raw in ("—", "") else "no"),
            "dataset": tidy(r.get("训练数据集")),
            "data_size": tidy(r.get("训练数据量")),
            "params_raw": p_raw,
            "params_M": pmax,
            "params_min_M": pmin,
            "params_M_text": to_M(p_raw),
            "tasks": tidy(r.get("下游任务")),
            "hetero": {"✓": "yes", "×": "no"}.get(het, "na"),
            "hetero_raw": het,
            "title": ref.get("title", ""),
            "authors": ref.get("authors", ""),
            "first_author": ref.get("first_author", ""),
            "venue": ref.get("venue", ""),
            "url": ref.get("url", ""),
        })

    # ---- 表2：预训练大模型适配
    for r in load_sheet(wb["预训练大模型适配"]):
        name, code = clean_name(tidy(r.get("模型／文献")))
        aff = tidy(r.get("第一作者单位"))
        org, ctry = short_org(aff)
        seed = tidy(r.get("预训练基座名称与配置"))
        p_raw = tidy(r.get("参数量"))
        pmax, pmin = parse_params(p_raw, code)
        ref = refs.get(code, {})
        models.append({
            "code": code,
            "name": name,
            "kind": "adapted",
            "date": fmt_date(r.get("发表时间")),
            "month": month_key(fmt_date(r.get("发表时间"))),
            "affiliation": aff,
            "org": org,
            "country": ctry,
            "country_label": COUNTRY_LABEL.get(ctry, "未标注"),
            "category": tidy(r.get("预训练模型类别")),
            "backbone": seed,
            "base_family": base_family(seed),
            "dataset": tidy(r.get("训练数据集")),
            "data_size": tidy(r.get("训练数据量")),
            "params_raw": p_raw,
            "params_M": pmax,
            "params_min_M": pmin,
            "params_M_text": to_M(p_raw),
            "tasks": tidy(r.get("下游任务")),
            "title": ref.get("title", ""),
            "authors": ref.get("authors", ""),
            "first_author": ref.get("first_author", ""),
            "venue": ref.get("venue", ""),
            "url": ref.get("url", ""),
        })

    models.sort(key=lambda m: (m["date"], m["code"]))

    # 统一编号：按发表时间从旧到新、三位补零（N001、P001…），原编号存入 orig_code。
    # 注意 parse_params 的 NOT_PARAMS 判断发生在上面的循环里，用的仍是原表编号，语义不变。
    from renumber import assign, reorder_fields
    assign(models)
    reorder_fields(models)

    abbrev = []
    for r in load_sheet(wb["技术缩写"]):
        k = tidy(r.get("缩写"))
        v = tidy(r.get("英文全称与中文释义"))
        if k and k != "缩写":
            abbrev.append({"abbr": k, "desc": v})

    notes = []
    for r in load_sheet(wb["表注"]):
        k = tidy(r.get("项目"))
        v = tidy(r.get("说明"))
        if k and k != "项目":
            notes.append({"item": k, "desc": v})

    # 本站统一以 M 为单位呈现参数量，同步修订该条说明，避免与表格列冲突
    for n in notes:
        if n["item"] == "参数量":
            n["desc"] = ("原生无线大模型统一以 M（百万）为单位，原表以 B 计值的条目已按 "
                         "1 B = 1000 M 换算；斜线分隔同项工作中的不同模型规模。"
                         "预训练大模型适配区分基座、总参数量和可训练参数量。")
        elif n["item"] == "原文编号":
            n["desc"] = ("N001 起为原生无线大模型，P001 起为预训练大模型适配，两组各自独立编号，"
                         "按发表时间从旧到新编排，最早的一条为 01；原始编号见 orig_code 字段。")
        elif n["item"] == "排序":
            n["desc"] = ("表格按发表时间从旧到新排列，与编号顺序一致；网页默认从新到旧。"
                         "来源精确到月或年时显示年月或年份，并以该月或该年的首日作为排序值；"
                         "同一排序值沿用原表次序。")
        elif n["item"] == "数量单位与符号":
            n["desc"] = ("参数量统一以 M（百万）为单位；样本量仍沿用 K＝千、M＝百万、B＝十亿。"
                         "「—」表示原表未注明或不适用。")

    native = [m for m in models if m["kind"] == "native"]
    adapted = [m for m in models if m["kind"] == "adapted"]
    orgs = {m["org"] for m in models}

    payload = {
        "meta": {
            "title": "无线通信基座模型索引",
            "subtitle": "Wireless Foundation Models",
            "total": len(models),
            "native": len(native),
            "adapted": len(adapted),
            "first_month": models[0]["month"] if models else "",
            "last_month": models[-1]["month"] if models else "",
            "org_count": len(orgs),
            "country_count": len({m["country"] for m in models if m["country"] != "—"}),
        },
        "models": models,
        "abbreviations": abbrev,
        "notes": notes,
    }

    OUT.write_text(json.dumps(payload, ensure_ascii=False, indent=1), encoding="utf-8")

    # 诊断输出
    print(f"wrote {OUT}  native={len(native)} adapted={len(adapted)} total={len(models)}")
    print(f"orgs={len(orgs)}  span={payload['meta']['first_month']} .. {payload['meta']['last_month']}")
    bad_name = [m["name"] for m in models if re.search(r"-\s|\s-", m["name"])]
    print("names needing check:", bad_name)
    no_param = [m["code"] for m in models if m["params_M"] is None]
    print(f"params unparsed ({len(no_param)}):", no_param)
    for m in models:
        if m["params_M"] is None and m["params_raw"] not in ("—", ""):
            print("   RAW:", m["code"], "|", m["params_raw"])


if __name__ == "__main__":
    main()
