// PCBx2energy MCP server (Streamable HTTP, stateless) with OAuth 2.1 for connector apps.
// One Vercel function; vercel.json rewrites the /.well-known/* and /oauth/* paths to it with ?route=...
import { handleRpc } from '../src/mcp';
import { authorize, authServerMetadata, cors, hasValidToken, json, originOf, protectedResourceMetadata, register, token, unauthorized } from '../src/oauth';

const secret = (typeof process !== 'undefined' && process.env?.MCP_OAUTH_SECRET) || undefined;

export default {
  async fetch(req: Request): Promise<Response> {
    const url = new URL(req.url);
    const route = url.searchParams.get('route') ?? 'mcp';
    const origin = originOf(req);
    if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: cors });
    try {
      switch (route) {
        case 'prm': return json(protectedResourceMetadata(origin), 200, { 'cache-control': 'public, max-age=300' });
        case 'asm': return json(authServerMetadata(origin), 200, { 'cache-control': 'public, max-age=300' });
        case 'register': return req.method === 'POST' ? await register(req, secret) : json({ error: 'invalid_request' }, 405);
        case 'authorize': return await authorize(req, secret);
        case 'token': return await token(req, secret);
        default: break;
      }
    } catch (e) {
      return json({ error: 'server_error', error_description: (e as Error).message }, 500);
    }

    // ---- the MCP endpoint itself ----
    if (req.method === 'GET') return new Response('PCBx2energy MCP server. POST JSON-RPC here (Streamable HTTP). Authorization: OAuth 2.1 (see /.well-known/oauth-protected-resource).', { status: 405, headers: { allow: 'POST', ...cors } });
    if (req.method !== 'POST') return new Response('Method not allowed', { status: 405, headers: cors });
    if (!(await hasValidToken(req, secret))) return unauthorized(origin, !!req.headers.get('authorization'));
    const raw = await req.text();
    if (raw.length > 700_000) return json({ jsonrpc: '2.0', id: null, error: { code: -32600, message: 'Request too large' } }, 413);
    let body: unknown;
    try { body = JSON.parse(raw); } catch { return json({ jsonrpc: '2.0', id: null, error: { code: -32700, message: 'Parse error' } }, 400); }
    if (Array.isArray(body)) {
      const out = (await Promise.all(body.slice(0, 20).map((m) => handleRpc(m)))).filter(Boolean);
      return out.length ? json(out) : new Response(null, { status: 202, headers: cors });
    }
    const res = await handleRpc(body as Parameters<typeof handleRpc>[0]);
    return res ? json(res) : new Response(null, { status: 202, headers: cors });
  },
};
