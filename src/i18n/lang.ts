import { useSyncExternalStore } from 'react'
import { UI_EN } from './ui.en'

export type Lang = 'en' | 'fr' | 'ar'
export const LANGS: { id: Lang; label: string; name: string }[] = [
  { id: 'en', label: 'EN', name: 'English' },
  { id: 'fr', label: 'FR', name: 'Français' },
  { id: 'ar', label: 'AR', name: 'العربية' },
]

function initial(): Lang {
  try {
    const s = localStorage.getItem('mdt:lang')
    if (s === 'en' || s === 'fr' || s === 'ar') return s
  } catch {
    /* storage can be unavailable */
  }
  const n = (navigator.language || 'en').slice(0, 2)
  return n === 'fr' || n === 'ar' ? n : 'en'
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

/** Interface text. */
export function t(key: string, vars?: Record<string, string | number>): string {
  const s = dict['ui.' + key] ?? UI_EN[key] ?? key
  return vars ? s.replace(/\{(\w+)\}/g, (m, k) => String(vars[k] ?? m)) : s
}
/** Course content: the translation if there is one, otherwise the English original. */
export const tr = (key: string, original: string) => dict[key] ?? original
