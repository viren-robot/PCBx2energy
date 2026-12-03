// Minimal OAuth 2.1 authorization server for the MCP endpoint (what Claude's "custom connector" expects):
// discovery documents, dynamic client registration, authorization-code + PKCE (S256) with a consent page,
// and signed stateless access/refresh tokens. Nothing is stored. The MCP tools are public compute, so the
// consent page is the gate; set MCP_OAUTH_SECRET in the host's environment to make tokens unforgeable.
const enc = new TextEncoder();
const FALLBACK_SECRET = 'pcbx2energy-mcp-public-v1';

const b64u = (b: ArrayBuffer | Uint8Array | string): string => {
  const u = typeof b === 'string' ? enc.encode(b) : b instanceof Uint8Array ? b : new Uint8Array(b);
  let s = '';
  for (const c of u) s += String.fromCharCode(c);
  return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
};
const unb64u = (s: string): Uint8Array<ArrayBuffer> => {
  const p = s.replace(/-/g, '+').replace(/_/g, '/') + '==='.slice((s.length + 3) % 4);
  const bin = atob(p);
  return Uint8Array.from(bin, (c) => c.charCodeAt(0));
};
const secretKey = (secret: string) => crypto.subtle.importKey('raw', enc.encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign', 'verify']);

export async function sign(payload: Record<string, unknown>, secret = FALLBACK_SECRET): Promise<string> {
  const body = b64u(JSON.stringify(payload));
  const sig = await crypto.subtle.sign('HMAC', await secretKey(secret), enc.encode(body));
  return `${body}.${b64u(sig)}`;
}

/** Returns the payload if the signature is valid and not expired, else null. */
export async function verify<T = Record<string, unknown>>(token: string, secret = FALLBACK_SECRET): Promise<(T & { exp?: number }) | null> {
  const [body, sig] = String(token ?? '').split('.');
  if (!body || !sig) return null;
  try {
    const ok = await crypto.subtle.verify('HMAC', await secretKey(secret), unb64u(sig), enc.encode(body));
    if (!ok) return null;
    const p = JSON.parse(new TextDecoder().decode(unb64u(body))) as T & { exp?: number };
    if (typeof p.exp === 'number' && p.exp < Date.now() / 1000) return null;
    return p;
  } catch { return null; }
}

const now = () => Math.floor(Date.now() / 1000);
const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]!));

export const ACCESS_TTL = 3600;
export const REFRESH_TTL = 60 * 60 * 24 * 30;

const CORS: Record<string, string> = {
  'access-control-allow-origin': '*',
  'access-control-allow-methods': 'POST, GET, OPTIONS',
  'access-control-allow-headers': 'content-type, accept, authorization, mcp-protocol-version, mcp-session-id',
  'access-control-expose-headers': 'www-authenticate, mcp-session-id',
};
export const cors = CORS;

const jsonRes = (body: unknown, status = 200, extra: Record<string, string> = {}) =>
  new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json', 'cache-control': 'no-store', ...CORS, ...extra } });
const oauthError = (error: string, description: string, status = 400) => jsonRes({ error, error_description: description }, status);

export function originOf(req: Request): string {
  const host = req.headers.get('x-forwarded-host') ?? req.headers.get('host') ?? new URL(req.url).host;
  const proto = req.headers.get('x-forwarded-proto')?.split(',')[0] ?? (/^(localhost|127\.)/.test(host) ? 'http' : 'https');
  return `${proto}://${host.split(',')[0].trim()}`;
}

export function protectedResourceMetadata(origin: string) {
  return { resource: `${origin}/api/mcp`, authorization_servers: [origin], scopes_supported: ['mcp'], bearer_methods_supported: ['header'], resource_name: 'PCBx2energy PCB design tools' };
}

export function authServerMetadata(origin: string) {
  return {
    issuer: origin,
    authorization_endpoint: `${origin}/oauth/authorize`,
    token_endpoint: `${origin}/oauth/token`,
    registration_endpoint: `${origin}/oauth/register`,
    response_types_supported: ['code'],
    grant_types_supported: ['authorization_code', 'refresh_token'],
    code_challenge_methods_supported: ['S256'],
    token_endpoint_auth_methods_supported: ['none'],
    scopes_supported: ['mcp'],
  };
}

const redirectOk = (u: string) => { try { const x = new URL(u); return x.protocol === 'https:' || (x.protocol === 'http:' && /^(localhost|127\.0\.0\.1|\[::1\])$/.test(x.hostname)) || /^[a-z][a-z0-9+.-]*:$/.test(x.protocol) && !['javascript:', 'data:', 'file:', 'vbscript:'].includes(x.protocol); } catch { return false; } };

/** RFC 7591 dynamic client registration. The client id carries its redirect URIs, signed. */
export async function register(req: Request, secret?: string): Promise<Response> {
  let b: Record<string, unknown> = {};
  try { b = await req.json(); } catch { return oauthError('invalid_client_metadata', 'Body must be JSON.'); }
  const uris = Array.isArray(b.redirect_uris) ? b.redirect_uris.map(String).slice(0, 10) : [];
  if (!uris.length || !uris.every(redirectOk)) return oauthError('invalid_redirect_uri', 'redirect_uris must be https (or localhost) URLs.');
  const name = String(b.client_name ?? 'MCP client').slice(0, 80);
  const iat = now();
  const client_id = await sign({ t: 'client', uris, name, iat }, secret);
  return jsonRes({ client_id, client_id_issued_at: iat, client_name: name, redirect_uris: uris, grant_types: ['authorization_code', 'refresh_token'], response_types: ['code'], token_endpoint_auth_method: 'none', scope: 'mcp' }, 201);
}

interface ClientPayload { t: string; uris: string[]; name: string }
interface AuthReq { t: 'authreq'; cid: string; ru: string; cc: string; st: string; name: string; exp: number }

const page = (title: string, body: string, status = 200) => new Response(`<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>${esc(title)}</title><style>
:root{color-scheme:light dark}body{font:16px/1.5 system-ui,sans-serif;margin:0;min-height:100vh;display:grid;place-items:center;background:#f3f4f9;color:#151922}
@media(prefers-color-scheme:dark){body{background:#0a0c10;color:#e9ecf3}.c{background:#11141b!important;border-color:#252b38!important}}
.c{max-width:440px;margin:16px;padding:28px;background:#fff;border:1px solid #e0e4ee;border-radius:18px;box-shadow:0 10px 40px #0002}
h1{font-size:20px;margin:0 0 8px}p{margin:8px 0;color:inherit;opacity:.85}code{background:#7c5cff22;padding:2px 6px;border-radius:6px;word-break:break-all}
.row{display:flex;gap:10px;margin-top:20px}button{flex:1;padding:12px;border-radius:12px;border:1px solid #8884;font:inherit;font-weight:600;cursor:pointer;background:transparent;color:inherit}
button.p{background:linear-gradient(135deg,#7c5cff,#5b8cff);color:#fff;border-color:transparent}</style></head><body><div class="c">${body}</div></body></html>`, { status, headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store', 'x-frame-options': 'DENY', 'content-security-policy': "default-src 'none'; style-src 'unsafe-inline'; form-action 'self' https: http: *; frame-ancestors 'none'" } });

/** Authorization endpoint: GET shows the consent page, POST handles Allow/Deny. */
export async function authorize(req: Request, secret?: string): Promise<Response> {
  const url = new URL(req.url);
  if (req.method === 'POST') {
    const f = await req.formData();
    const ar = await verify<AuthReq>(String(f.get('req') ?? ''), secret);
    if (!ar || ar.t !== 'authreq') return page('Expired', '<h1>This request expired</h1><p>Go back to your app and start the connection again.</p>', 400);
    const back = new URL(ar.ru);
    if (ar.st) back.searchParams.set('state', ar.st);
    if (f.get('decision') !== 'allow') { back.searchParams.set('error', 'access_denied'); return Response.redirect(back.toString(), 302); }
    const code = await sign({ t: 'code', cid: ar.cid, ru: ar.ru, cc: ar.cc, exp: now() + 300 }, secret);
    back.searchParams.set('code', code);
    back.searchParams.set('iss', originOf(req));
    return Response.redirect(back.toString(), 302);
  }
  const q = url.searchParams;
  const client = await verify<ClientPayload>(q.get('client_id') ?? '', secret);
  if (!client || client.t !== 'client') return page('Unknown app', '<h1>Unknown app</h1><p>This app is not registered. Remove the connector and add it again.</p>', 400);
  const ru = q.get('redirect_uri') ?? client.uris[0];
  if (!client.uris.includes(ru)) return page('Bad redirect', '<h1>Redirect address not allowed</h1><p>It does not match the one the app registered.</p>', 400);
  const bad = (error: string) => { const b = new URL(ru); b.searchParams.set('error', error); if (q.get('state')) b.searchParams.set('state', q.get('state')!); return Response.redirect(b.toString(), 302); };
  if (q.get('response_type') !== 'code') return bad('unsupported_response_type');
  if (!q.get('code_challenge') || (q.get('code_challenge_method') ?? 'plain') !== 'S256') return bad('invalid_request');
  const ar: AuthReq = { t: 'authreq', cid: q.get('client_id')!, ru, cc: q.get('code_challenge')!, st: q.get('state') ?? '', name: client.name, exp: now() + 900 };
  const blob = await sign(ar as unknown as Record<string, unknown>, secret);
  let host = ru;
  try { host = new URL(ru).host || new URL(ru).protocol; } catch { /* keep raw */ }
  return page('Connect to PCBx2energy', `<h1>Connect “${esc(client.name)}” to PCBx2energy?</h1>
<p>This lets the app run PCBx2energy’s PCB tools: check a circuit, lay out and route a board, simulate power, and build factory files.</p>
<p>It does <b>not</b> get access to your account or your saved boards. After you allow, you return to <code>${esc(host)}</code>.</p>
<form method="post" action="${esc(originOf(req))}/oauth/authorize"><input type="hidden" name="req" value="${esc(blob)}"><div class="row"><button name="decision" value="deny" type="submit">Cancel</button><button class="p" name="decision" value="allow" type="submit">Allow</button></div></form>`);
}

async function s256(verifier: string): Promise<string> {
  return b64u(await crypto.subtle.digest('SHA-256', enc.encode(verifier)));
}

async function issue(cid: string, secret?: string) {
  const access_token = await sign({ t: 'at', cid, exp: now() + ACCESS_TTL, scope: 'mcp' }, secret);
  const refresh_token = await sign({ t: 'rt', cid, exp: now() + REFRESH_TTL }, secret);
  return jsonRes({ access_token, token_type: 'Bearer', expires_in: ACCESS_TTL, refresh_token, scope: 'mcp' });
}

export async function token(req: Request, secret?: string): Promise<Response> {
  if (req.method !== 'POST') return oauthError('invalid_request', 'POST required.', 405);
  let p: URLSearchParams;
  const ct = req.headers.get('content-type') ?? '';
  if (ct.includes('application/json')) { try { p = new URLSearchParams(Object.entries(await req.json()).map(([k, v]) => [k, String(v)])); } catch { return oauthError('invalid_request', 'Bad JSON.'); } }
  else p = new URLSearchParams(await req.text());
  const grant = p.get('grant_type');
  if (grant === 'authorization_code') {
    const code = await verify<{ t: string; cid: string; ru: string; cc: string }>(p.get('code') ?? '', secret);
    if (!code || code.t !== 'code') return oauthError('invalid_grant', 'Code is invalid or expired.');
    if (p.get('client_id') && p.get('client_id') !== code.cid) return oauthError('invalid_grant', 'client_id mismatch.');
    if (p.get('redirect_uri') && p.get('redirect_uri') !== code.ru) return oauthError('invalid_grant', 'redirect_uri mismatch.');
    const v = p.get('code_verifier') ?? '';
    if (v.length < 43 || v.length > 128 || (await s256(v)) !== code.cc) return oauthError('invalid_grant', 'PKCE verification failed.');
    return issue(code.cid, secret);
  }
  if (grant === 'refresh_token') {
    const r = await verify<{ t: string; cid: string }>(p.get('refresh_token') ?? '', secret);
    if (!r || r.t !== 'rt') return oauthError('invalid_grant', 'Refresh token is invalid or expired.');
    return issue(r.cid, secret);
  }
  return oauthError('unsupported_grant_type', 'Use authorization_code or refresh_token.');
}

/** True if the request carries a valid access token. */
export async function hasValidToken(req: Request, secret?: string): Promise<boolean> {
  const m = /^Bearer\s+(\S+)$/i.exec(req.headers.get('authorization') ?? '');
  if (!m) return false;
  const p = await verify<{ t: string }>(m[1], secret);
  return !!p && p.t === 'at';
}

export const unauthorized = (origin: string, invalid = false) =>
  new Response(JSON.stringify({ jsonrpc: '2.0', id: null, error: { code: -32001, message: 'Authorization required. Connect through OAuth.' } }), {
    status: 401,
    headers: { 'content-type': 'application/json', 'www-authenticate': `Bearer resource_metadata="${origin}/.well-known/oauth-protected-resource"${invalid ? ', error="invalid_token"' : ''}`, 'cache-control': 'no-store', ...CORS },
  });

export const json = jsonRes;
