import type { Exercise } from './practice'
import type { StageState } from '../types'
import { fl } from './scenes'
import { lessonBySlug } from './lessons'

/** Practice problems for the types, B2B, B2C and buyer persona lessons. All numbers are made-up examples. */

const typesBase: StageState = { hl: 'goal', flows: [fl(['g2', 'o2'], 2, 'sale', [0.5, 0.3])] }
const pipeBase: StageState = {
  hl: 'sql',
  counts: true,
  unit: 10,
  calc: ['400 × 30% = 120 MQL', '120 × 25% = 30 SQL', '30 × 60% × 50% = 9 deals'],
  flows: [fl(['a', 'b', 'c', 'd'], 3, 'sale', [0.3, 0.25, 0.6, 0.5])],
}
const repeatBase: StageState = {
  hl: 'again',
  counts: true,
  unit: 10,
  calc: ['60 first + 12 repeat = 72 orders', '72 × $40 = $2,880'],
  flows: [fl(['b', 'c'], 3, 'view', [0.4, 0.2])],
}
const personaBase: StageState = { hl: 'pers', flows: [fl(['c'], 2, 'view', [0.9])] }

export const practiceE: Exercise[] = [
  {
    id: 'types-clinic-mix',
    group: 'Fix the campaign',
    title: 'Pick the mix for a local clinic',
    teaser: '$1,500 a month, 5 hours a week and a goal of 20 new patients.',
    lesson: 'types-of-marketing',
    lessonTitle: lessonBySlug('types-of-marketing')!.title,
    minutes: 3,
    level: 'Beginner',
    scene: lessonBySlug('types-of-marketing')!.scene,
    metricLabels: { budget: 'Monthly budget', picked: 'Types chosen', pat: 'Expected patients' },
    start: { state: typesBase, metrics: { budget: '$1,500', picked: '0', pat: '?' } },
    situation:
      'A dental clinic wants 20 new patients a month within 3 months. Its audience is people within 5 km who search "dentist near me" and read reviews. The budget is $1,500 a month and about 5 hours a week of staff time. In similar clinics, local search ads cost about $60 per new patient.',
    question: 'Which plan fits the goal, the audience and the budget?',
    options: [
      {
        text: 'Local search ads at $900 a month, plus $600 on recall emails, a review request and a referral card',
        verdict: 'best',
        state: {
          hl: 'paid',
          calc: ['$1,500 × 60% = $900 ads', '$900 ÷ $60 = 15 patients', '$1,500 × 40% = $600 owned and earned', '15 + 5 target = 20'],
          labels: { paid: '60% of budget', owned: '40% of budget' },
          meters: { paid: 0.6, owned: 0.4 },
          flows: [fl(['g2', 'o2'], 2, 'sale', [0.9, 0.5]), fl(['g1', 'o1'], 1.5, 'sale', [0.8, 0.4])],
        },
        result:
          'Paid search puts the clinic in front of people who are already looking, and $900 ÷ $60 = 15 patients. The other $600 builds owned and earned media (emails, reviews, referrals) that aim at the last 5 and keep working after the ads stop.',
        metrics: { budget: '$1,500', picked: '2', pat: '20' },
      },
      {
        text: 'Spread it over five types at $300 each: ads, blog, influencer, podcast and flyers',
        verdict: 'bad',
        state: {
          hl: 'goal',
          calc: ['$1,500 ÷ 5 = $300 each', '$300 ÷ $60 = 5 patients from ads', 'Four other types untested'],
          flows: [fl(['g1'], 1, 'msg', [0.4]), fl(['g2'], 1, 'msg', [0.4]), fl(['g3'], 1, 'msg', [0.4])],
        },
        result:
          '$300 of ads buys only 5 patients, and the other four types are too thin to give a result. You also cannot tell which one worked. Run one or two types for a full cycle first.',
        metrics: { budget: '$1,500', picked: '5', pat: '~5' },
      },
      {
        text: 'Put the whole $1,500 into a regional TV spot to build awareness',
        verdict: 'bad',
        state: { hl: 'paid', callout: { node: 'paid', text: 'wrong reach' }, flows: [fl(['g2', 'o2'], 2, 'sale', [0.4, 0.05])] },
        result:
          'TV reaches a whole region, but only a small share lives within 5 km, and the goal is bookings, not awareness. $1,500 is also too small for a meaningful run. Match the type to where the buyers already look.',
        metrics: { budget: '$1,500', picked: '1', pat: 'Few' },
      },
      {
        text: 'Spend nothing: write blog posts and wait for search traffic and press',
        verdict: 'ok',
        state: { hl: 'owned', callout: { node: 'owned', text: 'slow to build' }, flows: [fl(['g1', 'o1'], 1.5, 'sale', [0.7, 0.2])] },
        result:
          'Owned and earned media are cheap and lasting, but they take months to rank and build trust. Your goal is 20 patients inside 3 months, and $1,500 a month is available. Use it to buy speed while the slow channels grow.',
        metrics: { budget: '$0', picked: '2', pat: 'Slow' },
      },
    ],
    takeaway: 'Start from goal, audience and budget, then fund one or two types that fit all three.',
  },
  {
    id: 'b2b-weak-stage',
    group: 'Spot the weak point',
    title: 'Find the weak stage in the pipeline',
    teaser: '9 deals last quarter, 12 needed. Where is the cheapest fix?',
    lesson: 'b2b-marketing',
    lessonTitle: lessonBySlug('b2b-marketing')!.title,
    minutes: 3,
    level: 'Intermediate',
    scene: lessonBySlug('b2b-marketing')!.scene,
    metricLabels: { deals: 'Deals won', rev: 'Revenue', cpd: 'Cost per deal' },
    start: { state: pipeBase, metrics: { deals: '9', rev: '$72,000', cpd: '$2,000' } },
    situation:
      'Last quarter: 400 leads, 30% became MQLs (120), 25% of those became SQLs (30), 60% of SQLs got a proposal (18) and 50% of proposals were won: 9 deals at $8,000 each. Marketing spent $18,000. Sales says most MQLs are "the wrong role or no budget". The target is 12 deals next quarter.',
    question: 'What is the best move?',
    options: [
      {
        text: 'Write the MQL rules with sales (role, company size, budget) so that 1 in 3 MQLs is accepted',
        verdict: 'best',
        state: {
          hl: 'sql',
          callout: { node: 'sql', text: 'one shared definition' },
          counts: true,
          unit: 10,
          calc: ['120 × 1/3 = 40 SQL', '40 × 60% = 24 proposals', '24 × 50% = 12 deals', '$18,000 ÷ 12 = $1,500'],
          flows: [fl(['a', 'b', 'c', 'd'], 3, 'sale', [0.3, 0.33, 0.6, 0.5])],
        },
        result:
          'MQL to SQL is the lowest rate and the stage where marketing and sales disagree. Moving it from 25% to 1 in 3 gives 40 SQLs, 24 proposals and 12 deals, which is $96,000 on the same $18,000. Cost per deal falls from $2,000 to $1,500.',
        metrics: { deals: '12', rev: '$96,000', cpd: '$1,500' },
      },
      {
        text: 'Double the spend to $36,000 to get 800 leads',
        verdict: 'ok',
        state: {
          hl: 'lead',
          counts: true,
          unit: 10,
          calc: ['800 × 30% = 240 MQL', '240 × 25% = 60 SQL', '60 × 60% × 50% = 18 deals', '$36,000 ÷ 18 = $2,000'],
          flows: [fl(['a', 'b', 'c', 'd'], 6, 'sale', [0.3, 0.25, 0.6, 0.5])],
        },
        result:
          'It works: 18 deals and $144,000. But cost per deal stays at $2,000 and you pay twice as much, and the leak between MQL and SQL is still there. Fix the weak stage first, then scale spend.',
        metrics: { deals: '18', rev: '$144,000', cpd: '$2,000' },
      },
      {
        text: 'Ask sales to accept every MQL as an SQL',
        verdict: 'bad',
        state: {
          hl: 'sql',
          callout: { node: 'sql', text: 'poor fit wastes time' },
          counts: true,
          unit: 10,
          calc: ['120 SQL × 15% = 18 proposals', '18 × 50% = 9 deals', 'Same 9 deals, more sales time'],
          flows: [fl(['a', 'b', 'c', 'd'], 3, 'sale', [0.3, 1, 0.15, 0.5])],
        },
        result:
          'The SQL count jumps to 120, but most are poor fits, so only 15% reach a proposal: 120 × 15% = 18, the same as before. Deals stay at 9 and sales wastes hours on leads that cannot buy.',
        metrics: { deals: '9', rev: '$72,000', cpd: '$2,000' },
      },
      {
        text: 'Reward marketing for the number of leads, so volume goes up',
        verdict: 'bad',
        state: {
          hl: 'lead',
          callout: { node: 'lead', text: 'volume is not quality' },
          counts: true,
          unit: 10,
          calc: ['Leads up, fit down', 'MQL to SQL falls below 25%', 'Deals can fall below 9'],
          flows: [fl(['a', 'b', 'c', 'd'], 5, 'sale', [0.3, 0.15, 0.6, 0.5])],
        },
        result:
          'Counting leads without counting deals rewards volume over quality. More poor-fit leads push the MQL to SQL rate down, which deepens the disagreement with sales. Measure deals and cost per deal instead.',
        metrics: { deals: '9', rev: '$72,000', cpd: '$2,000' },
      },
    ],
    takeaway: 'Multiply each stage rate, find the weakest handoff, and fix it before buying more leads.',
  },
  {
    id: 'b2c-repeat-boxes',
    group: 'Do the math',
    title: 'Win the second order, not just the first',
    teaser: 'A 4-week coffee supply and only 20% come back. Which fix pays most?',
    lesson: 'b2c-marketing',
    lessonTitle: lessonBySlug('b2c-marketing')!.title,
    minutes: 3,
    level: 'Beginner',
    scene: lessonBySlug('b2c-marketing')!.scene,
    metricLabels: { orders: 'Orders', rev: 'Revenue', rep: 'Repeat rate' },
    start: { state: repeatBase, metrics: { orders: '72', rev: '$2,880', rep: '20%' } },
    situation:
      'A coffee shop sells a bag that lasts about 4 weeks for $40. Each month 3,000 visitors arrive and 2% buy: 60 first orders. Only 20% of buyers order again (12 orders), so total revenue is 72 × $40 = $2,880. The owner wants more revenue without more ad spend.',
    question: 'Which fix gives the most revenue?',
    options: [
      {
        text: 'Send a reorder reminder at week 3 and a thank-you note, lifting repeat to 35%',
        verdict: 'best',
        state: {
          hl: 'again',
          callout: { node: 'again', text: 'remind at the right time' },
          counts: true,
          unit: 10,
          calc: ['60 × 35% = 21 repeat', '60 + 21 = 81 orders', '81 × $40 = $3,240'],
          flows: [fl(['b', 'c'], 3, 'view', [0.4, 0.35])],
        },
        result:
          '60 × 35% = 21 repeat orders, so 81 orders in total and $3,240 at full price. That is $360 more than now, with no new ads and no discount.',
        metrics: { orders: '81', rev: '$3,240', rep: '35%' },
      },
      {
        text: 'Give 15% off every order, lifting conversion to 2.5%',
        verdict: 'bad',
        state: {
          hl: 'buy',
          counts: true,
          unit: 10,
          calc: ['3,000 × 2.5% = 75 first', '75 × 20% = 15 repeat', '90 × $34 = $3,060'],
          flows: [fl(['b', 'c'], 3, 'view', [0.5, 0.2])],
        },
        result:
          'You win more orders (90), but at $40 × 85% = $34 each, revenue is $3,060, less than the reminder plan, and margin shrinks on every bag. People also learn to wait for the discount.',
        metrics: { orders: '90', rev: '$3,060', rep: '20%' },
      },
      {
        text: 'Email past buyers a 25% code every month, lifting repeat to 40%',
        verdict: 'ok',
        state: {
          hl: 'again',
          counts: true,
          unit: 10,
          calc: ['60 × 40% = 24 repeat', '24 × $30 = $720', '60 × $40 = $2,400', '$2,400 + $720 = $3,120'],
          flows: [fl(['b', 'c'], 3, 'view', [0.4, 0.4])],
        },
        result:
          'Revenue rises to $3,120 and repeat is strong, but you give up $10 on each of 24 orders and train buyers to wait for the code. A timely reminder with no discount earns $120 more.',
        metrics: { orders: '84', rev: '$3,120', rep: '40%' },
      },
      {
        text: 'Do nothing on repeat orders and trust that happy buyers will return',
        verdict: 'bad',
        state: { hl: 'again', calc: ['Repeat stays at 20%', 'Revenue stays at $2,880'], flows: [fl(['b', 'c'], 3, 'view', [0.4, 0.2])] },
        result:
          'Happy buyers still forget. When a bag lasts 4 weeks, the reorder moment is predictable, so ignoring it leaves the 80% who never come back untouched. Revenue stays at $2,880.',
        metrics: { orders: '72', rev: '$2,880', rep: '20%' },
      },
    ],
    takeaway: 'Repeat orders are free revenue: remind buyers when they run out, before reaching for discounts.',
  },
  {
    id: 'persona-no-evidence',
    group: 'Spot the weak point',
    title: 'What is wrong with this persona?',
    teaser: '"Sara, 34, loves yoga and lattes." Where did that come from?',
    lesson: 'buyer-personas',
    lessonTitle: lessonBySlug('buyer-personas')!.title,
    minutes: 3,
    level: 'Beginner',
    scene: lessonBySlug('buyer-personas')!.scene,
    metricLabels: { src: 'Evidence sources', quotes: 'Customer quotes' },
    start: { state: personaBase, metrics: { src: '0', quotes: '0' } },
    situation:
      'A meal-kit startup wrote a persona in a team meeting: "Sara, 34, lives in the city, loves yoga and lattes, wants healthy food". No customer was asked, and no tickets or reviews were read. The team will use it to choose ad channels next week.',
    question: 'What is the real weak point, and the fix?',
    options: [
      {
        text: 'It rests on no evidence. Interview 6 recent buyers and read 30 tickets and 24 reviews, then keep only repeating patterns',
        verdict: 'best',
        state: {
          hl: 'evid',
          callout: { node: 'evid', text: 'evidence first' },
          calc: ['6 interviews + 30 tickets + 24 reviews', '= 60 pieces from 3 sources', 'Keep what repeats 3+ times'],
          flows: [fl(['a', 'b'], 2, 'msg', [0.9, 0.6])],
        },
        result:
          'A persona is a summary of patterns in real customers. 6 + 30 + 24 = 60 pieces of evidence from 3 sources gives you quotes, triggers and objections to write from. Mark everything else as a guess and test it.',
        metrics: { src: '3', quotes: '60' },
      },
      {
        text: 'Sara is too young: change her age to 42',
        verdict: 'bad',
        state: { hl: 'pers', calc: ['Age 34 to 42', 'Evidence: still 0'], flows: [fl(['c'], 2, 'view', [0.5])] },
        result:
          'Changing one guess for another guess fixes nothing. Age rarely explains a purchase, and you still have no customer quote behind any line.',
        metrics: { src: '0', quotes: '0' },
      },
      {
        text: 'Add more detail: a photo, her favourite shows, and her weekend plans',
        verdict: 'bad',
        state: { hl: 'pers', callout: { node: 'pers', text: 'detail is not evidence' }, flows: [fl(['c'], 2, 'view', [0.4])] },
        result:
          'More invented detail makes the persona feel real while staying false. Cut detail that does not change a decision about words, offers or channels.',
        metrics: { src: '0', quotes: '0' },
      },
      {
        text: 'Run a 200-person survey asking only age, gender and city',
        verdict: 'ok',
        state: { hl: 'evid', calc: ['200 answers, 0 quotes', 'No goals, triggers or objections'], flows: [fl(['a'], 2, 'msg', [0.7])] },
        result:
          'It is real data from a real sample, which beats a guess. But demographics alone say nothing about why people buy. You need goals, triggers and objections, and interviews and tickets give those.',
        metrics: { src: '1', quotes: '0' },
      },
    ],
    takeaway: 'Build personas from what customers said and did, and label every line Evidence or Guess.',
  },
]
