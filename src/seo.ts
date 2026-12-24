import { getExercise, getLesson } from './i18n/content'
import { currentLang, t } from './i18n/lang'

const LOCALE = { en: 'en_US', fr: 'fr_FR', ar: 'ar_AR' } as const

function setMeta(sel: string, attr: string, key: string, value: string) {
  let el = document.head.querySelector<HTMLMetaElement>(sel)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.content = value
}

/** Keep the description and social-share tags in step with the page being shown. */
export function updateSeo(route: string[]) {
  const [a, b] = route
  let desc = t('seo.desc')
  if (a && a !== 'practice' && a !== 'blueprints' && a !== 'cheatsheets' && a !== 'report') desc = getLesson(a)?.hook ?? desc
  else if (a === 'practice' && b) desc = getExercise(b)?.teaser ?? desc
  desc = desc.replace(/\s+/g, ' ').slice(0, 300)
  setMeta('meta[name=description]', 'name', 'description', desc)
  setMeta('meta[property="og:title"]', 'property', 'og:title', document.title)
  setMeta('meta[property="og:description"]', 'property', 'og:description', desc)
  setMeta('meta[name="twitter:title"]', 'name', 'twitter:title', document.title)
  setMeta('meta[name="twitter:description"]', 'name', 'twitter:description', desc)
  setMeta('meta[property="og:locale"]', 'property', 'og:locale', LOCALE[currentLang()])

  // canonical URL: a lesson without a page number is page 1
  const reserved = ['practice', 'blueprints', 'cheatsheets', 'report']
  const path = a && !reserved.includes(a) ? `/${a}/${Number(b) || 1}` : location.pathname.replace(/\/+$/, '') || '/'
  const url = location.origin + (path === '/' ? '/' : path + '/')
  let link = document.head.querySelector<HTMLLinkElement>('link[rel=canonical]')
  if (!link) {
    link = document.createElement('link')
    link.rel = 'canonical'
    document.head.appendChild(link)
  }
  link.href = url
  setMeta('meta[property="og:url"]', 'property', 'og:url', url)
}
