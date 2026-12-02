/** Data of a social sign-in that needs the sign-up form. In memory only (token lives 10 minutes). */
import { reactive } from 'vue'

export const pendingSignup = reactive({
  signupToken: null as string | null,
  email: '',
  firstName: '',
  lastName: '',
})

export function setPendingSignup(p: {
  signupToken: string
  email: string
  firstName: string | null
  lastName: string | null
}): void {
  pendingSignup.signupToken = p.signupToken
  pendingSignup.email = p.email
  pendingSignup.firstName = p.firstName ?? ''
  pendingSignup.lastName = p.lastName ?? ''
}

export function clearPendingSignup(): void {
  pendingSignup.signupToken = null
  pendingSignup.email = ''
  pendingSignup.firstName = ''
  pendingSignup.lastName = ''
}
