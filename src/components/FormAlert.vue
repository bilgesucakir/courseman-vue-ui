<script setup lang="ts">
defineProps<{ kind: 'error' | 'ok'; message: string | null }>()
</script>

<template>
  <div v-if="message" :class="['alert', kind]" :role="kind === 'error' ? 'alert' : 'status'">
    {{ message }}
  </div>
</template>
