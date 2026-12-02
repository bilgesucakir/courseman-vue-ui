<script setup lang="ts">
import { t } from '@/i18n'

const terms = defineModel<boolean>('terms', { required: true })
const privacy = defineModel<boolean>('privacy', { required: true })
</script>

<template>
  <label class="check">
    <input v-model="terms" type="checkbox" required />
    <span>{{ t.register.acceptTerms }}</span>
  </label>
  <label class="check">
    <input v-model="privacy" type="checkbox" required />
    <span>{{ t.register.acceptPrivacy }}</span>
  </label>
</template>
