/**
 * Form checks that mirror the API (kursbul-api `Text.PERSON_NAME`, `Text.EMAIL`, `PasswordService`, `AgePolicy`).
 * The API always checks again; these only give the person a clear message before sending.
 * Each check returns a Turkish message, or null when the value is fine.
 */
import { PASSWORD_MAX, PASSWORD_MIN } from '@/constants'
import { t } from '@/i18n'

/** Starts with a letter; then letters (any language), spaces, apostrophes, hyphens and dots. */
const NAME_RE = /^\p{L}[\p{L}\p{M} .'\u2019-]*$/u
/** One @, no spaces, a dot in the domain. */
const EMAIL_RE = /^[^@\s]+@[^@\s]+\.[^@\s]+$/
const NAME_MAX = 100
const EMAIL_MAX = 254
const MIN_AGE = 18

/** Trim and collapse repeated spaces (also no-break spaces), as the API does. */
export function normalizeName(value: string): string {
  return value.replace(/[\s\u00A0\u2007\u202F]+/g, ' ').trim()
}

export function checkName(value: string): string | null {
  const v = normalizeName(value)
  if (!v) return t.validation.nameRequired
  if (v.length > NAME_MAX) return t.validation.nameTooLong
  if (!NAME_RE.test(v)) return t.validation.nameInvalid
  return null
}

export function checkEmail(value: string): string | null {
  const v = value.trim()
  if (!v) return t.validation.emailRequired
  if (v.length > EMAIL_MAX || !EMAIL_RE.test(v)) return t.validation.emailInvalid
  return null
}

export function checkNewPassword(value: string): string | null {
  const ok = value.length >= PASSWORD_MIN && value.length <= PASSWORD_MAX && /\p{L}/u.test(value) && /\p{Nd}/u.test(value)
  return ok ? null : t.validation.passwordWeak
}

/** `value` is "YYYY-MM-DD" from BirthDateSelect, or "" while incomplete or impossible (31 Şubat). */
export function checkBirthDate(value: string, today: Date = new Date()): string | null {
  if (!value) return t.validation.birthDateRequired
  const [y, m, d] = value.split('-').map(Number)
  const birth = new Date(y!, m! - 1, d!)
  if (birth.getFullYear() < 1900 || birth > today) return t.validation.birthDateInvalid
  const adultOn = new Date(y! + MIN_AGE, m! - 1, d!)
  if (adultOn > today) return t.register.adultNote
  return null
}
