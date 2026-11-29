// Stateless relay for AI providers that do not allow direct browser calls (CORS), e.g. NVIDIA.
// The user's key arrives in the Authorization header, is forwarded once, and is never stored or logged.
const TARGETS: Record<string, string> = {
  nvidia: 'https://integrate.api.nvidia.com/v1',
  openrouter: 'https://openrouter.ai/api/v1',
  openai: 'https://api.openai.com/v1',
  meta: 'https://api.llama.com/compat/v1',
  gemini: 'https://generativelanguage.googleapis.com/v1beta/openai',
};
const PATHS = new Set(['/chat/completions', '/models', '/auth/key']);

export default {
  async fetch(req: Request): Promise<Response> {
    const url = new URL(req.url);
    const target = TARGETS[url.searchParams.get('t') ?? ''];
    const path = url.searchParams.get('p') ?? '';
    if (!target || !PATHS.has(path)) return new Response('Unknown provider or path', { status: 400 });
    if (req.method !== 'GET' && req.method !== 'POST') return new Response('Method not allowed', { status: 405 });
    const auth = req.headers.get('authorization');
    if (!auth || !/^Bearer\s+\S{8,}$/.test(auth)) return new Response('Missing API key', { status: 401 });
    let body: ArrayBuffer | undefined;
    if (req.method === 'POST') {
      body = await req.arrayBuffer();
      if (body.byteLength > 2_000_000) return new Response('Request too large', { status: 413 });
    }
    const upstream = await fetch(target + path, {
      method: req.method,
      headers: { authorization: auth, accept: req.headers.get('accept') ?? '*/*', ...(body ? { 'content-type': 'application/json' } : {}) },
      body,
    });
    const headers = new Headers();
    headers.set('content-type', upstream.headers.get('content-type') ?? 'application/json');
    headers.set('cache-control', 'no-store');
    return new Response(upstream.body, { status: upstream.status, headers });
  },
};
