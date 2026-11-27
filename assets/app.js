/* 通信基座模型索引 — 前端渲染
   数据由 assets/data.js 提供（window.CFM_DATA），本文件只负责渲染与交互。 */
(function () {
  'use strict';

  var D = window.CFM_DATA || { models: [], abbreviations: [], meta: {} };
  var MODELS = (D.models || []).slice();
  var META = D.meta || {};

  var state = {
    q: '',
    kind: '',
    sort: 'date-desc',
    tags: [],
    hetOnly: false,
    exclSup: false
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

  // ---------------------------------------------------------------- hero 统计
  function renderStats() {
    var host = $('stats-hero');
    if (!host) return;
    var items = [
      { num: META.total, lbl: '收录文献（篇）' },
      { num: META.native, lbl: '原生无线大模型' },
      { num: META.adapted, lbl: '预训练大模型适配' },
      { num: META.org_count, lbl: '第一作者单位（家）' },
      { num: (META.first_month || '').slice(0, 4) + '–' + (META.last_month || '').slice(0, 4), lbl: '时间跨度（年月）' }
    ];
    host.innerHTML = items.map(function (it) {
      return '<div class="stat"><div class="num' + (it.long ? ' long' : '') + '">' +
        esc(it.num) + '</div><div class="lbl">' + esc(it.lbl) + '</div></div>';
    }).join('');
  }

  // ---------------------------------------------------------------- 筛选
  function haystack(m) {
    return [
      m.name, m.code, m.org, m.affiliation, m.input, m.attn, m.pe, m.dataset,
      m.data_size, m.params_raw, m.params_M_text, m.tasks, m.backbone, m.category, m.base_family,
      m.title, m.authors, m.venue, m.country_label, (m.input_tags || []).join(' ')
    ].join(' ').toLowerCase();
  }

  function matches(m) {
    if (state.kind && m.kind !== state.kind) return false;
    if (state.exclSup && m.supplement) return false;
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
      ? '<a href="' + esc(m.url) + '" target="_blank" rel="noopener">' + esc(m.name) + '</a>'
      : esc(m.name)) + '</h3>';

    var rows = [];
    if (isN) {
      rows.push(kv('输入', m.input));
      rows.push(kv('注意力', m.attn));
      rows.push(kv('位置编码', m.pe));
      rows.push(kv('参数量(M)', m.params_M_text, true));
      rows.push(kv('任务', m.tasks));
    } else {
      rows.push(kv('类别', m.category));
      rows.push(kv('基座', m.backbone));
      rows.push(kv('参数量(M)', m.params_M_text, true));
      rows.push(kv('任务', m.tasks));
    }

    var mods = [];
    if (isN) {
      mods.push('<span class="mod ' + (m.hetero === 'yes' ? 'full' : 'none') + '">异构CSI ' +
        (m.hetero === 'yes' ? '✓' : (m.hetero === 'no' ? '×' : '—')) + '</span>');
    } else {
      mods.push('<span class="mod full">' + esc(dash(m.category)) + '</span>');
      if (m.base_family) mods.push('<span class="mod part">' + esc(m.base_family) + '</span>');
    }

    var more = [];
    if (m.dataset) more.push('<p><span class="lbl">训练数据：</span>' + esc(m.dataset) + '</p>');
    if (m.data_size) more.push('<p><span class="lbl">数据规模：</span>' + esc(m.data_size) + '</p>');
    if (m.params_note) more.push('<p><span class="lbl">参数构成：</span>' + esc(m.params_note) + '</p>');
    if (m.verified_note) more.push('<p><span class="lbl">核对依据：</span>' + esc(m.verified_note) + '</p>');
    if (m.title) more.push('<p><span class="lbl">论文：</span>' + esc(m.title) + '</p>');
    if (m.authors) more.push('<p><span class="lbl">作者：</span>' + esc(m.authors) + '</p>');
    if (m.venue) more.push('<p><span class="lbl">出处：</span>' + esc(m.venue) + '</p>');
    if (m.affiliation) more.push('<p><span class="lbl">第一作者单位：</span>' + esc(m.affiliation) + '</p>');

    var links = m.url
      ? '<a class="link-btn primary" href="' + esc(m.url) + '" target="_blank" rel="noopener">论文 / DOI</a>'
      : '<span class="link-btn is-muted">暂无公开链接</span>';

    return '<article class="card">' +
      '<div class="card-top">' +
        '<div class="card-title">' + title +
          '<div class="org">' + esc(dash(m.org)) + (m.country_label && m.country_label !== '未标注' ? ' · ' + esc(m.country_label) : '') + '</div>' +
        '</div>' +
        '<div class="badges">' +
          '<span class="badge-year">' + esc(m.month || m.date) + '</span>' +
          '<span class="badge-code">' + esc(m.code) + '</span>' +
          (m.supplement
            ? (m.verified ? '<span class="badge-sup ok">补录·已核</span>' : '<span class="badge-sup">补录·待核</span>')
            : '') +
        '</div>' +
      '</div>' +
      '<div class="kv">' + rows.join('') + '</div>' +
      '<div class="mods">' + mods.join('') + '</div>' +
      (more.length ? '<details class="more"><summary>训练数据与出处</summary><div class="more-body">' + more.join('') + '</div></details>' : '') +
      '<div class="card-links">' + links + '</div>' +
    '</article>';
  }

  function gridHead(kind, n, desc) {
    return '<div class="grid-head' + (kind === 'adapted' ? ' gen' : '') + '">' +
      '<h3>' + (kind === 'native' ? '原生无线大模型' : '预训练大模型适配') + ' ' + n + '</h3>' +
      '<span>' + desc + '</span></div>';
  }

  function renderGrid() {
    var host = $('grid-host');
    var hit = sortModels(MODELS.filter(matches));
    var nat = hit.filter(function (m) { return m.kind === 'native'; });
    var adp = hit.filter(function (m) { return m.kind === 'adapted'; });

    var line = '共 <b>' + hit.length + '</b> 条 · 原生 <b>' + nat.length + '</b> · 适配 <b>' + adp.length + '</b>';
    if (state.tags.length) line += '　<span style="color:var(--warn)">输入表征筛选仅作用于原生无线大模型</span>';
    $('result-line').innerHTML = line;

    if (!hit.length) {
      host.innerHTML = '<div class="empty">没有匹配的条目，试试放宽筛选条件或清空搜索词。</div>';
      return;
    }

    var html = '';
    if (nat.length) {
      html += gridHead('native', nat.length, '以无线数据为输入与训练语料、自行构建骨干的专用基座');
      html += '<div class="grid">' + nat.map(card).join('') + '</div>';
    }
    if (adp.length) {
      html += gridHead('adapted', adp.length, '复用语言 / 视觉 / 多模态基座，通过提示、微调或架构迁移适配无线任务');
      html += '<div class="grid">' + adp.map(card).join('') + '</div>';
    }
    host.innerHTML = html;
  }

  // ---------------------------------------------------------------- 矩阵
  function renderMatrixNative() {
    var t = $('matrix-native');
    var rows = sortModels(MODELS.filter(function (m) { return m.kind === 'native'; }));
    $('mx-native-count').textContent = rows.length + ' 条';

    var head = '<thead><tr>' +
      '<th class="name l">模型</th><th class="wrap l">输入表征</th>' +
      '<th class="wrap l">注意力骨架</th>' +
      '<th>异构 CSI</th><th>参数量 (M)</th></tr></thead>';

    var body = rows.map(function (m) {
      return '<tr>' +
        '<td class="name csi-bar ' + inputBar(m.input_tags) + '">' +
          '<span class="code">' + esc(m.code) + '</span>' +
          '<a href="' + esc(m.url) + '" target="_blank" rel="noopener">' + esc(m.name) + '</a>' +
          '<span class="yr">' + esc(m.month) + '</span>' +
          (m.supplement ? '<span class="sup-mark">补录</span>' : '') + '</td>' +
        '<td class="l wrap">' + esc(dash(m.input)) + '</td>' +
        '<td class="l wrap">' + esc(dash(m.attn_family)) + '<span class="sub">' + esc(dash(m.attn)) + '</span></td>' +
        '<td class="' + CELL[m.hetero] + '">' + mark(m.hetero, m.hetero_raw) + '</td>' +
        '<td class="p">' + esc(dash(m.params_M_text)) + '</td>' +
      '</tr>';
    }).join('');

    t.innerHTML = head + '<tbody>' + body + '</tbody>';
  }

  function renderMatrixAdapted() {
    var t = $('matrix-adapted');
    var rows = sortModels(MODELS.filter(function (m) { return m.kind === 'adapted'; }));
    $('mx-adapted-count').textContent = rows.length + ' 条';

    var head = '<thead><tr>' +
      '<th class="name l">模型</th><th class="l">类别</th>' +
      '<th class="l">基座系列</th><th class="wrap l">预训练基座</th>' +
      '<th>参数量 (M)</th><th class="wrap l">下游任务</th></tr></thead>';

    var body = rows.map(function (m) {
      return '<tr>' +
        '<td class="name">' +
          '<span class="code">' + esc(m.code) + '</span>' +
          '<a href="' + esc(m.url) + '" target="_blank" rel="noopener">' + esc(m.name) + '</a>' +
          '<span class="yr">' + esc(m.month) + '</span>' +
          (m.supplement ? '<span class="sup-mark">补录</span>' : '') + '</td>' +
        '<td class="l">' + esc(dash(m.category)) + '</td>' +
        '<td class="l">' + esc(dash(m.base_family)) + '</td>' +
        '<td class="l wrap">' + esc(dash(m.backbone)) + '</td>' +
        '<td class="p">' + esc(dash(m.params_M_text)) + '</td>' +
        '<td class="l wrap">' + esc(dash(m.tasks)) + '</td>' +
      '</tr>';
    }).join('');

    t.innerHTML = head + '<tbody>' + body + '</tbody>';
  }

  // ---------------------------------------------------------------- 缩写
  function renderAbbr() {
    var list = D.abbreviations || [];
    var host = $('abbr-table');
    var q = ($('abbr-search').value || '').trim().toLowerCase();

    function paint() {
      var hit = list.filter(function (a) {
        if (!q) return true;
        return (a.abbr + ' ' + a.desc).toLowerCase().indexOf(q) >= 0;
      });
      host.innerHTML = '<thead><tr><th>缩写</th><th>英文全称与中文释义</th></tr></thead><tbody>' +
        (hit.length
          ? hit.map(function (a) {
            return '<tr><td>' + esc(a.abbr) + '</td><td>' + esc(a.desc) + '</td></tr>';
          }).join('')
          : '<tr><td colspan="2" style="color:var(--text-3)">无匹配条目</td></tr>') +
        '</tbody>';
      $('abbr-count').textContent = '共 ' + hit.length + ' / ' + list.length + ' 条';
    }

    $('abbr-search').addEventListener('input', function () { q = this.value.trim().toLowerCase(); paint(); });
    paint();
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
        esc(k) + ' <small>' + counts[k] + '</small></button>';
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

  // ---------------------------------------------------------------- 交互
  function bind() {
    $('search').addEventListener('input', function () { state.q = this.value.trim(); renderGrid(); });
    $('kind').addEventListener('change', function () {
      state.kind = this.value;
      $('chips-row').classList.toggle('is-off', state.kind === 'adapted');
      renderGrid();
    });
    $('sort').addEventListener('change', function () { state.sort = this.value; renderGrid(); });
    $('excl-sup').addEventListener('change', function () { state.exclSup = this.checked; renderGrid(); });
    $('het-only').addEventListener('change', function () { state.hetOnly = this.checked; renderGrid(); });
    $('reset').addEventListener('click', function () {
      state = { q: '', kind: '', sort: 'date-desc', tags: [], hetOnly: false, exclSup: false };
      $('search').value = '';
      $('kind').value = '';
      $('sort').value = 'date-desc';
      $('excl-sup').checked = false;
      $('het-only').checked = false;
      $('chips-row').classList.remove('is-off');
      renderChips();
      renderGrid();
    });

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
    renderStats();
    renderChips();
    renderGrid();
    renderMatrixNative();
    renderMatrixAdapted();
    renderAbbr();
    bind();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
