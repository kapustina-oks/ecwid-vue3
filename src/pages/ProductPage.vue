<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { getProduct } from '@/api/ecwid'
import type { EcwidProduct } from '@/types/ecwid'
import { formatMoney } from '@/utils/money'
import StatusBlock from '@/components/StatusBlock.vue'
import LoaderBlock from '@/components/LoaderBlock.vue'
import { useCartStore } from '@/stores/cart'
import {useCoverImage} from "@/composables/useCoverImage";

import Button from 'primevue/button'
import Tag from 'primevue/tag'
import Card from 'primevue/card'

const route = useRoute()
const cart = useCartStore()

const productId = computed(() => Number(route.params.productId))
const product = ref<EcwidProduct | null>(null)
const loading = ref(true)
const error = ref<string | null>(null)

const coverImage = useCoverImage(product)

function buy() {
  const p = product.value
  if (!p) return
  cart.add({
    productId: p.id,
    name: p.name,
    price: p.price,
    imageUrl: p.originalImage.url || p.thumbnailUrl || p.imageUrl || p.media?.images?.[0]?.url320px,
  })
}

async function load() {
  if (!Number.isFinite(productId.value)) {
    error.value = 'Invalid product id.'
    loading.value = false
    return
  }
  loading.value = true
  error.value = null
  try {
    product.value = await getProduct(productId.value)
  } catch (e) {
    error.value = e instanceof Error ? e.message : 'Unexpected error'
  } finally {
    loading.value = false
  }
}

watch(productId, () => load())
onMounted(() => load())
</script>

<template>
  <section class="space-y-6">
    <div class="ec-surface p-5 sm:p-6">
      <div class="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p class="text-xs font-medium text-emerald-700">Product details</p>
          <h1 v-if="product" class="mt-1 text-xl font-semibold tracking-tight text-slate-900 sm:text-2xl">{{ product.name }}</h1>
          <p v-else class="mt-1 text-sm text-slate-600">A closer look before you buy.</p>
        </div>
        <router-link to="/" class="text-sm font-medium text-slate-600 hover:text-slate-800">
          ← Back to catalog
        </router-link>
      </div>
    </div>
    <LoaderBlock v-if="loading" label="Loading product details…" />
    <StatusBlock v-else-if="error" kind="error" title="Could not load product" :message="error" />

    <div v-else-if="product" class="grid gap-6 lg:grid-cols-2">
      <Card class="overflow-hidden rounded-2xl border border-slate-200 shadow-sm">
        <template #content>
          <div class="overflow-hidden rounded-xl bg-emerald-100/30">
            <img v-if="coverImage?.url"
                 :src="coverImage.url"
                 :style="{ aspectRatio: coverImage.ratio }" :alt="product.name" class="h-full w-full object-cover" />
            <div v-else class="grid h-full place-items-center text-emerald-700">
              <i class="pi pi-image text-2xl" />
            </div>
          </div>
        </template>
      </Card>

      <div class="space-y-4">
        <div class="ec-surface p-6">
          <h2 class="text-lg font-semibold tracking-tight text-slate-900">Price & purchase</h2>
          <div class="mt-3 flex flex-col flex-wrap gap-3">
            <Tag severity="success" class="self-start" :value="product.defaultDisplayedPriceFormatted || formatMoney(product.price)" />
            <Button size="small" label="Buy" severity="secondary" @click="buy" class="!rounded-xl flex-1" />
            <router-link to="/" class="text-sm font-medium text-slate-600 hover:text-slate-800">
              ← Back to catalog
            </router-link>
          </div>
        </div>

        <Card class="rounded-2xl border border-slate-200 shadow-sm">
          <template #title>
            <span class="text-base font-semibold">Description</span>
          </template>
          <template #content>
            <div class="prose prose-slate max-w-none" v-html="product.description || '<p>No description</p>'" />
          </template>
        </Card>
      </div>
    </div>
  </section>
</template>
