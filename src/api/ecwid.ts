import type {
  EcwidCategoriesResponse,
  EcwidProductsResponse,
  EcwidProduct,
} from '@/types/ecwid'

const STORE_ID = import.meta.env.VITE_ECWID_STORE_ID || '108362264'
const TOKEN = import.meta.env.VITE_ECWID_PUBLIC_TOKEN || 'public_RiNvjTVVzKLhFNWyzR5fNY68u1GMHLEs'
const API = `https://app.ecwid.com/api/v3/${STORE_ID}`

type Query = Record<string, string | number | boolean | undefined | null>

function qs(params: Query): string {
  const s = new URLSearchParams()
  for (const [k, v] of Object.entries(params)) {
    if (v === undefined || v === null || v === '') continue
    s.set(k, String(v))
  }
  const out = s.toString()
  return out ? `?${out}` : ''
}

async function http<T>(path: string, params: Query = {}): Promise<T> {
  const url = `${API}${path}${qs({ ...params, token: TOKEN })}`
  const res = await fetch(url)
  if (!res.ok) {
    const body = await res.text().catch(() => '')
    throw new Error(`Ecwid API ${res.status} ${res.statusText}${body ? `: ${body}` : ''}`)
  }
  return (await res.json()) as T
}

export async function getCategories(parentId?: number) {
  return http<EcwidCategoriesResponse>('/categories', {
    parent: parentId ?? 0,
    limit: 100,
  })
}

export async function getProductsByCategory(categoryId?: number) {
  return http<EcwidProductsResponse>('/products', {
    category: categoryId ?? undefined,
    limit: 60,
  })
}

export async function getProduct(productId: number) {
  return http<EcwidProduct>(`/products/${productId}`)
}
