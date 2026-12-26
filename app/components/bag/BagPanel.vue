<template>
  <Transition name="bag-panel">
    <div v-if="isOpen" class="bag-panel-wrapper" @keydown.esc="close">
      <div class="bag-panel-overlay" @click="close" />
      <div
        ref="panel"
        aria-labelledby="bag-panel-title"
        aria-modal="true"
        class="bag-panel"
        role="dialog"
        tabindex="-1"
        @click="closeOnSamePage"
      >
        <div class="bag-panel-top">
          <h2 id="bag-panel-title" class="heading-card">
            Your bag ({{ count }})
          </h2>
          <button class="footer-link" type="button" @click="close">
            Close
          </button>
        </div>
        <template v-if="lines.length">
          <div class="bag-panel-scroll" data-lenis-prevent>
            <BagItemList />
          </div>
          <div class="bag-panel-bottom">
            <ShippingBar />
            <div class="bag-panel-total">
              <span class="heading-card">Subtotal</span>
              <span aria-live="polite" class="heading-small">{{ formatPrice(subtotal) }}</span>
            </div>
            <NuxtLink class="btn-primary btn-full-width" to="/checkout">
              Go to checkout
            </NuxtLink>
          </div>
        </template>
        <div v-else class="bag-panel-empty">
          <div class="heading-small">
            Nothing in here yet.
          </div>
          <p class="text-body text-muted">
            Your bag is empty. The shelf is not.
          </p>
          <button class="btn-primary" type="button" @click="close">
            Keep looking
          </button>
        </div>
      </div>
    </div>
  </Transition>
</template>

<script setup lang="ts">
const { count, lines, subtotal } = useBag()
const { isOpen, close } = useBagPanel()
const route = useRoute()
const panel = ref<HTMLElement | null>(null)

watch(isOpen, () => panel.value?.focus({ preventScroll: true }), { flush: 'post' })

// A link to the page you are already on only needs to close the panel
const closeOnSamePage = (event: MouseEvent) => {
  const link = (event.target as Element).closest('a')
  if (link && link.pathname.replace(/\/$/, '') === route.path.replace(/\/$/, ''))
    close()
}

// The new page slides over it, then it is gone
watch(() => route.path, () => {
  isOpen.value = false
})
</script>
