<template>
  <section ref="root" class="section product-more-section">
    <div class="container">
      <div class="product-more-block">
        <div class="product-more-top">
          <h2 class="heading-section" data-reveal="lines">
            More from the shelf.
          </h2>
          <NuxtLink class="footer-link" to="/#shop" @click="filter = 'All'">
            See all {{ products.length }}
          </NuxtLink>
        </div>
        <div class="shop-card-grid product-more-grid">
          <ShopCard v-for="item in others" :key="item.code" data-reveal="up" :product="item" />
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import type { Product } from '~/types/product'
import { products } from '~/data/products'

const props = defineProps<{ product: Product }>()

const root = ref<HTMLElement | null>(null)
const filter = useShopFilter()

// The next three on the shelf, starting again from the first after the last
const others = computed(() => {
  const place = products.findIndex(({ slug }) => slug === props.product.slug)
  return [
    ...products.slice(place + 1),
    ...products.slice(0, place)
  ].slice(0, 3)
})

useReveal(root)
</script>
