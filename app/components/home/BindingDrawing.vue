<template>
  <svg ref="root" aria-hidden="true" class="ethos-card-img" fill="none" height="144" viewBox="0 0 384 144" width="384">
    <g v-for="left in [0, 66, 132, 198]" :key="left" class="binding-section" :transform="`translate(${left})`">
      <path class="binding-beep" d="M67 22V86C67 118.5 119 118.5 119 86V22" opacity="0" stroke="var(--color-accent)" stroke-width="1.6" />
      <path class="binding-beep" d="M67 22V86C67 118.5 119 118.5 119 86V22" opacity="0" stroke="var(--color-accent)" stroke-width="1.6" />
      <path class="binding-ring" d="M85 22V86C85 96 101 96 101 86V22" stroke="var(--color-muted)" stroke-width="1.1" />
      <path class="binding-ring" d="M79 22V86C79 103.5 107 103.5 107 86V22" stroke="var(--color-muted)" stroke-width="1.1" />
      <path class="binding-ring" d="M73 22V86C73 111 113 111 113 86V22" stroke="var(--color-muted)" stroke-width="1.1" />
      <path class="binding-ring" d="M67 22V86C67 118.5 119 118.5 119 86V22" stroke="var(--color-ink)" stroke-width="1.6" />
    </g>
    <path d="M93 78V122M159 78V122M225 78V122M291 78V122M92 122H292" stroke="var(--color-ink)" stroke-width="3" />
  </svg>
</template>

<script setup lang="ts">
// Change the beep here
const beepSize = 1.1 // how far the rings spread. 1 is no spread, 1.5 is a lot
const beepTime = 1.5 // seconds for one ring to spread and fade
const beepGap = 0.3 // seconds between the first ring and the second
const beepRest = 0.5 // seconds of quiet before the next beep

const root = ref<SVGSVGElement | null>(null)

// All four sections beep together: their rings light up from the inside out, then two more rings spread and fade
useDrawing(root, (gsap, select) => {
  const loop = gsap.timeline({ repeat: -1, repeatDelay: beepRest })

  // Spread evenly from the middle of each section
  gsap.set(select('.binding-beep'), { transformOrigin: '50% 50%' })

  select('.binding-section').forEach((section) => {
    loop
      .to(section.querySelectorAll('.binding-ring'), {
        stroke: '#e04f26',
        duration: 0.35,
        stagger: 0.12,
        ease: 'power1.out',
        repeat: 1,
        yoyo: true,
        repeatDelay: 0.25
      }, 0)
      .fromTo(section.querySelectorAll('.binding-beep'), { opacity: 0.9, scale: 1 }, {
        opacity: 0,
        scale: beepSize,
        duration: beepTime,
        stagger: beepGap,
        ease: 'power2.out',
        immediateRender: false
      }, 0.4)
  })

  return loop
})
</script>
