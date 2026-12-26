import type { BagItem } from '~/types/bag'
import { products } from '~/data/products'

const storageKey = 'fold-bag'

const isBagItem = (item: BagItem) => products.some(({ slug }) => slug === item?.slug)
  && Number.isInteger(item.quantity) && item.quantity > 0 && item.quantity <= maxQuantity

// Remembers the bag in this browser, so it survives a refresh
export default defineNuxtPlugin((nuxtApp) => {
  const { items, isLoaded } = useBag()

  // Runs once the first page is fully awake, so it matches what the server drew
  nuxtApp.hooks.hookOnce('app:suspense:resolve', () => {
    try {
      const saved = JSON.parse(localStorage.getItem(storageKey) ?? '[]')
      if (Array.isArray(saved))
        items.value = saved.filter(isBagItem)
    }
    catch {
      // Storage is blocked or damaged, so start with an empty bag
    }

    isLoaded.value = true

    watch(items, (value) => {
      try {
        localStorage.setItem(storageKey, JSON.stringify(value))
      }
      catch {
        // The bag still works until the page is closed
      }
    }, { deep: true })
  })
})
