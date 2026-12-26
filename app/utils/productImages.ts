import type { Product } from '~/types/product'

// The photos for the chosen color, or the product's own photos if that color has none
export const productImages = (product: Product, color?: string) => product.colors?.find(({ name }) => name === color)?.images ?? product.images
