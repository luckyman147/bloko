const fs = require('fs')
const en = require('../i18n-work/en.json')
fs.mkdirSync('i18n-work/chunks', { recursive: true })
fs.mkdirSync('i18n-work/out', { recursive: true })
const owner = (k, last) => {
  const p = k.split('.')
  if (p[0] === 'sc') return last // scene labels travel with the lesson that introduced them
  if (p[0] === 'ui') return 'ui'
  return p[0] + '.' + p[1]
}
const groups = []
let last = 'ui'
for (const [k, v] of Object.entries(en)) {
  const o = owner(k, last)
  last = o
  const g = groups[groups.length - 1]
  if (g && g.owner === o) g.items.push([k, v])
  else groups.push({ owner: o, items: [[k, v]] })
}
const words = (items) => items.reduce((n, [, v]) => n + v.split(/\s+/).length, 0)
const LIMIT = 4300
const chunks = []
let cur = []
let w = 0
for (const g of groups) {
  const gw = words(g.items)
  if (cur.length && w + gw > LIMIT) { chunks.push(cur); cur = []; w = 0 }
  cur.push(...g.items)
  w += gw
}
if (cur.length) chunks.push(cur)
chunks.forEach((items, i) => {
  const name = 'c' + String(i + 1).padStart(2, '0')
  fs.writeFileSync(`i18n-work/chunks/${name}.en.json`, JSON.stringify(Object.fromEntries(items), null, 1))
  console.log(name, items.length, 'keys', words(items), 'words', items[0][0], '...', items[items.length - 1][0])
})
