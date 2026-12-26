let openedFrom: HTMLElement | null = null

// The bag that slides in from the right, see BagPanel.vue
export const useBagPanel = () => {
  const isOpen = useState('bagPanelOpen', () => false)
  const { $motion } = useNuxtApp()

  const open = () => {
    openedFrom = document.activeElement as HTMLElement | null
    isOpen.value = true
    $motion.lenis?.stop()
  }

  // Goes back to the button that opened it, for people who use the keyboard
  const close = async () => {
    if (!isOpen.value)
      return

    isOpen.value = false
    $motion.lenis?.start()
    await nextTick()
    openedFrom?.focus({ preventScroll: true })
  }

  return { isOpen, open, close }
}
