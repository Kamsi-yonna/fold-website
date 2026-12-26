<template>
  <div class="product-info" data-reveal="unroll">
    <div class="product-title-block">
      <div class="product-title-top">
        <div class="product-code">
          {{ product.code }}
        </div>
        <NewReleaseTag v-if="product.isNewRelease" />
      </div>
      <h1 class="heading-section" data-reveal="lines">
        {{ product.name }}
      </h1>
      <div class="heading-small">
        {{ formatPrice(product.price) }}
      </div>
    </div>
    <ProductColors v-if="product.colors" v-model="color" :colors="product.colors" />
    <div class="product-button-block">
      <div class="product-button-row">
        <QuantityStepper v-model="quantity" />
        <button class="btn-primary btn-full-width" type="button" @click="handleAdd">
          Add to bag
        </button>
      </div>
      <NuxtLink v-if="count" class="footer-link product-checkout-link" to="/checkout">
        Go to checkout ({{ count }} in your bag)
      </NuxtLink>
    </div>
    <ProductTabs :product="product" />
  </div>
</template>

<script setup lang="ts">
import type { Product } from '~/types/product'

const props = defineProps<{ product: Product }>()

const color = defineModel<string>('color')

const { add, count } = useBag()
const { open } = useBagPanel()
const quantity = ref(1)

const handleAdd = () => {
  add(props.product.slug, quantity.value, color.value)
  quantity.value = 1
  open()
}
</script>
