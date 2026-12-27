import type { Operation } from './fractionMath';

export interface HistoryItem {
  id: string;
  mode: 'calculate' | 'simplify' | 'decimal' | 'compare';
  expression: string;
  result: string;
  timestamp: number;
  payload: {
    operation?: Operation;
    aWhole?: string;
    aNum?: string;
    aDen?: string;
    bWhole?: string;
    bNum?: string;
    bDen?: string;
    decimal?: string;
  };
}

export type CookieConsentValue = 'accepted' | 'rejected' | null;

const HISTORY_KEY = 'fc_calculation_history_v1';
const CONSENT_KEY = 'fc_cookie_consent_v1';
const MAX_HISTORY = 15;

export function loadHistory(): HistoryItem[] {
  try {
    const raw = window.localStorage.getItem(HISTORY_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.slice(0, MAX_HISTORY);
  } catch {
    return [];
  }
}

export function saveHistory(items: HistoryItem[]): void {
  try {
    window.localStorage.setItem(HISTORY_KEY, JSON.stringify(items.slice(0, MAX_HISTORY)));
  } catch {
    // Ignore storage quota or private-browsing errors
  }
}

export function loadCookieConsent(): CookieConsentValue {
  try {
    const v = window.localStorage.getItem(CONSENT_KEY);
    if (v === 'accepted' || v === 'rejected') return v;
    return null;
  } catch {
    return null;
  }
}

export function saveCookieConsent(value: 'accepted' | 'rejected'): void {
  try {
    window.localStorage.setItem(CONSENT_KEY, value);
  } catch {
    // Ignore storage errors
  }
}

export function clearCookieConsent(): void {
  try {
    window.localStorage.removeItem(CONSENT_KEY);
  } catch {
    // Ignore storage errors
  }
}
