<template>
  <div class="checkout-card checkout-summary">
    <h2 class="heading-card checkout-card-title">
      Summary
    </h2>
    <div class="checkout-summary-list">
      <div v-for="row in rows" :key="row.label" class="checkout-summary-row">
        <span class="text-muted">{{ row.label }}</span>
        <span>{{ row.value }}</span>
      </div>
      <ShippingBar />
    </div>
    <div class="checkout-summary-total">
      <span class="heading-card">Total</span>
      <span aria-live="polite" class="heading-small">{{ formatPrice(total) }}</span>
    </div>
    <div class="checkout-summary-action">
      <button class="btn-primary btn-full-width" :form="form" type="submit">
        Place order
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
defineProps<{ form: string }>()

const { count, shipping, subtotal, total } = useBag()

const rows = computed(() => [
  {
    label: count.value === 1
      ? '1 item'
      : `${count.value} items`,
    value: formatPrice(subtotal.value)
  },
  {
    label: 'Shipping',
    value: shipping.value
      ? formatPrice(shipping.value)
      : 'Free'
  }
])
</script>
