import type { Exercise } from './practice'
import type { StageState } from '../types'
import { fl } from './scenes'
import { lessonBySlug } from './lessons'

/** Practice problems for the guerrilla marketing and influencer campaign lessons. All numbers are made-up examples. */

const stuntBase: StageState = { hl: 'capture', flows: [fl(['a', 'b', 'c'], 2, 'view', [0.9, 0.8, 0.7])] }
const creatorBase: StageState = { hl: 'deal', flows: [fl(['c', 'd'], 2, 'view', [0.8, 0.4])] }
const briefBase: StageState = { hl: 'brief', flows: [fl(['a', 'b'], 1.5, 'msg')] }

export const practiceG: Exercise[] = [
  {
    id: 'stunt-no-capture',
    group: 'Spot the weak point',
    title: 'A flash stunt nobody can follow up',
    teaser: '3,000 people watched the clip. How many can you count as customers?',
    lesson: 'guerrilla-marketing',
    lessonTitle: lessonBySlug('guerrilla-marketing')!.title,
    minutes: 3,
    level: 'Intermediate',
    scene: lessonBySlug('guerrilla-marketing')!.scene,
    metricLabels: { cost: 'Total cost', results: 'Sign-ups' },
    start: { state: stuntBase, metrics: { cost: '$320', results: '0' } },
    situation:
      'A bike shop plans a Friday flash stunt on a cycle path: a "free tyre check" pop-up that is easy to film. The permit is booked and costs $60, props cost $140, and two helpers work 4 hours each at $15 an hour. The plan has no code, link or sign-up card, and the clip is expected to reach about 3,000 views.',
    question: 'What is the best fix before the day?',
    options: [
      {
        text: 'Keep the stunt and add a code card with a sign-up link, 200 cards for $40',
        verdict: 'best',
        state: {
          hl: 'capture',
          callout: { node: 'capture', text: 'a next step to count' },
          calc: ['60 + 140 + (2 × 4 × 15 = 120) = $320', '320 + 40 = $360', 'If 45 sign: 360 ÷ 45 = $8 each'],
          flows: [fl(['c', 'd'], 2, 'lead', [0.8, 0.7])],
        },
        result: 'A cheap capture step turns a fun moment into something you can count and follow up. Total cost is $320 + $40 = $360, so if 45 people sign up (a made-up figure) each costs $360 ÷ 45 = $8.',
        metrics: { cost: '$360', results: '~45' },
      },
      {
        text: 'Run the same stunt again next week to double the reach',
        verdict: 'bad',
        state: { ...stuntBase, calc: ['2 × $320 = $640', '0 sign-ups ÷ $640: nothing to measure'] },
        result: 'Doubling the cost to $640 gives you more views but the same hole: there is still no way to capture anyone. Fix the missing next step before you repeat anything.',
        metrics: { cost: '$640', results: '0' },
      },
      {
        text: 'Post a sign-up link in the caption of the clip afterwards, at no extra cost',
        verdict: 'ok',
        state: { hl: 'capture', calc: ['Cost stays $320', 'Only online viewers see the caption'], flows: [fl(['c', 'd'], 2, 'lead', [0.5, 0.3])] },
        result: 'It costs nothing and is better than no next step. But it misses the people standing in front of you who never watch the clip, and a card in the hand converts far more easily.',
        metrics: { cost: '$320', results: 'few' },
      },
      {
        text: 'Skip the $60 permit to save money; it is only a small stand',
        verdict: 'bad',
        state: { hl: 'place', callout: { node: 'place', text: 'ask before you start' }, calc: ['320 − 60 = $260', 'Risk: fine, shut down, bad story'], flows: [fl(['a', 'b'], 2, 'view', [0.6, 0.2])] },
        result: 'Saving $60 (down to $260) risks a fine or a shutdown on the day, and then the story is the mistake, not your idea. Rules differ by place, so check with the local authority and never skip permission.',
        metrics: { cost: '$260', results: '0' },
      },
    ],
    takeaway: 'Every stunt needs a code, link or sign-up so you can count results: cost per result = total cost ÷ results.',
  },
  {
    id: 'creator-a-or-b',
    group: 'Do the math',
    title: 'Two creators, one budget',
    teaser: 'One has 8,000 views and a $400 fee. The other has 60,000 and asks $1,500.',
    lesson: 'influencer-campaigns',
    lessonTitle: lessonBySlug('influencer-campaigns')!.title,
    minutes: 3,
    level: 'Intermediate',
    scene: lessonBySlug('influencer-campaigns')!.scene,
    metricLabels: { cps: 'Cost per sale', roas: 'ROAS' },
    start: { state: creatorBase, metrics: { cps: '?', roas: '?' } },
    situation:
      'You can afford one creator, and each sale is worth $30. Creator A (micro): fee $400, 8,000 views, 2.5% click, 10% of clickers buy. Creator B (macro): fee $1,500, 60,000 views, 0.5% click, 5% of clickers buy.',
    question: 'Which creator do you choose?',
    options: [
      {
        text: 'Creator A: $20 per sale and ROAS 1.5',
        verdict: 'best',
        state: {
          hl: 'deal',
          callout: { node: 'deal', text: 'judge by cost per sale' },
          calc: ['A: 8,000 × 2.5% = 200 clicks; 200 × 10% = 20 sales', '$400 ÷ 20 = $20 per sale', '20 × $30 = $600; ROAS 600 ÷ 400 = 1.5'],
          flows: [fl(['c', 'd'], 2, 'sale', [0.8, 0.6])],
        },
        result: 'A brings 20 sales for $400, so $20 each and $600 back, ROAS 1.5. B brings 60,000 × 0.5% = 300 clicks and 300 × 5% = 15 sales for $1,500: $100 per sale and only $450 back, ROAS 0.3.',
        metrics: { cps: '$20', roas: '1.5' },
      },
      {
        text: 'Creator B: reach is cheaper, $25 per 1,000 views against $50',
        verdict: 'bad',
        state: { hl: 'deal', calc: ['B CPM: 1,500 ÷ 60 = $25', 'B sales: 300 × 5% = 15', '$1,500 ÷ 15 = $100 per sale', 'ROAS 450 ÷ 1,500 = 0.3'], flows: [fl(['c', 'd'], 2, 'view', [0.9, 0.2])] },
        result: 'The CPM is right (A is 400 ÷ 8 = $50) but views are not sales. B earns $15 × $30 = $450 on a $1,500 fee, a loss of $1,050 before product costs. Judge by cost per sale.',
        metrics: { cps: '$100', roas: '0.3' },
      },
      {
        text: 'Creator B: it has more clicks, 300 against 200',
        verdict: 'bad',
        state: { hl: 'deal', calc: ['A: $400 ÷ 200 = $2 a click', 'B: $1,500 ÷ 300 = $5 a click'], flows: [fl(['c', 'd'], 2, 'view', [0.7, 0.3])] },
        result: 'B does get 100 more clicks, but each costs $5 against $2 for A, and fewer of them buy (5% against 10%). More clicks at a higher price and a lower conversion is not a win.',
        metrics: { cps: '$100', roas: '0.3' },
      },
      {
        text: 'Creator A, but test it at this size and ask for a lower fee next time',
        verdict: 'ok',
        state: { hl: 'deal', calc: ['A: $400 ÷ 20 = $20 per sale', 'ROAS 1.5'], flows: [fl(['c', 'd'], 2, 'sale', [0.8, 0.5])] },
        result: 'Choosing A is right, and wanting a better price is sensible. But you do not need to wait: A already pays back $600 on $400. Repeat it, track it, then negotiate on proof.',
        metrics: { cps: '$20', roas: '1.5' },
      },
    ],
    takeaway: 'Cost per sale = fee ÷ sales and ROAS = revenue ÷ cost. Cheap reach is not the same as cheap sales.',
  },
  {
    id: 'brief-rights-gap',
    group: 'Spot the weak point',
    title: 'What does this creator deal leave out?',
    teaser: 'The brief looks complete, but you plan to reuse the video in ads.',
    lesson: 'influencer-campaigns',
    lessonTitle: lessonBySlug('influencer-campaigns')!.title,
    minutes: 3,
    level: 'Beginner',
    scene: lessonBySlug('influencer-campaigns')!.scene,
    metricLabels: { gap: 'Gap' },
    start: { state: briefBase, metrics: { gap: '?' } },
    situation:
      'A shop agrees a $500 deal with a creator: 1 video and 2 stories, a code ANA10 with a tagged link, a clear "ad" label, and a post date. Next month the shop plans to run the same video as a paid ad on its own account. The agreement says nothing else about the video after the post goes live.',
    question: 'What is the most important thing missing?',
    options: [
      {
        text: 'Usage rights in writing: where the video can be reused, for how long, and at what extra fee',
        verdict: 'best',
        state: { hl: 'deal', callout: { node: 'deal', text: 'rights in writing' }, flows: [fl(['b', 'c'], 1.5, 'msg', [1, 0.8])] },
        result: 'A creator owns their content unless the deal says otherwise, so reusing it in ads without permission can end in a dispute. Agree the use, the length of time and any fee in writing, and have a professional check the contract.',
        metrics: { gap: 'Usage rights' },
      },
      {
        text: 'A tracking code and link, so sales can be tied to the creator',
        verdict: 'bad',
        state: { hl: 'post', calc: ['ANA10 and the tagged link are already in the deal'], flows: [fl(['c', 'd'], 1.5, 'sale', [0.9, 0.5])] },
        result: 'Tracking is vital, but this deal already has it: code ANA10 and a tagged link. The gap is elsewhere, and the plan to reuse the video is what exposes it.',
        metrics: { gap: 'Already covered' },
      },
      {
        text: 'An approval round so the shop can check the draft before it goes live',
        verdict: 'ok',
        state: { hl: 'brief', calc: ['Draft by the 5th, post on the 12th'], flows: [fl(['a', 'b', 'c'], 1.5, 'msg', [1, 0.9, 0.8])] },
        result: 'A good habit, since it catches mistakes before posting, and one round is usually enough. But it does not solve the reuse plan, which is the bigger risk in this deal.',
        metrics: { gap: 'Useful, not first' },
      },
      {
        text: 'A script that the creator must read word for word',
        verdict: 'bad',
        state: { hl: 'brief', callout: { node: 'brief', text: 'leave them their voice' }, flows: [fl(['a', 'b'], 1.5, 'msg', [0.6, 0.5])] },
        result: 'A rigid script usually makes the post sound like an ad and lowers trust in the creator. A brief gives one message and the must-haves, then leaves their own voice. It also does nothing for the rights gap.',
        metrics: { gap: 'Wrong fix' },
      },
    ],
    takeaway: 'Put usage rights in writing before you reuse a creator\'s content, alongside the code, the label and the dates.',
  },
]
