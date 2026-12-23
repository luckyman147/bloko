// Usage: node tools/check-chunk.cjs c01 fr|ar|both   (run from the project folder)
const fs = require('fs')
const [name, which = 'both'] = process.argv.slice(2)
const langs = which === 'both' ? ['fr', 'ar'] : [which]
const en = JSON.parse(fs.readFileSync(`i18n-work/chunks/${name}.en.json`, 'utf8'))
const nums = (s) => (s.match(/\d[\d.,]*\d|\d/g) || []).map((x) => x.replace(/[.,]+$/, '')).sort().join('|')
const count = (s, re) => (s.match(re) || []).length
let bad = 0
for (const lang of langs) {
  const file = `i18n-work/out/${name}.${lang}.json`
  let tr
  try {
    tr = JSON.parse(fs.readFileSync(file, 'utf8'))
  } catch (e) {
    console.log(`${lang}: cannot read or parse ${file}: ${e.message}`)
    bad++
    continue
  }
  const problems = []
  for (const k of Object.keys(en)) if (!(k in tr)) problems.push(`${k}: missing`)
  for (const k of Object.keys(tr)) if (!(k in en)) problems.push(`${k}: extra key`)
  for (const [k, v] of Object.entries(en)) {
    const t = tr[k]
    if (typeof t !== 'string') continue
    if (!t.trim()) problems.push(`${k}: empty`)
    if (nums(v) !== nums(t)) problems.push(`${k}: numbers differ (en ${nums(v)} / ${lang} ${nums(t)})`)
    if (count(v, /\*\*/g) !== count(t, /\*\*/g)) problems.push(`${k}: ** markers differ`)
    if (count(v, /`/g) !== count(t, /`/g)) problems.push(`${k}: backticks differ`)
    if (count(v, /\n/g) !== count(t, /\n/g)) problems.push(`${k}: line count differs`)
    if (count(v, /^- /gm) !== count(t, /^- /gm)) problems.push(`${k}: bullet lines differ`)
    if (count(v, /^> /gm) !== count(t, /^> /gm)) problems.push(`${k}: quote lines differ`)
    const ph = (s) => (s.match(/\{\w+\}/g) || []).sort().join(',')
    if (ph(v) !== ph(t)) problems.push(`${k}: {placeholders} differ`)
    if (lang === 'ar' && /[0-9]/.test(v) === false && /[٠-٩]/.test(t)) problems.push(`${k}: Arabic-Indic digits used`)
    if (lang === 'ar' && /[A-Za-z]{6,}/.test(t.replace(/\{\w+\}/g, '').replace(/Bloko/g, '').replace(/\S*[._@=?&]\S*/g, ''))) problems.push(`${k}: long Latin words left`)
    if (lang === 'ar' && v.length > 25 && !/[؀-ۿ]/.test(t)) problems.push(`${k}: no Arabic letters`)
  }
  console.log(`${lang}: ${Object.keys(tr).length}/${Object.keys(en).length} keys, ${problems.length} problem(s)`)
  problems.slice(0, 40).forEach((p) => console.log('  ' + p))
  bad += problems.length
}
process.exit(bad ? 1 : 0)
