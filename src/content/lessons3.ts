import type { Lesson } from '../types'
import {
  budgetScene, emailScene, fl, formatScene, journeyScene, lightScene, pipeScene, priceScene, refScene, seoScene, storyScene,
} from './scenes'

/** Ten more lessons. All example numbers are illustrative. */

const journey: Lesson = {
  slug: 'customer-journey',
  track: 'fundamentals',
  title: 'The Customer Journey',
  minutes: 9,
  level: 'Beginner',
  hook: 'Nobody buys in one step. Map what a person thinks at each stage and answer it.',
  learn: [
    { text: 'The five stages of a journey', step: 1 },
    { text: 'What people need in awareness', step: 2 },
    { text: 'What people ask while comparing', step: 3 },
    { text: 'How to find where people drop out', step: 4 },
    { text: 'Why the journey is a loop', step: 5 },
  ],
  metrics: [
    { id: 'aware', label: 'Aware', icon: 'Eye' },
    { id: 'buy', label: 'Bought', icon: 'ShoppingCart' },
    { id: 'adv', label: 'Told a friend', icon: 'Heart' },
  ],
  scene: journeyScene,
  cheat: [
    'Stages: aware, consider, decide, buy, advocate.',
    'At each stage write the question in the customer\'s head, and answer it.',
    'Measure the drop between stages to find the biggest gap.',
    'Happy customers feed awareness for the next person.',
  ],
  steps: [
    {
      tag: 'PROBLEM',
      title: 'Buying is a journey, not a moment',
      body: `People pass through stages before they buy: they become **aware**, they **consider** options, they **decide**, they **buy**, and some **advocate**. Each stage has a different question in the customer's head, and you lose people at every one.`,
      example: {
        label: 'Example (illustrative)',
        text: `1,000 people see your bottle video. 300 look into it, 90 are close to deciding, 36 buy, and 7 tell a friend. The overall rate is 3.6%.`,
      },
      state: { counts: true, unit: 10, flows: [fl(['a', 'b', 'c', 'd'], 6, 'visit', [0.3, 0.3, 0.4, 0.2])] },
      metrics: { aware: '1,000', buy: '36', adv: '7' },
    },
    {
      tag: 'TECHNIQUE',
      title: 'Awareness: be seen by the right people',
      body: `In awareness the question is "is this for me?". The goal is not to sell: it is to be noticed by the target customer and to show you understand their problem.`,
      example: {
        label: 'Touchpoints for the bottle',
        text: `A 15-second video about cold coffee.\nA search result for "bottle that keeps coffee hot".\nA friend's photo with the bottle on a desk.`,
      },
      state: { show: ['aware', 'consider'], hl: 'aware', flows: [fl(['a'], 1.2, 'view')] },
    },
    {
      tag: 'TECHNIQUE',
      title: 'Consideration: answer the comparing questions',
      body: `Now the question is "is this better than the other options?". People look for comparisons, reviews, specifications and answers to what they are unsure about.`,
      example: {
        label: 'Content that helps',
        text: `A comparison table with two other bottles.\nReviews with real names.\nAn FAQ: "Does it leak? Does it fit a car cup holder?"`,
      },
      state: { show: ['aware', 'consider', 'decide'], hl: 'consider', flows: [fl(['a', 'b'], 1.2, 'view', [0.5, 0.5])] },
    },
    {
      tag: 'EXAMPLE',
      title: 'Decision and purchase: remove the doubts',
      body: `At the decision stage people worry about risk: price surprises, returns, delivery, "what if it is not as good?". Remove each doubt, and measure the drop between stages to see where to work first.`,
      example: {
        label: 'Worked example',
        text: `1,000 × 30% consider = 300\n300 × 30% reach a decision = 90\n90 × 40% buy = 36\n\nThe smallest share is at "decision". Add a 30-day refund and free delivery to the page, and watch that step first.`,
      },
      state: { hl: 'decide', calc: ['1,000 × 30% = 300', '300 × 30% = 90', '90 × 40% = 36 buyers'], counts: true, unit: 10, flows: [fl(['a', 'b', 'c'], 6, 'visit', [0.3, 0.3, 0.4])] },
      metrics: { buy: '36' },
    },
    {
      tag: 'TECHNIQUE',
      title: 'Advocacy: the journey is a loop',
      body: `After the purchase a happy customer can become someone else's awareness stage: through a review, a photo, a recommendation. Ask for it at the right moment, such as a week after delivery.`,
      example: {
        label: 'Worked example',
        text: `36 buyers × 20% tell a friend or leave a review = about 7 people.\nEach of those seeds the awareness of someone new, at no ad cost.`,
      },
      state: { hl: 'advocate', calc: ['36 × 20% ≈ 7 advocates'], flows: [fl(['a', 'b', 'c', 'd'], 5, 'sale', [0.3, 0.3, 0.4, 0.2])], counts: true, unit: 10 },
      metrics: { adv: '7' },
    },
  ],
}

const pricing: Lesson = {
  slug: 'pricing-basics',
  track: 'fundamentals',
  title: 'Pricing Basics',
  minutes: 10,
  level: 'Beginner',
  hook: 'Price is a signal and a lever. Find the price that earns the most profit, not just the most sales.',
  learn: [
    { text: 'The three anchors of a price', step: 2 },
    { text: 'How to compare prices by profit', step: 3 },
    { text: 'What good-better-best tiers do', step: 4 },
    { text: 'What a discount really costs', step: 5 },
  ],
  metrics: [
    { id: 'price', label: 'Price', icon: 'DollarSign' },
    { id: 'buyers', label: 'Buyers', icon: 'Users' },
    { id: 'profit', label: 'Profit', icon: 'Percent' },
  ],
  scene: priceScene,
  cheat: [
    'Floor = your cost. Ceiling = customer value. Alternatives = the reference.',
    'Compare prices by profit = (price − cost) × buyers.',
    'Tiers make a middle choice feel safe.',
    'Units needed after a discount = old profit per unit ÷ new profit per unit.',
  ],
  steps: [
    {
      tag: 'PROBLEM',
      title: 'Price is a signal and a lever',
      body: `A price tells people what to expect: a very low price can make them doubt quality, a very high one makes them ask for proof. It is also the strongest profit lever you have: a small change moves profit more than most ad changes.`,
      note: { label: 'Key idea', text: 'You are not choosing a number. You are choosing who buys, and what they expect.' },
      state: { show: ['cost', 'alt', 'value', 'price'], hl: 'price', flows: [fl(['l1'], 0.8, 'cash'), fl(['l2'], 0.8, 'msg'), fl(['l3'], 0.8, 'lead')] },
    },
    {
      tag: 'TECHNIQUE',
      title: 'Three anchors: cost, alternatives, value',
      body: `Your **cost** is the floor. The **alternatives** show what people compare you to. The **value** to the customer is the ceiling. The price sits between the floor and the ceiling, placed by how you want to be seen.`,
      example: {
        label: 'Worked example',
        text: `Cost to make and ship: $16 (floor).\nSupermarket flask $15, premium brand $59 (alternatives).\nValue: if the bottle replaces a $4 café coffee on 3 days a week, it saves $4 × 3 × 52 = $624 a year (ceiling for a heavy user).\n\nA price of $39 is above cost, well under the premium brand, and a small share of the value.`,
      },
      state: { show: ['cost', 'alt', 'value', 'price'], hl: 'price', flows: [fl(['l1'], 0.8, 'cash'), fl(['l2'], 0.8, 'msg'), fl(['l3'], 0.8, 'lead')] },
      metrics: { price: '$39' },
    },
    {
      tag: 'EXAMPLE',
      title: 'Test prices by profit, not by sales',
      body: `The price with the most buyers is rarely the price with the most profit. Estimate how many of 1,000 interested people buy at each price, and compare profit = (price − cost) × buyers.`,
      example: {
        label: 'Worked example (illustrative demand)',
        text: `$29: 500 buy × ($29 − $16) = $6,500\n$39: 350 buy × ($39 − $16) = $8,050\n$59: 150 buy × ($59 − $16) = $6,450\n\nThe middle price earns the most.`,
      },
      state: {
        hl: 'price',
        calc: ['$29: 500 × $13 = $6,500', '$39: 350 × $23 = $8,050', '$59: 150 × $43 = $6,450'],
        counts: true,
        unit: 10,
        flows: [fl(['l4'], 6, 'sale', [0.35])],
      },
      metrics: { price: '$39', buyers: '350', profit: '$8,050' },
    },
    {
      tag: 'TECHNIQUE',
      title: 'Good, better, best',
      body: `Offering three versions helps people choose and lets you serve different budgets. Many buyers pick the middle one because it feels like a safe choice. Make sure each step up has a clear extra benefit.`,
      example: {
        label: 'Example',
        text: `Basic $29: plain bottle.\nStandard $39: insulated, with a leak-proof lid.\nPremium $59: also a carry case and free engraving.`,
      },
      state: { show: ['cost', 'alt', 'value', 'price', 'buy'], hl: 'buy', flows: [fl(['l4'], 3, 'sale', [0.5])] },
    },
    {
      tag: 'PITFALL',
      title: 'Discounts cost more than they look',
      body: `A discount cuts the profit on every unit you sell, so you need many more sales to break even.`,
      example: {
        label: 'Worked example',
        text: `20% off $39 = $31.20.\nProfit per bottle falls from $23 to $31.20 − $16 = $15.20.\nUnits needed to earn the same profit: $23 ÷ $15.20 = 1.51, so 51% more sales just to stand still.`,
      },
      state: { hl: 'price', callout: { node: 'price', text: '20% off = 51% more sales' }, calc: ['$31.20 − $16 = $15.20', '$23 ÷ $15.20 = 1.51'] },
      metrics: { price: '$31.20' },
    },
  ],
}

const pipeline: Lesson = {
  slug: 'pipeline-math',
  track: 'selling',
  title: 'Pipeline Math',
  minutes: 9,
  level: 'Intermediate',
  hook: 'Work out how many leads you need for a target, then find the step that is holding the numbers down.',
  learn: [
    { text: 'The stages of a sales pipeline', step: 1 },
    { text: 'How to forecast forwards', step: 2 },
    { text: 'How to plan backwards from a target', step: 3 },
    { text: 'How to pick the step to improve', step: 4 },
    { text: 'How to keep a pipeline honest', step: 5 },
  ],
  metrics: [
    { id: 'leads', label: 'Leads', icon: 'Users' },
    { id: 'deals', label: 'Deals', icon: 'CircleCheck' },
    { id: 'rev', label: 'Revenue', icon: 'DollarSign' },
  ],
  scene: pipeScene,
  cheat: [
    'Pipeline: leads, meetings, proposals, deals, revenue.',
    'Forward: leads × each conversion rate × deal value.',
    'Backward: target ÷ deal value, then divide by each rate in turn.',
    'Improve the weakest step first.',
  ],
  steps: [
    {
      tag: 'PROBLEM',
      title: 'Revenue is the end of a pipeline',
      body: `Every sale passes through the same stages: someone becomes a **lead**, books a **meeting**, gets a **proposal**, and becomes a **deal**. Each step has a conversion rate, and the rates multiply.`,
      example: {
        label: 'Example (illustrative)',
        text: `200 leads × 10% meet = 20 meetings\n20 × 50% get a proposal = 10\n10 × 30% sign = 3 deals\n3 × $4,000 = $12,000 a month.`,
      },
      state: { counts: true, unit: 10, flows: [fl(['a', 'b', 'c', 'd'], 6, 'lead', [0.1, 0.5, 0.3, 1])] },
      metrics: { leads: '200', deals: '3', rev: '$12,000' },
    },
    {
      tag: 'EXAMPLE',
      title: 'Forward: what do these leads give you?',
      body: `Take what you have and multiply forward. This is the simplest forecast and it shows which steps you could push on.`,
      state: { hl: 'deal', calc: ['200 × 10% = 20 meetings', '20 × 50% = 10 proposals', '10 × 30% = 3 deals', '3 × $4,000 = $12,000'], flows: [fl(['a', 'b', 'c', 'd'], 3, 'lead', [0.1, 0.5, 0.3, 1])] },
      metrics: { leads: '200', deals: '3', rev: '$12,000' },
    },
    {
      tag: 'EXAMPLE',
      title: 'Backward: how many leads for a target?',
      body: `Start from the revenue you want and divide back through each step.`,
      example: {
        label: 'Worked example',
        text: `Target $20,000 ÷ $4,000 per deal = 5 deals.\n5 deals ÷ 30% = 17 proposals.\n17 ÷ 50% = 34 meetings.\n34 ÷ 10% = 340 leads.\n\nSo you need about 340 leads a month, not 200.`,
      },
      state: { hl: 'lead', calc: ['$20,000 ÷ $4,000 = 5 deals', '5 ÷ 30% = 17 proposals', '17 ÷ 50% = 34 meetings', '34 ÷ 10% = 340 leads'], counts: true, unit: 10, flows: [fl(['a', 'b', 'c', 'd'], 6, 'lead', [0.1, 0.5, 0.3, 1])] },
      metrics: { leads: '340', deals: '5', rev: '$20,000' },
    },
    {
      tag: 'EXAMPLE',
      title: 'Improve the weakest step',
      body: `Instead of finding 140 more leads, ask which step could improve cheaply. A better proposal could raise the win rate.`,
      example: {
        label: 'Worked example',
        text: `17 proposals × 30% = 5.1 deals = $20,400.\n17 proposals × 40% = 6.8 deals = $27,200.\n\n6.8 ÷ 5.1 = 1.33: a ten-point gain in one step adds 33% to revenue, with no extra leads.`,
      },
      note: { label: 'Key idea', text: 'Every step multiplies the result, so a gain at any step lifts the whole pipeline.' },
      state: { hl: 'prop', calc: ['17 × 30% = 5.1 deals = $20,400', '17 × 40% = 6.8 deals = $27,200', '+33%'], flows: [fl(['c', 'd'], 3, 'sale', [0.4, 1])] },
      metrics: { deals: '6.8', rev: '$27,200' },
    },
    {
      tag: 'PITFALL',
      title: 'Keep the pipeline honest',
      body: `A pipeline full of old, silent deals gives a false forecast. Give each stage a clear exit rule ("proposal sent", "budget confirmed"), set a next step with a date for every deal, and remove deals that have been quiet too long.`,
      note: { label: 'Try it', text: 'List your stages, write the one question that moves a deal to the next stage, and count how many deals have had no activity for 30 days.' },
      state: { hl: 'prop', callout: { node: 'prop', text: 'Next step + date' } },
    },
  ],
}

const seo: Lesson = {
  slug: 'seo-basics',
  track: 'online',
  title: 'SEO Basics',
  minutes: 9,
  level: 'Beginner',
  hook: 'Search brings people who are already looking. Learn how engines rank pages and how to earn the click.',
  learn: [
    { text: 'How a search engine finds and ranks pages', step: 1 },
    { text: 'What search intent is', step: 2 },
    { text: 'The on-page basics', step: 3 },
    { text: 'Why position is worth so many clicks', step: 4 },
    { text: 'Why SEO is slow, and what to avoid', step: 5 },
  ],
  metrics: [
    { id: 'searches', label: 'Searches / month', icon: 'Search' },
    { id: 'clicks', label: 'Clicks', icon: 'MousePointerClick' },
    { id: 'sales', label: 'Sales', icon: 'ShoppingCart' },
  ],
  scene: seoScene,
  cheat: [
    'Search engines crawl, index, then rank pages.',
    'Match the intent: learn, compare, buy, or find a site.',
    'Title tag: say what the page is, under about 60 characters.',
    'Clicks = searches × click-through rate. SEO takes months.',
  ],
  steps: [
    {
      tag: 'TECHNIQUE',
      title: 'Crawl, index, rank',
      body: `A search engine sends programs to **crawl** pages by following links, stores what it finds in an **index**, and when someone searches it **ranks** the pages it thinks best answer that query. Rankings use many signals; three that always matter are relevance to the query, how trusted the page is (other sites link to it), and how good the page is to use.`,
      state: { show: ['q', 'crawl', 'rank'], hl: 'rank', flows: [fl(['a', 'b'], 1.2, 'msg', [1, 1], true)] },
    },
    {
      tag: 'TECHNIQUE',
      title: 'Match the intent behind the words',
      body: `Every search has an intent: to **learn**, to **compare**, to **buy**, or to **find a place**. A page ranks and converts when it matches the intent.`,
      example: {
        label: 'Example',
        text: `"how to keep coffee hot": learn. An article fits.\n"best steel coffee bottle": compare. A comparison page fits.\n"buy steel coffee bottle": buy. A product page fits.`,
      },
      state: { show: ['q', 'crawl', 'rank', 'click'], hl: 'q', flows: [fl(['a', 'b', 'c'], 1.2, 'lead', [1, 1, 1])] },
    },
    {
      tag: 'BEFORE/AFTER',
      title: 'On-page basics',
      body: `Put the main topic in the **title** (what people see in results), in the main **heading**, and in plain words in the first paragraph. Use short readable URLs, describe images, and make the page fast.`,
      example: {
        label: 'Before / after',
        text: `Before, title: "Home | Keep Co"\nAfter, title: "Steel Coffee Bottle That Stays Hot 11 Hours | Keep" (50 characters)\n\nThe second says what the page is and gives a reason to click.`,
      },
      state: { hl: 'crawl', flows: [fl(['a', 'b', 'c'], 1.2, 'msg', [1, 1, 1], true)] },
    },
    {
      tag: 'EXAMPLE',
      title: 'Position is worth clicks',
      body: `Higher positions get far more clicks. The exact share varies by query and layout; these are illustrative numbers.`,
      example: {
        label: 'Worked example (illustrative)',
        text: `10,000 searches a month.\nPosition 1, 25% click: 2,500 clicks × 3% buy = 75 sales.\nPosition 5, 5% click: 500 clicks × 3% buy = 15 sales.\n\nFive times the sales from the same keyword.`,
      },
      state: { hl: 'click', calc: ['Position 1: 10,000 × 25% = 2,500 clicks', '2,500 × 3% = 75 sales', 'Position 5: 500 clicks → 15 sales'], counts: true, unit: 100, flows: [fl(['a', 'b', 'c', 'd'], 6, 'visit', [1, 1, 0.25, 0.03])] },
      metrics: { searches: '10,000', clicks: '2,500', sales: '75' },
    },
    {
      tag: 'PITFALL',
      title: 'SEO is slow, and shortcuts hurt',
      body: `New pages often take weeks or months to rank, so plan for patience and measure impressions and clicks in your search tools. Do not buy links, stuff a page with repeated keywords or copy other pages: search engines work against these, and visitors leave.`,
      note: { label: 'Try it', text: 'Write down five searches your customer would type, and which page of yours should answer each one.' },
      state: { hl: 'conv', callout: { node: 'conv', text: 'Write for people' } },
    },
  ],
}

const email: Lesson = {
  slug: 'email-and-lists',
  track: 'online',
  title: 'Email & Lists',
  minutes: 9,
  level: 'Beginner',
  hook: 'A list is an audience you own. Build it with permission and learn what one send is worth.',
  learn: [
    { text: 'Why a list beats borrowed audiences', step: 1 },
    { text: 'How to ask permission and welcome people', step: 2 },
    { text: 'How to write a subject line', step: 3 },
    { text: 'How to work out what a send earns', step: 4 },
    { text: 'Why relevance beats volume', step: 5 },
  ],
  metrics: [
    { id: 'list', label: 'List', icon: 'Users' },
    { id: 'orders', label: 'Orders', icon: 'ShoppingCart' },
    { id: 'rps', label: 'Revenue / subscriber', icon: 'DollarSign' },
  ],
  scene: emailScene,
  cheat: [
    'Ask permission, say what you will send, make unsubscribing easy.',
    'Send a welcome email straight away.',
    'Revenue per subscriber = orders × order value ÷ list size.',
    'Segment by interest. Remove people who never open.',
  ],
  steps: [
    {
      tag: 'PROBLEM',
      title: 'You own the list',
      body: `On social platforms a change to the algorithm can cut your reach overnight. An email list belongs to you: people gave you their address and asked to hear from you.`,
      state: { show: ['list', 'send'], hl: 'list', flows: [fl(['a'], 1.2, 'msg')] },
    },
    {
      tag: 'TECHNIQUE',
      title: 'Ask permission and send a welcome',
      body: `Say clearly what people will get and how often, use an unticked consent box where the law asks for it, and always include an easy unsubscribe link. Rules differ by country, so check them for where your readers live.\n\nSend a welcome email immediately: thank them, deliver what you promised, and say what comes next.`,
      example: {
        label: 'Example welcome email',
        text: `Subject: "Your planner is here (and what to expect)"\n\n> "Thanks for joining. Your planner is attached. Once a week I will send one short tip for cakes people remember. You can leave any time with one click."`,
      },
      state: { show: ['list', 'send', 'open'], hl: 'send', flows: [fl(['a', 'b'], 1.2, 'msg', [1, 0.7], true)] },
    },
    {
      tag: 'BEFORE/AFTER',
      title: 'Subject line and preview text',
      body: `The subject line decides whether the email is opened. Make it specific, say what is inside, and match what the email delivers.`,
      example: {
        label: 'Before / after',
        text: `Before: "Newsletter #14"\nAfter: "Still-hot coffee at 5 pm: 3 customer tests"\n\nPreview text continues the thought: "See the numbers and the one mistake to avoid."`,
      },
      state: { hl: 'open', counts: true, unit: 10, flows: [fl(['a', 'b'], 6, 'msg', [1, 0.5])] },
    },
    {
      tag: 'EXAMPLE',
      title: 'What does one send earn?',
      body: `Follow the list through each step and attach a value to what happens at the end.`,
      example: {
        label: 'Worked example (illustrative)',
        text: `2,000 subscribers × 40% open = 800\n800 × 15% click = 120\n120 × 10% buy = 12 orders\n12 × $39 = $468\n$468 ÷ 2,000 = $0.23 for each subscriber, for one send.`,
      },
      state: { hl: 'buy', calc: ['2,000 × 40% = 800 opens', '800 × 15% = 120 clicks', '120 × 10% = 12 orders', '12 × $39 = $468'], counts: true, unit: 10, flows: [fl(['a', 'b', 'c', 'd'], 6, 'sale', [1, 0.4, 0.15, 0.1])] },
      metrics: { list: '2,000', orders: '12', rps: '$0.23' },
    },
    {
      tag: 'PITFALL',
      title: 'Relevance beats volume',
      body: `Sending more to everyone eventually trains people to ignore you. Group subscribers by what they asked for or bought, send each group what fits, and every few months remove people who never open so your messages reach inboxes.`,
      example: {
        label: 'Example segments',
        text: `Bought a bottle: care tips and accessories.\nDownloaded the planner, never bought: a first-order offer.\nNot opened in 6 months: one last "still want these?" email, then remove.`,
      },
      state: { hl: 'list', callout: { node: 'list', text: 'Send what fits them' } },
    },
  ],
}

const story: Lesson = {
  slug: 'storytelling',
  track: 'persuasion',
  title: 'Storytelling That Sells',
  minutes: 8,
  level: 'Beginner',
  hook: 'Facts inform. A true story makes people care enough to remember and act.',
  learn: [
    { text: 'Why stories are remembered', step: 1 },
    { text: 'The five beats of a story', step: 2 },
    { text: 'Why the customer is the hero', step: 3 },
    { text: 'How to turn a feature list into a story', step: 4 },
    { text: 'Why every story must be true', step: 5 },
  ],
  metrics: [{ id: 'read', label: 'Still reading (illustrative)', icon: 'Eye' }],
  scene: storyScene,
  cheat: [
    'Beats: hero, want, obstacle, guide, result.',
    'The customer is the hero. You are the guide.',
    'Keep one person, one problem, one change.',
    'Never invent customers, quotes or numbers.',
  ],
  steps: [
    {
      tag: 'TECHNIQUE',
      title: 'Why stories work',
      body: `A story gives people a person to follow, a problem to care about and a reason to keep reading. Stories tend to be easier to remember than a list of facts, and they let a reader imagine themselves in the result.`,
      state: { counts: true, unit: 10, flows: [fl(['a', 'b', 'c', 'd'], 6, 'view', [0.9, 0.9, 0.9, 0.9])] },
      metrics: { read: '≈ 66%' },
    },
    {
      tag: 'TECHNIQUE',
      title: 'Five beats',
      body: `1. A **hero** (a person like your customer)\n2. who **wants** something\n3. but an **obstacle** is in the way,\n4. until a **guide** helps (that is you),\n5. and the **result** changes their day.\n\nShort stories need only a sentence or two for each beat.`,
      state: { hl: 'obs', flows: [fl(['a', 'b', 'c', 'd'], 2, 'msg', [1, 1, 1, 1])] },
    },
    {
      tag: 'TECHNIQUE',
      title: 'The customer is the hero',
      body: `Most weak brand stories are about the company. Strong ones are about the customer, with the brand as the guide: empathic about the problem and clear about the way out.`,
      example: {
        label: 'Before / after',
        text: `About us: "Founded in 2019, we are passionate about premium drinkware."\n\nAbout them: "You make coffee at 7, drink it cold at 10, and microwave it twice. We built a bottle so 3 pm tastes like 7."`,
      },
      state: { hl: 'hero', flows: [fl(['a', 'b'], 1.5, 'msg')] },
    },
    {
      tag: 'BEFORE/AFTER',
      title: 'From a feature list to a story',
      body: `A feature list is true but flat. The same facts inside a short story become something a reader pictures.`,
      example: {
        label: 'Before / after (example customer, shared with permission)',
        text: `Before: "Double-wall steel. 600 ml. Leak-proof lid."\n\nAfter: "Sam used to give up on her coffee by ten. She swapped to the Keep bottle in March. Now her 3 pm cup is as hot as her first, and she has stopped buying a second one."`,
      },
      state: { hl: 'guide', counts: true, unit: 10, flows: [fl(['a', 'b', 'c', 'd'], 6, 'view', [0.95, 0.9, 0.95, 0.95])] },
      metrics: { read: '≈ 73%' },
    },
    {
      tag: 'PITFALL',
      title: 'Every story must be true',
      body: `Never invent customers, quotes or results. Ask real customers for permission before you use their story, check the numbers, and say when an example is an illustration. Trust is built over years and lost with one made-up review.`,
      state: { hl: 'win', callout: { node: 'win', text: 'True, and with permission' } },
    },
  ],
}

const referral: Lesson = {
  slug: 'referral-loops',
  track: 'promotion',
  title: 'Viral Loops & Referrals',
  minutes: 10,
  level: 'Intermediate',
  hook: 'Learn the one number that tells you whether your users can bring in the next users.',
  learn: [
    { text: 'What a referral loop is', step: 1 },
    { text: 'Why rewards work best for both sides', step: 2 },
    { text: 'How to compute the viral coefficient', step: 3 },
    { text: 'How to add up total reach', step: 4 },
    { text: 'How to raise k without losing money', step: 5 },
  ],
  metrics: [
    { id: 'users', label: 'Starting users', icon: 'Users' },
    { id: 'k', label: 'Viral coefficient k', icon: 'Divide' },
    { id: 'total', label: 'Total reach', icon: 'Globe' },
  ],
  scene: refScene,
  cheat: [
    'k = invites per user × share of invites that join.',
    'Total reach = starting users ÷ (1 − k), when k is below 1.',
    'Reward both sides, and make sharing take one click.',
    'Check the reward against your margin on the first order.',
  ],
  steps: [
    {
      tag: 'PROBLEM',
      title: 'Growth that feeds itself',
      body: `In a referral loop, customers invite friends, friends join and buy, and a reward closes the loop and encourages the next invite. Each turn of the loop is customers you did not pay to reach.`,
      state: { counts: true, unit: 1, flows: [fl(['l1', 'l2', 'l3', 'l4', 'l5'], 3, 'lead', [1, 0.4, 0.5, 1, 1])] },
    },
    {
      tag: 'TECHNIQUE',
      title: 'Reward both sides',
      body: `A reward for the person who invites and for the friend who joins feels fair and gives the friend a reason to say yes. Dropbox's well-known programme worked this way, giving extra storage to both people.`,
      example: {
        label: 'Example',
        text: `"Give a friend $10 off their first order. When they buy, you get $10 too."\n\nThe message to the friend is a gift, not a request.`,
      },
      state: { hl: 'reward', flows: [fl(['l3', 'l4', 'l5'], 2, 'cash')] },
    },
    {
      tag: 'EXAMPLE',
      title: 'The viral coefficient',
      body: `**k** is how many new users each user brings in: the number of invites each sends, multiplied by the share of invites that become users.`,
      example: {
        label: 'Worked example',
        text: `100 users × 4 invites = 400 invites.\n400 × 15% join = 60 new users.\nk = 60 ÷ 100 = 0.6.`,
      },
      state: { hl: 'invite', calc: ['100 × 4 = 400 invites', '400 × 15% = 60 new users', 'k = 60 ÷ 100 = 0.6'], counts: true, unit: 1, flows: [fl(['l1', 'l2'], 4, 'lead', [1, 0.15])] },
      metrics: { users: '100', k: '0.6' },
    },
    {
      tag: 'EXAMPLE',
      title: 'Add up the waves',
      body: `The 60 new users also invite friends, who invite more. Each wave is k times the last. When k is below 1 the waves shrink and the total is finite.`,
      example: {
        label: 'Worked example',
        text: `100 + 60 + 36 + 21.6 + … = 100 ÷ (1 − 0.6) = 250 users.\n\nWith k = 0.8 the same 100 users reach 100 ÷ 0.2 = 500. With k at 1 or above, the loop keeps growing without more spend (in practice it is hard to stay there).`,
      },
      state: { hl: 'friend', calc: ['100 + 60 + 36 + 21.6 + … = 250', '100 ÷ (1 − 0.6) = 250', 'k = 0.8 → 500'], flows: [fl(['l1', 'l2', 'l3'], 3, 'lead', [1, 0.6, 0.6])] },
      metrics: { total: '250' },
    },
    {
      tag: 'PITFALL',
      title: 'Raise k, but check the reward',
      body: `You can raise k by making sharing a single tap, asking right after a good moment (a delivery, a win), and writing a message people are happy to send. But a reward is a cost.`,
      example: {
        label: 'Worked example',
        text: `The bottle earns $23 margin on a $39 order.\nRewards of $10 + $10 = $20.\n$23 − $20 = $3 left on the first order.\n\nStill positive, and the friend may buy again, but a $15 reward would lose money.`,
      },
      state: { hl: 'reward', callout: { node: 'reward', text: '$23 margin − $20 rewards = $3' }, calc: ['$23 − $20 = $3 on the first order'] },
    },
  ],
}

const formats: Lesson = {
  slug: 'script-formats',
  track: 'script',
  title: 'Script Formats: Ads, UGC, Explainers, Stories',
  minutes: 10,
  level: 'Beginner',
  hook: 'The same product needs a different script depending on the goal. Pick the format first.',
  learn: [
    { text: 'How to pick a format from the goal', step: 1 },
    { text: 'How a short ad is built', step: 2 },
    { text: 'How creator-style videos work', step: 3 },
    { text: 'How an explainer is organised', step: 4 },
    { text: 'How to get a good customer story', step: 5 },
  ],
  metrics: [
    { id: 'len', label: 'Length', icon: 'Clock' },
    { id: 'words', label: 'Word budget', icon: 'Type' },
  ],
  scene: formatScene,
  cheat: [
    'Ad: hook, benefit, proof, action in 15 to 30 seconds.',
    'Creator style: first person, product in use, say if it is paid or gifted.',
    'Explainer: problem, how it works, result in 60 to 90 seconds.',
    'Speaking pace is about 2.5 words a second.',
  ],
  steps: [
    {
      tag: 'PROBLEM',
      title: 'Pick the format for the goal',
      body: `A video that tries to do everything does nothing well. Decide what the viewer should do, then choose the format that does that job best: a **short ad** to get attention, a **creator-style** video for trust, an **explainer** for something that needs showing, a **customer story** for proof.`,
      state: {
        hl: 'goal',
        flows: [fl(['g1', 'o1'], 1.2, 'msg'), fl(['g2', 'o2'], 1.2, 'lead'), fl(['g3', 'o3'], 1.2, 'view'), fl(['g4', 'o4'], 1.2, 'sale')],
      },
    },
    {
      tag: 'EXAMPLE',
      title: 'Short ad: hook, benefit, proof, action',
      body: `A short ad is 15 to 30 seconds, so every line has a job. At 2.5 words a second, 15 seconds is about 38 words.`,
      example: {
        label: '15-second script (about 38 words)',
        text: `0-3 s: "Coffee cold by ten?"\n3-8 s: "The Keep bottle holds heat for eleven hours."\n8-12 s: "Tested: 91 degrees in, 74 out."\n12-15 s: "Get yours this week."`,
      },
      state: { show: ['goal', 'ad', 'out'], hl: 'ad', flows: [fl(['g1', 'o1'], 1.6, 'msg')] },
      metrics: { len: '15 s', words: '≈ 38' },
    },
    {
      tag: 'TECHNIQUE',
      title: 'Creator style: talk like a person',
      body: `Creator-style (user-generated) videos look like a friend talking to the camera: first person, a real setting, the product in use. They feel less like an ad and build trust.\n\nIf you paid the creator or gave them the product, say so clearly, as advertising rules in many countries require.`,
      example: {
        label: 'Example opening',
        text: `> "I used to give up on my coffee by ten. A friend sent me this bottle and I did not believe the eleven hours, so I tested it."\n\nThen show the test, and say how it ended.`,
      },
      state: { show: ['goal', 'ugc', 'out'], hl: 'ugc', flows: [fl(['g2', 'o2'], 1.6, 'lead')] },
      metrics: { len: '30 to 45 s', words: '75 to 112' },
    },
    {
      tag: 'TECHNIQUE',
      title: 'Explainer: problem, how it works, result',
      body: `An explainer runs 60 to 90 seconds, which is about 150 to 225 words. Spend the first third on the problem, the middle on how the product solves it step by step, and the last third on the result and a single action.`,
      example: {
        label: 'Structure for the bottle',
        text: `Problem (20 s): why coffee goes cold.\nHow it works (40 s): the two walls and the vacuum between them, shown as a cut-away.\nResult (20 s): what 11 hours looks like, and where to buy.`,
      },
      state: { show: ['goal', 'exp', 'out'], hl: 'exp', calc: ['60 s × 2.5 = 150 words', '90 s × 2.5 = 225 words'], flows: [fl(['g3', 'o3'], 1.6, 'view')] },
      metrics: { len: '60 to 90 s', words: '150 to 225' },
    },
    {
      tag: 'TECHNIQUE',
      title: 'Customer story: ask for a good one',
      body: `A customer story is proof from a real person. Ask open questions and let them talk:\n\n- "What was it like before?"\n- "What made you try it?"\n- "What changed, and can you give a number?"\n\nGet written permission to use their words and image.`,
      state: { show: ['goal', 'story', 'out'], hl: 'story', flows: [fl(['g4', 'o4'], 1.6, 'sale')] },
      metrics: { len: '45 to 60 s', words: '112 to 150' },
    },
  ],
}

const lighting: Lesson = {
  slug: 'lighting-basics',
  track: 'production',
  title: 'Lighting: Key, Fill and Back',
  minutes: 9,
  level: 'Beginner',
  hook: 'Good light is shape and direction. Three lights, or one window and a white card, are enough.',
  learn: [
    { text: 'What the key light does', step: 1 },
    { text: 'How fill sets the contrast', step: 2 },
    { text: 'Why a back light helps', step: 3 },
    { text: 'The difference between soft and hard light', step: 4 },
    { text: 'The most common lighting mistakes', step: 5 },
  ],
  metrics: [{ id: 'ratio', label: 'Key to fill ratio', icon: 'Scale' }],
  scene: lightScene,
  cheat: [
    'Key: main light, about 45 degrees to the side and a little above eye level.',
    'Fill: softer, from the other side. A 2:1 ratio means fill is half the key.',
    'Back light: behind and above, separates the subject from the background.',
    'Bigger and closer sources are softer. Match colour temperature.',
  ],
  steps: [
    {
      tag: 'TECHNIQUE',
      title: 'Key light: one main source',
      body: `The key light is the main light and sets the look. Put it about 45 degrees to one side of the camera and a little above eye level, so shadows fall across the face and give it shape. A large window works well.`,
      state: { show: ['key', 'subj', 'cam'], hl: 'key', flows: [fl(['a'], 1.4, 'lead'), fl(['d'], 1, 'view')] },
    },
    {
      tag: 'TECHNIQUE',
      title: 'Fill: set how dark the shadows are',
      body: `The fill light or a white reflector on the other side lifts the shadows. A **2:1 ratio** means the key is twice as bright as the fill (a difference of one stop): a soft, natural look. Higher ratios look more dramatic.`,
      example: {
        label: 'Cheap version',
        text: `Window as key, a white foam board as fill on the other side. Move the board closer for lighter shadows, and further for darker ones.`,
      },
      state: { show: ['key', 'fill', 'subj', 'cam'], hl: 'fill', flows: [fl(['a'], 1.4, 'lead'), fl(['b'], 0.8, 'msg'), fl(['d'], 1, 'view')] },
      metrics: { ratio: '2:1' },
    },
    {
      tag: 'TECHNIQUE',
      title: 'Back light: separate subject and background',
      body: `A light behind and above the subject draws a thin bright edge around the hair and shoulders. It lifts the subject off the background and gives depth. Keep it subtle, and keep it out of the lens.`,
      state: { hl: 'back', flows: [fl(['a'], 1.4, 'lead'), fl(['b'], 0.8, 'msg'), fl(['c'], 1, 'sale'), fl(['d'], 1, 'view')] },
      metrics: { ratio: '2:1' },
    },
    {
      tag: 'TECHNIQUE',
      title: 'Soft or hard',
      body: `Light is **soft** when the source is large compared with the subject and close to it: shadows fade gently, skin looks smooth. It is **hard** when the source is small or far away: sharp shadows, strong drama.\n\nA lamp pointed through a white sheet or a diffusion panel becomes a larger, softer source.`,
      example: {
        label: 'Example',
        text: `Interview or product ad: soft, large source, close.\nA tense scene or a gritty look: hard, small source, further away.`,
      },
      state: { hl: 'key', flows: [fl(['a'], 2, 'lead'), fl(['d'], 1, 'view')] },
    },
    {
      tag: 'PITFALL',
      title: 'Mixed colours and bright windows',
      body: `Daylight is cool (around 5600 K) and warm household bulbs are around 2700 to 3200 K. Mixing them gives orange on one side of the face and blue on the other. Turn off the room lights when you use a window, or buy bulbs that match.\n\nDo not put the subject with a bright window behind them: the camera will expose for the window and they will turn into a silhouette.`,
      note: { label: 'Try it', text: 'Film the same person facing a window, then with their back to it, and compare the faces.' },
      state: { hl: 'subj', callout: { node: 'subj', text: 'Face the window' } },
    },
  ],
}

const budget: Lesson = {
  slug: 'production-budget',
  track: 'big',
  title: 'The Production Budget',
  minutes: 10,
  level: 'Intermediate',
  hook: 'Fit the idea to the money before you shoot, keep a reserve, and know where you can cut.',
  learn: [
    { text: 'Why the idea must fit the budget', step: 1 },
    { text: 'The buckets of a production budget', step: 2 },
    { text: 'How a $5,000 spot splits up', step: 3 },
    { text: 'How to get quotes and keep a reserve', step: 4 },
    { text: 'How to cut 20% without ruining the film', step: 5 },
  ],
  metrics: [
    { id: 'total', label: 'Total budget', icon: 'DollarSign' },
    { id: 'crew', label: 'Crew share', icon: 'Percent' },
  ],
  scene: budgetScene,
  cheat: [
    'Buckets: crew, gear and locations, talent, post-production, contingency.',
    'Keep about 10% in reserve.',
    'Get written quotes from two or three suppliers.',
    'Cut by simplifying the idea, not by cutting sound or planning.',
  ],
  steps: [
    {
      tag: 'PROBLEM',
      title: 'Fit the idea to the money',
      body: `A script with five locations and a crowd scene costs far more than one with a single room. Decide the budget before the concept is final, and let it shape the idea: the best small-budget films use what they can afford, well.`,
      state: { hl: 'total', flows: [fl(['a'], 1, 'cash'), fl(['b'], 1, 'cash'), fl(['c'], 1, 'cash'), fl(['d'], 1, 'cash')] },
      metrics: { total: '$5,000' },
    },
    {
      tag: 'TECHNIQUE',
      title: 'The buckets',
      body: `- **Crew**: the people and the days they work\n- **Gear and locations**: cameras, lights, sound, permits, hire fees\n- **Talent**: actors or presenters, and usage fees\n- **Post-production**: editing, music licence, colour, subtitles\n- **Contingency**: a reserve for what you did not predict`,
      state: { hl: 'crew', flows: [fl(['a'], 1.2, 'cash'), fl(['b'], 1.2, 'cash'), fl(['c'], 1.2, 'cash'), fl(['d'], 1.2, 'cash')] },
    },
    {
      tag: 'EXAMPLE',
      title: 'A $5,000 spot',
      body: `Here is one way to split the money for a 60-second product film. The shares vary a lot between projects.`,
      example: {
        label: 'Worked example',
        text: `Crew 40% = $2,000\nGear and locations 20% = $1,000\nTalent 10% = $500\nPost-production 20% = $1,000\nContingency 10% = $500\n\n$2,000 + $1,000 + $500 + $1,000 + $500 = $5,000.`,
      },
      state: { calc: ['40% crew = $2,000', '20% gear + places = $1,000', '10% talent = $500', '20% post = $1,000', '10% reserve = $500'], meters: { crew: 0.4, gear: 0.2, talent: 0.1, post: 0.2 }, flows: [fl(['a'], 1.6, 'cash'), fl(['b'], 0.8, 'cash'), fl(['c'], 0.4, 'cash'), fl(['d'], 0.8, 'cash')] },
      metrics: { total: '$5,000', crew: '40%' },
    },
    {
      tag: 'TECHNIQUE',
      title: 'Get quotes, keep a reserve',
      body: `Ask two or three suppliers for written quotes that say what is included: days, hours, equipment, usage rights, number of revisions. Prices that look the same can include very different things.\n\nAlways keep about 10% unallocated. Something will cost more: a longer day, a replacement lens, a reshoot of one shot.`,
      state: { hl: 'gear', flows: [fl(['b'], 1.4, 'cash', [1], true)] },
    },
    {
      tag: 'EXAMPLE',
      title: 'Cut 20% without ruining it',
      body: `When the budget drops, cut the things that do not carry the film. Keep planning and sound, which protect everything else.`,
      example: {
        label: 'Worked example',
        text: `20% of $5,000 = $1,000.\nOne fewer crew member: −$400.\nShoot in one location instead of two: −$200.\nUse your own camera kit instead of renting: −$300.\nA simpler music licence: −$100.\n\n$400 + $200 + $300 + $100 = $1,000.`,
      },
      state: { calc: ['−$400 crew', '−$200 location', '−$300 gear', '−$100 music', '= −$1,000 (20%)'], hl: 'total', flows: [fl(['a'], 1, 'cash'), fl(['b'], 0.6, 'cash'), fl(['d'], 0.6, 'cash')] },
      metrics: { total: '$4,000' },
    },
  ],
}

export const moreLessons2: Lesson[] = [journey, pricing, pipeline, seo, email, story, referral, formats, lighting, budget]
