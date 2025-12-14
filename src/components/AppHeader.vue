<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { useCartStore } from '@/stores/cart'

import Button from 'primevue/button'
import Badge from 'primevue/badge'

const cart = useCartStore()
const route = useRoute()

const title = computed(() => {
  if (route.name === 'cart') return 'Shopping cart'
  if (route.name === 'product') return 'Product'
  return 'Catalog'
})
</script>

<template>
  <header class="sticky top-0 z-10 border-b border-slate-200 from-emerald-50 via-white bg-white">
    <div class="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
      <div class="flex items-center gap-3">
        <RouterLink to="/" class="flex items-center gap-2">
          <div class="grid h-9 w-9 place-items-center rounded-xl bg-emerald-600 text-white shadow-sm">
            <i class="pi pi-bolt text-sm" />
          </div>
          <div class="leading-tight">
            <div class="text-sm font-semibold tracking-tight text-slate-900">Ecwid demo</div>
            <div class="text-xs text-slate-500">{{ title }}</div>
          </div>
        </RouterLink>
      </div>

      <RouterLink to="/cart" class="no-underline">
        <Button
          severity="secondary"
          outlined
          class="relative"
          aria-label="Open cart"
        >
          <i class="pi pi-shopping-cart mr-2" />
          <span class="hidden sm:inline">Cart</span>
          <Badge :value="cart.itemsCount" severity="success" class="ml-2" />
        </Button>
      </RouterLink>
    </div>
  </header>
</template>
