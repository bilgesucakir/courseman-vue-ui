<script setup lang="ts">
import { onBeforeUnmount, ref } from 'vue'
import { useRouter } from 'vue-router'
import { authApi } from '@/api/auth'
import { ApiError } from '@/api/client'
import type { AccountType } from '@/api/types'
import AccountTypeSelect from '@/components/AccountTypeSelect.vue'
import ConsentCheckboxes from '@/components/ConsentCheckboxes.vue'
import FormAlert from '@/components/FormAlert.vue'
import { clearPendingSignup, pendingSignup } from '@/auth/pendingSignup'
import { session } from '@/auth/session'
import { PRIVACY_VERSION, TERMS_VERSION } from '@/constants'
import { errorMessage, t } from '@/i18n'

const router = useRouter()
const email = pendingSignup.email // shown only; the API takes the email from the signup token
const firstName = ref(pendingSignup.firstName)
const lastName = ref(pendingSignup.lastName)
const birthDate = ref('')
const accountType = ref<AccountType>('USER')
const terms = ref(false)
const privacy = ref(false)
const error = ref<string | null>(null)
const busy = ref(false)
const today = new Date().toISOString().slice(0, 10)

let finished = false
onBeforeUnmount(() => {
  if (!finished) clearPendingSignup()
})

async function submit(): Promise<void> {
  const token = pendingSignup.signupToken
  if (!token) {
    await router.replace('/login')
    return
  }
  error.value = null
  busy.value = true
  try {
    const r = await authApi.socialComplete({
      signupToken: token,
      birthDate: birthDate.value,
      accountType: accountType.value,
      acceptedTermsVersion: TERMS_VERSION,
      acceptedPrivacyVersion: PRIVACY_VERSION,
      firstName: firstName.value.trim(),
      lastName: lastName.value.trim(),
    })
    if (r.result !== 'SESSION') throw new Error('unexpected result')
    finished = true
    clearPendingSignup()
    session.start(r)
    await router.replace(r.emailVerified ? '/' : '/verify-email')
  } catch (e) {
    error.value = errorMessage(e)
    if (e instanceof ApiError && e.code === 'INVALID_SIGNUP_TOKEN') clearPendingSignup()
  } finally {
    busy.value = false
  }
}
</script>

<template>
  <section class="card">
    <h1>{{ t.social.title }}</h1>
    <p>{{ t.social.intro }}</p>
    <FormAlert kind="error" :message="error" />
    <form @submit.prevent="submit">
      <p class="muted">{{ t.common.email }}: {{ email }}</p>
      <label class="field">
        <span>{{ t.common.firstName }}</span>
        <input v-model="firstName" type="text" autocomplete="given-name" maxlength="100" required />
      </label>
      <label class="field">
        <span>{{ t.common.lastName }}</span>
        <input v-model="lastName" type="text" autocomplete="family-name" maxlength="100" required />
      </label>
      <label class="field">
        <span>{{ t.common.birthDate }}</span>
        <input v-model="birthDate" type="date" :max="today" autocomplete="bday" aria-describedby="age-rule" required />
        <p id="age-rule" class="hint">{{ t.register.adultNote }}</p>
      </label>
      <AccountTypeSelect v-model="accountType" />
      <ConsentCheckboxes v-model:terms="terms" v-model:privacy="privacy" />
      <button class="btn" type="submit" :disabled="busy || !terms || !privacy">{{ t.social.submit }}</button>
    </form>
    <div class="links">
      <RouterLink to="/login">{{ t.common.back }}</RouterLink>
    </div>
  </section>
</template>
