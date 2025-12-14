import {computed, Ref, unref} from 'vue'

type ImageSource = {
    url?: string
    width?: number
    height?: number
}

type ProductLike = {
    originalImage?: ImageSource
} | null | undefined

export function useCoverImage(product: ProductLike | Ref<ProductLike>) {
    return computed(() => {
        const resolvedProduct = unref(product)
        const image = resolvedProduct?.originalImage

        if (!image?.url || !image?.width || !image?.height) return null

        return {
            url: image.url,
            ratio: image.width / image.height,
            width: image.width,
            height: image.height,
        }
    })
}
