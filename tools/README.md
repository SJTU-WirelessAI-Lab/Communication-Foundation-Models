# tools/build_css.py 需要参考站 style.css（一次性生成用，产物已提交，可不必运行）
# tools/build_data.py 从「通信基座模型汇总.xlsx」生成 data/models.json（原表属工作组内部文稿，不随仓库分发）
# tools/renumber.py 按发表时间从旧到新重排编号（N001 / P001 三位补零），原编号存入 orig_code
# tools/build_site.py 由 data/models.json + data/i18n/*.json 生成 assets/data.js（含中英对照）、
#   README.md 与 README.en.md（两版表格、统计量同源，表注英文在 data/i18n/readme.json）
# tools/plot_figs.py 由 data/models.json 生成中英两版图表：
#   assets/fig-params-cdf.png / fig-cumulative.png（中文标注）
#   assets/fig-params-cdf-en.png / fig-cumulative-en.png（英文标注）
# 绘制需 numpy + matplotlib（缺省解释器未装，可用 C:\Users\mojia\.workbuddy\binaries\python\envs\default\Scripts\python.exe）
