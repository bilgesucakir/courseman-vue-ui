<script setup lang="ts">
import type { AccountType } from '@/api/types'
import { t } from '@/i18n'

const model = defineModel<AccountType>({ required: true })
</script>

<template>
  <label class="field">
    <span>{{ t.common.accountType }}</span>
    <select v-model="model" required>
      <option value="USER">{{ t.common.typeUser }}</option>
      <option value="PROVIDER_MANAGER">{{ t.common.typeProvider }}</option>
    </select>
  </label>
</template>
