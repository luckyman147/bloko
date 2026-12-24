import { useSyncExternalStore } from 'react'
import { UI_EN } from './ui.en'

export type Lang = 'en' | 'fr' | 'ar'
export const LANGS: { id: Lang; label: string; name: string }[] = [
  { id: 'en', label: 'EN', name: 'English' },
  { id: 'fr', label: 'FR', name: 'Français' },
  { id: 'ar', label: 'AR', name: 'العربية' },
]

/** Language lives in the address: /fr/... and /ar/... ; no prefix means English. */
export const langOfPath = (path: string): Lang => {
  const m = path.match(/^\/(fr|ar)(\/|$)/)
  return m ? (m[1] as Lang) : 'en'
}
export const stripLang = (path: string) => path.replace(/^\/(fr|ar)(?=\/|$)/, '') || '/'
export const prefixOf = (l: Lang) => (l === 'en' ? '' : '/' + l)

function initial(): Lang {
  const fromUrl = langOfPath(location.pathname)
  if (fromUrl !== 'en') return fromUrl
  try {
    // someone who chose French or Arabic before lands on that version of an English link
    const s = localStorage.getItem('mdt:lang')
    if (s === 'fr' || s === 'ar') {
      history.replaceState(null, '', prefixOf(s) + (location.pathname === '/' ? '/' : location.pathname) + location.search + location.hash)
      return s
    }
  } catch {
    /* storage can be unavailable */
  }
  return 'en'
}

let lang: Lang = initial()
let dict: Record<string, string> = {}
let ver = 0
const subs = new Set<() => void>()
const subscribe = (cb: () => void) => {
  subs.add(cb)
  return () => subs.delete(cb)
}

// translations are loaded on demand, so English visitors never download them
const loaders: Record<'fr' | 'ar', () => Promise<{ default: Record<string, string> }>> = {
  fr: () => import('./fr.json'),
  ar: () => import('./ar.json'),
}

function apply() {
  document.documentElement.lang = lang
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr'
  ver++
  subs.forEach((s) => s())
}

export async function setLang(l: Lang) {
  dict = {}
  if (l !== 'en') {
    try {
      dict = (await loaders[l]()).default
    } catch {
      dict = {}
    }
  }
  lang = l
  try {
    localStorage.setItem('mdt:lang', l)
  } catch {
    /* ignore */
  }
  apply()
}

/** Call once at start-up. */
export function initLang() {
  document.documentElement.lang = lang
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr'
  if (lang !== 'en') void setLang(lang)
}

export const getVer = () => ver
export const currentLang = () => lang
/** Subscribe a component to language changes. Returns the current language. */
export function useLang(): Lang {
  useSyncExternalStore(subscribe, () => ver)
  return lang
}

/** An internal address in the current language: p('/practice') is /fr/practice in French. */
export const p = (path: string) => prefixOf(lang) + (path === '/' && lang === 'en' ? '/' : path)

/** Interface text. */
export function t(key: string, vars?: Record<string, string | number>): string {
  const s = dict['ui.' + key] ?? UI_EN[key] ?? key
  return vars ? s.replace(/\{(\w+)\}/g, (m, k) => String(vars[k] ?? m)) : s
}
/** Course content: the translation if there is one, otherwise the English original. */
export const tr = (key: string, original: string) => dict[key] ?? original
