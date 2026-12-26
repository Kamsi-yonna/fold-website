<template>
  <div>
    <section ref="root" class="section section-grid-paper product-section">
      <div class="container">
        <ProductBreadcrumb :product="product" />
        <div class="product-grid">
          <ProductGallery :images="images" />
          <ProductInfo v-model:color="color" :product="product" />
        </div>
      </div>
    </section>
    <ProductMore :product="product" />
  </div>
</template>

<script setup lang="ts">
import { products } from '~/data/products'

// Start fresh when moving from one product to another
definePageMeta({
  key: route => route.path
})

const route = useRoute()
const found = products.find(({ slug }) => slug === route.params.slug)

if (!found)
  throw createError({ statusCode: 404, statusMessage: 'Product not found', fatal: true })

const product = found
const root = ref<HTMLElement | null>(null)
const color = ref(product.colors?.[0]?.name)
const images = computed(() => productImages(product, color.value))

useReveal(root)

usePageMeta({ title: product.name, description: product.description })
</script>
