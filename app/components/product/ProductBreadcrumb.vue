<template>
  <nav aria-label="Breadcrumb" class="product-breadcrumb">
    <NuxtLink to="/#shop" @click="filter = 'All'">
      Shop
    </NuxtLink>
    <span aria-hidden="true">/</span>
    <NuxtLink to="/#shop" @click="filter = product.category">
      {{ product.category }}
    </NuxtLink>
    <span aria-hidden="true">/</span>
    <span aria-current="page">{{ product.name }}</span>
  </nav>
</template>

<script setup lang="ts">
import type { Product } from '~/types/product'

defineProps<{ product: Product }>()

const filter = useShopFilter()
</script>
