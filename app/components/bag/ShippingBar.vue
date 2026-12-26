<template>
  <div class="shipping-bar-block">
    <div class="shipping-bar-track">
      <div class="shipping-bar" :style="{ transform: `scaleX(${progress})` }" />
    </div>
    <div class="text-small text-muted">
      {{ shipping ? `Shipping is free on orders over ${formatPrice(freeShippingOver)}.` : 'Your order ships free.' }}
    </div>
  </div>
</template>

<script setup lang="ts">
const { shipping, subtotal } = useBag()

const progress = computed(() => Math.min(subtotal.value / freeShippingOver, 1))
</script>
