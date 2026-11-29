// AI providers the app can use. Anthropic goes through its own SDK (ai.ts); every other brand speaks the
// OpenAI "chat completions" protocol, so one small client covers OpenRouter, OpenAI, NVIDIA, Meta and Gemini.

export type ProviderId = 'anthropic' | 'openrouter' | 'openai' | 'nvidia' | 'meta' | 'gemini';

export interface ProviderInfo {
  id: ProviderId;
  label: string;
  blurb: string;
  keyUrl: string;
  keyHint: string;
  baseURL: string;
  /** Provider does not allow browser (CORS) calls: relay through this site's /api/llm function. */
  proxy: boolean;
  /** Step 3 of the key wizard asks the user to pick a model. */
  chooseModel: boolean;
  /** Ask for JSON mode (response_format json_object); retried without if the provider rejects it. */
  jsonMode: boolean;
  tokenParam: 'max_tokens' | 'max_completion_tokens';
  detect: RegExp;
  /** Suggested models (used when the live list cannot be loaded). */
  defaults: { id: string; label: string }[];
  /** Preference order when the app picks a model for the user from the provider's live list. */
  prefer: RegExp[];
}

export const PROVIDERS: Record<ProviderId, ProviderInfo> = {
  anthropic: {
    id: 'anthropic', label: 'Claude (Anthropic)', blurb: 'Best results for circuits. Claude Fable 5.1 by default.',
    keyUrl: 'https://console.anthropic.com/settings/keys', keyHint: 'sk-ant-…', baseURL: 'https://api.anthropic.com',
    proxy: false, chooseModel: false, jsonMode: false, tokenParam: 'max_tokens', detect: /^sk-ant-/,
    defaults: [{ id: 'claude-fable-5-1', label: 'Claude Fable 5.1' }], prefer: [],
  },
  openrouter: {
    id: 'openrouter', label: 'OpenRouter', blurb: 'One key for hundreds of models from every lab.',
    keyUrl: 'https://openrouter.ai/keys', keyHint: 'sk-or-v1-…', baseURL: 'https://openrouter.ai/api/v1',
    proxy: false, chooseModel: true, jsonMode: true, tokenParam: 'max_tokens', detect: /^sk-or-/,
    defaults: [
      { id: 'anthropic/claude-sonnet-5.5', label: 'Claude Sonnet 5.5' },
      { id: 'anthropic/claude-opus-5.5', label: 'Claude Opus 5.5' },
      { id: 'openai/gpt-5.6-terra', label: 'GPT-5.6 Terra' },
      { id: 'google/gemini-3.8-flash', label: 'Gemini 3.8 Flash' },
      { id: 'deepseek/deepseek-v4-pro', label: 'DeepSeek V4 Pro' },
    ],
    prefer: [],
  },
  openai: {
    id: 'openai', label: 'OpenAI (GPT)', blurb: 'GPT models from OpenAI.',
    keyUrl: 'https://platform.openai.com/api-keys', keyHint: 'sk-proj-…', baseURL: 'https://api.openai.com/v1',
    proxy: false, chooseModel: false, jsonMode: true, tokenParam: 'max_completion_tokens', detect: /^sk-(proj-|svcacct-|admin-)?[A-Za-z0-9_-]{20,}/,
    defaults: [{ id: 'gpt-5.6-terra', label: 'GPT-5.6 Terra' }],
    prefer: [/^gpt-(?!.*(mini|nano|pro|chat|audio|search|codex|image|tts|realtime|instruct|preview|\d{4}-\d\d-\d\d))\d/, /^gpt-\d/],
  },
  nvidia: {
    id: 'nvidia', label: 'NVIDIA (NIM)', blurb: 'Hosted open models on build.nvidia.com.',
    keyUrl: 'https://build.nvidia.com/settings/api-keys', keyHint: 'nvapi-…', baseURL: 'https://integrate.api.nvidia.com/v1',
    proxy: true, chooseModel: true, jsonMode: false, tokenParam: 'max_tokens', detect: /^nvapi-/,
    defaults: [
      { id: 'nvidia/nemotron-3-ultra-550b-a55b', label: 'Nemotron 3 Ultra' },
      { id: 'moonshotai/kimi-k3.1-pro', label: 'Kimi K3.1 Pro' },
      { id: 'mistralai/mistral-large-4-1t-a52b', label: 'Mistral Large 4' },
      { id: 'z-ai/glm-5.3-flash', label: 'GLM 5.3 Flash' },
      { id: 'nvidia/nemotron-3.5-lightning-30b-a3b', label: 'Nemotron 3.5 Lightning' },
    ],
    prefer: [],
  },
  meta: {
    id: 'meta', label: 'Meta (Llama API)', blurb: 'Llama models from Meta’s own API.',
    keyUrl: 'https://llama.developer.meta.com/', keyHint: 'LLM|…', baseURL: 'https://api.llama.com/compat/v1',
    proxy: false, chooseModel: false, jsonMode: false, tokenParam: 'max_tokens', detect: /^LLM\|/,
    defaults: [{ id: 'Llama-4-Maverick-17B-128E-Instruct-FP8', label: 'Llama 4 Maverick' }, { id: 'Llama-3.3-70B-Instruct', label: 'Llama 3.3 70B' }],
    prefer: [/Llama-4-Maverick/i, /Llama-3\.3-70B/i, /Llama-4/i, /Llama/i],
  },
  gemini: {
    id: 'gemini', label: 'Google Gemini', blurb: 'Gemini models from Google AI Studio.',
    keyUrl: 'https://aistudio.google.com/apikey', keyHint: 'AIza…', baseURL: 'https://generativelanguage.googleapis.com/v1beta/openai',
    proxy: false, chooseModel: false, jsonMode: true, tokenParam: 'max_tokens', detect: /^AIza/,
    defaults: [{ id: 'gemini-3.8-flash', label: 'Gemini 3.8 Flash' }],
    prefer: [/^gemini-(?!.*(preview|exp|latest|image|tts|live|thinking|lite|flash))[\d.]+-pro$/, /^gemini-[\d.]+-pro/, /^gemini-[\d.]+-flash$/],
  },
};

export const PROVIDER_IDS = Object.keys(PROVIDERS) as ProviderId[];

/** Guess the brand from the shape of a key (most specific prefixes first). */
export function detectProvider(key: string): ProviderId | null {
  const k = key.trim();
  for (const id of ['anthropic', 'openrouter', 'nvidia', 'gemini', 'meta', 'openai'] as ProviderId[]) if (PROVIDERS[id].detect.test(k)) return id;
  return null;
}

export function maskKey(key: string): string {
  const k = key.trim();
  return k.length <= 12 ? '••••' : `${k.slice(0, 6)}…${k.slice(-4)}`;
}

export class LlmHttpError extends Error {
  constructor(public status: number, message: string, public code = '') { super(message); }
}

export interface LlmCallOpts {
  method?: 'GET' | 'POST';
  body?: unknown;
  signal?: AbortSignal;
  fetch?: typeof fetch;
  /** Force or forbid the relay (default: automatic, relay only for providers that block browsers). */
  viaProxy?: boolean;
}

function canRelay(): boolean {
  return typeof location !== 'undefined' && /^https?:$/.test(location.protocol) && !/\.github\.io$/.test(location.hostname);
}

export function endpointURL(p: ProviderInfo, path: string, viaProxy?: boolean): string {
  const relay = viaProxy ?? (p.proxy && canRelay());
  return relay ? `/api/llm?t=${p.id}&p=${encodeURIComponent(path)}` : `${p.baseURL}${path}`;
}

/** Pull a readable message out of an error response body. */
export async function errorInfo(res: Response): Promise<{ message: string; code: string }> {
  let text = '';
  try { text = await res.text(); } catch { /* ignore */ }
  try {
    const j = JSON.parse(text);
    const e = j.error ?? j;
    const msg = typeof e === 'string' ? e : e.message ?? j.message ?? j.detail ?? text;
    return { message: String(msg).slice(0, 400), code: String(e.code ?? e.type ?? '') };
  } catch { return { message: text.slice(0, 300) || res.statusText, code: '' }; }
}

/** fetch() against a provider with the right URL, auth header and a friendly error when the browser blocks the call. */
export async function llmFetch(p: ProviderInfo, key: string, path: string, o: LlmCallOpts = {}): Promise<Response> {
  const f = o.fetch ?? fetch;
  const relay = o.viaProxy ?? (p.proxy && canRelay());
  try {
    return await f(endpointURL(p, path, o.viaProxy), {
      method: o.method ?? 'GET',
      headers: { Authorization: `Bearer ${key.trim()}`, ...(o.body !== undefined ? { 'Content-Type': 'application/json' } : {}) },
      body: o.body !== undefined ? JSON.stringify(o.body) : undefined,
      signal: o.signal,
    });
  } catch (e) {
    if ((e as Error).name === 'AbortError') throw e;
    throw new Error(p.proxy && !relay
      ? `${p.label} does not allow direct calls from a browser. Use the Vercel-hosted site (it relays the request), not GitHub Pages.`
      : `Could not reach ${p.label}. Check your internet connection (or an ad-blocker / firewall blocking ${new URL(p.baseURL).host}).`);
  }
}

/** Model ids offered by a provider (best effort: [] when the list cannot be read). */
export async function listModels(p: ProviderInfo, key: string, o: LlmCallOpts = {}): Promise<string[]> {
  const res = await llmFetch(p, key, '/models', { ...o, method: 'GET' });
  if (res.status === 401 || res.status === 403) {
    const e = await errorInfo(res);
    throw new LlmHttpError(res.status, e.message, e.code);
  }
  if (!res.ok) return [];
  try {
    const j = await res.json();
    const arr: unknown[] = Array.isArray(j) ? j : j.data ?? j.models ?? [];
    return [...new Set(arr.map((m) => String((m as { id?: string; name?: string }).id ?? (m as { name?: string }).name ?? '').replace(/^models\//, '')).filter(Boolean))].sort();
  } catch { return []; }
}

const NOT_CHAT = /embed|image|tts|audio|vision|realtime|transcribe|moderation|whisper|rerank|guard|safety|dall-e|veo|imagen|aqa|search|robotics|live|computer-use|codex|deep-research|clip|detector|calibration|retriev|translate|pii|starcoder|cosmos|gliner|reward|vlm|omni/i;

/** False for embedding / image / audio / safety models that cannot design a board. */
export const isChatModel = (id: string) => !NOT_CHAT.test(id) && !id.includes(':batch');

const nums = (id: string) => (id.match(/\d+/g) ?? []).map(Number);
function newer(a: string, b: string): number {
  const x = nums(a), y = nums(b);
  for (let i = 0; i < Math.max(x.length, y.length); i++) { const d = (x[i] ?? -1) - (y[i] ?? -1); if (d) return d; }
  return a < b ? -1 : a > b ? 1 : 0;
}

/** Pick the app's best-guess chat model from a provider's live model list (newest version of the preferred family). */
export function pickModel(p: ProviderInfo, ids: string[]): string {
  const usable = ids.filter(isChatModel);
  for (const re of p.prefer) {
    const hits = usable.filter((id) => re.test(id));
    if (hits.length) return hits.sort(newer).slice(-1)[0];
  }
  const d = p.defaults[0]?.id ?? '';
  return ids.length && !ids.includes(d) ? usable[0] ?? d : d;
}
