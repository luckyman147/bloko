import type { Exercise } from './practice'
import type { StageState } from '../types'
import { fl } from './scenes'
import { lessonBySlug } from './lessons'

/** Practice problems for segmentation models, Meta set-up and the Meta campaign. All numbers are made-up examples. */

const pickBase: StageState = { hl: 'size', flows: [fl(['c', 'd'], 2, 'sale', [0.6, 0.5])] }
const tinyBase: StageState = { hl: 'split', flows: [fl(['a', 'b'], 2, 'view', [0.9, 0.6])] }
const eventsBase: StageState = { hl: 'events', flows: [fl(['c', 'd'], 2, 'visit', [0.8, 0.8])] }
const adSetBase: StageState = { hl: 'opt', flows: [fl(['d'], 2, 'cash', [0.8])] }

export const practiceF: Exercise[] = [
  {
    id: 'segment-size-pick',
    group: 'Do the math',
    title: 'Which segment is worth targeting?',
    teaser: 'Three segments, three sets of numbers. The biggest one is not the winner.',
    lesson: 'segmentation-models',
    lessonTitle: lessonBySlug('segmentation-models')!.title,
    minutes: 3,
    level: 'Intermediate',
    scene: lessonBySlug('segmentation-models')!.scene,
    metricLabels: { won: 'Customers won', rev: 'Yearly revenue' },
    start: { state: pickBase, metrics: { won: '?', rev: '?' } },
    situation:
      'A meal-kit start-up sizes three segments with: people in the segment × share you can reach × share you win × yearly value per customer. A: 6,000 people, 50% reachable, 4% won, $80 a year. B: 2,000 people, 80% reachable, 10% won, $150 a year. C: 20,000 people, 20% reachable, 2% won, $60 a year. All numbers are made up.',
    question: 'Which segment do you target first?',
    options: [
      {
        text: 'Segment B: the smallest, but the best fit and the easiest to reach',
        verdict: 'best',
        state: { hl: 'pick', calc: ['B: 2,000 × 80% = 1,600 reachable', '1,600 × 10% = 160 customers', '160 × $150 = $24,000 a year'], flows: [fl(['c', 'd'], 2, 'sale', [0.9, 0.8])] },
        result: 'B yields 160 customers and $24,000 a year. A yields $9,600 and C only $4,800. Sizing multiplies every step, so a small segment with strong reach and win rates can beat a large one.',
        metrics: { won: '160', rev: '$24,000' },
      },
      {
        text: 'Segment C: 20,000 people is the biggest market',
        verdict: 'bad',
        state: { ...pickBase, calc: ['C: 20,000 × 20% = 4,000 reachable', '4,000 × 2% = 80 customers', '80 × $60 = $4,800 a year'] },
        result: 'Raw size misleads. Only 20% can be reached and 2% are won, so C gives 80 customers and $4,800 a year, the lowest of the three.',
        metrics: { won: '80', rev: '$4,800' },
      },
      {
        text: 'Segment A: a middle size with a decent price',
        verdict: 'ok',
        state: { ...pickBase, calc: ['A: 6,000 × 50% = 3,000 reachable', '3,000 × 4% = 120 customers', '120 × $80 = $9,600 a year'] },
        result: 'A is a real option at $9,600 a year, and it is better than C. But B earns $14,400 more a year from fewer people, so start with B and keep A for later.',
        metrics: { won: '120', rev: '$9,600' },
      },
      {
        text: 'Split the budget equally across all three',
        verdict: 'bad',
        state: { ...pickBase, calc: ['Yearly revenue: A $9,600, B $24,000, C $4,800', 'Two thirds of the money goes to weaker segments'] },
        result: 'Spreading evenly funds the weak segments as much as the strong one. Start with the best segment, learn from it and add the next one when it works.',
        metrics: { won: '?', rev: 'Diluted' },
      },
    ],
    takeaway: 'Size = people × share reachable × share won × value. Multiply it out before you choose.',
  },
  {
    id: 'segment-too-many-tiny',
    group: 'Spot the weak point',
    title: 'Why is this segmentation not useful?',
    teaser: '48 segments for 1,200 customers. Find the real problem.',
    lesson: 'segmentation-models',
    lessonTitle: lessonBySlug('segmentation-models')!.title,
    minutes: 3,
    level: 'Intermediate',
    scene: lessonBySlug('segmentation-models')!.scene,
    metricLabels: { segs: 'Segments', avg: 'Customers each' },
    start: { state: tinyBase, metrics: { segs: '48', avg: '25' } },
    situation:
      'A cafe has 1,200 loyalty customers. It splits them by 4 age bands × 4 districts × 3 favourite drinks = 48 segments, with an average of 25 customers each. The monthly marketing budget is $600 and every segment gets its own message.',
    question: 'What is the main weak point?',
    options: [
      {
        text: 'Too many tiny segments: merge them into about 4 groups by behaviour',
        verdict: 'best',
        state: { hl: 'test', callout: { node: 'test', text: 'big enough?' }, calc: ['1,200 ÷ 48 = 25 each', '$600 ÷ 48 = $12.50 each', '1,200 ÷ 4 = 300 each, $600 ÷ 4 = $150 each'], flows: [fl(['b', 'c'], 2, 'view', [0.9, 0.8])] },
        result: 'At 25 customers and $12.50 each, no segment is big enough to pay for its own message. Four behavioural groups of about 300 customers and $150 each are usable and easier to measure.',
        metrics: { segs: '4', avg: '300' },
      },
      {
        text: 'Add more variables such as job and income for more precision',
        verdict: 'bad',
        state: { ...tinyBase, calc: ['48 × 2 = 96 segments', '1,200 ÷ 96 = 12.5 each'] },
        result: 'Doubling the splits gives 96 segments of about 12 customers. More precision makes the tiny segment trap worse, not better.',
        metrics: { segs: '96', avg: '12.5' },
      },
      {
        text: 'Keep all 48 and write a message for each one',
        verdict: 'bad',
        state: { ...tinyBase, calc: ['$600 ÷ 48 = $12.50 a segment'] },
        result: 'You would spend most of the effort writing and checking messages, and $12.50 a segment buys almost nothing. Tiny segments cost more to run than they earn.',
        metrics: { segs: '48', avg: '25' },
      },
      {
        text: 'Keep only the 8 largest segments and ignore the rest',
        verdict: 'ok',
        state: { hl: 'test', calc: ['8 segments of about 25 to 40 customers', 'Most customers are left out'] },
        result: 'Fewer segments is the right direction, but 8 segments are still small and you would drop most customers. Merging similar groups keeps everyone.',
        metrics: { segs: '8', avg: '~40' },
      },
    ],
    takeaway: 'Start with a few segments that are big enough to act on. Many tiny ones cost more than they earn.',
  },
  {
    id: 'meta-double-counted-events',
    group: 'Spot the weak point',
    title: 'Why does Meta show too many purchases?',
    teaser: '60 real orders, 97 reported. The set-up has a flaw.',
    lesson: 'meta-business-basics',
    lessonTitle: lessonBySlug('meta-business-basics')!.title,
    minutes: 3,
    level: 'Intermediate',
    scene: lessonBySlug('meta-business-basics')!.scene,
    metricLabels: { seen: 'Purchases seen', cpa: 'Reported CPA' },
    start: { state: eventsBase, metrics: { seen: '97', cpa: '$15.46' } },
    situation:
      'A shop had 60 real orders last week and spent $1,500 on ads. The Pixel recorded 42 purchases. Then someone added server events through the Conversions API, which sent 55, but with no event ID. Events Manager now shows 42 + 55 = 97 purchases, so Ads Manager reports a CPA of $1,500 ÷ 97 = $15.46.',
    question: 'What do you do?',
    options: [
      {
        text: 'Send the same event ID from the Pixel and the server so duplicates merge',
        verdict: 'best',
        state: { hl: 'events', callout: { node: 'events', text: 'same ID, counted once' }, calc: ['Real orders: 60', 'Merged count: about 55', '$1,500 ÷ 55 = $27.27 CPA'], flows: [fl(['c', 'd'], 2, 'visit', [0.9, 0.9])] },
        result: 'With a shared event ID, each order is counted once, and the count falls to about 55 of 60. The true CPA is near $27.27, not $15.46, so you can judge the ads on honest numbers.',
        metrics: { seen: '55', cpa: '$27.27' },
      },
      {
        text: 'Keep it as it is: more purchases and a lower CPA is good news',
        verdict: 'bad',
        state: { ...eventsBase, calc: ['97 reported vs 60 real orders', '$1,500 ÷ 60 = $25.00 real CPA'] },
        result: 'You cannot sell 97 products when there were 60 orders. The CPA of $15.46 is flattering, and the real one is $25.00 or worse. Decisions made on it would overspend.',
        metrics: { seen: '97', cpa: '$15.46' },
      },
      {
        text: 'Switch off the server events and use the Pixel alone',
        verdict: 'ok',
        state: { hl: 'events', calc: ['Pixel alone: 42 of 60', '$1,500 ÷ 42 = $35.71 reported CPA'] },
        result: 'It removes the double count, but the Pixel misses 18 orders, so the CPA looks worse than it is and Meta learns from less data. Fixing the event ID keeps both signals.',
        metrics: { seen: '42', cpa: '$35.71' },
      },
      {
        text: 'Cut the budget until the reported numbers match the orders',
        verdict: 'bad',
        state: { ...eventsBase, calc: ['The count is wrong, spending less does not fix it'] },
        result: 'A budget cut treats the symptom. The tracking will still double count, and now you also learn more slowly. Fix the tracking first.',
        metrics: { seen: '97', cpa: '$15.46' },
      },
    ],
    takeaway: 'Use the Pixel and the Conversions API together, and deduplicate with a shared event ID.',
  },
  {
    id: 'meta-adset-kill-scale',
    group: 'Do the math',
    title: 'Scale, wait or kill this ad set?',
    teaser: '$300 spent, 6 purchases, a 35% margin. Is it profitable?',
    lesson: 'perfect-meta-campaign',
    lessonTitle: lessonBySlug('perfect-meta-campaign')!.title,
    minutes: 3,
    level: 'Intermediate',
    scene: lessonBySlug('perfect-meta-campaign')!.scene,
    metricLabels: { cpa: 'CPA', roas: 'ROAS' },
    start: { state: adSetBase, metrics: { cpa: '?', roas: '?' } },
    situation:
      'An ad set spent $300 over 5 days at a CPM of $12 and a CTR of 1.2%. That is 25,000 impressions and 300 clicks, so CPC is $1.00. 2% of clicks bought: 6 purchases at $60 each. The product margin is 35%.',
    question: 'What do you do with this ad set?',
    options: [
      {
        text: 'Pause it and test a new creative or offer: it loses money at this CPA',
        verdict: 'best',
        state: { hl: 'opt', callout: { node: 'opt', text: 'below break-even' }, calc: ['CPA: $300 ÷ 6 = $50', 'Profit per sale: $60 × 35% = $21', 'ROAS: 6 × $60 = $360 ÷ $300 = 1.2', 'Break-even ROAS: 1 ÷ 0.35 = 2.86'], flows: [fl(['d'], 2, 'cash', [0.3])] },
        result: 'You pay $50 to win a sale that earns $21, so each sale loses $29. ROAS of 1.2 is far below the break-even of 2.86. After 300 clicks the gap is too wide to hope for luck, so stop the spend and test something new.',
        metrics: { cpa: '$50', roas: '1.2' },
      },
      {
        text: 'Scale it to $100 a day because 1.2% CTR is decent',
        verdict: 'bad',
        state: { hl: 'opt', calc: ['6 × $21 = $126 profit before ads', '$126 − $300 = −$174 so far', 'At $100 a day the loss grows faster'] },
        result: 'A good click rate does not pay the bills. The ad set has lost $174 so far, and more spend only loses faster. Scale an ad set only when ROAS is above break-even.',
        metrics: { cpa: '$50', roas: '1.2' },
      },
      {
        text: 'Wait another 5 days at the same budget to reach more conversions',
        verdict: 'ok',
        state: { hl: 'opt', calc: ['Another $300 at the same rates: about 6 more sales', 'Expected loss: another $174'] },
        result: 'Waiting is sensible when data is thin, and 6 purchases is thin. But the CPA is $29 above what you can afford, so the odds of a turnaround are poor. Change the creative and keep the learning cost low.',
        metrics: { cpa: '$50', roas: '1.2' },
      },
      {
        text: 'Keep it, because it is only $29 over the target CPA',
        verdict: 'bad',
        state: { hl: 'opt', calc: ['Break-even CPA: $21', 'Actual CPA: $50, about 2.4 times too high'] },
        result: 'Being $29 over means paying more than twice what you can afford, $50 against $21. It is not a small gap. Every sale at this rate loses $29.',
        metrics: { cpa: '$50', roas: '1.2' },
      },
    ],
    takeaway: 'Break-even ROAS = 1 ÷ margin. Compare your CPA with profit per sale before you scale, wait or kill.',
  },
]
