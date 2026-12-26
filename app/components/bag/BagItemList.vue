<template>
  <TransitionGroup class="bag-item-list" name="bag-item" tag="ul">
    <li v-for="{ item, product, image, total } in lines" :key="`${item.slug}-${item.color}`" class="bag-item">
      <NuxtLink class="bag-item-frame" :to="`/products/${product.slug}`">
        <img
          :alt="image?.alt"
          class="bag-item-img"
          :height="image?.height"
          :src="image?.src"
          :width="image?.width"
        >
      </NuxtLink>
      <div class="bag-item-text">
        <NuxtLink class="heading-card bag-item-name" :to="`/products/${product.slug}`">
          {{ product.name }}
        </NuxtLink>
        <div class="text-spec text-muted">
          {{ product.code }}{{ item.color ? ` · ${item.color} cover` : '' }} · {{ formatPrice(product.price) }} each
        </div>
        <div class="bag-item-actions">
          <QuantityStepper v-model="item.quantity" class="bag-item-stepper" :label="`Quantity of ${product.name}`" />
          <button
            :aria-label="`Remove ${product.name}`"
            class="footer-link text-small"
            type="button"
            @click="remove(item.slug, item.color)"
          >
            Remove
          </button>
        </div>
      </div>
      <div class="shop-card-price">
        {{ formatPrice(total) }}
      </div>
    </li>
  </TransitionGroup>
</template>

<script setup lang="ts">
const { lines, remove } = useBag()
</script>
