import type { Ref } from 'vue'

type MotionTools = ReturnType<typeof useNuxtApp>['$motion']

// Runs GSAP code for one component, and cleans up after it.
// It waits until the page can be seen, and is skipped for people who prefer less motion
export const useMotion = (
  root: Ref<Element | null>,
  setup: (tools: MotionTools, el: Element) => void | (() => void)
) => {
  const { $motion } = useNuxtApp()
  let media: gsap.MatchMedia | undefined
  let isGone = false

  onMounted(async () => {
    await $motion.whenReady()

    if (isGone || !root.value)
      return

    const el = root.value
    media = $motion.gsap.matchMedia()
    media.add('(prefers-reduced-motion: no-preference)', () => setup($motion, el), el)
  })

  onBeforeUnmount(() => {
    isGone = true
    media?.revert()
  })
}
