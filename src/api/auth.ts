import { api } from './client'
import type {
  Account,
  AppleSignInRequest,
  AuthResponse,
  RegisterRequest,
  SocialCompleteRequest,
  SocialSignInResponse,
} from './types'

const enc = encodeURIComponent

export const authApi = {
  register: (body: RegisterRequest) =>
    api('/api/v1/auth/register', { method: 'POST', body, auth: false }),
  login: (email: string, password: string) =>
    api<AuthResponse>('/api/v1/auth/login', { method: 'POST', body: { email, password }, auth: false }),
  refresh: (refreshToken: string) =>
    api<AuthResponse>('/api/v1/auth/refresh', { method: 'POST', body: { refreshToken }, auth: false }),
  logout: (refreshToken: string) =>
    api('/api/v1/auth/logout', { method: 'POST', body: { refreshToken } }),
  requestPasswordReset: (email: string) =>
    api('/api/v1/auth/password-reset/request', { method: 'POST', body: { email }, auth: false }),
  confirmPasswordReset: (email: string, code: string, newPassword: string) =>
    api('/api/v1/auth/password-reset/confirm', {
      method: 'POST',
      body: { email, code, newPassword },
      auth: false,
    }),
  google: (idToken: string) =>
    api<SocialSignInResponse>('/api/v1/auth/google', { method: 'POST', body: { idToken }, auth: false }),
  apple: (body: AppleSignInRequest) =>
    api<SocialSignInResponse>('/api/v1/auth/apple', { method: 'POST', body, auth: false }),
  socialComplete: (body: SocialCompleteRequest) =>
    api<SocialSignInResponse>('/api/v1/auth/social/complete', { method: 'POST', body, auth: false }),
}

export const accountApi = {
  get: (accountId: string) => api<Account>(`/api/v1/accounts/${enc(accountId)}`),
  confirmEmail: (accountId: string, code: string) =>
    api(`/api/v1/accounts/${enc(accountId)}/email-verification/confirm`, { method: 'POST', body: { code } }),
  resendEmailCode: (accountId: string) =>
    api(`/api/v1/accounts/${enc(accountId)}/email-verification/resend`, { method: 'POST' }),
  revokeAllSessions: (accountId: string) =>
    api(`/api/v1/accounts/${enc(accountId)}/sessions/revoke-all`, { method: 'POST' }),
}
