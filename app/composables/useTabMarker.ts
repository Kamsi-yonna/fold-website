import type { Ref } from 'vue'

// Slides the orange marker to the active tab. The list needs a .filter-tab-marker element inside it
export const useTabMarker = (list: Ref<HTMLElement | null>, active: Ref<unknown>) => {
  const { $motion } = useNuxtApp()

  const move = (duration: number) => {
    const tab = list.value?.querySelector<HTMLElement>('.active-tab')
    const marker = list.value?.querySelector('.filter-tab-marker')
    if (tab && marker) {
      $motion.gsap.to(marker, {
        x: tab.offsetLeft,
        y: tab.offsetTop,
        width: tab.offsetWidth,
        duration: $motion.isReduced ? 0 : duration,
        ease: 'power3.inOut',
        overwrite: true
      })
    }
  }

  let observer: ResizeObserver | undefined

  onMounted(() => {
    list.value?.classList.add('has-marker')
    observer = new ResizeObserver(() => move(0))
    if (list.value)
      observer.observe(list.value)
  })

  onBeforeUnmount(() => observer?.disconnect())

  watch(active, () => move(0.8), { flush: 'post' })
}
