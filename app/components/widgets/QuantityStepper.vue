<template>
  <div :aria-label="label" class="quantity-stepper" role="group">
    <button aria-label="One less" class="quantity-stepper-btn" :disabled="quantity <= 1" type="button" @click="quantity--">
      −
    </button>
    <div aria-live="polite" class="quantity-stepper-value">
      {{ quantity }}
    </div>
    <button aria-label="One more" class="quantity-stepper-btn" :disabled="quantity >= maxQuantity" type="button" @click="quantity++">
      +
    </button>
  </div>
</template>

<script setup lang="ts">
withDefaults(defineProps<{ label?: string }>(), { label: 'Quantity' })

const quantity = defineModel<number>({ required: true })
</script>
