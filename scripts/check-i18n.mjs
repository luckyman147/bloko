// Fails when French or Arabic is missing a string that the English content or interface has.
// Run: node scripts/check-i18n.mjs   (also part of `npm run check` and CI)
import { build } from 'esbuild'
import fs from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'

const tmp = path.join('node_modules', '.cache')
fs.mkdirSync(tmp, { recursive: true })
const out = path.join(tmp, 'check-i18n-content.mjs')
await build({ entryPoints: ['scripts/content-entry.ts'], bundle: true, platform: 'node', format: 'esm', outfile: out, logLevel: 'error' })
const { lessons, tracks, exercises, blueprints, mapLesson, mapTrack, mapExercise, mapBlueprint, UI_EN } = await import(pathToFileURL(path.resolve(out)).href)

const keys = new Set(Object.keys(UI_EN).map((k) => 'ui.' + k))
const rec = (k, s) => { keys.add(k); return s }
lessons.forEach((l) => mapLesson(l, rec))
exercises.forEach((e) => mapExercise(e, rec))
blueprints.forEach((b) => mapBlueprint(b, rec))
tracks.forEach((t) => mapTrack(t, rec, (slug) => lessons.find((l) => l.slug === slug)?.title))

let bad = 0
for (const lang of ['fr', 'ar']) {
  const dict = JSON.parse(fs.readFileSync(`src/i18n/${lang}.json`, 'utf8'))
  const missing = [...keys].filter((k) => !(k in dict))
  const empty = Object.entries(dict).filter(([, v]) => typeof v !== 'string' || !v.trim()).map(([k]) => k)
  console.log(`${lang}: ${keys.size - missing.length}/${keys.size} strings translated, ${missing.length} missing, ${empty.length} empty`)
  missing.slice(0, 15).forEach((k) => console.log('  missing', k))
  bad += missing.length + empty.length
}
if (bad) {
  console.error('Add the missing translations (see README: Translations) before merging.')
  process.exit(1)
}
