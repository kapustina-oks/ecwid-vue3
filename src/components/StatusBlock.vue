<script setup lang="ts">
import Message from 'primevue/message'

const props = defineProps<{
  title: string
  message?: string
  kind?: 'info' | 'error'
}>()

const severity = (props.kind === 'error') ? 'error' : 'secondary'
</script>

<template>
  <Message :severity="severity" :closable="false" class="rounded-2xl">
    <div class="font-semibold">{{ title }}</div>
    <div v-if="message" class="mt-1 text-sm opacity-90">{{ message }}</div>
  </Message>
</template>
