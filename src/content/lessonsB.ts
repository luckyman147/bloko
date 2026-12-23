import type { Lesson, SceneDef } from '../types'
import { chain5, fl } from './scenes'

/** Six selling lessons. All example numbers are illustrative, not real statistics. */

/* ------------------------------------------------------------------ */
/* 1. Prospecting                                                      */
/* ------------------------------------------------------------------ */

const prospectScene = chain5('prospecting', [
  ['icp', 'Ideal profile', 'who fits', 'Target'],
  ['list', 'Source list', 'where to look', 'Search'],
  ['qual', 'Qualify', 'fit, need, timing', 'ClipboardCheck'],
  ['reach', 'Reach out', 'one real reason', 'Mail'],
  ['meet', 'Meeting', 'booked', 'Handshake'],
])

const prospecting: Lesson = {
  slug: 'prospecting',
  track: 'selling',
  title: 'Prospecting',
  minutes: 9,
  level: 'Beginner',
  hook: 'A better list beats a better message: choose who deserves your time before you write a single word.',
  learn: [
    { text: 'Why a short, fitting list beats a long one', step: 1 },
    { text: 'How to write an ideal customer profile with a trigger', step: 2 },
    { text: 'Where to find prospects, from warmest to coldest', step: 3 },
    { text: 'How to budget research time per prospect', step: 4 },
    { text: 'How to qualify early and walk away politely', step: 5 },
  ],
  metrics: [
    { id: 'names', label: 'Names contacted', icon: 'Users' },
    { id: 'replies', label: 'Replies', icon: 'Mail' },
    { id: 'good', label: 'Good conversations', icon: 'Handshake' },
  ],
  scene: prospectScene,
  cheat: [
    'Write the ideal customer profile: who, pain, trigger event, disqualifiers.',
    'Start with the warmest source: referrals, then people who raised a hand.',
    'Budget about 8 minutes of research per name and protect a weekly block.',
    'Qualify on need, decision maker, timing and money, and let poor fits go.',
  ],
  steps: [
    {
      tag: 'PROBLEM',
      title: 'A long list is not a pipeline',
      body: `Many weak pipelines are not caused by weak messages. They are caused by weak lists. If half the people you contact could never buy, no email can rescue the week. Prospecting is the job of choosing who deserves your time.`,
      example: {
        label: 'Example (illustrative): same 800 minutes, two lists',
        text: `Rep A: 400 names × 2 minutes = 800 minutes. 3% reply = 12 replies. 25% of those are a real fit = 3 good conversations.\nRep B: 100 names × 8 minutes = 800 minutes. 15% reply = 15 replies. 80% of those are a real fit = 12 good conversations.\n\n12 ÷ 3 = 4 times the result for the same time.`,
      },
      state: {
        counts: true,
        unit: 10,
        calc: ['A: 400 × 3% = 12, × 25% = 3', 'B: 100 × 15% = 15, × 80% = 12', 'Same 800 minutes: 12 vs 3'],
        flows: [fl(['a', 'b', 'c', 'd'], 6, 'lead', [1, 0.85, 0.15, 0.8])],
      },
      metrics: { names: '100', replies: '15', good: '12' },
    },
    {
      tag: 'TECHNIQUE',
      title: 'Write the ideal customer profile',
      body: `Before you search, describe who you want in four lines: **who** they are, the **pain** you fix, a **trigger event** that makes the pain urgent, and the **disqualifiers** that tell you to skip them. The trigger is the key: it turns "could use us" into "needs us now".`,
      example: {
        label: 'Example: a bookkeeping service for dental clinics',
        text: `Who: owner-dentists with 2 to 10 staff.\nPain: month-end close drags and the owner finishes it at night.\nTrigger: hired a second dentist, opened a second site, or changed practice manager.\nDisqualifier: already has an in-house accountant.`,
      },
      note: { label: 'Key idea', text: 'A profile you can check in two minutes per name is a profile you will actually use.' },
      state: { hl: 'icp', show: ['icp', 'list', 'qual'], flows: [fl(['a'], 1.2, 'view')] },
    },
    {
      tag: 'TECHNIQUE',
      title: 'Hunt where it is warmest',
      body: `Sources differ in warmth, and warm sources convert better and cost less effort. Work them in this order:\n\n- **Referrals** from happy customers.\n- **Raised hands**: people who replied, attended an event or asked a question.\n- **Your network and communities** where your buyers already talk.\n- **Cold lists** from directories and searches, filtered by your profile.`,
      example: {
        label: 'Asking for a referral',
        text: `"Who else do you know who is opening a second site this year? I would not mention you unless you said yes. I would just like to be useful to them."`,
      },
      note: { label: 'Try it', text: 'Ask your three best customers for one name each this week. Three warm names are worth more than thirty cold ones.' },
      state: { hl: 'list', show: ['icp', 'list', 'qual', 'reach'], flows: [fl(['a', 'b'], 1.5, 'lead', [1, 0.8])] },
    },
    {
      tag: 'EXAMPLE',
      title: 'Budget research time per name',
      body: `Eight good minutes per prospect is a practical budget: 3 to find the trigger, 3 to find the right person, 2 to write one opening line that only fits them. Then protect a weekly block so prospecting does not lose to urgent work.`,
      example: {
        label: 'Worked example (illustrative)',
        text: `A 4-hour block = 4 × 60 = 240 minutes.\n240 ÷ 8 minutes = 30 prospects a week.\n30 × 15% reply = 4.5 replies.\n4.5 × 80% fit = 3.6, about 4 good conversations a week.\n\nA list of 100 names takes 800 ÷ 240 = 3.3 weeks, so a bit over three weekly blocks.`,
      },
      state: {
        hl: 'reach',
        calc: ['240 min ÷ 8 = 30 prospects', '30 × 15% = 4.5 replies', '4.5 × 80% = 3.6 good talks', '100 names = 3.3 weekly blocks'],
        counts: true,
        unit: 5,
        flows: [fl(['c', 'd'], 3, 'msg', [0.15, 0.8])],
      },
      metrics: { names: '30', replies: '4.5', good: '3.6' },
    },
    {
      tag: 'PITFALL',
      title: 'Qualify early and let poor fits go',
      body: `Polite interest is not a lead. Check four things: a real **need**, the **decision maker**, the **timing**, and the **money** or a way to get it. Ask early, and say out loud when it is not a fit. It protects your time and your credibility.`,
      example: {
        label: 'Before / after',
        text: `Before: "Would something like this be useful for you?" (Anyone says yes.)\nAfter: "Who else would weigh in on a decision like this, and what usually comes first: a budget request or a trial?"\n\nWhen it is not a fit: "From what you describe, this is probably not the right time. Shall I check back in March?"`,
      },
      note: { label: 'Pitfall', text: 'Friendly people who never buy are the most expensive prospects, because they feel like progress.' },
      state: { hl: 'qual', callout: { node: 'qual', text: 'Need, owner, timing, money' }, flows: [fl(['b', 'c'], 2, 'lead', [0.6, 0.5])] },
    },
  ],
}

/* ------------------------------------------------------------------ */
/* 2. SPIN & Consultative Selling                                      */
/* ------------------------------------------------------------------ */

const consultScene: SceneDef = {
  id: 'consultative',
  h: 350,
  nodes: [
    { id: 'buyer', x: 140, y: 95, label: 'Buyer', sub: 'has a problem', icon: 'User', tone: 'blue', crowd: true },
    { id: 'diag', x: 400, y: 95, label: 'Diagnose', sub: 'ask before telling', icon: 'Search', tone: 'violet' },
    { id: 'gap', x: 660, y: 95, label: 'The gap', sub: 'today vs goal', icon: 'Scale', tone: 'coral' },
    { id: 'plan', x: 660, y: 245, label: 'Mutual plan', sub: 'steps, owners, dates', icon: 'ClipboardCheck', tone: 'yellow' },
    { id: 'rec', x: 400, y: 245, label: 'Recommend', sub: 'only what fits', icon: 'Lightbulb', tone: 'blue' },
    { id: 'out', x: 140, y: 245, label: 'Outcome', sub: 'a goal reached', icon: 'Target', tone: 'mint' },
  ],
  links: [
    { id: 'a', from: 'buyer', to: 'diag' },
    { id: 'b', from: 'diag', to: 'gap' },
    { id: 'c', from: 'gap', to: 'plan' },
    { id: 'd', from: 'plan', to: 'rec' },
    { id: 'e', from: 'rec', to: 'out' },
  ],
}

const consultative: Lesson = {
  slug: 'consultative-selling',
  track: 'selling',
  title: 'SPIN & Consultative Selling',
  minutes: 10,
  level: 'Intermediate',
  hook: 'Diagnose before you prescribe: sell like an adviser who is paid for being right, not for talking.',
  learn: [
    { text: 'Why pitching first turns you into a vendor', step: 1 },
    { text: 'How to ask permission to diagnose', step: 2 },
    { text: 'How to build the gap with the buyer\'s own numbers', step: 3 },
    { text: 'How a mutual plan replaces chasing', step: 4 },
    { text: 'When a real adviser says this is not worth it', step: 5 },
  ],
  metrics: [
    { id: 'hours', label: 'Hours saved a month', icon: 'Clock' },
    { id: 'value', label: 'Value a year', icon: 'DollarSign' },
    { id: 'payback', label: 'Payback (months)', icon: 'Percent' },
  ],
  scene: consultScene,
  cheat: [
    'Diagnose first, recommend second, and only recommend what fits.',
    'SPIN-style questions are the tool for the diagnosis step, not the whole approach.',
    'Use the buyer\'s own numbers and trim them to stay credible.',
    'Write a mutual plan with steps, owners and dates, working back from their deadline.',
    'If the gap is smaller than the price, say so.',
  ],
  steps: [
    {
      tag: 'PROBLEM',
      title: 'Prescribing before examining',
      body: `A pitch-first seller hands over the prescription before the examination. The buyer hears features they did not ask for, compares prices, and sees you as a vendor. A consultative seller learns what is wrong, what it costs, and what a good result is worth, then recommends only what fits.\n\nThe seller's job shifts from **talking about the product** to **helping the buyer decide well**.`,
      example: {
        label: 'The doctor test',
        text: `Would you trust a doctor who recommends a treatment in the first minute, before asking a single question? Buyers feel the same about a seller who pitches in the first minute.`,
      },
      state: { show: ['buyer', 'diag', 'gap'], hl: 'buyer', flows: [fl(['a'], 1.2, 'msg'), fl(['a'], 0.8, 'msg', undefined, true)] },
    },
    {
      tag: 'BEFORE/AFTER',
      title: 'Open by asking permission to diagnose',
      body: `The first minute sets the roles. Ask for permission to learn first, and promise honesty in both directions. That one sentence moves you from presenter to adviser.`,
      example: {
        label: 'Before / after',
        text: `Before: "Thanks for your time. Let me tell you about us: we were founded in 2015, we have 40 features, and..."\n\nAfter: "Before I show you anything, I would like to understand how reporting works for you today and what you would like to change. If it is a fit I will say so, and if it is not I will tell you that too. Is that OK?"`,
      },
      note: { label: 'Try it', text: 'Write your own one-sentence opening that asks permission and promises an honest answer. Say it aloud before your next call.' },
      state: { show: ['buyer', 'diag', 'gap'], hl: 'diag', flows: [fl(['a', 'b'], 1.5, 'msg', [1, 0.8])] },
    },
    {
      tag: 'EXAMPLE',
      title: 'Build the gap with their numbers',
      body: `The **gap** is the distance between where the buyer is and where they want to be, stated in their own numbers. This is where SPIN-style problem and implication questions earn their place: they are the tools of the diagnosis step (the full question set is in the discovery questions lesson). Then trim the figures, so the result survives a sceptical CFO.`,
      example: {
        label: 'Worked example (illustrative figures the buyer gave)',
        text: `The buyer says the team loses 30 hours a month to manual reports, at about $40 an hour.\nYou assume the tool fixes 70% of that: 30 × 70% = 21 hours.\n21 × $40 = $840 a month.\n$840 × 12 = $10,080 a year.\nThe tool costs $6,000 a year: $10,080 − $6,000 = $4,080 gained in year one.\nPayback: $6,000 ÷ $840 = 7.1 months.`,
      },
      state: {
        hl: 'gap',
        calc: ['30 h × 70% = 21 h a month', '21 h × $40 = $840 a month', '$840 × 12 = $10,080 a year', '$6,000 ÷ $840 = 7.1 months payback'],
        flows: [fl(['b', 'c'], 2, 'cash', [1, 0.9])],
      },
      metrics: { hours: '21', value: '$10,080', payback: '7.1' },
    },
    {
      tag: 'TECHNIQUE',
      title: 'Agree a mutual plan',
      body: `A **mutual plan** is a shared page that lists every step between now and the result, with an owner and a date for each. Build it working backward from the date the buyer needs the result. It replaces "just checking in" with "how is step 3 going?", and it reveals the hidden steps (security review, legal, budget approval) early.`,
      example: {
        label: 'Example: live by day 60',
        text: `Day 60: live in the team.\nDay 30: kickoff and set-up (you and their lead).\nDay 21: contract signed (their finance).\nDay 14: legal review done (their legal).\nDay 7: security questionnaire back (their IT).\nDay 0: both sides agree this plan.`,
      },
      note: { label: 'Key idea', text: 'A plan the buyer helped write is evidence they are serious. Steps with no owner tell you the deal is weak.' },
      state: { show: ['gap', 'plan', 'rec'], hl: 'plan', flows: [fl(['c', 'd'], 1.5, 'lead', [1, 0.9])] },
    },
    {
      tag: 'PITFALL',
      title: 'Be willing to say it is not worth it',
      body: `Being consultative is not a script that always ends in your product. An adviser's advice is only valuable if "no" is a possible answer. Sometimes the numbers say the gap is smaller than your price, and saying so earns trust that pays back later, through a future need or a referral.`,
      example: {
        label: 'Worked example (illustrative)',
        text: `The buyer loses only 3 hours a month.\n3 × $40 = $120 a month = $1,440 a year.\nThe tool costs $6,000 a year, which is more than four times the gap.\n\nSay it: "On these numbers I would not buy this yet. If volume grows, let us look again."`,
      },
      note: { label: 'Pitfall', text: 'Asking many questions and then pitching anyway is an interrogation, not a consultation.' },
      state: { hl: 'rec', calc: ['3 h × $40 = $120 a month', '$120 × 12 = $1,440 a year', '$1,440 vs $6,000 cost: not worth it yet'], callout: { node: 'rec', text: 'Only what fits' } },
      metrics: { hours: '3', value: '$1,440', payback: '50' },
    },
  ],
}

/* ------------------------------------------------------------------ */
/* 3. Follow-up                                                        */
/* ------------------------------------------------------------------ */

const followScene: SceneDef = {
  id: 'followup',
  h: 350,
  nodes: [
    { id: 'meet', x: 140, y: 95, label: 'Meeting', sub: 'day 0', icon: 'Handshake', tone: 'blue', crowd: true },
    { id: 'recap', x: 400, y: 95, label: 'Recap', sub: 'day 1', icon: 'Mail', tone: 'violet' },
    { id: 'value', x: 660, y: 95, label: 'Add value', sub: 'day 4', icon: 'Gift', tone: 'yellow' },
    { id: 'nudge', x: 660, y: 245, label: 'Short nudge', sub: 'day 9', icon: 'Clock', tone: 'coral' },
    { id: 'brk', x: 400, y: 245, label: 'Break-up', sub: 'day 16', icon: 'Undo2', tone: 'violet' },
    { id: 'reply', x: 140, y: 245, label: 'Reply', sub: 'yes, no or later', icon: 'CircleCheck', tone: 'mint' },
  ],
  links: [
    { id: 'a', from: 'meet', to: 'recap' },
    { id: 'b', from: 'recap', to: 'value' },
    { id: 'c', from: 'value', to: 'nudge' },
    { id: 'd', from: 'nudge', to: 'brk' },
    { id: 'e', from: 'brk', to: 'reply' },
  ],
}

const followUp: Lesson = {
  slug: 'follow-up',
  track: 'selling',
  title: 'Follow-up',
  minutes: 8,
  level: 'Beginner',
  hook: 'Silence after a meeting usually means busy, not no: a short sequence, each message with a new reason, wins the replies.',
  learn: [
    { text: 'Why most replies arrive after the first message', step: 1 },
    { text: 'The same-day recap and its four lines', step: 2 },
    { text: 'How to replace "just checking in" with value', step: 3 },
    { text: 'A four-touch cadence and what it costs', step: 4 },
    { text: 'How to end a sequence without nagging', step: 5 },
  ],
  metrics: [
    { id: 'pros', label: 'Prospects', icon: 'Users' },
    { id: 'replies', label: 'Replies', icon: 'Mail' },
    { id: 'hours', label: 'Hours spent', icon: 'Clock' },
  ],
  scene: followScene,
  cheat: [
    'Send a recap the same day: heard, I will, you will, next step with a date.',
    'Every touch needs a new reason: an answer, a resource, a number.',
    'Cadence example: day 1, 4, 9, 16, then stop.',
    'End with a polite break-up message, and respect a no.',
  ],
  steps: [
    {
      tag: 'PROBLEM',
      title: 'Silence is not a no',
      body: `After a meeting people get busy, not negative. A deal often dies because the seller stopped after one message, not because the buyer said no. When you count replies by touch, the first message usually gets the smallest share of the total.`,
      example: {
        label: 'Example (illustrative): 100 prospects, four touches',
        text: `Touch 1 gets 20 replies.\nTouch 2 gets 12 more.\nTouch 3 gets 8 more.\nTouch 4 gets 5 more.\n\n20 + 12 + 8 + 5 = 45 replies in total.\n25 of the 45 came after the first message: 25 ÷ 45 = 56%.`,
      },
      state: {
        counts: true,
        unit: 10,
        calc: ['20 + 12 + 8 + 5 = 45 replies', 'After touch 1: 25 of 45 = 56%'],
        flows: [fl(['a', 'b', 'c', 'd', 'e'], 6, 'msg', [0.9, 0.8, 0.8, 0.8, 0.8])],
      },
      metrics: { pros: '100', replies: '45' },
    },
    {
      tag: 'TECHNIQUE',
      title: 'The same-day recap',
      body: `Send a recap within hours, while the meeting is fresh. Four lines do the job: **what I heard**, **what I will do**, **what you will do**, **the next step with a date**. It proves you listened, it gives your champion something to forward, and it fixes misunderstandings early.`,
      example: {
        label: 'Example recap',
        text: `Hi Sam, thanks for today.\n\nWhat I heard: reports take two days, and the board needs them by the 14th.\nWhat I will do: send a sample report in your format by Thursday.\nWhat you will do: share the template and the names of the two approvers.\nNext step: 20 minutes on Friday at 10:00 to review the sample.`,
      },
      note: { label: 'Key idea', text: 'A recap with a dated next step turns "let us stay in touch" into a commitment.' },
      state: { show: ['meet', 'recap', 'value'], hl: 'recap', flows: [fl(['a'], 1.5, 'msg', [0.95])] },
    },
    {
      tag: 'BEFORE/AFTER',
      title: 'Replace "just checking in"',
      body: `"Just checking in" asks the buyer to do work and gives them nothing. Make every follow-up carry a new reason to answer: the thing you promised, a relevant result, or an answer to a question they raised.`,
      example: {
        label: 'Before / after',
        text: `Before: "Hi Sam, just checking in to see if you had a chance to look at my proposal."\n\nAfter: "Hi Sam, you said the board meets on the 14th. I put your three numbers on one page in the format your CFO asked for (attached). Does Thursday at 10:00 still work to go through it?"`,
      },
      note: { label: 'Try it', text: 'Rewrite your last "just checking in" message so that it contains something the reader can use without replying.' },
      state: { show: ['recap', 'value', 'nudge'], hl: 'value', flows: [fl(['b', 'c'], 1.5, 'msg', [0.9, 0.9])] },
    },
    {
      tag: 'EXAMPLE',
      title: 'A cadence and what it costs',
      body: `Plan the whole sequence before the first message, so you do not improvise or give up. A simple pattern: a recap on day 1, a value message on day 4, a short nudge with a question on day 9, and a break-up message on day 16. Four touches in about two weeks, each with its own reason.`,
      example: {
        label: 'Worked example (illustrative)',
        text: `Touches 2 to 4 for 100 prospects: 3 × 5 minutes = 15 minutes each, so 100 × 15 = 1,500 minutes.\n1,500 ÷ 60 = 25 hours.\nExtra replies from those touches: 12 + 8 + 5 = 25.\n\nAbout one extra reply for every hour spent.`,
      },
      state: {
        hl: 'nudge',
        calc: ['100 × 3 touches × 5 min = 1,500 min', '1,500 ÷ 60 = 25 hours', '12 + 8 + 5 = 25 extra replies', '1 extra reply per hour'],
        flows: [fl(['b', 'c', 'd'], 2, 'msg', [0.9, 0.8, 0.8])],
      },
      metrics: { pros: '100', replies: '45', hours: '25' },
    },
    {
      tag: 'PITFALL',
      title: 'Nagging, and how to stop well',
      body: `Repeating the same message louder is nagging. A sequence only works if each touch adds something, and it must end. The break-up message gives the buyer an easy way to answer, even if the answer is no, and it often gets replies from people who were embarrassed to say "not now".`,
      example: {
        label: 'Break-up message',
        text: `"Hi Sam, I have not heard back, so I will assume the timing is not right and close this on my side. If things change, I am easy to find. If I have got this wrong, a one-word reply is enough."`,
      },
      note: { label: 'Pitfall', text: 'After a clear no, stop the sequence. Pushing past a no costs you the future conversation.' },
      state: { hl: 'brk', callout: { node: 'brk', text: 'Four touches, then stop' }, flows: [fl(['d', 'e'], 2, 'msg', [0.8, 0.7])] },
    },
  ],
}

/* ------------------------------------------------------------------ */
/* 4. The Pitch & Demo                                                 */
/* ------------------------------------------------------------------ */

const pitchScene = chain5('pitchdemo', [
  ['goal', 'Their goal', 'open with it', 'Target'],
  ['story', 'Pitch story', 'problem to result', 'Megaphone'],
  ['demo', 'Demo', '3 moments only', 'Play'],
  ['proof', 'Proof', 'a similar customer', 'Star'],
  ['next', 'Next step', 'date and owner', 'CircleCheck'],
], false)

const pitchDemo: Lesson = {
  slug: 'the-pitch-and-demo',
  track: 'selling',
  title: 'The Pitch & Demo',
  minutes: 9,
  level: 'Intermediate',
  hook: 'Show the three moments the buyer told you about, not the twenty features you are proud of.',
  learn: [
    { text: 'Why a feature tour loses the room', step: 1 },
    { text: 'A pitch structure built from what the buyer said', step: 2 },
    { text: 'How to open a demo with their words', step: 3 },
    { text: 'How to budget demo time by moments', step: 4 },
    { text: 'How to prepare for tangents and failures', step: 5 },
  ],
  metrics: [
    { id: 'feat', label: 'Features shown', icon: 'ClipboardList' },
    { id: 'moments', label: 'Moments', icon: 'Target' },
    { id: 'mins', label: 'Minutes', icon: 'Clock' },
  ],
  scene: pitchScene,
  cheat: [
    'Pitch in their words: situation, cost, future, how, proof, ask.',
    'Open the demo by repeating the problems they named.',
    'Show only the moments that solve those problems, with their data.',
    'Keep a quarter of the time for questions and the next step.',
  ],
  steps: [
    {
      tag: 'PROBLEM',
      title: 'The feature tour',
      body: `The common demo clicks through every menu. The seller is proud of the product, so nothing is cut. But the buyer came with a few problems, and each minute spent on something else lowers attention and adds doubt.`,
      example: {
        label: 'Example (illustrative)',
        text: `A product with 20 features and a 45-minute slot: 45 ÷ 20 = 2.25 minutes each, so 2 minutes 15 seconds per feature.\nThe buyer named 3 problems. 17 of 20 features are off topic: 17 ÷ 20 = 85% of the demo is noise.`,
      },
      state: {
        calc: ['45 min ÷ 20 features = 2.25 min each', '3 of 20 matter to this buyer', '17 ÷ 20 = 85% noise'],
        hl: 'demo',
        flows: [fl(['b', 'c'], 2, 'view', [0.5, 0.5])],
      },
      metrics: { feat: '20', moments: '3', mins: '45' },
    },
    {
      tag: 'TECHNIQUE',
      title: 'A pitch built from what they said',
      body: `Structure the pitch like a short story about the buyer, not about you:\n\n- **Their situation**, in their own words.\n- **The cost** of staying as they are.\n- **The future** when it is solved.\n- **How** it works, in a sentence or two.\n- **Proof** from a similar customer.\n- **The ask**: a clear next step.`,
      example: {
        label: 'Example (five sentences)',
        text: `"You told me month-end reporting takes two days and nobody trusts the numbers. That costs your team roughly 21 hours a month. Picture the report ready on day one, from one source. It pulls from your accounting system and refreshes itself. A clinic group of your size does this today; shall we look at their set-up together on Friday?"`,
      },
      note: { label: 'Key idea', text: 'The most persuasive sentences in a pitch are the buyer\'s own, repeated back to them.' },
      state: { show: ['goal', 'story', 'demo'], hl: 'story', flows: [fl(['a', 'b'], 1.5, 'msg', [1, 0.9])] },
    },
    {
      tag: 'BEFORE/AFTER',
      title: 'Open the demo with their words',
      body: `The first 30 seconds of a demo decide whether the buyer watches for fit or for flaws. Start by repeating the problems they named and saying what you will show for each.`,
      example: {
        label: 'Before / after',
        text: `Before: "Let me share my screen and show you the dashboard. Over here we have settings, and over here reports..."\n\nAfter: "Last time you named three things: month-end reporting takes two days, nobody trusts the numbers, and your team rekeys data. I will show each one in about eight minutes, and after each I will stop and ask if it matches what you need."`,
      },
      note: { label: 'Try it', text: 'Before your next demo, write the buyer\'s three problems on a sticky note beside your screen.' },
      state: { show: ['goal', 'story', 'demo', 'proof'], hl: 'demo', flows: [fl(['b', 'c'], 1.5, 'view', [0.9, 0.9])] },
    },
    {
      tag: 'EXAMPLE',
      title: 'Budget the time by moments',
      body: `Treat each problem as one **moment**: state the problem, show the fix with their data, state the result, and check it. Then give proof, and keep real time for questions and the next step.`,
      example: {
        label: 'Worked example (45-minute slot)',
        text: `Recap of their goals: 5 minutes.\nThree moments × 8 minutes = 24 minutes.\nProof from a similar customer: 6 minutes.\nQuestions and next step: 10 minutes.\n\n5 + 24 + 6 + 10 = 45 minutes.\n\nQuestions and next step take 10 ÷ 45 = 22%, about a fifth of the slot.`,
      },
      state: {
        hl: 'demo',
        calc: ['Recap 5 + moments 3 × 8 = 24', 'Proof 6 + questions 10', '5 + 24 + 6 + 10 = 45 min'],
        flows: [fl(['c', 'd'], 2, 'view', [0.9, 0.9])],
      },
      metrics: { feat: '3', moments: '3', mins: '45' },
    },
    {
      tag: 'PITFALL',
      title: 'Tangents, failures and no next step',
      body: `Three things sink good demos. **Tangents**: a question about a feature that is off topic pulls you away, so park it politely and write it down. **Failures**: a broken login or empty data in front of the buyer costs trust, so rehearse with their data and keep a recording or screenshots as backup. **No ending**: always close by agreeing the next step with a date and an owner.`,
      example: {
        label: 'Parking a tangent',
        text: `"Good question, and I do not want to rush it. Let me note it and come back to it in the last ten minutes. If we run out of time I will send you a short answer today."`,
      },
      note: { label: 'Pitfall', text: 'Never debug live. If something breaks, switch to the backup and carry on with the story.' },
      state: { hl: 'next', callout: { node: 'next', text: 'End with date and owner' }, flows: [fl(['d'], 2, 'msg', [0.9])] },
    },
  ],
}

/* ------------------------------------------------------------------ */
/* 5. Negotiation                                                      */
/* ------------------------------------------------------------------ */

const negotiateScene: SceneDef = {
  id: 'negotiation',
  nodes: [
    { id: 'me', x: 150, y: 90, label: 'Your walk-away', sub: 'floor and alternative', icon: 'Scale', tone: 'yellow' },
    { id: 'them', x: 650, y: 90, label: 'Their limit', sub: 'budget and need', icon: 'User', tone: 'blue' },
    { id: 'zone', x: 400, y: 220, label: 'Zone of agreement', sub: 'where both say yes', icon: 'Handshake', tone: 'violet', w: 160 },
    { id: 'trade', x: 150, y: 350, label: 'Trade', sub: 'if you, then I', icon: 'Repeat', tone: 'coral' },
    { id: 'deal', x: 650, y: 350, label: 'Deal', sub: 'written, with a date', icon: 'CircleCheck', tone: 'mint' },
  ],
  links: [
    { id: 'l1', from: 'me', to: 'zone' },
    { id: 'l2', from: 'them', to: 'zone' },
    { id: 'l3', from: 'zone', to: 'trade' },
    { id: 'l4', from: 'trade', to: 'deal' },
  ],
}

const negotiation: Lesson = {
  slug: 'negotiation',
  track: 'selling',
  title: 'Negotiation',
  minutes: 10,
  level: 'Intermediate',
  hook: 'Never give a concession for free: trade it for something, and know your walk-away before you sit down.',
  learn: [
    { text: 'What a discount really does to margin', step: 1 },
    { text: 'How to prepare a walk-away point and a trade list', step: 2 },
    { text: 'How to answer "we need a discount" with an if-then', step: 3 },
    { text: 'How to compare a trade with a plain discount', step: 4 },
    { text: 'The traps: negotiating against yourself and splitting the difference', step: 5 },
  ],
  metrics: [
    { id: 'price', label: 'Price', icon: 'DollarSign' },
    { id: 'margin', label: 'Margin a year', icon: 'Percent' },
    { id: 'term', label: 'Term (years)', icon: 'Clock' },
  ],
  scene: negotiateScene,
  cheat: [
    'Know your walk-away and your best alternative before the talk starts.',
    'List what is cheap for you but valuable to them, and trade those first.',
    'Use if-then: "If you do X, I can do Y."',
    'Pause after you name a number, and never negotiate against yourself.',
  ],
  steps: [
    {
      tag: 'PROBLEM',
      title: 'The discount reflex',
      body: `When a buyer asks for a discount, the reflex is to give something to keep the deal moving. But a price cut comes straight off your margin, so a small-sounding percentage can be a large cut to what you earn.`,
      example: {
        label: 'Worked example (illustrative)',
        text: `List price $12,000 a year, cost to serve $4,000, so margin is $8,000.\n20% off: $12,000 × 80% = $9,600.\nNew margin: $9,600 − $4,000 = $5,600.\nMargin lost: $8,000 − $5,600 = $2,400, and $2,400 ÷ $8,000 = 30%.\n\nA 20% price cut is a 30% cut to margin.`,
      },
      state: {
        hl: 'me',
        calc: ['$12,000 × 80% = $9,600', '$9,600 − $4,000 = $5,600 margin', '$2,400 ÷ $8,000 = 30% less margin'],
        flows: [fl(['l1'], 1.2, 'cash')],
      },
      metrics: { price: '$9,600', margin: '$5,600', term: '1' },
    },
    {
      tag: 'TECHNIQUE',
      title: 'Prepare before you sit down',
      body: `Decide three things in advance. Your **walk-away point**: the lowest deal you would still accept. Your **best alternative** if no deal happens (the idea of a BATNA comes from Fisher and Ury's book Getting to Yes). And your **trade list**: things that cost you little but matter to the buyer, ranked.\n\nThe **zone of agreement** is the range between your walk-away and their limit. If the ranges do not overlap, walking away is the right result.`,
      example: {
        label: 'Trade list (cheap for you, valuable to them)',
        text: `A longer term, such as two years.\nPayment upfront instead of monthly.\nA case study or reference from them.\nExtra training sessions.\nA faster signature date.\n\nExpensive for you: a price cut, free custom work.\n\nZone example: you walk away below $10,000 and they can pay up to $11,500. The zone is $11,500 − $10,000 = $1,500 wide.`,
      },
      note: { label: 'Try it', text: 'Write your walk-away number on paper before the call. Numbers decided in the heat of the moment tend to drift.' },
      state: { show: ['me', 'them', 'zone'], hl: 'zone', flows: [fl(['l1'], 1.2, 'cash'), fl(['l2'], 1.2, 'cash')] },
    },
    {
      tag: 'BEFORE/AFTER',
      title: 'Answer with if-then',
      body: `Every concession should be conditional and linked to something you get. "If you do X, I can do Y" keeps the exchange fair and shows the buyer that your flexibility has a price too.`,
      example: {
        label: 'Before / after',
        text: `Buyer: "We love it, but we need 20% off."\n\nBefore: "Let me see what I can do... OK, I can do 15%."\n\nAfter: "We can look at price if we can look at terms. If you sign for two years and pay annually upfront, I can take 5% off. What would that make possible on your side?"`,
      },
      note: { label: 'Key idea', text: 'Make the first concession small and conditional. It shows the room is limited.' },
      state: { show: ['zone', 'trade', 'deal'], hl: 'trade', flows: [fl(['l3', 'l4'], 1.5, 'msg', [0.9, 0.8])] },
    },
    {
      tag: 'EXAMPLE',
      title: 'Compare the trade with a plain discount',
      body: `Put numbers on both options before you choose. The trade gives up much less margin each year, and it locks in a second year.`,
      example: {
        label: 'Worked example (illustrative)',
        text: `Trade: $12,000 × 95% = $11,400 a year for two years.\nMargin: $11,400 − $4,000 = $7,400 a year.\nMargin lost vs list: $600 ÷ $8,000 = 7.5%.\nTwo years: 2 × $7,400 = $14,800.\n\nPlain 20% off for one year: $5,600 margin.\n\n$7,400 − $5,600 = $1,800 more margin every year, plus a committed second year.`,
      },
      state: {
        hl: 'deal',
        calc: ['$12,000 × 95% = $11,400', '$11,400 − $4,000 = $7,400 a year', '2 years × $7,400 = $14,800', 'vs 20% off: $5,600 a year'],
        flows: [fl(['l3', 'l4'], 2, 'cash', [0.9, 0.9])],
      },
      metrics: { price: '$11,400', margin: '$7,400', term: '2' },
    },
    {
      tag: 'PITFALL',
      title: 'Two traps: caving and splitting',
      body: `**Negotiating against yourself**: you name a price, the buyer stays silent, and you lower it before they have said anything. After you state a number, pause and let them respond.\n\n**Splitting the difference**: it sounds fair, but if the buyer opened with a low anchor, the midpoint rewards that anchor. Always ask what you get in return, and write down the final terms.`,
      example: {
        label: 'Worked example (illustrative)',
        text: `You list $12,000. The buyer says $9,600.\nThe midpoint: ($12,000 + $9,600) ÷ 2 = $10,800.\nThat is 10% off ($1,200), given with nothing in return.`,
      },
      note: { label: 'Pitfall', text: 'A concession given for free teaches the buyer to ask again. Always attach a condition.' },
      state: { hl: 'zone', callout: { node: 'zone', text: 'Pause. Then trade.' }, calc: ['($12,000 + $9,600) ÷ 2 = $10,800', '$1,200 off for nothing'] },
      metrics: { price: '$10,800' },
    },
  ],
}

/* ------------------------------------------------------------------ */
/* 6. Upsell & Retention                                               */
/* ------------------------------------------------------------------ */

const keepScene: SceneDef = {
  id: 'retention',
  h: 350,
  nodes: [
    { id: 'sold', x: 140, y: 95, label: 'New customer', sub: 'just signed', icon: 'Handshake', tone: 'blue', crowd: true },
    { id: 'onb', x: 400, y: 95, label: 'Onboard', sub: 'first 30 days', icon: 'ClipboardCheck', tone: 'violet' },
    { id: 'win', x: 660, y: 95, label: 'First win', sub: 'goal reached', icon: 'Star', tone: 'yellow' },
    { id: 'check', x: 660, y: 245, label: 'Health check', sub: 'is it working?', icon: 'Heart', tone: 'coral' },
    { id: 'exp', x: 400, y: 245, label: 'Expand', sub: 'add-on that fits', icon: 'ShoppingCart', tone: 'mint' },
    { id: 'renew', x: 140, y: 245, label: 'Renew', sub: 'start 90 days early', icon: 'Repeat', tone: 'blue' },
  ],
  links: [
    { id: 'a', from: 'sold', to: 'onb' },
    { id: 'b', from: 'onb', to: 'win' },
    { id: 'c', from: 'win', to: 'check' },
    { id: 'd', from: 'check', to: 'exp' },
    { id: 'e', from: 'exp', to: 'renew' },
  ],
}

const upsell: Lesson = {
  slug: 'upsell-and-retention',
  track: 'selling',
  title: 'Upsell & Retention',
  minutes: 9,
  level: 'Intermediate',
  hook: 'The sale is the start: keeping customers is usually worth more than selling them more.',
  learn: [
    { text: 'How yearly revenue splits into kept customers and add-ons', step: 1 },
    { text: 'How to engineer a first win in the first month', step: 2 },
    { text: 'Why a retention gain beats an equal upsell gain', step: 3 },
    { text: 'How to tie an upsell to a signal, not a quota', step: 4 },
    { text: 'How to spot churn signals and start renewals early', step: 5 },
  ],
  metrics: [
    { id: 'kept', label: 'Customers kept', icon: 'Users' },
    { id: 'addon', label: 'Add-on buyers', icon: 'ShoppingCart' },
    { id: 'rev', label: 'Yearly revenue', icon: 'DollarSign' },
  ],
  scene: keepScene,
  cheat: [
    'Revenue next year = customers kept × price, plus add-ons sold to them.',
    'Agree the first win in the sale and deliver it inside 30 days.',
    'Check retention before upsell: a churn gain usually beats an equal upsell gain.',
    'Upsell on a usage signal, and never to an unhappy customer.',
    'Start the renewal talk about 90 days early.',
  ],
  steps: [
    {
      tag: 'PROBLEM',
      title: 'The sale is the start',
      body: `Next year's revenue from a customer base has two parts: the customers you **keep**, and what the kept ones **add**. Neither happens by accident, and both are decided mostly after the first signature.`,
      example: {
        label: 'Worked example (illustrative base case)',
        text: `100 customers at $1,000 a year = $100,000.\nChurn 20%: 100 × 80% = 80 kept, worth $80,000.\nAdd-on: 20% of the kept buy a $400 add-on: 80 × 20% = 16 buyers, 16 × $400 = $6,400.\n\nNext year: $80,000 + $6,400 = $86,400.`,
      },
      state: {
        counts: true,
        unit: 10,
        calc: ['100 × 80% kept = 80', '80 × $1,000 = $80,000', '16 add-ons × $400 = $6,400', 'Total: $86,400'],
        flows: [fl(['a', 'b', 'c', 'd', 'e'], 6, 'sale', [1, 0.95, 0.9, 0.9, 0.9])],
      },
      metrics: { kept: '80', addon: '16', rev: '$86,400' },
    },
    {
      tag: 'TECHNIQUE',
      title: 'Engineer a first win',
      body: `Customers who see a result quickly stay; those who do not get a result quietly drift away. Agree the **first win** while you are still selling (it comes straight from your mutual plan), and deliver it inside the first month. Then check in against the goal they named, using their words.`,
      example: {
        label: 'Example onboarding plan',
        text: `Day 1: kickoff, confirm the goal in their words.\nDay 7: first report built with their data.\nDay 30: review call: "You wanted month-end in one day. Where are we?"\nDay 90: review again and discuss what is next.`,
      },
      note: { label: 'Key idea', text: 'If you cannot name the first win in one sentence, the customer cannot either.' },
      state: { show: ['sold', 'onb', 'win'], hl: 'win', flows: [fl(['a', 'b'], 1.5, 'lead', [1, 0.9])] },
    },
    {
      tag: 'EXAMPLE',
      title: 'Retention beats upsell',
      body: `Try the same ten-point gain in each lever. Compare against the base case from the first step: $86,400.`,
      example: {
        label: 'Worked example (illustrative)',
        text: `Retention: churn 10% instead of 20%.\n90 kept × $1,000 = $90,000.\n90 × 20% = 18 add-on buyers × $400 = $7,200.\nTotal $97,200, which is $97,200 − $86,400 = $10,800 more (12.5%).\n\nUpsell: add-on rate 30% instead of 20%, churn still 20%.\n80 × 30% = 24 buyers × $400 = $9,600.\nTotal $80,000 + $9,600 = $89,600, which is only $3,200 more.\n\nThe same ten points are worth $10,800 in retention and $3,200 in upsell.`,
      },
      state: {
        hl: 'check',
        calc: ['Churn 10%: $90,000 + $7,200 = $97,200', 'Upsell 30%: $80,000 + $9,600 = $89,600', 'Gain: +$10,800 vs +$3,200'],
        flows: [fl(['c', 'd'], 2, 'cash', [0.95, 0.9])],
      },
      metrics: { kept: '90', addon: '18', rev: '$97,200' },
    },
    {
      tag: 'BEFORE/AFTER',
      title: 'Upsell on a signal',
      body: `An upsell works when it answers something the customer is already experiencing. Look for usage signals: they hit a limit, they ask about a feature, a new team joins. Then link the add-on to that moment and to the goal they named.`,
      example: {
        label: 'Before / after',
        text: `Before: "We have a new premium plan. Do you want to upgrade?"\n\nAfter: "I noticed your team hit the report limit three times this month and two people asked about exports. The add-on removes both limits and costs $400 a year. Last month you said saving reporting hours was the goal. Shall I switch it on for a 30-day trial?"`,
      },
      note: { label: 'Try it', text: 'List three usage signals in your product that mean "this customer is ready for more", and check them weekly.' },
      state: { show: ['check', 'exp', 'renew'], hl: 'exp', flows: [fl(['d', 'e'], 1.5, 'sale', [0.3, 0.9])] },
    },
    {
      tag: 'PITFALL',
      title: 'Churn signals and early renewals',
      body: `Customers rarely announce they are leaving. Watch for quiet signals: usage falling, the champion leaving, unresolved support tickets, missed review calls. Never pitch an add-on to a customer who is unhappy; fix the problem first. And start the renewal conversation about 90 days ahead, so there is time to repair anything you find.`,
      example: {
        label: 'When the champion leaves',
        text: `Within two weeks, ask for an introduction to the new owner and repeat the first-win conversation: "What does success look like for you this year?" A new owner who did not choose you has no reason to defend you, so give them one.`,
      },
      note: { label: 'Pitfall', text: 'Asking for the renewal in the last week gives you no room to fix a problem, only room to discount.' },
      state: { hl: 'renew', callout: { node: 'renew', text: 'Start 90 days early' }, flows: [fl(['d', 'e'], 1.5, 'msg', [0.9, 0.9])] },
    },
  ],
}

export const lessonsB: Lesson[] = [prospecting, consultative, followUp, pitchDemo, negotiation, upsell]
