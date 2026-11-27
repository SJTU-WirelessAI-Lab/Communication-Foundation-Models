# -*- coding: utf-8 -*-
"""把 N / P 编号改为「按发表时间从旧到新」并三位补零（N001、N002…）。

编号规则
--------
* 原生（native）与适配（adapted）各自独立编号，前缀分别为 N / P；
* 组内按发表时间升序，最早的一条为 001；
* 时间只精确到月或年时，视为该月/该年首日参与排序；
* 同一排序值时沿用原表次序：旧编号是「从新到旧」，故原编号大者发表更早、排在前；
* 原编号写入 orig_code，便于与原始表格、报告 PDF 交叉对照。

用法：
    python tools/renumber.py          # 重排 data/models.json 并写回
    python tools/renumber.py --check  # 只检查是否已是新编号，不写文件
"""
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "data" / "models.json"

PREFIX = {"native": "N", "adapted": "P"}


def date_key(value):
    """把 2024-06-25 / 2026-07 / 2026 / 2026-11-00 统一成可比较的元组。"""
    m = re.match(r"(\d{4})(?:-(\d{1,2}))?(?:-(\d{1,2}))?", str(value or ""))
    if not m:
        return (9999, 12, 31)
    year = int(m.group(1))
    month = int(m.group(2) or 1) or 1
    day = int(m.group(3) or 1) or 1
    return (year, min(month, 12), min(day, 31))


def code_num(code):
    m = re.search(r"(\d+)", str(code or ""))
    return int(m.group(1)) if m else 0


def assign(models):
    """按时间重排编号（原地修改），返回 [(旧编号, 新编号, 模型名)]。"""
    mapping = []
    for kind, prefix in PREFIX.items():
        group = [m for m in models if m.get("kind") == kind]
        group.sort(key=lambda m: (date_key(m.get("date")),
                                  -code_num(m.get("orig_code") or m.get("code"))))
        for i, m in enumerate(group, 1):
            old = m.get("orig_code") or m.get("code")
            new = "%s%03d" % (prefix, i)
            m["orig_code"] = old
            m["code"] = new
            mapping.append((old, new, m.get("name", "")))
    return mapping


def reorder_fields(models):
    """把 code / orig_code 放到对象最前，便于人工阅读。"""
    for i, m in enumerate(models):
        keys = ["code", "orig_code"] + [k for k in m if k not in ("code", "orig_code")]
        models[i] = {k: m[k] for k in keys}


def main():
    check = "--check" in sys.argv
    data = json.loads(SRC.read_text(encoding="utf-8"))
    models = data["models"]

    before = [(m.get("code"), m.get("orig_code")) for m in models]
    mapping = assign(models)
    changed = [(m.get("code"), m.get("orig_code")) for m in models] != before

    native = [m["code"] for m in models if m["kind"] == "native"]
    adapted = [m["code"] for m in models if m["kind"] == "adapted"]
    print("native %d: %s .. %s" % (len(native), native[0], native[-1]))
    print("adapted %d: %s .. %s" % (len(adapted), adapted[0], adapted[-1]))
    print("changed:", changed)

    if check:
        sys.exit(0 if not changed else 1)
    if not changed:
        print("编号已是按时间升序，未写文件")
        return

    reorder_fields(models)
    SRC.write_text(json.dumps(data, ensure_ascii=False, indent=1), encoding="utf-8")
    print("wrote", SRC)
    print("示例对照（旧 → 新）：")
    for old, new, name in mapping[:5] + mapping[-5:]:
        print("  %-5s → %-5s  %s" % (old, new, name[:40]))


if __name__ == "__main__":
    main()
