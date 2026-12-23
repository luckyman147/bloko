// node tools/merge-add.cjs d01 d02 ... : overlays translated chunks onto src/i18n/<lang>.json and checks coverage
const fs = require('fs')
const names = process.argv.slice(2)
const en = JSON.parse(fs.readFileSync('i18n-work/en.json', 'utf8'))
let bad = 0
for (const lang of ['fr', 'ar']) {
  const file = `src/i18n/${lang}.json`
  const out = JSON.parse(fs.readFileSync(file, 'utf8'))
  for (const n of names) Object.assign(out, JSON.parse(fs.readFileSync(`i18n-work/out/${n}.${lang}.json`, 'utf8')))
  const missing = Object.keys(en).filter((k) => !(k in out))
  const extra = Object.keys(out).filter((k) => !(k in en))
  console.log(lang, Object.keys(out).length, 'of', Object.keys(en).length, 'missing', missing.length, missing.slice(0, 5), 'extra', extra.length, extra.slice(0, 5))
  if (missing.length) bad++
  fs.writeFileSync(file, JSON.stringify(Object.fromEntries(Object.keys(en).filter((k) => k in out).map((k) => [k, out[k]]))))
}
process.exit(bad ? 1 : 0)
