<template>
  <div
    ref="cursor"
    aria-hidden="true"
    class="cursor-dot"
    :class="{ 'cursor-shown': isShown, 'cursor-on-link': isOnLink, 'cursor-pressed': isPressed }"
  >
    <span class="cursor-dot-ring" />
    <span class="cursor-dot-ring second-ring" />
    <span class="cursor-dot-core" />
  </div>
</template>

<script setup lang="ts">
const clickable = 'a, button:not(:disabled), label, summary, [role="button"]'
const typing = 'input, textarea, select'

const cursor = ref<HTMLElement | null>(null)
const isShown = ref(false)
const isOnLink = ref(false)
const isPressed = ref(false)
const { $motion } = useNuxtApp()

let cleanUp = () => {}

onMounted(() => {
  // Touch screens keep their normal behaviour
  if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches || !cursor.value)
    return

  const { gsap, isReduced } = $motion
  const events = new AbortController()
  const options = { signal: events.signal, passive: true }
  const duration = isReduced ? 0 : 0.22
  const moveX = gsap.quickTo(cursor.value, 'x', { duration, ease: 'power3' })
  const moveY = gsap.quickTo(cursor.value, 'y', { duration, ease: 'power3' })
  let x = -100
  let y = -100

  // Looks at what is under the dot, also when the page scrolls beneath it
  const look = () => {
    const under = document.elementFromPoint(x, y)
    isOnLink.value = !!under?.closest(clickable)
    isShown.value = !!under && !under.closest(typing)
  }

  window.addEventListener('pointermove', (event) => {
    if (event.pointerType !== 'mouse')
      return

    if (x < 0)
      gsap.set(cursor.value, { x: event.clientX, y: event.clientY })

    x = event.clientX
    y = event.clientY
    moveX(x)
    moveY(y)
    document.documentElement.classList.add('has-cursor')
    look()
  }, options)
  window.addEventListener('scroll', look, options)
  window.addEventListener('pointerdown', () => {
    isPressed.value = true
  }, options)
  window.addEventListener('pointerup', () => {
    isPressed.value = false
    requestAnimationFrame(look)
  }, options)
  document.documentElement.addEventListener('mouseleave', () => {
    isShown.value = false
  }, options)

  cleanUp = () => {
    events.abort()
    document.documentElement.classList.remove('has-cursor')
  }
})

onBeforeUnmount(() => cleanUp())
</script>
