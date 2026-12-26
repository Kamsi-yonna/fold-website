<template>
  <header class="navbar">
    <div class="announcement-bar">
      <div class="text-small">
        Free shipping on orders over $40 — Batch 04 now open
      </div>
    </div>
    <div class="navbar-container">
      <NuxtLink class="navbar-logo" to="/">
        <BrandMark />
        <div class="heading-small">
          FOLD
        </div>
      </NuxtLink>
      <nav id="site-menu" aria-label="Main" class="nav-menu" :class="{ 'menu-open': isMenuOpen }">
        <NuxtLink
          v-for="link in siteLinks"
          :key="link.label"
          class="nav-link"
          :to="link.to"
          @click="isMenuOpen = false"
        >
          {{ link.label }}
        </NuxtLink>
      </nav>
      <button aria-haspopup="dialog" :aria-label="`Bag, ${count} items`" class="nav-bag-link" type="button" @click="open">
        <span>Bag</span>
        <span ref="countText" class="nav-bag-count">{{ count }}</span>
      </button>
      <button
        aria-controls="site-menu"
        :aria-expanded="isMenuOpen"
        class="nav-menu-btn"
        type="button"
        @click="isMenuOpen = !isMenuOpen"
      >
        {{ isMenuOpen ? 'Close' : 'Menu' }}
      </button>
    </div>
  </header>
</template>

<script setup lang="ts">
import { siteLinks } from '~/data/links'

const { count } = useBag()
const { open } = useBagPanel()
const { $motion } = useNuxtApp()
const countText = ref<HTMLElement | null>(null)
const route = useRoute()
const isMenuOpen = ref(false)

// The number drops in, orange first, when the bag changes
watch(count, () => {
  if ($motion && !$motion.isReduced) {
    $motion.gsap.fromTo(countText.value, { y: -14, color: '#e04f26' }, {
      y: 0,
      color: '#1a1a18',
      duration: 0.9,
      ease: 'bounce.out'
    })
  }
}, { flush: 'post' })

watch(() => route.fullPath, () => {
  isMenuOpen.value = false
})
</script>
