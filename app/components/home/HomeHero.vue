<template>
  <section ref="root" class="section home-hero-section">
    <div class="container">
      <div class="home-hero-grid" data-reveal="unroll">
        <div class="home-hero-frame">
          <img
            alt="Open grid notebook lying flat on a dark drafting mat with a brass pen"
            class="home-hero-img"
            fetchpriority="high"
            height="756"
            src="/images/hero-notebook.webp"
            width="1344"
          >
        </div>
        <div class="home-hero-content">
          <div class="home-hero-top">
            <NewReleaseTag />
            <div class="text-spec text-muted">
              FLD-01
            </div>
          </div>
          <div class="home-hero-text">
            <h1 class="heading-display" data-reveal="lines">
              It lies flat.<br>That’s the point.
            </h1>
            <p class="text-lead text-muted" data-reveal="lines">
              No. 01 opens flat on page one and stays open while you write. It holds 100 GSM acid-free paper on a 5mm grid.
            </p>
          </div>
          <NuxtLink class="btn-primary" to="/products/lay-flat-grid-notebook">
            See No. 01 — $24
          </NuxtLink>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const root = ref<HTMLElement | null>(null)

useReveal(root)

// The photo settles into place, then drifts a little slower than the page
useMotion(root, ({ gsap }, el) => {
  const image = el.querySelector('.home-hero-img')

  gsap.fromTo(image, { scale: 1.35 }, { scale: 1.08, duration: 2.4 })
  gsap.fromTo(image, { yPercent: -3 }, {
    yPercent: 3,
    ease: 'none',
    scrollTrigger: {
      trigger: el,
      start: 'top top',
      end: 'bottom top',
      scrub: true
    }
  })
})
</script>
