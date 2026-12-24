import type { Exercise } from './practice'
import type { StageState } from '../types'
import { fl } from './scenes'
import { lessonBySlug } from './lessons'

/** Practice problems for the fundamentals lessons: what marketing is, the 4Ps, the journey, research and SWOT. All numbers are made-up examples. */

const marketBase: StageState = { hl: 'msg', flows: [fl(['c', 'd'], 1.5, 'msg', [0.5, 0.4])] }
const mixBase: StageState = { hl: 'price', flows: [fl(['b'], 1.5, 'cash')] }
const journeyBase: StageState = { hl: 'decide', counts: true, unit: 10, flows: [fl(['a', 'b', 'c'], 6, 'visit', [0.4, 0.4, 0.05])] }
const surveyBase: StageState = { hl: 'find', flows: [fl(['a', 'b', 'c', 'd'], 1.2, 'view')] }
const swotBase: StageState = { hl: 'biz', flows: [fl(['a'], 1, 'sale'), fl(['b'], 1, 'msg'), fl(['c'], 1, 'lead'), fl(['d'], 1, 'view')] }

export const practiceH: Exercise[] = [
  {
    id: 'bakery-posts-no-orders',
    group: 'Fix the campaign',
    title: 'Beautiful photos, few orders',
    teaser: 'A bakery spends $300 a month on posts. Where does the fix start?',
    lesson: 'what-is-marketing',
    lessonTitle: lessonBySlug('what-is-marketing')!.title,
    minutes: 3,
    level: 'Beginner',
    scene: lessonBySlug('what-is-marketing')!.scene,
    metricLabels: { spend: 'Promo spend', cac: 'Cost / customer' },
    start: { state: marketBase, metrics: { spend: '$300', cac: '$50' } },
    situation:
      'A bakery spends $300 a month on cake photos and boosted posts and wins 6 new customers: $300 ÷ 6 = $50 each. An average first order earns about $40 profit, so every new customer costs more than they return. The owner has never spoken to a buyer.',
    question: 'What is the best next move?',
    options: [
      {
        text: 'Talk to 5 recent buyers about the last time they ordered a cake, then write the offer from their words',
        verdict: 'best',
        state: {
          show: ['prob', 'research', 'offer'],
          hl: 'research',
          callout: { node: 'research', text: 'listen before you post' },
          calc: ['Now: $300 ÷ 6 = $50 a customer', 'If it lifts to 10 customers: $300 ÷ 10 = $30', '$40 profit − $30 = +$10 each'],
          flows: [fl(['a', 'b'], 1.2, 'msg', [1, 1], true)],
        },
        result:
          'Marketing starts with a person and a problem, not a post. Five short conversations show why people really order, and the offer is then built from their words. If that lifted new customers from 6 to 10 on the same $300 (a made-up figure), cost per customer would fall to $30, below the $40 profit.',
        metrics: { spend: '$300', cac: '$30?' },
      },
      {
        text: 'Double the budget to $600 so more people see the same posts',
        verdict: 'bad',
        state: { hl: 'msg', calc: ['$600 ÷ 12 customers = $50 each', '$40 − $50 = -$10 each', '12 × -$10 = -$120'], flows: [fl(['c', 'd'], 3, 'msg', [0.5, 0.4])] },
        result:
          'Twice the spend brings about twice the customers, so the cost stays at $50 and each one still loses $10. You would lose $120 instead of $60. Paying more to repeat a message that is not landing only makes the leak bigger.',
        metrics: { spend: '$600', cac: '$50' },
      },
      {
        text: 'Pay a photographer $100 to make the photos better',
        verdict: 'ok',
        state: { hl: 'msg', calc: ['Spend $300 + $100 = $400', 'If 7 customers: $400 ÷ 7 ≈ $57'], flows: [fl(['c', 'd'], 1.5, 'msg', [0.55, 0.4])] },
        result:
          'Good photos help, but her photos are already fine. The weak spot is that she does not know who orders or why. Even if photos won one more customer, $400 ÷ 7 is about $57 each, which is worse than today.',
        metrics: { spend: '$400', cac: '$57' },
      },
      {
        text: 'Cut every price by 25% to attract buyers',
        verdict: 'bad',
        state: { hl: 'buy', calc: ['Profit per order $40 → $30', 'If 8 customers: $300 ÷ 8 = $37.50', '$30 − $37.50 = -$7.50 each'], flows: [fl(['d', 'e'], 1.5, 'cash', [0.6, 0.5])] },
        result:
          'A discount gives away margin without fixing the message. Even if it won 8 customers, each would cost $300 ÷ 8 = $37.50 against only $30 profit. Fix the offer first, and use price as a deliberate choice.',
        metrics: { spend: '$300', cac: '$37.50' },
      },
    ],
    takeaway: 'Listen first, then make the offer. Cost per customer = promo spend ÷ new customers.',
  },
  {
    id: 'lunchbox-price-choice',
    group: 'Do the math',
    title: 'What should the lunch box cost?',
    teaser: 'It costs $12 to make. A supermarket sells one for $10, a premium brand for $45.',
    lesson: 'the-4ps',
    lessonTitle: lessonBySlug('the-4ps')!.title,
    minutes: 3,
    level: 'Beginner',
    scene: lessonBySlug('the-4ps')!.scene,
    metricLabels: { price: 'Price', margin: 'Margin' },
    start: { state: mixBase, metrics: { price: '?', margin: '?' } },
    situation:
      'You sell a leak-proof lunch box to office workers. It costs $12 to make and ship. A plain supermarket box sells for $10 and a premium brand for $45. A friend says to price it at $14 so it is the cheapest decent option.',
    question: 'Which price do you set?',
    options: [
      {
        text: '$32: clearly better than the plain box and clearly cheaper than the premium brand',
        verdict: 'best',
        state: {
          show: ['product', 'price', 'cust'],
          hl: 'price',
          callout: { node: 'price', text: 'above cost, inside the range' },
          calc: ['$32 − $12 = $20', '$20 ÷ $32 = 62.5% margin', '$10 < $32 < $45'],
          flows: [fl(['a'], 1.2, 'msg'), fl(['b'], 1.2, 'cash')],
        },
        result:
          'Price sits above your cost and inside what customers will accept: margin = ($32 − $12) ÷ $32 = 62.5%. That leaves room for fees, ads and returns, and the price fits a product that is better than the plain box.',
        metrics: { price: '$32', margin: '62.5%' },
      },
      {
        text: '$14 to undercut everyone decent',
        verdict: 'bad',
        state: { hl: 'price', calc: ['$14 − $12 = $2', '$2 ÷ $14 = 14.3% margin'], flows: [fl(['b'], 1.5, 'cash', [0.6])] },
        result:
          'The margin is ($14 − $12) ÷ $14, about 14%, so $2 a box. One ad, one return or one payment fee can erase it. A low price also makes a good product look cheap, and you cannot easily raise it later.',
        metrics: { price: '$14', margin: '14.3%' },
      },
      {
        text: '$44, just under the premium brand',
        verdict: 'ok',
        state: { hl: 'price', calc: ['$44 − $12 = $32', '$32 ÷ $44 = 72.7% margin'], flows: [fl(['b'], 1.5, 'cash', [0.5])] },
        result:
          'The margin is high (72.7%), but you would be asking almost the premium price with no known brand and no proof. Buyers compare against $45, and few will pick an unknown name at $44. Price must fit the other Ps, such as promotion and trust.',
        metrics: { price: '$44', margin: '72.7%' },
      },
      {
        text: '$10 to match the supermarket box',
        verdict: 'bad',
        state: { hl: 'price', calc: ['$10 − $12 = -$2', '-$2 ÷ $10 = -20% margin'], flows: [fl(['b'], 1.5, 'cash', [0.3])] },
        result:
          'At $10 you lose $2 on every box, a margin of -20%. A price below your cost cannot be rescued by selling more, since each extra sale loses more money.',
        metrics: { price: '$10', margin: '-20%' },
      },
    ],
    takeaway: 'Price above your cost and inside what the customer will accept. Margin = (price − cost) ÷ price.',
  },
  {
    id: 'journey-late-shipping',
    group: 'Spot the weak point',
    title: 'Where do buyers drop out?',
    teaser: '2,000 see the ad, 16 buy. Which step is the leak?',
    lesson: 'customer-journey',
    lessonTitle: lessonBySlug('customer-journey')!.title,
    minutes: 3,
    level: 'Beginner',
    scene: lessonBySlug('customer-journey')!.scene,
    metricLabels: { buy: 'Buyers', rate: 'Overall rate' },
    start: { state: journeyBase, metrics: { buy: '16', rate: '0.8%' } },
    situation:
      '2,000 people see the lunch box ad. 800 look into it (40%), 320 are close to deciding (40% of those), and 16 buy (5% of those): 16 ÷ 2,000 = 0.8%. The $9 shipping fee first appears on the last checkout screen, and the page does not mention returns.',
    question: 'What do you fix first?',
    options: [
      {
        text: 'Show the shipping cost and a clear returns promise on the product page, to remove doubts at the decision step',
        verdict: 'best',
        state: {
          hl: 'decide',
          callout: { node: 'decide', text: 'the biggest drop' },
          calc: ['800 × 40% = 320 close to deciding', '320 × 5% = 16 buyers', 'If 10%: 320 × 10% = 32 buyers'],
          counts: true,
          unit: 10,
          flows: [fl(['a', 'b', 'c'], 6, 'visit', [0.4, 0.4, 0.1])],
        },
        result:
          'The step from deciding to buying keeps only 5%, far below the others, and the late shipping fee and missing returns promise are classic doubts. If the rate rose to 10% (a made-up figure), 320 × 10% = 32 buyers, or 1.6% overall, with no extra ad spend.',
        metrics: { buy: '32', rate: '1.6%' },
      },
      {
        text: 'Double the ad budget to put it in front of 4,000 people',
        verdict: 'ok',
        state: { hl: 'aware', calc: ['4,000 × 40% = 1,600', '1,600 × 40% = 640', '640 × 5% = 32 buyers'], counts: true, unit: 10, flows: [fl(['a', 'b', 'c'], 12, 'visit', [0.4, 0.4, 0.05])] },
        result:
          'It does reach 32 buyers, but you pay twice as much for them and the leak stays open. Fix the weakest step first, so each ad dollar works harder.',
        metrics: { buy: '32', rate: '0.8%' },
      },
      {
        text: 'Add a bigger comparison table to lift the consider step from 40% to 50%',
        verdict: 'bad',
        state: { hl: 'consider', calc: ['2,000 × 50% = 1,000', '1,000 × 40% = 400', '400 × 5% = 20 buyers'], counts: true, unit: 10, flows: [fl(['a', 'b', 'c'], 6, 'visit', [0.5, 0.4, 0.05])] },
        result:
          'A bigger table adds only 4 buyers (20 against 16), because the consider step already keeps 40% and the loss is further down. Work where the biggest gap is.',
        metrics: { buy: '20', rate: '1.0%' },
      },
      {
        text: 'Launch a referral reward for happy buyers',
        verdict: 'bad',
        state: { hl: 'advocate', calc: ['16 buyers × 20% ≈ 3 advocates'], flows: [fl(['d'], 2, 'sale', [0.3])] },
        result:
          'Advocacy matters, but with 16 buyers only about 3 would tell a friend (16 × 20%). A referral scheme cannot fix a leak that stops 95% of near-buyers before they pay.',
        metrics: { buy: '16', rate: '0.8%' },
      },
    ],
    takeaway: 'Measure the drop between stages, then fix the biggest one first. At the decision stage, remove the doubts.',
  },
  {
    id: 'survey-would-you-buy',
    group: 'Quick check',
    title: 'Can you trust "40% said yes"?',
    teaser: '100 people answered a survey. How big an order should you place?',
    lesson: 'market-research',
    lessonTitle: lessonBySlug('market-research')!.title,
    minutes: 3,
    level: 'Intermediate',
    scene: lessonBySlug('market-research')!.scene,
    metricLabels: { people: 'People asked', err: 'Margin of error' },
    start: { state: surveyBase, metrics: { people: '100', err: '?' } },
    situation:
      'You ask 100 office workers: "Would you buy a $39 flask like this?" and 40 say yes. A teammate says "40% of our 10,000 local office workers will buy, so order 4,000 flasks".',
    question: 'What is the sound reading of this result?',
    options: [
      {
        text: 'Treat it as 30% to 50% at best, and test real buying with a small pre-order before ordering stock',
        verdict: 'best',
        state: {
          hl: 'find',
          callout: { node: 'find', text: '40% ± 10 points' },
          calc: ['1 ÷ √100 = 1 ÷ 10 = ±10 points', '30% to 50% of 10,000 = 3,000 to 5,000', '"Would you" overstates real buying'],
          flows: [fl(['a', 'b', 'c', 'd'], 1.2, 'view')],
        },
        result:
          'With 100 answers the margin of error is about 1 ÷ √100 = ±10 points, so the real figure may be anywhere from 30% to 50%. Also, people are poor at predicting what they will buy. A small pre-order shows what they do, which is better evidence than what they say.',
        metrics: { people: '100', err: '±10 pts' },
      },
      {
        text: 'Order 4,000 flasks: 40% of 10,000 is a solid number',
        verdict: 'bad',
        state: { hl: 'find', calc: ['40% × 10,000 = 4,000', 'Real range: 3,000 to 5,000, and "yes" is not a purchase'], flows: [fl(['a', 'b', 'c', 'd'], 1.2, 'view', [1, 1, 0.8, 0.5])] },
        result:
          'The arithmetic is right (0.4 × 10,000 = 4,000) but 40% is not exact. And a "yes" to a hypothetical question is not a sale. Ordering for every yes risks a warehouse of unsold flasks.',
        metrics: { people: '100', err: '±10 pts' },
      },
      {
        text: 'Survey 400 people instead, to cut the margin to ±5 points',
        verdict: 'ok',
        state: { hl: 'who', calc: ['1 ÷ √400 = 1 ÷ 20 = ±5 points', '4 times the answers halves the error'], flows: [fl(['a', 'b'], 1.2, 'msg', [1, 1], true)] },
        result:
          'The maths is right: 400 answers give about ±5 points, because four times the answers halves the error. But a tighter number on the same "would you buy" question is still a guess about behaviour. Better evidence is a real pre-order.',
        metrics: { people: '400', err: '±5 pts' },
      },
      {
        text: 'Throw it away: 100 people is too few to learn anything',
        verdict: 'bad',
        state: { hl: 'find', calc: ['±10 points is wide, not useless', 'It still shows interest'], flows: [fl(['a', 'b', 'c', 'd'], 1.2, 'view', [1, 1, 0.9, 0.9])] },
        result:
          'A wide range is still information. Interest in the range of 30% to 50% is a good reason to run a cheap real test. Small samples are fine for rough direction, as long as you do not claim exact figures.',
        metrics: { people: '100', err: '±10 pts' },
      },
    ],
    takeaway: 'Margin of error is about 1 ÷ √n, so read a survey result as a range. Behaviour beats stated intent.',
  },
  {
    id: 'florist-swot-misfiled',
    group: 'Spot the weak point',
    title: 'Which SWOT entry is in the wrong box?',
    teaser: 'A florist wrote four boxes. One entry sits in the wrong one.',
    lesson: 'swot-and-competitors',
    lessonTitle: lessonBySlug('swot-and-competitors')!.title,
    minutes: 3,
    level: 'Beginner',
    scene: lessonBySlug('swot-and-competitors')!.scene,
    metricLabels: { fix: 'Fix', cap: 'Daily capacity' },
    start: { state: swotBase, metrics: { fix: '?', cap: '$750' } },
    situation:
      'A florist draws up her SWOT. Strengths: 4.8 stars from 210 reviews. Weaknesses: one van, so at most 30 deliveries a day at about $25 each. Opportunities: 3 new office blocks opening nearby. Threats: "we have no website".',
    question: 'What is the weak point in this SWOT?',
    options: [
      {
        text: '"No website" is inside the business, so it belongs under Weaknesses, not Threats',
        verdict: 'best',
        state: {
          hl: 'w',
          callout: { node: 'w', text: 'inside = weakness' },
          calc: ['Inside the business: S and W', 'Outside the world: O and T', 'One van: 30 × $25 = $750 a day'],
          flows: [fl(['b'], 1.2, 'msg'), fl(['c'], 1.2, 'lead')],
        },
        result:
          'Strengths and weaknesses are about you, and she can fix a missing website herself. Threats are outside forces, such as a new supermarket florist. Filing it correctly shows she can act on it, then pair it with the opportunity: new offices need an easy way to order.',
        metrics: { fix: 'Move to W', cap: '$750' },
      },
      {
        text: 'Delete "4.8 stars from 210 reviews" because it sounds like boasting',
        verdict: 'bad',
        state: { hl: 's', callout: { node: 's', text: 'evidence, keep it' }, flows: [fl(['a'], 1.2, 'sale', [0.6])] },
        result:
          'This is the kind of point a SWOT should hold: a fact someone could check. Evidence is the opposite of boasting, and it is a real strength to use on the new office blocks.',
        metrics: { fix: 'Wrong fix', cap: '$750' },
      },
      {
        text: 'Delete the one-van weakness because it makes the business look small',
        verdict: 'bad',
        state: { hl: 'w', calc: ['30 × $25 = $750 a day ceiling', 'Marketing cannot beat the ceiling'], flows: [fl(['b'], 1.2, 'msg', [0.6])] },
        result:
          'A SWOT that flatters you wastes an afternoon. The van caps revenue at 30 × $25 = $750 a day, however good the marketing, and that is exactly what 3 new office blocks could push against.',
        metrics: { fix: 'Wrong fix', cap: '$750' },
      },
      {
        text: 'Add ten more entries to each box so nothing is missed',
        verdict: 'ok',
        state: { hl: 'biz', calc: ['3 or 4 points a box is enough'], flows: [fl(['a'], 1, 'sale', [0.5]), fl(['d'], 1, 'view', [0.5])] },
        result:
          'Thoroughness feels useful, but long lists bury what matters. Keep three or four points per box, each backed by evidence, and fix the misfiled entry first.',
        metrics: { fix: 'Not the issue', cap: '$750' },
      },
    ],
    takeaway: 'Strengths and weaknesses are inside, opportunities and threats are outside. Keep each point checkable.',
  },
]
