# tools/build_css.py 需要参考站 style.css（一次性生成用，产物已提交，可不必运行）
# tools/build_data.py 从「通信基座模型汇总.xlsx」生成 data/models.json（原表属工作组内部文稿，不随仓库分发）
# tools/renumber.py 按发表时间从旧到新重排编号（N001 / P001 三位补零），原编号存入 orig_code
# tools/build_site.py 由 data/models.json 生成 assets/data.js 与 README.md
# tools/plot_figs.py 由 data/models.json 生成 assets/fig-params-cdf.png 与 assets/fig-cumulative.png
