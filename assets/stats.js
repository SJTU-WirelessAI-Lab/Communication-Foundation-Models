/* 访问统计：每次页面加载上报一次页面浏览，并读取累计访问量。
   配置方式：在 index.html 中设置 window.CFM_STATS_ENDPOINT = 'https://<worker>.workers.dev'; */
(function () {
  'use strict';

  var STATS_HOSTS = { 'sjtu-wirelessai-lab.github.io': true };
  var endpoint = String(window.CFM_STATS_ENDPOINT || '').replace(/\/+$/, '');
  var state = window.CFM_STATS = window.CFM_STATS || {};
  state.endpoint = endpoint;
  if (typeof state.total !== 'number') state.total = null;
  if (!endpoint || !STATS_HOSTS[location.hostname]) return;

  var visitUrl = endpoint + '/api/visit';
  var payload = JSON.stringify({ path: location.pathname, ref: document.referrer });

  function showTotal(value) {
    var n = Number(value);
    if (typeof n !== 'number' || !isFinite(n)) return;
    state.total = Math.max(0, Math.round(n));
    try {
      window.dispatchEvent(new CustomEvent('cfm:visits', { detail: state }));
    } catch (e) { /* ignore */ }
  }

  // 兜底：读取公开的累计访问量（接口不返回 IP 明细）
  function loadTotal() {
    fetch(endpoint + '/api/public', { cache: 'no-store' })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (d) { if (d) showTotal(d.total); })
      .catch(function () {});
  }

  // 每次页面加载上报一次；POST 返回写入后的最新累计数，避免与查询产生竞态
  try {
    if (typeof fetch === 'function') {
      fetch(visitUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=UTF-8' },
        body: payload,
        keepalive: true
      })
        .then(function (r) { return r.ok ? r.json() : null; })
        .then(function (d) {
          if (d && typeof d.total === 'number') showTotal(d.total);
          else loadTotal();
        })
        .catch(loadTotal);
      return;
    }
    if (navigator.sendBeacon) navigator.sendBeacon(visitUrl, payload);
  } catch (e) { /* ignore */ }
  loadTotal();
})();
