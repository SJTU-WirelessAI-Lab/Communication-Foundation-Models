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

  var state = {
    q: '',
    kind: '',
    sort: 'date-desc',
    tags: [],
    hetOnly: false
  };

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
    'res.tagWarn': ['输入表征筛选仅作用于原生无线大模型',
      'Input-representation filters apply to native models only'],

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
    'meta.desc': 'An index of wireless foundation models for radio access networks: 190 papers from 2024 to 2026 covering native wireless foundation models and adapted pre-trained large models, tabulating input representation, attention architecture, positional encoding, training data, parameter count and downstream tasks.',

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
    'sec.models.p': 'Click a card title to open the paper (DOI); “Training data &amp; source” reveals the full affiliation, data volume and publication details. Search covers model names, IDs, organizations, inputs, tasks and datasets.',
    'ph.models': 'Search models, IDs (e.g. N001 / P087), organizations, keywords…',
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
    'tool.input': 'Input',
    'tool.chipsHint': '(native models only)',
    'tool.het': 'Only native models supporting heterogeneous CSI',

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
    'sec.stats.p': 'Based on publicly verifiable parameter counts (73 native, 38 adapted) and publication months; every entry is counted at the parameter count disclosed in its paper, consistent with the README.',
    'f1.h': 'CSI still dominates the input representation',
    'f1.p': '65 native models take CSI as input (63%), 23 use vision / multimodal data and 13 use IQ / spectrum; CIR and time series remain marginal.',
    'f2.h': 'Heterogeneous CSI has become an expected capability',
    'f2.p': '39 native models declare that they handle inputs with different antenna counts, bandwidths or subcarrier counts (38%); 19 state that they do not, and 45 leave it unstated.',
    'f3.h': 'The two routes differ by a factor of 6.8 in scale',
    'f3.p': 'The median native model has 38.6 M parameters; the median adapted model has 264.6 M, inheriting 100 M to 1 B class language / vision backbones.',
    'fig1.alt': 'Cumulative distribution of parameter counts for native wireless foundation models and adapted pre-trained models',
    'fig1.cap': '<b>Figure 1　Parameter distribution.</b> Each model is counted at its largest publicly released size; B is converted at 1 B = 1000 M; records marked “—” or described only as proprietary / not applicable are excluded (73 native, 38 adapted).',
    'fig2.alt': 'Cumulative number of models of both routes by publication month',
    'fig2.cap': '<b>Figure 2　Cumulative number of models over time.</b> The vertical axis gives the cumulative count of models proposed up to that point (by publication year and month); several models from the same month accumulate at a single point. Within the scope of this index, the native cumulative count overtakes the adapted one in 2026-07.',

    'sec.abbr.h': 'Abbreviations',
    'sec.abbr.p': 'Abbreviations used in the text and tables, with their full names.',
    'ph.abbr': 'Filter abbreviations or definitions…',

    'sec.about.h': 'About this index',
    'sec.about.p': 'Scope, counting conventions and how the index is maintained.',
    'about.scope.h': 'Scope',
    'about.scope.p': 'Covers research on <strong>large AI models for wireless access networks (RAN)</strong>, spanning channel estimation / prediction / feedback, beam management and precoding, positioning and sensing, spectrum and interference recognition, resource allocation, receivers and decoding, and semantic or multimodal fusion.',
    'about.scope.li1': 'January 2024 – November 2026, 190 papers: 103 native wireless foundation models (N001–N103) and 87 adapted pre-trained models (P001–P087)',
    'about.scope.li2': '76 first-author organizations across 17 countries / regions',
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
    'about.cite.h': 'Citation and acknowledgements',
    'about.cite.p1': 'Entry details are taken from the papers themselves and from publisher records; publication date, first-author organization and venue can all be traced back to the paper page. The normalised data is released as <code>data/models.json</code>.',
    'about.cite.p2': 'Corrections and additions are welcome through an Issue or Pull Request.',
    'about.cite.p3': 'Data and documentation are licensed under <a href="LICENSE" target="_blank" rel="noopener">CC BY 4.0</a> and may be freely copied, adapted and redistributed with attribution and an indication of changes; the site code is under <a href="LICENSE-CODE" target="_blank" rel="noopener">MIT</a>.',
    'about.cite.p4': '<a href="https://github.com/SJTU-WirelessAI-Lab/Communication-Foundation-Models/issues" target="_blank" rel="noopener">Open an issue &#8599;</a>',

    'footer.copy': 'Wireless Foundation Models Index · maintained by SJTU-WirelessAI-Lab',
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
  function haystack(m) {
    var extra = LANG === 'en' ? [
      tr('org', m.org), tr('input', m.input), tr('tasks', m.tasks), tr('dataset', m.dataset),
      tr('category', m.category), tr('backbone', m.backbone), tr('base_family', m.base_family),
      (m.input_tags || []).map(function (t) { return tr('tags', t); }).join(' ')
    ] : [];
    return [
      tr('name', m.name), m.name, m.code, m.org, m.affiliation, m.input, m.attn, m.pe, m.dataset,
      m.data_size, m.params_raw, m.params_M_text, m.tasks, m.backbone, m.category, m.base_family,
      m.title, m.authors, m.venue, m.country_label, (m.input_tags || []).join(' ')
    ].concat(extra).join(' ').toLowerCase();
  }

  function matches(m) {
    if (state.kind && m.kind !== state.kind) return false;
    if (state.hetOnly && !(m.kind === 'native' && m.hetero === 'yes')) return false;
    if (state.tags.length) {
      if (m.kind !== 'native') return false;
      var tags = m.input_tags || [];
      var ok = state.tags.some(function (t) { return tags.indexOf(t) >= 0; });
      if (!ok) return false;
    }
    if (state.q) {
      var q = state.q.toLowerCase();
      if (haystack(m).indexOf(q) < 0) return false;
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

    return '<article class="card">' +
      '<div class="card-top">' +
        '<div class="card-title">' + title +
          '<div class="org">' + esc(dash(tr('org', m.org))) + country + '</div>' +
        '</div>' +
        '<div class="badges">' +
          '<span class="badge-year">' + esc(m.month || m.date) + '</span>' +
          '<span class="badge-code">' + esc(m.code) + '</span>' +
        '</div>' +
      '</div>' +
      '<div class="kv">' + rows.join('') + '</div>' +
      '<div class="mods">' + mods.join('') + '</div>' +
      (more.length ? '<details class="more"><summary>' + esc(U('more.summary')) + '</summary><div class="more-body">' + more.join('') + '</div></details>' : '') +
      '<div class="card-links">' + links + '</div>' +
    '</article>';
  }

  function gridHead(kind, n, desc) {
    return '<div class="grid-head' + (kind === 'adapted' ? ' gen' : '') + '">' +
      '<h3>' + esc(kind === 'native' ? U('grid.native') : U('grid.adapted')) + ' ' + n + '</h3>' +
      '<span>' + esc(desc) + '</span></div>';
  }

  function renderGrid() {
    var host = $('grid-host');
    var hit = sortModels(MODELS.filter(matches));
    var nat = hit.filter(function (m) { return m.kind === 'native'; });
    var adp = hit.filter(function (m) { return m.kind === 'adapted'; });

    var line = LANG === 'en'
      ? '<b>' + hit.length + '</b> entries · native <b>' + nat.length + '</b> · adapted <b>' + adp.length + '</b>'
      : '共 <b>' + hit.length + '</b> 条 · 原生 <b>' + nat.length + '</b> · 适配 <b>' + adp.length + '</b>';
    if (state.tags.length) line += '　<span style="color:var(--warn)">' + esc(U('res.tagWarn')) + '</span>';
    $('result-line').innerHTML = line;

    if (!hit.length) {
      host.innerHTML = '<div class="empty">' + esc(U('res.empty')) + '</div>';
      return;
    }

    var html = '';
    if (nat.length) {
      html += gridHead('native', nat.length, U('grid.nativeDesc'));
      html += '<div class="grid">' + nat.map(card).join('') + '</div>';
    }
    if (adp.length) {
      html += gridHead('adapted', adp.length, U('grid.adaptedDesc'));
      html += '<div class="grid">' + adp.map(card).join('') + '</div>';
    }
    host.innerHTML = html;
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

  // ---------------------------------------------------------------- chips
  function renderChips() {
    var counts = {};
    MODELS.forEach(function (m) {
      if (m.kind !== 'native') return;
      (m.input_tags || []).forEach(function (t) { counts[t] = (counts[t] || 0) + 1; });
    });
    var order = ['CSI', 'CIR', 'IQ/频谱', '视觉/多模态', '时序', '其他'];
    var host = $('chips');
    host.innerHTML = order.filter(function (k) { return counts[k]; }).map(function (k) {
      return '<button class="chip' + (state.tags.indexOf(k) >= 0 ? ' on' : '') + '" data-tag="' + esc(k) + '">' +
        esc(tr('tags', k)) + ' <small>' + counts[k] + '</small></button>';
    }).join('');

    host.querySelectorAll('.chip').forEach(function (b) {
      b.addEventListener('click', function () {
        var t = b.getAttribute('data-tag');
        var i = state.tags.indexOf(t);
        if (i >= 0) state.tags.splice(i, 1); else state.tags.push(t);
        b.classList.toggle('on');
        renderGrid();
      });
    });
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
    renderChips();
    renderGrid();
    renderMatrixNative();
    renderMatrixAdapted();
    paintAbbr();
  }

  function setLang(lang, remember) {
    LANG = lang === 'en' ? 'en' : 'zh';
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
  function bind() {
    $('search').addEventListener('input', function () { state.q = this.value.trim(); renderGrid(); });
    $('kind').addEventListener('change', function () {
      state.kind = this.value;
      $('chips-row').classList.toggle('is-off', state.kind === 'adapted');
      renderGrid();
    });
    $('sort').addEventListener('change', function () { state.sort = this.value; renderGrid(); });
    $('het-only').addEventListener('change', function () { state.hetOnly = this.checked; renderGrid(); });
    $('reset').addEventListener('click', function () {
      state = { q: '', kind: '', sort: 'date-desc', tags: [], hetOnly: false };
      $('search').value = '';
      $('kind').value = '';
      $('sort').value = 'date-desc';
      $('het-only').checked = false;
      $('chips-row').classList.remove('is-off');
      renderChips();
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
    bind();
    setLang(initialLang(), false);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
