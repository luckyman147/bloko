// node tools/merge.cjs : merges i18n-work/out/cNN.<lang>.json into src/i18n/<lang>.json and checks coverage
const fs = require('fs')
const en = JSON.parse(fs.readFileSync('i18n-work/en.json', 'utf8'))
let bad = 0
for (const lang of ['fr', 'ar']) {
  const out = {}
  for (let i = 1; i <= 15; i++) {
    const f = `i18n-work/out/c${String(i).padStart(2, '0')}.${lang}.json`
    if (!fs.existsSync(f)) {
      console.log('missing file', f)
      bad++
      continue
    }
    Object.assign(out, JSON.parse(fs.readFileSync(f, 'utf8')))
  }
  const missing = Object.keys(en).filter((k) => !(k in out))
  const extra = Object.keys(out).filter((k) => !(k in en))
  console.log(lang, Object.keys(out).length, 'of', Object.keys(en).length, 'missing', missing.length, 'extra', extra.length)
  if (missing.length || extra.length) bad++
  const sorted = Object.fromEntries(Object.keys(en).filter((k) => k in out).map((k) => [k, out[k]]))
  fs.writeFileSync(`src/i18n/${lang}.json`, JSON.stringify(sorted))
}
process.exit(bad ? 1 : 0)
