// Runs after `vite build`. Writes one static HTML file per route (lesson pages, steps, practice rounds,
// blueprint stages) with its own title, description, canonical URL, share tags, structured data and a
// plain-text copy of the content, plus sitemap.xml and robots.txt. The React app then takes over in the browser.
import { build } from 'esbuild'
import fs from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'

const SITE = (process.env.SITE_URL || process.env.URL || 'https://bloko.netlify.app').replace(/\/+$/, '')
const DIST = 'dist'
const NAME = 'Bloko'
const today = new Date().toISOString().slice(0, 10)

const tmp = path.join('node_modules', '.cache')
fs.mkdirSync(tmp, { recursive: true })
const out = path.join(tmp, 'prerender-content.mjs')
await build({ entryPoints: ['scripts/content-entry.ts'], bundle: true, platform: 'node', format: 'esm', outfile: out, logLevel: 'error' })
const { lessons, tracks, exercises, blueprints } = await import(pathToFileURL(path.resolve(out)).href)

const template = fs.readFileSync(path.join(DIST, 'index.html'), 'utf8')

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
const plain = (md) => String(md).replace(/`/g, '').replace(/\*\*/g, '').replace(/^[->] /gm, '').replace(/\s+/g, ' ').trim()
const cut = (s, n) => (s.length <= n ? s : s.slice(0, s.lastIndexOf(' ', n - 1)).replace(/[,;:.\s]+$/, '') + '…')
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

// Netlify serves /a/b from a/b/index.html and redirects to /a/b/, so the canonical form ends with a slash
const U = (u) => SITE + (u === '/' ? '/' : u.replace(/\/+$/, '') + '/')
const OG_IMAGE = `${SITE}/og.png`
const pages = []

function page({ url, title, description, body, jsonld = [], noindex = false, type = 'article' }) {
  pages.push({ url, title, description, body, jsonld, noindex, type })
}

// ---- routes ----
page({
  url: '/',
  title: `${NAME} · Learn marketing by watching it move`,
  description: `Learn marketing, selling, persuasion, online promotion and video production with ${lessons.length} short interactive lessons, animated 3D diagrams, practice rounds and cheatsheets. Free, in English, French and Arabic.`,
  type: 'website',
  body:
    `<h1>${NAME}: learn marketing by watching it move</h1><p>${lessons.length} short interactive lessons in ${tracks.length} courses, with ${exercises.length} practice rounds, blueprints and cheatsheets. Free, in English, French and Arabic.</p>` +
    tracks.map((t) => `<h2><a href="/${t.lessons.find((l) => l.slug)?.slug}/1">${esc(t.name)}</a></h2><p>${esc(t.blurb)}</p><ul>${t.lessons.filter((l) => l.slug).map((l) => `<li><a href="/${l.slug}/1">${esc(l.title)}</a></li>`).join('')}</ul>`).join(''),
  jsonld: [
    { '@context': 'https://schema.org', '@type': 'WebSite', name: NAME, url: SITE + '/', inLanguage: ['en', 'fr', 'ar'], description: 'Interactive lessons on marketing, selling, persuasion, online promotion and video production.' },
    { '@context': 'https://schema.org', '@type': 'Organization', name: NAME, url: SITE + '/', logo: SITE + '/favicon.svg' },
  ],
})
page({ url: '/practice', title: `Marketing practice rounds · ${NAME}`, description: `${exercises.length} quick practice rounds on the same animated boards as the lessons. Pick an answer, watch what it does, win a gold star.`, body: `<h1>Practice rounds</h1><ul>${exercises.map((e) => `<li><a href="/practice/${e.id}">${esc(e.title)}</a>: ${esc(e.teaser)}</li>`).join('')}</ul>` })
page({ url: '/blueprints', title: `Campaign blueprints at four budgets · ${NAME}`, description: 'Plan a whole marketing campaign at four budgets. Move the slider and the board grows: what to add, why, and what can wait.', body: `<h1>Blueprints</h1><ul>${blueprints.map((b) => `<li><a href="/blueprints/${b.id}/1">${esc(b.title)}</a>: ${esc(b.desc)}</li>`).join('')}</ul>` })
page({
  url: '/cheatsheets',
  title: `Marketing cheatsheets · ${NAME}`,
  description: 'The rules, formulas and templates of every lesson, one short sheet each.',
  body: '<h1>Cheatsheets</h1>' + lessons.map((l) => `<h2><a href="/${l.slug}/1">${esc(l.title)}</a></h2><ul>${l.cheat.map((c) => `<li>${esc(c)}</li>`).join('')}</ul>`).join(''),
})
page({ url: '/report', title: `Your progress · ${NAME}`, description: 'Your lessons finished and gold stars, saved in this browser.', body: '<h1>Your progress</h1>', noindex: true })

for (const l of lessons) {
  const tr = tracks.find((t) => t.id === l.track)
  const crumbs = (url, name) => ({
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: NAME, item: SITE + '/' },
      { '@type': 'ListItem', position: 2, name: tr.name, item: U('/' + (tr.lessons.find((x) => x.slug)?.slug ?? '') + '/1') },
      { '@type': 'ListItem', position: 3, name: l.title, item: U(`/${l.slug}/1`) },
      ...(name ? [{ '@type': 'ListItem', position: 4, name, item: U(url) }] : []),
    ],
  })
  l.steps.forEach((s, i) => {
    const url = `/${l.slug}/${i + 1}`
    const first = i === 0
    const desc = first ? cut(`${l.hook} ${plain(s.body)}`, 158) : cut(plain(s.body), 158)
    const toc = `<ol>${l.steps.map((x, k) => `<li><a href="/${l.slug}/${k + 1}">${esc(x.title)}</a></li>`).join('')}</ol>`
    const learn = `<h2>You will learn</h2><ul>${l.learn.map((x) => `<li>${esc(x.text)}</li>`).join('')}</ul>`
    page({
      url,
      title: first ? `${l.title}: ${s.title} · ${NAME}` : `${s.title} · ${l.title} · ${NAME}`,
      description: desc,
      body:
        `<p><a href="/">${NAME}</a> / ${esc(tr.name)}</p><h1>${esc(l.title)}</h1><p>${esc(l.hook)}</p><h2>${i + 1}. ${esc(s.title)}</h2>${md(s.body)}` +
        (s.example ? `<h3>${esc(s.example.label)}</h3>${md(s.example.text)}` : '') +
        (s.note ? `<h3>${esc(s.note.label)}</h3>${md(s.note.text)}` : '') +
        `<h2>Pages in this lesson</h2>${toc}${learn}<h2>Cheat sheet</h2><ul>${l.cheat.map((c) => `<li>${esc(c)}</li>`).join('')}</ul>`,
      jsonld: [
        {
          '@context': 'https://schema.org',
          '@type': 'LearningResource',
          name: first ? l.title : `${s.title} (${l.title})`,
          description: desc,
          url: U(url),
          inLanguage: 'en',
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
for (const e of exercises) {
  page({
    url: `/practice/${e.id}`,
    title: `${e.title} · Practice · ${NAME}`,
    description: cut(`${e.teaser} ${plain(e.situation)}`, 158),
    body: `<h1>${esc(e.title)}</h1><p>${esc(e.teaser)}</p>${md(e.situation)}<h2>${esc(e.question)}</h2><ol>${e.options.map((o) => `<li>${esc(o.text)}</li>`).join('')}</ol><p><a href="/${e.lesson}/1">${esc(e.lessonTitle)}</a></p>`,
    jsonld: [{ '@context': 'https://schema.org', '@type': 'LearningResource', name: e.title, description: e.teaser, learningResourceType: 'practice problem', inLanguage: 'en', isAccessibleForFree: true, url: U(`/practice/${e.id}`), isPartOf: { '@type': 'Course', name: e.lessonTitle } }],
  })
}
for (const b of blueprints) {
  b.stages.forEach((s, i) =>
    page({
      url: `/blueprints/${b.id}/${i + 1}`,
      title: `${b.title}: ${s.label} · Blueprints · ${NAME}`,
      description: cut(`${s.title}. ${plain(s.body)}`, 158),
      body: `<h1>${esc(b.title)}</h1><h2>${esc(s.label)}: ${esc(s.title)}</h2>${md(s.body)}<ul>${s.items.map((it) => `<li><strong>${esc(it.name)}</strong>: ${esc(it.text)}</li>`).join('')}</ul>`,
    }),
  )
}

// ---- write files ----
function render(p) {
  let h = template
  const set = (re, val) => { h = h.replace(re, () => val) }
  const abs = U(p.url)
  set(/<title>[\s\S]*?<\/title>/, `<title>${esc(p.title)}</title>`)
  set(/<meta name="description"[^>]*>/, `<meta name="description" content="${esc(p.description)}" />`)
  set(/<meta property="og:title"[^>]*>/, `<meta property="og:title" content="${esc(p.title)}" />`)
  set(/<meta property="og:description"[^>]*>/, `<meta property="og:description" content="${esc(p.description)}" />`)
  set(/<meta name="twitter:title"[^>]*>/, `<meta name="twitter:title" content="${esc(p.title)}" />`)
  set(/<meta name="twitter:description"[^>]*>/, `<meta name="twitter:description" content="${esc(p.description)}" />`)
  set(/<meta property="og:type"[^>]*>/, `<meta property="og:type" content="${p.type}" />`)
  if (p.noindex) set(/<meta name="robots"[^>]*>/, '<meta name="robots" content="noindex, follow" />')
  h = h.replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>\s*/g, '')
  const head =
    `<link rel="canonical" href="${abs}" />\n<meta property="og:url" content="${abs}" />\n<meta property="og:image" content="${OG_IMAGE}" />\n<meta property="og:image:width" content="1200" />\n<meta property="og:image:height" content="630" />\n<meta property="og:image:alt" content="Bloko: learn marketing by watching it move" />\n<meta name="twitter:image" content="${OG_IMAGE}" />\n` +
    p.jsonld.map((j) => `<script type="application/ld+json">${JSON.stringify(j).replace(/</g, '\\u003c')}</script>`).join('\n') + '\n'
  h = h.replace('</head>', () => head + '</head>')
  h = h.replace(/<noscript>[\s\S]*?<\/noscript>/, () => `<noscript><main style="font-family:system-ui,sans-serif;max-width:760px;margin:24px auto;padding:0 16px;line-height:1.55">${p.body}<p>Please enable JavaScript to use the interactive diagrams.</p></main></noscript>`)
  return h
}

let n = 0
for (const p of pages) {
  const dir = p.url === '/' ? DIST : path.join(DIST, p.url)
  fs.mkdirSync(dir, { recursive: true })
  fs.writeFileSync(path.join(dir, 'index.html'), render(p))
  n++
}

const urls = pages.filter((p) => !p.noindex)
fs.writeFileSync(
  path.join(DIST, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
    urls.map((p) => `  <url><loc>${U(p.url)}</loc><lastmod>${today}</lastmod></url>`).join('\n') +
    '\n</urlset>\n',
)
fs.writeFileSync(path.join(DIST, 'robots.txt'), `User-agent: *\nAllow: /\nDisallow: /report\n\nSitemap: ${SITE}/sitemap.xml\n`)
console.log(`prerender: ${n} pages, ${urls.length} in sitemap, site ${SITE}${process.env.URL || process.env.SITE_URL ? '' : ' (set SITE_URL or deploy on Netlify to use your real address)'}`)
