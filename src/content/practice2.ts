import type { StageState } from '../types'
import type { Exercise } from './practice'
import { adsScene, fl, lpScene, segScene } from './scenes'

const segBase: StageState = {
  flows: [fl(['l1', 'l4'], 2.4, 'sale', [1, 0.3]), fl(['l2', 'l5'], 1.8, 'lead', [1, 0.12]), fl(['l3', 'l6'], 1.8, 'view', [1, 0.2])],
}
const adsBase: StageState = {
  counts: true,
  unit: 100,
  flows: [fl(['l1', 'l2', 'l3', 'l4'], 6, 'sale', [1, 0.9, 0.12, 0.05])],
}
const lpBase: StageState = { counts: true, unit: 10, flows: [fl(['a', 'b', 'c', 'd'], 6, 'visit', [0.75, 0.85, 1, 0.25])] }

export const moreExercises: Exercise[] = [
  {
    id: 'pick-the-target',
    group: 'Do the math',
    title: 'Which segment first?',
    teaser: 'Three groups in a city of 10,000. Which one do you serve first?',
    lesson: 'segmentation-and-targeting',
    lessonTitle: 'Segmentation & Targeting',
    minutes: 3,
    level: 'Beginner',
    scene: segScene,
    metricLabels: { rev: 'Potential / month', share: 'Share of total' },
    start: { state: segBase, metrics: { rev: '?', share: '?' } },
    situation:
      'A gym app has three segments. Parents: 4,000 people, 6% would buy, $40 a month. Students: 3,000 people, 2% would buy, $15. Athletes: 3,000 people, 3% would buy, $50. You have budget for one message.',
    question: 'Who do you target first?',
    options: [
      {
        text: 'Students: they are the cheapest to reach',
        verdict: 'bad',
        state: { ...segBase, hl: 's', calc: ['3,000 × 2% × $15 = $900'] },
        result: 'Students are worth $900 a month: 3,000 × 2% × $15. It is the smallest prize, however cheap the reach.',
        metrics: { rev: '$900', share: '6%' },
      },
      {
        text: 'Busy parents',
        verdict: 'best',
        state: { ...segBase, hl: 'p', calc: ['4,000 × 6% × $40 = $9,600', 'Total of all three = $15,000'] },
        result: 'Parents score 4,000 × 6% × $40 = $9,600, which is 64% of the $15,000 total. Largest size, best buy rate, solid price.',
        metrics: { rev: '$9,600', share: '64%' },
      },
      {
        text: 'Athletes: they pay the most per person',
        verdict: 'ok',
        state: { ...segBase, hl: 'a', calc: ['3,000 × 3% × $50 = $4,500'] },
        result: 'Athletes pay the most per person, but 3,000 × 3% × $50 = $4,500 is less than half of parents. A good second target.',
        metrics: { rev: '$4,500', share: '30%' },
      },
      {
        text: 'All three at once with one message',
        verdict: 'bad',
        state: { ...segBase, hl: 'all', callout: { node: 'all', text: 'One message for everyone' } },
        result: 'A message for everyone is a message for no one. Each group wants something different, so you need a different message, and a different channel, for each.',
        metrics: { rev: '$15,000?', share: 'unlikely' },
      },
    ],
    takeaway: 'Score every segment as size × share who buy × value, then serve the best one first.',
  },
  {
    id: 'is-the-ad-profitable',
    group: 'Do the math',
    title: 'Is this ad profitable?',
    teaser: '$500 of ads brought $1,200 of sales, at a 40% margin. Keep it or stop it?',
    lesson: 'paid-ads-and-roas',
    lessonTitle: 'Paid Ads: Auction, CPC and ROAS',
    minutes: 3,
    level: 'Intermediate',
    scene: adsScene,
    metricLabels: { roas: 'ROAS', profit: 'Profit after ads' },
    start: { state: adsBase, metrics: { roas: '2.4', profit: '?' } },
    situation:
      'You spent $500 on ads and sold $1,200 of product. Your profit margin on each sale is 40% (after product costs, before ads). The agency says: "ROAS is 2.4. That is good."',
    question: 'What is the right reading?',
    options: [
      {
        text: 'It is good: any ROAS above 2 is fine',
        verdict: 'bad',
        state: { ...adsBase, hl: 'sale' },
        result: 'There is no universal "good" ROAS. It depends on margin. With a 40% margin the break-even ROAS is 1 ÷ 0.40 = 2.5, so 2.4 is below it.',
        metrics: { roas: '2.4', profit: '−$20' },
      },
      {
        text: 'It loses $20: break-even ROAS is 2.5',
        verdict: 'best',
        state: { ...adsBase, hl: 'sale', calc: ['$1,200 × 40% = $480 margin', '$480 − $500 ads = −$20', 'Break-even ROAS = 1 ÷ 0.40 = 2.5'], callout: { node: 'sale', text: '−$20' } },
        result: 'Margin on the sales is $1,200 × 40% = $480. After $500 of ads you are $20 down. A small fix, such as 4% → 5% conversion, turns it into +$100.',
        metrics: { roas: '2.4', profit: '−$20' },
      },
      {
        text: 'You cannot tell without more click data',
        verdict: 'bad',
        state: adsBase,
        result: 'You can tell. Spend, revenue and margin are all you need: $480 margin minus $500 spend. More click data helps you find the fix, not to know whether it pays.',
        metrics: { roas: '2.4', profit: '−$20' },
      },
      {
        text: 'Double the budget: more of a good thing',
        verdict: 'bad',
        state: { ...adsBase, flows: [fl(['l1', 'l2', 'l3', 'l4'], 12, 'sale', [1, 0.9, 0.12, 0.05])] },
        result: 'Doubling a slightly losing ad doubles the loss: −$40. Fix the conversion or the margin first, then scale.',
        metrics: { roas: '2.4', profit: '−$40' },
      },
    ],
    takeaway: 'Compare ROAS with break-even ROAS (1 ÷ margin). A ROAS that sounds good can still lose money.',
  },
  {
    id: 'find-the-page-leak',
    group: 'Fix the campaign',
    title: 'The landing page that loses people',
    teaser: '1,000 visitors, but only 160 sign up. You can change one thing this week.',
    lesson: 'landing-pages',
    lessonTitle: 'Landing Pages & Conversion',
    minutes: 3,
    level: 'Beginner',
    scene: lpScene,
    metricLabels: { s: 'Sign-ups', c: 'Conversion' },
    start: { state: lpBase, metrics: { s: '160', c: '16%' } },
    situation:
      'Of 1,000 visitors, 75% read past the headline and 85% see the proof. Of the 638 who reach the form, only 25% submit it. The form has six fields. The menu has seven links.',
    question: 'What do you change first?',
    options: [
      {
        text: 'Add a countdown timer above the form',
        verdict: 'bad',
        state: { ...lpBase, callout: { node: 'form', text: 'Fake urgency' } },
        result: 'A timer does not make the form easier. If the deadline is not real it also costs trust. Fix the friction first.',
        metrics: { s: '≈ 160', c: '16%' },
      },
      {
        text: 'Cut the form from six fields to three',
        verdict: 'best',
        state: { ...lpBase, hl: 'form', flows: [fl(['a', 'b', 'c', 'd'], 6, 'visit', [0.75, 0.85, 1, 0.35])], calc: ['638 × 25% ≈ 160', '638 × 35% ≈ 223 (+40%)'] },
        result: 'The biggest drop is at the form, and every field is friction. Three fields lift submissions from 25% to 35%: about 223 sign-ups from the same traffic.',
        metrics: { s: '223', c: '22.3%' },
      },
      {
        text: 'Spend more on ads to bring more visitors',
        verdict: 'ok',
        state: { ...lpBase, flows: [fl(['a', 'b', 'c', 'd'], 12, 'visit', [0.75, 0.85, 1, 0.25])] },
        result: 'Twice the visitors gives about 320 sign-ups, but at twice the cost, so each sign-up costs the same. You still lose three out of four people at the form.',
        metrics: { s: '≈ 320', c: '16%' },
      },
      {
        text: 'Add more links to the menu so people can explore',
        verdict: 'bad',
        state: { ...lpBase, flows: [fl(['a', 'b', 'c', 'd'], 6, 'visit', [0.6, 0.7, 1, 0.2])] },
        result: 'Extra links give visitors more ways to leave. A landing page works when there is one goal and one button.',
        metrics: { s: '≈ 84', c: '8.4%' },
      },
    ],
    takeaway: 'Find the section that loses the most people and fix that one first.',
  },
]
