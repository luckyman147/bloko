import { iconNode } from '../icons'
import type { FlowSpec, Kind, LinkDef, NodeDef, SceneDef, StageState } from '../types'

/**
 * A small SVG scene engine (written from scratch for this project).
 *  - one <svg>, layered <g>s, a single requestAnimationFrame loop with clamped dt
 *  - the scene is data; the board is a function of a StageState
 *  - boxes are 3D blocks (front, top and side faces) sized to their text, with a floor shadow
 *  - links are pipes; packets are spheres, cubes and coins that hop along them
 *  - boxes enter with a staggered spring, float, squish when hit, pulse when highlighted
 *  - the camera (viewBox) eases toward the highlighted box
 */
const NS = 'http://www.w3.org/2000/svg'
const H = 62 // front face height
const BASE_DX = 24 // how far a block's depth shows to the right (the viewing angle sways with the pointer)
const BASE_DY = -16 // and upwards
const SPEED = 150
const ZOOM = 1.08

function el<K extends keyof SVGElementTagNameMap>(
  tag: K,
  attrs: Record<string, string | number> = {},
  parent?: Element,
): SVGElementTagNameMap[K] {
  const e = document.createElementNS(NS, tag)
  for (const k in attrs) e.setAttribute(k, String(attrs[k]))
  parent?.appendChild(e)
  return e
}

const measure = document.createElement('canvas').getContext('2d')!
const cssVar = (n: string) => getComputedStyle(document.documentElement).getPropertyValue(n) || 'sans-serif'

function textWidth(text: string, font: string) {
  measure.font = font
  return measure.measureText(text).width
}

interface NV {
  def: NodeDef
  w: number
  g: SVGGElement
  shadow: SVGEllipseElement
  ring: SVGRectElement
  card: SVGRectElement
  faceT: SVGPolygonElement
  faceR: SVGPolygonElement
  ped: SVGRectElement
  pedR: SVGPolygonElement
  sheen: SVGPolygonElement
  ico: SVGGElement
  label: SVGTextElement
  sub: SVGTextElement
  badge: SVGGElement
  badgeRect: SVGRectElement
  badgeT: SVGTextElement
  meter: SVGGElement
  mbg: SVGRectElement
  mfill: SVGRectElement
  crowd: SVGGElement | null
  people: SVGGElement[]
  vis: number
  visT: number
  s: number
  sv: number
  enterAt: number
  hl: number
  hlT: number
  m: number
  mT: number
  mv: number
  mvT: number
  count: number
  lastC: number
  pop: number
  hit: number
  phase: number
  src: boolean
  srcV: number
}
interface LV {
  def: LinkDef
  g: SVGGElement
  parts: SVGPathElement[]
  path: SVGPathElement
  len: number
}
interface Pk {
  g: SVGGElement
  body: SVGGElement
  shadow: SVGEllipseElement
  kind: Kind
  spec: FlowSpec
  route: string[]
  pass: number[]
  seg: number
  d: number
  dieAt: number | null
  back: boolean
}
interface Cam {
  x: number
  y: number
  w: number
  h: number
}

export class Stage {
  private nodes = new Map<string, NV>()
  private links = new Map<string, LV>()
  private packets: Pk[] = []
  private flows: { spec: FlowSpec; acc: number }[] = []
  private state: StageState = {}
  private gShadows: SVGGElement
  private gLinks: SVGGElement
  private gPackets: SVGGElement
  private gNodes: SVGGElement
  private gOver: SVGGElement
  private callout: SVGGElement
  private calloutRect: SVGRectElement
  private calloutText: SVGTextElement
  private cvis = 0
  private cvisT = 0
  private raf = 0
  private last = 0
  private timers: number[] = []
  private gone = false
  private framed = false
  private vh: number
  private cam: Cam
  private camT: Cam
  private dx = BASE_DX
  private dy = BASE_DY
  private px = 0
  private py = 0
  private onMove = (e: PointerEvent) => {
    const r = this.svg.getBoundingClientRect()
    this.px = (e.clientX - r.left) / r.width - 0.5
    this.py = (e.clientY - r.top) / r.height - 0.5
  }
  private onLeave = () => {
    this.px = 0
    this.py = 0
  }
  paused = false
  reduced = false

  constructor(
    private svg: SVGSVGElement,
    scene: SceneDef,
  ) {
    svg.innerHTML = ''
    this.vh = scene.h ?? 440
    this.cam = { x: 0, y: 0, w: 800, h: this.vh }
    this.camT = { ...this.cam }
    svg.setAttribute('viewBox', `0 0 800 ${this.vh}`)
    this.reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
    const defs = el('defs', {}, svg)
    const stripes = el('pattern', { id: 'p-stripes', width: 14, height: 14, patternUnits: 'userSpaceOnUse', patternTransform: 'rotate(45)' }, defs)
    el('rect', { width: 14, height: 14, fill: '#ffffff' }, stripes)
    el('rect', { width: 7, height: 14, fill: '#56b8ff' }, stripes)
    const dotsP = el('pattern', { id: 'p-dots', width: 12, height: 12, patternUnits: 'userSpaceOnUse' }, defs)
    el('rect', { width: 12, height: 12, fill: '#ffffff' }, dotsP)
    el('circle', { cx: 6, cy: 6, r: 3, fill: '#56b8ff' }, dotsP)
    // isometric floor tiles
    const tile = el('pattern', { id: 'dots', width: 28, height: 14, patternUnits: 'userSpaceOnUse' }, defs)
    el('path', { d: 'M0 0L28 14M28 0L0 14', class: 'stage-grid' }, tile)
    el('rect', { x: -400, y: -400, width: 1600, height: this.vh + 800, fill: 'url(#dots)' }, svg)
    const vig = el('radialGradient', { id: 'vig', gradientUnits: 'userSpaceOnUse', cx: 400, cy: this.vh / 2, r: 520 }, defs)
    el('stop', { offset: '0.5', 'stop-color': '#0b0b0f', 'stop-opacity': 0 }, vig)
    el('stop', { offset: '1', 'stop-color': '#0b0b0f', 'stop-opacity': 0.12 }, vig)
    el('rect', { x: -400, y: -400, width: 1600, height: this.vh + 800, fill: 'url(#vig)' }, svg)
    svg.addEventListener('pointermove', this.onMove)
    svg.addEventListener('pointerleave', this.onLeave)
    this.gShadows = el('g', { class: 'layer-shadows' }, svg)
    this.gLinks = el('g', { class: 'layer-links' }, svg)
    this.gPackets = el('g', { class: 'layer-packets' }, svg)
    this.gNodes = el('g', { class: 'layer-nodes' }, svg)
    this.gOver = el('g', { class: 'layer-over' }, svg)
    this.callout = el('g', { class: 'callout', opacity: 0 }, this.gOver)
    this.calloutRect = el('rect', { rx: 10, height: 26 }, this.callout)
    this.calloutText = el('text', { 'text-anchor': 'middle', y: 17 }, this.callout)
    this.build(scene)
    this.refit()
    this.cam = { ...this.camT }
    document.fonts?.ready.then(() => {
      if (!this.gone) this.refit()
    })
    this.last = performance.now()
    const loop = (t: number) => {
      this.tick(t)
      this.raf = requestAnimationFrame(loop)
    }
    this.raf = requestAnimationFrame(loop)
  }

  private build(scene: SceneDef) {
    let idx = 0
    for (const def of scene.nodes) {
      const w = def.w ?? 150
      const shadow = el('ellipse', { class: 'nshadow', rx: w / 2 + 8, ry: 8, opacity: 0 }, this.gShadows)
      const g = el('g', { class: `node tone-${def.tone}` }, this.gNodes)
      const ring = el('rect', { class: 'ring', rx: 14, opacity: 0 }, g)
      const pedR = el('polygon', { class: 'pedr' }, g)
      const ped = el('rect', { class: 'ped', rx: 2 }, g)
      const faceR = el('polygon', { class: 'face face-r' }, g)
      const faceT = el('polygon', { class: 'face face-t' }, g)
      const card = el('rect', { class: 'card', height: H, rx: 3 }, g)
      const sheen = el('polygon', { class: 'sheen' }, g)
      const ico = el('g', { class: 'ico', transform: `translate(13 ${H / 2 - 10}) scale(0.833)` }, g)
      for (const [tag, attrs] of iconNode(def.icon)) {
        const child = document.createElementNS(NS, tag)
        for (const k in attrs) child.setAttribute(k, attrs[k])
        ico.appendChild(child)
      }
      const label = el('text', { class: 'label', x: 42, y: 27 }, g)
      label.textContent = def.label
      const sub = el('text', { class: 'sub', x: 42, y: 44 }, g)
      sub.textContent = def.sub ?? ''
      const meter = el('g', { class: 'meter', opacity: 0 }, g)
      const mbg = el('rect', { class: 'mbg', x: 12, y: 52, height: 5, rx: 2.5 }, meter)
      const mfill = el('rect', { class: 'mfill', x: 12, y: 52, width: 0, height: 5, rx: 2.5 }, meter)
      const badge = el('g', { class: 'badge', opacity: 0 }, g)
      const badgeRect = el('rect', { y: this.dy - 12, width: 54, height: 20, rx: 4 }, badge)
      const badgeT = el('text', { y: this.dy + 3, 'text-anchor': 'middle' }, badge)
      let crowd: SVGGElement | null = null
      const people: SVGGElement[] = []
      if (def.crowd) {
        crowd = el('g', { class: 'crowd', opacity: 0 }, g)
        for (let i = 0; i < 5; i++) {
          const p = el('g', { class: 'person' }, crowd)
          el('circle', { cy: -29, r: 4.4 }, p)
          el('path', { d: 'M-5.5,-22 Q0,-26.5 5.5,-22 L5.5,-11 Q0,-8 -5.5,-11 Z' }, p)
          people.push(p)
        }
      }
      this.nodes.set(def.id, {
        def, w, g, shadow, ring, card, faceT, faceR, ped, pedR, sheen, ico, label, sub, badge, badgeRect, badgeT, meter, mbg, mfill, crowd, people,
        vis: 0, visT: 1, s: 0.4, sv: 0, enterAt: 0, hl: 0, hlT: 0, m: 0, mT: 0, mv: 0, mvT: 0,
        count: 0, lastC: -1, pop: 0, hit: 0, phase: idx++ * 1.7, src: false, srcV: 0,
      })
    }
    for (const def of scene.links) {
      const g = el('g', { class: 'pipe', opacity: 0 }, this.gLinks)
      const sh = el('path', { class: 'pipe-shadow' }, g)
      const body = el('path', { class: 'pipe-body' }, g)
      const path = el('path', { class: 'link' }, g)
      const hi = el('path', { class: 'pipe-hi' }, g)
      this.links.set(def.id, { def, g, parts: [sh, body, path, hi], path, len: 1 })
    }
  }

  /** Size every block to its text, then re-route the pipes. Called again once fonts have loaded. */
  private refit() {
    for (const n of this.nodes.values()) this.fit(n)
    this.layoutLinks()
    this.camT = this.target()
  }

  private fit(n: NV) {
    const label = n.def.label.toUpperCase()
    const sub = n.sub.textContent ?? ''
    const lw = textWidth(label, `400 14px ${cssVar('--display')}`) * 1.03
    const sw = textWidth(sub, `700 10.5px ${cssVar('--read')}`)
    const maxW = (n.def.w ?? 150) + 10
    const w = Math.round(Math.min(maxW, Math.max(100, Math.max(lw, sw) + 58)))
    n.w = w
    const avail = w - 58
    const squeeze = (t: SVGTextElement, natural: number) => {
      if (natural > avail) {
        t.setAttribute('textLength', String(avail))
        t.setAttribute('lengthAdjust', 'spacingAndGlyphs')
      } else {
        t.removeAttribute('textLength')
        t.removeAttribute('lengthAdjust')
      }
    }
    squeeze(n.label, lw)
    squeeze(n.sub, sw)
    n.card.setAttribute('width', String(w))
    this.orient(n)
    n.faceT.setAttribute('points', `0,0 ${w},0 ${w + this.dx},${this.dy} ${this.dx},${this.dy}`)
    n.faceR.setAttribute('points', `${w},0 ${w + this.dx},${this.dy} ${w + this.dx},${H + this.dy} ${w},${H}`)
    n.mbg.setAttribute('width', String(w - 24))
    n.badge.setAttribute('transform', `translate(${w + this.dx - 52} 0)`)
    n.badgeRect.setAttribute('x', '0')
    n.badgeT.setAttribute('x', '27')
    n.shadow.setAttribute('rx', String(w / 2 + 10))
  }

  /** Redraw a block's top, side and pedestal faces for the current viewing angle. */
  private orient(n: NV) {
    const w = n.w
    const dx = this.dx
    const dy = this.dy
    n.faceT.setAttribute('points', `0,0 ${w},0 ${w + dx},${dy} ${dx},${dy}`)
    n.faceR.setAttribute('points', `${w},0 ${w + dx},${dy} ${w + dx},${H + dy} ${w},${H}`)
    n.ped.setAttribute('x', '-5')
    n.ped.setAttribute('y', String(H - 1))
    n.ped.setAttribute('width', String(w + 10))
    n.ped.setAttribute('height', '11')
    const px = dx * 0.55
    const py = dy * 0.55
    n.pedR.setAttribute('points', `${w + 5},${H - 1} ${w + 5 + px},${H - 1 + py} ${w + 5 + px},${H + 10 + py} ${w + 5},${H + 10}`)
    n.sheen.setAttribute('points', `0,0 ${w * 0.5},0 ${w * 0.26},${H} 0,${H}`)
  }

  /** The camera that frames every block, centred on the content, with a margin. Never crops anything. */
  private framing() {
    let minX = Infinity
    let maxX = -Infinity
    let minY = Infinity
    let maxY = -Infinity
    const shown = [...this.nodes.values()].filter((n) => n.visT > 0.5)
    for (const n of shown.length ? shown : this.nodes.values()) {
      minX = Math.min(minX, n.def.x - n.w / 2)
      maxX = Math.max(maxX, n.def.x + n.w / 2 + BASE_DX + 6)
      minY = Math.min(minY, n.def.y - H / 2 + BASE_DY - (n.def.crowd ? 38 : 8))
      maxY = Math.max(maxY, n.def.y + H / 2 + 30)
    }
    const aspect = this.vh / 800
    const w = Math.max(520, maxX - minX + 72, (maxY - minY + 56) / aspect)
    const h = w * aspect
    const full: Cam = { x: (minX + maxX) / 2 - w / 2, y: (minY + maxY) / 2 - h / 2, w, h }
    return { full, minX, maxX, minY, maxY }
  }

  /** Where the camera should be for the current step: the full view, or eased in on the highlighted block. */
  private target(): Cam {
    const f = this.framing()
    const hn = this.state.hl ? this.nodes.get(this.state.hl) : undefined
    if (!hn || this.reduced) return f.full
    const w = f.full.w / ZOOM
    const h = f.full.h / ZOOM
    // zoom only if every block still fits inside the zoomed window
    if (w < f.maxX - f.minX + 56 || h < f.maxY - f.minY + 20) return f.full
    const clamp = (v: number, lo: number, hi: number) => Math.min(Math.max(v, lo), hi)
    return {
      w,
      h,
      x: clamp(hn.def.x + this.dx / 2 - w / 2, f.maxX + 28 - w, f.minX - 28),
      y: clamp(hn.def.y - h / 2, f.maxY + 10 - h, f.minY - 10),
    }
  }

  private layoutLinks() {
    for (const l of this.links.values()) {
      const a = this.nodes.get(l.def.from)!
      const b = this.nodes.get(l.def.to)!
      const ca = { x: a.def.x + this.dx / 2, y: a.def.y + this.dy / 2 }
      const cb = { x: b.def.x + this.dx / 2, y: b.def.y + this.dy / 2 }
      const p1 = this.edge(ca, cb, a.w)
      const p2 = this.edge(cb, ca, b.w)
      const mx = (p1.x + p2.x) / 2
      const my = (p1.y + p2.y) / 2
      const dx = p2.x - p1.x
      const dy = p2.y - p1.y
      const n = Math.hypot(dx, dy) || 1
      const bend = l.def.bend ?? 0
      const d = `M${p1.x},${p1.y} Q${mx - (dy / n) * bend},${my + (dx / n) * bend} ${p2.x},${p2.y}`
      l.parts.forEach((p) => p.setAttribute('d', d))
      l.parts[3].setAttribute('transform', 'translate(-1.2 -1.6)')
      l.parts[0].setAttribute('transform', 'translate(6 12)')
      l.len = l.path.getTotalLength()
    }
  }

  private edge(c: { x: number; y: number }, t: { x: number; y: number }, w: number) {
    const dx = t.x - c.x
    const dy = t.y - c.y
    const s = Math.min((w / 2 + this.dx / 2 + 8) / (Math.abs(dx) || 1e-9), (H / 2 + 12) / (Math.abs(dy) || 1e-9))
    return { x: c.x + dx * s, y: c.y + dy * s }
  }

  applyState(state: StageState) {
    this.state = state
    const show = state.show
    const now = performance.now()
    let entering = 0
    for (const [id, n] of this.nodes) {
      const wasOn = n.visT > 0.5
      n.visT = !show || show.includes(id) ? 1 : 0
      n.enterAt = n.visT && !wasOn && !this.reduced ? now + 80 + entering++ * 150 : 0
      n.hlT = state.hl === id ? 1 : 0
      const m = state.meters?.[id]
      n.mvT = m === undefined ? 0 : 1
      if (m !== undefined) n.mT = m
      n.sub.textContent = state.labels?.[id] ?? n.def.sub ?? ''
      n.count = 0
      n.lastC = -1
      n.src = false
      if (this.reduced) {
        n.vis = n.visT
        n.s = n.visT ? 1 : 0.4
        n.hl = n.hlT
        n.m = n.mT
        n.mv = n.mvT
      }
    }
    this.refit()
    for (const p of this.packets) p.g.remove()
    this.packets = []
    this.flows = (state.flows ?? []).map((spec) => ({ spec, acc: Math.random() * 0.5 }))
    for (const f of this.flows) {
      const first = this.links.get(f.spec.route[0])
      if (first) this.nodes.get(first.def.from)!.src = true
    }
    if (this.reduced && state.counts) this.expectedCounts()
    this.camT = this.target()
    if (!this.framed || this.reduced) {
      this.cam = { ...this.camT }
      this.framed = true
    }
    if (state.callout) {
      const n = this.nodes.get(state.callout.node)
      if (n) {
        const text = state.callout.text
        const w = Math.max(60, text.length * 6.6 + 22)
        this.calloutText.textContent = text
        this.calloutRect.setAttribute('width', String(w))
        this.calloutText.setAttribute('x', String(w / 2))
        this.callout.setAttribute('transform', `translate(${n.def.x + this.dx / 2 - w / 2},${n.def.y - H / 2 - 44})`)
        this.cvisT = 1
      }
    } else this.cvisT = 0
    if (this.reduced) {
      this.cvis = this.cvisT
      this.tick(performance.now())
    }
  }

  private expectedCounts() {
    for (const f of this.flows) {
      const first = this.links.get(f.spec.route[0])
      if (!first) continue
      let c = f.spec.rate * 6
      this.nodes.get(first.def.from)!.count += c
      f.spec.route.forEach((id, i) => {
        c *= f.spec.pass?.[i] ?? 1
        const l = this.links.get(id)
        if (l) this.nodes.get(l.def.to)!.count += c
      })
    }
  }

  replay() {
    this.applyState(this.state)
  }
  togglePause() {
    this.paused = !this.paused
    return this.paused
  }

  private makePacket(kind: Kind, g: SVGGElement) {
    const shadow = el('ellipse', { class: 'pshadow', cx: 1, cy: 10, rx: 5.5, ry: 2.4 }, g)
    const body = el('g', { class: 'pbody' }, g)
    if (kind === 'msg') {
      el('polygon', { class: 'cube cube-t', points: '0,-7 7,-3.5 0,0 -7,-3.5' }, body)
      el('polygon', { class: 'cube cube-l', points: '-7,-3.5 0,0 0,7 -7,3.5' }, body)
      el('polygon', { class: 'cube cube-r', points: '0,0 7,-3.5 7,3.5 0,7' }, body)
    } else if (kind === 'cash') {
      el('ellipse', { class: 'coin-side', cy: 2.6, rx: 6.4, ry: 3.4 }, body)
      el('rect', { class: 'coin-side', x: -6.4, y: -0.6, width: 12.8, height: 3.2 }, body)
      el('ellipse', { class: 'shape', cy: -0.6, rx: 6.4, ry: 3.4 }, body)
    } else {
      el('circle', { class: 'shape', r: 6 }, body)
      el('circle', { class: 'shade', cx: 1.6, cy: 2, r: 4 }, body)
      el('circle', { class: 'spec', cx: -2, cy: -2.2, r: 1.8 }, body)
    }
    return { body, shadow }
  }

  private launch(spec: FlowSpec) {
    if (!spec.route.every((id) => this.links.has(id))) return
    const first = this.links.get(spec.route[0])!
    const from = this.nodes.get(first.def.from)!
    if (from.vis < 0.5) return
    if (this.state.counts) from.count++
    from.hit = Math.max(from.hit, 0.45)
    const g = el('g', { class: `pkt pkt--${spec.kind}` }, this.gPackets)
    const { body, shadow } = this.makePacket(spec.kind, g)
    const p: Pk = { g, body, shadow, kind: spec.kind, spec, route: spec.route, pass: spec.pass ?? [], seg: 0, d: 0, dieAt: null, back: false }
    this.roll(p)
    this.packets.push(p)
  }
  private roll(p: Pk) {
    const l = this.links.get(p.route[p.seg])!
    p.dieAt = Math.random() > (p.pass[p.seg] ?? 1) ? l.len * 0.55 : null
  }

  private burst(x: number, y: number, kind: 'fail' | 'win') {
    const g = el('g', { class: `fx fx--${kind}`, transform: `translate(${x} ${y + 6})` }, this.gPackets)
    el('ellipse', { rx: 7, ry: 3.2, class: 'fx-ring' }, g)
    if (kind === 'fail') el('path', { d: 'M-4,-9 L4,-1 M4,-9 L-4,-1', class: 'fx-x' }, g)
    this.timers.push(window.setTimeout(() => g.remove(), 700))
  }

  private tick(now: number) {
    const dt = Math.min(0.05, (now - this.last) / 1000)
    this.last = now
    const t = now / 1000
    const k = this.reduced ? 1 : 1 - Math.exp(-dt * 9)

    if (this.reduced) this.cam = { ...this.camT }
    else {
      const kc = 1 - Math.exp(-dt * 3.2)
      this.cam.x += (this.camT.x - this.cam.x) * kc
      this.cam.y += (this.camT.y - this.cam.y) * kc
      this.cam.w += (this.camT.w - this.cam.w) * kc
      this.cam.h += (this.camT.h - this.cam.h) * kc
    }
    this.svg.setAttribute('viewBox', `${this.cam.x.toFixed(2)} ${this.cam.y.toFixed(2)} ${this.cam.w.toFixed(2)} ${this.cam.h.toFixed(2)}`)

    if (!this.reduced) {
      const kv = 1 - Math.exp(-dt * 6)
      this.dx += (BASE_DX + this.px * 16 + Math.sin(t * 0.6) * 2.5 - this.dx) * kv
      this.dy += (BASE_DY + this.py * 8 + Math.cos(t * 0.5) * 1.2 - this.dy) * kv
    }
    for (const n of this.nodes.values()) {
      this.orient(n)
      const want = now >= n.enterAt ? n.visT : 0
      n.vis += (want - n.vis) * (this.reduced ? 1 : 1 - Math.exp(-dt * 12))
      const target = want ? 1 : 0.4
      if (this.reduced) n.s = target
      else {
        n.sv += (target - n.s) * 230 * dt
        n.sv *= Math.exp(-dt * 11)
        n.s += n.sv * dt
      }
      n.hl += (n.hlT - n.hl) * k
      n.m += (n.mT - n.m) * k
      n.mv += (n.mvT - n.mv) * k
      n.srcV += ((n.src ? 1 : 0) - n.srcV) * k
      n.hit *= Math.exp(-dt * 9)
      n.pop *= Math.exp(-dt * 8)
      const bob = this.reduced || !want ? 0 : Math.sin(t * 1.6 + n.phase) * 2.4
      const shake = !this.reduced && n.m > 0.85 && n.mv > 0.5 ? Math.sin(t * 52) * 1.6 : 0
      const sc = Math.max(0.01, n.s * (1 + 0.035 * n.hl) * (1 - 0.08 * n.hit))
      const { x, y } = n.def
      n.g.setAttribute('transform', `translate(${x + shake},${y + bob + 3 * n.hit - 8 * n.hl}) scale(${sc}) translate(${-n.w / 2},${-H / 2})`)
      n.g.setAttribute('opacity', String(Math.min(1, n.vis)))
      n.g.classList.toggle('hl', n.hl > 0.5)
      // floor shadow stays on the floor while the block floats
      const lift = Math.max(0, 1 - (bob + 4) / 14)
      n.shadow.setAttribute('transform', `translate(${x + this.dx * 0.7} ${y + H / 2 + 14}) scale(${(sc * (0.92 + 0.08 * lift) * (1 - 0.14 * n.hl)).toFixed(3)} ${sc.toFixed(3)})`)
      n.shadow.setAttribute('opacity', String(Math.min(1, n.vis) * 0.42))
      const pulse = this.reduced ? 1 : 0.55 + 0.45 * Math.sin(t * 5)
      const infl = this.reduced ? 7 : 6 + 3.5 * Math.sin(t * 5)
      n.ring.setAttribute('opacity', String(n.hl * pulse))
      n.ring.setAttribute('x', String(-infl))
      n.ring.setAttribute('y', String(this.dy - infl))
      n.ring.setAttribute('width', String(n.w + this.dx + infl * 2))
      n.ring.setAttribute('height', String(H - this.dy + infl * 2))
      // the live counters are switched off: the badge stays hidden
      n.badge.setAttribute('opacity', '0')
      n.meter.setAttribute('opacity', String(n.mv))
      n.mfill.setAttribute('width', String(Math.max(0, (n.w - 24) * n.m)))
      if (n.crowd) {
        n.crowd.setAttribute('opacity', String(Math.min(1, n.vis) * n.srcV))
        n.people.forEach((p, i) => {
          const px = 22 + i * ((n.w - 44) / 4)
          const jump = this.reduced ? 0 : Math.abs(Math.sin(t * 3.4 + i * 1.3)) * 6 * (this.paused ? 0 : 1)
          p.setAttribute('transform', `translate(${px.toFixed(1)} ${(this.dy - jump).toFixed(1)})`)
        })
      }
    }
    for (const l of this.links.values()) {
      const v = Math.min(this.nodes.get(l.def.from)!.vis, this.nodes.get(l.def.to)!.vis)
      l.g.setAttribute('opacity', String(Math.min(1, v)))
    }
    this.cvis += (this.cvisT - this.cvis) * k
    this.callout.setAttribute('opacity', String(this.cvis))

    if (this.paused || this.reduced) return
    for (const f of this.flows) {
      f.acc += dt * f.spec.rate
      while (f.acc >= 1) {
        f.acc -= 1
        this.launch(f.spec)
      }
    }
    const keep: Pk[] = []
    for (const p of this.packets) {
      const l = this.links.get(p.route[p.seg])
      if (!l) {
        p.g.remove()
        continue
      }
      const step = SPEED * dt
      if (!p.back) {
        p.d += step
        const target = p.dieAt ?? l.len
        if (p.d >= target) {
          const pt = l.path.getPointAtLength(Math.min(p.d, l.len))
          if (p.dieAt !== null) {
            this.burst(pt.x, pt.y, 'fail')
            p.g.remove()
            continue
          }
          const to = this.nodes.get(l.def.to)!
          if (this.state.counts) to.count++
          to.hit = 1
          if (p.seg < p.route.length - 1) {
            p.seg++
            p.d = 0
            this.roll(p)
          } else if (p.spec.back) {
            p.back = true
            p.g.classList.add('pkt--resp')
            p.d = l.len
            this.burst(pt.x, pt.y, 'win')
          } else {
            this.burst(pt.x, pt.y, 'win')
            p.g.remove()
            continue
          }
        }
      } else {
        p.d -= step
        if (p.d <= 0) {
          if (p.seg > 0) {
            p.seg--
            p.d = this.links.get(p.route[p.seg])!.len
          } else {
            this.nodes.get(l.def.from)!.hit = 0.8
            p.g.remove()
            continue
          }
        }
      }
      const cur = this.links.get(p.route[p.seg])!
      const dd = Math.max(0, Math.min(p.d, cur.len))
      const pt = cur.path.getPointAtLength(dd)
      const hop = Math.abs(Math.sin(p.d * 0.075)) * 4.5
      p.g.setAttribute('transform', `translate(${pt.x.toFixed(1)} ${pt.y.toFixed(1)})`)
      p.body.setAttribute('transform', `translate(0 ${(-4 - hop).toFixed(1)})`)
      p.shadow.setAttribute('rx', (5.5 - hop * 0.35).toFixed(2))
      p.shadow.setAttribute('opacity', (0.55 - hop * 0.05).toFixed(2))
      keep.push(p)
    }
    this.packets = keep
  }

  destroy() {
    this.gone = true
    this.svg.removeEventListener('pointermove', this.onMove)
    this.svg.removeEventListener('pointerleave', this.onLeave)
    cancelAnimationFrame(this.raf)
    this.timers.forEach(clearTimeout)
    this.svg.innerHTML = ''
  }
}
