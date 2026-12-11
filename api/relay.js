async function handle(req) {
  const u = new URL(req.url);
  const path = u.searchParams.get('path') || '';
  u.searchParams.delete('path');
  const qs = u.searchParams.toString();
  const h = new Headers();
  const drop = ['host', 'x-forwarded-for', 'x-forwarded-proto', 'x-forwarded-host', 'x-real-ip', 'forwarded', 'via', 'true-client-ip', 'content-length'];
  for (const [k, v] of req.headers) {
    const l = k.toLowerCase();
    if (drop.includes(l) || l.startsWith('cf-') || l.startsWith('x-vercel')) continue;
    h.set(k, v);
  }
  const body = ['GET', 'HEAD'].includes(req.method) ? undefined : await req.arrayBuffer();
  const r = await fetch('https://api.anthropic.com/' + path + (qs ? '?' + qs : ''), { method: req.method, headers: h, body });
  const rh = new Headers(r.headers);
  rh.delete('content-encoding');
  rh.delete('content-length');
  return new Response(r.body, { status: r.status, headers: rh });
}
export const GET = handle, POST = handle, PUT = handle, DELETE = handle, PATCH = handle, OPTIONS = handle;
