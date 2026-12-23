// Run through esbuild from the project folder. Writes i18n-work/en.json with every translatable string.
import { writeFileSync, mkdirSync } from 'node:fs'
import { blueprints } from '../src/content/blueprints'
import { lessons } from '../src/content/lessons'
import { exercises } from '../src/content/practice'
import { tracks } from '../src/content/tracks'
import { mapBlueprint, mapExercise, mapLesson, mapTrack } from '../src/i18n/map'
import { UI_EN } from '../src/i18n/ui.en'

const out: Record<string, string> = {}
const conflicts: string[] = []
const rec = (key: string, s: string) => {
  if (key in out && out[key] !== s) conflicts.push(key)
  out[key] = out[key] ?? s
  return s
}
for (const [k, v] of Object.entries(UI_EN)) out['ui.' + k] = v
lessons.forEach((l) => mapLesson(l, rec))
exercises.forEach((e) => mapExercise(e, rec))
blueprints.forEach((b) => mapBlueprint(b, rec))
tracks.forEach((t) => mapTrack(t, rec, (slug) => lessons.find((l) => l.slug === slug)?.title))
mkdirSync('i18n-work', { recursive: true })
writeFileSync('i18n-work/en.json', JSON.stringify(out, null, 1))
console.log('keys:', Object.keys(out).length, 'conflicts:', conflicts.length, conflicts.slice(0, 5))
const words = Object.values(out).join(' ').split(/\s+/).length
console.log('about', words, 'words')
