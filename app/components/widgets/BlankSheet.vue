<template>
  <svg ref="root" aria-hidden="true" class="blank-sheet-img" height="440" viewBox="0 0 360 440" width="360">
    <defs>
      <pattern id="sheet-grid" height="24" patternUnits="userSpaceOnUse" width="24">
        <path d="M24 0V24H0" fill="none" stroke="var(--color-rule)" />
      </pattern>
    </defs>
    <path d="M0 0H360V440H0Z" fill="var(--color-accent)" stroke="var(--color-ink)" stroke-width="1.5" />
    <text class="blank-sheet-code" text-anchor="end" x="338" y="76">{{ code }}</text>
    <path :d="sheet" fill="var(--color-surface)" />
    <path :d="sheet" fill="url(#sheet-grid)" stroke="var(--color-ink)" stroke-width="1.5" />
    <path :d="corner" fill="var(--color-rule)" stroke="var(--color-ink)" stroke-linejoin="round" stroke-width="1.5" />
  </svg>
</template>

<script setup lang="ts">
defineProps<{ code: number | string }>()

const restingFold = 256
const openFold = 320

const root = ref<SVGSVGElement | null>(null)
// How much of the corner is folded over, like the page in the logo
const fold = ref(restingFold)

const sheet = computed(() => `M0 0H${360 - fold.value}L360 ${fold.value}V440H0Z`)
const corner = computed(() => `M${360 - fold.value} 0V${fold.value}H360Z`)

// The blank page folds back to show the code under it. It folds further when hovered
useMotion(root, ({ gsap }, el) => {
  const breathe = () => gsap.to(fold, {
    value: restingFold - 26,
    duration: 2.4,
    ease: 'sine.inOut',
    repeat: -1,
    yoyo: true
  })
  const foldTo = (value: number, duration: number) => gsap.to(fold, {
    value,
    duration,
    ease: 'power3.inOut',
    overwrite: true,
    onComplete: breathe
  })
  const foldOpen = () => gsap.to(fold, { value: openFold, duration: 0.9, overwrite: true })
  const foldBack = () => foldTo(restingFold, 1.1)

  gsap.from(el, { opacity: 0, y: 48 })
  fold.value = 0
  foldTo(restingFold, 1.8).delay(0.5)

  el.addEventListener('pointerenter', foldOpen)
  el.addEventListener('pointerleave', foldBack)

  return () => {
    gsap.killTweensOf(fold)
    el.removeEventListener('pointerenter', foldOpen)
    el.removeEventListener('pointerleave', foldBack)
  }
})
</script>
