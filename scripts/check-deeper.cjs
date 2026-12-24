// node scripts/check-deeper.cjs d01     : check one writer file (src/content/deeper/d01.json)
// node scripts/check-deeper.cjs all     : every lesson page must have its "Go deeper" text (used by CI)
const fs = require('fs')
const path = require('path')
const esbuild = require('esbuild')
const arg = process.argv[2]
if (!arg) { console.error('usage: node scripts/check-deeper.cjs <dNN|all>'); process.exit(2) }

const out = path.join(require('os').tmpdir(), 'md-deeper-lessons.cjs')
// bundle the lessons WITHOUT the deeper text, so the check sees the original pages
esbuild.buildSync({ entryPoints: ['src/content/lessons.ts'], bundle: true, platform: 'node', format: 'cjs', outfile: out, logLevel: 'error' })
const { lessons } = require(out)
const bySlug = new Map(lessons.map((l) => [l.slug, l]))
const assign = JSON.parse(fs.readFileSync('i18n-work/deeper-assign.json', 'utf8'))

const names = arg === 'all' ? Object.keys(assign) : [arg]
let problems = 0
const bad = (where, msg) => { problems++; console.log(`  [${where}] ${msg}`) }
let covered = 0
for (const name of names) {
  const file = `src/content/deeper/${name}.json`
  let data
  try { data = JSON.parse(fs.readFileSync(file, 'utf8')) } catch (e) { bad(name, `cannot read ${file}: ${e.message}`); continue }
  for (const slug of Object.keys(data)) if (!assign[name].includes(slug)) bad(name, `${slug} is not assigned to this file`)
  for (const slug of assign[name]) {
    const l = bySlug.get(slug)
    const arr = data[slug]
    if (!arr) { if (arg === 'all') bad(slug, 'no deeper text'); continue }
    if (!Array.isArray(arr) || arr.length !== l.steps.length) { bad(slug, `needs ${l.steps.length} texts (one per page), found ${Array.isArray(arr) ? arr.length : 'none'}`); continue }
    covered++
    arr.forEach((s, i) => {
      const w = `${slug} page ${i + 1}`
      if (typeof s !== 'string') return bad(w, 'not a string')
      const words = s.split(/\s+/).filter(Boolean).length
      if (words < 130 || words > 330) bad(w, `${words} words (aim for 160 to 240)`)
      const paras = s.split(/\n\n+/).length
      if (paras < 3) bad(w, `${paras} paragraphs (use at least 3)`)
      if ((s.match(/\*\*/g) || []).length % 2) bad(w, 'unbalanced ** markers')
      if (!/\*\*/.test(s)) bad(w, 'no bold lead-ins')
      if (/[—–]/.test(s)) bad(w, 'has an em or en dash')
      if (s.includes('`')) bad(w, 'uses backticks')
      if (!/\d/.test(s)) bad(w, 'no numbers: add worked examples with figures')
      if (/^#/m.test(s)) bad(w, 'uses # headings (not supported)')
      for (const block of s.split(/\n\n+/)) {
        const lines = block.split('\n')
        const bullets = lines.filter((x) => x.startsWith('- ')).length
        if (bullets && bullets !== lines.length) bad(w, 'a paragraph mixes bullet lines and normal lines')
      }
    })
  }
}
console.log(`${names.length} file(s), ${covered} lessons checked, ${problems} problem(s)`)
process.exit(problems ? 1 : 0)
