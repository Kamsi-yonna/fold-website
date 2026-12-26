<template>
  <div class="product-gallery" :class="{ 'square-gallery': isSquare }" data-reveal="unroll">
    <div class="product-main-frame">
      <Transition name="photo">
        <img
          :key="active?.src"
          :alt="active?.alt"
          class="product-main-img"
          :height="active?.height"
          :src="active?.src"
          :width="active?.width"
        >
      </Transition>
    </div>
    <div v-if="hasThumbnails" class="product-thumbnail-list">
      <button
        v-for="(image, index) in images"
        :key="image.src"
        :aria-label="`Show photo ${index + 1}: ${image.alt}`"
        :aria-pressed="index === activeIndex"
        class="product-thumbnail"
        :class="{ 'active-thumbnail': index === activeIndex }"
        type="button"
        @click="activeIndex = index"
      >
        <img alt="" class="product-thumbnail-img" :height="image.height" :src="image.src" :width="image.width">
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { ProductImage } from '~/types/product'

const props = defineProps<{ images: ProductImage[] }>()

const activeIndex = ref(0)
const active = computed(() => props.images[activeIndex.value])
const hasThumbnails = computed(() => props.images.length > 1)
const isSquare = computed(() => props.images[0]?.width === props.images[0]?.height)

// A new color starts at its first photo
watch(() => props.images, () => {
  activeIndex.value = 0
})
</script>
