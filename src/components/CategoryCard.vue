<script setup lang="ts">
import type { EcwidCategory } from '@/types/ecwid'
import Card from 'primevue/card'

defineProps<{ category: EcwidCategory }>()
</script>

<template>
  <Card class="overflow-hidden rounded-2xl border border-slate-200 shadow-sm transition hover:shadow-md">
    <template #header>
      <div class="aspect-[16/9] w-full bg-emerald-100/40">
        <img
          v-if="category.imageUrl"
          :src="category.imageUrl"
          :alt="category.name"
          class="h-full w-full object-cover"
          loading="lazy"
        />
        <div v-else class="grid h-full place-items-center text-emerald-700">
          <i class="pi pi-folder text-2xl" />
        </div>
      </div>
    </template>

    <template #title>
      <div class="flex items-center justify-between gap-3">
        <span class="text-sm font-semibold text-slate-900">{{ category.name }}</span>
        <span class="text-xs text-slate-500">Category</span>
      </div>
    </template>
  </Card>
</template>
