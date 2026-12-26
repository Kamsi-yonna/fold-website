import type { Ref } from 'vue'

type Gsap = ReturnType<typeof useNuxtApp>['$motion']['gsap']

// A looping drawing. It plays only while on screen, and speeds up while its card is hovered
export const useDrawing = (root: Ref<Element | null>, build: (gsap: Gsap, select: (name: string) => Element[]) => gsap.core.Timeline) => {
  useMotion(root, ({ gsap, ScrollTrigger }, el) => {
    const loop = build(gsap, name => gsap.utils.toArray<Element>(el.querySelectorAll(name))).pause()

    ScrollTrigger.create({
      trigger: el,
      start: 'top bottom',
      end: 'bottom top',
      onToggle: ({ isActive }) => isActive
        ? loop.play()
        : loop.pause()
    })

    const card = el.closest('.ethos-card')
    const speedUp = () => gsap.to(loop, { timeScale: 2.4, duration: 0.6 })
    const slowDown = () => gsap.to(loop, { timeScale: 1, duration: 1.2 })
    card?.addEventListener('pointerenter', speedUp)
    card?.addEventListener('pointerleave', slowDown)

    return () => {
      card?.removeEventListener('pointerenter', speedUp)
      card?.removeEventListener('pointerleave', slowDown)
    }
  })
}
