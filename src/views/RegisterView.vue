<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'
import { authApi } from '@/api/auth'
import type { AccountType } from '@/api/types'
import AccountTypeSelect from '@/components/AccountTypeSelect.vue'
import ConsentCheckboxes from '@/components/ConsentCheckboxes.vue'
import FormAlert from '@/components/FormAlert.vue'
import { session } from '@/auth/session'
import { PASSWORD_MAX, PASSWORD_MIN, PRIVACY_VERSION, TERMS_VERSION } from '@/constants'
import { errorMessage, t } from '@/i18n'

const router = useRouter()
const email = ref('')
const password = ref('')
const firstName = ref('')
const lastName = ref('')
const birthDate = ref('')
const accountType = ref<AccountType>('USER')
const terms = ref(false)
const privacy = ref(false)
const error = ref<string | null>(null)
const busy = ref(false)
const today = computed(() => new Date().toISOString().slice(0, 10))

async function submit(): Promise<void> {
  error.value = null
  busy.value = true
  const mail = email.value.trim()
  try {
    // 202 always: the API does not say whether the email already existed.
    await authApi.register({
      email: mail,
      password: password.value,
      firstName: firstName.value.trim(),
      lastName: lastName.value.trim(),
      birthDate: birthDate.value,
      accountType: accountType.value,
      acceptedTermsVersion: TERMS_VERSION,
      acceptedPrivacyVersion: PRIVACY_VERSION,
    })
  } catch (e) {
    error.value = errorMessage(e)
    busy.value = false
    return
  }
  try {
    await session.login(mail, password.value)
    await router.replace(session.isVerified.value ? '/' : '/verify-email')
  } catch {
    error.value = t.register.loginAfterFailed
  } finally {
    busy.value = false
  }
}
</script>

<template>
  <section class="card">
    <h1>{{ t.register.title }}</h1>
    <FormAlert kind="error" :message="error" />
    <form @submit.prevent="submit">
      <label class="field">
        <span>{{ t.common.firstName }}</span>
        <input v-model="firstName" type="text" autocomplete="given-name" maxlength="100" required />
      </label>
      <label class="field">
        <span>{{ t.common.lastName }}</span>
        <input v-model="lastName" type="text" autocomplete="family-name" maxlength="100" required />
      </label>
      <label class="field">
        <span>{{ t.common.email }}</span>
        <input v-model="email" type="email" autocomplete="email" required />
      </label>
      <label class="field">
        <span>{{ t.common.password }}</span>
        <input
          v-model="password"
          type="password"
          autocomplete="new-password"
          :minlength="PASSWORD_MIN"
          :maxlength="PASSWORD_MAX"
          aria-describedby="pw-rule"
          required
        />
        <p id="pw-rule" class="hint">{{ t.register.passwordRule }}</p>
      </label>
      <label class="field">
        <span>{{ t.common.birthDate }}</span>
        <input v-model="birthDate" type="date" :max="today" autocomplete="bday" aria-describedby="age-rule" required />
        <p id="age-rule" class="hint">{{ t.register.adultNote }}</p>
      </label>
      <AccountTypeSelect v-model="accountType" />
      <ConsentCheckboxes v-model:terms="terms" v-model:privacy="privacy" />
      <button class="btn" type="submit" :disabled="busy || !terms || !privacy">{{ t.register.submit }}</button>
    </form>
    <div class="links">
      <span>{{ t.register.haveAccount }} <RouterLink to="/login">{{ t.login.title }}</RouterLink></span>
    </div>
  </section>
</template>
