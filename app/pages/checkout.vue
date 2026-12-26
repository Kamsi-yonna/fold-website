<template>
  <section ref="root" class="section section-grid-paper checkout-section">
    <div class="container">
      <div v-if="isPlaced" class="checkout-message-block">
        <h1 ref="placedHeading" class="heading-display" tabindex="-1">
          Order placed.
        </h1>
        <p class="text-lead text-muted">
          If FOLD were real, we would be sewing right now. Nothing was charged, sent or saved.
        </p>
        <NuxtLink class="btn-primary" to="/#shop">
          Back to the shelf
        </NuxtLink>
      </div>
      <div v-else-if="isLoaded && !lines.length" class="checkout-message-block">
        <h1 class="heading-display">
          Nothing in here yet.
        </h1>
        <p class="text-lead text-muted">
          Your bag is empty. The shelf is not.
        </p>
        <NuxtLink class="btn-primary" to="/#shop">
          Back to the shelf
        </NuxtLink>
      </div>
      <div v-else-if="isLoaded" class="checkout-block">
        <h1 class="heading-section">
          Checkout
        </h1>
        <div class="checkout-grid">
          <div class="checkout-main">
            <CheckoutItems />
            <CheckoutForm id="checkout-form" @submit="placeOrder" />
          </div>
          <CheckoutSummary form="checkout-form" />
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
usePageMeta({ title: 'Checkout' })
useSeoMeta({ robots: 'noindex' })

const { clear, isLoaded, lines } = useBag()
const { show } = useToast()
const { $motion } = useNuxtApp()

const root = ref<HTMLElement | null>(null)
const placedHeading = ref<HTMLElement | null>(null)
const isPlaced = ref(false)

// A placeholder. Nothing is paid, sent or saved
const placeOrder = async () => {
  isPlaced.value = true
  clear()
  show('Order placed', 'Nothing ships. FOLD is a portfolio project.')
  await nextTick()
  $motion.lenis?.resize()
  $motion.lenis?.scrollTo(0, { immediate: true, force: true })
  placedHeading.value?.focus()
}

// The page arrives in steps: what you ordered, where it goes, what it costs
useMotion(root, ({ gsap }, el) => {
  const parts = el.querySelectorAll('.checkout-card, .checkout-message-block > *')
  gsap.from(parts, {
    opacity: 0,
    y: 48,
    stagger: 0.14,
    clearProps: 'opacity,transform'
  })
})
</script>
