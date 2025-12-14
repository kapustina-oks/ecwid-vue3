<script setup lang="ts">
import type { EcwidProduct } from '@/types/ecwid'
import { formatMoney } from '@/utils/money'
import { useCartStore } from '@/stores/cart'
import {useCoverImage} from "@/composables/useCoverImage";

import Card from 'primevue/card'
import Button from 'primevue/button'
import Tag from 'primevue/tag'


const props = defineProps<{ product: EcwidProduct }>()
const cart = useCartStore()

const coverImage = useCoverImage(props.product)

function buy() {
  cart.add({
    productId: props.product.id,
    name: props.product.name,
    price: props.product.price,
    imageUrl: coverImage.value?.url,
  })
}
</script>

<template>
  <Card class="h-full overflow-hidden rounded-2xl border border-slate-200 shadow-sm transition hover:shadow-md">
    <template #header>
      <div class="w-full bg-emerald-100/30">
        <div
            v-if="coverImage"
            class="w-full overflow-hidden"
            :style="{ aspectRatio: coverImage.ratio }"
        >
          <img
              :src="coverImage.url"
              :alt="product.name"
              class="h-full w-full object-cover"
              loading="lazy"
          />
        </div>
        <div v-else class="grid h-full place-items-center text-emerald-700">
          <i class="pi pi-image text-2xl" />
        </div>
      </div>
    </template>

    <template #title>
      <div class="flex items-start justify-between gap-2">
        <h3 class="line-clamp-2 text-sm font-semibold text-slate-900">{{ product.name }}</h3>
        <Tag severity="success" class="whitespace-nowrap" :value="product.defaultDisplayedPriceFormatted || formatMoney(product.price)" />
      </div>
    </template>

    <template #footer>
      <Button
          size="small"
          severity="secondary"
          label="Buy"
          class="!rounded-xl w-full"
          @click.stop.prevent="buy"
      />
    </template>
  </Card>
</template>
