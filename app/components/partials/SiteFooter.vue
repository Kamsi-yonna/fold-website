<template>
  <footer ref="root" class="footer-section" :class="{ 'footer-space-top': route.name !== 'index' }">
    <div class="container">
      <div class="footer-grid" data-reveal="unroll">
        <div class="footer-brand-block">
          <NuxtLink class="footer-logo" to="/">
            <BrandMark />
            <div class="heading-small">
              FOLD
            </div>
          </NuxtLink>
          <p class="text-body text-muted">
            Everyday tools for people who still think better on paper. Made in small batches.
          </p>
        </div>
        <div class="footer-link-block">
          <div class="text-label text-muted">
            Site
          </div>
          <div class="footer-link-list">
            <NuxtLink v-for="link in siteLinks" :key="link.label" class="footer-link" :to="link.to">
              {{ link.label }}
            </NuxtLink>
          </div>
        </div>
        <NewsletterForm />
        <div class="footer-link-block">
          <div class="text-label text-muted">
            Elsewhere
          </div>
          <div class="footer-link-list">
            <button
              v-for="name in socialNames"
              :key="name"
              class="footer-link"
              type="button"
              @click="show(`No ${name} account here`)"
            >
              {{ name }}
            </button>
          </div>
        </div>
      </div>
      <div class="footer-bottom-row">
        <div class="text-small text-muted">
          © 2026 FOLD Paper Goods
        </div>
        <div class="text-small text-muted">
          A portfolio project, designed and built by
          <a class="footer-link footer-credit-link" :href="madeBy.url" rel="noopener" target="_blank">{{ madeBy.name }}</a>
        </div>
        <div class="text-small text-muted">
          Batch 04
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
import { madeBy, siteLinks, socialNames } from '~/data/links'

const root = ref<HTMLElement | null>(null)
const route = useRoute()
const { show } = useToast()

useReveal(root)
</script>
