const fs = require('fs')
const path = require('path')
// run from the project root: node scripts/validate-lessons.cjs
const esbuild = require('esbuild')
const out = path.join(require('os').tmpdir(), 'md-validate.cjs')
esbuild.buildSync({ entryPoints: ['src/content/lessons.ts'], bundle: true, platform: 'node', format: 'cjs', outfile: out, logLevel: 'error' })
esbuild.buildSync({ entryPoints: ['src/content/tracks.ts'], bundle: true, platform: 'node', format: 'cjs', outfile: out + '.tracks.cjs', logLevel: 'error' })
const { lessons } = require(out)
const { tracks } = require(out + '.tracks.cjs')
const icons = new Set((fs.readFileSync('src/icons.tsx', 'utf8').match(/import \{([\s\S]*?)\} from 'lucide'/)[1].match(/[A-Za-z0-9]+/g)))
const tones = new Set(['blue', 'coral', 'yellow', 'mint', 'violet'])
const kinds = new Set(['visit', 'lead', 'sale', 'view', 'msg', 'cash'])
const tags = new Set(['PROBLEM', 'TECHNIQUE', 'EXAMPLE', 'BEFORE/AFTER', 'PITFALL', 'CASE'])
let problems = 0
const bad = (slug, msg) => { problems++; console.log(`  [${slug}] ${msg}`) }
const slugs = new Set()
for (const l of lessons) {
  if (slugs.has(l.slug)) bad(l.slug, 'duplicate slug')
  slugs.add(l.slug)
  const ids = new Set(l.scene.nodes.map((n) => n.id))
  if (ids.size !== l.scene.nodes.length) bad(l.slug, 'duplicate node id')
  const links = new Map(l.scene.links.map((k) => [k.id, k]))
  if (links.size !== l.scene.links.length) bad(l.slug, 'duplicate link id')
  for (const n of l.scene.nodes) {
    if (!icons.has(n.icon)) bad(l.slug, `unknown node icon ${n.icon}`)
    if (!tones.has(n.tone)) bad(l.slug, `bad tone ${n.tone}`)
    if (n.x < 60 || n.x > 760) bad(l.slug, `node ${n.id} x=${n.x} outside the board`)
  }
  for (const k of l.scene.links) if (!ids.has(k.from) || !ids.has(k.to)) bad(l.slug, `link ${k.id} points at a missing node`)
  if (l.scene.nodes.length > 6) bad(l.slug, 'more than 6 nodes')
  const mids = new Set(l.metrics.map((m) => m.id))
  for (const m of l.metrics) if (!icons.has(m.icon)) bad(l.slug, `unknown metric icon ${m.icon}`)
  l.learn.forEach((x) => { if (x.step < 1 || x.step > l.steps.length) bad(l.slug, `learn step ${x.step} out of range`) })
  if (l.steps.length < 4 || l.steps.length > 6) bad(l.slug, `${l.steps.length} steps`)
  const tr = tracks.find((t) => t.id === l.track)
  if (!tr) bad(l.slug, `unknown track ${l.track}`)
  else if (!tr.lessons.some((x) => x.slug === l.slug)) bad(l.slug, 'not listed in tracks.ts')
  l.steps.forEach((s, i) => {
    const w = `step ${i + 1}`
    if (!tags.has(s.tag)) bad(l.slug, `${w} tag ${s.tag}`)
    if (/\u2014/.test(JSON.stringify({ ...s, metrics: undefined }))) bad(l.slug, `${w} has an em dash`)
    const st = s.state
    for (const id of st.show ?? []) if (!ids.has(id)) bad(l.slug, `${w} show: ${id}`)
    if (st.hl && !ids.has(st.hl)) bad(l.slug, `${w} hl: ${st.hl}`)
    for (const id of Object.keys(st.labels ?? {})) if (!ids.has(id)) bad(l.slug, `${w} labels: ${id}`)
    for (const id of Object.keys(st.meters ?? {})) if (!ids.has(id)) bad(l.slug, `${w} meters: ${id}`)
    if (st.callout && !ids.has(st.callout.node)) bad(l.slug, `${w} callout node ${st.callout.node}`)
    if ((st.calc ?? []).length > 5) bad(l.slug, `${w} calc has ${st.calc.length} lines`)
    for (const f of st.flows ?? []) {
      if (!kinds.has(f.kind)) bad(l.slug, `${w} flow kind ${f.kind}`)
      for (const r of f.route) if (!links.has(r)) bad(l.slug, `${w} flow route ${r}`)
      if ((f.pass ?? []).length > f.route.length) bad(l.slug, `${w} pass longer than route`)
      for (let j = 1; j < f.route.length; j++) {
        const a = links.get(f.route[j - 1]), b = links.get(f.route[j])
        if (a && b && a.to !== b.from) bad(l.slug, `${w} route ${f.route[j - 1]}>${f.route[j]} is not connected`)
      }
    }
    for (const k of Object.keys(s.metrics ?? {})) if (!mids.has(k)) bad(l.slug, `${w} metric ${k}`)
  })
}
console.log(`${lessons.length} lessons checked, ${problems} problem(s)`)
if (problems) process.exit(1)
