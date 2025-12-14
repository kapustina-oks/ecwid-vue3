import { defineStore } from 'pinia'
import { computed, ref, watch } from 'vue'

export type CartLine = {
  productId: number
  name: string
  price: number
  imageUrl?: string
  qty: number
}

type CartState = {
  lines: CartLine[]
}

const STORAGE_KEY = 'ecwid_demo_cart_v1'

function load(): CartState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return { lines: [] }
    const parsed = JSON.parse(raw) as CartState
    if (!parsed?.lines || !Array.isArray(parsed.lines)) return { lines: [] }
    return { lines: parsed.lines.filter(Boolean) }
  } catch {
    return { lines: [] }
  }
}

export const useCartStore = defineStore('cart', () => {
  const state = ref<CartState>(load())

  const lines = computed(() => state.value.lines)
  const itemsCount = computed(() => state.value.lines.reduce((acc, l) => acc + l.qty, 0))
  const total = computed(() => state.value.lines.reduce((acc, l) => acc + l.qty * l.price, 0))

  function add(line: Omit<CartLine, 'qty'>, qty = 1) {
    const existing = state.value.lines.find(l => l.productId === line.productId)
    if (existing) {
      existing.qty += qty
      return
    }
    state.value.lines.unshift({ ...line, qty })
  }

  function remove(productId: number) {
    state.value.lines = state.value.lines.filter(l => l.productId !== productId)
  }

  function clear() {
    state.value.lines = []
  }

  watch(
    state,
    (val) => {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(val))
    },
    { deep: true }
  )

  return { lines, itemsCount, total, add, remove, clear }
})
