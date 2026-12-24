import type { Lesson } from '../types'
import { deeper } from './deeper'
import { moreLessons } from './lessons2'
import { moreLessons2 } from './lessons3'
import { moreLessons3 } from './lessons4'
import { lessonsA } from './lessonsA'
import { lessonsB } from './lessonsB'
import { lessonsC } from './lessonsC'
import { lessonsD } from './lessonsD'
import { lessonsE } from './lessonsE'
import { lessonsF } from './lessonsF'
import { lessonsG } from './lessonsG'
import { lessonsH } from './lessonsH'
import { lessonsI } from './lessonsI'
import { lessonsJ } from './lessonsJ'
import { fl, funnelScene, marketScene, objectionScene, pageScene, scriptScene, shootScene } from './scenes'

const m1: Lesson = {
  slug: 'what-is-marketing',
  track: 'fundamentals',
  title: 'What Marketing Really Is',
  minutes: 8,
  level: 'Beginner',
  hook: 'It is not ads. It is a loop that starts with a person and a problem.',
  learn: [
    { text: 'Why marketing starts before the ad', step: 1 },
    { text: 'How to listen before you sell', step: 2 },
    { text: 'What a clear offer sounds like', step: 3 },
    { text: 'Why the sale is the middle, not the end', step: 5 },
    { text: 'How to work out cost per customer', step: 6 },
  ],
  metrics: [
    { id: 'spend', label: 'Promo spend', icon: 'DollarSign' },
    { id: 'cust', label: 'New customers', icon: 'UserCheck' },
    { id: 'cac', label: 'Cost / customer', icon: 'Divide' },
  ],
  scene: marketScene,
  cheat: [
    'Marketing = finding a real problem, making an offer, and telling the right people, profitably.',
    'Listen first: 5 short customer conversations beat 50 guesses.',
    'Offer formula: [who] + [problem solved] + [how fast / how easy].',
    'CAC = promo spend ÷ new customers.',
  ],
  steps: [
    {
      tag: 'PROBLEM',
      title: 'Marketing is not advertising',
      body:
        'Most people say "marketing" and picture an ad. But an ad is only the last, loudest step.\n\nMarketing is the whole job of finding a real problem, making something that fixes it, and telling the right people, in a way that pays for itself.',
      example: {
        label: 'Example',
        text:
          'A bakery owner posts a cake photo every day and sells almost nothing. Her photos are good. The problem: she never asked who orders cakes, or why. Posting is not marketing; understanding the buyer is.',
      },
      note: { label: 'Key idea', text: 'Marketing starts with a person and their problem, not with a post.' },
      state: { show: ['prob'], hl: 'prob' },
    },
    {
      tag: 'TECHNIQUE',
      title: 'Listen before you speak',
      body:
        'Talk to 5 real customers (or people like them). Do not pitch. Ask about the last time they had the problem.\n\n- "What did you do the last time this happened?"\n- "What was annoying about that?"\n- "What did you try before?"\n\nWrite down their exact words. Those words become your headlines.',
      example: {
        label: 'Example',
        text:
          'Three parents tell the bakery owner: "I forget until the day before." "I cannot spend an hour picking up." Her real problem to solve is last-minute, no-fuss birthday cakes, not "beautiful cakes".',
      },
      state: { show: ['prob', 'research'], hl: 'research', flows: [fl(['a'], 1.1, 'msg', undefined, true)] },
    },
    {
      tag: 'BEFORE/AFTER',
      title: 'Turn what you heard into an offer',
      body:
        'An offer names who it is for, the problem it removes, and how easy it is. If a stranger cannot repeat it in one breath, tighten it.',
      example: {
        label: 'Before / after',
        text:
          'Before: "We make delicious custom cakes."\n\nAfter: "Birthday cakes for busy parents: order in 2 minutes, collect by 5 pm the next day."',
      },
      note: { label: 'Try it', text: 'Write your own offer as: [who] + [problem solved] + [how fast or easy].' },
      state: { show: ['prob', 'research', 'offer'], hl: 'offer', flows: [fl(['a', 'b'], 1.1, 'msg', undefined, true)] },
    },
    {
      tag: 'CASE',
      title: 'Carry it to the right people',
      body:
        'Now the message and the channel. Go where the people with the problem already are, and use their words.\n\nDollar Shave Club\'s well-known launch video is a good case: one clear problem (razors that cost too much and do too much), one clear offer, one clear action, said in the customer\'s own tone.',
      note: { label: 'Key idea', text: 'Right words + right place beats big budget + wrong place.' },
      state: {
        show: ['prob', 'research', 'offer', 'msg'],
        hl: 'msg',
        flows: [fl(['a', 'b', 'c'], 1.1, 'msg', undefined, true)],
      },
    },
    {
      tag: 'TECHNIQUE',
      title: 'The sale is the middle, not the end',
      body:
        'A purchase is a fair exchange, and it is also the best moment to earn the next one. Happy customers come back and bring friends, which feeds the loop for free.',
      example: {
        label: 'Example',
        text:
          'The bakery adds a card to each box: "Order again in 2 clicks, and get a free cupcake when a friend orders." Repeat orders and referrals now start the loop again at no ad cost.',
      },
      state: {
        hl: 'loyal',
        counts: true,
        unit: 1,
        flows: [fl(['d', 'e', 'f'], 1.2, 'sale', [1, 0.7, 1])],
      },
    },
    {
      tag: 'EXAMPLE',
      title: 'Measure the loop: cost per customer',
      body:
        'Marketing you cannot measure is guessing. The simplest number is CAC: customer acquisition cost.',
      example: {
        label: 'Worked example',
        text:
          'The bakery spends $200 on a local flyer and a Saturday promo and wins 8 new customers.\n\nCAC = $200 ÷ 8 = $25.\n\nIf an average customer is worth $60 profit over a year, each one is worth more than it cost to win.',
      },
      note: { label: 'Pitfall', text: 'Count all the promo cost (flyers, ads, discounts, your time if you can), not just the ads.' },
      state: { hl: 'buy', calc: ['$200 ÷ 8 customers = $25 CAC', '$60 profit per customer − $25 CAC = $35 left'] },
      metrics: { spend: '$200', cust: '8', cac: '$25' },
    },
  ],
}

const m2: Lesson = {
  slug: 'the-funnel',
  track: 'online',
  title: 'The Marketing Funnel (AARRR)',
  minutes: 10,
  level: 'Beginner',
  hook: 'Every business is a leaky pipe. Find the biggest leak before you spend on more water.',
  learn: [
    { text: 'What a funnel is and why it leaks', step: 1 },
    { text: 'The AARRR stages', step: 2 },
    { text: 'How to find the biggest leak with simple maths', step: 3 },
    { text: 'How to fix a sign-up page', step: 4 },
    { text: 'What CAC is and how to improve it', step: 5 },
    { text: 'How a referral loop works', step: 6 },
  ],
  metrics: [
    { id: 'visitors', label: 'Visitors', icon: 'Globe' },
    { id: 'cust', label: 'Customers', icon: 'CreditCard' },
    { id: 'conv', label: 'Conversion', icon: 'Percent' },
    { id: 'cac', label: 'CAC', icon: 'Divide' },
  ],
  scene: funnelScene,
  cheat: [
    'AARRR: Acquisition, Activation, Retention, Referral, Revenue.',
    'Customers = visitors × step 1 rate × step 2 rate × step 3 rate.',
    'Fix the weakest step first: it usually costs less than buying more traffic.',
    'CAC = spend ÷ customers. Compare it with profit per customer (LTV).',
  ],
  steps: [
    {
      tag: 'PROBLEM',
      title: 'Every business is a leaky pipe',
      body:
        'People do not go straight from "never heard of you" to "paid". They drop off at every step. The dots here are visitors; watch where they disappear.',
      example: {
        label: 'Example (illustrative numbers)',
        text: 'Out of 1,000 visitors: 400 engage, 100 sign up, 30 buy. That is 3% overall, and most of the loss is in the middle.',
      },
      note: { label: 'Note', text: 'This is a live simulation, so the counters wobble. One dot stands for 10 people.' },
      state: {
        show: ['visit', 'engaged', 'signup', 'buy'],
        counts: true,
        unit: 10,
        flows: [fl(['l1', 'l2', 'l3'], 6, 'visit', [0.4, 0.25, 0.3])],
      },
      metrics: { visitors: '1,000', cust: '30', conv: '3.0%' },
    },
    {
      tag: 'TECHNIQUE',
      title: 'Name the stages (AARRR)',
      body:
        'The "pirate metrics" give every step a name: Acquisition, Activation, Retention, Referral, Revenue. Here we use a short version: people arrive, engage, sign up, pay, then refer others.\n\nNaming stages lets you ask a sharp question: which one is weakest?',
      state: {
        counts: true,
        unit: 10,
        labels: {
          visit: 'Acquisition',
          engaged: 'Activation',
          signup: 'Retention',
          buy: 'Revenue',
          refer: 'Referral',
        },
        flows: [fl(['l1', 'l2', 'l3', 'l4', 'l5'], 5, 'visit', [0.4, 0.25, 0.3, 0.25, 0.5])],
      },
    },
    {
      tag: 'EXAMPLE',
      title: 'Find the biggest leak with maths',
      body:
        'Multiply the steps. Then ask what happens if one step improves a little.',
      example: {
        label: 'Worked example',
        text:
          '1,000 visitors × 40% engage = 400\n400 × 25% sign up = 100\n100 × 30% buy = 30 customers\n\nNow lift sign-ups from 25% to 35%:\n400 × 35% = 140 → 140 × 30% = 42 customers (+40%).',
      },
      note: { label: 'Key idea', text: 'A 10-point gain on the weakest step often beats doubling traffic.' },
      state: {
        show: ['visit', 'engaged', 'signup', 'buy'],
        hl: 'signup',
        calc: [
          '1,000 × 40% = 400 engaged',
          '400 × 25% = 100 sign-ups',
          '100 × 30% = 30 customers',
          'Sign-ups at 35%: 400 × 35% × 30% = 42 (+40%)',
        ],
      },
    },
    {
      tag: 'BEFORE/AFTER',
      title: 'Fix the leak: the sign-up page',
      body:
        'A sign-up page should answer three questions fast: what do I get, how hard is it, and is it safe?',
      example: {
        label: 'Before / after',
        text:
          'Before: "Welcome to Acme CRM. Sign up for updates." with 6 fields.\n\nAfter: "Sort your first 10 leads in 5 minutes. Free." with 2 fields (name, email) and a note: "No card needed."',
      },
      state: {
        show: ['visit', 'engaged', 'signup', 'buy'],
        hl: 'signup',
        counts: true,
        unit: 10,
        flows: [fl(['l1', 'l2', 'l3'], 6, 'visit', [0.4, 0.35, 0.3])],
      },
      metrics: { cust: '42', conv: '4.2%' },
    },
    {
      tag: 'EXAMPLE',
      title: 'Cost per customer (CAC)',
      body:
        'Marketing is only "working" if a customer is worth more than they cost to win.',
      example: {
        label: 'Worked example',
        text:
          'Ad spend: $900.\nBefore the fix: $900 ÷ 30 = $30 per customer.\nAfter the fix: $900 ÷ 42 = $21.43 per customer.\n\nSame spend, 29% cheaper customers (21.43 ÷ 30 = 0.71).',
      },
      note: { label: 'Rule of thumb', text: 'If profit per customer over their lifetime (LTV) is not clearly above CAC, do not scale yet.' },
      state: {
        hl: 'buy',
        calc: ['$900 ÷ 30 = $30.00 CAC', '$900 ÷ 42 = $21.43 CAC', 'Same budget, more customers'],
      },
      metrics: { cac: '$21.43' },
    },
    {
      tag: 'CASE',
      title: 'Close the loop: referrals',
      body:
        'The last arrow sends happy customers back to the top as new visitors, for free.\n\nDropbox\'s referral programme is the classic case: it rewarded both the person who invited and the friend who joined with extra storage, so each new user became a small acquisition channel.',
      note: { label: 'Pitfall', text: 'A referral loop amplifies what is already good. If the product disappoints, it only spreads the disappointment faster.' },
      state: {
        hl: 'refer',
        counts: true,
        unit: 10,
        flows: [fl(['l1', 'l2', 'l3', 'l4', 'l5'], 5, 'visit', [0.4, 0.35, 0.3, 0.3, 0.5])],
      },
    },
  ],
}

const m3: Lesson = {
  slug: 'social-proof-and-scarcity',
  track: 'persuasion',
  title: 'Social Proof, Scarcity & Anchoring',
  minutes: 10,
  level: 'Beginner',
  hook: 'Three of the strongest nudges in Cialdini-style persuasion, and the line you should not cross.',
  learn: [
    { text: 'How social proof lowers doubt', step: 1 },
    { text: 'Why specific proof beats vague proof', step: 2 },
    { text: 'When scarcity is honest and when it is not', step: 3 },
    { text: 'How anchoring changes what a price feels like', step: 4 },
    { text: 'A 3-question test for ethical persuasion', step: 6 },
  ],
  metrics: [
    { id: 'conv', label: 'Conversion (illustrative)', icon: 'Percent' },
    { id: 'trust', label: 'Trust', icon: 'Heart' },
  ],
  scene: pageScene,
  cheat: [
    'Social proof: show that people like the visitor chose this. Be specific.',
    'Scarcity: only use limits that are real (seats, stock, a real deadline).',
    'Anchoring: show the reference price first, then the offer price.',
    'Reciprocity: give something useful first.',
    'Test: is it true, would they still choose it if they knew everything, does it help them?',
  ],
  steps: [
    {
      tag: 'PROBLEM',
      title: 'People copy people',
      body:
        'When we are unsure, we look at what others like us did. A bare offer leaves visitors alone with their doubts, and most leave.\n\nThe numbers below are illustrative, not real benchmarks.',
      example: {
        label: 'Before / after',
        text: 'Before: "Great product. Buy now."\n\nAfter: "4.8 ★ from 1,240 reviews. 312 bakeries use it."',
      },
      state: {
        show: ['see', 'doubt', 'decide', 'buy'],
        counts: true,
        unit: 10,
        flows: [fl(['a', 'c', 'e'], 6, 'visit', [1, 0.7, 0.08])],
      },
      metrics: { conv: '≈ 2%', trust: 'low' },
    },
    {
      tag: 'TECHNIQUE',
      title: 'Add proof, and make it specific',
      body:
        'A second path opens: proof answers the doubt. Vague proof ("loved by many") is easy to ignore; specific proof is believable.',
      example: {
        label: 'Before / after',
        text:
          'Vague: "Trusted by teams everywhere."\nSpecific: "Used by 312 bakeries. Sam from Lyon booked 3 orders yesterday."\n\nA real name, a real number, a real place.',
      },
      state: {
        hl: 'proof',
        counts: true,
        unit: 10,
        flows: [fl(['a', 'c', 'e'], 3, 'visit', [1, 0.7, 0.08]), fl(['b', 'd', 'e'], 3, 'visit', [1, 0.95, 0.2])],
      },
      metrics: { conv: '≈ 3.5%', trust: 'higher' },
    },
    {
      tag: 'PITFALL',
      title: 'Scarcity must be true',
      body:
        'People value what might disappear. That works only when the limit is real: seats, stock, or a genuine deadline.\n\nFake timers that reset on every visit break trust the moment someone notices.',
      example: {
        label: 'Honest vs fake',
        text:
          'Honest: "12 seats left. Doors close Friday 18:00 because the venue holds 40."\n\nFake: a countdown that restarts when you reload the page.',
      },
      note: { label: 'Rule', text: 'If you would be embarrassed to explain the limit, do not use it.' },
      state: {
        hl: 'decide',
        callout: { node: 'decide', text: '12 seats left (real limit)' },
        counts: true,
        unit: 10,
        flows: [fl(['b', 'd', 'e'], 5, 'visit', [1, 0.95, 0.24])],
      },
      metrics: { conv: '≈ 4%' },
    },
    {
      tag: 'EXAMPLE',
      title: 'Anchoring: the first number sets the scale',
      body:
        'We judge a price against the first number we see. Show the reference first, then the offer. The reference must be a price you really charge or have charged.',
      example: {
        label: 'Worked example',
        text:
          'Course price: $199 (what it sells for after launch week).\nLaunch price: $79 until Friday.\n\n$79 feels like a gain next to $199. Without the $199, it is just "$79".\n\nSaving = 199 − 79 = $120 (60%).',
      },
      state: { hl: 'decide', calc: ['$199 → $79', 'Saving: $120 (60%)', 'Only if $199 is a real price'] },
    },
    {
      tag: 'TECHNIQUE',
      title: 'Reciprocity: give first',
      body:
        'When someone gives us something useful, we feel like returning the favour. Free, genuinely useful help earns attention and a fair hearing.',
      example: {
        label: 'Example',
        text: 'A bakery gives away a free "10-minute birthday cake planner" PDF. People who download it are far more likely to order than cold visitors, because they already got value.',
      },
      state: { hl: 'see', counts: true, unit: 10, flows: [fl(['b', 'd', 'e'], 5, 'lead', [1, 0.95, 0.25])] },
    },
    {
      tag: 'PITFALL',
      title: 'Persuade, do not manipulate',
      body:
        'Persuasion helps people choose something that is good for them, faster. Manipulation hides facts or pushes people into choices they would regret.\n\nBefore you publish, ask three questions:\n\n- Is it true?\n- Would they still choose it if they knew everything I know?\n- Does it actually help them?',
      note: { label: 'Key idea', text: 'If any answer is no, change the message, not the buyer.' },
      state: { hl: 'buy', callout: { node: 'buy', text: 'Yes, because it is true' } },
      metrics: { trust: 'kept' },
    },
  ],
}

const m4: Lesson = {
  slug: 'handling-objections',
  track: 'selling',
  title: 'Handling Objections',
  minutes: 9,
  level: 'Intermediate',
  hook: 'An objection is the buyer still talking to you. Learn the four moves that keep trust and move forward.',
  learn: [
    { text: 'Why objections signal interest', step: 1 },
    { text: 'Acknowledge before you answer', step: 2 },
    { text: 'Ask to find the real reason', step: 3 },
    { text: 'Answer with proof, not pressure', step: 4 },
    { text: 'Close on a clear next step', step: 5 },
  ],
  metrics: [{ id: 'trust', label: 'Trust', icon: 'Heart' }],
  scene: objectionScene,
  cheat: [
    'Four moves: Acknowledge, Ask, Answer, Agree on a next step.',
    'Common objections: price, timing, trust, need, authority.',
    'Never argue. Reflect, then ask a question.',
    '"Compared to what?" turns "too expensive" into a real conversation.',
  ],
  steps: [
    {
      tag: 'PROBLEM',
      title: 'An objection is not a "no"',
      body:
        'A bored buyer says nothing. A buyer who says "that is expensive" is still thinking about buying. Most objections fall into five groups:\n\n- Price ("too expensive")\n- Timing ("not now")\n- Trust ("I do not know you")\n- Need ("we are fine as we are")\n- Authority ("I must ask my boss")',
      state: { show: ['pros', 'obj'], hl: 'obj', meters: { obj: 0.35 }, flows: [fl(['a'], 0.9, 'msg', undefined, true)] },
      metrics: { trust: '35%' },
    },
    {
      tag: 'TECHNIQUE',
      title: 'Move 1: Acknowledge',
      body:
        'Arguing makes people dig in. First show you heard them, in your own words.',
      example: {
        label: 'Before / after',
        text:
          'Before:\n> "It is not expensive, it is worth it!"\n\nAfter:\n> "That is fair. It is a real investment, and you should be sure about it."',
      },
      state: {
        show: ['pros', 'obj', 'ack'],
        hl: 'ack',
        meters: { obj: 0.5 },
        flows: [fl(['a', 'b'], 0.9, 'msg', undefined, true)],
      },
      metrics: { trust: '50%' },
    },
    {
      tag: 'TECHNIQUE',
      title: 'Move 2: Ask',
      body:
        'The stated objection is often not the real one. A calm question finds what sits behind it.',
      example: {
        label: 'Example script',
        text:
          '> "When you say it is expensive, is that compared to something you are using now, or to your budget for this quarter?"\n\nTwo very different answers need two different responses.',
      },
      state: {
        show: ['pros', 'obj', 'ack', 'ask'],
        hl: 'ask',
        meters: { obj: 0.65 },
        flows: [fl(['a', 'b', 'c'], 0.9, 'msg', undefined, true)],
      },
      metrics: { trust: '65%' },
    },
    {
      tag: 'TECHNIQUE',
      title: 'Move 3: Answer with proof',
      body:
        'Now answer the real objection with evidence: a number, a story, a guarantee. Keep it short and let them respond.',
      example: {
        label: 'Worked example',
        text:
          'Real objection: "We are paying $150 a month for a spreadsheet and it costs us time."\n\n> "Teams like yours save about 4 hours a week. At $25 an hour that is $400 a month. It pays for itself in the first week, and there is a 30-day refund."\n\n4 h × 4 weeks × $25 = $400.',
      },
      state: {
        show: ['pros', 'obj', 'ack', 'ask', 'ans'],
        hl: 'ans',
        meters: { obj: 0.8 },
        calc: ['4 h × 4 weeks × $25 = $400 / month', '$400 saved vs $150 cost'],
        flows: [fl(['a', 'b', 'c', 'd'], 0.9, 'msg', undefined, true)],
      },
      metrics: { trust: '80%' },
    },
    {
      tag: 'TECHNIQUE',
      title: 'Move 4: Agree on a next step',
      body:
        'Do not end with "so, what do you think?". Agree on a small, specific next step with a date.',
      example: {
        label: 'Before / after',
        text:
          'Before: "Let me know if you have questions."\n\nAfter: "Shall we start a 2-week trial on Monday? I will send the set-up link today."',
      },
      state: { hl: 'next', meters: { obj: 0.9 }, flows: [fl(['a', 'b', 'c', 'd', 'e'], 0.9, 'sale')] },
      metrics: { trust: '90%' },
    },
    {
      tag: 'PITFALL',
      title: 'What not to do',
      body:
        'Three habits that destroy trust:\n\n- Talking over the buyer\n- Dropping the price straight away (it signals the price was made up)\n- Inventing urgency\n\nIf the answer is truly "no", thank them and leave the door open. People remember how they were treated.',
      note: { label: 'Try it', text: 'Write down the 3 objections you hear most, then draft Acknowledge, Ask, Answer for each.' },
      state: { hl: 'obj', meters: { obj: 0.9 } },
    },
  ],
}

const m5: Lesson = {
  slug: 'write-a-30-second-script',
  track: 'script',
  title: 'Write a 30-Second Video Script',
  minutes: 9,
  level: 'Beginner',
  hook: 'Viewers decide in three seconds. Write the hook first, then give every second a job.',
  learn: [
    { text: 'Why the first 3 seconds decide everything', step: 1 },
    { text: 'A hook with visual, voice and text', step: 2 },
    { text: 'How to state the problem in one line', step: 3 },
    { text: 'Why proof beats claims', step: 4 },
    { text: 'The word budget for 30 seconds', step: 6 },
  ],
  metrics: [
    { id: 'hold', label: 'Viewers at end', icon: 'Eye' },
    { id: 'words', label: 'Word budget', icon: 'Type' },
  ],
  scene: scriptScene,
  cheat: [
    'Structure: Hook (0-3 s) · Problem · Solution · Proof · One call to action.',
    'Hook = visual + spoken line + on-screen text, all in the first 3 seconds.',
    'Speaking pace ≈ 2.5 words per second → 30 s ≈ 75 words.',
    'One video, one message, one action.',
    'Read it out loud and time it before you shoot.',
  ],
  steps: [
    {
      tag: 'PROBLEM',
      title: 'Viewers decide in three seconds',
      body:
        'Every second of a video loses some viewers. The biggest drop is at the start. Watch the retention here: about 4 in 10 are gone after the hook.\n\nIllustrative numbers, but the shape is real.',
      state: {
        counts: true,
        unit: 10,
        flows: [fl(['a', 'b', 'c', 'd'], 6, 'view', [0.6, 0.85, 0.9, 0.8])],
      },
      metrics: { hold: '≈ 37%' },
    },
    {
      tag: 'BEFORE/AFTER',
      title: 'Write the hook first',
      body:
        'A strong hook has three layers at once: something to see, something to hear, and a line of text on screen. Lead with a result, a question, or a surprise. Never lead with your name.',
      example: {
        label: 'Before / after',
        text:
          'Before (weak):\n> "Hi guys, today I want to tell you about our new bottle."\n\nAfter (strong):\n> "This bottle kept my coffee hot for 11 hours. Here is the test."\n\nVisual: steam rising from the cup.\nText on screen: "Hot after 11 hours?"',
      },
      state: {
        hl: 'hook',
        show: ['hook', 'problem'],
        counts: true,
        unit: 10,
        flows: [fl(['a'], 6, 'view', [0.75])],
      },
      metrics: { hold: '≈ 75% pass the hook' },
    },
    {
      tag: 'TECHNIQUE',
      title: 'State the problem in one line',
      body:
        'Name the pain the viewer already feels, in their words. One sentence. If you need two, the idea is too big for 30 seconds.',
      example: {
        label: 'Example',
        text: '> "Cold coffee by 10 a.m. is the worst start to a workday."',
      },
      state: {
        hl: 'problem',
        show: ['hook', 'problem', 'solution'],
        counts: true,
        unit: 10,
        flows: [fl(['a', 'b'], 6, 'view', [0.75, 0.9])],
      },
    },
    {
      tag: 'TECHNIQUE',
      title: 'Proof beats claims',
      body:
        'Anyone can say "best quality". Show it: a test, a number, a real customer, a before and after shot.',
      example: {
        label: 'Before / after',
        text:
          'Claim: "Keeps drinks hot for ages."\n\nProof: a thermometer in frame: 91 °C at start, 74 °C after 11 hours.',
      },
      state: {
        hl: 'proof',
        counts: true,
        unit: 10,
        flows: [fl(['a', 'b', 'c'], 6, 'view', [0.75, 0.9, 0.92])],
      },
    },
    {
      tag: 'EXAMPLE',
      title: 'One call to action. Then stop.',
      body:
        'Tell people the single next step, give a reason to do it now, and end. Two asks split attention.',
      example: {
        label: 'A full 30-second script (about 70 words)',
        text:
          '0-3 s · HOOK · V: steam from a cup. VO: "This bottle kept my coffee hot for 11 hours. Here is the test."\n3-8 s · PROBLEM · V: cold mug on a desk. VO: "Cold coffee by ten ruins the morning."\n8-18 s · SOLUTION · V: pour into the bottle, close the lid. VO: "The Keep bottle has double walls and a lid that seals."\n18-26 s · PROOF · V: thermometer, 91 to 74 degrees. VO: "Eleven hours later: still 74. Over 3,000 people already use it."\n26-30 s · CTA · V: product + price on screen. VO: "Get yours this week at keep.example."',
      },
      state: {
        hl: 'cta',
        counts: true,
        unit: 10,
        flows: [fl(['a', 'b', 'c', 'd'], 6, 'view', [0.75, 0.9, 0.92, 0.85])],
      },
      metrics: { hold: '≈ 53%' },
    },
    {
      tag: 'TECHNIQUE',
      title: 'Read it out loud: the word budget',
      body:
        'People speak at about 2.5 words per second. Count your words before you shoot; a script that is too long will be rushed or cut.',
      example: {
        label: 'Worked example',
        text: '30 seconds × 2.5 words = 75 words.\n15 seconds × 2.5 = about 38 words.\n60 seconds × 2.5 = about 150 words.',
      },
      note: { label: 'Try it', text: 'Write your hook in 3 different ways and pick the one that makes you curious about the next line.' },
      state: { calc: ['30 s × 2.5 words/s = 75 words', '15 s → ~38 words', '60 s → ~150 words'] },
      metrics: { words: '≈ 75' },
    },
  ],
}

const m6: Lesson = {
  slug: 'plan-a-shoot-day',
  track: 'production',
  title: 'Plan a Shoot Day',
  minutes: 11,
  level: 'Beginner',
  hook: 'A calm shoot day is built on paper first: scenes, shot list, schedule, call sheet and a small budget.',
  learn: [
    { text: 'Why pre-production saves money', step: 1 },
    { text: 'How to break a script into scenes', step: 2 },
    { text: 'How to write a shot list', step: 3 },
    { text: 'How to order the day', step: 4 },
    { text: 'What goes on a call sheet', step: 5 },
    { text: 'How to budget a small shoot', step: 6 },
  ],
  metrics: [
    { id: 'setups', label: 'Setups', icon: 'Clapperboard' },
    { id: 'hours', label: 'Shoot hours', icon: 'Clock' },
    { id: 'budget', label: 'Budget', icon: 'DollarSign' },
  ],
  scene: shootScene,
  cheat: [
    'Pre-production: script → scene breakdown → shot list → schedule → call sheet.',
    'Shot types: wide (context), medium (action), close-up (emotion/detail), insert (object).',
    'Order the day by location and light, not by story.',
    'Budget = crew + gear + locations + props + music + 10% contingency.',
    'Audio first: viewers forgive soft focus, not bad sound.',
  ],
  steps: [
    {
      tag: 'PROBLEM',
      title: 'Mistakes are cheap on paper',
      body:
        'Forgetting a prop at the shoot costs a crew\'s time. Forgetting it on paper costs a line in a list. That is the whole point of pre-production.\n\nThe pipeline: script, shot list, call sheet, shoot day, edit.',
      state: { hl: 'script', show: ['script', 'shots', 'call', 'day', 'edit'], flows: [fl(['a', 'b', 'c', 'd'], 1, 'msg')] },
    },
    {
      tag: 'EXAMPLE',
      title: 'Break the script into scenes',
      body:
        'For each scene, list where it happens, when (day/night), who is in it, and what you need to bring.',
      example: {
        label: 'Scene breakdown (from the 30-second bottle ad)',
        text:
          'Scene 1 · INT. KITCHEN · MORNING\nPeople: 1 actor\nProps: kettle, mug, bottle, thermometer\n\nScene 2 · INT. OFFICE DESK · DAY\nPeople: 1 actor\nProps: cold mug, laptop\n\nScene 3 · PRODUCT SHOT · STUDIO CORNER\nPeople: none\nProps: bottle, white card, small light',
      },
      state: { hl: 'script', show: ['script', 'shots', 'call', 'day', 'edit'], flows: [fl(['a'], 1, 'msg')] },
      metrics: { setups: '—' },
    },
    {
      tag: 'TECHNIQUE',
      title: 'Write a shot list',
      body:
        'A shot list is every camera setup you need, in plain words. Cover each scene with a wide shot for context, a medium for action, and a close-up for detail.',
      example: {
        label: 'Shot list (excerpt)',
        text:
          '1A · Kitchen · WIDE · actor pours coffee\n1B · Kitchen · MEDIUM · pours into bottle, closes lid\n1C · Kitchen · CLOSE-UP · steam rising (hook shot)\n2A · Desk · MEDIUM · actor sips cold coffee, grimaces\n3A · Studio · INSERT · thermometer 91 → 74',
      },
      note: { label: 'Key idea', text: 'Shoot the hook shot (1C) twice. It carries the whole video.' },
      state: { hl: 'shots', flows: [fl(['a', 'b'], 1, 'msg')] },
      metrics: { setups: '6' },
    },
    {
      tag: 'EXAMPLE',
      title: 'Order the day by location and light',
      body:
        'Do not shoot in story order. Group setups by location, and place anything that needs morning light early. Allow about 25 minutes per setup, more for complex ones.',
      example: {
        label: 'Worked example',
        text:
          '6 setups × 25 min = 150 min = 2.5 hours of pure shooting.\nAdd set-up, lunch, reset: plan a 6-hour day.\n\n08:30 Call · 09:00 Kitchen (1A, 1B, 1C) · 11:00 Desk (2A) · 12:00 Lunch · 12:45 Studio (3A) · 14:30 Wrap',
      },
      state: { hl: 'call', calc: ['6 setups × 25 min = 2.5 h', 'Plan a 6 h day (setup, lunch, reset)'] },
      metrics: { hours: '6' },
    },
    {
      tag: 'TECHNIQUE',
      title: 'The call sheet',
      body:
        'One page that tells everyone where to be and when. Send it the day before.',
      example: {
        label: 'What goes on it',
        text:
          '- Date, location, parking and address\n- Call time for each person\n- The schedule for the day\n- Contacts (producer, director, location owner)\n- Weather and sunset time\n- Nearest hospital (just in case)',
      },
      state: { hl: 'call', flows: [fl(['a', 'b', 'c'], 1, 'msg')] },
    },
    {
      tag: 'EXAMPLE',
      title: 'Budget a small shoot',
      body:
        'A simple budget has five lines and a safety margin. Always add contingency: something will cost more than planned.',
      example: {
        label: 'Worked example (illustrative prices)',
        text:
          'Crew: 2 people × $150 = $300\nGear rental (light, mic): $120\nLocation: $0 (a friend\'s kitchen)\nProps: $40\nMusic licence: $30\nSubtotal: $490\nContingency 10%: $49\nTotal: $539',
      },
      note: { label: 'Pitfall', text: 'Spend on sound and light before a better camera. A phone with a good mic beats a great camera with a bad one.' },
      state: {
        hl: 'day',
        meters: { day: 0.54 },
        calc: ['300 + 120 + 0 + 40 + 30 = $490', '10% contingency = $49', 'Total: $539'],
        flows: [fl(['a', 'b', 'c', 'd'], 1.2, 'cash')],
      },
      metrics: { budget: '$539' },
    },
  ],
}

const baseLessons: Lesson[] = [m1, m2, m3, m4, m5, m6, ...moreLessons, ...moreLessons2, ...moreLessons3, ...lessonsA, ...lessonsB, ...lessonsC, ...lessonsD, ...lessonsE, ...lessonsF, ...lessonsG, ...lessonsH, ...lessonsI, ...lessonsJ]
export const lessons: Lesson[] = baseLessons.map((l) => ({ ...l, steps: l.steps.map((s, i) => ({ ...s, ...(deeper[l.slug]?.[i] ? { more: deeper[l.slug][i] } : {}) })) }))
export const lessonBySlug = (slug: string) => lessons.find((l) => l.slug === slug)
