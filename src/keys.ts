// Saved AI keys (name + brand + model), kept only in this browser's localStorage.
import { MODELS } from './ai';
import type { ProviderId } from './providers';

export interface StoredKey { id: string; name: string; provider: ProviderId; key: string; model: string; created: number }

const LS_KEYS = 'pcbx2.keys.v1';
const LS_ACTIVE = 'pcbx2.activeKey';
const LEGACY_KEY = 'pcbx2.apiKey';
const LEGACY_MODEL = 'pcbx2.model.v2';

export function loadKeys(): StoredKey[] {
  try {
    const raw = localStorage.getItem(LS_KEYS);
    if (raw) {
      const arr = JSON.parse(raw);
      if (Array.isArray(arr)) return arr.filter((k) => k && typeof k.key === 'string' && typeof k.id === 'string');
    }
    // one-time migration of the single Claude key from older versions
    const legacy = localStorage.getItem(LEGACY_KEY);
    if (legacy) {
      const k: StoredKey = { id: newId(), name: 'Claude key', provider: 'anthropic', key: legacy, model: localStorage.getItem(LEGACY_MODEL) || MODELS[0].id, created: Date.now() };
      localStorage.setItem(LS_KEYS, JSON.stringify([k]));
      localStorage.setItem(LS_ACTIVE, k.id);
      localStorage.removeItem(LEGACY_KEY);
      return [k];
    }
  } catch { /* corrupt storage: start empty */ }
  return [];
}

export function loadActiveId(keys: StoredKey[]): string {
  const id = localStorage.getItem(LS_ACTIVE) ?? '';
  return keys.some((k) => k.id === id) ? id : keys[0]?.id ?? '';
}

export function saveKeys(keys: StoredKey[], activeId: string) {
  try {
    if (keys.length) localStorage.setItem(LS_KEYS, JSON.stringify(keys)); else localStorage.removeItem(LS_KEYS);
    if (activeId) localStorage.setItem(LS_ACTIVE, activeId); else localStorage.removeItem(LS_ACTIVE);
  } catch { /* storage full or blocked */ }
}

export function newId(): string {
  return `k${Date.now().toString(36)}${Math.random().toString(36).slice(2, 7)}`;
}
