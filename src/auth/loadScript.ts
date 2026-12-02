const loading = new Map<string, Promise<void>>()

/** Loads an external script once, only when a page asks for it. */
export function loadScript(src: string): Promise<void> {
  const existing = loading.get(src)
  if (existing) return existing
  const p = new Promise<void>((resolve, reject) => {
    const el = document.createElement('script')
    el.src = src
    el.async = true
    el.onload = () => resolve()
    el.onerror = () => {
      loading.delete(src)
      el.remove()
      reject(new Error('script load failed'))
    }
    document.head.appendChild(el)
  })
  loading.set(src, p)
  return p
}
