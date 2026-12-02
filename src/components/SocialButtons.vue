<script setup lang="ts">
import { ref } from 'vue'
import AppleSignInButton from './AppleSignInButton.vue'
import FormAlert from './FormAlert.vue'
import GoogleSignInButton from './GoogleSignInButton.vue'
import { t } from '@/i18n'

const error = ref<string | null>(null)
</script>

<template>
  <div class="divider">{{ t.common.or }}</div>
  <FormAlert kind="error" :message="error" />
  <div class="social">
    <GoogleSignInButton @error="error = $event" />
    <AppleSignInButton @error="error = $event" />
  </div>
</template>
