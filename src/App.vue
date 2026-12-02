<script setup lang="ts">
import { watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { session } from '@/auth/session'
import { t } from '@/i18n'

const router = useRouter()
const route = useRoute()

// If the session ends anywhere (failed refresh, revoke-all), leave protected pages.
watch(
  () => session.state.accountId,
  (id) => {
    if (id === null && !route.meta.guestOnly) void router.replace('/login')
  },
)
</script>

<template>
  <a class="skip-link" href="#main">Ana içeriğe geç</a>
  <header class="site-header">
    <span class="brand">{{ t.appName }}</span>
  </header>
  <main id="main" class="site-main">
    <RouterView />
  </main>
</template>
