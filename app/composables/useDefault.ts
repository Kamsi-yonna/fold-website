const defaults = {
  meta: {
    title: 'FOLD',
    description: 'Everyday tools for people who still think better on paper. Made in small batches.'
  }
}

export const useDefault = <K extends keyof typeof defaults>(defaultName: K) => defaults[defaultName]
