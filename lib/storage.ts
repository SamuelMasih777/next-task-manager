import type { PersistedState } from '@/lib/types';

const KEY = 'task-manager:v1';

function isBrowser() {
  return typeof window !== 'undefined' && typeof localStorage !== 'undefined';
}

export function loadState(): PersistedState | null {
  if (!isBrowser()) return null;
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as PersistedState;
    if (!parsed || parsed.version !== 1 || !Array.isArray(parsed.tasks)) return null;
    return parsed;
  } catch {
    return null;
  }
}

export function saveState(input: Omit<PersistedState, 'version'>) {
  if (!isBrowser()) return;
  const state: PersistedState = { version: 1, ...input };
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    // ignore quota / privacy errors
  }
}
