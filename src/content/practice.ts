import type { SceneDef, StageState } from '../types'
import { fl, funnelScene, pageScene, scriptScene } from './scenes'
import { moreExercises } from './practice2'
import { moreExercises2 } from './practice3'
import { practiceA } from './practiceA'
import { practiceB } from './practiceB'
import { practiceC } from './practiceC'
import { practiceD } from './practiceD'
import { practiceE } from './practiceE'
import { practiceF } from './practiceF'
import { practiceG } from './practiceG'
import { practiceH } from './practiceH'
import { practiceI } from './practiceI'
import { practiceJ } from './practiceJ'
import { practiceK } from './practiceK'

export interface Option {
  text: string
  verdict: 'best' | 'ok' | 'bad'
  state: StageState
  result: string
  metrics: Record<string, string>
}
export interface Exercise {
  id: string
  group: 'Fix the campaign' | 'Spot the weak point' | 'Do the math' | 'Quick check'
  title: string
  teaser: string
  lesson: string
  lessonTitle: string
  minutes: number
  level: 'Beginner' | 'Intermediate'
  scene: SceneDef
  metricLabels: Record<string, string>
  start: { state: StageState; metrics: Record<string, string> }
  situation: string
  question: string
  options: Option[]
  takeaway: string
}

const funnelBase: StageState = {
  show: ['visit', 'engaged', 'signup', 'buy'],
  counts: true,
  unit: 10,
  flows: [fl(['l1', 'l2', 'l3'], 6, 'visit', [0.4, 0.25, 0.3])],
}

const baseExercises: Exercise[] = [
  {
    id: 'leaky-page',
    group: 'Fix the campaign',
    title: 'The leaky sign-up page',
    teaser: '1,000 visitors a week, only 30 customers. You have one week to improve it.',
    lesson: 'the-funnel',
    lessonTitle: 'The Marketing Funnel',
    minutes: 3,
    level: 'Beginner',
    scene: funnelScene,
    metricLabels: { cust: 'Customers / wk', spend: 'Ad spend', cac: 'CAC' },
    start: { state: funnelBase, metrics: { cust: '30', spend: '$900', cac: '$30.00' } },
    situation:
      'Your ads send 1,000 visitors a week. 40% engage, 25% of those sign up, 30% of sign-ups buy: 30 customers. The sign-up page has six form fields and a vague headline. Ads cost $900 a week.',
    question: 'What do you do first?',
    options: [
      {
        text: 'Double the ad budget',
        verdict: 'ok',
        state: { ...funnelBase, flows: [fl(['l1', 'l2', 'l3'], 12, 'visit', [0.4, 0.25, 0.3])] },
        result:
          'You get about 60 customers, but you also pay twice: $1,800 ÷ 60 = $30 each. More customers, same cost each, and the leak is still there. Fine if CAC is already healthy, but not the first move.',
        metrics: { cust: '60', spend: '$1,800', cac: '$30.00' },
      },
      {
        text: 'Cut the form to 2 fields and write a clear headline',
        verdict: 'best',
        state: { ...funnelBase, hl: 'signup', flows: [fl(['l1', 'l2', 'l3'], 6, 'visit', [0.4, 0.35, 0.3])] },
        result:
          'Sign-ups rise from 25% to 35%: 400 × 35% × 30% = 42 customers on the same $900. CAC falls to $21.43. You fixed the weakest step instead of paying for more traffic.',
        metrics: { cust: '42', spend: '$900', cac: '$21.43' },
      },
      {
        text: 'Add 5 more links to the navigation so people can explore',
        verdict: 'bad',
        state: { ...funnelBase, flows: [fl(['l1', 'l2', 'l3'], 6, 'visit', [0.4, 0.15, 0.3])] },
        result:
          'More exits mean fewer people finish the one action you want. Sign-ups fall to about 15%: 400 × 15% × 30% = 18 customers, and CAC jumps to $50.',
        metrics: { cust: '18', spend: '$900', cac: '$50.00' },
      },
      {
        text: 'Run a permanent 50% sitewide discount',
        verdict: 'bad',
        state: { ...funnelBase, flows: [fl(['l1', 'l2', 'l3'], 6, 'visit', [0.4, 0.25, 0.4])] },
        result:
          'Sales rise, but you gave away half the margin on every order, and customers learn to wait for discounts. A one-off offer can work; a permanent one erodes profit.',
        metrics: { cust: '40', spend: '$900', cac: '$22.50' },
      },
    ],
    takeaway: 'Find the weakest step in the funnel and fix it before you pay for more traffic.',
  },
  {
    id: 'pick-the-hook',
    group: 'Quick check',
    title: 'Pick the strongest hook',
    teaser: 'Four openings for a 30-second bottle ad. Which one earns the next 27 seconds?',
    lesson: 'write-a-30-second-script',
    lessonTitle: 'Write a 30-Second Video Script',
    minutes: 2,
    level: 'Beginner',
    scene: scriptScene,
    metricLabels: { hold: 'Reach the end' },
    start: {
      state: {
        counts: true,
        unit: 10,
        flows: [fl(['a', 'b', 'c', 'd'], 6, 'view', [0.6, 0.85, 0.9, 0.8])],
      },
      metrics: { hold: '≈ 37%' },
    },
    situation: 'You are writing the first line of a 30-second ad for a steel bottle that keeps drinks hot.',
    question: 'Which hook do you use?',
    options: [
      {
        text: '"Hi everyone, welcome back to the channel!"',
        verdict: 'bad',
        state: { counts: true, unit: 10, flows: [fl(['a', 'b', 'c', 'd'], 6, 'view', [0.45, 0.85, 0.9, 0.8])] },
        result: 'It says nothing about the viewer or the benefit. Many scroll away in the first second.',
        metrics: { hold: '≈ 27%' },
      },
      {
        text: '"Our bottle has double-wall vacuum insulation."',
        verdict: 'ok',
        state: { counts: true, unit: 10, flows: [fl(['a', 'b', 'c', 'd'], 6, 'view', [0.6, 0.85, 0.9, 0.8])] },
        result: 'True and clear, but it is a feature, not a result. It holds some viewers but gives no reason to care yet.',
        metrics: { hold: '≈ 37%' },
      },
      {
        text: '"This bottle kept my coffee hot for 11 hours. Here is the test."',
        verdict: 'best',
        state: { hl: 'hook', counts: true, unit: 10, flows: [fl(['a', 'b', 'c', 'd'], 6, 'view', [0.78, 0.85, 0.9, 0.8])] },
        result: 'A concrete result plus a promise of proof. It creates a question the viewer wants answered, and you can show it on screen.',
        metrics: { hold: '≈ 48%' },
      },
      {
        text: '"BUY NOW! 20% OFF TODAY ONLY!"',
        verdict: 'bad',
        state: { counts: true, unit: 10, flows: [fl(['a', 'b', 'c', 'd'], 6, 'view', [0.5, 0.8, 0.9, 0.8])] },
        result: 'Asking for the sale before giving a reason feels like an ad. Offers belong in the call to action.',
        metrics: { hold: '≈ 29%' },
      },
    ],
    takeaway: 'Lead with a concrete result or a curiosity gap, and show the proof on screen.',
  },
  {
    id: 'cac-vs-profit',
    group: 'Do the math',
    title: 'Is it worth scaling?',
    teaser: '$1,200 of ads brought 40 customers. Each is worth $45 profit. Scale or not?',
    lesson: 'the-funnel',
    lessonTitle: 'The Marketing Funnel',
    minutes: 3,
    level: 'Beginner',
    scene: funnelScene,
    metricLabels: { cac: 'CAC', profit: 'Profit / customer', net: 'Net / customer' },
    start: { state: funnelBase, metrics: { cac: '?', profit: '$45', net: '?' } },
    situation:
      'You spent $1,200 on ads last month and won 40 customers. On average, each customer gives you $45 of profit in their first year (after product costs).',
    question: 'What is the right conclusion?',
    options: [
      {
        text: 'Stop: ads are losing money',
        verdict: 'bad',
        state: funnelBase,
        result: 'CAC = $1,200 ÷ 40 = $30. Each customer returns $45 profit, so you earn $15 on each. It is profitable, though the margin is thin.',
        metrics: { cac: '$30', profit: '$45', net: '+$15' },
      },
      {
        text: 'It works at $30 CAC against $45 profit, so scale slowly and watch CAC',
        verdict: 'best',
        state: { ...funnelBase, hl: 'buy', calc: ['$1,200 ÷ 40 = $30 CAC', '$45 − $30 = $15 net each', 'Ratio 1.5 : 1, thin but positive'] },
        result: 'Correct: $15 net on each customer. A ratio of 1.5 is thin, so improve the funnel while you raise budget, and keep watching CAC as spend grows (it often rises).',
        metrics: { cac: '$30', profit: '$45', net: '+$15' },
      },
      {
        text: 'Triple the budget immediately',
        verdict: 'ok',
        state: { ...funnelBase, flows: [fl(['l1', 'l2', 'l3'], 18, 'visit', [0.4, 0.25, 0.3])] },
        result: 'Profitable on paper, but ad costs usually rise as you reach colder audiences. With only a $15 cushion, a CAC of $46 would put you at a loss. Scale in steps.',
        metrics: { cac: '$30', profit: '$45', net: '+$15' },
      },
      {
        text: 'Cannot tell without revenue',
        verdict: 'bad',
        state: funnelBase,
        result: 'Revenue is not the right test. What matters is profit per customer compared with what it cost to win them.',
        metrics: { cac: '$30', profit: '$45', net: '+$15' },
      },
    ],
    takeaway: 'Compare CAC with profit per customer, not with revenue. Then scale in steps.',
  },
  {
    id: 'fake-timer',
    group: 'Spot the weak point',
    title: 'The timer that always resets',
    teaser: 'A landing page uses a "10:00 left" timer. What is wrong, and what is the fix?',
    lesson: 'social-proof-and-scarcity',
    lessonTitle: 'Social Proof, Scarcity & Anchoring',
    minutes: 3,
    level: 'Beginner',
    scene: pageScene,
    metricLabels: { conv: 'Conversion (illustrative)', trust: 'Trust' },
    start: {
      state: {
        show: ['see', 'doubt', 'decide', 'buy'],
        counts: true,
        unit: 10,
        flows: [fl(['a', 'c', 'e'], 6, 'visit', [1, 0.7, 0.1])],
      },
      metrics: { conv: '≈ 3%', trust: 'ok' },
    },
    situation:
      'A shop shows a countdown "Offer ends in 10:00". It restarts every time you reload. Sales go up a little at first; refund requests and negative reviews follow.',
    question: 'What should the shop do?',
    options: [
      {
        text: 'Keep it: it increases sales',
        verdict: 'bad',
        state: { callout: { node: 'decide', text: 'Fake timer, trust drops' }, counts: true, unit: 10, flows: [fl(['a', 'c', 'e'], 6, 'visit', [1, 0.6, 0.08])] },
        result: 'Short-term lift, long-term damage: people notice, tell others, and stop believing your other claims.',
        metrics: { conv: '≈ 2%', trust: 'falling' },
      },
      {
        text: 'Replace it with a real deadline or real stock limit, and say why',
        verdict: 'best',
        state: { hl: 'decide', show: ['see', 'doubt', 'proof', 'decide', 'buy'], callout: { node: 'decide', text: '40 seats, doors close Friday' }, counts: true, unit: 10, flows: [fl(['b', 'd', 'e'], 6, 'visit', [1, 0.95, 0.22])] },
        result: 'A real limit is a fact, not a trick. "40 seats because the venue holds 40" gives people a true reason to act now.',
        metrics: { conv: '≈ 4%', trust: 'kept' },
      },
      {
        text: 'Make the timer longer, 60 minutes',
        verdict: 'bad',
        state: { counts: true, unit: 10, flows: [fl(['a', 'c', 'e'], 6, 'visit', [1, 0.65, 0.07])] },
        result: 'Still fake. A longer fake timer is only a slower way to lose trust.',
        metrics: { conv: '≈ 2.5%', trust: 'low' },
      },
      {
        text: 'Remove all urgency and all proof',
        verdict: 'ok',
        state: { show: ['see', 'doubt', 'decide', 'buy'], counts: true, unit: 10, flows: [fl(['a', 'c', 'e'], 6, 'visit', [1, 0.7, 0.06])] },
        result: 'Honest, but you lose useful signals. Add real social proof and a true deadline instead.',
        metrics: { conv: '≈ 2%', trust: 'kept' },
      },
    ],
    takeaway: 'Use only urgency that is real, and explain the reason for it.',
  },
]

export const exercises: Exercise[] = [...baseExercises, ...moreExercises, ...moreExercises2, ...practiceA, ...practiceB, ...practiceC, ...practiceD, ...practiceE, ...practiceF, ...practiceG, ...practiceH, ...practiceI, ...practiceJ, ...practiceK]

export const exerciseById = (id: string) => exercises.find((e) => e.id === id)
