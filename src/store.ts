import { useEffect, useState, useSyncExternalStore } from 'react'

function read<T>(key: string, fallback: T): T {
  try {
    const v = localStorage.getItem(key)
    return v ? (JSON.parse(v) as T) : fallback
  } catch {
    return fallback
  }
}
function write(key: string, value: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch {
    /* storage can be unavailable (private mode); the app still works */
  }
}

// ---- progress: highest step reached per lesson, last position, practice results
type Progress = { max: Record<string, number>; last: string; practice: Record<string, string> }
let progress: Progress = read('mdt:progress', { max: {}, last: '', practice: {} })
const listeners = new Set<() => void>()
const emit = () => listeners.forEach((l) => l())
const subscribe = (l: () => void) => {
  listeners.add(l)
  return () => listeners.delete(l)
}
export const useProgress = () => useSyncExternalStore(subscribe, () => progress)

export function visit(slug: string, step: number) {
  const prev = progress.max[slug] ?? 0
  if (step <= prev && progress.last === `${slug}/${step}`) return
  progress = {
    ...progress,
    max: { ...progress.max, [slug]: Math.max(prev, step) },
    last: `${slug}/${step}`,
  }
  write('mdt:progress', progress)
  emit()
}
export function savePractice(id: string, verdict: string) {
  const prev = progress.practice[id]
  if (prev === 'best' && verdict !== 'best') return
  progress = { ...progress, practice: { ...progress.practice, [id]: verdict } }
  write('mdt:progress', progress)
  emit()
}

// ---- theme
export function useTheme(): [string, () => void] {
  const [theme, setTheme] = useState(document.documentElement.dataset.theme || 'light')
  const toggle = () => {
    const next = theme === 'dark' ? 'light' : 'dark'
    const apply = () => {
      document.documentElement.dataset.theme = next
      setTheme(next)
      try {
        localStorage.setItem('mdt:theme', next)
      } catch {
        /* ignore */
      }
    }
    const doc = document as Document & { startViewTransition?: (cb: () => void) => unknown }
    if (doc.startViewTransition && !matchMedia('(prefers-reduced-motion: reduce)').matches)
      doc.startViewTransition(apply)
    else apply()
  }
  return [theme, toggle]
}

// ---- hash router
export function useRoute(): string[] {
  const get = () => location.hash.replace(/^#\/?/, '').split('/').filter(Boolean)
  const [route, setRoute] = useState(get)
  useEffect(() => {
    const on = () => {
      setRoute(get())
      window.scrollTo(0, 0)
    }
    window.addEventListener('hashchange', on)
    return () => window.removeEventListener('hashchange', on)
  }, [])
  return route
}
export const go = (path: string) => {
  location.hash = '#/' + path
}
