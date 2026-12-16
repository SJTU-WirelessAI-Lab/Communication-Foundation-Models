const ALLOWED_ORIGINS = new Set([
  'https://sjtu-wirelessai-lab.github.io'
]);

function corsHeaders(origin) {
  const headers = { 'Vary': 'Origin' };
  if (origin && ALLOWED_ORIGINS.has(origin)) {
    headers['Access-Control-Allow-Origin'] = origin;
    headers['Access-Control-Allow-Methods'] = 'GET,POST,OPTIONS';
    headers['Access-Control-Allow-Headers'] = 'Content-Type,Authorization';
  }
  return headers;
}

function json(body, status, extra) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
      ...(extra || {})
    }
  });
}

function maskIp(ip) {
  if (!ip) return '';
  const v4 = ip.startsWith('::ffff:') ? ip.slice(7) : ip;
  if (v4.includes('.')) {
    const p = v4.split('.');
    return p.length === 4 ? p.slice(0, 3).join('.') + '.*' : ip;
  }
  if (ip.includes(':')) {
    const p = ip.split(':').filter(Boolean);
    return p.length >= 3 ? p.slice(0, 3).join(':') + ':*' : ip;
  }
  return ip;
}

async function sha256(s) {
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s));
  return [...new Uint8Array(buf)].map(x => x.toString(16).padStart(2, '0')).join('');
}

function countOf(row) {
  return row && typeof row.n === 'number' ? row.n : 0;
}

export default {
  async fetch(req, env) {
    const url = new URL(req.url);
    const origin = req.headers.get('Origin');
    const cors = corsHeaders(origin);

    if (req.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: cors });
    }

    try {
      if (url.pathname === '/api/visit' && req.method === 'POST') {
        if (!origin || !ALLOWED_ORIGINS.has(origin)) {
          return json({ error: 'forbidden' }, 403, cors);
        }

        const ip = req.headers.get('CF-Connecting-IP') || '';
        const country = req.headers.get('CF-IPCountry') || '';
        const city = (req.cf && req.cf.city) || '';
        const ua = (req.headers.get('User-Agent') || '').slice(0, 300);
        const ts = new Date().toISOString();

        let body = {};
        try { body = JSON.parse((await req.text()) || '{}'); } catch (e) { /* 非法上报按根路径记录 */ }
        const path = String(body.path || '/').slice(0, 300);
        const referer = String(body.ref || '').slice(0, 500);

        const masked = maskIp(ip);
        // 每日轮换哈希，用于按天统计独立访客；不存完整 IP
        const ipHash = await sha256([ip, env.IP_SALT || '', ts.slice(0, 10)].join('|'));

        await env.DB.prepare(
          `INSERT INTO visits (ts, path, ip, ip_hash, country, city, ua, referer)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?)`
        ).bind(ts, path, masked, ipHash, country, city, ua, referer).run();

        const total = await env.DB.prepare('SELECT COUNT(*) AS n FROM visits').first();
        return json({ ok: true, total: countOf(total) }, 200, cors);
      }

      if (url.pathname === '/api/public' && req.method === 'GET') {
        const row = await env.DB.prepare('SELECT COUNT(*) AS n FROM visits').first();
        return json({ total: countOf(row) }, 200, cors);
      }

      if (url.pathname === '/api/stats' && req.method === 'GET') {
        const token = env.STATS_TOKEN || '';
        const auth = req.headers.get('Authorization') || '';
        if (!token || auth !== `Bearer ${token}`) {
          return json({ error: 'unauthorized' }, 401, cors);
        }

        const total = await env.DB.prepare('SELECT COUNT(*) AS n FROM visits').first();
        const today = await env.DB.prepare(
          "SELECT COUNT(*) AS n FROM visits WHERE ts >= date('now')"
        ).first();
        const todayUnique = await env.DB.prepare(
          "SELECT COUNT(DISTINCT ip_hash) AS n FROM visits WHERE ts >= date('now')"
        ).first();
        const topPaths = await env.DB.prepare(
          'SELECT path, COUNT(*) AS views FROM visits GROUP BY path ORDER BY views DESC LIMIT 20'
        ).all();
        const recent = await env.DB.prepare(
          'SELECT ts, path, ip, country, city, referer FROM visits ORDER BY id DESC LIMIT 100'
        ).all();

        return json({
          total: countOf(total),
          today: countOf(today),
          today_unique: countOf(todayUnique),
          top_paths: topPaths.results || [],
          recent: recent.results || []
        }, 200, cors);
      }

      return json({ error: 'not found' }, 404, cors);
    } catch (e) {
      return json({ error: 'internal error' }, 500, cors);
    }
  }
};
