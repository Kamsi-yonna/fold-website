<template>
  <section id="shop" ref="root" class="section section-grid-paper">
    <div class="container">
      <div class="home-shop-block">
        <h2 class="heading-section" data-reveal="lines">
          Everything we make fits on one shelf.
        </h2>
        <div
          ref="tabList"
          aria-label="Filter by category"
          class="filter-tab-list"
          data-reveal="wipe"
          role="group"
        >
          <button
            v-for="tab in tabs"
            :key="tab.name"
            :aria-pressed="tab.name === filter"
            class="filter-tab"
            :class="{ 'active-tab': tab.name === filter }"
            type="button"
            @click="select(tab.name)"
          >
            <span>{{ tab.name }}</span>
            <span class="filter-tab-count">{{ tab.count }}</span>
          </button>
          <span aria-hidden="true" class="filter-tab-marker" />
        </div>
        <div ref="grid" class="shop-card-grid">
          <ShopCard
            v-for="product in products"
            v-show="filter === 'All' || product.category === filter"
            :key="product.code"
            data-reveal="up"
            :product="product"
          />
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { categories, products } from '~/data/products'

const root = ref<HTMLElement | null>(null)
const tabList = ref<HTMLElement | null>(null)
const grid = ref<HTMLElement | null>(null)
const filter = useShopFilter()
const { $motion } = useNuxtApp()

const tabs = [
  { name: 'All' as const, count: products.length },
  ...categories.map(name => ({
    name,
    count: products.filter(({ category }) => category === name).length
  }))
]

useReveal(root)
useTabMarker(tabList, filter)

// Cards slide to their new place on the shelf, and the others fade out
const select = async (name: typeof filter.value) => {
  if (name === filter.value || !grid.value)
    return

  if ($motion.isReduced) {
    filter.value = name
    return
  }

  const { Flip, gsap, ScrollTrigger } = $motion
  const cards = gsap.utils.toArray<HTMLElement>(grid.value.children)

  // Finish the last change first, in case someone clicks quickly
  Flip.killFlipsOf(cards, true)
  gsap.killTweensOf([grid.value, ...cards])
  gsap.set([grid.value, ...cards], { clearProps: 'height,opacity,transform' })
  cards.forEach(card => card.removeAttribute('data-reveal'))

  const state = Flip.getState(cards)
  const oldHeight = grid.value.offsetHeight
  filter.value = name
  await nextTick()
  const newHeight = grid.value.offsetHeight

  Flip.from(state, {
    targets: cards,
    duration: 0.9,
    ease: 'power3.inOut',
    absoluteOnLeave: true,
    onEnter: entering => gsap.fromTo(entering, { opacity: 0, scale: 0.92 }, {
      opacity: 1,
      scale: 1,
      duration: 0.8,
      delay: 0.25,
      clearProps: 'opacity,transform'
    }),
    onLeave: leaving => gsap.to(leaving, { opacity: 0, scale: 0.92, duration: 0.45 })
  })
  gsap.fromTo(grid.value, { height: oldHeight }, {
    height: newHeight,
    duration: 0.9,
    ease: 'power3.inOut',
    clearProps: 'height',
    onComplete: () => { ScrollTrigger.refresh() }
  })
}
</script>
