export type EcwidImage = {
  url?: string
  url160px?: string
  url320px?: string
  url640px?: string
  urlThumbnail?: string
}

export type EcwidCategory = {
  id: number
  parentId: number
  name: string
  description?: string
  imageUrl?: string
}

export type EcwidProduct = {
  id: number
  name: string
  description?: string
  price: number
  defaultDisplayedPrice?: number
  defaultDisplayedPriceFormatted?: string
  thumbnailUrl?: string
  imageUrl?: string
  media?: {
    images?: EcwidImage[]
  }
  originalImage: {
      url: string
      height: number
      width: number
  }
}

export type EcwidCategoriesResponse = {
  total: number
  count: number
  offset: number
  limit: number
  items: EcwidCategory[]
}

export type EcwidProductsResponse = {
  total: number
  count: number
  offset: number
  limit: number
  items: EcwidProduct[]
}
