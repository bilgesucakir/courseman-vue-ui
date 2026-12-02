/**
 * Session store (no pinia): a small reactive module.
 *  - access token: in memory only
 *  - refresh token: sessionStorage (cleared when the tab closes). See docs/auth.md for the trade-off.
 *  - the account id comes from the login response (no /me endpoints).
 */
import { reactive, computed } from 'vue'
import { authApi } from '@/api/auth'
import { ApiError, setAuthHandlers } from '@/api/client'
import type { AuthResponse } from '@/api/types'

const REFRESH_KEY = 'courseman.rt'
/** Refresh a little before the token really expires. */
const EXPIRY_MARGIN_MS = 30_000

const state = reactive({
  accountId: null as string | null,
  emailVerified: false,
  accessToken: null as string | null,
  /** epoch ms */
  expiresAt: 0,
})

function readRefreshToken(): string | null {
  try {
    return sessionStorage.getItem(REFRESH_KEY)
  } catch {
    return null
  }
}

function writeRefreshToken(value: string | null): void {
  try {
    if (value) sessionStorage.setItem(REFRESH_KEY, value)
    else sessionStorage.removeItem(REFRESH_KEY)
  } catch {
    // storage blocked: the session then lasts only until the page reloads
  }
}

// The refresh token is also kept in a variable, so storage failures do not break a running session.
let refreshTokenMemo: string | null = readRefreshToken()
let inflightRefresh: Promise<boolean> | null = null

function setFromAuth(r: AuthResponse): void {
  state.accountId = r.accountId
  state.emailVerified = r.emailVerified
  state.accessToken = r.accessToken
  state.expiresAt = Date.now() + r.accessTokenExpiresIn * 1000
  refreshTokenMemo = r.refreshToken
  writeRefreshToken(r.refreshToken)
}

function clear(): void {
  state.accountId = null
  state.emailVerified = false
  state.accessToken = null
  state.expiresAt = 0
  refreshTokenMemo = null
  writeRefreshToken(null)
}

/** One refresh at a time: concurrent callers wait for the same promise. */
function refresh(): Promise<boolean> {
  if (inflightRefresh) return inflightRefresh
  const token = refreshTokenMemo
  if (!token) {
    clear()
    return Promise.resolve(false)
  }
  inflightRefresh = (async () => {
    try {
      setFromAuth(await authApi.refresh(token))
      return true
    } catch (e) {
      // Rotation means the old token is dead now. Only a definite 401 ends the session;
      // a network error keeps it so the person can retry.
      if (e instanceof ApiError && e.status !== 0 && e.status < 500) clear()
      return false
    } finally {
      inflightRefresh = null
    }
  })()
  return inflightRefresh
}

async function getAccessToken(): Promise<string | null> {
  if (state.accessToken && Date.now() < state.expiresAt - EXPIRY_MARGIN_MS) return state.accessToken
  if (!refreshTokenMemo) return state.accessToken
  await refresh()
  return state.accessToken
}

setAuthHandlers({ getAccessToken, refresh })

export const session = {
  state,
  isAuthenticated: computed(() => state.accountId !== null),
  isVerified: computed(() => state.emailVerified),

  /** Call once at start: turns a stored refresh token into a live session. */
  async restore(): Promise<void> {
    if (refreshTokenMemo) await refresh()
  },

  async login(email: string, password: string): Promise<void> {
    setFromAuth(await authApi.login(email, password))
  },

  start(r: AuthResponse): void {
    setFromAuth(r)
  },

  markVerified(): void {
    state.emailVerified = true
  },

  /** Normal logout: tell the API (best effort), then forget everything locally. */
  async logout(): Promise<void> {
    const token = refreshTokenMemo
    try {
      if (token) await authApi.logout(token)
    } catch {
      // The server may already have ended the session; we forget it locally anyway.
    } finally {
      clear()
    }
  },

  /** For when the server already ended the session (e.g. after "revoke all"). */
  clear,
}
