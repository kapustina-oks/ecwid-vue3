<script setup lang="ts">
defineProps<{
  label?: string
}>()
</script>

<template>
  <div class="ec-surface grid place-items-center gap-3 p-8">
    <div class="ec-spinner" aria-hidden="true" />
    <p class="text-sm text-slate-600">{{ label || 'Loading…' }}</p>
  </div>
</template>
