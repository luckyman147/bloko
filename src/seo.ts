import { getExercise, getLesson } from './i18n/content'
import { currentLang, prefixOf, stripLang, t, type Lang } from './i18n/lang'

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

  // canonical URL: a lesson without a page number is page 1; each language has its own address
  const reserved = ['practice', 'blueprints', 'cheatsheets', 'report']
  const base = a && !reserved.includes(a) ? `/${a}/${Number(b) || 1}` : stripLang(location.pathname).replace(/\/+$/, '') || '/'
  const full = (l: Lang) => location.origin + prefixOf(l) + (base === '/' ? '/' : base + '/')
  const url = full(currentLang())
  const link = (rel: string, hreflang: string | null, href: string) => {
    const sel = hreflang ? `link[rel=${rel}][hreflang="${hreflang}"]` : `link[rel=${rel}]`
    let el = document.head.querySelector<HTMLLinkElement>(sel)
    if (!el) {
      el = document.createElement('link')
      el.rel = rel
      if (hreflang) el.hreflang = hreflang
      document.head.appendChild(el)
    }
    el.href = href
  }
  link('canonical', null, url)
  ;('en fr ar'.split(' ') as Lang[]).forEach((l) => link('alternate', l, full(l)))
  link('alternate', 'x-default', full('en'))
  setMeta('meta[property="og:url"]', 'property', 'og:url', url)
}
