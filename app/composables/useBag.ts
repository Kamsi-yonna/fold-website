import type { BagItem } from '~/types/bag'
import { products } from '~/data/products'

export const maxQuantity = 20
export const freeShippingOver = 40
const shippingFee = 5

// A placeholder bag. It is kept in this browser only, and nothing can be bought
export const useBag = () => {
  const items = useState<BagItem[]>('bagItems', () => [])
  // False until the saved bag has been read, so the checkout never flashes an empty bag
  const isLoaded = useState('bagLoaded', () => false)

  const find = (slug: string, color?: string) => items.value.find(item => item.slug === slug && item.color === color)

  const add = (slug: string, quantity: number, color?: string) => {
    const item = find(slug, color)

    if (item)
      item.quantity = Math.min(item.quantity + quantity, maxQuantity)
    else
      items.value.push({ slug, quantity, color })
  }

  const remove = (slug: string, color?: string) => {
    items.value = items.value.filter(item => item.slug !== slug || item.color !== color)
  }

  const clear = () => {
    items.value = []
  }

  // Each bag item together with its product
  const lines = computed(() => items.value.flatMap((item) => {
    const product = products.find(({ slug }) => slug === item.slug)
    return product
      ? [
          {
            item,
            product,
            image: productImages(product, item.color)[0],
            total: product.price * item.quantity
          }
        ]
      : []
  }))

  const count = computed(() => items.value.reduce((sum, { quantity }) => sum + quantity, 0))
  const subtotal = computed(() => lines.value.reduce((sum, { total }) => sum + total, 0))
  const shipping = computed(() => subtotal.value > freeShippingOver || !subtotal.value
    ? 0
    : shippingFee)
  const total = computed(() => subtotal.value + shipping.value)

  return {
    items,
    isLoaded,
    lines,
    count,
    subtotal,
    shipping,
    total,
    add,
    remove,
    clear
  }
}
