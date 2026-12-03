// PCBx2energy MCP server (Streamable HTTP, stateless). Add https://<site>/api/mcp to any MCP-capable AI app.
import { handleRpc } from '../src/mcp';

const CORS: Record<string, string> = {
  'access-control-allow-origin': '*',
  'access-control-allow-methods': 'POST, GET, OPTIONS',
  'access-control-allow-headers': 'content-type, accept, authorization, mcp-protocol-version, mcp-session-id',
  'access-control-expose-headers': 'mcp-session-id',
};
const json = (body: unknown, status = 200) => new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json', 'cache-control': 'no-store', ...CORS } });

export default {
  async fetch(req: Request): Promise<Response> {
    if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: CORS });
    if (req.method === 'GET') return new Response('PCBx2energy MCP server. POST JSON-RPC here (Streamable HTTP).', { status: 405, headers: { allow: 'POST', ...CORS } });
    if (req.method !== 'POST') return new Response('Method not allowed', { status: 405, headers: CORS });
    const raw = await req.text();
    if (raw.length > 700_000) return json({ jsonrpc: '2.0', id: null, error: { code: -32600, message: 'Request too large' } }, 413);
    let body: unknown;
    try { body = JSON.parse(raw); } catch { return json({ jsonrpc: '2.0', id: null, error: { code: -32700, message: 'Parse error' } }, 400); }
    if (Array.isArray(body)) {
      const out = (await Promise.all(body.slice(0, 20).map((m) => handleRpc(m)))).filter(Boolean);
      return out.length ? json(out) : new Response(null, { status: 202, headers: CORS });
    }
    const res = await handleRpc(body as Parameters<typeof handleRpc>[0]);
    return res ? json(res) : new Response(null, { status: 202, headers: CORS });
  },
};
