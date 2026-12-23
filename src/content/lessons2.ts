import type { Lesson } from '../types'
import { adsScene, aidaScene, crewScene, fl, fourPsScene, launchScene, lpScene, posScene, segScene, shotScene, spinScene } from './scenes'

/** Ten more lessons, one or more for each course. Example numbers are illustrative. */

const fourPs: Lesson = {
  slug: 'the-4ps',
  track: 'fundamentals',
  title: 'The 4Ps and 7Ps',
  minutes: 8,
  level: 'Beginner',
  hook: 'Four choices decide how a customer meets your offer. Get all four to agree.',
  learn: [
    { text: 'What the 4Ps are and why they work together', step: 1 },
    { text: 'How to set a price from cost and value', step: 2 },
    { text: 'How to choose where to sell', step: 3 },
    { text: 'How to promote in the customer\'s words', step: 4 },
    { text: 'What the extra 3Ps add for services', step: 5 },
  ],
  metrics: [
    { id: 'price', label: 'Price', icon: 'DollarSign' },
    { id: 'cost', label: 'Cost to make', icon: 'Divide' },
    { id: 'margin', label: 'Margin', icon: 'Percent' },
  ],
  scene: fourPsScene,
  cheat: [
    '4Ps: Product, Price, Place, Promotion. Start from the customer.',
    'Margin = (price − cost) ÷ price.',
    '7Ps for services add People, Process and Physical evidence.',
    'If one P is wrong, the other three cannot rescue it.',
  ],
  steps: [
    {
      tag: 'PROBLEM',
      title: 'Four levers around one customer',
      body: `The marketing mix, popularised by E. Jerome McCarthy and Philip Kotler, names four things you control: the **product**, its **price**, the **place** where it is sold, and the **promotion** that tells people about it.\n\nThey are not four separate jobs. A great product at the wrong price in the wrong shop still fails.`,
      example: {
        label: 'Example',
        text: `A steel bottle that keeps coffee hot for 11 hours. Priced at $4 it looks cheap and nobody trusts it. Priced at $39 but sold only in a hardware shop, office workers never see it. Each choice has to fit the same customer.`,
      },
      note: { label: 'Key idea', text: 'Decide who the customer is first. The four Ps are choices you make for them.' },
      state: {
        hl: 'cust',
        flows: [fl(['a'], 0.7, 'msg'), fl(['b'], 0.7, 'cash'), fl(['c'], 0.7, 'visit'), fl(['d'], 0.7, 'lead')],
      },
    },
    {
      tag: 'EXAMPLE',
      title: 'Product and price: do the sum',
      body: `Price has three anchors: what it costs you, what it is worth to the customer, and what alternatives cost. The price must sit above your cost and inside what the customer will accept.`,
      example: {
        label: 'Worked example',
        text: `Bottle cost to make and ship: $16.\nSupermarket flask: $15. Premium brand: $59.\nYou choose $39: clearly better than the flask, clearly cheaper than the premium brand.\n\nMargin = ($39 − $16) ÷ $39 = $23 ÷ $39 = 59%.`,
      },
      state: {
        show: ['product', 'price', 'cust'],
        hl: 'price',
        flows: [fl(['a'], 0.8, 'msg'), fl(['b'], 0.8, 'cash')],
        calc: ['Price $39 − cost $16 = $23', '$23 ÷ $39 = 59% margin'],
      },
      metrics: { price: '$39', cost: '$16', margin: '59%' },
    },
    {
      tag: 'TECHNIQUE',
      title: 'Place: be where they already look',
      body: `Place means every way the customer can get the product: shops, a website, a delivery app, a stand. Choose the few places where your target customer already looks, not every place you can reach.`,
      example: {
        label: 'Example',
        text: `The bottle sells on its own website and in 3 cafés near big offices, where people carry coffee all day. It stays out of supermarkets: the price looks high there, and the margin shrinks.`,
      },
      note: { label: 'Pitfall', text: 'Every new place has a cost: stock, staff, fees, support. Add one at a time.' },
      state: { show: ['product', 'price', 'place', 'cust'], hl: 'place', flows: [fl(['c'], 1.2, 'visit', [1], true)] },
    },
    {
      tag: 'TECHNIQUE',
      title: 'Promotion: tell them in their words',
      body: `Promotion is everything that makes people aware and interested: ads, content, packaging, word of mouth, discounts. Use the words customers use, and put it where the place is.`,
      example: {
        label: 'Before / after',
        text: `Before: "Introducing our innovative thermal hydration solution."\n\nAfter: "Still hot at 5 pm. Coffee that lasts the whole workday."\n\nA counter card in each café says the same thing, with the price.`,
      },
      state: { hl: 'promo', flows: [fl(['d'], 1.4, 'lead')] },
    },
    {
      tag: 'CASE',
      title: 'Services need three more Ps',
      body: `For services, three more Ps matter: **people** (who serves the customer), **process** (how the service happens) and **physical evidence** (what proves it is good: reviews, photos, the look of the place).\n\nCustomers cannot try a service before buying, so these three carry the trust.`,
      example: {
        label: 'Example: a cake delivery service',
        text: `People: friendly drivers who call before arriving.\nProcess: order in 2 minutes, delivered by 5 pm.\nPhysical evidence: a clean box, real photos, 4.8-star reviews on the page.`,
      },
      state: { hl: 'cust', callout: { node: 'cust', text: '+ People, Process, Evidence' }, flows: [fl(['a'], 0.7, 'msg'), fl(['b'], 0.7, 'cash'), fl(['c'], 0.7, 'visit'), fl(['d'], 0.7, 'lead')] },
    },
  ],
}

const segmentation: Lesson = {
  slug: 'segmentation-and-targeting',
  track: 'fundamentals',
  title: 'Segmentation & Targeting',
  minutes: 9,
  level: 'Beginner',
  hook: 'You cannot serve everyone. Split the market, score each part, and pick one to serve first.',
  learn: [
    { text: 'Why a target beats "everyone"', step: 1 },
    { text: 'Four ways to split a market', step: 2 },
    { text: 'How to score segments with size, rate and value', step: 3 },
    { text: 'How to choose a target', step: 4 },
    { text: 'How many segments to start with', step: 5 },
  ],
  metrics: [
    { id: 'cust', label: 'Customers', icon: 'Users' },
    { id: 'rev', label: 'Monthly revenue', icon: 'DollarSign' },
  ],
  scene: segScene,
  cheat: [
    'Split by demographics, geography, psychographics (values) or behaviour.',
    'Score a segment: people × share who buy × value per customer.',
    'Pick the best segment you can reach. Start with one to three.',
    'STP: Segment, Target, Position.',
  ],
  steps: [
    {
      tag: 'PROBLEM',
      title: '"Everyone" is not a target',
      body: `If your message is for everyone, it is for no one. A person only stops when a message sounds like it is about them.\n\nSegmentation splits a market into groups of people who want different things. Targeting chooses the group you serve first.`,
      state: { show: ['all'], hl: 'all', flows: [] },
    },
    {
      tag: 'TECHNIQUE',
      title: 'Four ways to split a market',
      body: `- **Demographic**: age, income, job, family\n- **Geographic**: city, region, climate\n- **Psychographic**: values, lifestyle, attitudes\n- **Behavioural**: how often and why they buy, what they use now`,
      example: {
        label: 'Example: a gym app in one city of 10,000 people',
        text: `Busy parents (4,000) train at home in short bursts.\nStudents (3,000) are price-sensitive.\nAthletes (3,000) want performance tracking.\n\nSame city, three different reasons to buy.`,
      },
      state: {
        show: ['all', 'p', 's', 'a'],
        hl: 'all',
        flows: [fl(['l1'], 1.5, 'visit'), fl(['l2'], 1.2, 'lead'), fl(['l3'], 1.2, 'view')],
      },
    },
    {
      tag: 'EXAMPLE',
      title: 'Score each segment: size, rate, value',
      body: `For each segment multiply three things: how many people, what share will buy, and what each customer is worth. The result is its potential monthly revenue.`,
      example: {
        label: 'Worked example',
        text: `Parents: 4,000 × 6% × $40 = $9,600\nStudents: 3,000 × 2% × $15 = $900\nAthletes: 3,000 × 3% × $50 = $4,500\n\nTotal if you served all: $15,000 a month.`,
      },
      state: {
        calc: ['Parents 4,000 × 6% × $40 = $9,600', 'Students 3,000 × 2% × $15 = $900', 'Athletes 3,000 × 3% × $50 = $4,500'],
        flows: [fl(['l1', 'l4'], 2.4, 'sale', [1, 0.3]), fl(['l2', 'l5'], 1.8, 'lead', [1, 0.12]), fl(['l3', 'l6'], 1.8, 'view', [1, 0.2])],
      },
      metrics: { cust: '390', rev: '$15,000' },
    },
    {
      tag: 'TECHNIQUE',
      title: 'Choose one target first',
      body: `Pick the segment with the best score that you can also reach and serve well. Targeting is a choice to say no for now.`,
      example: {
        label: 'Worked example',
        text: `Parents bring $9,600 of the $15,000: 64% of the revenue from 40% of the people (4,000 of 10,000).\n\nSo the first ad, message and offer are written for busy parents only.`,
      },
      state: { show: ['all', 'p', 'offer'], hl: 'p', flows: [fl(['l1', 'l4'], 2.4, 'sale', [1, 0.5])] },
      metrics: { cust: '240', rev: '$9,600' },
    },
    {
      tag: 'PITFALL',
      title: 'Not too many, not too small',
      body: `Every segment needs its own message and its own channel. Start with one to three. A segment that is too small cannot pay for the effort; too many segments spread you thin.`,
      note: { label: 'Try it', text: 'Write the one sentence a customer in your target segment would say about their problem. Use it as your headline.' },
      state: { hl: 'offer', callout: { node: 'offer', text: 'One target, one message' } },
    },
  ],
}

const positioning: Lesson = {
  slug: 'positioning',
  track: 'fundamentals',
  title: 'Positioning & Value Proposition',
  minutes: 9,
  level: 'Beginner',
  hook: 'Positioning is the place you hold in the customer\'s mind, next to the alternatives they already know.',
  learn: [
    { text: 'What positioning means', step: 1 },
    { text: 'How to find a difference that matters', step: 2 },
    { text: 'How to write a positioning statement', step: 3 },
    { text: 'How to say it in one line', step: 4 },
    { text: 'How to test it on strangers', step: 5 },
  ],
  metrics: [
    { id: 'words', label: 'Words in your line', icon: 'Type' },
    { id: 'test', label: 'Strangers who can repeat it', icon: 'Users' },
  ],
  scene: posScene,
  cheat: [
    'Alternatives include doing nothing.',
    'A good difference is true, valued by the target, hard to copy and easy to say.',
    'For [target] who [need], [brand] is a [category] that [benefit]. Unlike [alternative], [difference].',
    'Test: can a stranger repeat it after five seconds?',
  ],
  steps: [
    {
      tag: 'PROBLEM',
      title: 'Compared with what?',
      body: `Customers never judge your offer alone. They compare it with what they use now, including doing nothing. Positioning is where you stand in that comparison.`,
      example: {
        label: 'Example',
        text: `A custom birthday cake bakery is compared with: supermarket cakes (cheap, fast), other bakeries (nicer, slower), and baking at home (free, stressful). "Nice cakes" does not separate it from any of them.`,
      },
      state: { show: ['need', 'alt'], hl: 'alt', flows: [fl(['a'], 1, 'msg')] },
    },
    {
      tag: 'TECHNIQUE',
      title: 'Find a difference that matters',
      body: `A useful difference passes four tests: it is **true**, the target **cares**, it is **hard to copy**, and it is **easy to say**. "Tasty" fails: every bakery says it.`,
      example: {
        label: 'Before / after',
        text: `Weak: "Delicious cakes made with love."\n\nStrong: "Ordered in 2 minutes, delivered by 5 pm the next day."\n\nThe strong one is true, matters to busy parents, and needs a real system to copy.`,
      },
      state: { show: ['need', 'alt', 'diff'], hl: 'diff', flows: [fl(['a', 'b'], 1, 'msg')] },
    },
    {
      tag: 'TECHNIQUE',
      title: 'The positioning statement',
      body: `Fill in one sentence (a form popularised by Geoffrey Moore): **For** [target] **who** [need], [brand] **is a** [category] **that** [benefit]. **Unlike** [alternative], [difference].\n\nIt is an inside tool for your team. Customers will see only the one-line version you build from it.`,
      example: {
        label: 'Example',
        text: `For busy parents who remember a birthday late, Sweetly is a cake service that delivers a custom cake by 5 pm the next day. Unlike supermarket cakes, ours are made to order, and unlike other bakeries, ours take two minutes to order.`,
      },
      state: { show: ['need', 'alt', 'diff', 'why'], hl: 'why', flows: [fl(['a', 'b', 'c'], 1, 'msg')] },
    },
    {
      tag: 'BEFORE/AFTER',
      title: 'Turn it into one line',
      body: `Your value proposition is the customer-facing line. Name who it is for, the result, and how easy it is, in words they would use.`,
      example: {
        label: 'Before / after',
        text: `Before (5 words): "Quality cakes for every occasion."\n\nAfter (13 words): "Birthday cakes for busy parents, ordered in 2 minutes, delivered by 5 pm."\n\nThe second says who, what, and why you.`,
      },
      state: { hl: 'why', flows: [fl(['a', 'b', 'c', 'd'], 1, 'msg')] },
      metrics: { words: '13' },
    },
    {
      tag: 'EXAMPLE',
      title: 'Test it on five strangers',
      body: `Show the line to five people in your target group for five seconds, then hide it and ask them to say it back in their own words. If they cannot, the line is too vague or too long.`,
      example: {
        label: 'Worked example',
        text: `4 of 5 can repeat the idea: 4 ÷ 5 = 80%.\nFewer than 4 of 5: rewrite and test five new people.`,
      },
      state: { hl: 'pick', calc: ['4 of 5 repeat it = 80%', 'Aim for at least 4 of 5'], flows: [fl(['a', 'b', 'c', 'd'], 1.2, 'sale', [0.9, 0.9, 0.9, 0.9])], counts: true, unit: 1 },
      metrics: { test: '4 of 5' },
    },
  ],
}

const discovery: Lesson = {
  slug: 'discovery-questions',
  track: 'selling',
  title: 'Discovery Questions (SPIN)',
  minutes: 9,
  level: 'Intermediate',
  hook: 'Ask four kinds of question in order, and let the buyer say why your product is worth it.',
  learn: [
    { text: 'Why asking beats pitching', step: 1 },
    { text: 'Situation questions, kept few', step: 2 },
    { text: 'Problem questions', step: 3 },
    { text: 'Implication questions that give a number', step: 4 },
    { text: 'Need-payoff questions', step: 5 },
  ],
  metrics: [
    { id: 'hours', label: 'Hours lost / month', icon: 'Clock' },
    { id: 'cost', label: 'Cost / month', icon: 'DollarSign' },
  ],
  scene: spinScene,
  cheat: [
    'SPIN: Situation, Problem, Implication, Need-payoff (Neil Rackham).',
    'Research first so you ask few situation questions.',
    'Implication questions put a number on the problem.',
    'Let the buyer state the benefit. Then, and only then, present.',
  ],
  steps: [
    {
      tag: 'PROBLEM',
      title: 'Pitching before asking',
      body: `A seller who starts with features is guessing what matters. Discovery turns the meeting around: the buyer explains their world, and your product is only the answer to what they just said.`,
      state: { show: ['buyer', 'sit'], hl: 'buyer', flows: [fl(['a'], 1, 'msg', [1], true)] },
    },
    {
      tag: 'TECHNIQUE',
      title: 'S: Situation questions (keep them few)',
      body: `Situation questions gather facts. They are necessary but they bore buyers, so research first and ask only what you cannot find out yourself.`,
      example: {
        label: 'Example script',
        text: `> "How do you send invoices today?"\n> "Roughly how many do you send a month?"`,
      },
      state: { show: ['buyer', 'sit'], hl: 'sit', flows: [fl(['a'], 1.1, 'msg', [1], true)] },
    },
    {
      tag: 'TECHNIQUE',
      title: 'P: Problem questions',
      body: `Problem questions invite the buyer to say what is hard, slow or annoying. People often accept a problem more easily when they say it themselves.`,
      example: {
        label: 'Example script',
        text: `> "What is the hardest part of that?"\n> "How often do invoices go out late?"`,
      },
      state: { show: ['buyer', 'sit', 'prob'], hl: 'prob', flows: [fl(['a', 'b'], 1.1, 'msg', [1, 1], true)] },
    },
    {
      tag: 'EXAMPLE',
      title: 'I: Implication questions give it a number',
      body: `Implication questions explore what the problem costs: in time, money, risk or stress. Help the buyer do the sum.`,
      example: {
        label: 'Worked example',
        text: `> "How long does each invoice take?"\n\n40 invoices × 30 minutes = 1,200 minutes = 20 hours a month.\n20 hours × $30 an hour = $600 a month.\n\n> "So the problem costs you about $600 a month, is that right?"`,
      },
      state: { show: ['buyer', 'sit', 'prob', 'imp'], hl: 'imp', calc: ['40 × 30 min = 1,200 min = 20 h', '20 h × $30 = $600 a month'], flows: [fl(['a', 'b', 'c'], 1.1, 'msg', [1, 1, 1], true)] },
      metrics: { hours: '20', cost: '$600' },
    },
    {
      tag: 'TECHNIQUE',
      title: 'N: Need-payoff questions',
      body: `Need-payoff questions ask the buyer to describe the value of fixing it. When they say the benefit, it is their argument, not yours.\n\nPresent your solution only after this step, and link every feature to something they said.`,
      example: {
        label: 'Example script',
        text: `> "If invoices went out the same day, what would that mean for your cash flow?"\n\nSummarise what you heard, then show the one feature that solves it.`,
      },
      note: { label: 'Pitfall', text: 'A long list of questions can feel like an interrogation. Listen, summarise, and keep it a conversation.' },
      state: { hl: 'pay', flows: [fl(['a', 'b', 'c', 'd'], 1.1, 'sale', [1, 1, 1, 1], true)] },
      metrics: { hours: '20', cost: '$600' },
    },
  ],
}

const paidAds: Lesson = {
  slug: 'paid-ads-and-roas',
  track: 'online',
  title: 'Paid Ads: Auction, CPC and ROAS',
  minutes: 11,
  level: 'Intermediate',
  hook: 'ROAS can look healthy and still lose money. Learn the numbers that tell you the truth.',
  learn: [
    { text: 'How an ad auction picks a winner', step: 1 },
    { text: 'CTR, CPC and CPM', step: 2 },
    { text: 'How clicks become sales', step: 3 },
    { text: 'Why break-even ROAS matters', step: 4 },
    { text: 'Why fixing the page beats raising the bid', step: 5 },
  ],
  metrics: [
    { id: 'spend', label: 'Spend', icon: 'DollarSign' },
    { id: 'clicks', label: 'Clicks', icon: 'MousePointerClick' },
    { id: 'sales', label: 'Sales', icon: 'ShoppingCart' },
    { id: 'roas', label: 'ROAS', icon: 'Divide' },
  ],
  scene: adsScene,
  cheat: [
    'CTR = clicks ÷ impressions. CPC = spend ÷ clicks. CPM = spend ÷ impressions × 1,000.',
    'ROAS = revenue ÷ ad spend.',
    'Break-even ROAS = 1 ÷ profit margin.',
    'Improve the landing page before paying more per click.',
  ],
  steps: [
    {
      tag: 'TECHNIQUE',
      title: 'An auction decides who is shown',
      body: `Each time an ad slot appears, the platform runs an auction. In simplified form, **ad rank = bid × quality**, where quality is relevance and expected clicks. Real platforms use more signals, but the idea holds.`,
      example: {
        label: 'Worked example (simplified)',
        text: `Advertiser A bids $2 with quality 5: rank 10.\nAdvertiser B bids $3 with quality 2: rank 6.\n\nA wins, even with the lower bid. Good ads are cheaper ads.`,
      },
      state: { show: ['bud', 'auc'], hl: 'auc', flows: [fl(['l1'], 2, 'cash')] },
    },
    {
      tag: 'EXAMPLE',
      title: 'Impressions, clicks and CPC',
      body: `Three numbers describe delivery: how many people **saw** the ad (impressions), what share **clicked** (CTR), and what each click **cost** (CPC).`,
      example: {
        label: 'Worked example',
        text: `10,000 impressions × 5% CTR = 500 clicks.\n$500 ÷ 500 clicks = $1.00 CPC.\nCPM = $500 ÷ 10,000 × 1,000 = $50 per thousand views.`,
      },
      state: {
        show: ['bud', 'auc', 'imp', 'clk'],
        calc: ['10,000 × 5% = 500 clicks', '$500 ÷ 500 = $1.00 per click'],
        counts: true,
        unit: 100,
        flows: [fl(['l1', 'l2', 'l3'], 6, 'visit', [1, 0.9, 0.12])],
      },
      metrics: { spend: '$500', clicks: '500' },
    },
    {
      tag: 'EXAMPLE',
      title: 'From clicks to sales',
      body: `A click is not a sale. The conversion rate is the share of visitors who buy. Multiply by the order value to get revenue.`,
      example: {
        label: 'Worked example',
        text: `500 clicks × 4% = 20 sales.\n20 sales × $60 = $1,200 revenue.`,
      },
      state: {
        calc: ['500 × 4% = 20 sales', '20 × $60 = $1,200 revenue'],
        counts: true,
        unit: 100,
        flows: [fl(['l1', 'l2', 'l3', 'l4'], 6, 'sale', [1, 0.9, 0.12, 0.05])],
      },
      metrics: { sales: '20' },
    },
    {
      tag: 'PITFALL',
      title: 'ROAS can look fine and still lose money',
      body: `**ROAS** (return on ad spend) is revenue divided by ad spend. It ignores your costs. What matters is whether the margin on that revenue covers the ads.`,
      example: {
        label: 'Worked example',
        text: `ROAS = $1,200 ÷ $500 = 2.4. That sounds good.\n\nProfit margin is 40%, so margin on the sales is $1,200 × 40% = $480.\n$480 − $500 ad spend = −$20: a loss.\n\nBreak-even ROAS = 1 ÷ 0.40 = 2.5. You are just under it.`,
      },
      note: { label: 'Key idea', text: 'Break-even ROAS = 1 ÷ profit margin. Know yours before you read any ROAS number.' },
      state: { hl: 'sale', callout: { node: 'sale', text: 'ROAS 2.4, still −$20' }, calc: ['$1,200 ÷ $500 = ROAS 2.4', '$480 margin − $500 ads = −$20', 'Break-even ROAS = 1 ÷ 40% = 2.5'] },
      metrics: { roas: '2.4' },
    },
    {
      tag: 'BEFORE/AFTER',
      title: 'Fix the page, not the bid',
      body: `Raising the bid buys more clicks at a higher price. Improving the page makes every click worth more. A one-point lift in conversion changes the whole sum.`,
      example: {
        label: 'Worked example',
        text: `Conversion 4% → 5%:\n500 × 5% = 25 sales × $60 = $1,500 revenue.\nROAS = $1,500 ÷ $500 = 3.0.\nMargin $1,500 × 40% = $600; $600 − $500 = +$100 profit.`,
      },
      state: { hl: 'sale', counts: true, unit: 100, calc: ['500 × 5% = 25 sales', '$1,500 ÷ $500 = ROAS 3.0', '$600 − $500 = +$100'], flows: [fl(['l1', 'l2', 'l3', 'l4'], 6, 'sale', [1, 0.9, 0.12, 0.062])] },
      metrics: { sales: '25', roas: '3.0' },
    },
  ],
}

const landing: Lesson = {
  slug: 'landing-pages',
  track: 'online',
  title: 'Landing Pages & Conversion',
  minutes: 9,
  level: 'Beginner',
  hook: 'A landing page has one job. Find the section that loses the most people and fix it first.',
  learn: [
    { text: 'Why one page needs one goal', step: 1 },
    { text: 'What message match is', step: 2 },
    { text: 'Where to put proof', step: 3 },
    { text: 'How a shorter form helps', step: 4 },
    { text: 'How to test one change at a time', step: 5 },
  ],
  metrics: [
    { id: 'v', label: 'Visitors', icon: 'Globe' },
    { id: 's', label: 'Sign-ups', icon: 'Mail' },
    { id: 'c', label: 'Conversion', icon: 'Percent' },
  ],
  scene: lpScene,
  cheat: [
    'One page, one goal, one button.',
    'The headline repeats the promise of the ad (message match).',
    'Put proof next to the ask.',
    'Fewer form fields, more sign-ups. Test one change at a time.',
  ],
  steps: [
    {
      tag: 'PROBLEM',
      title: 'One page, one job',
      body: `A landing page is a page built for one action. Menus, extra links and second offers give visitors ways to leave. Watch where people drop out as they move down the page.`,
      example: {
        label: 'Example (illustrative)',
        text: `1,000 visitors × 60% read past the headline × 70% see the proof × 25% submit the form = 105 sign-ups. That is 10.5%.`,
      },
      state: { counts: true, unit: 10, flows: [fl(['a', 'b', 'c', 'd'], 6, 'visit', [0.6, 0.7, 1, 0.25])] },
      metrics: { v: '1,000', s: '105', c: '10.5%' },
    },
    {
      tag: 'BEFORE/AFTER',
      title: 'Message match: the headline repeats the ad',
      body: `People arrive from an ad with a promise in mind. If the page opens with something else, they wonder whether they clicked the wrong thing and leave.`,
      example: {
        label: 'Before / after',
        text: `Ad: "Birthday cakes ready by 5 pm."\n\nBefore, page headline: "Welcome to Sweetly."\nAfter, page headline: "Birthday cakes ready by 5 pm. Order in 2 minutes."`,
      },
      state: { hl: 'head', counts: true, unit: 10, flows: [fl(['a', 'b', 'c', 'd'], 6, 'visit', [0.75, 0.7, 1, 0.25])] },
      metrics: { s: '131', c: '13.1%' },
    },
    {
      tag: 'TECHNIQUE',
      title: 'Put proof next to the ask',
      body: `Reviews, numbers, photos and recognisable names answer the question "can I trust this?" at the moment of doubt, which is just before the form.`,
      example: {
        label: 'Example',
        text: `Directly above the form: "4.8 stars from 1,240 orders" and three customer quotes with first names and photos.`,
      },
      state: { hl: 'proof', counts: true, unit: 10, flows: [fl(['a', 'b', 'c', 'd'], 6, 'visit', [0.75, 0.85, 1, 0.25])] },
      metrics: { s: '159', c: '15.9%' },
    },
    {
      tag: 'EXAMPLE',
      title: 'Shorten the form',
      body: `Every field is a small cost for the visitor. Ask only for what you need to take the next step; you can ask more later.`,
      example: {
        label: 'Worked example',
        text: `1,000 × 75% × 85% = 638 reach the form.\n6 fields: 638 × 25% ≈ 160 sign-ups.\n3 fields: 638 × 35% ≈ 223 sign-ups.\n\n35 ÷ 25 = 1.4, so 40% more sign-ups from the same traffic.`,
      },
      state: { hl: 'form', counts: true, unit: 10, calc: ['638 reach the form', '25% → 160 sign-ups', '35% → 223 sign-ups (+40%)'], flows: [fl(['a', 'b', 'c', 'd'], 6, 'visit', [0.75, 0.85, 1, 0.35])] },
      metrics: { s: '223', c: '22.3%' },
    },
    {
      tag: 'PITFALL',
      title: 'Test one change at a time',
      body: `An A/B test shows half the visitors version A and half version B. If you change the headline, picture and button together, you will not know which one worked.\n\nSmall numbers are noisy: 100 visitors per version cannot reliably tell 10% from 12%. Wait for enough visitors, and keep the winner.`,
      note: { label: 'Try it', text: 'Pick the biggest drop in your page, write one change for it, and run it for a full week.' },
      state: { hl: 'done', callout: { node: 'done', text: 'One change per test' } },
    },
  ],
}

const copywriting: Lesson = {
  slug: 'copywriting-aida-pas',
  track: 'persuasion',
  title: 'Copywriting: AIDA & PAS',
  minutes: 9,
  level: 'Beginner',
  hook: 'Two simple frames put your words in the order a reader needs them.',
  learn: [
    { text: 'The four steps of AIDA', step: 1 },
    { text: 'How to write an attention-earning headline', step: 2 },
    { text: 'How to turn features into benefits', step: 3 },
    { text: 'How PAS works', step: 4 },
    { text: 'How to write a plain call to action', step: 5 },
  ],
  metrics: [{ id: 'ctr', label: 'Click-through (illustrative)', icon: 'MousePointerClick' }],
  scene: aidaScene,
  cheat: [
    'AIDA: Attention, Interest, Desire, Action.',
    'PAS: Problem, Agitate, Solution.',
    'Feature: what it is. Benefit: what it does for me.',
    'One action per message, named plainly ("Get my bottle").',
  ],
  steps: [
    {
      tag: 'TECHNIQUE',
      title: 'AIDA: the order readers need',
      body: `AIDA is an old advertising formula: get **Attention**, build **Interest**, create **Desire**, ask for **Action**. Readers drop off at each step, so each part has one job.`,
      example: {
        label: 'Example: an ad for the steel bottle',
        text: `Attention: "Coffee still hot at 5 pm?"\nInterest: "Double-wall steel keeps heat in for 11 hours."\nDesire: "Imagine the 3 pm cup as good as the first."\nAction: "Get yours this week."`,
      },
      state: { counts: true, unit: 10, flows: [fl(['a', 'b', 'c'], 6, 'view', [0.6, 0.6, 0.5])] },
      metrics: { ctr: '≈ 18%' },
    },
    {
      tag: 'BEFORE/AFTER',
      title: 'Attention: a headline that earns the next line',
      body: `The headline is not there to describe you. It is there to make the right person read the next line. Use a question, a result, or something specific.`,
      example: {
        label: 'Before / after',
        text: `Before: "Introducing our new thermal bottle."\n\nAfter: "Coffee still hot at 5 pm?"`,
      },
      state: { hl: 'att', counts: true, unit: 10, flows: [fl(['a', 'b', 'c'], 6, 'view', [0.75, 0.6, 0.5])] },
    },
    {
      tag: 'TECHNIQUE',
      title: 'Interest and desire: benefits, not features',
      body: `A **feature** is what the product is. A **benefit** is what it does for the customer. Say the benefit first; the feature proves it.`,
      example: {
        label: 'Before / after',
        text: `Feature: "Double-wall vacuum insulation."\nBenefit: "Hot for 11 hours, and cool enough to hold."\n\nThen the proof: "Tested at 91 °C, still 74 °C after 11 hours."`,
      },
      state: { hl: 'des', counts: true, unit: 10, flows: [fl(['a', 'b', 'c'], 6, 'view', [0.75, 0.75, 0.6])] },
    },
    {
      tag: 'TECHNIQUE',
      title: 'PAS: when the reader already feels the pain',
      body: `**Problem, Agitate, Solution** suits short emails and ads for a known pain. Name the problem, make the cost of ignoring it felt (without exaggerating), then offer the fix.`,
      example: {
        label: 'Example email opening',
        text: `Problem: "You make coffee at 7 and drink it cold at 10."\nAgitate: "So you microwave it again and lose ten minutes you did not have."\nSolution: "The Keep bottle holds heat for 11 hours."`,
      },
      state: { callout: { node: 'int', text: 'P, A, then S' }, hl: 'int', counts: true, unit: 10, flows: [fl(['a', 'b', 'c'], 6, 'view', [0.8, 0.75, 0.6])] },
    },
    {
      tag: 'PITFALL',
      title: 'Say it plain, ask once',
      body: `Cut hype words such as "revolutionary" or "world-class". Replace them with a number or a fact. End with one action named in the customer's terms.`,
      example: {
        label: 'Before / after',
        text: `Before: "Submit"\nAfter: "Get my bottle"\n\nBefore: "A revolutionary, world-class bottle."\nAfter: "Keeps coffee above 70 °C for 11 hours."`,
      },
      state: { hl: 'act', counts: true, unit: 10, flows: [fl(['a', 'b', 'c'], 6, 'sale', [0.8, 0.75, 0.7])] },
      metrics: { ctr: '≈ 31%' },
    },
  ],
}

const launch: Lesson = {
  slug: 'planning-a-launch',
  track: 'promotion',
  title: 'Planning a Launch',
  minutes: 10,
  level: 'Intermediate',
  hook: 'A launch concentrates attention into one week. Plan the weeks before and the days after.',
  learn: [
    { text: 'The five phases of a launch', step: 1 },
    { text: 'How to build a waitlist', step: 2 },
    { text: 'How to do launch-day maths', step: 3 },
    { text: 'Why follow-up emails matter', step: 4 },
    { text: 'What to review afterwards', step: 5 },
  ],
  metrics: [
    { id: 'list', label: 'Email list', icon: 'Mail' },
    { id: 'buyers', label: 'Buyers', icon: 'ShoppingCart' },
    { id: 'rate', label: 'Of the list', icon: 'Percent' },
  ],
  scene: launchScene,
  cheat: [
    'Phases: teaser, waitlist, launch, follow-up, review.',
    'Buyers = list × open-and-click rate × buy rate.',
    'Use a real deadline and send reminders.',
    'Review: open rate, click rate, buy rate, refunds.',
  ],
  steps: [
    {
      tag: 'PROBLEM',
      title: 'A launch is a week, not a post',
      body: `One post reaches few people once. A launch builds attention for two weeks, opens a short selling window, and follows up. The five phases are: teaser, waitlist, launch day, follow-up, review.`,
      state: { show: ['tease'], hl: 'tease', flows: [] },
    },
    {
      tag: 'TECHNIQUE',
      title: 'Build the waitlist first',
      body: `Collect emails before you sell. Offer something useful in exchange: a checklist, a template, early access. People who asked to hear from you buy more than strangers.`,
      example: {
        label: 'Example',
        text: `A free "10-minute birthday cake planner" PDF on a simple page. After two weeks of short videos pointing to it: 1,000 emails.`,
      },
      state: { show: ['tease', 'wait'], hl: 'wait', counts: true, unit: 10, flows: [fl(['a'], 5, 'lead', [0.5])] },
      metrics: { list: '1,000' },
    },
    {
      tag: 'EXAMPLE',
      title: 'Launch-day maths',
      body: `Work backwards from the list. Each step loses some people: they open, they click, they buy.`,
      example: {
        label: 'Worked example (illustrative)',
        text: `1,000 emails × 40% open = 400\n400 × 30% click = 120\n120 × 20% buy = 24 buyers\n\n24 ÷ 1,000 = 2.4% of the list.`,
      },
      state: { show: ['tease', 'wait', 'open', 'follow'], hl: 'open', counts: true, unit: 10, calc: ['1,000 × 40% = 400 open', '400 × 30% = 120 click', '120 × 20% = 24 buy'], flows: [fl(['b', 'c'], 6, 'lead', [0.12, 0.2])] },
      metrics: { buyers: '24', rate: '2.4%' },
    },
    {
      tag: 'TECHNIQUE',
      title: 'Follow-up is half the sales',
      body: `Many people decide only when the deadline is near. Plan three emails: the launch itself, a mid-week story or answer to a common question, and a final reminder for the last 24 hours. The deadline must be real.`,
      example: {
        label: 'Worked example',
        text: `Day 1: launch. Day 3: story and FAQ. Day 5: "Closes tonight at 18:00."\n\nIf the reminders add 12 buyers: 24 + 12 = 36 buyers, or 3.6% of the list.`,
      },
      state: { hl: 'follow', counts: true, unit: 10, flows: [fl(['b', 'c'], 6, 'lead', [0.12, 0.3])] },
      metrics: { buyers: '36', rate: '3.6%' },
    },
    {
      tag: 'TECHNIQUE',
      title: 'Review within a week',
      body: `Write down the numbers while they are fresh: open rate, click rate, buy rate, refunds, and the questions people asked. Decide what you will change next time and keep the notes.`,
      note: { label: 'Try it', text: 'List the three numbers you will check after your next launch, and the result that would count as a success.' },
      state: { hl: 'review', show: ['tease', 'wait', 'open', 'follow', 'review'], flows: [fl(['a', 'b', 'c', 'd'], 1.5, 'msg', [1, 1, 1, 1], true)] },
    },
  ],
}

const shots: Lesson = {
  slug: 'framing-and-shot-types',
  track: 'production',
  title: 'Framing & Shot Types',
  minutes: 9,
  level: 'Beginner',
  hook: 'Wide, medium, close-up and insert. Four shot sizes tell almost any story.',
  learn: [
    { text: 'The wide, medium and close-up trio', step: 1 },
    { text: 'What inserts are for', step: 2 },
    { text: 'How angle and height change meaning', step: 3 },
    { text: 'The 180-degree rule', step: 4 },
    { text: 'How to count your shots', step: 5 },
  ],
  metrics: [
    { id: 'shots', label: 'Shots planned', icon: 'Clapperboard' },
    { id: 'time', label: 'Time per setup', icon: 'Clock' },
  ],
  scene: shotScene,
  cheat: [
    'Wide = where. Medium = what happens. Close-up = how it feels.',
    'Insert = a detail that proves or explains.',
    'Keep the camera on one side of the line between two people (180° rule).',
    'Plan about 25 minutes per setup.',
  ],
  steps: [
    {
      tag: 'TECHNIQUE',
      title: 'Wide, medium, close-up',
      body: `Cover each scene with three sizes. The **wide** shot shows where we are. The **medium** shot shows what happens. The **close-up** shows how it feels. Editors cut between them to keep the viewer oriented.`,
      example: {
        label: 'Example: a kitchen scene',
        text: `Wide: the whole kitchen, a person at the counter.\nMedium: waist-up, pouring coffee into the bottle.\nClose-up: the lid clicking shut.`,
      },
      state: { show: ['cam', 'wide', 'med', 'close'], hl: 'wide', flows: [fl(['a', 'b', 'c'], 1.4, 'view')] },
    },
    {
      tag: 'EXAMPLE',
      title: 'Inserts prove the claim',
      body: `An insert is a close shot of a detail, such as steam, a thermometer, a hand pressing a button. Inserts are cheap to shoot and they turn a claim into proof.`,
      example: {
        label: 'Example',
        text: `Claim: "Still hot after 11 hours."\nInsert: a thermometer in frame reading 74 °C.`,
      },
      state: { hl: 'ins', flows: [fl(['a', 'b', 'c', 'd'], 1.4, 'view')] },
    },
    {
      tag: 'TECHNIQUE',
      title: 'Angle and height change meaning',
      body: `Eye level feels neutral. A camera below the subject makes it feel strong; above makes it feel small. Use height with a reason, and be consistent within a scene.`,
      example: {
        label: 'Example',
        text: `Product ad: put the camera at the bottle's eye level, slightly low, so it looks solid and confident. Tilting the camera for no reason just looks like a mistake.`,
      },
      state: { show: ['cam', 'wide'], hl: 'cam', flows: [fl(['a'], 1.2, 'view')] },
    },
    {
      tag: 'TECHNIQUE',
      title: 'The 180-degree rule',
      body: `Imagine a line between two people talking. Keep the camera on one side of it. Then the first person always looks left and the second always looks right, and viewers are never confused about who is where.`,
      note: { label: 'Pitfall', text: 'Crossing the line by accident makes people look as if they are facing the wrong way. Mark the line on set with tape.' },
      state: { show: ['cam', 'wide', 'med'], hl: 'med', flows: [fl(['a', 'b'], 1.2, 'view')] },
    },
    {
      tag: 'EXAMPLE',
      title: 'Count your shots',
      body: `A shot list turns into a schedule: more setups means more time. Count before you commit.`,
      example: {
        label: 'Worked example',
        text: `3 scenes × 4 shots (wide, medium, close-up, insert) = 12 shots.\n12 setups × 25 minutes = 300 minutes = 5 hours of shooting.`,
      },
      state: { calc: ['3 × 4 = 12 shots', '12 × 25 min = 300 min = 5 h'], flows: [fl(['a', 'b', 'c', 'd'], 1.6, 'view')] },
      metrics: { shots: '12', time: '25 min' },
    },
  ],
}

const crew: Lesson = {
  slug: 'crew-roles',
  track: 'big',
  title: 'Crew Roles and Day Rates',
  minutes: 10,
  level: 'Intermediate',
  hook: 'Every role exists so that each decision has an owner. Learn who does what and what it costs.',
  learn: [
    { text: 'Why a crew is a chain of decisions', step: 1 },
    { text: 'What a producer does', step: 2 },
    { text: 'Director, camera, light and sound', step: 3 },
    { text: 'The editor and the one-person crew', step: 4 },
    { text: 'How to cost a one-day crew', step: 5 },
  ],
  metrics: [
    { id: 'crew', label: 'People', icon: 'Users' },
    { id: 'cost', label: 'Crew cost', icon: 'DollarSign' },
  ],
  scene: crewScene,
  cheat: [
    'Producer: budget, schedule, people. Director: the creative call.',
    'DP: camera and lighting design. Gaffer: leads the lights. Sound mixer: clean audio.',
    'Editor: assembles the story afterwards.',
    'Small shoots: one person can hold several roles, but protect sound.',
  ],
  steps: [
    {
      tag: 'PROBLEM',
      title: 'A crew is a chain of decisions',
      body: `On a shoot, hundreds of small decisions happen every hour. Roles exist so each decision has one owner: money and time flow down from the producer, creative decisions come from the director, and craft decisions belong to the specialists.`,
      state: { hl: 'dir', flows: [fl(['a', 'b'], 1.1, 'msg', [1, 1], true), fl(['a', 'c'], 0.8, 'msg', [1, 1], true), fl(['a', 'd'], 0.6, 'msg', [1, 1], true)] },
    },
    {
      tag: 'TECHNIQUE',
      title: 'Producer: money, people and time',
      body: `The producer hires the crew, keeps the budget, builds the schedule and solves problems before they cost money. If the director asks "what if?", the producer asks "what does it cost?".`,
      example: {
        label: 'Example',
        text: `The director wants a second location. The producer checks: 45 minutes of travel plus a permit fee of $120. They agree to shoot it at the end of the day, using the same crew.`,
      },
      state: { show: ['prod', 'dir'], hl: 'prod', flows: [fl(['a'], 1.1, 'cash', [1], true)] },
    },
    {
      tag: 'TECHNIQUE',
      title: 'Director, camera, light and sound',
      body: `The **director** decides what the audience should feel and how each shot serves that. The **director of photography (DP)** chooses lenses and lighting, with a **gaffer** leading the lights. The **sound mixer** records clean audio, which viewers forgive much less than a slightly soft picture.`,
      state: { hl: 'dp', flows: [fl(['b'], 1.1, 'msg', [1], true), fl(['c'], 1.1, 'msg', [1], true)] },
    },
    {
      tag: 'TECHNIQUE',
      title: 'The editor, and the one-person crew',
      body: `The editor assembles the footage into the story and often changes it more than anyone expects. On a small shoot one person may hold several roles. Even then, try not to direct and record sound at the same time: it is the first thing to go wrong.`,
      state: { hl: 'ed', flows: [fl(['d'], 1.1, 'msg', [1], true)] },
    },
    {
      tag: 'EXAMPLE',
      title: 'Cost a one-day crew',
      body: `Add up day rates for the shoot day, then the editing days. Rates vary by country and experience; these are illustrative.`,
      example: {
        label: 'Worked example',
        text: `Producer $600, director $800, DP $700, gaffer $400, sound $450 = $2,950.\nEditor 3 days × $350 = $1,050.\n\nTotal crew: $2,950 + $1,050 = $4,000.`,
      },
      state: { calc: ['600 + 800 + 700 + 400 + 450 = $2,950', '3 editing days × $350 = $1,050', 'Total $4,000'], hl: 'prod', meters: { prod: 0.4 }, flows: [fl(['a', 'b'], 1.2, 'cash')] },
      metrics: { crew: '6', cost: '$4,000' },
    },
  ],
}

export const moreLessons: Lesson[] = [fourPs, segmentation, positioning, discovery, paidAds, landing, copywriting, launch, shots, crew]
