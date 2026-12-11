async function handle(req) {
  try {
    const u = new URL(req.url);
    const path = u.searchParams.get('path') || '';
    u.searchParams.delete('path');
    const qs = u.searchParams.toString();
    const h = new Headers();
    for (const k of ['x-api-key', 'authorization', 'anthropic-version', 'anthropic-beta', 'content-type']) {
      const v = req.headers.get(k);
      if (v) h.set(k, v);
    }
    const body = ['GET', 'HEAD'].includes(req.method) ? undefined : await req.arrayBuffer();
    const r = await fetch('https://api.anthropic.com/' + path + (qs ? '?' + qs : ''), { method: req.method, headers: h, body });
    const buf = await r.arrayBuffer();
    return new Response(buf, { status: r.status, headers: { 'content-type': r.headers.get('content-type') || 'application/json' } });
  } catch (e) {
    return new Response(JSON.stringify({ relay_error: String(e && e.stack || e) }), { status: 502, headers: { 'content-type': 'application/json' } });
  }
}
export const GET = handle, POST = handle, PUT = handle, DELETE = handle, PATCH = handle, OPTIONS = handle;
