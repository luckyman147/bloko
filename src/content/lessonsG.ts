import type { Lesson, SceneDef } from '../types'
import { chain5, fl } from './scenes'

/** Three fundamentals lessons: types of marketing, B2B and B2C. All example numbers are illustrative. */

/* ---------- scenes ---------- */

const typesScene: SceneDef = {
  id: 'types-of-marketing-map',
  nodes: [
    { id: 'goal', x: 110, y: 220, label: 'Your goal', sub: 'what you need', icon: 'Target', tone: 'blue' },
    { id: 'owned', x: 400, y: 90, label: 'Owned', sub: 'site, email', icon: 'Mail', tone: 'mint' },
    { id: 'paid', x: 400, y: 220, label: 'Paid', sub: 'ads, sponsors', icon: 'DollarSign', tone: 'yellow' },
    { id: 'earned', x: 400, y: 350, label: 'Earned', sub: 'press, reviews', icon: 'Star', tone: 'violet' },
    { id: 'out', x: 690, y: 220, label: 'Customers', sub: 'who say yes', icon: 'ShoppingCart', tone: 'coral' },
  ],
  links: [
    { id: 'g1', from: 'goal', to: 'owned' },
    { id: 'g2', from: 'goal', to: 'paid' },
    { id: 'g3', from: 'goal', to: 'earned' },
    { id: 'o1', from: 'owned', to: 'out' },
    { id: 'o2', from: 'paid', to: 'out' },
    { id: 'o3', from: 'earned', to: 'out' },
  ],
}

const b2bScene = chain5('b2b-marketing-pipeline', [
  ['lead', 'Leads', 'show interest', 'Users'],
  ['mql', 'MQL', 'marketing ready', 'Mail'],
  ['sql', 'SQL', 'sales ready', 'Handshake'],
  ['prop', 'Proposal', 'sent', 'FileText'],
  ['won', 'Won', 'signed deal', 'CircleCheck'],
])

const b2cScene = chain5('b2c-marketing-loop', [
  ['see', 'Sees it', 'ad, post, shelf', 'Eye'],
  ['trust', 'Trusts it', 'reviews, brand', 'Star'],
  ['buy', 'Buys', 'first order', 'ShoppingCart'],
  ['again', 'Buys again', 'repeat order', 'Repeat'],
  ['tell', 'Tells friends', 'word of mouth', 'Heart'],
])

/* ---------- 1. types of marketing ---------- */

const types: Lesson = {
  slug: 'types-of-marketing',
  track: 'fundamentals',
  title: 'Types of Marketing',
  minutes: 9,
  level: 'Beginner',
  hook: 'There are dozens of ways to market. A simple map shows what exists, and a few questions tell you which to try first.',
  learn: [
    { text: 'Why a map of marketing types helps', step: 1 },
    { text: 'The difference between paid, owned and earned media', step: 2 },
    { text: 'The main kinds of marketing and inbound vs outbound', step: 3 },
    { text: 'How to choose by goal, budget and audience', step: 4 },
    { text: 'Why trying everything at once fails', step: 5 },
  ],
  metrics: [
    { id: 'budget', label: 'Monthly budget', icon: 'DollarSign' },
    { id: 'picked', label: 'Types chosen', icon: 'Target' },
    { id: 'share', label: 'Biggest share', icon: 'Percent' },
  ],
  scene: typesScene,
  cheat: [
    'Start from the goal, then the audience, then the budget. The type comes last.',
    'Owned media you control, paid media you rent, earned media others give you.',
    'Inbound pulls people in with help. Outbound reaches out first.',
    'Pick one or two types and run them for a full cycle before adding more.',
    'Match the type to where your buyers already look.',
  ],
  steps: [
    {
      tag: 'PROBLEM',
      title: 'So many types, no map',
      body: `Content, SEO, ads, social, email, influencers, events, PR, cold calls, flyers. A beginner hears about all of them at once and does not know where to start.

Every type is a **different way to get a message in front of the right person**. They differ in speed, cost, and how much trust they build. None is best for everyone.

A map helps you see the options before you commit.`,
      example: {
        label: 'Example (illustrative)',
        text: `A new bakery owner reads that she "must" be on TikTok, run Google ads, send a newsletter and sponsor the school fair. She has $1,200 a month and eight hours a week. She cannot do it all, and she does not yet know which one fits.`,
      },
      state: {
        hl: 'goal',
        flows: [fl(['g1'], 1.2, 'msg'), fl(['g2'], 1.2, 'msg'), fl(['g3'], 1.2, 'msg')],
      },
    },
    {
      tag: 'TECHNIQUE',
      title: 'Paid, owned and earned',
      body: `The fastest way to sort the types is by **who controls the channel**.

- **Paid:** you pay to use someone else's space. Search ads, social ads, sponsorships. Fast, but it stops when you stop paying.
- **Owned:** you control it. Your website, blog, email list, shop window. Slow to build, cheap to keep.
- **Earned:** others spread it for you. Press, reviews, word of mouth, shares. Cannot be bought directly, and builds the most trust.`,
      example: {
        label: 'Example (illustrative)',
        text: `The bakery pays for a local Instagram ad (paid), writes a weekly email with the menu (owned), and a food blogger posts about the sourdough (earned). One loaf, three routes to the customer.`,
      },
      note: { label: 'Key idea', text: 'Paid brings speed. Owned brings control. Earned brings trust. Most good plans use a mix.' },
      state: {
        hl: 'owned',
        labels: { owned: 'you control it', paid: 'you rent it', earned: 'others give it' },
        flows: [fl(['g1', 'o1'], 1.5, 'sale', [0.8, 0.5]), fl(['g2', 'o2'], 2, 'sale', [0.8, 0.4]), fl(['g3', 'o3'], 0.8, 'sale', [0.8, 0.7])],
      },
    },
    {
      tag: 'TECHNIQUE',
      title: 'The main kinds, in plain words',
      body: `- **Content and SEO:** useful articles and videos that search engines show. Slow, lasting.
- **Paid search and social ads:** instant reach, priced per click or view.
- **Social media:** posts and community. Good for discovery and brand.
- **Email:** messages to people who said yes. Cheap and direct.
- **Influencer and affiliate:** creators and partners promote you, often for a fee or commission.
- **Referral and word of mouth:** customers bring customers.
- **Events, partnerships, PR:** meet people in person, share audiences, earn press.
- **Outbound sales, offline, guerrilla:** direct outreach, flyers, signs, stunts.

**Inbound** pulls people in by helping them. **Outbound** reaches out first.`,
      example: {
        label: 'Inbound vs outbound',
        text: `Inbound: a plumber writes "how to bleed a radiator" and gets calls from people who searched it.\nOutbound: a plumber knocks on doors in a cold street. Both can work. Inbound is slower to start and cheaper per customer.`,
      },
      state: {
        hl: 'paid',
        callout: { node: 'paid', text: 'Reach out, or pull in' },
        flows: [fl(['g1'], 1.5, 'msg'), fl(['g2'], 1.5, 'msg'), fl(['g3'], 1.5, 'msg')],
      },
    },
    {
      tag: 'EXAMPLE',
      title: 'Choose by goal, audience and budget',
      body: `Ask three questions, in this order.

1. **Goal:** awareness, leads, sales, or repeat orders?
2. **Audience:** where do these people already spend time?
3. **Budget:** how much money and how many hours do you really have?

Then pick the one or two types that fit all three, and put most of the money there.`,
      example: {
        label: 'Worked example (illustrative)',
        text: `Bakery goal: 40 new weekly customers within 3 months.\nAudience: people within 3 km, aged 25 to 45, active on Instagram and Google Maps.\nBudget: $1,200 a month.\n\nPick two: local social ads (60%) and email plus loyalty card (25%), plus 15% for flyers at the school.\n$1,200 × 60% = $720 ads\n$1,200 × 25% = $300 email and cards\n$1,200 × 15% = $180 flyers`,
      },
      note: { label: 'Try it', text: 'Write your goal, audience and budget in one line each. Cross out every type that does not fit all three.' },
      state: {
        hl: 'paid',
        calc: ['$1,200 × 60% = $720 ads', '$1,200 × 25% = $300 email, cards', '$1,200 × 15% = $180 flyers'],
        labels: { owned: '25% of budget', paid: '60% of budget', earned: '15% of budget' },
        meters: { owned: 0.25, paid: 0.6, earned: 0.15 },
        flows: [fl(['g2', 'o2'], 2, 'sale', [0.9, 0.5])],
      },
      metrics: { budget: '$1,200', picked: '3', share: '60%' },
    },
    {
      tag: 'PITFALL',
      title: 'Doing all of them at once',
      body: `The common mistake is to launch five types in the same week. Time and money get split so thin that none of them works, and you cannot tell which one would have.

- Run **one or two** types for a full cycle, often 8 to 12 weeks.
- Keep notes on cost and results for each.
- Add a new type only when the first has a steady, measured result.`,
      example: {
        label: 'Before and after',
        text: `Before: $1,200 split across ads, a blog, influencers, a podcast and flyers. $240 each, and no clear result from any.\n\nAfter: $900 on local ads and $300 on email for 10 weeks. One clear winner, then a second test.`,
      },
      state: {
        hl: 'out',
        callout: { node: 'out', text: 'Focus beats spread' },
        flows: [fl(['g2', 'o2'], 2, 'sale', [0.9, 0.6])],
      },
    },
  ],
}

/* ---------- 2. B2B marketing ---------- */

const b2b: Lesson = {
  slug: 'b2b-marketing',
  track: 'fundamentals',
  title: 'B2B Marketing',
  minutes: 10,
  level: 'Intermediate',
  hook: 'When you sell to a company, a group decides, the sale takes months, and proof matters more than flair.',
  learn: [
    { text: 'How B2B buying differs from selling to one person', step: 1 },
    { text: 'The buying committee and the proof each role needs', step: 2 },
    { text: 'The main B2B channels and ABM', step: 3 },
    { text: 'How to count a pipeline from lead to deal', step: 4 },
    { text: 'How to align sales and marketing on qualification', step: 5 },
  ],
  metrics: [
    { id: 'leads', label: 'Leads', icon: 'Users' },
    { id: 'deals', label: 'Deals won', icon: 'Handshake' },
    { id: 'rev', label: 'Yearly revenue', icon: 'DollarSign' },
  ],
  scene: b2bScene,
  cheat: [
    'Several people decide: user, champion, economic buyer, blocker. Speak to each.',
    'Expect long cycles and higher prices. Trust is the product.',
    'Proof wins: case studies, numbers, references, clear ROI.',
    'MQL means marketing thinks they fit. SQL means sales agrees. Write the rules down.',
    'Pipeline maths: leads × each stage rate × average deal size.',
  ],
  steps: [
    {
      tag: 'PROBLEM',
      title: 'Selling to a business is not selling to a person',
      body: `A business buyer is spending **company money**, so mistakes can cost them their job. That changes everything.

- Several people take part in the decision.
- Prices are higher, and the sale can take weeks or months.
- Buyers compare, ask for references, and need a reason they can defend to their boss.

The message is less "you will love it" and more "here is the risk we remove and the number we improve".`,
      example: {
        label: 'Example (illustrative)',
        text: `A company sells booking software to gyms for $500 a month. The gym owner likes the demo, but the manager, the accountant and the front desk team all have a say. The first call is in March and the contract is signed in June.`,
      },
      state: { hl: 'lead', counts: true, unit: 10, flows: [fl(['a'], 3, 'lead', [0.5])] },
    },
    {
      tag: 'TECHNIQUE',
      title: 'Know the buying committee and give each proof',
      body: `Most B2B deals involve four kinds of people.

- **User:** will use it daily. Cares about ease.
- **Champion:** likes it and pushes inside. Give them tools to sell it.
- **Economic buyer:** signs the budget. Cares about return and risk.
- **Blocker:** worried about security, cost or change. Answer their worry early.

Trust comes from **proof**: case studies with real numbers, references, free trials and a clear ROI.`,
      example: {
        label: 'What proof looks like',
        text: `"A gym in Leeds cut missed bookings from 18% to 7% in 3 months. At 400 bookings a month that is 44 more kept sessions."\n\nA one-page case study like this helps the champion and the economic buyer in the same sentence.`,
      },
      note: { label: 'Key idea', text: 'Give your champion what they need to win the argument when you are not in the room.' },
      state: {
        hl: 'prop',
        labels: { prop: 'case study, ROI' },
        flows: [fl(['c'], 2, 'msg', [0.7]), fl(['d'], 1.2, 'lead', [0.4])],
      },
    },
    {
      tag: 'TECHNIQUE',
      title: 'B2B channels: LinkedIn, email, webinars, ABM',
      body: `Go where professionals already look for work answers.

- **LinkedIn:** organic posts and targeted ads by job title and company size.
- **Email:** useful guides and short sequences to people who opted in.
- **Webinars and events:** show expertise and collect interested leads.
- **Content and search:** guides that answer the questions buyers ask before they talk to anyone.
- **Account-based marketing (ABM):** pick a short list of ideal companies and aim everything at them, by name.`,
      example: {
        label: 'Example (illustrative)',
        text: `The gym software company lists 50 gym chains it wants. Sales emails the owners, LinkedIn ads show only to those companies, and a webinar "Cut no-shows" is sent to their managers. Fewer people, but every one matters.`,
      },
      state: {
        hl: 'mql',
        callout: { node: 'mql', text: 'Right people, not most people' },
        flows: [fl(['a'], 2.5, 'lead', [0.6]), fl(['b'], 1.2, 'msg', [0.5])],
      },
    },
    {
      tag: 'EXAMPLE',
      title: 'Count the pipeline',
      body: `Pipeline maths turns channel results into revenue. Multiply the leads by the rate at each stage, then by the average deal size.

- **MQL:** a lead marketing judges a good fit and interested.
- **SQL:** an MQL that sales has talked to and accepts as a real chance.`,
      example: {
        label: 'Worked example (illustrative)',
        text: `400 leads a quarter.\nLead to MQL 30%: 400 × 30% = 120\nMQL to SQL 40%: 120 × 40% = 48\nSQL to proposal 75%: 48 × 75% = 36\nProposal to won 33%: 36 × 33% = 12 deals\nAverage deal $6,000 a year: 12 × $6,000 = $72,000.\n\nIf marketing spent $18,000, cost per deal is $18,000 ÷ 12 = $1,500.`,
      },
      state: {
        hl: 'won',
        counts: true,
        unit: 10,
        calc: ['400 × 30% × 40% = 48 SQL', '48 × 75% × 33% = 12 deals', '12 × $6,000 = $72,000'],
        flows: [fl(['a', 'b', 'c', 'd'], 3, 'sale', [0.3, 0.4, 0.75, 0.33])],
      },
      metrics: { leads: '400', deals: '12', rev: '$72,000' },
    },
    {
      tag: 'PITFALL',
      title: 'Marketing and sales that do not agree',
      body: `Marketing hands over lots of "leads". Sales says they are poor and ignores them. Marketing says sales is slow. Both are partly right, because **nobody agreed what a good lead is**.

- Write the MQL and SQL rules together: company size, role, need, timing.
- Agree how fast sales follows up, for example within one working day.
- Meet monthly and review which leads became deals, then fix the rules.`,
      note: { label: 'Pitfall', text: 'Counting leads without counting deals rewards volume over quality.' },
      state: {
        hl: 'sql',
        callout: { node: 'sql', text: 'One shared definition' },
        flows: [fl(['b'], 2, 'lead', [0.4]), fl(['c'], 1.5, 'lead', [0.75])],
      },
      metrics: { leads: '400', deals: '12' },
    },
  ],
}

/* ---------- 3. B2C marketing ---------- */

const b2c: Lesson = {
  slug: 'b2c-marketing',
  track: 'fundamentals',
  title: 'B2C Marketing',
  minutes: 9,
  level: 'Beginner',
  hook: 'When you sell to consumers, decisions are quick and emotional, so brand, proof and repeat purchase do most of the work.',
  learn: [
    { text: 'How consumers decide, and how B2C compares with B2B', step: 1 },
    { text: 'How brand, story and short video earn attention', step: 2 },
    { text: 'How reviews, promotions and pricing psychology help', step: 3 },
    { text: 'How to calculate conversion and repeat purchase', step: 4 },
    { text: 'How to avoid discount habits and build loyalty', step: 5 },
  ],
  metrics: [
    { id: 'orders', label: 'First orders', icon: 'ShoppingCart' },
    { id: 'repeat', label: 'Repeat orders', icon: 'Repeat' },
    { id: 'rev', label: 'Revenue', icon: 'DollarSign' },
  ],
  scene: b2cScene,
  cheat: [
    'Consumers choose fast and feel first. Make the next step easy and the benefit clear.',
    'Impulse buys need a spark and low risk. Considered buys need proof and comparison.',
    'Tell a story people remember. Show it in short video where they scroll.',
    'Reviews and photos from real buyers beat your own claims.',
    'Count repeat orders. Keeping a customer is cheaper than finding a new one.',
  ],
  steps: [
    {
      tag: 'PROBLEM',
      title: 'Consumers decide fast and feel first',
      body: `Most consumer purchases take minutes or seconds. People decide on feeling, then justify with reasons.

- **Impulse purchases** (a snack, a phone case): low price, low risk, a quick spark is enough.
- **Considered purchases** (a mattress, a laptop): higher price, so people read reviews and compare.

Your job is to match the type. Make impulse buys easy. Give considered buys proof and time.`,
      example: {
        label: 'B2B vs B2C',
        text: `B2C: one buyer or a family, minutes to weeks, emotion plus price, reviews and social, lower value per sale.\nB2B: a committee, weeks to months, return on investment, case studies and sales calls, higher value per sale.\n\nSame skill, different pace and proof.`,
      },
      state: { hl: 'see', counts: true, unit: 10, flows: [fl(['a'], 3, 'view', [0.5])] },
    },
    {
      tag: 'TECHNIQUE',
      title: 'Brand, story and short video',
      body: `When products look alike, people pick the one they **remember and like**. That is brand: the feeling and the promise behind the name.

- A clear **story**: who you help, what you stand for, why you exist.
- **Short video** (15 to 45 seconds) on social platforms: show the product being used, a face, a result.
- Be consistent in look and voice, so people know you at a glance.`,
      example: {
        label: 'Example (illustrative)',
        text: `A small candle brand posts 20-second clips of pouring wax in a home kitchen, with the founder's voice. People remember "the candles from the kitchen" more than any ad slogan.`,
      },
      note: { label: 'Key idea', text: 'Do not just show the product. Show the moment it improves.' },
      state: { hl: 'see', callout: { node: 'see', text: 'Be remembered, not just seen' }, flows: [fl(['a'], 2.5, 'view', [0.6])] },
    },
    {
      tag: 'TECHNIQUE',
      title: 'Reviews, promotions and price psychology',
      body: `People trust other buyers more than brands, so **reviews, photos and ratings** are your strongest proof. Ask every happy customer.

Promotions work when they have a reason and an end date: a launch offer, a bundle, free delivery over a set amount.

Pricing psychology is useful, not magic:
- $19 feels lower than $20.
- A crossed-out "was" price shows a gain, but only if it was real.
- Three options make the middle one look sensible.`,
      example: {
        label: 'Before and after',
        text: `Before: "Best candles in town. Buy now!"\nAfter: "4.8 stars from 312 buyers. Free delivery over $35. Launch offer ends Sunday."`,
      },
      state: { hl: 'trust', labels: { trust: '4.8 stars, 312 reviews' }, flows: [fl(['a'], 2, 'view', [0.7]), fl(['b'], 1.5, 'lead', [0.6])] },
    },
    {
      tag: 'EXAMPLE',
      title: 'Count conversion and repeat purchase',
      body: `Two numbers tell most of the B2C story: **conversion rate** (visitors who buy) and **repeat rate** (buyers who come back). Many small shops make more profit from the second than the first.`,
      example: {
        label: 'Worked example (illustrative)',
        text: `2,000 visitors a month.\nConversion 2.5%: 2,000 × 2.5% = 50 first orders.\nAverage order $30: 50 × $30 = $1,500.\nRepeat rate 30%: 50 × 30% = 15 repeat orders = $450.\nTotal: 65 orders and $1,950, or 1.3 orders per customer.\n\nRaise repeat from 30% to 40% and you get 5 more orders: $150 extra, with no new ad spend.`,
      },
      state: {
        hl: 'again',
        counts: true,
        unit: 10,
        calc: ['2,000 × 2.5% = 50 first orders', '50 × 30% = 15 repeat orders', '65 orders × $30 = $1,950'],
        flows: [fl(['a', 'b'], 3, 'view', [0.3, 0.08]), fl(['c'], 1.2, 'sale', [0.3])],
      },
      metrics: { orders: '50', repeat: '15', rev: '$1,950' },
    },
    {
      tag: 'PITFALL',
      title: 'Discounts as a habit, loyalty as a plan',
      body: `Constant sales teach customers to wait. Margin shrinks and the brand looks cheap.

- Use discounts for a reason: a launch, a bundle, a first order.
- Build loyalty with **small rewards**: a stamp card, early access, a thank-you note, a reminder when it is time to reorder.
- Make it easy to share: a referral code, a review request after delivery.`,
      note: { label: 'Pitfall', text: 'If every order needs a discount, people are buying the discount, not you.' },
      state: { hl: 'tell', callout: { node: 'tell', text: 'Happy buyers bring buyers' }, flows: [fl(['d'], 1.5, 'sale', [0.5])] },
    },
  ],
}

export const lessonsG: Lesson[] = [types, b2b, b2c]
