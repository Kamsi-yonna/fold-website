<template>
  <svg ref="root" aria-hidden="true" class="ethos-card-img" fill="none" height="144" viewBox="0 0 384 144" width="384">
    <defs>
      <clipPath :id="clipId">
        <path d="M36 58H336V110H36Z" />
      </clipPath>
    </defs>
    <g :clip-path="`url(#${clipId})`">
      <path class="cover-thread" :d="thread" stroke="var(--color-accent)" stroke-width="1.6" />
    </g>
    <path d="M36 58H336V110H36Z" stroke="var(--color-ink)" stroke-width="1.5" />
    <path d="M36 50H336V58H36ZM36 110H336V118H36Z" fill="var(--color-ink)" />
    <path d="M356 50V118M350 50H362M350 118H362" stroke="var(--color-ink)" stroke-width="1.5" />
  </svg>
</template>

<script setup lang="ts">
const root = ref<SVGSVGElement | null>(null)
const clipId = `cover-${useId()}`

// Each line bends like the thread of a screw. Moving them along by exactly one gap looks like turning
const gap = 14
const thread = Array.from({ length: 25 }, (_, index) => `M${index * gap} 110c9 0 9-52 18-52`).join('')

useDrawing(root, (gsap, select) => gsap.timeline({ repeat: -1 })
  .fromTo(select('.cover-thread'), { x: 0 }, { x: gap, duration: 1.1, ease: 'none' }))
</script>
