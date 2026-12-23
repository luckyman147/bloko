import type { SceneDef, StageState } from '../types'
import { fl, funnelScene, shootScene } from './scenes'

export interface BpStage {
  label: string
  title: string
  body: string
  items: { name: string; text: string }[]
  state: StageState
  metrics: Record<string, string>
}
export interface Blueprint {
  id: string
  title: string
  desc: string
  range: string
  icon: string
  scene: SceneDef
  metricLabels: Record<string, string>
  tags: string[]
  stages: BpStage[]
}

const f = (rate: number, pass: number[]): StageState => ({
  show: ['visit', 'engaged', 'signup', 'buy'],
  counts: true,
  unit: 10,
  flows: [fl(['l1', 'l2', 'l3'], rate, 'visit', pass)],
})

export const blueprints: Blueprint[] = [
  {
    id: 'local-shop',
    title: 'A local shop launch',
    desc: 'A neighbourhood bakery, salon or store winning its first regular customers.',
    range: '$100 to $10K / month',
    icon: 'Store',
    scene: funnelScene,
    metricLabels: { reach: 'Reach / mo', leads: 'Leads', cust: 'Customers', rev: 'Revenue (illustr.)' },
    tags: ['Local', 'Low budget', 'Word of mouth'],
    stages: [
      {
        label: '$100',
        title: 'Free and nearly free',
        body: 'At this size, your time is the budget. Win the first 20 customers by hand and learn what they say.',
        items: [
          { name: 'Google Business profile', text: 'Claim it, add photos, hours and a phone number. Ask every happy customer for a review.' },
          { name: 'One flyer + one social account', text: 'Pick one channel where neighbours already are and post at set times.' },
          { name: 'Customer conversations', text: 'Ask 5 people why they chose you, and use their words.' },
        ],
        state: { ...f(3, [0.3, 0.2, 0.4]), labels: { visit: 'Walk-ins + profile', engaged: 'Ask / browse', signup: 'Leave contact' } },
        metrics: { reach: '800', leads: '50', cust: '20', rev: '$600' },
      },
      {
        label: '$500',
        title: 'Add a simple offer',
        body: 'A clear first-visit offer and a basic local ad turn browsers into customers.',
        items: [
          { name: 'First-visit offer', text: 'E.g. a free coffee with the first order. Real cost, clear limit.' },
          { name: 'Local social ads', text: 'Target a 3 km radius, one ad, one landing page.' },
          { name: 'Loyalty card', text: 'Buy 9, get the 10th free: starts the loyalty loop.' },
        ],
        state: f(5, [0.35, 0.25, 0.4]),
        metrics: { reach: '4,000', leads: '200', cust: '70', rev: '$2,100' },
      },
      {
        label: '$2K',
        title: 'Test and measure',
        body: 'Now you have enough traffic to compare two versions and track CAC.',
        items: [
          { name: 'Two ads, one budget', text: 'Run two headlines for a week and keep the winner.' },
          { name: 'Email / SMS list', text: 'Collect contacts at the till; send one useful message a week.' },
          { name: 'Referral reward', text: 'Both sides get a small reward when a friend orders.' },
        ],
        state: f(7, [0.4, 0.3, 0.45]),
        metrics: { reach: '15,000', leads: '900', cust: '300', rev: '$9,000' },
      },
      {
        label: '$10K',
        title: 'A repeatable system',
        body: 'Roles, tracking and a content calendar, with someone responsible for results.',
        items: [
          { name: 'Part-time marketer', text: 'Owns the calendar, ads and reporting.' },
          { name: 'Video + creators', text: 'Short videos from staff and local creators.' },
          { name: 'Dashboard', text: 'Weekly: reach, leads, customers, CAC, repeat rate.' },
        ],
        state: f(10, [0.45, 0.35, 0.5]),
        metrics: { reach: '60,000', leads: '4,000', cust: '1,400', rev: '$42,000' },
      },
    ],
  },
  {
    id: 'product-ad',
    title: 'A 60-second product ad',
    desc: 'From a phone-and-friends shoot to a full commercial crew.',
    range: '$200 to $200K',
    icon: 'Clapperboard',
    scene: shootScene,
    metricLabels: { crew: 'Crew', days: 'Shoot days', gear: 'Gear', budget: 'Budget' },
    tags: ['Video', 'Production', 'Budget'],
    stages: [
      {
        label: '$200',
        title: 'Phone, window light, a mic',
        body: 'One person, one location, one day. The idea and the script matter more than anything else.',
        items: [
          { name: 'Crew', text: 'You plus a friend holding a reflector.' },
          { name: 'Gear', text: 'A recent phone, a $20 lavalier mic, window light.' },
          { name: 'Plan', text: 'One-page script, 6-shot list, 2-hour shoot.' },
        ],
        state: { hl: 'day', meters: { day: 0.06 }, flows: [fl(['a', 'b', 'c', 'd'], 1.2, 'cash')] },
        metrics: { crew: '1 to 2', days: '½', gear: 'Phone + mic', budget: '$200' },
      },
      {
        label: '$2K',
        title: 'A small hired crew',
        body: 'A camera operator and a sound person lift quality a lot, and let you direct.',
        items: [
          { name: 'Crew', text: 'Director (you), camera op, sound, one assistant.' },
          { name: 'Gear', text: 'Rented camera package, two lights, a boom mic.' },
          { name: 'Plan', text: 'Scene breakdown, shot list, schedule and a call sheet.' },
        ],
        state: { hl: 'day', meters: { day: 0.25 }, flows: [fl(['a', 'b', 'c', 'd'], 1.2, 'cash')] },
        metrics: { crew: '3 to 4', days: '1', gear: 'Rental package', budget: '$2,000' },
      },
      {
        label: '$20K',
        title: 'Professional production',
        body: 'Producer, DP, gaffer, art direction and talent. Planning becomes a job of its own.',
        items: [
          { name: 'Crew', text: 'Producer, director, DP, gaffer, sound, art, editor.' },
          { name: 'Talent', text: 'Cast actors with signed releases.' },
          { name: 'Plan', text: 'Two-day schedule, location permits, insurance, approvals.' },
        ],
        state: { hl: 'day', meters: { day: 0.6 }, flows: [fl(['a', 'b', 'c', 'd'], 1.2, 'cash')] },
        metrics: { crew: '8 to 12', days: '2', gear: 'Cinema package', budget: '$20,000' },
      },
      {
        label: '$200K',
        title: 'Full commercial campaign',
        body: 'A production company, agency review, multiple versions and a media plan around the film.',
        items: [
          { name: 'Team', text: 'Agency, production company, 30+ crew, post-production.' },
          { name: 'Versions', text: 'Cut-downs for each platform: 60, 30, 15 and 6 seconds.' },
          { name: 'Risk', text: 'Insurance, legal review, contingency, formal approval rounds.' },
        ],
        state: { hl: 'day', meters: { day: 0.95 }, flows: [fl(['a', 'b', 'c', 'd'], 1.2, 'cash')] },
        metrics: { crew: '30+', days: '3 to 5', gear: 'Full unit', budget: '$200,000' },
      },
    ],
  },
]

export const blueprintById = (id: string) => blueprints.find((b) => b.id === id)
