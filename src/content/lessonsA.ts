import type { Lesson, SceneDef } from '../types'
import { chain5, fl } from './scenes'

/** Seven more lessons. All example numbers are illustrative, not real statistics. */

/* ------------------------------------------------------------------ scenes */

const brandScene: SceneDef = {
  id: 'brand',
  nodes: [
    { id: 'aud', x: 110, y: 220, label: 'Customer', sub: 'what they expect', icon: 'User', tone: 'blue', crowd: true },
    { id: 'look', x: 400, y: 90, label: 'Identity', sub: 'name, look, voice', icon: 'Type', tone: 'violet' },
    { id: 'promise', x: 400, y: 350, label: 'Promise', sub: 'what you say you do', icon: 'Handshake', tone: 'yellow' },
    { id: 'exp', x: 690, y: 220, label: 'Experience', sub: 'what you really do', icon: 'Star', tone: 'mint' },
  ],
  links: [
    { id: 'l1', from: 'aud', to: 'look' },
    { id: 'l2', from: 'aud', to: 'promise' },
    { id: 'l3', from: 'look', to: 'exp' },
    { id: 'l4', from: 'promise', to: 'exp' },
  ],
}

const planScene = chain5('plan', [
  ['goal', 'Goal', 'one number + date', 'Target'],
  ['aud', 'Audience', 'who exactly', 'Users'],
  ['chan', 'Channels', 'where you reach them', 'Megaphone'],
  ['bud', 'Budget', 'what you can spend', 'DollarSign'],
  ['kpi', 'KPIs', 'what you track', 'ClipboardCheck'],
], false)

const ethicsScene: SceneDef = {
  id: 'ethics',
  nodes: [
    { id: 'camp', x: 400, y: 220, label: 'Your campaign', sub: 'what goes out', icon: 'Megaphone', tone: 'blue' },
    { id: 'claims', x: 130, y: 90, label: 'Honest claims', sub: 'you can prove them', icon: 'CircleCheck', tone: 'mint' },
    { id: 'disc', x: 670, y: 90, label: 'Disclosure', sub: 'say who paid', icon: 'Eye', tone: 'yellow' },
    { id: 'cons', x: 130, y: 350, label: 'Consent', sub: 'they agreed', icon: 'UserCheck', tone: 'violet' },
    { id: 'priv', x: 670, y: 350, label: 'Privacy', sub: 'keep less, guard it', icon: 'FileText', tone: 'coral' },
  ],
  links: [
    { id: 'a', from: 'claims', to: 'camp' },
    { id: 'b', from: 'disc', to: 'camp' },
    { id: 'c', from: 'cons', to: 'camp' },
    { id: 'd', from: 'priv', to: 'camp' },
  ],
}

const cialdiniScene: SceneDef = {
  id: 'cialdini1',
  h: 350,
  nodes: [
    { id: 'recip', x: 130, y: 95, label: 'Reciprocity', sub: 'give first', icon: 'Gift', tone: 'coral' },
    { id: 'commit', x: 400, y: 95, label: 'Commitment', sub: 'a small yes first', icon: 'ClipboardCheck', tone: 'yellow' },
    { id: 'like', x: 670, y: 95, label: 'Liking', sub: 'a real connection', icon: 'Heart', tone: 'violet' },
    { id: 'yes', x: 400, y: 245, label: 'Says yes', sub: 'by free choice', icon: 'CircleCheck', tone: 'mint' },
  ],
  links: [
    { id: 'a', from: 'recip', to: 'yes' },
    { id: 'b', from: 'commit', to: 'yes' },
    { id: 'c', from: 'like', to: 'yes' },
  ],
}

const authScene: SceneDef = {
  id: 'authunity',
  h: 350,
  nodes: [
    { id: 'buyer', x: 110, y: 170, label: 'Visitors', sub: 'not sure yet', icon: 'Users', tone: 'blue', crowd: true },
    { id: 'auth', x: 400, y: 95, label: 'Authority', sub: 'real expertise', icon: 'GraduationCap', tone: 'violet' },
    { id: 'unity', x: 400, y: 245, label: 'Unity', sub: 'we are alike', icon: 'Users', tone: 'yellow' },
    { id: 'trust', x: 690, y: 170, label: 'Trust', sub: 'they believe you', icon: 'Handshake', tone: 'mint' },
  ],
  links: [
    { id: 'l1', from: 'buyer', to: 'auth' },
    { id: 'l2', from: 'buyer', to: 'unity' },
    { id: 'l3', from: 'auth', to: 'trust' },
    { id: 'l4', from: 'unity', to: 'trust' },
  ],
}

const nudgeScene: SceneDef = {
  id: 'nudges',
  nodes: [
    { id: 'person', x: 110, y: 220, label: 'Customer', sub: 'busy, distracted', icon: 'User', tone: 'blue', crowd: true },
    { id: 'def', x: 400, y: 90, label: 'Default', sub: 'the pre-set choice', icon: 'CircleCheck', tone: 'yellow' },
    { id: 'ease', x: 400, y: 220, label: 'Ease', sub: 'fewer steps', icon: 'MousePointerClick', tone: 'violet' },
    { id: 'remind', x: 400, y: 350, label: 'Reminder', sub: 'at the right time', icon: 'Clock', tone: 'coral' },
    { id: 'out', x: 690, y: 220, label: 'Good outcome', sub: 'they would pick it', icon: 'Star', tone: 'mint' },
  ],
  links: [
    { id: 'h1', from: 'person', to: 'def' },
    { id: 'h2', from: 'person', to: 'ease' },
    { id: 'h3', from: 'person', to: 'remind' },
    { id: 'o1', from: 'def', to: 'out' },
    { id: 'o2', from: 'ease', to: 'out' },
    { id: 'o3', from: 'remind', to: 'out' },
  ],
}

const manipScene = chain5('manip', [
  ['goal', 'Goal', 'what you want', 'Target'],
  ['truth', 'Truth', 'is it accurate?', 'CircleCheck'],
  ['choice', 'Free choice', 'easy to say no', 'Scale'],
  ['benefit', 'Benefit', 'good for them too', 'Heart'],
  ['trust', 'Trust', 'they come back', 'Handshake'],
], false)

/* ----------------------------------------------------------------- lessons */

const brand: Lesson = {
  slug: 'brand-basics',
  track: 'fundamentals',
  title: 'Brand',
  minutes: 8,
  level: 'Beginner',
  hook: 'A brand is not a logo. It is the promise people expect you to keep, and the gap when you do not.',
  learn: [
    { text: 'What a brand really is', step: 1 },
    { text: 'The four parts of a brand', step: 2 },
    { text: 'How a kept promise turns into repeat buyers', step: 3 },
    { text: 'How to write a brand voice people can feel', step: 4 },
    { text: 'Why overpromising damages a brand', step: 5 },
  ],
  metrics: [
    { id: 'kept', label: 'Promise kept', icon: 'CircleCheck' },
    { id: 'repeat', label: 'Repeat buyers', icon: 'Repeat' },
    { id: 'rate', label: 'Repeat rate', icon: 'Percent' },
  ],
  scene: brandScene,
  cheat: [
    'Brand = the expectations people link to you, not the logo.',
    'Four parts: name and look, voice, promise, experience.',
    'A promise kept is the cheapest marketing there is.',
    'Never promise more than you can deliver every time.',
  ],
  steps: [
    {
      tag: 'PROBLEM',
      title: 'A brand lives in people\'s heads',
      body: `A logo is something you draw. A **brand** is what people expect, feel and say when they think of you. You do not fully control it: customers build it from every touch, from the first ad to the delivery box.\n\nTwo sellers can offer the same bottle. The one with a clear name, a clear promise and a record of keeping it is the one people choose without comparing for an hour.`,
      note: { label: 'Key idea', text: 'You do not own your brand. Your customers do. You earn it by being consistent.' },
      state: { hl: 'aud', flows: [fl(['l1', 'l3'], 2, 'view'), fl(['l2', 'l4'], 2, 'msg')] },
    },
    {
      tag: 'TECHNIQUE',
      title: 'Four parts: look, voice, promise, experience',
      body: `- **Name and look:** the name, logo, colours and style that make you recognisable.\n- **Voice:** how you sound in words: friendly, plain, playful or precise.\n- **Promise:** the one thing you say customers can count on.\n- **Experience:** what really happens when they use you.\n\nThe first three are what you say. The fourth is what you do, and it is the one people remember.`,
      example: {
        label: 'Example brand: Keep bottle (made up)',
        text: `Promise: "Your drink is as hot at 3 pm as it was at 7 am."\nVoice: plain and warm, short sentences, no jargon.\nLook: one colour, one typeface, a simple mark.\nExperience: the bottle does keep drinks hot, and a broken lid is replaced fast.`,
      },
      note: { label: 'Try it', text: 'Write your promise in one sentence a customer could repeat to a friend.' },
      state: { show: ['aud', 'look', 'promise', 'exp'], hl: 'look', flows: [fl(['l1', 'l3'], 2, 'view')], callout: { node: 'promise', text: 'One clear promise' } },
    },
    {
      tag: 'EXAMPLE',
      title: 'Why a kept promise pays',
      body: `Say the promise is "delivered in 3 days". Customers who get it on time tend to buy again more than customers whose order was late. Here is what that does to repeat buyers. All rates are illustrative.`,
      example: {
        label: 'Worked example (illustrative rates)',
        text: `200 customers. 170 get the order in 3 days: 170 ÷ 200 = 85% kept.\n30 are late.\nOn-time customers reorder 40% of the time: 170 × 40% = 68.\nLate customers reorder 10% of the time: 30 × 10% = 3.\nRepeat buyers: 68 + 3 = 71.\nRepeat rate: 71 ÷ 200 = 35.5%.`,
      },
      state: {
        hl: 'exp',
        calc: ['170 ÷ 200 = 85% kept', '170 × 40% = 68 reorder', '30 × 10% = 3 reorder', '71 ÷ 200 = 35.5% repeat'],
        counts: true,
        unit: 10,
        flows: [fl(['l1', 'l3'], 4, 'visit', [0.85, 0.4])],
      },
      metrics: { kept: '85%', repeat: '71', rate: '35.5%' },
    },
    {
      tag: 'BEFORE/AFTER',
      title: 'Give the voice some edges',
      body: `A voice that could belong to any company belongs to none. Choose three words for how you sound, then check each line of copy against them. Be specific about what the customer gets.`,
      example: {
        label: 'Before / after',
        text: `Before: "We offer innovative, high-quality drinkware solutions for modern lifestyles."\n\nAfter: "Your coffee, still hot at 3 pm. That is the whole idea."\n\nVoice words: plain, warm, specific.`,
      },
      state: { hl: 'look', flows: [fl(['l1', 'l3'], 2, 'msg')], callout: { node: 'look', text: 'Plain, warm, specific' } },
    },
    {
      tag: 'PITFALL',
      title: 'Promise less than you can always deliver',
      body: `A brand promise is a debt: each order either pays it or adds to it. Stretching the promise gets attention now and costs trust later. It is usually better to promise a little less and beat it.\n\nBack to the numbers: if you fix delivery so 95% arrive in 3 days, the same 200 customers behave differently.`,
      example: {
        label: 'Worked example (illustrative)',
        text: `95% of 200 = 190 on time: 190 × 40% = 76.\n10 late: 10 × 10% = 1.\nRepeat buyers: 76 + 1 = 77, against 71 before.\nThat is 6 more repeat buyers. At $23 margin each (example price $39, cost $16): 6 × $23 = $138 per 200 customers.`,
      },
      note: { label: 'Pitfall', text: 'Never say "3 days" in your ads if your real delivery is 5. Fix the delivery or change the promise.' },
      state: {
        hl: 'promise',
        calc: ['190 × 40% = 76', '10 × 10% = 1', '77 repeat (was 71)', '6 × $23 = $138'],
        counts: true,
        unit: 10,
        flows: [fl(['l2', 'l4'], 4, 'sale', [0.95, 0.4])],
      },
      metrics: { kept: '95%', repeat: '77', rate: '38.5%' },
    },
  ],
}

const plan: Lesson = {
  slug: 'marketing-plan-kpis',
  track: 'fundamentals',
  title: 'Marketing Plan, Budget & KPIs',
  minutes: 11,
  level: 'Intermediate',
  hook: 'Start from the result you want, work backwards to a budget, and decide in advance what you will measure.',
  learn: [
    { text: 'The five parts of a one-page plan', step: 1 },
    { text: 'How to write a goal with a number and a date', step: 2 },
    { text: 'How to work backwards from sales to budget', step: 3 },
    { text: 'How to check profit, CAC and return on spend', step: 4 },
    { text: 'How to reserve test money and review weekly', step: 5 },
  ],
  metrics: [
    { id: 'budget', label: 'Budget', icon: 'DollarSign' },
    { id: 'sales', label: 'Sales', icon: 'ShoppingCart' },
    { id: 'cac', label: 'Cost per sale', icon: 'Target' },
    { id: 'profit', label: 'Profit', icon: 'Percent' },
  ],
  scene: planScene,
  cheat: [
    'Plan = goal, audience, channels, budget, KPIs.',
    'Goal = one number + a date. Then work backwards.',
    'CAC = spend ÷ new customers. It must stay under margin per sale.',
    'Keep a test budget, and review KPIs every week.',
  ],
  steps: [
    {
      tag: 'PROBLEM',
      title: 'Spending without a plan is guessing',
      body: `A marketing plan is not a long document. One page is enough, with five parts: a **goal**, the **audience**, the **channels**, the **budget** and the **KPIs** (key performance indicators, the few numbers you check to see if it works).\n\nWithout a plan you cannot tell a good month from a bad one, because you never said what good meant.`,
      state: { counts: true, unit: 1, flows: [fl(['a', 'b', 'c', 'd'], 3, 'msg')] },
    },
    {
      tag: 'TECHNIQUE',
      title: 'A goal is one number and one date',
      body: `"Grow awareness" cannot be missed, so it cannot be managed. A useful goal says how much, by when, and at what limit on cost.`,
      example: {
        label: 'Before / after',
        text: `Before: "Get more customers for the bottle."\n\nAfter: "Sell 120 bottles in the next 90 days, paying no more than $15 for each new customer."`,
      },
      note: { label: 'Try it', text: 'Write your goal as: how many, by when, at what cost per customer.' },
      state: { hl: 'goal', callout: { node: 'goal', text: '120 sales in 90 days' }, flows: [fl(['a'], 2, 'msg')] },
      metrics: { sales: '120' },
    },
    {
      tag: 'EXAMPLE',
      title: 'Work backwards from the goal to the budget',
      body: `Start at the sales you want and divide by each rate down the funnel. You need a guess for the conversion rate (the share of visitors who buy) and the cost per visit. Use past data if you have it, and mark anything else as an assumption.`,
      example: {
        label: 'Worked example (illustrative assumptions)',
        text: `Goal: 120 sales.\nConversion rate assumed: 2%, so visits needed = 120 ÷ 0.02 = 6,000.\nCost per visit assumed: $0.20, so budget = 6,000 × $0.20 = $1,200.\nCost per sale (CAC) = $1,200 ÷ 120 = $10.`,
      },
      state: {
        hl: 'bud',
        calc: ['120 ÷ 2% = 6,000 visits', '6,000 × $0.20 = $1,200', '$1,200 ÷ 120 = $10 per sale'],
        counts: true,
        unit: 100,
        flows: [fl(['c', 'd'], 5, 'visit', [0.02, 1])],
      },
      metrics: { budget: '$1,200', sales: '120', cac: '$10' },
    },
    {
      tag: 'EXAMPLE',
      title: 'Check that the plan makes money',
      body: `A cheap sale is only good if it is cheaper than what the sale earns. Compare CAC with margin per sale, then look at return on ad spend (ROAS = revenue ÷ ad spend).`,
      example: {
        label: 'Worked example (example price $39, cost $16)',
        text: `Margin per bottle: $39 − $16 = $23.\nMargin on 120 sales: 120 × $23 = $2,760.\nProfit: $2,760 − $1,200 = $1,560.\nRevenue: 120 × $39 = $4,680. ROAS = $4,680 ÷ $1,200 = 3.9.\nCAC $10 is under the $23 margin, so each sale pays for itself.`,
      },
      note: { label: 'Key idea', text: 'The most you can ever spend per sale is the margin per sale. Plan well below it.' },
      state: {
        hl: 'kpi',
        calc: ['$39 − $16 = $23 margin', '120 × $23 = $2,760', '$2,760 − $1,200 = $1,560 profit', '$4,680 ÷ $1,200 = 3.9 ROAS'],
      },
      metrics: { profit: '$1,560' },
    },
    {
      tag: 'PITFALL',
      title: 'Plans meet reality: test, review, adjust',
      body: `Your assumptions will be wrong somewhere. Keep part of the budget for tests, pick 3 to 5 KPIs, and review them every week. Watch numbers that connect to money (sales, CAC, profit), not only likes or views.\n\nSee how sensitive the plan is to one guess.`,
      example: {
        label: 'Worked example (illustrative)',
        text: `Reserve 20% for tests: 20% of $1,200 = $240. The other $960 goes to what already works. ($240 + $960 = $1,200.)\n\nIf the real conversion rate is 1%, not 2%: 6,000 visits × 1% = 60 sales.\nCAC = $1,200 ÷ 60 = $20, still under $23, but profit = 60 × $23 − $1,200 = $1,380 − $1,200 = $180.\nOne wrong guess cut profit from $1,560 to $180.`,
      },
      note: { label: 'Pitfall', text: 'Vanity metrics (followers, impressions) can rise while profit falls. Always pair them with a money number.' },
      state: {
        hl: 'kpi',
        calc: ['20% × $1,200 = $240 tests', '6,000 × 1% = 60 sales', '$1,200 ÷ 60 = $20 CAC', '60 × $23 − $1,200 = $180'],
      },
      metrics: { sales: '60', cac: '$20', profit: '$180' },
    },
  ],
}

const ethics: Lesson = {
  slug: 'ethics-and-legal-basics',
  track: 'fundamentals',
  title: 'Ethics & Legal Basics',
  minutes: 10,
  level: 'Beginner',
  hook: 'Honest claims, clear disclosure and real consent protect your customers first, and your business second.',
  learn: [
    { text: 'Why rules differ and where to check', step: 1 },
    { text: 'How to make claims you can prove', step: 2 },
    { text: 'How to state a discount honestly', step: 3 },
    { text: 'When and how to disclose sponsorship', step: 4 },
    { text: 'The basics of consent and privacy', step: 5 },
    { text: 'Where to get professional advice', step: 6 },
  ],
  metrics: [{ id: 'list', label: 'Email list', icon: 'Mail' }, { id: 'sales', label: 'Sales', icon: 'ShoppingCart' }],
  scene: ethicsScene,
  cheat: [
    'Rules differ by country and change: check local law. This is not legal advice.',
    'Only claim what you can prove, and keep the proof.',
    'Say plainly when something is an ad, a gift or paid.',
    'Collect only the data you need, and only with real consent.',
  ],
  steps: [
    {
      tag: 'PROBLEM',
      title: 'Trust is the asset, the law is the floor',
      body: `Marketing works when people believe it. Dishonest claims, hidden payments and misused data lose that belief, and in many places they also break consumer, advertising or privacy rules.\n\n**Important:** laws differ by country and region, and they change. Always check the rules where you sell, and ask a qualified professional for anything high stakes. This lesson is general education, not legal advice.`,
      note: { label: 'Key idea', text: 'Treat the law as the minimum. If you would be embarrassed to explain the ad to the customer, change the ad.' },
      state: { hl: 'camp', flows: [fl(['a'], 1.2, 'msg'), fl(['b'], 1.2, 'view'), fl(['c'], 1.2, 'lead'), fl(['d'], 1.2, 'cash')] },
    },
    {
      tag: 'TECHNIQUE',
      title: 'Claims you can prove',
      body: `Each claim in an ad is a promise a customer can hold you to. Before you publish, ask: what is my proof, is it recent, and would a reasonable person read it the way I mean it? Keep the evidence (test notes, dates, sources) on file.`,
      example: {
        label: 'Before / after',
        text: `Before: "The best bottle in the world. Keeps drinks hot forever."\n\nAfter (only if your own test showed it): "In our test on 5 March, 500 ml of 90°C water was still above 60°C after 6 hours."\n\nSay how you tested it and avoid vague superlatives.`,
      },
      state: { hl: 'claims', callout: { node: 'claims', text: 'Proof, date, method' }, flows: [fl(['a'], 2, 'msg')] },
    },
    {
      tag: 'EXAMPLE',
      title: 'Honest prices and discounts',
      body: `"Was / now" prices are easy to stretch. If the "was" price is one almost nobody paid, the discount you advertise is bigger than the real saving. Many countries have rules on reference prices, so check yours. The safe habit: compare to the price you really charged recently.`,
      example: {
        label: 'Worked example (illustrative prices)',
        text: `Honest: regular price $49, now $39.\nSaving: $49 − $39 = $10. Share: $10 ÷ $49 = 20.4%, so say "about 20% off".\n\nStretched: "was $60", though it was never sold at $60.\nClaimed saving: $21 ÷ $60 = 35%.\nThe real saving is 20.4%, so the claim overstates it by about 15 points.`,
      },
      note: { label: 'Pitfall', text: 'A bigger discount claim lifts sales for a week and risks complaints, refunds and regulator attention for years.' },
      state: {
        hl: 'claims',
        calc: ['$49 − $39 = $10', '$10 ÷ $49 = 20.4% off', 'fake "was $60": 35% claimed', '35% vs 20.4%: overstated'],
      },
    },
    {
      tag: 'TECHNIQUE',
      title: 'Disclose who paid and who gave what',
      body: `If you were paid, gifted a product, earn commission on sales, or are friends with the owner, the audience should know before they decide. Put the disclosure where people will see it: near the claim, in plain words, not hidden in a pile of hashtags. Platforms and countries have their own wording rules, so check both.`,
      example: {
        label: 'Example script for a creator video',
        text: `"This is a paid partnership with Keep. They sent me the bottle for free and I earn a commission on sales from this link. I would not say it if it did not work for me, but you should know."\n\nSay it at the start, aloud and in the caption.`,
      },
      note: { label: 'Try it', text: 'Check your last three posts: could a stranger tell in two seconds which parts were paid?' },
      state: { hl: 'disc', callout: { node: 'disc', text: 'Clear, near the claim' }, flows: [fl(['b'], 2, 'view')] },
    },
    {
      tag: 'EXAMPLE',
      title: 'Consent and privacy: ask, keep less, protect it',
      body: `For email and messages, many places expect **real consent**: a clear, unticked yes, for a stated purpose, that is easy to withdraw. Collect only the data you need, say what you do with it, and keep it safe. Buying a list of strangers is usually worse on rules, results and reputation.\n\nSee why consent is also better business.`,
      example: {
        label: 'Worked example (illustrative rates)',
        text: `Opt-in list: 400 people who asked to hear from you. 400 × 3% buy = 12 sales.\nBought list: 1,000 strangers. 1,000 × 0.5% buy = 5 sales, plus spam complaints and a risk of getting blocked.\n\nThe smaller list makes 12 − 5 = 7 more sales.`,
      },
      state: {
        hl: 'cons',
        calc: ['400 × 3% = 12 sales', '1,000 × 0.5% = 5 sales', '12 − 5 = 7 more from the opt-in list'],
        callout: { node: 'priv', text: 'Collect less, guard it' },
      },
      metrics: { list: '400', sales: '12' },
    },
    {
      tag: 'PITFALL',
      title: 'High-stakes areas need a professional',
      body: `Some topics have stricter rules in many countries: health and medical claims, money and investment offers, children, contests and giveaways, and "free trial" subscriptions. Also be careful with testimonials: use real ones, with permission, and never fake reviews.\n\nA short checklist before you launch:\n- Can I prove every claim?\n- Is every payment or gift disclosed?\n- Did people really agree to be contacted?\n- Have I checked the local rules, or asked someone qualified?`,
      note: { label: 'Pitfall', text: 'Copying what a bigger competitor does is not a defence. They may be breaking a rule, or have a lawyer you do not.' },
      state: { hl: 'camp', callout: { node: 'camp', text: 'Check local law' } },
    },
  ],
}

const reciprocity: Lesson = {
  slug: 'reciprocity-commitment-liking',
  track: 'persuasion',
  title: 'Reciprocity, Commitment & Liking',
  minutes: 10,
  level: 'Intermediate',
  hook: 'Three of Cialdini\'s principles, used honestly: give first, ask for small steps, and be someone people like dealing with.',
  learn: [
    { text: 'Why these three principles work', step: 1 },
    { text: 'How to give first without strings', step: 2 },
    { text: 'How to work out whether a giveaway pays', step: 3 },
    { text: 'How a small first step leads to a larger one', step: 4 },
    { text: 'How to build liking without faking it', step: 5 },
    { text: 'How these principles turn into pressure', step: 6 },
  ],
  metrics: [
    { id: 'cost', label: 'Spent', icon: 'DollarSign' },
    { id: 'buyers', label: 'Buyers', icon: 'ShoppingCart' },
    { id: 'net', label: 'Net margin', icon: 'Percent' },
  ],
  scene: cialdiniScene,
  cheat: [
    'Reciprocity: give something useful first, with no hidden strings.',
    'Commitment: ask for a small step, then the next one. Never trick.',
    'Liking: similarity, genuine praise and working together.',
    'Check every gift: does it pay back its cost in margin?',
  ],
  steps: [
    {
      tag: 'PROBLEM',
      title: 'People say yes for reasons other than price',
      body: `Robert Cialdini's book Influence describes several principles that shape how people decide. Three are about relationships: **reciprocity** (we want to repay a favour), **commitment and consistency** (we like to act in line with what we already said or did) and **liking** (we say yes to people we like).\n\nThis lesson does not repeat social proof or scarcity, which have their own lessons. Used honestly, these three make buying easier. Used to corner people, they backfire.`,
      state: { flows: [fl(['a'], 1.5, 'msg'), fl(['b'], 1.5, 'msg'), fl(['c'], 1.5, 'msg')] },
    },
    {
      tag: 'TECHNIQUE',
      title: 'Reciprocity: give first, and make it useful',
      body: `A gift works when it is **useful**, **personal** and **without strings**. A checklist, a sample, a free consultation or a clear guide shows what working with you is like. If you attach an obligation, it stops being a gift.`,
      example: {
        label: 'Example script',
        text: `Before: "Sign up and get 5% off if you buy today."\n\nAfter: "Here is our 1-page guide to keeping drinks hot, free, no email needed. If you want to try the bottle, 30-day returns, no questions."`,
      },
      note: { label: 'Try it', text: 'List three things you know that a customer would pay a friend to explain. Give one away.' },
      state: { hl: 'recip', callout: { node: 'recip', text: 'Useful and no strings' }, flows: [fl(['a'], 2, 'msg')] },
    },
    {
      tag: 'EXAMPLE',
      title: 'Does the giveaway pay for itself?',
      body: `A gift is an investment, so check it. Cost of the gift, times the number given, against the margin on the sales it brings. The percentage who buy is a guess until you test it.`,
      example: {
        label: 'Worked example (illustrative; $39 price, $23 margin)',
        text: `200 samples at $2 each = $400.\n15% of 200 buy the full product: 200 × 0.15 = 30 buyers.\nMargin: 30 × $23 = $690.\nNet: $690 − $400 = $290.\n\nIf only 8% bought: 16 buyers × $23 = $368, which is $32 short of the $400 spent. Break-even is about 17.4 buyers, or 8.7%.`,
      },
      state: {
        hl: 'recip',
        calc: ['200 × $2 = $400', '200 × 15% = 30 buyers', '30 × $23 = $690', '$690 − $400 = $290 net'],
        counts: true,
        unit: 5,
        flows: [fl(['a'], 5, 'sale', [0.15])],
      },
      metrics: { cost: '$400', buyers: '30', net: '$290' },
    },
    {
      tag: 'TECHNIQUE',
      title: 'Commitment: start with a small, honest yes',
      body: `People who have taken a small step are more comfortable taking the next. The step should be easy, real and useful to them, such as a quiz, a saved list or a sample request. It is not a trap: they can stop at any point.\n\nHere is an illustrative comparison.`,
      example: {
        label: 'Worked example (illustrative rates)',
        text: `Direct ask: 1,000 visitors × 2% buy = 20 buyers.\n\nSmall step first: 1,000 × 30% take a 2-minute "which size?" quiz = 300.\n300 × 10% buy afterwards = 30 buyers.\n\nThe quiz also helps the person choose the right size, which means fewer returns.`,
      },
      note: { label: 'Key idea', text: 'Each step must be good for the customer on its own, even if they never go further.' },
      state: {
        hl: 'commit',
        calc: ['1,000 × 2% = 20 buyers', '1,000 × 30% = 300 quiz', '300 × 10% = 30 buyers'],
        flows: [fl(['b'], 2, 'lead')],
      },
      metrics: { buyers: '30' },
    },
    {
      tag: 'BEFORE/AFTER',
      title: 'Liking: be a person, not a pitch',
      body: `We like people who are similar to us, who treat us well, who mention something true about us and who work with us on a shared goal. You can show these honestly: write like a real person, say who is behind the brand, and answer questions as a helper.\n\nDo not fake common ground or invent compliments.`,
      example: {
        label: 'Before / after',
        text: `Before: "Dear valued customer, we are pleased to announce a new product line."\n\nAfter: "Hi Sam, you bought the 600 ml bottle in March and mentioned long train commutes. I built the new one for exactly that. Tell me what you think, I read every reply."`,
      },
      state: { hl: 'like', callout: { node: 'like', text: 'True and personal' }, flows: [fl(['c'], 2, 'msg')] },
    },
    {
      tag: 'PITFALL',
      title: 'When these principles turn into pressure',
      body: `- **Guilt gifts:** a "free" item with a hint that you now owe a purchase.\n- **Foot-in-the-door traps:** a free trial that is hard to cancel.\n- **Fake friendship:** scripted warmth, made-up shared hobbies.\n\nA simple test: if the person knew exactly why you did it, would they still feel fine about it? If not, redesign it.`,
      note: { label: 'Pitfall', text: 'People notice when a gift comes with a hook. The damage to trust costs more than the sale was worth.' },
      state: { hl: 'yes', callout: { node: 'yes', text: 'Free to say no' }, flows: [fl(['a'], 1, 'msg'), fl(['b'], 1, 'msg'), fl(['c'], 1, 'msg')] },
    },
  ],
}

const authority: Lesson = {
  slug: 'authority-and-unity',
  track: 'persuasion',
  title: 'Authority & Unity',
  minutes: 9,
  level: 'Intermediate',
  hook: 'People follow real expertise and people like them. Show both truthfully, and never borrow either.',
  learn: [
    { text: 'What authority and unity mean', step: 1 },
    { text: 'Which kinds of authority are real', step: 2 },
    { text: 'How to test whether authority lifts sales', step: 3 },
    { text: 'How to write "we" language people accept', step: 4 },
    { text: 'How fake authority and self-selection mislead', step: 5 },
  ],
  metrics: [
    { id: 'rateA', label: 'Version A rate', icon: 'Percent' },
    { id: 'rateB', label: 'Version B rate', icon: 'Percent' },
    { id: 'lift', label: 'Lift', icon: 'Divide' },
    { id: 'reorder', label: 'Reorders', icon: 'Repeat' },
  ],
  scene: authScene,
  cheat: [
    'Authority: real, relevant and checkable expertise.',
    'Unity: a shared identity, shown with "we", not faked.',
    'Test the effect with an A/B split, and beware small numbers.',
    'Never invent credentials, endorsements or communities.',
  ],
  steps: [
    {
      tag: 'PROBLEM',
      title: 'Whom do people follow?',
      body: `When people are unsure, they look for someone who knows more (**authority**) or someone who belongs to their group (**unity**). Cialdini named authority in his original list and later added unity: a shared identity, such as "we are runners" or "we are parents of toddlers".\n\nBoth only work if they are true. Fake versions are easy to spot and expensive to lose.`,
      state: { hl: 'buyer', flows: [fl(['l1', 'l3'], 2, 'view'), fl(['l2', 'l4'], 2, 'view')] },
    },
    {
      tag: 'TECHNIQUE',
      title: 'Authority you can show honestly',
      body: `Real authority comes from things a customer can check:\n\n- **Expertise:** your years or training, stated plainly and in the right field.\n- **Experience:** how many people you have actually helped, if you know the number.\n- **Independent proof:** a test, certificate or review by someone not paid by you, with the source.\n- **Clarity:** explaining a hard thing simply.`,
      example: {
        label: 'Before / after',
        text: `Before: "Experts love it."\n\nAfter: "Designed by Lena Ortiz, a materials engineer with 12 years in insulated containers. Her test notes are on the page."\n\n(Name and details are an example. Use only your own real ones.)`,
      },
      note: { label: 'Key idea', text: 'Authority must be relevant. A famous chef cannot vouch for a bank account.' },
      state: { hl: 'auth', callout: { node: 'auth', text: 'Checkable and relevant' }, flows: [fl(['l1', 'l3'], 2, 'view')] },
    },
    {
      tag: 'EXAMPLE',
      title: 'Test whether authority helps you',
      body: `Do not assume. Split visitors at random: half see the page as it is (A), half see it with a clear expert box (B). Compare the share who buy. Lift is the increase relative to A.`,
      example: {
        label: 'Worked example (illustrative)',
        text: `A: 1,000 visitors, 20 buy: 20 ÷ 1,000 = 2.0%.\nB: 1,000 visitors, 27 buy: 27 ÷ 1,000 = 2.7%.\nLift: (2.7 − 2.0) ÷ 2.0 = 0.35, or 35%.\n\nCaution: 7 extra buyers is a small gap and could be chance. Run it longer before you trust it.`,
      },
      note: { label: 'Pitfall', text: 'A big percentage lift on tiny numbers is often noise. Wait for more visitors before you decide.' },
      state: {
        hl: 'auth',
        calc: ['A: 20 ÷ 1,000 = 2.0%', 'B: 27 ÷ 1,000 = 2.7%', '(2.7 − 2.0) ÷ 2.0 = 35% lift'],
      },
      metrics: { rateA: '2.0%', rateB: '2.7%', lift: '35%' },
    },
    {
      tag: 'BEFORE/AFTER',
      title: 'Unity: say "we" when it is true',
      body: `Unity is about identity: who we are and who we are not. A brand can honestly share a group's values and problems: it serves them, belongs to them, or is made by someone like them. Keep it inclusive, never "us against them".\n\nA community can also keep customers close. Here is a rough picture, with a warning attached.`,
      example: {
        label: 'Before / after, then worked example (illustrative)',
        text: `Before: "Our customers are demanding professionals."\nAfter: "We are early risers too. Our bottles are made for the cold walk to the first train."\n\nCommunity: 800 buyers, 25% join = 200 members.\nMembers reorder 40%: 200 × 40% = 80. Others 20%: 600 × 20% = 120.\nTotal reorders: 80 + 120 = 200, which is 25% of 800.\nWith no community at 20% for everyone: 800 × 20% = 160. The gap: 200 − 160 = 40.`,
      },
      state: {
        hl: 'unity',
        calc: ['800 × 25% = 200 members', '200 × 40% = 80 reorders', '600 × 20% = 120 reorders', '200 vs 160: 40 more'],
        flows: [fl(['l2', 'l4'], 2, 'msg')],
      },
      metrics: { reorder: '200' },
    },
    {
      tag: 'PITFALL',
      title: 'Fake authority and self-selection',
      body: `Two traps:\n\n**Faked or borrowed authority.** A white coat in a stock photo, "doctor recommended" with no doctor, a made-up award or a made-up community. Customers and regulators treat this as deception, and in many places it breaks advertising rules.\n\n**Self-selection.** In the community example, members might reorder more because they already love the product, not because the community made them. So the "40 more reorders" is not proof of cause. Test it, for example by inviting a random half of buyers first.`,
      note: { label: 'Pitfall', text: 'Never claim an endorsement you were not given, or an authority you do not hold.' },
      state: { hl: 'trust', callout: { node: 'trust', text: 'Earned, not borrowed' } },
    },
  ],
}

const nudges: Lesson = {
  slug: 'loss-aversion-and-nudges',
  track: 'persuasion',
  title: 'Loss Aversion & Nudges',
  minutes: 9,
  level: 'Intermediate',
  hook: 'Every layout nudges people. Design the defaults, the effort and the reminders so the easy choice is a good one for them.',
  learn: [
    { text: 'A short recap of loss aversion', step: 1 },
    { text: 'What choice architecture is', step: 2 },
    { text: 'How a default shifts what people choose', step: 3 },
    { text: 'How ease and timing change behaviour', step: 4 },
    { text: 'How to tell a nudge from a dark pattern', step: 5 },
  ],
  metrics: [
    { id: 'opt', label: 'Choose the option', icon: 'CircleCheck' },
    { id: 'orders', label: 'Reorders', icon: 'Repeat' },
  ],
  scene: nudgeScene,
  cheat: [
    'Loss aversion: a loss feels bigger than an equal gain, so be exact and true.',
    'There is no neutral layout: someone always chooses the default.',
    'Set defaults that are good for the customer and easy to change.',
    'Make the helpful action easy and remind at the right moment.',
  ],
  steps: [
    {
      tag: 'PROBLEM',
      title: 'Recap: losses loom larger than gains',
      body: `Daniel Kahneman and Amos Tversky found that people feel a loss more strongly than an equal gain. Studies often put it at roughly two to one, but it varies by person and situation. The framing lesson covers this in depth, so here is the short version for marketers:\n\n- Be **true**: a deadline must be real, a "you will lose" must be real.\n- Be **specific**: "Your $10 credit expires Friday" is clearer than "hurry".\n\nThe rest of this lesson is about something wider: the setting in which people choose.`,
      state: { hl: 'person', flows: [fl(['h1', 'o1'], 2, 'view')] },
    },
    {
      tag: 'TECHNIQUE',
      title: 'Choice architecture: there is no neutral menu',
      body: `In their book Nudge, Richard Thaler and Cass Sunstein call the way options are presented **choice architecture**. A **nudge** is a change to it that steers people towards a better choice without banning options or changing the price.\n\nSomeone always decides the order, the pre-selected option, how many clicks each path takes and when the reminder arrives. Doing it with no thought is still a design.`,
      example: {
        label: 'Three levers',
        text: `Default: which option is already chosen.\nEase: how many steps the good action takes.\nTiming: when the reminder arrives (the day they need it, not when you want to send it).`,
      },
      note: { label: 'Key idea', text: 'A nudge helps people do what they already want to do. If they would not want it on reflection, it is not a nudge.' },
      state: { show: ['person', 'def', 'ease', 'remind', 'out'], hl: 'def', flows: [fl(['h1', 'o1'], 2, 'msg'), fl(['h2', 'o2'], 2, 'msg'), fl(['h3', 'o3'], 2, 'msg')] },
    },
    {
      tag: 'EXAMPLE',
      title: 'Defaults: most people keep what is chosen',
      body: `Many people go with the pre-selected option because it is easiest and seems recommended. Use this where the default is good for them and easy to change, for example "recycled packaging, no extra cost".\n\n(For marketing emails or paid add-ons, be careful: many places require an active opt-in, so check your local rules and see the next steps.)`,
      example: {
        label: 'Worked example (illustrative rates)',
        text: `1,000 orders.\nBox unticked, people must tick "recycled packaging": 15% do, so 1,000 × 15% = 150.\nBox ticked by default, people can untick: 70% keep it, so 1,000 × 70% = 700.\nSame option, same price, 700 − 150 = 550 more orders with it.`,
      },
      state: {
        hl: 'def',
        calc: ['unticked: 1,000 × 15% = 150', 'ticked: 1,000 × 70% = 700', '700 − 150 = 550 more'],
        counts: true,
        unit: 20,
        flows: [fl(['h1', 'o1'], 6, 'lead', [1, 0.7])],
        meters: { def: 0.7 },
      },
      metrics: { opt: '700' },
    },
    {
      tag: 'TECHNIQUE',
      title: 'Ease and timing: help at the moment of need',
      body: `People do not fail to reorder because they decided not to. They forget, or it feels like effort. Remove steps (a one-click reorder with saved details) and send a reminder when they are about to run out.`,
      example: {
        label: 'Worked example (illustrative; $23 margin per order)',
        text: `400 buyers. A reminder at day 25 (before the 30-day supply runs out): 8% reorder = 400 × 8% = 32.\nNo reminder: 3% reorder = 400 × 3% = 12.\nExtra orders: 32 − 12 = 20. Margin: 20 × $23 = $460.\n\nReminder text: "Your coffee blend runs out around Friday. Reorder in one click, or skip this month."`,
      },
      note: { label: 'Try it', text: 'Find the step in your checkout with the most drop-off and remove one field or one click.' },
      state: {
        hl: 'remind',
        calc: ['400 × 8% = 32 reorders', '400 × 3% = 12 reorders', '20 × $23 = $460 extra margin'],
        counts: true,
        unit: 4,
        flows: [fl(['h3', 'o3'], 5, 'sale', [0.08, 1])],
      },
      metrics: { orders: '32' },
    },
    {
      tag: 'PITFALL',
      title: 'Nudge or dark pattern? The reflection test',
      body: `The same tools can serve people or trap them. Ask: if the customer thought about it calmly, would they choose this? Can they change it as easily as it was set?\n\n- **Nudge:** recycled packaging pre-selected, with an obvious untick.\n- **Dark pattern:** a paid insurance add-on pre-ticked and buried in grey text, or a subscription that is one click to start and six to cancel.\n\nA few places restrict pre-ticked boxes and hard cancellations by law, and it differs by country, so check yours.`,
      example: {
        label: 'Before / after',
        text: `Before: "[x] Yes, add Premium Care for $9.99 a month" (pre-ticked, small grey text)\n\nAfter: "Add Premium Care for $9.99 a month? [ ] Yes   [ ] No thanks" (nothing pre-selected, price in the same size as the rest)`,
      },
      note: { label: 'Pitfall', text: 'A default that costs the customer money they did not clearly agree to is not a nudge. It is a trap.' },
      state: { hl: 'out', callout: { node: 'out', text: 'Would they pick it calmly?' } },
    },
  ],
}

const manip: Lesson = {
  slug: 'persuasion-vs-manipulation',
  track: 'persuasion',
  title: 'Persuasion vs Manipulation',
  minutes: 9,
  level: 'Intermediate',
  hook: 'The same technique can help a customer decide or trick them. Learn four questions that tell the difference, and why honesty wins on the numbers.',
  learn: [
    { text: 'The line between persuasion and manipulation', step: 1 },
    { text: 'Four questions to test any tactic', step: 2 },
    { text: 'How to replace a fake tactic with a true one', step: 3 },
    { text: 'Why manipulation loses over time', step: 4 },
    { text: 'How to apply the test to a cancel flow', step: 5 },
  ],
  metrics: [
    { id: 'orders', label: 'Orders kept', icon: 'ShoppingCart' },
    { id: 'margin', label: 'Margin', icon: 'DollarSign' },
  ],
  scene: manipScene,
  cheat: [
    'Persuasion: true information, free choice, good for them too.',
    'Manipulation: deceives, pressures or hides the real cost.',
    'Test: true? free to say no? good for them? OK if they saw how?',
    'Honest tactics usually win on refunds and repeat sales.',
  ],
  steps: [
    {
      tag: 'PROBLEM',
      title: 'Same technique, different intent',
      body: `Scarcity, urgency, social proof and emotion appear in good marketing and in bad. The tactic is not the problem: the **intent and truth** are.\n\n**Persuasion** helps a person reach a decision they would stand by, using true information and appeals that fit their goals. **Manipulation** gets the yes by deceiving, pressuring, or hiding what they would object to.\n\nThere is a grey area. A test helps.`,
      state: { hl: 'goal', flows: [fl(['a', 'b', 'c', 'd'], 1.5, 'msg')] },
    },
    {
      tag: 'TECHNIQUE',
      title: 'Four questions for any tactic',
      body: `1. **Truth:** is everything I say accurate, including what I imply?\n2. **Free choice:** is it as easy to say no (or cancel) as to say yes?\n3. **Benefit:** is this good for the person, not only for me?\n4. **Daylight:** would they still say yes if they saw exactly how and why I designed it?\n\nIf any answer is no, change the tactic.`,
      note: { label: 'Try it', text: 'Pick one tactic from your last campaign and answer the four questions out loud, as if the customer were in the room.' },
      state: { show: ['goal', 'truth', 'choice', 'benefit', 'trust'], hl: 'truth', flows: [fl(['a', 'b'], 2, 'view')] },
    },
    {
      tag: 'BEFORE/AFTER',
      title: 'Swap the fake for the true',
      body: `Most manipulative tactics have an honest cousin that works nearly as well.`,
      example: {
        label: 'Before / after',
        text: `Fake urgency\nBefore: a countdown timer that resets every time the page reloads.\nAfter: "The launch price ends Sunday at midnight, because the next batch costs more to make." (and it really ends)\n\nConfirmshaming\nBefore: "No thanks, I do not want to save money."\nAfter: "No thanks"\n\nHidden cost\nBefore: $39 shown, with $8 "handling" added at the last step.\nAfter: "$39 + $8 delivery" shown from the start.`,
      },
      note: { label: 'Key idea', text: 'If you need to hide or invent something for the tactic to work, it is manipulation.' },
      state: { hl: 'choice', callout: { node: 'choice', text: 'As easy to decline as to accept' }, flows: [fl(['b', 'c'], 2, 'msg')] },
    },
    {
      tag: 'EXAMPLE',
      title: 'Why the honest page earns more',
      body: `A pushy tactic often lifts first-day sales. Then refunds, complaints and lost repeat buyers arrive. Count the whole path, not only the first order.`,
      example: {
        label: 'Worked example (illustrative; $23 margin per order)',
        text: `1,000 visitors.\n\nHonest page: 5% buy = 50 sales. 4% refund: 50 × 4% = 2, so 48 kept. 25% reorder: 48 × 25% = 12. Orders kept: 48 + 12 = 60.\n\nPushy page: 6% buy = 60 sales. 25% refund: 60 × 25% = 15, so 45 kept. 20% reorder: 45 × 20% = 9. Orders kept: 45 + 9 = 54.\n\nMargin: 60 × $23 = $1,380 against 54 × $23 = $1,242. The honest page earns $138 more, and it also has far fewer complaints.`,
      },
      note: { label: 'Pitfall', text: 'These rates are made up to show the method. Measure your own refunds and reorders before you decide.' },
      state: {
        hl: 'benefit',
        calc: ['Honest: 50 − 2 + 12 = 60 kept', 'Pushy: 60 − 15 + 9 = 54 kept', '60 × $23 = $1,380', '54 × $23 = $1,242'],
        counts: true,
        unit: 5,
        flows: [fl(['c', 'd'], 4, 'sale', [0.05, 0.9])],
      },
      metrics: { orders: '60', margin: '$1,380' },
    },
    {
      tag: 'CASE',
      title: 'Case: the cancel button',
      body: `A small subscription box makes starting a plan one click. Cancelling takes a phone call during office hours. Churn looks low, so it feels like a win.\n\nRun the four questions: free choice fails (cancelling is much harder than joining), and daylight fails (the team would not want customers to know it was designed that way). Customers who feel trapped leave angry, dispute charges and tell others.\n\nLegal note: in some countries, making cancellation harder than sign-up is restricted. Check your local rules.`,
      example: {
        label: 'Redesign, in the customer\'s words',
        text: `"Cancel in two clicks, any time. If it is the price, you can pause for a month or switch to a smaller box. Or just leave, no hard feelings."\n\nThe offers are real, shown once, and the exit is always visible.`,
      },
      note: { label: 'Key idea', text: 'Making leaving easy makes joining feel safe. That is a persuasion advantage.' },
      state: { hl: 'trust', callout: { node: 'trust', text: 'Easy exit builds trust' }, flows: [fl(['d'], 2, 'msg')] },
    },
  ],
}

export const lessonsA: Lesson[] = [brand, plan, ethics, reciprocity, authority, nudges, manip]
