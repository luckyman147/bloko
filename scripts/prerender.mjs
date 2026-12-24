// Runs after `vite build`. Writes one static HTML file per route and per language (English at /, French at /fr/,
// Arabic at /ar/): lesson pages, steps, practice rounds and blueprint stages, each with its own title, description,
// canonical URL, hreflang alternates, share tags, structured data and a plain-text copy of the content.
// Also writes sitemap.xml (with language alternates) and robots.txt. The React app then takes over in the browser.
import { build } from 'esbuild'
import fs from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'

const SITE = (process.env.SITE_URL || process.env.URL || 'https://blokoo.netlify.app').replace(/\/+$/, '')
const DIST = 'dist'
const NAME = 'Bloko'
const LANGS = ['en', 'fr', 'ar']
const LOCALE = { en: 'en_US', fr: 'fr_FR', ar: 'ar_AR' }
const today = new Date().toISOString().slice(0, 10)

const tmp = path.join('node_modules', '.cache')
fs.mkdirSync(tmp, { recursive: true })
const out = path.join(tmp, 'prerender-content.mjs')
await build({ entryPoints: ['scripts/content-entry.ts'], bundle: true, platform: 'node', format: 'esm', outfile: out, logLevel: 'error' })
const { lessons, tracks, exercises, blueprints, mapLesson, mapTrack, mapExercise, mapBlueprint, UI_EN } = await import(pathToFileURL(path.resolve(out)).href)

const template = fs.readFileSync(path.join(DIST, 'index.html'), 'utf8')

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
const plain = (md) => String(md).replace(/`/g, '').replace(/\*\*/g, '').replace(/^[->] /gm, '').replace(/\s+/g, ' ').trim()
const cut = (s, n) => (s.length <= n ? s : s.slice(0, s.lastIndexOf(' ', n - 1)).replace(/[,;:.\s،]+$/, '') + '…')
const md = (src) =>
  String(src)
    .split(/\n\n+/)
    .map((block) => {
      const lines = block.split('\n')
      const inline = (l) => esc(l).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>').replace(/`(.+?)`/g, '<code>$1</code>')
      if (lines.every((l) => l.startsWith('- '))) return '<ul>' + lines.map((l) => `<li>${inline(l.slice(2))}</li>`).join('') + '</ul>'
      if (lines.every((l) => l.startsWith('> '))) return '<blockquote>' + lines.map((l) => inline(l.slice(2))).join(' ') + '</blockquote>'
      return '<p>' + lines.map(inline).join('<br>') + '</p>'
    })
    .join('')

// Netlify serves /a/b from a/b/index.html and redirects to /a/b/, so the canonical form ends with a slash.
const prefix = (lang) => (lang === 'en' ? '' : '/' + lang)
const rel = (lang, u) => prefix(lang) + (u === '/' ? '/' : u.replace(/\/+$/, '') + '/')
const abs = (lang, u) => SITE + rel(lang, u)
const OG_IMAGE = `${SITE}/og.png`

const pages = [] // { lang, url (without language prefix), ... }

for (const lang of LANGS) {
  const dict = lang === 'en' ? {} : JSON.parse(fs.readFileSync(`src/i18n/${lang}.json`, 'utf8'))
  const f = (k, o) => dict[k] ?? o
  const ui = (k, vars) => {
    const s = dict['ui.' + k] ?? UI_EN[k] ?? k
    return vars ? s.replace(/\{(\w+)\}/g, (m, v) => String(vars[v] ?? m)) : s
  }
  const L = lessons.map((l) => mapLesson(l, f))
  const titleOf = (slug) => L.find((l) => l.slug === slug)?.title
  const T = tracks.map((t) => mapTrack(t, f, titleOf))
  const X = exercises.map((e) => mapExercise(e, f, titleOf))
  const B = blueprints.map((b) => mapBlueprint(b, f))
  const link = (u, text) => `<a href="${rel(lang, u)}">${esc(text)}</a>`
  const page = (p) => pages.push({ lang, jsonld: [], noindex: false, type: 'article', ...p })

  const home = ui('doc.home')
  page({
    url: '/',
    title: home,
    description: ui('seo.desc'),
    type: 'website',
    body:
      `<h1>${esc(ui('home.h1.1'))} ${esc(ui('home.h1.2'))} ${esc(ui('home.h1.3'))}</h1><p>${esc(ui('home.lead'))}</p>` +
      T.map((t) => `<h2>${link('/' + t.lessons.find((l) => l.slug).slug + '/1', t.name)}</h2><p>${esc(t.blurb)}</p><ul>${t.lessons.filter((l) => l.slug).map((l) => `<li>${link('/' + l.slug + '/1', l.title)}</li>`).join('')}</ul>`).join(''),
    jsonld: [
      { '@context': 'https://schema.org', '@type': 'WebSite', name: NAME, url: abs(lang, '/'), inLanguage: lang, description: ui('seo.desc') },
      { '@context': 'https://schema.org', '@type': 'Organization', name: NAME, url: SITE + '/', logo: SITE + '/favicon.svg' },
    ],
  })
  page({ url: '/practice', title: `${ui('practice.title')} · ${NAME}`, description: cut(ui('practice.lead'), 158), body: `<h1>${esc(ui('practice.title'))}</h1><ul>${X.map((e) => `<li>${link('/practice/' + e.id, e.title)}: ${esc(e.teaser)}</li>`).join('')}</ul>` })
  page({ url: '/blueprints', title: `${ui('bp.title')} · ${NAME}`, description: cut(ui('bp.lead'), 158), body: `<h1>${esc(ui('bp.title'))}</h1><ul>${B.map((b) => `<li>${link('/blueprints/' + b.id + '/1', b.title)}: ${esc(b.desc)}</li>`).join('')}</ul>` })
  page({
    url: '/cheatsheets',
    title: `${ui('cheat.title')} · ${NAME}`,
    description: cut(ui('cheat.lead'), 158),
    body: `<h1>${esc(ui('cheat.title'))}</h1>` + L.map((l) => `<h2>${link('/' + l.slug + '/1', l.title)}</h2><ul>${l.cheat.map((c) => `<li>${esc(c)}</li>`).join('')}</ul>`).join(''),
  })
  page({ url: '/report', title: `${ui('rep.title')} · ${NAME}`, description: ui('rep.summary', { lessons: 0, stars: 0 }), body: `<h1>${esc(ui('rep.title'))}</h1>`, noindex: true })

  for (const l of L) {
    const tr = T.find((t) => t.id === l.track)
    const firstOfTrack = '/' + tr.lessons.find((x) => x.slug).slug + '/1'
    const crumbs = (u, name) => ({
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: NAME, item: abs(lang, '/') },
        { '@type': 'ListItem', position: 2, name: tr.name, item: abs(lang, firstOfTrack) },
        { '@type': 'ListItem', position: 3, name: l.title, item: abs(lang, `/${l.slug}/1`) },
        ...(name ? [{ '@type': 'ListItem', position: 4, name, item: abs(lang, u) }] : []),
      ],
    })
    l.steps.forEach((s, i) => {
      const url = `/${l.slug}/${i + 1}`
      const first = i === 0
      const desc = first ? cut(`${l.hook} ${plain(s.body)}`, 158) : cut(plain(s.body), 158)
      page({
        url,
        title: first ? `${l.title}: ${s.title} · ${NAME}` : `${s.title} · ${l.title} · ${NAME}`,
        description: desc,
        body:
          `<p>${link('/', NAME)} / ${esc(tr.name)}</p><h1>${esc(l.title)}</h1><p>${esc(l.hook)}</p><h2>${i + 1}. ${esc(s.title)}</h2>${md(s.body)}` +
          (s.example ? `<h3>${esc(s.example.label)}</h3>${md(s.example.text)}` : '') +
          (s.note ? `<h3>${esc(s.note.label)}</h3>${md(s.note.text)}` : '') +
          (s.more ? `<h3>${esc(ui('lesson.deeper'))}</h3>${md(s.more)}` : '') +
          `<h2>${esc(ui('lesson.pages'))}</h2><ol>${l.steps.map((x, k) => `<li>${link(`/${l.slug}/${k + 1}`, x.title)}</li>`).join('')}</ol>` +
          `<h2>${esc(ui('lesson.learn'))}</h2><ul>${l.learn.map((x) => `<li>${esc(x.text)}</li>`).join('')}</ul>` +
          `<h2>${esc(ui('cheat.title'))}</h2><ul>${l.cheat.map((c) => `<li>${esc(c)}</li>`).join('')}</ul>`,
        jsonld: [
          {
            '@context': 'https://schema.org',
            '@type': 'LearningResource',
            name: first ? l.title : `${s.title} (${l.title})`,
            description: desc,
            url: abs(lang, url),
            inLanguage: lang,
            learningResourceType: 'lesson',
            educationalLevel: l.level,
            timeRequired: `PT${l.minutes}M`,
            teaches: l.learn.map((x) => x.text),
            isAccessibleForFree: true,
            isPartOf: { '@type': 'Course', name: tr.name, description: tr.blurb, provider: { '@type': 'Organization', name: NAME, url: SITE + '/' } },
          },
          crumbs(url, first ? null : s.title),
        ],
      })
    })
  }
  for (const e of X) {
    page({
      url: `/practice/${e.id}`,
      title: `${e.title} · ${ui('practice.title')} · ${NAME}`,
      description: cut(`${e.teaser} ${plain(e.situation)}`, 158),
      body: `<h1>${esc(e.title)}</h1><p>${esc(e.teaser)}</p>${md(e.situation)}<h2>${esc(e.question)}</h2><ol>${e.options.map((o) => `<li>${esc(o.text)}</li>`).join('')}</ol><p>${link('/' + e.lesson + '/1', e.lessonTitle)}</p>`,
      jsonld: [{ '@context': 'https://schema.org', '@type': 'LearningResource', name: e.title, description: e.teaser, learningResourceType: 'practice problem', inLanguage: lang, isAccessibleForFree: true, url: abs(lang, `/practice/${e.id}`), isPartOf: { '@type': 'Course', name: e.lessonTitle } }],
    })
  }
  for (const b of B) {
    b.stages.forEach((s, i) =>
      page({
        url: `/blueprints/${b.id}/${i + 1}`,
        title: `${b.title}: ${s.label} · ${ui('bp.title')} · ${NAME}`,
        description: cut(`${s.title}. ${plain(s.body)}`, 158),
        body: `<h1>${esc(b.title)}</h1><h2>${esc(s.label)}: ${esc(s.title)}</h2>${md(s.body)}<ul>${s.items.map((it) => `<li><strong>${esc(it.name)}</strong>: ${esc(it.text)}</li>`).join('')}</ul>`,
      }),
    )
  }
  // keep the noscript sentence for each language
  pages.filter((p) => p.lang === lang).forEach((p) => { p.noscript = ui('seo.noscript') })
}

// ---- write files ----
function render(p) {
  const { lang } = p
  let h = template
  const set = (re, val) => { h = h.replace(re, () => val) }
  const self = abs(lang, p.url)
  set(/<html lang="en"/, `<html lang="${lang}"${lang === 'ar' ? ' dir="rtl"' : ''}`)
  set(/<title>[\s\S]*?<\/title>/, `<title>${esc(p.title)}</title>`)
  set(/<meta name="description"[^>]*>/, `<meta name="description" content="${esc(p.description)}" />`)
  set(/<meta property="og:title"[^>]*>/, `<meta property="og:title" content="${esc(p.title)}" />`)
  set(/<meta property="og:description"[^>]*>/, `<meta property="og:description" content="${esc(p.description)}" />`)
  set(/<meta name="twitter:title"[^>]*>/, `<meta name="twitter:title" content="${esc(p.title)}" />`)
  set(/<meta name="twitter:description"[^>]*>/, `<meta name="twitter:description" content="${esc(p.description)}" />`)
  set(/<meta property="og:type"[^>]*>/, `<meta property="og:type" content="${p.type}" />`)
  set(/<meta property="og:locale" [^>]*>\s*(<meta property="og:locale:alternate"[^>]*>\s*)*/, `<meta property="og:locale" content="${LOCALE[lang]}" />\n` + LANGS.filter((l) => l !== lang).map((l) => `<meta property="og:locale:alternate" content="${LOCALE[l]}" />\n`).join(''))
  if (p.noindex) set(/<meta name="robots"[^>]*>/, '<meta name="robots" content="noindex, follow" />')
  h = h.replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>\s*/g, '')
  const alternates = LANGS.map((l) => `<link rel="alternate" hreflang="${l}" href="${abs(l, p.url)}" />`).join('\n') + `\n<link rel="alternate" hreflang="x-default" href="${abs('en', p.url)}" />\n`
  const head =
    `<link rel="canonical" href="${self}" />\n${alternates}<meta property="og:url" content="${self}" />\n<meta property="og:image" content="${OG_IMAGE}" />\n<meta property="og:image:width" content="1200" />\n<meta property="og:image:height" content="630" />\n<meta property="og:image:alt" content="Bloko" />\n<meta name="twitter:image" content="${OG_IMAGE}" />\n` +
    p.jsonld.map((j) => `<script type="application/ld+json">${JSON.stringify(j).replace(/</g, '\\u003c')}</script>`).join('\n') + '\n'
  h = h.replace('</head>', () => head + '</head>')
  h = h.replace(/<noscript>[\s\S]*?<\/noscript>/, () => `<noscript><main dir="${lang === 'ar' ? 'rtl' : 'ltr'}" style="font-family:system-ui,sans-serif;max-width:760px;margin:24px auto;padding:0 16px;line-height:1.6">${p.body}<p>${esc(p.noscript)}</p></main></noscript>`)
  return h
}

for (const p of pages) {
  const dir = p.url === '/' && p.lang === 'en' ? DIST : path.join(DIST, rel(p.lang, p.url))
  fs.mkdirSync(dir, { recursive: true })
  fs.writeFileSync(path.join(dir, 'index.html'), render(p))
}

const indexable = pages.filter((p) => !p.noindex)
const byUrl = new Map()
for (const p of indexable) byUrl.set(p.url, [...(byUrl.get(p.url) ?? []), p])
let xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n`
for (const [u] of byUrl) {
  const alts = LANGS.map((l) => `<xhtml:link rel="alternate" hreflang="${l}" href="${abs(l, u)}"/>`).join('') + `<xhtml:link rel="alternate" hreflang="x-default" href="${abs('en', u)}"/>`
  for (const l of LANGS) xml += `  <url><loc>${abs(l, u)}</loc><lastmod>${today}</lastmod>${alts}</url>\n`
}
xml += '</urlset>\n'
fs.writeFileSync(path.join(DIST, 'sitemap.xml'), xml)
fs.writeFileSync(path.join(DIST, 'robots.txt'), `User-agent: *\nAllow: /\nDisallow: /report\nDisallow: /fr/report\nDisallow: /ar/report\n\nSitemap: ${SITE}/sitemap.xml\n`)
console.log(`prerender: ${pages.length} pages (${LANGS.map((l) => pages.filter((p) => p.lang === l).length).join(' + ')}), ${byUrl.size * LANGS.length} in sitemap, site ${SITE}${process.env.URL || process.env.SITE_URL ? '' : ' (set SITE_URL or deploy on Netlify to use your real address)'}`)
