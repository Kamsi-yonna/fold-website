import type { RouteLocationNormalized } from 'vue-router'
import gsap from 'gsap'
import { Flip } from 'gsap/Flip'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'
import Lenis from 'lenis'
import { START_LOCATION } from 'vue-router'

// A promise that is opened from outside, so animations can wait for something
const createGate = () => {
  let open = () => {}
  const opened = new Promise<void>((resolve) => {
    open = resolve
  })
  return { open, opened }
}

// Lenis, GSAP and the sheet of graph paper that slides over between pages
export default defineNuxtPlugin((nuxtApp) => {
  gsap.registerPlugin(Flip, ScrollTrigger, SplitText)
  gsap.defaults({ duration: 1.1, ease: 'power3.out' })

  const isReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const router = useRouter()

  // Slow scroll. A lower lerp is slower and heavier
  const lenis = isReduced
    ? null
    : new Lenis({ lerp: 0.06, wheelMultiplier: 0.85 })

  if (lenis) {
    lenis.on('scroll', ScrollTrigger.update)
    gsap.ticker.add(time => lenis.raf(time * 1000))
    gsap.ticker.lagSmoothing(0)
  }

  let ready = createGate() // the page can be seen, so its animations may start
  let loaded = createGate() // the new page is in place
  let covered: Promise<unknown> = Promise.resolve()

  const coverPage = () => {
    if (isReduced)
      return Promise.resolve()

    lenis?.stop()
    return gsap.fromTo('.page-curtain', { yPercent: 100, visibility: 'visible' }, {
      yPercent: 0,
      duration: 0.7,
      ease: 'power3.inOut',
      overwrite: true
    })
  }

  const uncoverPage = () => {
    ready.open()
    lenis?.start()

    // The curtain is not there yet when the site opens on an error
    if (!isReduced && document.querySelector('.page-curtain')) {
      gsap.to('.page-curtain', {
        yPercent: -100,
        duration: 0.8,
        ease: 'power3.inOut',
        overwrite: true,
        onComplete: () => { gsap.set('.page-curtain', { visibility: 'hidden' }) }
      })
    }
  }

  const scrollToTarget = (hash: string, savedTop: number | undefined, isInstant: boolean) => {
    const target = hash
      ? document.getElementById(hash.slice(1))
      : null
    const margin = target
      ? Number.parseFloat(getComputedStyle(target).scrollMarginTop) || 0
      : 0
    const top = savedTop ?? (target
      ? target.getBoundingClientRect().top + window.scrollY - margin
      : 0)

    if (lenis) {
      lenis.resize()
      lenis.scrollTo(top, { immediate: isInstant, force: true, duration: 1.8 })
    }
    else {
      window.scrollTo(0, top)
    }
  }

  // Called by app/router.options.ts after every move
  const settle = async (to: RouteLocationNormalized, from: RouteLocationNormalized, savedTop?: number) => {
    if (from === START_LOCATION)
      return

    if (to.path === from.path) {
      scrollToTarget(to.hash, savedTop, savedTop !== undefined)
      return
    }

    await loaded.opened
    await nextTick()
    scrollToTarget(to.hash, savedTop, true)
    ScrollTrigger.refresh()
    uncoverPage()
  }

  router.beforeEach((to, from) => {
    if (from === START_LOCATION || to.path === from.path)
      return

    ready = createGate()
    loaded = createGate()
    covered = Promise.resolve(coverPage())

    // Never leave the page covered if something goes wrong
    setTimeout(loaded.open, 4000)
  })

  router.beforeResolve(async (to, from) => {
    if (to.path !== from.path)
      await covered
  })

  nuxtApp.hook('page:finish', () => loaded.open())
  nuxtApp.hook('app:error', () => {
    loaded.open()
    uncoverPage()
  })

  nuxtApp.hooks.hookOnce('app:suspense:resolve', async () => {
    await document.fonts.ready
    document.documentElement.dataset.motion = 'ready'
    ready.open()

    // When the page gets longer or shorter, work out again where each reveal starts
    let resizeTimer: ReturnType<typeof setTimeout> | undefined
    new ResizeObserver(() => {
      clearTimeout(resizeTimer)
      resizeTimer = setTimeout(() => ScrollTrigger.refresh(), 200)
    }).observe(document.body)
  })

  return {
    provide: {
      motion: {
        gsap,
        Flip,
        ScrollTrigger,
        SplitText,
        lenis,
        isReduced,
        settle,
        whenReady: () => ready.opened
      }
    }
  }
})
