<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { getCategories, getProductsByCategory } from '@/api/ecwid'
import type { EcwidCategory, EcwidProduct } from '@/types/ecwid'
import CategoryCard from '@/components/CategoryCard.vue'
import ProductCard from '@/components/ProductCard.vue'
import StatusBlock from '@/components/StatusBlock.vue'
import LoaderBlock from '@/components/LoaderBlock.vue'

const route = useRoute()
const router = useRouter()

const categoryId = computed<number | undefined>(() => {
  const raw = route.params.categoryId
  if (!raw) return undefined
  const n = Number(raw)
  return Number.isFinite(n) ? n : undefined
})

const loading = ref(true)
const error = ref<string | null>(null)

const categories = ref<EcwidCategory[]>([])
const products = ref<EcwidProduct[]>([])

const heading = computed(() => (categoryId.value ? `Category ${categoryId.value}` : 'All categories'))
const crumbs = computed(() => {
  if (!categoryId.value) return [{ label: 'Home', to: '/' }]
  return [{ label: 'Home', to: '/' }, { label: `Category ${categoryId.value}`, to: route.fullPath }]
})

async function load() {
  loading.value = true
  error.value = null
  try {
    const [cats, prods] = await Promise.all([
      getCategories(categoryId.value),
      getProductsByCategory(categoryId.value),
    ])
    categories.value = cats.items ?? []
    products.value = prods.items ?? []
  } catch (e) {
    error.value = e instanceof Error ? e.message : 'Unexpected error'
  } finally {
    loading.value = false
  }
}

function openCategory(id: number) {
  router.push({ name: 'category', params: { categoryId: String(id) } })
}

function openProduct(id: number) {
  router.push({ name: 'product', params: { productId: String(id) } })
}

watch(categoryId, () => load())
onMounted(() => load())
</script>

<template>
  <section class="space-y-6">
    <nav class="text-sm text-slate-500">
      <ol class="flex flex-wrap items-center gap-2">
        <li v-for="c in crumbs" :key="c.to">
          <router-link class="hover:text-slate-700" :to="c.to">{{ c.label }}</router-link>
        </li>
      </ol>
    </nav>

    <div class="ec-surface p-6"><div class="flex items-end justify-between gap-4">
      <div>
        <h1 class="text-2xl font-semibold tracking-tight text-slate-900">{{ heading }}</h1>
        <p class="mt-1 text-sm text-slate-600">
          Browse categories and products. Click a card to open details.
        </p>
      </div>
    </div></div>

    <LoaderBlock v-if="loading" label="Fetching catalog from Ecwid…" />
    <StatusBlock
      v-else-if="error"
      kind="error"
      title="Could not load catalog"
      :message="error"
    />

    <template v-else>
      <div v-if="categories.length" class="ec-surface space-y-3 p-6">
        <div class="flex items-center justify-between">
          <h2 class="text-sm font-semibold text-slate-900">Categories</h2>
          <router-link v-if="categoryId" to="/" class="text-sm text-slate-600 hover:text-slate-800">
            Back to root
          </router-link>
        </div>

        <div class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <button
            v-for="cat in categories"
            :key="cat.id"
            class="text-left"
            type="button"
            @click="openCategory(cat.id)"
          >
            <CategoryCard :category="cat" />
          </button>
        </div>
      </div>

      <div class="ec-surface space-y-3 p-6">
        <div class="flex items-center justify-between">
          <h2 class="text-sm font-semibold text-slate-900">Products</h2>
          <span class="text-xs text-slate-500">{{ products.length }} shown</span>
        </div>

        <div v-if="products.length" class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <button
            v-for="p in products"
            :key="p.id"
            class="text-left"
            type="button"
            @click="openProduct(p.id)"
          >
            <ProductCard :product="p" />
          </button>
        </div>

        <StatusBlock
          v-else
          title="No products here yet"
          message="Try opening another category."
        />
      </div>
    </template>
  </section>
</template>
