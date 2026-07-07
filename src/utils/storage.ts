import { TOKEN_KEY, REFRESH_TOKEN_KEY, USER_KEY } from './constants';
import type { User } from '../types/auth';

// ── Token ──────────────────────────────────────────────
export const getToken = (): string | null => localStorage.getItem(TOKEN_KEY);

export const setToken = (token: string): void =>
  localStorage.setItem(TOKEN_KEY, token);

export const removeToken = (): void => localStorage.removeItem(TOKEN_KEY);

// ── Refresh Token ──────────────────────────────────────
export const getRefreshToken = (): string | null =>
  localStorage.getItem(REFRESH_TOKEN_KEY);

export const setRefreshToken = (token: string): void =>
  localStorage.setItem(REFRESH_TOKEN_KEY, token);

export const removeRefreshToken = (): void =>
  localStorage.removeItem(REFRESH_TOKEN_KEY);

// ── User ───────────────────────────────────────────────
export const getStoredUser = (): User | null => {
  try {
    const raw = localStorage.getItem(USER_KEY);
    return raw ? (JSON.parse(raw) as User) : null;
  } catch {
    return null;
  }
};

export const setStoredUser = (user: User): void =>
  localStorage.setItem(USER_KEY, JSON.stringify(user));

export const removeStoredUser = (): void => localStorage.removeItem(USER_KEY);

// ── Clear all auth data ────────────────────────────────
export const clearAuthStorage = (): void => {
  removeToken();
  removeRefreshToken();
  removeStoredUser();
};
