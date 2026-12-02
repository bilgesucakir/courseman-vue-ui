import { ApiError } from '@/api/client'
import { tr } from './tr'

/** Active strings. Switching to English later means choosing another object here. */
export const t = tr

/** Turns any thrown value into a Turkish message for the screen. Never shows server text or input. */
export function errorMessage(e: unknown): string {
  if (e instanceof ApiError) {
    if (e.status === 0) return t.errors.network
    const byCode = t.errors.byCode[e.code]
    if (byCode) return byCode
    if (e.status === 429) return t.errors.rateLimit
    if (e.status === 503) return t.errors.byCode.SERVER_BUSY!
  }
  return t.errors.generic
}
