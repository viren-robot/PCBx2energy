import { describe, it, expect } from 'vitest';
import { detectProvider, pickModel, PROVIDERS, endpointURL, maskKey } from '../src/providers';
import { extractJson, generateDesign, verifyKey } from '../src/ai';
import { offlineDesign } from '../src/templates';
import { runPipeline } from '../src/pipeline';
import { DEFAULT_SETTINGS } from '../src/types';

const json = (body: unknown, status = 200) => new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json' } });

describe('providers', () => {
  it('detects the brand from the key shape', () => {
    expect(detectProvider('sk-ant-api03-abcdefghijklmnopqrstuvwxyz')).toBe('anthropic');
    expect(detectProvider('sk-or-v1-abcdefghijklmnopqrstuvwxyz0123456789')).toBe('openrouter');
    expect(detectProvider('nvapi-abcdefghijklmnopqrstuvwxyz0123456789')).toBe('nvidia');
    expect(detectProvider('AIzaSyabcdefghijklmnopqrstuvwxyz012345')).toBe('gemini');
    expect(detectProvider('LLM|123456789|abcdefghijklmnop')).toBe('meta');
    expect(detectProvider('sk-proj-abcdefghijklmnopqrstuvwxyz0123456789')).toBe('openai');
    expect(detectProvider('hello')).toBeNull();
  });
  it('picks the best model and builds URLs', () => {
    expect(pickModel(PROVIDERS.openai, ['gpt-4o', 'gpt-4.1', 'gpt-5.6-terra', 'gpt-5.6-terra-pro', 'gpt-5.6-mini', 'text-embedding-3-large', 'gpt-image-1'])).toBe('gpt-5.6-terra');
    expect(pickModel(PROVIDERS.gemini, ['gemini-2.5-flash', 'gemini-2.5-pro', 'gemini-3.1-pro-preview', 'gemini-embedding-001'])).toBe('gemini-2.5-pro');
    expect(pickModel(PROVIDERS.meta, ['Llama-3.3-70B-Instruct', 'Llama-4-Maverick-17B-128E-Instruct-FP8'])).toMatch(/Maverick/);
    expect(endpointURL(PROVIDERS.nvidia, '/models', true)).toBe('/api/llm?t=nvidia&p=%2Fmodels');
    expect(endpointURL(PROVIDERS.openai, '/chat/completions', false)).toBe('https://api.openai.com/v1/chat/completions');
    expect(maskKey('sk-ant-api03-abcdefghij')).toBe('sk-ant…ghij');
  });
  it('extracts JSON from messy replies', () => {
    expect(extractJson('```json\n{"a":1}\n```')).toEqual({ a: 1 });
    expect(extractJson('<think>hmm {x}</think>Here you go: {"a":{"b":2}} thanks')).toEqual({ a: { b: 2 } });
    expect(() => extractJson('no json here')).toThrow(/valid JSON/);
  });
});

describe('verifyKey', () => {
  const route = (handlers: Record<string, (init: RequestInit) => Response>) => (async (url: string, init: RequestInit) => {
    const u = String(url);
    for (const [k, h] of Object.entries(handlers)) if (u.includes(k)) return h(init);
    return json({ error: { message: 'unexpected ' + u } }, 500);
  }) as unknown as typeof fetch;

  it('accepts a working OpenAI key and picks a model', async () => {
    const f = route({ '/models': () => json({ data: [{ id: 'gpt-4o' }, { id: 'gpt-5.6-terra' }] }), '/chat/completions': () => json({ choices: [{ message: { content: 'OK' } }] }) });
    expect(await verifyKey('openai', 'sk-proj-xxxxxxxxxxxxxxxxxxxx', '', { fetch: f })).toEqual({ ok: true, model: 'gpt-5.6-terra' });
  });
  it('rejects an invalid key (401 on the model list)', async () => {
    const f = route({ '/models': () => json({ error: { message: 'bad key' } }, 401) });
    const r = await verifyKey('gemini', 'AIzaBad', '', { fetch: f });
    expect(r.ok).toBe(false);
    expect(r.error).toMatch(/rejected/);
  });
  it('rejects OpenRouter keys via /auth/key and unknown models', async () => {
    const bad = route({ '/auth/key': () => json({ error: { message: 'no' } }, 401) });
    expect((await verifyKey('openrouter', 'sk-or-v1-x', 'a/b', { fetch: bad })).ok).toBe(false);
    const good = route({ '/auth/key': () => json({ data: {} }), '/models': () => json({ data: [{ id: 'openai/gpt-4.1' }] }) });
    const r = await verifyKey('openrouter', 'sk-or-v1-x', 'nope/model', { fetch: good });
    expect(r.ok).toBe(false);
    expect(r.error).toMatch(/does not list/);
  });
  it('retries without max tokens, and reports no-credit', async () => {
    let n = 0;
    const f = route({ '/models': () => json({ data: [] }), '/chat/completions': (init) => {
      n++;
      const b = JSON.parse(String(init.body));
      if ('max_tokens' in b) return json({ error: { message: "Unsupported parameter: 'max_tokens'" } }, 400);
      return json({ choices: [{ message: { content: 'OK' } }] });
    } });
    expect((await verifyKey('meta', 'LLM|1|abcdefghijkl', 'Llama-3.3-70B-Instruct', { fetch: f })).ok).toBe(true);
    expect(n).toBe(2);
    const quota = route({ '/models': () => json({ data: [] }), '/chat/completions': () => json({ error: { message: 'You exceeded your current quota', code: 'insufficient_quota' } }, 429) });
    const r = await verifyKey('openai', 'sk-proj-xxxxxxxxxxxxxxxxxxxx', 'gpt-4.1', { fetch: quota });
    expect(r.ok).toBe(false);
    expect(r.error).toMatch(/no credit/);
  });
  it('explains network/CORS failures', async () => {
    const f = (async () => { throw new TypeError('Failed to fetch'); }) as unknown as typeof fetch;
    const r = await verifyKey('nvidia', 'nvapi-xxxxxxxxxxxx', 'meta/llama-3.3-70b-instruct', { fetch: f, viaProxy: false });
    expect(r.ok).toBe(false);
    expect(r.error).toMatch(/Vercel-hosted/);
  });
});

describe('design generation with other brands (mocked API)', () => {
  const sample = offlineDesign('555 blinker').design;
  const sseChat = (text: string, finish = 'stop') => {
    const lines = (text.match(/.{1,300}/gs) ?? []).map((t) => `data: ${JSON.stringify({ choices: [{ delta: { content: t } }] })}\n\n`);
    return new Response([...lines, `data: ${JSON.stringify({ choices: [{ delta: {}, finish_reason: finish }] })}\n\n`, 'data: [DONE]\n\n'].join(''), { status: 200, headers: { 'content-type': 'text/event-stream' } });
  };

  it('streams from an OpenAI-compatible API, retries without json mode, and builds a board', async () => {
    const bodies: any[] = [];
    const f = (async (url: string, init: RequestInit) => {
      const b = JSON.parse(String(init.body));
      bodies.push({ url: String(url), headers: new Headers(init.headers), body: b });
      if (b.response_format) return json({ error: { message: 'response_format json_object is not supported' } }, 400);
      return sseChat('Sure!\n```json\n' + JSON.stringify(sample) + '\n```');
    }) as unknown as typeof fetch;
    const progress: string[] = [];
    const d = await generateDesign({ apiKey: 'sk-proj-xxxxxxxxxxxxxxxxxxxx', model: 'gpt-4.1', provider: 'openai', prompt: 'blinky', fetch: f, onProgress: (m) => progress.push(m) });
    expect(bodies.length).toBe(2);
    expect(bodies[0].url).toBe('https://api.openai.com/v1/chat/completions');
    expect(bodies[0].headers.get('authorization')).toBe('Bearer sk-proj-xxxxxxxxxxxxxxxxxxxx');
    expect(bodies[0].body.max_completion_tokens).toBe(32000);
    expect(bodies[1].body.response_format).toBeUndefined();
    expect(bodies[1].body.messages[0].content).toContain('JSON Schema');
    expect(progress.some((m) => /OpenAI \(GPT\) is working/.test(m))).toBe(true);
    expect(d.components.length).toBe(sample.components.length);
    expect(runPipeline(d, DEFAULT_SETTINGS).unrouted.length).toBe(0);
  });
  it('lowers max_tokens when the model limit is smaller, and reports truncation', async () => {
    const seen: number[] = [];
    const f = (async (_u: string, init: RequestInit) => {
      const b = JSON.parse(String(init.body));
      seen.push(b.max_tokens);
      if (b.max_tokens > 8000) return json({ error: { message: 'max_tokens is too large: 32000. This model supports at most 8192 completion tokens' } }, 400);
      return sseChat('{"name":"x"', 'length');
    }) as unknown as typeof fetch;
    await expect(generateDesign({ apiKey: 'LLM|1|abcdefghijkl', model: 'Llama-3.3-70B-Instruct', provider: 'meta', prompt: 'x', fetch: f })).rejects.toThrow(/too large/);
    expect(seen).toEqual([32000, 16000, 8000]);
  });
});
