<template>
  <div class="product-color-block">
    <div class="product-color-label">
      <div class="text-label text-muted">
        Cover board
      </div>
      <div class="text-label">
        {{ selected }}
      </div>
    </div>
    <div aria-label="Cover board" class="product-color-list" role="group">
      <button
        v-for="color in colors"
        :key="color.name"
        :aria-label="color.name"
        :aria-pressed="color.name === selected"
        class="product-color-swatch"
        :class="[color.swatchClass, { 'active-swatch': color.name === selected }]"
        type="button"
        @click="selected = color.name"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import type { ProductColor } from '~/types/product'

defineProps<{ colors: ProductColor[] }>()

const selected = defineModel<string>()
</script>
