/* 无线通信基座模型索引 — 前端渲染（中 / 英双语）
   数据由 assets/data.js 提供（window.CFM_DATA 结构化数据、window.CFM_I18N 中英对照），
   本文件只负责渲染、语言切换与交互。 */
(function () {
  'use strict';

  var D = window.CFM_DATA || { models: [], abbreviations: [], meta: {} };
  var I18N = window.CFM_I18N || { fields: {}, abbr: {}, tags: {} };
  var MODELS = (D.models || []).slice();
  var META = D.meta || {};
  var F = I18N.fields || {};
  if (!F.tags) F.tags = I18N.tags || {};   // 输入表征标签的译文单独存放

  var LANG = 'zh';
  var ZH_NODES = [], PH_NODES = [], ALT_NODES = [], IMG_NODES = [];
  var ZH_TITLE = document.title, ZH_DESC = '';
  var abbrQ = '';

  // ---------------------------------------------------------------- 作者名规范化
  // 数据里的 authors 是 "A, B, C" 形式的完整作者表。同一人存在异体拼写
  // （如 Mérouane Debbah / Merouane Debbah / MérouaneDebbah），需合并为同一个取值，
  // 否则会被当成三个不同作者分别计数。
  function normName(s) {
    return String(s == null ? '' : s)
      .normalize('NFD').replace(/[\u0300-\u036f]/g, '')  // 去掉重音符号
      .replace(/\s+/g, ' ').trim();
  }
  function authorKey(s) {                                  // 归并键：去重音 + 去空格 + 小写
    return normName(s).toLowerCase().replace(/\s+/g, '');
  }
  function splitAuthors(m) {
    var raw = m.authors || m.first_author || '';
    if (!raw) return [];
    return String(raw).split(/[;,]/).map(function (s) { return s.trim(); })
      .filter(function (s) { return s.length > 2; });
  }
  /** 全量扫描，为每个作者键选定一个规范显示名（取最高频的原始写法，再去重音） */
  var AUTH_CANON = (function () {
    var byKey = {};
    MODELS.forEach(function (m) {
      splitAuthors(m).forEach(function (raw) {
        var k = authorKey(raw);
        if (!k) return;
        if (!byKey[k]) byKey[k] = {};
        byKey[k][raw] = (byKey[k][raw] || 0) + 1;
      });
    });
    var o = {};
    Object.keys(byKey).forEach(function (k) {
      var sp = byKey[k], best = null, bestN = -1;
      Object.keys(sp).forEach(function (s) {
        // 频次优先；并列时取带空格的写法（更完整）
        if (sp[s] > bestN || (sp[s] === bestN && s.indexOf(' ') >= 0 && best.indexOf(' ') < 0)) {
          best = s; bestN = sp[s];
        }
      });
      o[k] = normName(best);
    });
    return o;
  })();

  // ---------------------------------------------------------------- 筛选维度
  // get(m) 返回条目在该维度上的取值数组（可多值，行内取「或」）；scope 表示只对某一类生效
  var FACETS = [
    { key: 'kind', label: 'facet.kind', scope: null, order: ['native', 'adapted'],
      get: function (m) { return [m.kind]; },
      tag: function (v) { return v === 'native' ? U('facet.native') : U('facet.adapted'); } },
    { key: 'year', label: 'facet.year', scope: null, order: ['2026', '2025', '2024'],
      get: function (m) { return [String(m.date || '').slice(0, 4)]; },
      tag: function (v) { return v; } },
    { key: 'inp', label: 'facet.inp', scope: 'native',
      order: ['CSI', 'CIR', 'IQ/频谱', '视觉/多模态', '时序', '其他'],
      get: function (m) { return m.input_tags || []; },
      tag: function (v) { return tr('tags', v); } },
    { key: 'attn', label: 'facet.attn', scope: 'native',
      get: function (m) { return m.attn_family ? [m.attn_family] : []; },
      tag: function (v) { return tr('attn_family', v); } },
    { key: 'het', label: 'facet.het', scope: 'native', order: ['yes', 'no', 'na'],
      get: function (m) { return m.hetero && m.kind === 'native' ? [m.hetero] : []; },
      tag: function (v) { return U('facet.het.' + v); } },
    { key: 'cat', label: 'facet.cat', scope: 'adapted', noScope: true,
      get: function (m) { return m.category ? [m.category] : []; },
      tag: function (v) { return tr('category', v); } },
    { key: 'base', label: 'facet.base', scope: 'adapted', noScope: true,
      get: function (m) { return m.base_family ? [m.base_family] : []; },
      tag: function (v) { return v === '—' ? U('facet.na') : tr('base_family', v); } },
    { key: 'country', label: 'facet.country', scope: null,
      get: function (m) { return m.country_label && m.country_label !== '未标注' ? [m.country_label] : []; },
      tag: function (v) { return tr('country_label', v); } },
    { key: 'org', label: 'facet.org', scope: null,
      get: function (m) { return m.org ? [m.org] : []; },
      tag: function (v) { return tr('org', v); } },
    { key: 'author', label: 'facet.author', scope: null, minTotal: 3,
      get: function (m) {
        // 返回全部署名作者（规范化后去重），非第一作者同样计入
        var seen = {}, out = [];
        splitAuthors(m).forEach(function (raw) {
          var k = authorKey(raw);
          if (!k) return;
          var v = AUTH_CANON[k] || normName(raw);
          if (seen[v]) return;
          seen[v] = 1; out.push(v);
        });
        return out;
      },
      tag: function (v) { return v; } }
  ];

  function blankFacets() {
    var o = {};
    FACETS.forEach(function (f) { o[f.key] = []; });
    return o;
  }

  var state = {
    q: '',
    sort: 'date-desc',
    f: blankFacets()
  };

  var FACET_ORDER = {};   // 各维度取值顺序：给定 order 优先，否则按全量条目计数降序固定下来
  var FACET_TOTAL = {};   // 各维度取值的全量条目计数（用于 minTotal 之类的稳定过滤）
  var EXPAND = {};        // 长列表展开状态
  var hayCache = {};

  // ---------------------------------------------------------------- 文案表 [中文, English]
  var UI = {
    'stat.total': ['收录文献（篇）', 'Papers indexed'],
    'stat.native': ['原生无线大模型', 'Native wireless FMs'],
    'stat.adapted': ['预训练大模型适配', 'Adapted large models'],
    'stat.org': ['第一作者单位（家）', 'First-author organizations'],
    'stat.span': ['时间跨度（年月）', 'Time span'],

    'kv.input': ['输入', 'Input'],
    'kv.attn': ['注意力', 'Attention'],
    'kv.pe': ['位置编码', 'Pos. encoding'],
    'kv.params': ['参数量(M)', 'Parameters (M)'],
    'kv.tasks': ['任务', 'Tasks'],
    'kv.category': ['类别', 'Category'],
    'kv.backbone': ['基座', 'Backbone'],
    'kp.label': ['要点', 'Key point'],
    'mod.hetero': ['异构CSI', 'Hetero. CSI'],

    'more.dataset': ['训练数据：', 'Training data: '],
    'more.size': ['数据规模：', 'Data volume: '],
    'more.params': ['参数构成：', 'Parameter breakdown: '],
    'more.title': ['论文：', 'Paper: '],
    'more.authors': ['作者：', 'Authors: '],
    'more.venue': ['出处：', 'Venue: '],
    'more.affil': ['第一作者单位：', 'First-author affiliation: '],
    'more.summary': ['训练数据与出处', 'Training data & source'],
    'link.paper': ['论文 / DOI', 'Paper / DOI'],
    'link.none': ['暂无公开链接', 'No public link'],

    'grid.native': ['原生无线大模型', 'Native wireless foundation models'],
    'grid.nativeDesc': ['以无线数据为输入与训练语料、自行构建骨干的专用基座',
      'Dedicated backbones built from scratch and pre-trained on wireless data'],
    'grid.adapted': ['预训练大模型适配', 'Adapted pre-trained large models'],
    'grid.adaptedDesc': ['复用语言 / 视觉 / 多模态基座，通过提示、微调或架构迁移适配无线任务',
      'Language / vision / multimodal backbones adapted to wireless tasks via prompting, fine-tuning or architecture transfer'],

    'res.empty': ['没有匹配的条目，试试放宽筛选条件或清空搜索词。',
      'No matching entries. Try relaxing the filters or clearing the search.'],
    'facet.kind': ['类别', 'Category'],
    'facet.year': ['年份', 'Year'],
    'facet.inp': ['输入表征', 'Input'],
    'facet.attn': ['注意力骨架', 'Attention'],
    'facet.het': ['异构 CSI', 'Hetero. CSI'],
    'facet.cat': ['适配类别', 'Adaptation'],
    'facet.base': ['基座系列', 'Base family'],
    'facet.country': ['国家/地区', 'Country'],
    'facet.org': ['单位', 'Organization'],
    'facet.author': ['作者', 'Author'],
    'facet.native': ['原生无线大模型', 'Native wireless FM'],
    'facet.adapted': ['预训练大模型适配', 'Adapted large model'],
    'facet.het.yes': ['支持', 'Yes'],
    'facet.het.no': ['不支持', 'No'],
    'facet.het.na': ['未标注', 'Not stated'],
    'facet.na': ['未标注', 'Not stated'],
    'facet.more': ['展开', 'More'],
    'facet.less': ['收起', 'Less'],
    'facet.scopeNative': ['原生', 'native'],
    'facet.scopeAdapted': ['适配', 'adapted'],
    'facet.off': ['当前结果中无此类模型', 'No models of this kind in the current results'],
    'facet.empty': ['无匹配取值', 'No matching values'],

    'mx.model': ['模型', 'Model'],
    'mx.input': ['输入表征', 'Input representation'],
    'mx.attn': ['注意力骨架', 'Attention backbone'],
    'mx.hetero': ['异构 CSI', 'Heterogeneous CSI'],
    'mx.params': ['参数量 (M)', 'Parameters (M)'],
    'mx.category': ['类别', 'Category'],
    'mx.baseFamily': ['基座系列', 'Base family'],
    'mx.backbone': ['预训练基座', 'Pre-trained backbone'],
    'mx.tasks': ['下游任务', 'Downstream task'],
    'mx.count': ['条', 'entries'],

    'abbr.abbr': ['缩写', 'Abbreviation'],
    'abbr.desc': ['英文全称与中文释义', 'Full name'],
    'abbr.none': ['无匹配条目', 'No matching entries']
  };

  function U(key) {
    var a = UI[key];
    if (!a) return key;
    return LANG === 'en' ? a[1] : a[0];
  }

  /** 取某字段的当前语言取值（英文缺失时回落到中文原文） */
  function tr(field, value) {
    if (LANG !== 'en' || value == null) return value;
    var table = F[field];
    if (!table) return value;
    return table[value] || value;
  }

  // ---------------------------------------------------------------- 静态文案（英文；中文以页面原文为准）
  var EN = {
    'meta.title': 'Wireless Foundation Models | An Index for Radio Access Networks',
    'meta.desc': 'An index of wireless foundation models for radio access networks: 208 papers from 2024 to 2026 covering native wireless foundation models and adapted pre-trained large models, tabulating input representation, attention architecture, positional encoding, training data, parameter count and downstream tasks.',

    'brand.name': 'Wireless Foundation Models',
    'brand.sub': 'for Radio Access Networks',
    'nav.models': 'Models',
    'nav.matrix': 'Roadmap',
    'nav.stats': 'Scale &amp; growth',
    'nav.abbr': 'Abbreviations',
    'nav.about': 'About',

    'hero.h1': 'Wireless Foundation Models<br><span class="grad">An Index for Radio Access Networks</span>',
    'hero.lede': 'A systematic index of <strong>native wireless foundation models</strong> and <strong>adapted pre-trained large models</strong> published since <strong>2024</strong>, tabulating <strong>publication date, first-author organization, input representation, attention backbone, positional encoding, training data and scale, parameter count and downstream tasks</strong>, with a <strong>link to the source paper</strong> for every record.',
    'hero.btn1': 'Browse models &#8595;',
    'hero.btn2': 'View the roadmap matrix',
    'hero.btn3': 'Download data (models.json)',

    'sec.models.h': 'Model index',
    'sec.models.p': 'Click a card title to open the paper (DOI); “Training data &amp; source” reveals the full affiliation, data volume and publication details. Search covers model names, authors, organizations, venues, IDs, tasks and datasets; several terms separated by spaces must all appear. The rows below filter by category, year, input representation, attention backbone, heterogeneous CSI, adaptation type, base family, country / region, organization and author (any author of three or more papers, including co-authors).',
    'ph.models': 'Search models, authors, organizations, venues, IDs, tasks… (space-separated)',
    'tool.kind': 'Category',
    'tool.kindAll': 'All',
    'tool.kindNative': 'Native wireless models',
    'tool.kindAdapted': 'Adapted large models',
    'tool.sort': 'Sort',
    'sort.dateDesc': 'Date (new → old)',
    'sort.dateAsc': 'Date (old → new)',
    'sort.paramDesc': 'Parameters (high → low)',
    'sort.paramAsc': 'Parameters (low → high)',
    'sort.name': 'Name (A → Z)',
    'tool.reset': 'Reset',
    'tool.hint': 'Multiple tags in a row are OR-ed, rows are AND-ed; spaces separate search terms that must all appear. Click a selected tag again to clear it.',
    'tool.clearFacets': 'Clear filters',

    'sec.matrix.h': 'Technical roadmap matrix',
    'sec.matrix.p': 'Two routes side by side. Native models are compared along <strong>input representation / attention backbone / heterogeneous CSI</strong>; adapted models along <strong>base family / scale / downstream task</strong>. <strong>&#10003;</strong> yes, <strong>&#215;</strong> no, <strong>&#8212;</strong> not stated in the source table. Cell shading follows the same convention: <strong>light teal</strong> for yes, <strong>light grey</strong> for no or not stated. Hover over a cell to see the original wording.',
    'legend.mark': 'Legend',
    'legend.yes': 'Yes / present',
    'legend.no': 'No',
    'legend.na': 'Not stated',
    'legend.input': 'Input representation',
    'csi.full': 'CSI (space / time / frequency channel)',
    'csi.rf': 'IQ / spectrum',
    'csi.part': 'CIR / multipath',
    'csi.none': 'Vision / multimodal / other',
    'mx.nativeHead': 'Native wireless foundation models / roadmap',
    'mx.nativeDesc': 'Dedicated foundation models that take wireless data as both input and training corpus and build their own backbone. The colour bar left of a name marks its input-representation class.',
    'mx.adaptedHead': 'Adapted pre-trained models / roadmap',
    'mx.adaptedDesc': 'Language / vision / multimodal backbones or agents adapted to wireless tasks through prompting, LoRA, partial unfreezing and architecture transfer.',
    'mx.note': 'Matrix values come directly from the source fields without second-hand inference; the full wording is given in each card.',

    'sec.stats.h': 'Scale and growth',
    'sec.stats.p': 'Based on publicly verifiable parameter counts (81 native, 39 adapted) and publication months; every entry is counted at the parameter count disclosed in its paper, consistent with the README.',
    'f1.h': 'CSI still dominates the input representation',
    'f1.p': '75 native models take CSI as input (63%), 28 use vision / multimodal data and 15 use IQ / spectrum; CIR and time series remain marginal.',
    'f2.h': 'Heterogeneous CSI has become an expected capability',
    'f2.p': '43 native models declare that they handle inputs with different antenna counts, bandwidths or subcarrier counts (36%); 23 state that they do not, and 53 leave it unstated.',
    'f3.h': 'The two routes differ by a factor of 7.8 in scale',
    'f3.p': 'The median native model has 38.6 M parameters; the median adapted model has 300.0 M, inheriting 100 M to 1 B class language / vision backbones.',
    'fig1.alt': 'Cumulative distribution of parameter counts for native wireless foundation models and adapted pre-trained models',
    'fig1.cap': '<b>Figure 1　Parameter distribution.</b> Each model is counted at its largest publicly released size; B is converted at 1 B = 1000 M; records marked “—” or described only as proprietary / not applicable are excluded (81 native, 39 adapted).',
    'fig2.alt': 'Cumulative number of models of both routes by publication month',
    'fig2.cap': '<b>Figure 2　Cumulative number of models over time.</b> The vertical axis gives the cumulative count of models proposed up to that point (by publication year and month); several models from the same month accumulate at a single point. Within the scope of this index, the native cumulative count overtakes the adapted one in 2026-07.',

    'sec.abbr.h': 'Abbreviations',
    'sec.abbr.p': 'Abbreviations used in the text and tables, with their full names.',
    'ph.abbr': 'Filter abbreviations or definitions…',

    'sec.about.h': 'About this index',
    'sec.about.p': 'Scope, counting conventions and how the index is maintained.',
    'about.scope.h': 'Scope',
    'about.scope.p': 'Covers research on <strong>large AI models for wireless access networks (RAN)</strong>, spanning channel estimation / prediction / feedback, beam management and precoding, positioning and sensing, spectrum and interference recognition, resource allocation, receivers and decoding, and semantic or multimodal fusion.',
    'about.scope.li1': 'January 2024 – December 2026, 208 papers: 119 native wireless foundation models (N001–N119) and 89 adapted pre-trained models (P001–P089)',
    'about.scope.li2': '80 first-author organizations across 19 countries / regions',
    'about.scope.li3': 'IDs run <strong>from earliest to latest</strong> by publication date (N001 is the earliest, zero-padded to three digits); the original numbering is kept in the <code>orig_code</code> field for cross-checking against existing tables',
    'about.scope.li4': '“—” means not stated in the source or not applicable; nothing is inferred or filled in',
    'about.fields.h': 'Field conventions',
    'about.fields.p1': '<strong>Publication date</strong>: the online publication or issue date for journal papers, the conference date for proceedings, and the first arXiv version for preprints.',
    'about.fields.p2': '<strong>Heterogeneous CSI</strong>: whether the model accepts CSI inputs with different antenna counts, bandwidths or subcarrier counts.',
    'about.fields.p3': '<strong>Parameter count</strong>: given in <strong>M (million)</strong> throughout; entries reported in B are converted at 1 B = 1000 M (e.g. 2.4 B → 2400). The unit appears only in the column header, so cells carry bare numbers; for adapted models the base, total and trainable sizes are separated by slashes.',
    'about.data.h': 'Data and reproduction',
    'about.data.p': 'The site is static: the data source is <code>data/models.json</code>, the rendering logic lives in <code>assets/app.js</code>, and the Chinese–English field tables are in <code>data/i18n/</code>. The original Excel workbook is an internal document of the working group and is not distributed with this repository; what is published is the normalised structured data.',
    'about.data.li1': '<code>python tools/build_data.py source.xlsx</code>: Excel → <code>data/models.json</code> (source workbook required)',
    'about.data.li2': '<code>python tools/build_site.py</code>: JSON → <code>assets/data.js</code> + <code>README.md</code> + <code>README.en.md</code>',
    'about.data.repo': 'Repository: <a href="https://github.com/SJTU-WirelessAI-Lab/Communication-Foundation-Models" target="_blank" rel="noopener">SJTU-WirelessAI-Lab/Communication-Foundation-Models</a>',
    'about.data.maint': 'Maintainer: <a href="https://mojianhua01.github.io/zh/" target="_blank" rel="noopener">Jianhua Mo</a>, School of Integrated Circuits, Shanghai Jiao Tong University',
    'about.cite.h': 'Citation and acknowledgements',
    'about.cite.p1': 'Entry details are taken from the papers themselves and from publisher records; publication date, first-author organization and venue can all be traced back to the paper page. The normalised data is released as <code>data/models.json</code>.',
    'about.cite.p2': 'Corrections and additions are welcome through an Issue or Pull Request.',
    'about.cite.p3': 'Data and documentation are licensed under <a href="LICENSE" target="_blank" rel="noopener">CC BY 4.0</a> and may be freely copied, adapted and redistributed with attribution and an indication of changes; the site code is under <a href="LICENSE-CODE" target="_blank" rel="noopener">MIT</a>.',
    'about.cite.p4': '<a href="https://github.com/SJTU-WirelessAI-Lab/Communication-Foundation-Models/issues" target="_blank" rel="noopener">Open an issue &#8599;</a>',

    'about.rel.h': 'Related surveys and benchmarks (not in the main table)',
    'about.rel.p': 'The following works are closely related to the scope of this index but are surveys or benchmarks rather than new models, so they are listed here only and are not counted among the 208 indexed models or in the numbering and statistics.',
    'about.rel.p1': 'Survey: organises how foundation models are reshaping physical-layer processing and radio resource management along three progressive paradigms — adapting off-the-shelf pre-trained models, wireless-native foundation models, and agentic foundation models — and discusses 6G frontiers including ISAC, new MIMO architectures and semantic communications (23 pages).',
    'about.rel.p2': 'Benchmark: a unified multi-domain, multi-task benchmark for channel foundation models (CFMs) with 157,900 official single-frame examples from six domains and six task groups (CSI feedback, frequency/time channel extrapolation, propagation-state classification, current/future beam prediction, single-frame and temporal localization), isolating complete trajectories to prevent spatio-temporal leakage.',
    'about.rel.t3': 'Wireless Physical-Layer Multi-Task Foundation Models Toward 6G Embodied Intelligence: Advances, Opportunities, and Challenges',
    'about.rel.m3': 'Yunxiao Tian, Qingyu Shi, Li Qiao, et al. (Beijing Institute of Technology) · Journal of Electronics & Information Technology · doi:10.11999/JEIT260754',
    'about.rel.p3': 'Survey (in Chinese): starts from the wireless requirements of embodied intelligence — channel update, beam management, localization and coordinated transmission — and distinguishes two technical paths by the source of pre-trained weights: wireless-native models pre-trained on wireless data and methods transferring pre-trained LLM weights, comparing input representations, pre-training objectives, adaptation mechanisms and public simulation / measurement datasets.',

    'legend.native': 'Native wireless foundation models',
    'legend.adapted': 'Adapted pre-trained large models',

    'footer.copy': 'Wireless Foundation Models Index · maintained by SJTU-WirelessAI-Lab · Maintainer: Jianhua Mo (School of Integrated Circuits, Shanghai Jiao Tong University)',
    'footer.data': 'Data (JSON)',
    'footer.license': 'License (CC BY 4.0)'
  };


  // ---------------------------------------------------------------- 工具
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function dash(s) {
    var v = (s == null ? '' : String(s)).trim();
    return v === '' ? '—' : v;
  }
  function $(id) { return document.getElementById(id); }

  var TB = { yes: '✓', no: '×', na: '—' };
  var CELL = { yes: 'cell-y', no: 'cell-n', na: 'cell-n' };
  var MARK = { yes: 'y', no: 'n', na: 'n' };

  function mark(flag, title) {
    return '<span class="mark ' + MARK[flag] + '" title="' + esc(title || '') + '">' + TB[flag] + '</span>';
  }

  function inputBar(tags) {
    var t = (tags || []).join(',');
    if (t.indexOf('CSI') >= 0) return 'csi-full';
    if (t.indexOf('IQ') >= 0) return 'csi-rf';
    if (t.indexOf('CIR') >= 0) return 'csi-part';
    return 'csi-none';
  }

  function count(n) {
    return n + ' ' + U('mx.count');
  }

  // ---------------------------------------------------------------- hero 统计
  function renderStats() {
    var host = $('stats-hero');
    if (!host) return;
    var items = [
      { num: META.total, lbl: U('stat.total') },
      { num: META.native, lbl: U('stat.native') },
      { num: META.adapted, lbl: U('stat.adapted') },
      { num: META.org_count, lbl: U('stat.org') },
      { num: (META.first_month || '').slice(0, 4) + '–' + (META.last_month || '').slice(0, 4), lbl: U('stat.span') }
    ];
    host.innerHTML = items.map(function (it) {
      return '<div class="stat"><div class="num' + (it.long ? ' long' : '') + '">' +
        esc(it.num) + '</div><div class="lbl">' + esc(it.lbl) + '</div></div>';
    }).join('');
  }

  // ---------------------------------------------------------------- 筛选
  /** 搜索用文本：中英文取值都拼进去，便于双语检索；按条目缓存 */
  function haystack(m) {
    if (hayCache[m.code]) return hayCache[m.code];
    var extra = LANG === 'en' ? [
      tr('org', m.org), tr('input', m.input), tr('tasks', m.tasks), tr('dataset', m.dataset),
      tr('category', m.category), tr('backbone', m.backbone), tr('base_family', m.base_family),
      tr('country_label', m.country_label),
      (m.input_tags || []).map(function (t) { return tr('tags', t); }).join(' ')
    ] : [];
    hayCache[m.code] = [
      tr('name', m.name), m.name, m.code, m.orig_code, m.org, m.affiliation, m.first_author,
      m.authors, m.input, m.attn, m.attn_family, m.pe, m.dataset, m.data_size, m.params_raw,
      m.params_M_text, m.tasks, m.backbone, m.category, m.base_family, m.title, m.venue,
      m.country_label, m.date, m.month, (m.input_tags || []).join(' ')
    ].concat(extra).join(' ').toLowerCase();
    return hayCache[m.code];
  }

  /**
   * 条目是否命中当前条件。
   * except 用于分维度统计：统计某一维度的候选数时，忽略该维度自身的选择。
   */
  function matches(m, except) {
    if (state.q) {
      var hay = haystack(m);
      var toks = state.q.toLowerCase().split(/[\s\u3000]+/);
      for (var i = 0; i < toks.length; i++) {
        if (toks[i] && hay.indexOf(toks[i]) < 0) return false;
      }
    }
    for (var j = 0; j < FACETS.length; j++) {
      var f = FACETS[j];
      if (except && f.key === except) continue;
      var sel = state.f[f.key];
      if (!sel || !sel.length) continue;
      if (f.scope && m.kind !== f.scope) return false;
      var vals = f.get(m), hit = false;
      for (var k = 0; k < sel.length; k++) {
        if (vals.indexOf(sel[k]) >= 0) { hit = true; break; }
      }
      if (!hit) return false;
    }
    return true;
  }

  function codeNum(code) {
    var n = parseInt(String(code || '').replace(/\D/g, ''), 10);
    return isNaN(n) ? 0 : n;
  }

  function sortModels(list) {
    var by = state.sort;
    return list.slice().sort(function (a, b) {
      if (by === 'name') return a.name.localeCompare(b.name, 'en');
      if (by === 'param-desc' || by === 'param-asc') {
        var pa = a.params_M, pb = b.params_M;
        if (pa == null && pb == null) return a.date < b.date ? 1 : -1;
        if (pa == null) return 1;
        if (pb == null) return -1;
        return by === 'param-desc' ? pb - pa : pa - pb;
      }
      var cmp = a.date < b.date ? -1 : (a.date > b.date ? 1 : 0);
      if (cmp === 0) cmp = codeNum(a.code) - codeNum(b.code);
      return by === 'date-asc' ? cmp : -cmp;
    });
  }

  // ---------------------------------------------------------------- 卡片
  function kv(k, v, mono) {
    if (!v || v === '—') return '';
    return '<div class="kv-row"><span class="kv-k">' + esc(k) + '</span>' +
      '<span class="kv-v' + (mono ? ' mono' : '') + '">' + esc(v) + '</span></div>';
  }

  function card(m) {
    var isN = m.kind === 'native';
    var title = '<h3>' + (m.url
      ? '<a href="' + esc(m.url) + '" target="_blank" rel="noopener">' + esc(tr('name', m.name)) + '</a>'
      : esc(tr('name', m.name))) + '</h3>';

    var rows = [];
    if (isN) {
      rows.push(kv(U('kv.input'), tr('input', m.input)));
      rows.push(kv(U('kv.attn'), tr('attn', m.attn)));
      rows.push(kv(U('kv.pe'), tr('pe', m.pe)));
      rows.push(kv(U('kv.params'), tr('params_M_text', m.params_M_text), true));
      rows.push(kv(U('kv.tasks'), tr('tasks', m.tasks)));
    } else {
      rows.push(kv(U('kv.category'), tr('category', m.category)));
      rows.push(kv(U('kv.backbone'), tr('backbone', m.backbone)));
      rows.push(kv(U('kv.params'), tr('params_M_text', m.params_M_text), true));
      rows.push(kv(U('kv.tasks'), tr('tasks', m.tasks)));
    }

    var mods = [];
    if (isN) {
      mods.push('<span class="mod ' + (m.hetero === 'yes' ? 'full' : 'none') + '">' + esc(U('mod.hetero')) + ' ' +
        (m.hetero === 'yes' ? '✓' : (m.hetero === 'no' ? '×' : '—')) + '</span>');
    } else {
      mods.push('<span class="mod full">' + esc(dash(tr('category', m.category))) + '</span>');
      if (m.base_family) mods.push('<span class="mod part">' + esc(tr('base_family', m.base_family)) + '</span>');
    }

    var more = [];
    if (m.dataset) more.push('<p><span class="lbl">' + esc(U('more.dataset')) + '</span>' + esc(tr('dataset', m.dataset)) + '</p>');
    if (m.data_size) more.push('<p><span class="lbl">' + esc(U('more.size')) + '</span>' + esc(tr('data_size', m.data_size)) + '</p>');
    if (m.params_note) more.push('<p><span class="lbl">' + esc(U('more.params')) + '</span>' + esc(tr('params_note', m.params_note)) + '</p>');
    if (m.title) more.push('<p><span class="lbl">' + esc(U('more.title')) + '</span>' + esc(m.title) + '</p>');
    if (m.authors) more.push('<p><span class="lbl">' + esc(U('more.authors')) + '</span>' + esc(m.authors) + '</p>');
    if (m.venue) more.push('<p><span class="lbl">' + esc(U('more.venue')) + '</span>' + esc(m.venue) + '</p>');
    if (m.affiliation) more.push('<p><span class="lbl">' + esc(U('more.affil')) + '</span>' + esc(m.affiliation) + '</p>');

    var links = m.url
      ? '<a class="link-btn primary" href="' + esc(m.url) + '" target="_blank" rel="noopener">' + esc(U('link.paper')) + '</a>'
      : '<span class="link-btn is-muted">' + esc(U('link.none')) + '</span>';

    var country = m.country_label && m.country_label !== '未标注'
      ? ' · ' + esc(tr('country_label', m.country_label)) : '';

    // 要点：随语言取对应字段（英文缺失时回落到中文），没有则不渲染
    var kpv = LANG === 'en' ? (m.keypoint_en || m.keypoint_zh) : (m.keypoint_zh || m.keypoint_en);
    var kp = kpv
      ? '<div class="card-kp"><span class="kp-tag">' + esc(U('kp.label')) + '</span>' +
        '<span class="kp-text">' + esc(kpv) + '</span></div>'
      : '';

    return '<article class="card kind-' + (isN ? 'native' : 'adapted') + '">' +
      '<div class="card-top">' +
        '<div class="card-title">' + title +
          '<div class="org">' + esc(dash(tr('org', m.org))) + country + '</div>' +
        '</div>' +
        '<div class="badges">' +
          '<span class="badge-year">' + esc(String(m.month || m.date || '').slice(0, 7)) + '</span>' +
          '<span class="badge-code">' + esc(m.code) + '</span>' +
        '</div>' +
      '</div>' +
      '<div class="kv">' + rows.join('') + '</div>' +
      kp +
      '<div class="mods">' + mods.join('') + '</div>' +
      (more.length ? '<details class="more"><summary>' + esc(U('more.summary')) + '</summary><div class="more-body">' + more.join('') + '</div></details>' : '') +
      '<div class="card-links">' + links + '</div>' +
    '</article>';
  }

  function renderGrid() {
    var host = $('grid-host');
    // 原生与适配模型混合为一张列表，统一按当前排序（默认发表时间新→旧）排列，不再分组
    var hit = sortModels(MODELS.filter(matches));

    var line = LANG === 'en'
      ? '<b>' + hit.length + '</b> entries'
      : '共 <b>' + hit.length + '</b> 条';
    $('result-line').innerHTML = line;

    if (!hit.length) {
      host.innerHTML = '<div class="empty">' + esc(U('res.empty')) + '</div>';
      return;
    }

    host.innerHTML = '<div class="grid">' + hit.map(card).join('') + '</div>';
  }

  // ---------------------------------------------------------------- 矩阵
  function renderMatrixNative() {
    var t = $('matrix-native');
    var rows = sortModels(MODELS.filter(function (m) { return m.kind === 'native'; }));
    $('mx-native-count').textContent = count(rows.length);

    var head = '<thead><tr>' +
      '<th class="name l">' + esc(U('mx.model')) + '</th><th class="wrap l">' + esc(U('mx.input')) + '</th>' +
      '<th class="wrap l">' + esc(U('mx.attn')) + '</th>' +
      '<th>' + esc(U('mx.hetero')) + '</th><th>' + esc(U('mx.params')) + '</th></tr></thead>';

    var body = rows.map(function (m) {
      return '<tr>' +
        '<td class="name csi-bar ' + inputBar(m.input_tags) + '">' +
          '<span class="code">' + esc(m.code) + '</span>' +
          '<a href="' + esc(m.url) + '" target="_blank" rel="noopener">' + esc(tr('name', m.name)) + '</a>' +
          '<span class="yr">' + esc(m.month) + '</span>' +
          '</td>' +
        '<td class="l wrap">' + esc(dash(tr('input', m.input))) + '</td>' +
        '<td class="l wrap">' + esc(dash(tr('attn_family', m.attn_family))) + '<span class="sub">' + esc(dash(tr('attn', m.attn))) + '</span></td>' +
        '<td class="' + CELL[m.hetero] + '">' + mark(m.hetero, m.hetero_raw) + '</td>' +
        '<td class="p">' + esc(dash(tr('params_M_text', m.params_M_text))) + '</td>' +
      '</tr>';
    }).join('');

    t.innerHTML = head + '<tbody>' + body + '</tbody>';
  }

  function renderMatrixAdapted() {
    var t = $('matrix-adapted');
    var rows = sortModels(MODELS.filter(function (m) { return m.kind === 'adapted'; }));
    $('mx-adapted-count').textContent = count(rows.length);

    var head = '<thead><tr>' +
      '<th class="name l">' + esc(U('mx.model')) + '</th><th class="l">' + esc(U('mx.category')) + '</th>' +
      '<th class="l">' + esc(U('mx.baseFamily')) + '</th><th class="wrap l">' + esc(U('mx.backbone')) + '</th>' +
      '<th>' + esc(U('mx.params')) + '</th><th class="wrap l">' + esc(U('mx.tasks')) + '</th></tr></thead>';

    var body = rows.map(function (m) {
      return '<tr>' +
        '<td class="name">' +
          '<span class="code">' + esc(m.code) + '</span>' +
          '<a href="' + esc(m.url) + '" target="_blank" rel="noopener">' + esc(tr('name', m.name)) + '</a>' +
          '<span class="yr">' + esc(m.month) + '</span>' +
          '</td>' +
        '<td class="l">' + esc(dash(tr('category', m.category))) + '</td>' +
        '<td class="l">' + esc(dash(tr('base_family', m.base_family))) + '</td>' +
        '<td class="l wrap">' + esc(dash(tr('backbone', m.backbone))) + '</td>' +
        '<td class="p">' + esc(dash(tr('params_M_text', m.params_M_text))) + '</td>' +
        '<td class="l wrap">' + esc(dash(tr('tasks', m.tasks))) + '</td>' +
      '</tr>';
    }).join('');

    t.innerHTML = head + '<tbody>' + body + '</tbody>';
  }

  // ---------------------------------------------------------------- 缩写
  function paintAbbr() {
    var list = D.abbreviations || [];
    var host = $('abbr-table');
    var q = abbrQ;
    var hit = list.filter(function (a) {
      if (!q) return true;
      return (a.abbr + ' ' + a.desc + ' ' + (I18N.abbr[a.abbr] || '')).toLowerCase().indexOf(q) >= 0;
    });
    host.innerHTML = '<thead><tr><th>' + esc(U('abbr.abbr')) + '</th><th>' + esc(U('abbr.desc')) + '</th></tr></thead><tbody>' +
      (hit.length
        ? hit.map(function (a) {
          var k = LANG === 'en' ? String(a.abbr).replace(/／/g, ' / ') : a.abbr;
          var v = LANG === 'en' ? (I18N.abbr[a.abbr] || a.desc) : a.desc;
          return '<tr><td>' + esc(k) + '</td><td>' + esc(v) + '</td></tr>';
        }).join('')
        : '<tr><td colspan="2" style="color:var(--text-3)">' + esc(U('abbr.none')) + '</td></tr>') +
      '</tbody>';
    $('abbr-count').textContent = LANG === 'en'
      ? hit.length + ' of ' + list.length
      : '共 ' + hit.length + ' / ' + list.length + ' 条';
  }

  // ---------------------------------------------------------------- 维度标签
  /** 固定各维度取值顺序，避免筛选时标签位置跳动 */
  function buildFacetOrder() {
    FACETS.forEach(function (f) {
      if (f.order) { FACET_ORDER[f.key] = f.order.slice(); return; }
      var c = {};
      MODELS.forEach(function (m) {
        f.get(m).forEach(function (v) { if (v) c[v] = (c[v] || 0) + 1; });
      });
      FACET_TOTAL[f.key] = c;
      FACET_ORDER[f.key] = Object.keys(c).sort(function (a, b) {
        return (c[b] - c[a]) || String(a).localeCompare(String(b), 'zh');
      });
    });
  }

  var FACET_MAX = 9;   // 单行最多显示数量，超出折叠

  function renderFacets() {
    var host = $('facets');
    if (!host) return;

    host.innerHTML = FACETS.map(function (f) {
      var sel = state.f[f.key] || [];
      var pool = MODELS.filter(function (m) { return matches(m, f.key); });
      var counts = {};
      pool.forEach(function (m) {
        if (f.scope && m.kind !== f.scope) return;
        f.get(m).forEach(function (v) { if (v) counts[v] = (counts[v] || 0) + 1; });
      });

      // 候选值：优先给定顺序，其次全量计数顺序；已选但当前 0 条的也保留，便于取消。
      // minTotal 按全量计数过滤（如作者只列发表 ≥2 篇的），不受当前筛选池影响，避免标签跳动。
      var totals = FACET_TOTAL[f.key] || {};
      var vals = (FACET_ORDER[f.key] || []).filter(function (v) {
        if (counts[v] <= 0) return false;
        return !f.minTotal || (totals[v] || 0) >= f.minTotal;
      });
      sel.forEach(function (v) { if (vals.indexOf(v) < 0) vals.push(v); });

      var shown = vals, folded = vals.length > FACET_MAX && !EXPAND[f.key];
      if (folded) {
        shown = vals.slice(0, FACET_MAX);
        sel.forEach(function (v) { if (shown.indexOf(v) < 0) shown.push(v); });
      }

      var off = f.scope ? !pool.some(function (m) { return m.kind === f.scope; }) : false;
      var scopeTag = f.scope && !f.noScope
        ? '<em class="scope">' + esc(f.scope === 'native' ? U('facet.scopeNative') : U('facet.scopeAdapted')) + '</em>'
        : '';

      var pills = (off || !vals.length)
        ? '<span class="facet-off">' + esc(U(off ? 'facet.off' : 'facet.empty')) + '</span>'
        : shown.map(function (v) {
          var on = sel.indexOf(v) >= 0;
          var n = counts[v] || 0;
          var dis = !on && n === 0;   // 已选中的即使当前 0 条也保留可点，便于取消
          return '<button type="button" class="chip' + (on ? ' on' : '') + (dis ? ' zero' : '') +
            '" data-f="' + esc(f.key) + '" data-v="' + esc(v) + '"' + (dis ? ' disabled' : '') + '>' +
            esc(f.tag(v)) + '<i class="n">' + n + '</i></button>';
        }).join('');

      if (!off && vals.length > FACET_MAX) {
        pills += '<button type="button" class="chip chip-more" data-more="' + esc(f.key) + '">' +
          esc(EXPAND[f.key] ? U('facet.less') : U('facet.more') + ' +' + (vals.length - FACET_MAX)) + '</button>';
      }

      return '<div class="facet-row' + (off ? ' is-off' : '') + '">' +
        '<span class="facet-label">' + esc(U(f.label)) + scopeTag + '</span>' +
        '<div class="chips">' + pills + '</div>' +
        '</div>';
    }).join('');
  }

  /** 底部「已选 N 项 / 清除筛选」 */
  function renderFoot() {
    var n = 0;
    FACETS.forEach(function (f) { n += (state.f[f.key] || []).length; });
    var cnt = $('active-count'), clr = $('clear-facets');
    if (cnt) {
      cnt.innerHTML = n
        ? (LANG === 'en' ? '<b>' + n + '</b> selected' : '已选 <b>' + n + '</b> 项')
        : '';
    }
    if (clr) clr.hidden = !n;
  }

  /** 页脚累计访问量：每次页面加载统计一次页面浏览量；未配置统计接口时不显示 */
  function renderVisitCount() {
    var el = $('visit-count');
    if (!el) return;
    var st = window.CFM_STATS;
    var n = st && typeof st.total === 'number' && isFinite(st.total) ? st.total : null;
    if (n === null) {
      el.hidden = true;
      el.textContent = '';
      return;
    }
    el.hidden = false;
    var num = Math.max(0, Math.round(n)).toLocaleString(LANG === 'en' ? 'en-US' : 'zh-CN');
    el.innerHTML = LANG === 'en'
      ? ' · <b>' + num + '</b> visits'
      : ' · 累计访问 <b>' + num + '</b> 次';
  }

  // ---------------------------------------------------------------- 语言
  function collectStatic() {
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      ZH_NODES.push({ el: el, key: el.getAttribute('data-i18n'), zh: el.innerHTML });
    });
    document.querySelectorAll('[data-i18n-ph]').forEach(function (el) {
      PH_NODES.push({ el: el, key: el.getAttribute('data-i18n-ph'), zh: el.getAttribute('placeholder') || '' });
    });
    document.querySelectorAll('[data-i18n-alt]').forEach(function (el) {
      ALT_NODES.push({ el: el, key: el.getAttribute('data-i18n-alt'), zh: el.getAttribute('alt') || '' });
    });
    document.querySelectorAll('[data-src-en]').forEach(function (el) {
      IMG_NODES.push({ el: el, zh: el.getAttribute('src'), en: el.getAttribute('data-src-en') });
    });
    var md = document.querySelector('meta[name="description"]');
    ZH_DESC = md ? md.getAttribute('content') : '';
  }

  function applyStatic() {
    ZH_NODES.forEach(function (n) {
      n.el.innerHTML = LANG === 'en' && EN[n.key] != null ? EN[n.key] : n.zh;
    });
    PH_NODES.forEach(function (n) {
      n.el.setAttribute('placeholder', LANG === 'en' && EN[n.key] != null ? EN[n.key] : n.zh);
    });
    ALT_NODES.forEach(function (n) {
      n.el.setAttribute('alt', LANG === 'en' && EN[n.key] != null ? EN[n.key] : n.zh);
    });
    IMG_NODES.forEach(function (n) {
      var want = LANG === 'en' ? n.en : n.zh;
      if (n.el.getAttribute('src') !== want) n.el.setAttribute('src', want);
    });

    document.documentElement.setAttribute('lang', LANG === 'en' ? 'en' : 'zh-CN');
    document.title = LANG === 'en' && EN['meta.title'] ? EN['meta.title'] : ZH_TITLE;
    var md = document.querySelector('meta[name="description"]');
    if (md) md.setAttribute('content', LANG === 'en' && EN['meta.desc'] ? EN['meta.desc'] : ZH_DESC);

    var btn = $('lang-btn');
    if (btn) {
      btn.querySelectorAll('.lang-opt').forEach(function (o) {
        o.classList.toggle('on', o.getAttribute('data-lang') === LANG);
      });
      btn.setAttribute('aria-label', LANG === 'en' ? 'Switch to Chinese' : '切换到英文');
    }
  }

  function renderAll() {
    renderStats();
    renderFacets();
    renderFoot();
    renderGrid();
    renderMatrixNative();
    renderMatrixAdapted();
    paintAbbr();
    renderVisitCount();
  }

  function setLang(lang, remember) {
    LANG = lang === 'en' ? 'en' : 'zh';
    hayCache = {};
    applyStatic();
    renderAll();
    if (remember) {
      try { localStorage.setItem('cfm-lang', LANG); } catch (e) { /* 隐私模式下忽略 */ }
      var u = new URL(window.location.href);
      if (LANG === 'en') u.searchParams.set('lang', 'en'); else u.searchParams.delete('lang');
      try { history.replaceState(null, '', u.toString()); } catch (e) { /* file:// 下忽略 */ }
    }
  }

  function initialLang() {
    var q = new URLSearchParams(window.location.search).get('lang');
    if (q === 'en') return 'en';
    if (q === 'zh') return 'zh';
    try {
      var s = localStorage.getItem('cfm-lang');
      if (s === 'en') return 'en';
    } catch (e) { /* ignore */ }
    return 'zh';
  }

  // ---------------------------------------------------------------- 交互
  function clearFacets() {
    state.f = blankFacets();
    EXPAND = {};
    renderFacets();
    renderFoot();
    renderGrid();
  }

  /** 选中某一类后，清掉另一类专属维度的选择，避免出现空集 */
  function pruneFacets(key, sel) {
    if (key !== 'kind' || sel.length !== 1) return;
    FACETS.forEach(function (f) {
      if (f.scope && f.scope !== sel[0]) state.f[f.key] = [];
    });
  }

  function bind() {
    window.addEventListener('cfm:visits', renderVisitCount);

    $('search').addEventListener('input', function () {
      state.q = this.value.trim();
      renderFacets();
      renderFoot();
      renderGrid();
    });
    $('sort').addEventListener('change', function () { state.sort = this.value; renderGrid(); });

    $('facets').addEventListener('click', function (e) {
      var b = e.target.closest ? e.target.closest('.chip') : null;
      if (!b) return;

      var more = b.getAttribute('data-more');
      if (more) { EXPAND[more] = !EXPAND[more]; renderFacets(); return; }

      var key = b.getAttribute('data-f'), v = b.getAttribute('data-v');
      if (!key) return;
      var arr = state.f[key];
      var i = arr.indexOf(v);
      if (i >= 0) arr.splice(i, 1); else arr.push(v);
      pruneFacets(key, arr);
      renderFacets();
      renderFoot();
      renderGrid();
    });

    $('clear-facets').addEventListener('click', clearFacets);

    $('reset').addEventListener('click', function () {
      state = { q: '', sort: 'date-desc', f: blankFacets() };
      EXPAND = {};
      $('search').value = '';
      $('sort').value = 'date-desc';
      renderFacets();
      renderFoot();
      renderGrid();
    });

    $('abbr-search').addEventListener('input', function () { abbrQ = this.value.trim().toLowerCase(); paintAbbr(); });

    var btn = $('lang-btn');
    if (btn) {
      btn.addEventListener('click', function () { setLang(LANG === 'en' ? 'zh' : 'en', true); });
    }

    document.addEventListener('keydown', function (e) {
      if (e.key === '/' && document.activeElement.tagName !== 'INPUT') {
        e.preventDefault();
        $('search').focus();
      }
    });

    var y = $('year-now');
    if (y) y.textContent = new Date().getFullYear();
  }

  // ---------------------------------------------------------------- 启动
  function boot() {
    collectStatic();
    buildFacetOrder();
    bind();
    setLang(initialLang(), false);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
