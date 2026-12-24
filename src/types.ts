export type Kind = 'visit' | 'lead' | 'sale' | 'view' | 'msg' | 'cash'
export type Tone = 'blue' | 'coral' | 'yellow' | 'mint' | 'violet'

export interface NodeDef {
  id: string
  x: number
  y: number
  w?: number
  label: string
  sub?: string
  icon: string
  tone: Tone
  crowd?: boolean // draw a little crowd above the box while it sends traffic
}
export interface LinkDef {
  id: string
  from: string
  to: string
  bend?: number
}
export interface SceneDef {
  id: string
  h?: number
  nodes: NodeDef[]
  links: LinkDef[]
}
export interface FlowSpec {
  route: string[]
  rate: number // packets per second
  kind: Kind
  pass?: number[] // probability of surviving each link in the route
  back?: boolean // after arriving, travel back along the route (a request and its response)
}
/** What the stage should look like for one step. The stage is a pure function of this. */
export interface StageState {
  show?: string[] // node ids visible (default: all)
  hl?: string // highlighted node
  flows?: FlowSpec[]
  counts?: boolean // show live counters on nodes
  unit?: number // one packet counts as `unit` people
  labels?: Record<string, string> // override node sub-label
  meters?: Record<string, number> // 0..1 bar under node
  callout?: { node: string; text: string }
  calc?: string[] // formula panel lines (HTML overlay)
}
export interface Step {
  tag: string
  title: string
  body: string
  example?: { label: string; text: string }
  note?: { label: string; text: string }
  state: StageState
  metrics?: Record<string, string>
  /** longer explanation with more worked examples, shown as "Go deeper" */
  more?: string
}
export interface MetricDef {
  id: string
  label: string
  icon: string
}
export interface Lesson {
  slug: string
  track: string
  title: string
  minutes: number
  level: 'Beginner' | 'Intermediate'
  hook: string
  learn: { text: string; step: number }[]
  metrics: MetricDef[]
  scene: SceneDef
  steps: Step[]
  cheat: string[]
}
export interface Track {
  id: string
  code: string
  name: string
  blurb: string
  color: string
  lessons: { title: string; slug?: string }[]
}
