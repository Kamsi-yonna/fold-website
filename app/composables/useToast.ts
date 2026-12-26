interface ToastMessage {
  title: string
  text: string
}

let hideTimer: ReturnType<typeof setTimeout> | undefined

// One message at a time, shown by ToastMessage.vue in the bottom corner
export const useToast = () => {
  const toast = useState<ToastMessage | null>('toast', () => null)

  const hide = () => {
    toast.value = null
  }

  const show = (title: string, text = 'FOLD is a portfolio project.') => {
    clearTimeout(hideTimer)
    toast.value = { title, text }
    hideTimer = setTimeout(hide, 5000)
  }

  return { toast, show, hide }
}
