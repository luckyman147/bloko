import type { Lesson, SceneDef } from '../types'
import { chain5, fl } from './scenes'

/** Video scripts and production lessons. All example numbers and prices are illustrative. */

/* ------------------------------------------------------------------ */
/* 1. Why video sells                                                  */
/* ------------------------------------------------------------------ */

const whyVideoScene: SceneDef = {
  id: 'whyvideo',
  nodes: [
    { id: 'viewer', x: 110, y: 220, label: 'Viewer', sub: 'lands on the page', icon: 'Eye', tone: 'blue', crowd: true },
    { id: 'show', x: 400, y: 70, label: 'Shows it', sub: 'sees it work', icon: 'Video', tone: 'coral' },
    { id: 'trust', x: 400, y: 220, label: 'Builds trust', sub: 'a real face and voice', icon: 'Heart', tone: 'violet' },
    { id: 'fast', x: 400, y: 370, label: 'Saves time', sub: 'understood in seconds', icon: 'Clock', tone: 'yellow' },
    { id: 'act', x: 690, y: 220, label: 'Acts', sub: 'clicks, buys', icon: 'MousePointerClick', tone: 'mint' },
  ],
  links: [
    { id: 'v1', from: 'viewer', to: 'show' },
    { id: 'v2', from: 'viewer', to: 'trust' },
    { id: 'v3', from: 'viewer', to: 'fast' },
    { id: 'o1', from: 'show', to: 'act' },
    { id: 'o2', from: 'trust', to: 'act' },
    { id: 'o3', from: 'fast', to: 'act' },
  ],
}

const whyVideoSells: Lesson = {
  slug: 'why-video-sells',
  track: 'script',
  title: 'Why Video Sells',
  minutes: 8,
  level: 'Beginner',
  hook: 'Video does three jobs that a paragraph of text struggles with: it shows, it builds trust and it saves time.',
  learn: [
    { text: 'Why text alone loses busy people', step: 1 },
    { text: 'The three jobs video does for a sale', step: 2 },
    { text: 'How to work out what a video is worth', step: 3 },
    { text: 'How to turn a claim into a demonstration', step: 4 },
    { text: 'Why video cannot rescue a weak offer', step: 5 },
  ],
  metrics: [
    { id: 'visits', label: 'Visitors', icon: 'Users' },
    { id: 'sales', label: 'Sales', icon: 'ShoppingCart' },
    { id: 'rate', label: 'Conversion', icon: 'Percent' },
    { id: 'extra', label: 'Extra profit', icon: 'DollarSign' },
  ],
  scene: whyVideoScene,
  cheat: [
    'Video does three jobs: show it, build trust, save time.',
    'Show the result instead of describing it.',
    'Value of a video = extra sales × profit per sale, compared with its cost.',
    'Test one video against none. Never promise a lift.',
    'A weak offer stays weak on camera.',
  ],
  steps: [
    {
      tag: 'PROBLEM',
      title: 'Busy people skim, and text is slow',
      body: `A visitor gives a page a few seconds. A block of text asks them to read, imagine the product, and decide whether to believe you, all at once. Many people will not do that work and will leave.

Video removes some of that work. The viewer can watch the thing happen, hear a human voice and understand the idea without reading a line.`,
      example: {
        label: 'Example (illustrative)',
        text: `2,000 visitors reach a product page. 40 of them buy. That is a 2% conversion rate, and 1,960 people leave without buying. Some of them left because they never understood the product in time.`,
      },
      state: {
        counts: true,
        unit: 10,
        flows: [fl(['v3', 'o3'], 5, 'visit', [0.2, 1])],
        labels: { fast: 'most skim and leave' },
      },
      metrics: { visits: '2,000', sales: '40', rate: '2%' },
    },
    {
      tag: 'TECHNIQUE',
      title: 'Three jobs: show, trust, save time',
      body: `A good sales video does three jobs.

- **Show it.** A demonstration proves more than an adjective.
- **Build trust.** A real face, voice and place make a business feel like people.
- **Save time.** Fifteen seconds of picture can carry what takes a page of text.

Pick the job that matters most for your product, and design the first seconds around it.`,
      example: {
        label: 'Same message, two ways',
        text: `Text: "Our flask keeps soup hot for hours."\n\nVideo line: "Watch this: soup poured at 8 a.m. Same flask, opened at noon. Still steaming."`,
      },
      note: { label: 'Key idea', text: 'Do not say the claim. Show the proof, and keep the claim true.' },
      state: {
        hl: 'show',
        flows: [fl(['v1', 'o1'], 2, 'view'), fl(['v2', 'o2'], 2, 'view'), fl(['v3', 'o3'], 2, 'view')],
      },
    },
    {
      tag: 'EXAMPLE',
      title: 'Work out what a video is worth',
      body: `Before you spend money, put a number on the upside. The value of a video is the extra sales it brings, times the profit on each sale, compared with what it cost to make.

These numbers are illustrative. Your real lift could be bigger, smaller or zero, and you only find out by testing.`,
      example: {
        label: 'Worked example (illustrative)',
        text: `Without video: 2,000 visitors × 2% = 40 sales.\nWith video, if conversion reaches 2.6%: 2,000 × 2.6% = 52 sales.\nExtra sales: 52 − 40 = 12.\nProfit per sale $30: 12 × $30 = $360 extra for each 2,000 visitors.\n\nIf the video cost $600: $600 ÷ $360 = 1.67, so it pays for itself after about 3,333 visitors (1.67 × 2,000).`,
      },
      state: {
        hl: 'act',
        calc: ['2,000 × 2.6% = 52 sales', '52 − 40 = 12 extra sales', '12 × $30 = $360 extra', '$600 ÷ $360 × 2,000 ≈ 3,333'],
        counts: true,
        unit: 10,
        flows: [fl(['v1', 'o1'], 4, 'sale', [0.6, 0.35])],
      },
      metrics: { visits: '2,000', sales: '52', rate: '2.6%', extra: '$360' },
    },
    {
      tag: 'BEFORE/AFTER',
      title: 'Open on the result, not the logo',
      body: `The most common waste is a video that spends its first seconds on a logo and a greeting. The viewer has not yet been given a reason to stay.

Rewrite the opening so the first line shows the outcome or the problem.`,
      example: {
        label: 'Opening line, before and after',
        text: `Before (4 seconds of intro): "Hello and welcome to Noon Flask. We are a family company that makes flasks."\n\nAfter (first 3 seconds): a hand lifts the lid at noon and steam rises. Voice: "Soup made at 8. Still hot at lunch."\n\nThe logo can arrive at the end, with the call to action. Noon Flask is a made-up product.`,
      },
      note: { label: 'Try it', text: 'Take one product page you know. Write the one thing you could film in three seconds that proves its main promise.' },
      state: { hl: 'show', callout: { node: 'show', text: 'result first, logo last' }, flows: [fl(['v1', 'o1'], 3, 'view', [0.8, 0.8])] },
    },
    {
      tag: 'PITFALL',
      title: 'Video cannot rescue a weak offer',
      body: `A video makes a page clearer and more human. It does not make a product wanted, a price fair or a promise true. If the offer is weak, a polished video simply shows more people the weak offer.

- Never film a claim you cannot support.
- Do not promise results to every viewer. If a result is typical only for some people, say so.
- Test: run the page with the video and without it for the same time, and compare the conversion rates.
- Add captions, because some people watch with the sound off.`,
      example: {
        label: 'How to read a test (illustrative)',
        text: `Page A (no video): 1,000 visitors, 20 sales = 2.0%.\nPage B (video): 1,000 visitors, 26 sales = 2.6%.\n\nA gap this small on so few people may be luck. Keep the test running until you have a few hundred sales, not a few dozen.`,
      },
      note: { label: 'Pitfall', text: 'One good week is not proof. Compare like with like, and over enough time.' },
      state: {
        hl: 'act',
        callout: { node: 'act', text: 'test it, do not assume' },
        calc: ['A: 20 ÷ 1,000 = 2.0%', 'B: 26 ÷ 1,000 = 2.6%'],
      },
      metrics: { rate: '2.6%' },
    },
  ],
}

/* ------------------------------------------------------------------ */
/* 2. Founder story and testimonials                                   */
/* ------------------------------------------------------------------ */

const founderScene: SceneDef = {
  id: 'founderstory',
  h: 350,
  nodes: [
    { id: 'founder', x: 130, y: 95, label: 'Founder', sub: 'your real story', icon: 'User', tone: 'blue' },
    { id: 'story', x: 400, y: 95, label: 'Story', sub: 'before, moment, result', icon: 'BookOpen', tone: 'violet' },
    { id: 'video', x: 670, y: 95, label: 'Video', sub: 'edited honestly', icon: 'Clapperboard', tone: 'yellow' },
    { id: 'customer', x: 130, y: 245, label: 'Customer', sub: 'real, willing', icon: 'Heart', tone: 'coral' },
    { id: 'consent', x: 400, y: 245, label: 'Consent', sub: 'in writing', icon: 'ClipboardCheck', tone: 'mint' },
    { id: 'viewer', x: 670, y: 245, label: 'Viewer', sub: 'decides to trust', icon: 'Eye', tone: 'blue' },
  ],
  links: [
    { id: 'a', from: 'founder', to: 'story' },
    { id: 'b', from: 'story', to: 'video' },
    { id: 'c', from: 'customer', to: 'consent' },
    { id: 'd', from: 'consent', to: 'video' },
    { id: 'e', from: 'video', to: 'viewer' },
  ],
}

const founderStory: Lesson = {
  slug: 'founder-story-and-testimonials',
  track: 'script',
  title: 'Founder Story & Testimonials',
  minutes: 10,
  level: 'Beginner',
  hook: 'People trust people. A true founder story and honest customer words build that trust, and invented ones destroy it.',
  learn: [
    { text: 'Why truth and permission come first', step: 1 },
    { text: 'The four beats of a founder story', step: 2 },
    { text: 'How many customers to ask for the clips you need', step: 3 },
    { text: 'How to ask questions that get specific answers', step: 4 },
    { text: 'What makes a testimonial dishonest', step: 5 },
  ],
  metrics: [
    { id: 'words', label: 'Words', icon: 'Type' },
    { id: 'secs', label: 'Seconds', icon: 'Clock' },
    { id: 'asked', label: 'Asked', icon: 'Mail' },
    { id: 'clips', label: 'Usable clips', icon: 'Video' },
  ],
  scene: founderScene,
  cheat: [
    'Both formats only work if they are true. Never invent a story or a customer.',
    'Founder story: before, the moment, what you built, who it is for.',
    'Get written consent from every person on camera, and say where the clip will be used.',
    'Ask open questions: "what changed?" gets better answers than "did you like it?"',
    'Plan backwards: clips needed ÷ yes rate ÷ usable rate = people to ask.',
  ],
  steps: [
    {
      tag: 'PROBLEM',
      title: 'Strangers trust people before brands',
      body: `A viewer cannot touch your product. A founder who explains why they made it, and customers who describe what changed for them, answer the question "can I believe this?".

That only works while it is true. A founder story is **your** story, told plainly. A testimonial is a **real customer's** words, used with their permission. Invented versions are dishonest, and they can break advertising rules in many countries. This lesson is not legal advice: check the rules where you sell.`,
      note: { label: 'Key idea', text: 'Truth first, permission second, polish last.' },
      state: { hl: 'founder', flows: [fl(['a', 'b', 'e'], 1.5, 'msg', [1, 0.9, 0.7]), fl(['c', 'd', 'e'], 1.5, 'msg', [1, 1, 0.8])] },
    },
    {
      tag: 'TECHNIQUE',
      title: 'Four beats for a founder story',
      body: `Keep it short and human. Four beats are enough.

- **Before:** the situation that bothered you.
- **The moment:** what you tried and what failed, or what you noticed.
- **What you built:** the product, in one sentence.
- **Who it is for:** the person who will recognise themselves.

Use only events that happened. Small, real details are more believable than big dramatic claims.`,
      example: {
        label: 'Example script (made-up founder, illustrative)',
        text: `"Two years ago my daughter's lunch came home cold, again. I tried six food flasks. None kept soup warm until noon. So I spent a winter testing lids and linings in my garage. This is the result. It keeps soup warm until lunchtime and it fits a school bag. I made it for parents who are tired of cold lunches. Try it for thirty days, and if it fails, send it back."\n\nLength: 72 words ÷ 2.5 words a second = 28.8 seconds.`,
      },
      note: { label: 'Try it', text: 'Write your own four beats in four sentences first. If one sentence is not true, remove it.' },
      state: { hl: 'story', calc: ['72 words ÷ 2.5 = 28.8 s', 'About 29 seconds'], flows: [fl(['a', 'b'], 2, 'msg')] },
      metrics: { words: '72', secs: '29' },
    },
    {
      tag: 'EXAMPLE',
      title: 'Plan backwards for the clips you need',
      body: `Not everyone you ask will say yes, and not every yes will give you a clip with clear sound and a clear point. Work out how many people to ask.

Remember that each customer must agree freely. Do not pressure anyone, and do not hide that a clip may be used in marketing.`,
      example: {
        label: 'Worked example (illustrative rates)',
        text: `Goal: 3 usable clips.\nAbout 50% of those who agree give a usable clip: 3 ÷ 50% = 6 people who say yes.\nAbout 40% of those asked say yes: 6 ÷ 40% = 15 people to ask.\n\nCheck forwards: 15 × 40% = 6 yes, and 6 × 50% = 3 clips.`,
      },
      state: {
        hl: 'customer',
        calc: ['3 ÷ 50% = 6 say yes', '6 ÷ 40% = 15 to ask', 'Check: 15 × 40% × 50% = 3'],
        counts: true,
        unit: 1,
        flows: [fl(['c', 'd'], 3, 'msg', [0.4, 0.5])],
      },
      metrics: { asked: '15', clips: '3' },
    },
    {
      tag: 'BEFORE/AFTER',
      title: 'Ask open questions, keep their words',
      body: `"Great product, love it!" tells the viewer nothing. A specific answer does the work. Ask open questions and let the person answer in their own words.

- What were you using before?
- What was the problem?
- What changed after you started using it?
- Who would you recommend it to?

You may trim for length, but you must never change the meaning or add words they did not say.`,
      example: {
        label: 'Illustrative wording only',
        text: `Weak: "Great product, love it!"\n\nSpecific, if a real customer said it: "My son's soup was cold by ten every morning. Now it is warm at lunch, and he eats it."\n\nThe second one is only usable if a real customer said it, and agreed to its use.`,
      },
      state: { hl: 'customer', callout: { node: 'customer', text: 'their words, not yours' }, flows: [fl(['c'], 2, 'msg')] },
    },
    {
      tag: 'PITFALL',
      title: 'Consent in writing, and nothing invented',
      body: `Before you film or publish, get **written consent** from every person who appears. A short form or email reply is far better than a promise in a chat. It should say:

- what you will use (video, audio, name, job title)
- where it will appear (website, ads, social media)
- for how long, and how they can ask you to remove it

Then keep the file. Also avoid these:

- actors presented as customers
- reviews you wrote yourself
- a free product or payment that you do not disclose
- one exceptional result presented as typical

If you are unsure what the rules are where you sell, ask someone qualified.`,
      note: { label: 'Pitfall', text: 'One fake testimonial that is found out can cost you every real one.' },
      state: { hl: 'consent', callout: { node: 'consent', text: 'no consent, no clip' }, flows: [fl(['d', 'e'], 1.5, 'msg', [1, 0.9])] },
    },
  ],
}

/* ------------------------------------------------------------------ */
/* 3. Short-form vs long-form                                          */
/* ------------------------------------------------------------------ */

const lengthScene: SceneDef = {
  id: 'lengths',
  h: 350,
  nodes: [
    { id: 'cold', x: 130, y: 95, label: 'Cold viewers', sub: 'never heard of you', icon: 'Globe', tone: 'blue', crowd: true },
    { id: 'warm', x: 130, y: 245, label: 'Warm viewers', sub: 'already curious', icon: 'Eye', tone: 'violet' },
    { id: 'short', x: 400, y: 95, label: 'Short-form', sub: 'under 30 seconds', icon: 'Zap', tone: 'coral' },
    { id: 'long', x: 400, y: 245, label: 'Long-form', sub: 'one to three minutes', icon: 'Clapperboard', tone: 'yellow' },
    { id: 'act', x: 670, y: 170, label: 'Next step', sub: 'follow, click, buy', icon: 'MousePointerClick', tone: 'mint' },
  ],
  links: [
    { id: 'a', from: 'cold', to: 'short' },
    { id: 'b', from: 'warm', to: 'long' },
    { id: 'c', from: 'short', to: 'act' },
    { id: 'd', from: 'long', to: 'act' },
    { id: 'e', from: 'short', to: 'long' },
  ],
}

const shortVsLong: Lesson = {
  slug: 'short-form-vs-long-form',
  track: 'script',
  title: 'Short-form vs Long-form',
  minutes: 9,
  level: 'Intermediate',
  hook: 'Length is a decision about the viewer, not a preference. Choose it by who is watching and what they already know.',
  learn: [
    { text: 'How audience warmth decides length', step: 1 },
    { text: 'What a short video must do in its first seconds', step: 2 },
    { text: 'What a long video can do that a short one cannot', step: 3 },
    { text: 'How to cut one script into several clips', step: 4 },
    { text: 'How to fix a long video that loses people early', step: 5 },
  ],
  metrics: [
    { id: 'words', label: 'Words', icon: 'Type' },
    { id: 'secs', label: 'Seconds', icon: 'Clock' },
    { id: 'clips', label: 'Clips', icon: 'Scissors' },
  ],
  scene: lengthScene,
  cheat: [
    'Cold audience: short, one idea, hook in the first 2 to 3 seconds.',
    'Warm audience: long enough to answer questions and show proof.',
    'Seconds = words ÷ 2.5. Plan the length before you write.',
    'One long script can become several short clips, each with its own hook and call to action.',
    'Every length needs a reason to keep watching, not just the short ones.',
  ],
  steps: [
    {
      tag: 'PROBLEM',
      title: 'No length is right for everyone',
      body: `A stranger scrolling past gives you a moment and knows nothing about you. A person who already follows you, or just clicked "learn more", will give you more time and wants more detail.

So the question is not "what is the best length?". It is "who is watching, and what do they already know?".`,
      example: {
        label: 'Rule of thumb',
        text: `Cold audience: short, simple, one idea.\nWarm audience: longer, with detail and proof.\nBoth need a reason to keep watching.`,
      },
      state: {
        counts: true,
        unit: 10,
        flows: [fl(['a', 'c'], 5, 'visit', [0.3, 0.3]), fl(['b', 'd'], 2, 'lead', [0.6, 0.5])],
      },
    },
    {
      tag: 'TECHNIQUE',
      title: 'Short-form: one idea, fast hook',
      body: `Short videos are built for people who did not choose to watch. So:

- **Hook inside the first 2 to 3 seconds**: a result, a question or a surprising true fact.
- **One idea only.** If you have two, make two videos.
- **Captions on**, because many people watch silently.
- **End on one action**, such as follow, click or save.

Keep the script around 65 to 75 words for 26 to 30 seconds.`,
      example: {
        label: 'Check the length',
        text: `75 words ÷ 2.5 words a second = 30 seconds.\nA 30-second video needs about 75 words, including the hook and the call to action.`,
      },
      note: { label: 'Key idea', text: 'In a short video, every sentence must earn its seconds.' },
      state: { hl: 'short', calc: ['75 ÷ 2.5 = 30 s'], flows: [fl(['a', 'c'], 4, 'view', [0.5, 0.4])] },
      metrics: { words: '75', secs: '30' },
    },
    {
      tag: 'TECHNIQUE',
      title: 'Long-form: earn the time, then use it',
      body: `Long videos suit people who are already interested and need detail: how it works, who it is for, what it costs, what goes wrong. A simple structure keeps them watching.

- **Promise** in the first 10 seconds: what they will know by the end.
- **Chapters:** three to five parts, each with a clear point.
- **Proof** inside each part, not only at the end.
- **Call to action** at the end, and a short reminder in the middle.

Say what is coming, so viewers can decide to stay.`,
      example: {
        label: 'Outline for a 90-second explainer',
        text: `0 to 10 s: "In 90 seconds you will see how to keep soup warm all morning."\n10 to 30 s: the problem.\n30 to 60 s: how the flask works, shown.\n60 to 80 s: a real customer clip, with permission.\n80 to 90 s: price, guarantee, link.`,
      },
      state: { hl: 'long', flows: [fl(['b', 'd'], 2, 'lead', [0.7, 0.6])] },
    },
    {
      tag: 'EXAMPLE',
      title: 'One script, three short clips',
      body: `Write the long version once, then cut shorter clips from it. Each clip is its own video, so it needs its own hook and its own call to action. Do not just chop the middle out.

Illustrative numbers below.`,
      example: {
        label: 'Worked example (illustrative)',
        text: `Long script: 90 s × 2.5 = 225 words.\nEach short clip: 30 s × 2.5 = 75 words.\nAdd a hook of 8 words and a call to action of 8 words: 75 − 8 − 8 = 59 words of content per clip.\n3 clips × 59 = 177 words of content.\nLeft only in the long version: 225 − 177 = 48 words.`,
      },
      state: {
        hl: 'short',
        calc: ['90 × 2.5 = 225 words', '75 − 8 − 8 = 59 per clip', '3 × 59 = 177 words reused', '225 − 177 = 48 words left'],
        flows: [fl(['e'], 2, 'msg')],
      },
      metrics: { words: '225', secs: '90', clips: '3' },
    },
    {
      tag: 'BEFORE/AFTER',
      title: 'Fix a long video that loses people early',
      body: `A long video is not slow because it is long. It is slow when the first minute gives no reason to stay. Move the promise and the best proof to the start, and cut the introduction.`,
      example: {
        label: 'Before and after (made-up product)',
        text: `Before: "Hi everyone, thanks for joining. Let me start with our company history. We began in a garage..."\n\nAfter: "By the end you will know if this flask will keep your soup warm until lunch. First, watch it work."\n\nThe history can still appear later, as one chapter, for people who want it.`,
      },
      note: { label: 'Pitfall', text: 'Padding to reach a target length makes the whole video worse. Stop when the idea is complete.' },
      state: { hl: 'long', callout: { node: 'long', text: 'promise first, history later' }, flows: [fl(['b', 'd'], 3, 'lead', [0.8, 0.7])] },
    },
  ],
}

/* ------------------------------------------------------------------ */
/* 4. Product demo scripts                                             */
/* ------------------------------------------------------------------ */

const demoScene: SceneDef = {
  id: 'demo',
  h: 350,
  nodes: [
    { id: 'pain', x: 130, y: 95, label: 'The pain', sub: 'what they want fixed', icon: 'Frown', tone: 'coral' },
    { id: 'task', x: 400, y: 95, label: 'One task', sub: 'one job, not a tour', icon: 'Target', tone: 'blue' },
    { id: 'show', x: 670, y: 95, label: 'Show it', sub: 'a few clear actions', icon: 'Play', tone: 'violet' },
    { id: 'result', x: 670, y: 245, label: 'Result', sub: 'the finished outcome', icon: 'CircleCheck', tone: 'mint' },
    { id: 'skip', x: 400, y: 245, label: 'Leave out', sub: 'settings, side features', icon: 'X', tone: 'yellow' },
  ],
  links: [
    { id: 'a', from: 'pain', to: 'task' },
    { id: 'b', from: 'task', to: 'show' },
    { id: 'c', from: 'show', to: 'result' },
    { id: 'd', from: 'show', to: 'skip' },
  ],
}

const demoScripts: Lesson = {
  slug: 'product-demo-scripts',
  track: 'script',
  title: 'Product Demo Scripts',
  minutes: 9,
  level: 'Intermediate',
  hook: 'A demo is not a tour of features. It is one job, done in front of the viewer, from problem to result.',
  learn: [
    { text: 'Why a feature tour loses viewers', step: 1 },
    { text: 'The shape of a good demo', step: 2 },
    { text: 'How to time a 45-second demo', step: 3 },
    { text: 'How to rewrite a tour as a job', step: 4 },
    { text: 'How to keep a demo honest and clean', step: 5 },
  ],
  metrics: [
    { id: 'secs', label: 'Seconds', icon: 'Clock' },
    { id: 'words', label: 'Words', icon: 'Type' },
    { id: 'actions', label: 'Actions shown', icon: 'MousePointerClick' },
  ],
  scene: demoScene,
  cheat: [
    'Pick one job the viewer wants done, and demo only that.',
    'Show the result first, then the steps, then the result again.',
    'Narrate the benefit, not the button name.',
    'Use real product and clean data. Say so if you sped it up or edited it.',
    'Spoken time = total time × share spoken, then × 2.5 words a second.',
  ],
  steps: [
    {
      tag: 'PROBLEM',
      title: 'A feature tour is about you, not them',
      body: `The usual demo walks through menus: "here is the dashboard, here are the settings, here is the reports tab". The viewer is waiting for the moment it solves **their** problem, and it never arrives.

A good demo starts from a problem the viewer has and shows how one task gets done. Everything else is left out.`,
      example: {
        label: 'Two openings (made-up invoicing app)',
        text: `Tour: "Welcome to TidyBill. On the left you will find the dashboard..."\n\nJob: "Chasing a late invoice takes ten minutes. Watch it take ten seconds."`,
      },
      state: { hl: 'pain', flows: [fl(['a', 'b'], 2, 'view', [0.9, 0.5])] },
    },
    {
      tag: 'TECHNIQUE',
      title: 'The shape of a good demo',
      body: `Use a simple shape.

- **Result preview (about 5 seconds):** show the finished outcome first.
- **The task (3 to 5 actions):** one clear action at a time.
- **Benefit narration:** say what it does for them, not the name of the button.
- **Result and call to action:** show the outcome again, then one next step.

Cut anything the viewer does not need for this one task: settings, onboarding screens, side features.`,
      note: { label: 'Key idea', text: 'Narrate the benefit, not the button. "Reminder sent" beats "I click the blue button".' },
      state: { hl: 'show', flows: [fl(['b', 'c'], 2, 'view', [0.9, 0.9]), fl(['c'], 1, 'msg')] },
    },
    {
      tag: 'EXAMPLE',
      title: 'Time a 45-second demo',
      body: `Plan the clock before you write. Screen actions need silent moments, so you cannot fill every second with talking. Assume part of the video is quiet and work out the words that fit.

Illustrative numbers.`,
      example: {
        label: 'Worked example (illustrative)',
        text: `Result preview: 5 s.\n5 actions × 6 s = 30 s.\nCall to action: 10 s.\nTotal: 5 + 30 + 10 = 45 s.\n\nIf the voice is silent for 20% of the time, the voice runs for 45 × 80% = 36 s.\nAt 2.5 words a second: 36 × 2.5 = 90 words.`,
      },
      state: {
        hl: 'show',
        calc: ['5 + 5 × 6 + 10 = 45 s', '45 × 80% = 36 s spoken', '36 × 2.5 = 90 words'],
        flows: [fl(['b', 'c'], 3, 'view')],
      },
      metrics: { secs: '45', words: '90', actions: '5' },
    },
    {
      tag: 'BEFORE/AFTER',
      title: 'Rewrite the tour as a job',
      body: `Take a tour script and turn each feature into a step of one task. Anything that does not serve the task goes.`,
      example: {
        label: 'Script excerpt (made-up app, illustrative)',
        text: `Before: "Here is the clients tab. This is the filters menu. Here you can sort by date. This is the template editor."\n\nAfter: "Late payment? Open the client, tap Remind. The message is already written. Send. Done: the client has it in seconds, and you did not type a word."\n\nBefore: 4 features named, no result. After: 1 job, 3 actions, 1 clear result.`,
      },
      note: { label: 'Try it', text: 'List five features of your product. Circle the one that solves a pain the viewer already has. Demo that one.' },
      state: { hl: 'skip', callout: { node: 'skip', text: 'cut what is not the job' }, flows: [fl(['c'], 2, 'view'), fl(['d'], 1, 'msg', [0.2])] },
    },
    {
      tag: 'PITFALL',
      title: 'Keep the demo honest and clean',
      body: `A demo is a promise about what the product does. Keep it true.

- Show the real product, not a mock-up that does things it cannot do.
- If you sped up a slow step or cut a wait, say so on screen, for example "sped up".
- Do not show results that need special setup unless you say what the setup is.
- Clean the screen before recording: close personal tabs, hide notifications, and use fake or consented data, never real customer names, emails or amounts.
- Zoom in on what matters and slow the cursor so people can follow it.`,
      note: { label: 'Pitfall', text: 'Real customer data on screen is a privacy problem, and it cannot be taken back once published.' },
      state: { hl: 'result', callout: { node: 'result', text: 'true, clean, clear' }, flows: [fl(['c'], 2, 'view')] },
    },
  ],
}

/* ------------------------------------------------------------------ */
/* 5. Script review checklist                                          */
/* ------------------------------------------------------------------ */

const reviewScene = chain5('review', [
  ['hook', 'Hook', 'first 3 seconds', 'Zap'],
  ['idea', 'One idea', 'one promise', 'Target'],
  ['truth', 'True claims', 'proof and consent', 'ClipboardCheck'],
  ['action', 'One action', 'one next step', 'MousePointerClick'],
  ['read', 'Read aloud', 'length and ear', 'Clock'],
])

const reviewChecklist: Lesson = {
  slug: 'script-review-checklist',
  track: 'script',
  title: 'Script Review Checklist',
  minutes: 8,
  level: 'Beginner',
  hook: 'A script is cheapest to fix on paper. Run eight checks before anyone picks up a camera.',
  learn: [
    { text: 'Why reviewing before the shoot saves money', step: 1 },
    { text: 'How to check the length by counting words', step: 2 },
    { text: 'How to check every claim and permission', step: 3 },
    { text: 'What a marked-up script looks like', step: 4 },
    { text: 'How to get an honest outside read', step: 5 },
  ],
  metrics: [
    { id: 'words', label: 'Words', icon: 'Type' },
    { id: 'secs', label: 'Seconds', icon: 'Clock' },
    { id: 'passed', label: 'Checks passed', icon: 'CircleCheck' },
    { id: 'cost', label: 'Reshoot cost', icon: 'DollarSign' },
  ],
  scene: reviewScene,
  cheat: [
    'Hook in 3 seconds, one idea, one action.',
    'Length check: words ÷ 2.5 = seconds. Cut words, not speed.',
    'Every claim must be true and provable. Every person, song and place needs permission.',
    'Make sure it works with the sound off.',
    'Ask someone fresh to repeat your offer in one sentence.',
  ],
  steps: [
    {
      tag: 'PROBLEM',
      title: 'Mistakes cost more the later you find them',
      body: `A wrong line on paper takes a minute to change. The same wrong line found after filming can mean a second shoot day.

Review the script with a fixed checklist while changes are still cheap.`,
      example: {
        label: 'Worked example (illustrative costs)',
        text: `Reshoot: 2 people × 4 hours × $30 an hour = $240.\nPlus $60 for a location: $240 + $60 = $300.\nFixing the line on paper: about 15 minutes.`,
      },
      state: {
        hl: 'hook',
        calc: ['2 × 4 h × $30 = $240', '$240 + $60 = $300 reshoot'],
        flows: [fl(['a', 'b', 'c', 'd'], 3, 'msg', [0.9, 0.8, 0.8, 0.8])],
      },
      metrics: { cost: '$300' },
    },
    {
      tag: 'TECHNIQUE',
      title: 'The eight checks',
      body: `Go through these in order. Tick or fix each one.

- **1. Hook:** does the first line show a result or a problem, within 3 seconds?
- **2. One idea:** can you state the video's promise in one sentence?
- **3. Length:** does word count ÷ 2.5 fit the time you planned?
- **4. Claims:** is every claim true, and can you prove it?
- **5. Permission:** do you have consent for every person, song, logo and location?
- **6. One action:** is there a single, clear next step?
- **7. Sound off:** does it make sense with captions and pictures only?
- **8. Read aloud:** can you say every line without tripping?`,
      state: { hl: 'idea', flows: [fl(['a', 'b'], 2, 'msg')] },
      metrics: { passed: '0 of 8' },
    },
    {
      tag: 'EXAMPLE',
      title: 'Check the length by counting',
      body: `Count the words, divide by 2.5, and compare with your time. If it is over, cut words. Do not ask the speaker to talk faster, because that hurts clarity.

Illustrative numbers.`,
      example: {
        label: 'Worked example (illustrative)',
        text: `Draft: 88 words.\n88 ÷ 2.5 = 35.2 seconds.\nTarget: 30 seconds. Over by 5.2 seconds.\nWords to cut: 5.2 × 2.5 = 13.\n88 − 13 = 75 words, and 75 ÷ 2.5 = 30 seconds.`,
      },
      note: { label: 'Key idea', text: 'Cut the introduction and the second example first. Keep the hook, the proof and the action.' },
      state: { hl: 'read', calc: ['88 ÷ 2.5 = 35.2 s', '35.2 − 30 = 5.2 s over', '5.2 × 2.5 = 13 words to cut', '88 − 13 = 75 words = 30 s'], flows: [fl(['d'], 2, 'msg')] },
      metrics: { words: '75', secs: '30', passed: '3 of 8' },
    },
    {
      tag: 'BEFORE/AFTER',
      title: 'Mark up the claims and the action',
      body: `Check four and five by underlining every claim and every person, song or place. For each, write where the proof or the permission is. If you cannot, change the line.`,
      example: {
        label: 'Made-up lines, illustrative',
        text: `Before: "The best flask in the world. Everyone loves it. Buy now, or call, or visit the shop, or follow us!"\n\nAfter: "Keeps soup warm until noon in our test (see the test clip). Try it for 30 days. Tap the link below."\n\nFixed: an unprovable "best", an unsupported "everyone", and four actions turned into one. If the test result is not documented, remove the line.`,
      },
      state: { hl: 'truth', callout: { node: 'truth', text: 'no proof, no claim' }, flows: [fl(['c', 'd'], 2, 'msg', [1, 0.9])] },
      metrics: { passed: '6 of 8' },
    },
    {
      tag: 'PITFALL',
      title: 'You cannot review your own script alone',
      body: `You know what you meant, so you read it that way. Give the script to someone who has not seen it, and ask two things:

- "In one sentence, what is this video offering?"
- "Where did you stop paying attention?"

If their sentence does not match yours, the script is not clear yet. Fix the script, not the viewer.

Then run all eight checks again after every big change. A script is ready when it passes them all.`,
      note: { label: 'Try it', text: 'Read the script aloud to one person, then ask them to repeat your offer. Do this before you book a single hour of crew time.' },
      state: { hl: 'read', callout: { node: 'read', text: 'fresh eyes, then shoot' }, flows: [fl(['a', 'b', 'c', 'd'], 3, 'msg')] },
      metrics: { passed: '8 of 8' },
    },
  ],
}

/* ------------------------------------------------------------------ */
/* 6. Gear on a budget                                                 */
/* ------------------------------------------------------------------ */

const gearScene = chain5(
  'gear',
  [
    ['sound', 'Sound', 'buy first', 'Megaphone'],
    ['light', 'Light', 'buy second', 'Sun'],
    ['stable', 'Stability', 'buy third', 'Pause'],
    ['cam', 'Camera', 'last, use your phone', 'Camera'],
    ['kit', 'Your kit', 'add up the cost', 'DollarSign'],
  ],
  false,
)

const gearBudget: Lesson = {
  slug: 'gear-on-a-budget',
  track: 'production',
  title: 'Gear on a Budget',
  minutes: 10,
  level: 'Beginner',
  hook: 'Spend in this order: sound, light, stability, then camera. A phone with a good mic beats a good camera with a bad one.',
  learn: [
    { text: 'Why the camera comes last', step: 1 },
    { text: 'The spending order and the reason for each', step: 2 },
    { text: 'How to add up a starter kit', step: 3 },
    { text: 'When to rent and when to buy', step: 4 },
    { text: 'What to do with money left over', step: 5 },
  ],
  metrics: [
    { id: 'kit', label: 'Kit cost', icon: 'DollarSign' },
    { id: 'share', label: 'Sound share', icon: 'Percent' },
    { id: 'days', label: 'Break-even days', icon: 'Clock' },
    { id: 'left', label: 'Left over', icon: 'Scale' },
  ],
  scene: gearScene,
  cheat: [
    'Order: sound, light, stability, then camera.',
    'Use the phone you already own as the camera.',
    'Add up the whole kit before you buy any of it.',
    'Break-even days = price to buy ÷ rental price per day.',
    'Test gear for a week before the return period ends.',
  ],
  steps: [
    {
      tag: 'PROBLEM',
      title: 'Most people spend on the wrong thing first',
      body: `The camera is the exciting purchase, so people buy it first and run out of money for everything else. But most viewers forgive a slightly soft picture. They do not forgive sound that is hard to hear or a face lost in shadow.

Gear is a means to a clear message. Spend where viewers notice most.`,
      note: { label: 'Key idea', text: 'Viewers will watch a plain picture with clear sound. They will leave a great picture with bad sound.' },
      state: { hl: 'cam', flows: [fl(['a', 'b', 'c', 'd'], 2, 'cash', [1, 1, 1, 1])] },
    },
    {
      tag: 'TECHNIQUE',
      title: 'The order: sound, light, stability, camera',
      body: `Spend in this order, and stop when the video is good enough.

- **1. Sound:** a clip-on or close microphone. Clear voice is the base of every video.
- **2. Light:** daylight from a window, then one inexpensive lamp, so the face is clearly lit.
- **3. Stability:** a tripod or a fixed phone mount. Shaky footage looks unprofessional.
- **4. Camera:** a recent phone is already enough for web and social video. Upgrade later, once the first three are solved.`,
      example: {
        label: 'Why this order',
        text: `Sound: bad audio makes people leave.\nLight: it makes any camera look better.\nStability: it costs little and removes a visible flaw.\nCamera: the smallest visible gain for the biggest cost.`,
      },
      state: { hl: 'sound', flows: [fl(['a', 'b', 'c'], 2, 'msg')] },
    },
    {
      tag: 'EXAMPLE',
      title: 'Add up a starter kit',
      body: `Write the whole kit down with a price for every item, then add it up before you buy anything. The prices below are illustrative: check what things cost where you live, and buy used where it is safe.`,
      example: {
        label: 'Worked example (illustrative prices)',
        text: `Clip-on microphone: $30\nLED lamp: $45\nTripod: $25\nPhone mount: $10\nWhite foam board for reflecting light: $8\nCamera: your phone, $0\n\n$30 + $45 = $75\n$75 + $25 = $100\n$100 + $10 = $110\n$110 + $8 = $118 total.\n\nSound share: $30 ÷ $118 = 0.254, about 25%.`,
      },
      state: {
        hl: 'kit',
        calc: ['30 + 45 + 25 + 10 + 8 = $118', 'Sound: 30 ÷ 118 = 25%', 'Camera: phone = $0'],
        flows: [fl(['a', 'b', 'c', 'd', ], 2, 'cash')],
      },
      metrics: { kit: '$118', share: '25%' },
    },
    {
      tag: 'TECHNIQUE',
      title: 'Rent or buy? Find the break-even',
      body: `Gear you use rarely is cheaper to rent. Gear you use often is cheaper to buy. Divide the price to buy by the price to rent for one day to find the break-even number of days.

Also check what the rental includes: a deposit, insurance, delivery, and late fees. And rent from a reputable shop, test the item on the first day, and keep the receipt.`,
      example: {
        label: 'Worked example (illustrative)',
        text: `A lens: $360 to buy, $45 to rent for a day.\n$360 ÷ $45 = 8 days.\n\nShoot 2 days a year: rent for 2 × $45 = $90.\nShoot 10 days a year: buying wins, because 10 days of rent would cost $450.\n\nBuying may also keep some resale value, which makes buying look even better.`,
      },
      note: { label: 'Try it', text: 'Before any purchase over $100, count how many days you will really use it this year.' },
      state: { hl: 'cam', calc: ['$360 ÷ $45 = 8 days', '2 days: rent $90', '10 days: rent $450, buy $360'], flows: [fl(['d'], 2, 'cash')] },
      metrics: { days: '8' },
    },
    {
      tag: 'CASE',
      title: 'A $150 budget, step by step',
      body: `You have $150. The kit above costs $118. Do not spend the rest at once. First shoot with the kit, then note what actually held the video back.

A phone drains its battery and fills its storage fast, so basic backups are a sensible use of the remainder.`,
      example: {
        label: 'Worked example (illustrative)',
        text: `Budget $150 − kit $118 = $32 left.\nA power bank $18 + a spare cable $14 = $32.\n\nOr keep the $32 and spend it on the first problem you notice, such as a better light stand.`,
      },
      note: { label: 'Pitfall', text: 'Buying gear before the script is written. The script tells you which shots you need, so it tells you what to buy.' },
      state: { hl: 'kit', calc: ['150 − 118 = $32 left', '18 + 14 = $32'], flows: [fl(['d', ], 2, 'cash')] },
      metrics: { kit: '$118', left: '$32' },
    },
  ],
}

/* ------------------------------------------------------------------ */
/* 7. Sound                                                            */
/* ------------------------------------------------------------------ */

const soundScene: SceneDef = {
  id: 'sound',
  h: 350,
  nodes: [
    { id: 'voice', x: 130, y: 95, label: 'Voice', sub: 'the speaker', icon: 'User', tone: 'blue' },
    { id: 'noise', x: 130, y: 245, label: 'Noise', sub: 'room, wind, hum', icon: 'TriangleAlert', tone: 'coral' },
    { id: 'mic', x: 400, y: 170, label: 'Microphone', sub: 'closer is cleaner', icon: 'Megaphone', tone: 'yellow' },
    { id: 'rec', x: 670, y: 95, label: 'Recorder', sub: 'watch the level', icon: 'Video', tone: 'violet' },
    { id: 'check', x: 670, y: 245, label: 'Test', sub: 'listen on headphones', icon: 'ClipboardCheck', tone: 'mint' },
  ],
  links: [
    { id: 'a', from: 'voice', to: 'mic' },
    { id: 'b', from: 'noise', to: 'mic' },
    { id: 'c', from: 'mic', to: 'rec' },
    { id: 'd', from: 'rec', to: 'check' },
  ],
}

const soundBasics: Lesson = {
  slug: 'sound-basics',
  track: 'production',
  title: 'Sound',
  minutes: 10,
  level: 'Beginner',
  hook: 'Clear sound comes from three habits: get the mic close, quiet the room, and set the level with headroom.',
  learn: [
    { text: 'Why sound decides whether people keep watching', step: 1 },
    { text: 'How mic distance changes the clarity of a voice', step: 2 },
    { text: 'How to deal with room noise, echo and wind', step: 3 },
    { text: 'How to set a recording level that does not distort', step: 4 },
    { text: 'The pre-roll checklist to run every time', step: 5 },
  ],
  metrics: [
    { id: 'dist', label: 'Mic distance', icon: 'Search' },
    { id: 'gain', label: 'Voice vs noise', icon: 'Zap' },
    { id: 'peak', label: 'Peak level', icon: 'Percent' },
  ],
  scene: soundScene,
  cheat: [
    'Halve the mic distance and the voice gets about twice as strong at the mic, about 6 dB.',
    'Fix noise at the source: switch it off, move away, add soft things.',
    'Record 10 seconds of silence (room tone) for the edit.',
    'Set levels so loud peaks stay well below the top. Distortion cannot be repaired.',
    'Always do a test recording and listen on headphones before the real take.',
  ],
  steps: [
    {
      tag: 'PROBLEM',
      title: 'Bad sound is the fastest way to lose a viewer',
      body: `People will put up with a plain picture. They are far less patient with a voice that is faint, echoey, buzzing or crackling. It is tiring to listen to, and it makes the speaker seem less credible.

The good news is that clear sound is mostly about habits, not money. Most sound problems can be prevented before you press record, and few of them can be fixed afterwards.`,
      note: { label: 'Key idea', text: 'Prevent it while recording. Software can reduce some noise, but it cannot restore a voice that was never captured clearly.' },
      state: { hl: 'mic', flows: [fl(['a', 'c'], 2, 'msg', [1, 0.9]), fl(['b'], 2, 'lead', [0.8])] },
    },
    {
      tag: 'EXAMPLE',
      title: 'Distance: closer is clearer',
      body: `The voice gets weaker with distance, while the noise of the room is much the same wherever the mic is. So the closer the mic is to the mouth, the more of the recording is voice and the less is room.

As a rule of thumb in open space, each time you **halve** the distance, the voice at the mic gets about **twice as strong** (about 6 dB louder). Indoors, echoes make this less exact, but the direction is the same. A clip-on mic is usually placed on the chest, roughly a hand-span or two below the chin.`,
      example: {
        label: 'Worked example (rule of thumb, approximate)',
        text: `Mic 60 cm from the mouth, moved to 30 cm: half the distance.\nVoice at the mic: about 2 times stronger (about +6 dB).\nRoom noise at the mic: about the same.\nSo the voice stands out by about 6 dB more over the noise.\n\nMove to 15 cm (halved again): about 4 times the original voice strength, about +12 dB.`,
      },
      note: { label: 'Try it', text: 'Record the same sentence at arm\'s length, then at a hand-span. Listen to both on headphones.' },
      state: {
        hl: 'mic',
        calc: ['60 cm to 30 cm: half the distance', 'Voice about 2x stronger (+6 dB)', 'Room noise about the same', '15 cm: about 4x (+12 dB)'],
        flows: [fl(['a', 'c'], 3, 'msg')],
        labels: { mic: '30 cm: clear' },
      },
      metrics: { dist: '60 to 30 cm', gain: '+6 dB' },
    },
    {
      tag: 'BEFORE/AFTER',
      title: 'Room noise, echo and wind',
      body: `Listen to the room with headphones before you record. You will hear fridges, fans, air conditioning, traffic and computers that your ears had ignored.

- **Turn off** what you can: fans, fridge hum if practical, notifications, and put phones on silent.
- **Reduce echo:** bare walls and floors bounce sound. Rugs, curtains, sofas, bookshelves and blankets absorb it.
- **Record room tone:** 10 seconds of silence in the same room, useful to smooth gaps in the edit.
- **Outdoors, deal with wind:** use a windscreen (a foam or furry cover) on the mic, shelter it with your body or a wall, and keep it close to the mouth.`,
      example: {
        label: 'Before and after (illustrative)',
        text: `Before: phone on a tripod 2 metres away, in a bare kitchen, fridge running, window open.\n\nAfter: clip-on mic at the chest, a rug and curtains in a quiet room, fridge and fan off, window closed, 10 seconds of room tone recorded.\n\nSame speaker, same words, much clearer voice.`,
      },
      state: { hl: 'noise', callout: { node: 'noise', text: 'quiet it at the source' }, flows: [fl(['b'], 2, 'lead', [0.5]), fl(['a', 'c'], 2, 'msg')] },
    },
    {
      tag: 'EXAMPLE',
      title: 'Levels: leave headroom',
      body: `Every recorder has a meter. The top of the meter is the limit. If the sound goes past it, it **clips**: it becomes harsh and distorted, and nobody can repair that. If the level is too low, you have to boost it later, and that boosts the noise too.

So aim for peaks that sit high in the meter, but clearly below the top. Many people use a peak range of about -12 to -6 dB on a digital meter, where 0 dB is the top. Check what your own recorder shows. Do a test at the loudest you will speak, because people usually get louder when they laugh, are excited, or do the real take.`,
      example: {
        label: 'Worked example (illustrative)',
        text: `Test peak -9 dB. The real take is 6 dB louder at one moment: -9 + 6 = -3 dB. Still under 0, so it is clean.\n\nTest peak -3 dB. The same 6 dB jump: -3 + 6 = +3 dB. Over the top, so it clips.\n\nThe room to spare under 0 dB is called headroom. Here, 9 dB of headroom is safe, and 3 dB is not.`,
      },
      state: {
        hl: 'rec',
        meters: { rec: 0.6 },
        calc: ['-9 + 6 = -3 dB: clean', '-3 + 6 = +3 dB: clipped', 'Keep peaks about -12 to -6 dB'],
        flows: [fl(['c'], 3, 'msg')],
        labels: { rec: 'peaks around -9 dB' },
      },
      metrics: { peak: '-9 dB' },
    },
    {
      tag: 'TECHNIQUE',
      title: 'The pre-roll checklist',
      body: `Run this before every take. It takes about a minute and it saves reshoots.

- **Power:** fresh batteries in the mic and recorder.
- **Input:** the right microphone is selected as the input, and the cable is fully plugged in.
- **Placement:** mic close to the mouth, not rubbing on clothes or jewellery.
- **Silence:** phones on silent, fans and appliances off, windows closed.
- **Level test:** speak at full energy, check the meter, leave headroom.
- **Headphones:** listen to the test recording. Do you hear hum, echo, rustling?
- **Room tone:** record 10 seconds of silence.
- **First take check:** play back the first few seconds of the first take before continuing.`,
      note: { label: 'Pitfall', text: 'Not listening. A recorder can show "recording" while capturing the wrong mic, or nothing at all.' },
      state: { hl: 'check', callout: { node: 'check', text: 'listen before you commit' }, flows: [fl(['c', 'd'], 2, 'msg')] },
    },
  ],
}

export const lessonsD: Lesson[] = [
  whyVideoSells,
  founderStory,
  shortVsLong,
  demoScripts,
  reviewChecklist,
  gearBudget,
  soundBasics,
]
