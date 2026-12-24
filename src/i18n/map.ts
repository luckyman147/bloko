import type { Blueprint } from '../content/blueprints'
import type { Exercise } from '../content/practice'
import type { Lesson, SceneDef, StageState, Track } from '../types'

/**
 * Pure functions that walk the course content and pass every translatable string through `f(key, original)`.
 * The same walk is used to extract the English strings (f records them) and to build a translated copy
 * (f looks the key up in a dictionary), so the keys can never drift apart.
 */
export type F = (key: string, original: string) => string

const mapObj = (p: string, o: Record<string, string> | undefined, f: F) =>
  o ? Object.fromEntries(Object.entries(o).map(([k, v]) => [k, f(`${p}.${k}`, v)])) : o

export function mapState(p: string, st: StageState, f: F): StageState {
  return {
    ...st,
    ...(st.callout ? { callout: { ...st.callout, text: f(`${p}.callout`, st.callout.text) } } : {}),
    ...(st.calc ? { calc: st.calc.map((c, i) => f(`${p}.calc.${i}`, c)) } : {}),
    ...(st.labels ? { labels: mapObj(`${p}.labels`, st.labels, f) } : {}),
  }
}

export function mapScene(scene: SceneDef, f: F): SceneDef {
  return {
    ...scene,
    nodes: scene.nodes.map((n) => ({
      ...n,
      label: f(`sc.${scene.id}.${n.id}.label`, n.label),
      ...(n.sub !== undefined ? { sub: f(`sc.${scene.id}.${n.id}.sub`, n.sub) } : {}),
    })),
  }
}

export function mapLesson(l: Lesson, f: F): Lesson {
  const p = `l.${l.slug}`
  return {
    ...l,
    title: f(`${p}.title`, l.title),
    hook: f(`${p}.hook`, l.hook),
    learn: l.learn.map((x, i) => ({ ...x, text: f(`${p}.learn.${i}`, x.text) })),
    metrics: l.metrics.map((m) => ({ ...m, label: f(`${p}.metric.${m.id}`, m.label) })),
    scene: mapScene(l.scene, f),
    cheat: l.cheat.map((c, i) => f(`${p}.cheat.${i}`, c)),
    steps: l.steps.map((s, i) => {
      const q = `${p}.s${i}`
      return {
        ...s,
        title: f(`${q}.title`, s.title),
        body: f(`${q}.body`, s.body),
        ...(s.example ? { example: { label: f(`${q}.ex.label`, s.example.label), text: f(`${q}.ex.text`, s.example.text) } } : {}),
        ...(s.note ? { note: { label: f(`${q}.note.label`, s.note.label), text: f(`${q}.note.text`, s.note.text) } } : {}),
        ...(s.more ? { more: f(`${q}.more`, s.more) } : {}),
        state: mapState(q, s.state, f),
        ...(s.metrics ? { metrics: mapObj(`${q}.m`, s.metrics, f) } : {}),
      }
    }),
  }
}

export function mapExercise(e: Exercise, f: F, titleOf?: (slug: string) => string | undefined): Exercise {
  const p = `x.${e.id}`
  return {
    ...e,
    title: f(`${p}.title`, e.title),
    teaser: f(`${p}.teaser`, e.teaser),
    lessonTitle: titleOf?.(e.lesson) ?? e.lessonTitle,
    situation: f(`${p}.situation`, e.situation),
    question: f(`${p}.question`, e.question),
    takeaway: f(`${p}.takeaway`, e.takeaway),
    scene: mapScene(e.scene, f),
    metricLabels: mapObj(`${p}.ml`, e.metricLabels, f) as Record<string, string>,
    start: { state: mapState(`${p}.start`, e.start.state, f), metrics: mapObj(`${p}.start.m`, e.start.metrics, f) as Record<string, string> },
    options: e.options.map((o, i) => ({
      ...o,
      text: f(`${p}.o${i}.text`, o.text),
      result: f(`${p}.o${i}.result`, o.result),
      state: mapState(`${p}.o${i}`, o.state, f),
      metrics: mapObj(`${p}.o${i}.m`, o.metrics, f) as Record<string, string>,
    })),
  }
}

export function mapBlueprint(b: Blueprint, f: F): Blueprint {
  const p = `b.${b.id}`
  return {
    ...b,
    title: f(`${p}.title`, b.title),
    desc: f(`${p}.desc`, b.desc),
    range: f(`${p}.range`, b.range),
    tags: b.tags.map((t, i) => f(`${p}.tag.${i}`, t)),
    metricLabels: mapObj(`${p}.ml`, b.metricLabels, f) as Record<string, string>,
    scene: mapScene(b.scene, f),
    stages: b.stages.map((s, i) => {
      const q = `${p}.st${i}`
      return {
        ...s,
        label: f(`${q}.label`, s.label),
        title: f(`${q}.title`, s.title),
        body: f(`${q}.body`, s.body),
        items: s.items.map((it, j) => ({ name: f(`${q}.item.${j}.name`, it.name), text: f(`${q}.item.${j}.text`, it.text) })),
        state: mapState(q, s.state, f),
        metrics: mapObj(`${q}.m`, s.metrics, f) as Record<string, string>,
      }
    }),
  }
}

export function mapTrack(t: Track, f: F, titleOf?: (slug: string) => string | undefined): Track {
  const p = `t.${t.id}`
  return {
    ...t,
    name: f(`${p}.name`, t.name),
    blurb: f(`${p}.blurb`, t.blurb),
    lessons: t.lessons.map((l, i) => ({ ...l, title: (l.slug && titleOf?.(l.slug)) || f(`${p}.l${i}`, l.title) })),
  }
}
