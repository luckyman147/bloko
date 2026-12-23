import type { Lesson, SceneDef } from '../types'
import { chain5, fl } from './scenes'

/** Two fundamentals lessons. All example numbers are illustrative. */

/* ---------- scenes ---------- */

const personaScene: SceneDef = chain5('buyer-personas-flow', [
  ['evid', 'Evidence', 'talk, tickets, data', 'Search'],
  ['pat', 'Patterns', 'what repeats', 'Eye'],
  ['pers', 'Persona', 'one page', 'User'],
  ['copy', 'Copy', 'their words', 'Type'],
  ['chan', 'Channels', 'where they look', 'Megaphone'],
])

const segModelScene: SceneDef = {
  id: 'segmentation-models-flow',
  h: 350,
  nodes: [
    { id: 'mkt', x: 140, y: 95, label: 'Market', sub: 'everyone nearby', icon: 'Globe', tone: 'blue', crowd: true },
    { id: 'split', x: 400, y: 95, label: 'Split', sub: 'pick a model', icon: 'Divide', tone: 'violet' },
    { id: 'test', x: 660, y: 95, label: 'Test', sub: 'five checks', icon: 'ClipboardCheck', tone: 'yellow' },
    { id: 'size', x: 660, y: 245, label: 'Size', sub: 'simple arithmetic', icon: 'DollarSign', tone: 'coral' },
    { id: 'pick', x: 400, y: 245, label: 'Target', sub: 'start with one', icon: 'Target', tone: 'mint' },
  ],
  links: [
    { id: 'a', from: 'mkt', to: 'split' },
    { id: 'b', from: 'split', to: 'test' },
    { id: 'c', from: 'test', to: 'size' },
    { id: 'd', from: 'size', to: 'pick' },
  ],
}

/* ---------- 1. buyer personas ---------- */

const personas: Lesson = {
  slug: 'buyer-personas',
  track: 'fundamentals',
  title: 'Buyer Personas',
  minutes: 10,
  level: 'Beginner',
  hook: 'A persona is a short, evidence-based picture of one kind of buyer. Done well, it tells you what to say and where to say it.',
  learn: [
    { text: 'What a persona is, and what it is not', step: 1 },
    { text: 'How to build one from real evidence', step: 2 },
    { text: 'The fields that matter, with a worked example', step: 3 },
    { text: 'Jobs-to-be-done, negative personas and B2B', step: 4 },
    { text: 'How to use a persona, and the stereotype trap', step: 5 },
  ],
  metrics: [
    { id: 'src', label: 'Evidence sources', icon: 'Library' },
    { id: 'quotes', label: 'Customer quotes', icon: 'Users' },
    { id: 'pers', label: 'Personas', icon: 'User' },
  ],
  scene: personaScene,
  cheat: [
    'A persona is a summary of patterns in real customers, not a made-up character.',
    'Build it from at least five conversations plus tickets, reviews and data.',
    'Fields that matter: goal, trigger, pains, objections, where they look, who decides, their words.',
    'Write the job they hire your product to do, not only who they are.',
    'Name a negative persona: the person you are not trying to win.',
    'Check every persona claim against evidence. Stereotypes are not evidence.',
  ],
  steps: [
    {
      tag: 'PROBLEM',
      title: 'A persona is a summary of patterns, not a character',
      body: `A **buyer persona** is a short description of one type of customer, built from what real customers said and did. Its job is simple: help everyone on the team make the same decision about words, offers and channels.

It is **not** a stock photo with a name and a hobby list. "Marketing Mia, 32, loves yoga and lattes" tells you nothing about why she buys.

A useful persona answers one question: what would this person need to hear to say yes?`,
      example: {
        label: 'Example (illustrative)',
        text: `A bakery says "our customer is a woman aged 25 to 45". That is a demographic, and it does not help write a single sign. The persona "office organiser who must feed 12 people by Friday and cannot get it wrong" does.`,
      },
      note: { label: 'Key idea', text: 'Describe motivation and situation first. Age and gender rarely explain a purchase.' },
      state: { hl: 'pers', flows: [fl(['a'], 2, 'view', [0.9]), fl(['b'], 1.5, 'msg')] },
    },
    {
      tag: 'TECHNIQUE',
      title: 'Build it from evidence you already have',
      body: `Start with what is near you. Each source shows a different side of the buyer.

- **Interviews:** five to eight short calls with recent customers. Ask what happened before they bought.
- **Support tickets and chats:** the exact questions and complaints.
- **Reviews:** yours and your competitors', for words and disappointments.
- **Sales calls and emails:** objections and the questions asked before a yes.
- **Analytics:** which pages, searches and sources the buyers used.

Highlight phrases that repeat. A pattern is something you hear **three or more times**.`,
      example: {
        label: 'Worked example (illustrative)',
        text: `Sources: 6 interviews, 40 support tickets, 25 reviews, 10 sales emails.\nIn 11 of the 40 tickets: "Can you deliver by Thursday?"\nIn 9 of the 25 reviews: "Arrived on time for our meeting."\n\nPattern: timing matters more than price for this group.`,
      },
      state: {
        hl: 'evid',
        calc: ['6 interviews + 40 tickets', '+ 25 reviews + 10 emails', '= 4 sources, 81 pieces of evidence'],
        flows: [fl(['a'], 2, 'msg'), fl(['b'], 1.2, 'lead', [0.5])],
      },
      metrics: { src: '4', quotes: '81' },
    },
    {
      tag: 'EXAMPLE',
      title: 'The fields that matter, in one page',
      body: `Keep the persona to a page. Use these fields and cut the rest.

- **Goal:** what they are trying to get done.
- **Trigger:** the event that makes them start looking.
- **Pains:** what is hard or risky today.
- **Objections:** reasons they might not choose you.
- **Where they look:** places they search and ask.
- **Who decides:** who uses it, who pays, who can veto.
- **Their words:** phrases copied from real quotes.`,
      example: {
        label: 'Short persona (illustrative): the office organiser',
        text: `Goal: feed 12 colleagues on Friday without fuss.\nTrigger: a client visit was just added to the calendar.\nPains: late delivery, forgotten allergies, no invoice.\nObjections: "Is it too expensive for a lunch?"\nWhere they look: Google Maps search, a colleague's tip.\nWho decides: she picks, the manager approves above $150.\nTheir words: "order by Wednesday", "something for everyone".`,
      },
      state: { hl: 'pers', flows: [fl(['b'], 1.5, 'msg'), fl(['c'], 2, 'lead', [0.6])] },
    },
    {
      tag: 'TECHNIQUE',
      title: 'Jobs, negative personas and B2B',
      body: `**Jobs-to-be-done:** people "hire" a product to make progress. Write it as: *When [situation], I want to [motivation], so I can [outcome].* The job often matters more than the person.

**Negative persona:** the buyer you should not chase, for example a bargain hunter who will never pay your price or someone who needs a feature you will not build. It stops you wasting ads.

**B2B:** there are several people. Write a persona for the **user**, the **buyer** who holds the budget, and any **blocker** such as IT or legal. Each has different goals and objections.`,
      example: {
        label: 'Job statement (illustrative)',
        text: `When a client visit is added to my calendar, I want food ordered in two minutes, so I look organised and do not spend my morning on it.\n\nNegative persona: the person who only wants the cheapest sandwich platter and compares five prices.`,
      },
      note: { label: 'B2B tip', text: 'If the user and the buyer are different people, your page must speak to both.' },
      state: { hl: 'pat', callout: { node: 'pat', text: 'Job, not just person' }, flows: [fl(['a'], 1.5, 'view'), fl(['b'], 1.5, 'msg')] },
    },
    {
      tag: 'PITFALL',
      title: 'Use it in copy and channels, and avoid stereotypes',
      body: `Put the persona to work. Open the copy with the **trigger**. Use **their words** in headlines. Answer the top **objection** near the button. Pick channels from **where they look**, not from where you are comfortable.

The pitfall is inventing a persona from stereotypes, such as "young people use TikTok". If you cannot point to a quote, a ticket or a data point behind a line, mark it as a guess and test it.`,
      example: {
        label: 'Before and after',
        text: `Before: "Delicious catering for every occasion."\nAfter: "Lunch for 12, ordered by Wednesday, with an invoice and every allergy labelled."\n\nThe second line uses the trigger, the pains and her own words.`,
      },
      note: { label: 'Try it', text: 'Mark each line of your persona as Evidence or Guess. Turn every Guess into a question for your next customer call.' },
      state: {
        hl: 'chan',
        callout: { node: 'chan', text: 'Go where they look' },
        flows: [fl(['c'], 1.5, 'msg'), fl(['d'], 2, 'sale', [0.7])],
      },
      metrics: { pers: '1' },
    },
  ],
}

/* ---------- 2. segmentation models ---------- */

const segModels: Lesson = {
  slug: 'segmentation-models',
  track: 'fundamentals',
  title: 'Segmentation Models',
  minutes: 11,
  level: 'Intermediate',
  hook: 'There are many ways to split a market. Learn the main models, test each segment, and size it with simple arithmetic.',
  learn: [
    { text: 'The main segmentation models', step: 1 },
    { text: 'B2B firmographics and needs-based splits', step: 2 },
    { text: 'RFM scoring with a small table', step: 3 },
    { text: 'Five tests for a segment worth targeting', step: 4 },
    { text: 'How to size a segment, and the tiny segment trap', step: 5 },
  ],
  metrics: [
    { id: 'score', label: 'RFM score', icon: 'Star' },
    { id: 'seg', label: 'Segment size', icon: 'Users' },
    { id: 'rev', label: 'Yearly revenue', icon: 'DollarSign' },
  ],
  scene: segModelScene,
  cheat: [
    'Models: demographic, geographic, psychographic, behavioural, needs-based, firmographic.',
    'Behaviour splits by usage, loyalty and purchase stage predict action best.',
    'RFM: score Recency, Frequency and Monetary value from 1 to 5.',
    'A good segment is measurable, reachable, big enough, different and profitable.',
    'Size = market × share that fits × share you can reach × share you win × value.',
    'Start with a few segments. Many tiny ones cost more than they earn.',
  ],
  steps: [
    {
      tag: 'TECHNIQUE',
      title: 'Six ways to split a market',
      body: `Segmentation divides a market into groups that respond differently. The existing lesson on segmentation covers why. Here are the models in more depth.

- **Demographic:** age, income, job, household.
- **Geographic:** city, neighbourhood, climate, language.
- **Psychographic:** values, interests, attitudes.
- **Behavioural:** usage level, loyalty, purchase stage, occasion.
- **Needs-based:** the problem they want solved.
- **Firmographic (B2B):** company size, industry, role.

Behaviour and needs usually predict purchases better than demographics.`,
      example: {
        label: 'Example: a local gym (illustrative)',
        text: `Demographic: adults 25 to 40.\nGeographic: within 3 km.\nBehavioural: members who visited 8+ times last month.\nNeeds-based: "I want to be fit for my wedding in 4 months".\n\nThe last two tell you what to say, the first two only whom to say it to.`,
      },
      state: { hl: 'split', flows: [fl(['a'], 2, 'view', [0.9]), fl(['b'], 1.5, 'lead', [0.6])] },
    },
    {
      tag: 'EXAMPLE',
      title: 'Behaviour, needs and B2B firmographics',
      body: `Behavioural splits are practical because you can measure them.

- **Usage:** heavy, light, non-users.
- **Loyalty:** first-time, repeat, lapsed.
- **Purchase stage:** just browsing, comparing, ready to buy.

In B2B, **firmographics** play the role of demographics: company size, industry and the role of the person you talk to. A 5-person studio and a 500-person firm buy differently even in the same industry.`,
      example: {
        label: 'Example: accounting software (illustrative)',
        text: `Size: freelancers vs 10 to 50 staff.\nIndustry: creative studios vs building firms.\nRole: owner (cares about cost) vs finance lead (cares about reports).\n\nThree different headlines for the same product.`,
      },
      note: { label: 'Key idea', text: 'Use two or three variables at once, for example "owners of 10 to 50 person studios who are comparing tools".' },
      state: { hl: 'split', callout: { node: 'split', text: 'Mix two or three variables' }, flows: [fl(['a'], 1.5, 'msg'), fl(['b'], 1.5, 'lead')] },
    },
    {
      tag: 'EXAMPLE',
      title: 'RFM: score customers by what they did',
      body: `**RFM** ranks existing customers by three behaviours:

- **Recency:** how recently they bought.
- **Frequency:** how often they buy.
- **Monetary:** how much they spend.

Give each a score from 1 (weak) to 5 (strong), then read the pattern. 5-5-5 is your best customers. 1-3-3 bought a while ago and is slipping away.`,
      example: {
        label: 'Worked scoring (illustrative)',
        text: `Customer | Last order | Orders/yr | Spend | R F M | Sum\nAnna | 4 days | 14 | $620 | 5 5 5 | 15\nBen | 20 days | 6 | $240 | 4 3 3 | 10\nCara | 200 days | 5 | $300 | 1 3 3 | 7\nDev | 10 days | 1 | $30 | 5 1 1 | 7\n\nAnna: reward and ask for referrals. Cara: win-back offer. Dev: help him buy a second time.`,
      },
      state: {
        hl: 'size',
        calc: ['Anna 5 + 5 + 5 = 15', 'Ben 4 + 3 + 3 = 10', 'Cara 1 + 3 + 3 = 7, Dev 5 + 1 + 1 = 7'],
        flows: [fl(['c'], 1.5, 'sale', [0.8])],
      },
      metrics: { score: '15 / 10 / 7' },
    },
    {
      tag: 'TECHNIQUE',
      title: 'Five tests for a segment worth targeting',
      body: `Not every split is useful. Before you invest, check the segment is:

- **Measurable:** you can tell who is in it and count them.
- **Reachable:** a channel exists where you can talk to them.
- **Big enough:** enough people to pay for your effort.
- **Different:** they respond to a different message or offer.
- **Profitable:** value per customer is higher than the cost to win them.

A segment that fails one test needs a fix. One that fails two should be dropped.`,
      example: {
        label: 'Test: "dog owners who want fresh food" (illustrative)',
        text: `Measurable: yes, pet shop loyalty cards.\nReachable: yes, vet clinics and local groups.\nBig enough: about 2,000 in the city.\nDifferent: they care about ingredients, not price.\nProfitable: $45 a month against a $60 cost to win.\n\n5 of 5. A good first target.`,
      },
      note: { label: 'Try it', text: 'Score your own segment 1 to 5 on each test and fix the lowest score first.' },
      state: {
        hl: 'test',
        callout: { node: 'test', text: 'Fail two, drop it' },
        flows: [fl(['b'], 2, 'lead', [0.7]), fl(['c'], 1.5, 'sale', [0.6])],
      },
    },
    {
      tag: 'PITFALL',
      title: 'Size it, then resist tiny segments',
      body: `Sizing is a chain of shares. Start from the whole market and narrow step by step, then multiply by value.

The pitfall is **too many tiny segments**. Each one needs its own message, page and tests. If a segment cannot cover that work, merge it into a neighbour. Three to five segments are plenty for a small team.`,
      example: {
        label: 'Worked example (illustrative)',
        text: `City: 10,000 dog owners.\nWant fresh food: 20% = 2,000.\nReachable: 50% = 1,000.\nYou can win: 8% = 80 customers.\nValue: 80 × $45 × 12 = $43,200 a year.\n\nIf you split this into 8 sub-segments, each has about 10 customers. That is not enough to learn from or to pay for a page.`,
      },
      state: {
        hl: 'pick',
        calc: ['10,000 × 20% × 50% = 1,000', '1,000 × 8% = 80 customers', '80 × $45 × 12 = $43,200 a year'],
        flows: [fl(['c'], 1.5, 'lead', [0.8]), fl(['d'], 1.5, 'cash')],
      },
      metrics: { seg: '1,000', rev: '$43,200' },
    },
  ],
}

export const lessonsH: Lesson[] = [personas, segModels]
