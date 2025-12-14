<script setup lang="ts">
import AppHeader from '@/components/AppHeader.vue'
</script>

<template>
  <div class="min-h-dvh flex flex-col justify-between">
    <AppHeader />

    <main class="mx-auto max-w-6xl px-4 py-6 w-full flex-1">
      <router-view />
    </main>

    <footer class="mx-auto max-w-6xl px-4 pb-10 text-xs text-slate-500 w-full">
      <div class="rounded-2xl border border-slate-200 bg-white/70 px-4 py-3">
        <p>Ecwid demo store</p>
        <p>Developed by Oksana Kapustina</p>
      </div>
    </footer>
  </div>
</template>
