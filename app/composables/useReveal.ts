import type { Ref } from 'vue'

// Reveals every element inside root that has a data-reveal attribute, once, as it scrolls into view:
//   data-reveal="lines"   text rises line by line
//   data-reveal="up"      fades in while rising
//   data-reveal="wipe"    opens from left to right
//   data-reveal="unroll"  opens from top to bottom
export const useReveal = (root: Ref<Element | null>) => {
  useMotion(root, ({ gsap, ScrollTrigger, SplitText }, el) => {
    // An element starts when its top is 88% of the way down the window. The number is kept inside the page,
    // so the first and last elements are always reached
    const startOf = (target: Element) => {
      const top = target.getBoundingClientRect().top + window.scrollY - window.innerHeight * 0.88
      return Math.max(-1, Math.min(top, ScrollTrigger.maxScroll(window) - 1))
    }

    const show = (target: Element) => target.removeAttribute('data-reveal')

    const revealLines = (target: Element) => {
      show(target)
      const split = SplitText.create(target, {
        type: 'lines',
        mask: 'lines',
        linesClass: 'reveal-line',
        aria: 'none'
      })
      gsap.from(split.lines, {
        yPercent: 115,
        duration: 1.3,
        stagger: 0.12,
        ease: 'power4.out',
        onComplete: () => split.revert()
      })
    }

    const revealClip = (target: Element, from: string) => {
      show(target)
      gsap.fromTo(target, { clipPath: from }, {
        clipPath: 'inset(0% 0% 0% 0%)',
        duration: 1.4,
        ease: 'power3.inOut',
        clearProps: 'clipPath'
      })
    }

    const targets = (kind: string) => gsap.utils.toArray<Element>(el.querySelectorAll(`[data-reveal="${kind}"]`))

    const onView = (kind: string, reveal: (target: Element) => void) => {
      targets(kind).forEach((target) => {
        ScrollTrigger.create({
          trigger: target,
          start: () => startOf(target),
          once: true,
          onEnter: () => reveal(target)
        })
      })
    }

    onView('lines', revealLines)
    onView('wipe', target => revealClip(target, 'inset(0% 100% 0% 0%)'))
    onView('unroll', target => revealClip(target, 'inset(0% 0% 100% 0%)'))

    ScrollTrigger.batch(targets('up'), {
      start: self => startOf(self.trigger!),
      once: true,
      onEnter: (batch) => {
        batch.forEach(show)
        gsap.fromTo(batch, { opacity: 0, y: 48 }, {
          opacity: 1,
          y: 0,
          stagger: 0.12,
          clearProps: 'opacity,transform'
        })
      }
    })
  })
}
