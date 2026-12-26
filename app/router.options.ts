import type { RouterConfig } from '@nuxt/schema'

// Lenis does the scrolling, see app/plugins/motion.client.ts
export default {
  scrollBehavior: async (to, from, savedPosition) => {
    await useNuxtApp().$motion?.settle(to, from, savedPosition?.top)
    return false as const
  }
} satisfies RouterConfig
