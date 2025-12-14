<script setup lang="ts">
import { computed, ref } from 'vue'
import { useCartStore } from '@/stores/cart'
import { formatMoney } from '@/utils/money'
import StatusBlock from '@/components/StatusBlock.vue'

import Button from 'primevue/button'
import Message from 'primevue/message'
import Card from 'primevue/card'

const cart = useCartStore()
const placed = ref(false)

const lines = computed(() => cart.lines)
const total = computed(() => cart.total)

function remove(productId: number) {
  cart.remove(productId)
}

function placeOrder() {
  placed.value = true
  cart.clear()
}
</script>

<template>
  <section class="space-y-6">
    <header class="ec-surface p-6">
      <div class="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 class="ec-title">Your cart</h1>
          <p class="ec-subtitle">Local cart for the demo task.</p>
        </div>

        <router-link to="/" class="text-sm font-medium text-slate-600 hover:text-slate-800">
          Continue shopping
        </router-link>
      </div>
    </header>

    <Message
      v-if="placed"
      severity="success"
      :closable="false"
      class="rounded-2xl"
    >
      <div class="font-semibold">Thanks for your purchase!</div>
      <div class="mt-1 text-sm opacity-90">Order placed successfully. (In this test task it's just a friendly message.)</div>
    </Message>

    <Card v-if="lines.length" class="rounded-2xl border border-slate-200 shadow-sm">
      <template #content>
        <ul class="divide-y divide-slate-200">
          <li v-for="l in lines" :key="l.productId" class="flex items-center gap-4 py-4">
            <div class="h-14 w-14 overflow-hidden rounded-xl bg-emerald-100/30">
              <img v-if="l.imageUrl" :src="l.imageUrl" :alt="l.name" class="h-full w-full object-cover" />
              <div v-else class="grid h-full place-items-center text-emerald-700">
                <i class="pi pi-image" />
              </div>
            </div>

            <div class="min-w-0 flex-1">
              <p class="truncate text-sm font-semibold text-slate-900">{{ l.name }}</p>
              <p class="mt-0.5 text-xs text-slate-500">
                {{ l.qty }} × {{ formatMoney(l.price) }}
              </p>
            </div>

            <div class="text-right">
              <div class="text-sm font-semibold text-slate-900">
                {{ formatMoney(l.qty * l.price) }}
              </div>
              <Button
                  variant="outlined"
                  size="small"
                severity="danger"
                label="Delete"
                  icon="pi pi-trash"
                class="mt-1 !rounded-xl"
                @click="remove(l.productId)"
              />
            </div>
          </li>
        </ul>

        <div class="mt-4 flex items-center justify-between rounded-xl bg-emerald-50 px-4 py-3">
          <p class="text-sm text-slate-600">Total</p>
          <p class="text-lg font-semibold text-slate-900">{{ formatMoney(total) }}</p>
        </div>
      </template>
    </Card>

    <StatusBlock
      v-else-if="!placed"
      title="Cart is empty"
      message="Add a product to the cart to place an order."
    />

    <div class="flex items-center justify-end">
      <Button
        label="Place order"
        severity="success"
        class="!rounded-xl"
        :disabled="lines.length === 0"
        @click="placeOrder"
      />
    </div>
  </section>
</template>
