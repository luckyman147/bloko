const path = require('path')
// run from the project root: node scripts/validate-practice.cjs
const esbuild = require('esbuild')
const out = path.join(require('os').tmpdir(), 'md-practice.cjs')
esbuild.buildSync({ entryPoints: ['src/content/practice.ts'], bundle: true, platform: 'node', format: 'cjs', outfile: out, logLevel: 'error' })
const { exercises } = require(out)
const kinds = new Set(['visit', 'lead', 'sale', 'view', 'msg', 'cash'])
const groups = new Set(['Fix the campaign', 'Spot the weak point', 'Do the math', 'Quick check'])
const verdicts = new Set(['best', 'ok', 'bad'])
let problems = 0
const bad = (id, msg) => { problems++; console.log(`  [${id}] ${msg}`) }
const seen = new Set()
function checkState(id, where, st, scene) {
  const ids = new Set(scene.nodes.map((n) => n.id))
  const links = new Map(scene.links.map((k) => [k.id, k]))
  for (const x of st.show ?? []) if (!ids.has(x)) bad(id, `${where} show ${x}`)
  if (st.hl && !ids.has(st.hl)) bad(id, `${where} hl ${st.hl}`)
  for (const x of Object.keys(st.labels ?? {})) if (!ids.has(x)) bad(id, `${where} labels ${x}`)
  for (const x of Object.keys(st.meters ?? {})) if (!ids.has(x)) bad(id, `${where} meters ${x}`)
  if (st.callout && !ids.has(st.callout.node)) bad(id, `${where} callout ${st.callout.node}`)
  if ((st.calc ?? []).length > 5) bad(id, `${where} calc lines ${st.calc.length}`)
  for (const f of st.flows ?? []) {
    if (!kinds.has(f.kind)) bad(id, `${where} kind ${f.kind}`)
    for (const r of f.route) if (!links.has(r)) bad(id, `${where} route ${r}`)
    if ((f.pass ?? []).length > f.route.length) bad(id, `${where} pass longer than route`)
    for (let j = 1; j < f.route.length; j++) {
      const a = links.get(f.route[j - 1]), b = links.get(f.route[j])
      if (a && b && a.to !== b.from) bad(id, `${where} route ${f.route[j - 1]}>${f.route[j]} not connected`)
    }
  }
}
for (const e of exercises) {
  if (seen.has(e.id)) bad(e.id, 'duplicate id')
  seen.add(e.id)
  if (!groups.has(e.group)) bad(e.id, `group ${e.group}`)
  if (!e.scene || !e.scene.nodes) { bad(e.id, 'no scene'); continue }
  if (e.options.length !== 4) bad(e.id, `${e.options.length} options`)
  const best = e.options.filter((o) => o.verdict === 'best').length
  if (best !== 1) bad(e.id, `${best} best options`)
  for (const o of e.options) {
    if (!verdicts.has(o.verdict)) bad(e.id, `verdict ${o.verdict}`)
    for (const k of Object.keys(o.metrics)) if (!(k in e.metricLabels)) bad(e.id, `option metric ${k}`)
    if (/\*\*/.test(o.result + e.situation + e.question + e.takeaway)) bad(e.id, 'markdown asterisks in plain text')
    if (/\u2014/.test(o.result + e.situation + e.takeaway)) bad(e.id, 'em dash')
    checkState(e.id, 'option', o.state, e.scene)
  }
  for (const k of Object.keys(e.start.metrics)) if (!(k in e.metricLabels)) bad(e.id, `start metric ${k}`)
  checkState(e.id, 'start', e.start.state, e.scene)
}
const bySlug = {}
for (const e of exercises) bySlug[e.lesson] = (bySlug[e.lesson] || 0) + 1
console.log(`${exercises.length} exercises checked, ${problems} problem(s)`)
console.log('lessons with practice:', Object.keys(bySlug).length)
if (problems) process.exit(1)
