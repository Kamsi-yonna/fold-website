<template>
  <svg ref="root" aria-hidden="true" class="ethos-card-img" fill="none" height="144" viewBox="0 0 384 144" width="384">
    <path d="M34 68H284V80H34Z" stroke="var(--color-ink)" stroke-width="1.5" />
    <rect class="paper-line" fill="var(--color-ink)" height="2.5" width="186" x="66" y="66" />
    <path class="paper-ink" d="M112 68C112 56 124 48 140 48S168 56 168 68Z" fill="var(--color-ink)" />
    <path d="M34 94H284M34 100H284M34 106H284" stroke="var(--color-rule)" stroke-width="1.5" />
    <path d="M304 68H350M304 80H350M333 42V66M333 106V82M328 59L333 67L338 59M328 89L333 81L338 89" stroke="var(--color-ink)" stroke-width="1.5" />
  </svg>
</template>

<script setup lang="ts">
const root = ref<SVGSVGElement | null>(null)

// The drop of ink travels across the sheet and leaves a line behind it, then goes back
useDrawing(root, (gsap, select) => gsap.timeline({
  repeat: -1,
  repeatDelay: 0.3,
  yoyo: true,
  defaults: { duration: 3.6, ease: 'sine.inOut' }
})
  .fromTo(select('.paper-ink'), { x: -74 }, { x: 112 }, 0)
  .fromTo(select('.paper-line'), { scaleX: 0, transformOrigin: 'left center' }, { scaleX: 1 }, 0))
</script>
