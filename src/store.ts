import { useEffect, useState, useSyncExternalStore } from 'react'
import { currentLang, langOfPath, p, prefixOf, setLang, stripLang, type Lang } from './i18n/lang'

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

// ---- path router (history API; Netlify serves index.html for unknown paths)
const ROUTE_EVENT = 'bloko:route'
const readRoute = () => stripLang(location.pathname).replace(/^\/+|\/+$/g, '').split('/').filter(Boolean)
export function useRoute(): string[] {
  const [route, setRoute] = useState(readRoute)
  useEffect(() => {
    const on = () => {
      const l = langOfPath(location.pathname)
      if (l !== currentLang()) void setLang(l)
      setRoute(readRoute())
      window.scrollTo(0, 0)
    }
    window.addEventListener('popstate', on)
    window.addEventListener(ROUTE_EVENT, on)
    return () => {
      window.removeEventListener('popstate', on)
      window.removeEventListener(ROUTE_EVENT, on)
    }
  }, [])
  return route
}
/** Go to an address that already includes any language prefix. */
export const navigate = (full: string) => {
  const to = full.startsWith('/') ? full : '/' + full
  if (location.pathname === to || location.pathname + '/' === to) return
  history.pushState(null, '', to)
  window.dispatchEvent(new Event(ROUTE_EVENT))
}
/** Go to a page of the app in the current language: go('practice') -> /practice or /fr/practice. */
export const go = (path: string) => navigate(p('/' + path.replace(/^\/+/, '')))
/** Change language and move to the same page in that language's address. */
export async function switchLang(l: Lang) {
  const rest = stripLang(location.pathname)
  const to = prefixOf(l) + (rest === '/' && l !== 'en' ? '/' : rest) + location.search
  if (to !== location.pathname + location.search) history.pushState(null, '', to)
  await setLang(l)
  window.dispatchEvent(new Event(ROUTE_EVENT))
}
/** Old links used #/lesson/1; turn them into real paths once at start-up. */
export function upgradeHashLink() {
  if (location.hash.startsWith('#/')) history.replaceState(null, '', p(location.hash.slice(1) || '/'))
}
/** Make every internal <a href="/..."> a client-side navigation. */
export function interceptLinks() {
  document.addEventListener('click', (e) => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
    const a = (e.target as Element | null)?.closest?.('a')
    const href = a?.getAttribute('href')
    if (!a || !href || !href.startsWith('/') || href.startsWith('//') || (a.target && a.target !== '_self')) return
    e.preventDefault()
    navigate(href)
  })
}
