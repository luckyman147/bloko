import type { Lesson, SceneDef } from '../types'
import { chain5, fl } from './scenes'

/** Two Meta advertising lessons. All example numbers are illustrative. */

/* ---------- scenes ---------- */

const metaSetupScene: SceneDef = {
  id: 'meta-business-basics-flow',
  h: 350,
  nodes: [
    { id: 'port', x: 140, y: 95, label: 'Business portfolio', sub: 'owns the assets', icon: 'Store', tone: 'blue' },
    { id: 'suite', x: 400, y: 95, label: 'Business Suite', sub: 'posts + inbox', icon: 'Mail', tone: 'violet' },
    { id: 'ads', x: 660, y: 95, label: 'Ads Manager', sub: 'paid campaigns', icon: 'Megaphone', tone: 'yellow' },
    { id: 'site', x: 140, y: 245, label: 'Your website', sub: 'visitors act', icon: 'Globe', tone: 'coral', crowd: true },
    { id: 'events', x: 400, y: 245, label: 'Pixel + CAPI', sub: 'Events Manager', icon: 'Target', tone: 'mint' },
    { id: 'aud', x: 660, y: 245, label: 'Audiences', sub: 'who to reach', icon: 'Users', tone: 'blue' },
  ],
  links: [
    { id: 'a', from: 'port', to: 'suite' },
    { id: 'b', from: 'suite', to: 'ads' },
    { id: 'c', from: 'site', to: 'events' },
    { id: 'd', from: 'events', to: 'aud' },
    { id: 'e', from: 'aud', to: 'ads' },
  ],
}

const metaCampaignScene = chain5('perfect-meta-campaign-flow', [
  ['obj', 'Objective', 'one goal', 'Target'],
  ['aud', 'Audience', 'who sees it', 'Users'],
  ['bud', 'Budget', 'test size', 'DollarSign'],
  ['cre', 'Creative', 'hook + offer', 'Video'],
  ['opt', 'Measure', 'keep or kill', 'ClipboardCheck'],
])

/* ---------- 1. Meta Business Suite and Pixel ---------- */

const metaBasics: Lesson = {
  slug: 'meta-business-basics',
  track: 'online',
  title: 'Meta Business Suite & Pixel',
  minutes: 10,
  level: 'Intermediate',
  hook: 'Before you spend on Meta ads, set up the accounts and tracking properly, or you will pay to learn nothing.',
  learn: [
    { text: 'What the Business portfolio holds and who owns it', step: 1 },
    { text: 'When to use Business Suite and when to use Ads Manager', step: 2 },
    { text: 'What the Pixel and the Conversions API do, and why you want both', step: 3 },
    { text: 'Why domain verification and consent matter', step: 4 },
    { text: 'The four kinds of audience', step: 5 },
    { text: 'A simple set-up checklist', step: 6 },
  ],
  metrics: [
    { id: 'assets', label: 'Assets', icon: 'Store' },
    { id: 'events', label: 'Events seen', icon: 'Target' },
    { id: 'size', label: 'Audience', icon: 'Users' },
  ],
  scene: metaSetupScene,
  cheat: [
    'The business portfolio owns the Page, Instagram account, ad account and payment method, not a person.',
    'Business Suite is for organic posts and messages. Ads Manager is for paid campaigns.',
    'Use the Pixel and the Conversions API together, and deduplicate with an event ID.',
    'Verify your domain, ask for consent where the law requires it, and send only the data you need.',
    'Audiences: core, custom, lookalike. Start broad, and keep your customer list clean.',
  ],
  steps: [
    {
      tag: 'PROBLEM',
      title: 'One company, many accounts, one place to own them',
      body: `Meta runs Facebook, Instagram, Messenger and WhatsApp. One ad campaign can reach people on several of them. Small businesses often start with a personal profile and a few loose accounts, and then lose access when one person leaves.

The fix is a **Business portfolio** (formerly called Business Manager). It is the container that owns your business assets:

- Facebook Page and Instagram account
- Ad account
- Payment method
- People and their roles

Button names change from time to time. The ideas stay the same.`,
      example: {
        label: 'Example (illustrative)',
        text: `A bakery has one portfolio. Inside it: the Page, the Instagram account, one ad account and one card. The owner is admin. A freelancer gets access to ads only, and it can be removed in one click when the job ends.`,
      },
      note: { label: 'Key idea', text: 'Business assets belong to the portfolio, not to one person.' },
      state: { hl: 'port', flows: [fl(['a'], 1.5, 'msg')] },
      metrics: { assets: '4' },
    },
    {
      tag: 'TECHNIQUE',
      title: 'Business Suite for organic, Ads Manager for paid',
      body: `**Business Suite** is the everyday tool: schedule posts, answer comments and read messages from Facebook, Instagram, Messenger and sometimes WhatsApp in one inbox.

**Ads Manager** is where paid campaigns are built, budgeted and measured.

Give people the least access they need. Someone who answers messages does not need to see the card or change ads.`,
      example: {
        label: 'Who gets what (illustrative)',
        text: `Owner: full control of the portfolio.\nCommunity helper: inbox and posting only.\nFreelance media buyer: ads only, no payment settings.\n\nCheck the list every few months and remove people who have left.`,
      },
      state: { hl: 'suite', flows: [fl(['a'], 1.5, 'msg'), fl(['b'], 1.2, 'msg')] },
    },
    {
      tag: 'TECHNIQUE',
      title: 'The Pixel and the Conversions API',
      body: `**Events Manager** is where you connect tracking. Two tools send the same kind of signal:

- The **Pixel** is a small code snippet in the browser. It reports actions on your site.
- The **Conversions API** sends events from your server, so browser limits and blockers affect it less.

Use **both**, and give each event the same event ID so Meta counts it once. Standard events include PageView, ViewContent, AddToCart, Lead and Purchase.`,
      example: {
        label: 'Worked example (illustrative)',
        text: `50 real purchases this week.\nPixel alone records 38 of them.\nWith the Conversions API added and deduplicated: 47.\n\nWithout an event ID, the same purchase could be counted twice: 38 + 47 = 85, which is wrong.`,
      },
      state: {
        hl: 'events',
        calc: ['Pixel alone: 38 of 50', 'Pixel + server, deduplicated: 47 of 50', 'No event ID: 38 + 47 = 85 (double)'],
        flows: [fl(['c'], 2, 'visit', [0.8]), fl(['d'], 1.2, 'lead')],
      },
      metrics: { events: '47' },
    },
    {
      tag: 'PITFALL',
      title: 'Verify your domain and respect consent',
      body: `**Domain verification** proves the website is yours. It protects your events and helps Meta trust them.

**Consent** is about people. Many countries and regions require a notice, and often an opt-in, before tracking cookies or sharing data with ad platforms. Rules differ and change, so ask a professional for your situation.

- Show a clear privacy policy and a cookie banner that works.
- Send only the data you need.
- Never send sensitive data such as health details.`,
      note: { label: 'Pitfall', text: 'Pasting a Pixel snippet and ignoring consent can create legal risk and bad data. Set up both.' },
      state: { hl: 'events', callout: { node: 'events', text: 'Verify + consent first' }, flows: [fl(['c'], 1.5, 'visit', [0.9])] },
    },
    {
      tag: 'TECHNIQUE',
      title: 'Four kinds of audience',
      body: `An audience is the group of people your ad can reach.

- **Core:** chosen by place, age, language and interests.
- **Custom:** people who visited your site, engaged with your Page or video, or are on your customer list.
- **Lookalike:** people similar to a source audience, such as your best customers.
- **Retargeting:** a custom audience of people who already know you.

A clean, large source gives a better lookalike.`,
      example: {
        label: 'Worked example (illustrative)',
        text: `Customer list: 1,000 emails.\nMatched to accounts: 1,000 × 60% = 600 people.\n\nThat custom audience can be used for retargeting, excluded from a "new customers" campaign, or used as the source of a lookalike.`,
      },
      state: {
        hl: 'aud',
        calc: ['1,000 emails × 60% match = 600 people'],
        flows: [fl(['c', 'd', 'e'], 1.5, 'lead', [0.9, 0.7, 0.9])],
      },
      metrics: { size: '600' },
    },
    {
      tag: 'EXAMPLE',
      title: 'A simple set-up checklist',
      body: `Do it in this order, and write down who owns each login.

1. Create the Business portfolio with a business email.
2. Add your Page and Instagram account.
3. Add an ad account and a payment method.
4. Add people with the least access they need.
5. Verify your domain.
6. Install the Pixel and the Conversions API, then test events.
7. Add a consent banner and privacy policy.
8. Build a first custom audience.`,
      example: {
        label: 'Test it (illustrative)',
        text: `Open your site, add a product to the cart, and check that Events Manager shows ViewContent and AddToCart within a few minutes. If it shows nothing, fix tracking before you spend.`,
      },
      state: { hl: 'ads', flows: [fl(['c', 'd', 'e'], 1.5, 'sale', [0.9, 0.8, 0.9])] },
    },
  ],
}

/* ---------- 2. build the perfect Meta campaign ---------- */

const metaCampaign: Lesson = {
  slug: 'perfect-meta-campaign',
  track: 'online',
  title: 'Build the Perfect Meta Campaign',
  minutes: 11,
  level: 'Intermediate',
  hook: 'A repeatable five-step method: one goal, one audience, a test budget you can afford, one clear creative, and patient measuring.',
  learn: [
    { text: 'How to match one objective to your goal, and the three levels', step: 1 },
    { text: 'How to choose and shape an audience', step: 2 },
    { text: 'How to size a test budget with arithmetic', step: 3 },
    { text: 'How to build a creative that earns the first two seconds', step: 4 },
    { text: 'How to read the numbers and decide to keep, kill or scale', step: 5 },
    { text: 'A launch checklist and the pitfall to avoid', step: 6 },
  ],
  metrics: [
    { id: 'spend', label: 'Spend', icon: 'DollarSign' },
    { id: 'cpc', label: 'CPC', icon: 'MousePointerClick' },
    { id: 'cpa', label: 'CPA', icon: 'ShoppingCart' },
    { id: 'roas', label: 'ROAS', icon: 'Divide' },
  ],
  scene: metaCampaignScene,
  cheat: [
    'One campaign, one objective, one business goal.',
    'Start broad, exclude existing customers, and watch frequency.',
    'Budget for the test: target CPA × the conversions you need to learn.',
    'Hook in two seconds, one message, one clear call to action.',
    'Wait several days, change one thing at a time, and know your break-even ROAS.',
  ],
  steps: [
    {
      tag: 'TECHNIQUE',
      title: 'Step 1: one objective, three levels',
      body: `Meta builds a campaign on three levels:

- **Campaign:** the objective (awareness, traffic, engagement, leads or sales).
- **Ad set:** audience, placements, budget and schedule.
- **Ad:** the creative and the call to action.

Pick the objective that matches the business goal. Meta then looks for the people most likely to take that action.`,
      example: {
        label: 'Before and after',
        text: `Before: the goal is online sales, but the objective is "traffic". Meta finds people who click and browse, not people who buy.\n\nAfter: the objective is "sales", optimised for Purchase. Same shop, different people reached.`,
      },
      note: { label: 'Key idea', text: 'Choose the objective by the result you want to pay for.' },
      state: { hl: 'obj', flows: [fl(['a'], 1.5, 'msg')] },
    },
    {
      tag: 'TECHNIQUE',
      title: 'Step 2: audience, size and exclusions',
      body: `Four options, from widest to closest:

- **Broad:** only place and age. Meta finds buyers using your tracking.
- **Interest:** people grouped by topics.
- **Lookalike:** people similar to your customers.
- **Retargeting:** people who already know you.

Start broad or lookalike for new customers, retargeting for warm ones. **Exclude** current customers from acquisition ads. Keep the audience large enough: a tiny one repeats the ad to the same people.`,
      example: {
        label: 'Worked example (illustrative)',
        text: `Audience of 5,000 people, 14,000 impressions in a week.\nFrequency = 14,000 ÷ 5,000 = 2.8 per person.\n\nThe same ad with a 500,000 audience: 14,000 ÷ 500,000 = 0.03 per person. Plenty of room.`,
      },
      state: {
        hl: 'aud',
        calc: ['14,000 ÷ 5,000 = 2.8 frequency', '14,000 ÷ 500,000 = 0.03 frequency'],
        flows: [fl(['a'], 1.5, 'msg'), fl(['b'], 1.5, 'visit', [0.9])],
      },
    },
    {
      tag: 'EXAMPLE',
      title: 'Step 3: placements and budget',
      body: `Start with automatic placements, so Meta can find the cheapest results. Choose a **daily** budget for tests, or a **lifetime** budget when you have a fixed total and an end date.

An ad set needs time and results to learn. Meta describes a **learning phase** and commonly points to roughly 50 conversions in a week. Check the current guidance, because it can change.`,
      example: {
        label: 'Worked example (illustrative)',
        text: `Target CPA $20. 50 conversions × $20 = $1,000 a week = $143 a day.\n\nYou can only spend $20 a day: $140 a week. That buys about 7 purchases, not 50.\n\nOption: optimise for AddToCart at about $5 each. 50 × $5 = $250 a week, about $36 a day. Still more than $20, so run it longer or accept slower learning.`,
      },
      note: { label: 'Try it', text: 'Write your CPA target first. Then multiply by the conversions you need.' },
      state: {
        hl: 'bud',
        calc: ['50 × $20 = $1,000 a week', '$1,000 ÷ 7 = $143 a day', '$20 × 7 = $140 buys about 7 purchases'],
        flows: [fl(['b'], 1.5, 'cash'), fl(['c'], 1.5, 'cash', [0.8])],
      },
      metrics: { spend: '$140' },
    },
    {
      tag: 'TECHNIQUE',
      title: 'Step 4: a creative that earns two seconds',
      body: `People scroll fast. The first two seconds decide whether they stop.

- **Hook:** show the result or the problem at once.
- **One message:** one offer per ad.
- **Formats:** image, short video, carousel, UGC (a real customer filmed on a phone).
- **Safe areas:** keep text away from the edges, where the app interface covers it.
- **Captions:** many people watch with the sound off.
- **Call to action:** say what happens next.`,
      example: {
        label: 'Before and after',
        text: `Before: a logo for three seconds, then a list of ten products.\n\nAfter: a close-up of a warm loaf being cut, with the words "Fresh sourdough, delivered by 8 am", captions on, and a "Shop now" button.\n\nMake two or three variations to test.`,
      },
      state: { hl: 'cre', flows: [fl(['c'], 1.5, 'msg'), fl(['d'], 1.5, 'view', [0.9])] },
    },
    {
      tag: 'EXAMPLE',
      title: 'Step 5: measure and decide',
      body: `Read the chain from the top:

- **CPM:** cost per 1,000 impressions.
- **CTR:** clicks ÷ impressions.
- **CPC:** spend ÷ clicks.
- **Conversion rate:** purchases ÷ clicks.
- **CPA:** spend ÷ purchases.
- **ROAS:** revenue ÷ spend.

Break-even ROAS = 1 ÷ profit margin.`,
      example: {
        label: 'Worked example (illustrative)',
        text: `$20 a day for 7 days = $140. CPM $10.\nImpressions: $140 ÷ $10 × 1,000 = 14,000.\nCTR 2%: 14,000 × 2% = 280 clicks. CPC = $140 ÷ 280 = $0.50.\nConversion rate 2.5%: 280 × 2.5% = 7 purchases. CPA = $140 ÷ 7 = $20.\n\nPrice $50, margin 40%: $20 profit a sale. Break-even CPA = $20. Revenue 7 × $50 = $350. ROAS = $350 ÷ $140 = 2.5 = break-even (1 ÷ 0.40).`,
      },
      state: {
        hl: 'opt',
        calc: ['14,000 × 2% = 280 clicks, CPC $0.50', '280 × 2.5% = 7 purchases, CPA $20', 'ROAS 2.5 = break-even (1 ÷ 40%)'],
        flows: [fl(['d'], 1.5, 'view'), fl(['a', 'b', 'c', 'd'], 1.2, 'sale', [0.9, 0.8, 0.5, 0.3], true)],
      },
      metrics: { spend: '$140', cpc: '$0.50', cpa: '$20', roas: '2.5' },
    },
    {
      tag: 'PITFALL',
      title: 'Wait, change one thing, then use a launch checklist',
      body: `The classic mistake is editing ads every day. Big edits can restart learning, and you never see what worked. Wait several days, or until you have enough conversions. Change **one thing** at a time.

- **Kill:** spend of 2× target CPA ($40) with no purchase.
- **Scale:** raise budget by about 20% every few days while CPA holds.
- **Fatigue:** frequency up and CTR down means a fresh creative.

**Launch checklist:** objective, tracking tested, audience excludes customers, budget sized, two creatives, rules written down.`,
      note: { label: 'Pitfall', text: 'Break-even is not failure for a test. A test that earns its spend back while it learns is a fair start.' },
      state: { hl: 'opt', callout: { node: 'opt', text: 'One change at a time' }, flows: [fl(['d'], 1.5, 'sale', [0.9])] },
    },
  ],
}

export const lessonsI: Lesson[] = [metaBasics, metaCampaign]
