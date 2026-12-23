import { blueprints as rawBlueprints } from '../content/blueprints'
import { lessons as rawLessons } from '../content/lessons'
import { exercises as rawExercises } from '../content/practice'
import { tracks as rawTracks } from '../content/tracks'
import { getVer, tr } from './lang'
import type { SceneDef } from '../types'
import { mapBlueprint, mapExercise, mapLesson, mapScene, mapTrack } from './map'

// Localised copies are built once per language and cached, so objects keep a stable identity
// (the diagram engine rebuilds only when its scene object changes).
const memo = new Map<string, unknown>()
let memoVer = -1
function once<T>(key: string, make: () => T): T {
  if (memoVer !== getVer()) {
    memo.clear()
    memoVer = getVer()
  }
  if (!memo.has(key)) memo.set(key, make())
  return memo.get(key) as T
}

/** A scene that is not part of a lesson object (for example the home page board). */
export const getScene = (scene: SceneDef) => once('scene:' + scene.id, () => mapScene(scene, tr))
export const getLessons = () => once('lessons', () => rawLessons.map((l) => mapLesson(l, tr)))
export const getLesson = (slug: string) => getLessons().find((l) => l.slug === slug)
const titleOf = (slug: string) => getLesson(slug)?.title
export const getTracks = () => once('tracks', () => rawTracks.map((t) => mapTrack(t, tr, titleOf)))
export const getExercises = () => once('exercises', () => rawExercises.map((e) => mapExercise(e, tr, titleOf)))
export const getExercise = (id: string) => getExercises().find((e) => e.id === id)
export const getBlueprints = () => once('blueprints', () => rawBlueprints.map((b) => mapBlueprint(b, tr)))
export const getBlueprint = (id: string) => getBlueprints().find((b) => b.id === id)
export const trackOf = (id: string) => getTracks().find((t) => t.id === id)!
