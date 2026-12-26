<template>
  <NuxtLink class="shop-card" :to="`/products/${product.slug}`">
    <div class="shop-card-frame">
      <img
        :alt="image?.alt"
        class="shop-card-img"
        :height="image?.height"
        loading="lazy"
        :src="image?.src"
        :width="image?.width"
      >
    </div>
    <div class="shop-card-content">
      <div class="shop-card-top">
        <div class="product-code">
          {{ product.code }}
        </div>
        <div class="shop-card-price">
          {{ formatPrice(product.price) }}
        </div>
      </div>
      <div class="shop-card-text">
        <h3 class="heading-card">
          {{ product.name }}
        </h3>
        <div class="text-spec text-muted">
          {{ product.spec }}
        </div>
        <div class="text-spec text-muted">
          {{ product.binding }}
        </div>
      </div>
    </div>
    <div class="shop-card-footer">
      <div class="shop-card-link-text">
        View product
      </div>
      <div aria-hidden="true" class="shop-card-arrow">
        <span>→</span>
      </div>
    </div>
  </NuxtLink>
</template>

<script setup lang="ts">
import type { Product } from '~/types/product'

const props = defineProps<{ product: Product }>()

const image = computed(() => props.product.images[0])
</script>
