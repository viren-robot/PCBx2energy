import { describe, it, expect } from 'vitest';
import handler from '../server/mcp-handler';

const H = 'https://site.example';
const req = (path: string, init: RequestInit = {}) => new Request(`${H}${path}`, { ...init, headers: { host: 'site.example', ...(init.headers as Record<string, string>) } });
const call = (path: string, init?: RequestInit) => handler.fetch(req(path, init));
const rpc = (token: string | null, body: unknown) => call('/api/mcp', { method: 'POST', headers: { 'content-type': 'application/json', ...(token ? { authorization: `Bearer ${token}` } : {}) }, body: JSON.stringify(body) });
const b64u = (b: ArrayBuffer) => Buffer.from(b).toString('base64url');
const pkce = async () => { const verifier = b64u(crypto.getRandomValues(new Uint8Array(32)).buffer as ArrayBuffer); return { verifier, challenge: b64u(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(verifier))) }; };

async function connect(redirect = 'https://claude.ai/api/mcp/auth_callback') {
  const reg = await (await call('/api/mcp?route=register', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ client_name: 'Claude', redirect_uris: [redirect], token_endpoint_auth_method: 'none' }) })).json();
  const { verifier, challenge } = await pkce();
  const q = new URLSearchParams({ response_type: 'code', client_id: reg.client_id, redirect_uri: redirect, code_challenge: challenge, code_challenge_method: 'S256', state: 'xyz' });
  const page = await call(`/api/mcp?route=authorize&${q}`);
  return { reg, verifier, challenge, page, q };
}

describe('MCP OAuth', () => {
  it('challenges unauthenticated calls and publishes discovery documents', async () => {
    const r = await rpc(null, { jsonrpc: '2.0', id: 1, method: 'initialize' });
    expect(r.status).toBe(401);
    expect(r.headers.get('www-authenticate')).toContain('resource_metadata="https://site.example/.well-known/oauth-protected-resource"');
    const prm = await (await call('/api/mcp?route=prm')).json();
    expect(prm.resource).toBe('https://site.example/api/mcp');
    expect(prm.authorization_servers).toEqual(['https://site.example']);
    const asm = await (await call('/api/mcp?route=asm')).json();
    expect(asm.registration_endpoint).toBe('https://site.example/oauth/register');
    expect(asm.code_challenge_methods_supported).toEqual(['S256']);
  });

  it('runs the full flow: register, consent, token, MCP call, refresh', async () => {
    const { reg, verifier, page } = await connect();
    expect(reg.client_id).toBeTruthy();
    const html = await page.text();
    expect(html).toContain('Connect');
    expect(html).toContain('claude.ai');
    const blob = /name="req" value="([^"]+)"/.exec(html)![1];
    const allow = await call('/api/mcp?route=authorize', { method: 'POST', headers: { 'content-type': 'application/x-www-form-urlencoded' }, body: new URLSearchParams({ req: blob, decision: 'allow' }).toString() });
    expect(allow.status).toBe(302);
    const loc = new URL(allow.headers.get('location')!);
    expect(loc.origin + loc.pathname).toBe('https://claude.ai/api/mcp/auth_callback');
    expect(loc.searchParams.get('state')).toBe('xyz');
    const code = loc.searchParams.get('code')!;

    const bad = await call('/api/mcp?route=token', { method: 'POST', headers: { 'content-type': 'application/x-www-form-urlencoded' }, body: new URLSearchParams({ grant_type: 'authorization_code', code, client_id: reg.client_id, redirect_uri: 'https://claude.ai/api/mcp/auth_callback', code_verifier: 'x'.repeat(50) }).toString() });
    expect(bad.status).toBe(400);
    expect((await bad.json()).error).toBe('invalid_grant');

    const tok = await (await call('/api/mcp?route=token', { method: 'POST', headers: { 'content-type': 'application/x-www-form-urlencoded' }, body: new URLSearchParams({ grant_type: 'authorization_code', code, client_id: reg.client_id, redirect_uri: 'https://claude.ai/api/mcp/auth_callback', code_verifier: verifier }).toString() })).json();
    expect(tok.token_type).toBe('Bearer');
    expect(tok.expires_in).toBe(3600);

    const init = await (await rpc(tok.access_token, { jsonrpc: '2.0', id: 1, method: 'initialize', params: { protocolVersion: '2025-06-18' } })).json();
    expect(init.result.serverInfo.name).toBe('pcbx2energy');
    const list = await (await rpc(tok.access_token, { jsonrpc: '2.0', id: 2, method: 'tools/list' })).json();
    expect(list.result.tools.length).toBe(7);

    const refreshed = await (await call('/api/mcp?route=token', { method: 'POST', headers: { 'content-type': 'application/x-www-form-urlencoded' }, body: new URLSearchParams({ grant_type: 'refresh_token', refresh_token: tok.refresh_token, client_id: reg.client_id }).toString() })).json();
    expect((await rpc(refreshed.access_token, { jsonrpc: '2.0', id: 3, method: 'ping' })).status).toBe(200);
    // a refresh token is not an access token
    expect((await rpc(tok.refresh_token, { jsonrpc: '2.0', id: 4, method: 'ping' })).status).toBe(401);
  });

  it('rejects tampering, wrong redirects, missing PKCE and denial', async () => {
    const { reg, verifier } = await connect();
    expect((await rpc('abc.def', { jsonrpc: '2.0', id: 1, method: 'ping' })).status).toBe(401);
    const [a, sig] = reg.client_id.split('.');
    expect((await call(`/api/mcp?route=authorize&client_id=${a}x.${sig}&redirect_uri=https://claude.ai/api/mcp/auth_callback&response_type=code`)).status).toBe(400);
    const wrong = await call(`/api/mcp?route=authorize&${new URLSearchParams({ client_id: reg.client_id, redirect_uri: 'https://evil.example/cb', response_type: 'code', code_challenge: 'abc', code_challenge_method: 'S256' })}`);
    expect(wrong.status).toBe(400);
    const noPkce = await call(`/api/mcp?route=authorize&${new URLSearchParams({ client_id: reg.client_id, redirect_uri: 'https://claude.ai/api/mcp/auth_callback', response_type: 'code', state: 's' })}`);
    expect(noPkce.status).toBe(302);
    expect(noPkce.headers.get('location')).toContain('error=invalid_request');
    const { page } = await connect();
    const blob = /name="req" value="([^"]+)"/.exec(await page.text())![1];
    const deny = await call('/api/mcp?route=authorize', { method: 'POST', headers: { 'content-type': 'application/x-www-form-urlencoded' }, body: new URLSearchParams({ req: blob, decision: 'deny' }).toString() });
    expect(deny.headers.get('location')).toContain('error=access_denied');
    const badReg = await call('/api/mcp?route=register', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ redirect_uris: ['javascript:alert(1)'] }) });
    expect(badReg.status).toBe(400);
    expect(verifier.length).toBeGreaterThan(40);
  });
});
