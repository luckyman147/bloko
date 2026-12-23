import type { Exercise } from './practice'
import type { StageState } from '../types'
import { fl } from './scenes'
import { lessonBySlug } from './lessons'

/** Eleven practice problems for the selling and production lessons. All numbers are made-up examples. */

const prospectBase: StageState = { hl: 'reach', counts: true, unit: 5, flows: [fl(['c', 'd'], 3, 'msg', [0.15, 0.8])] }
const consultBase: StageState = { hl: 'gap', flows: [fl(['a', 'b'], 1.5, 'msg', [1, 0.9])] }
const followBase: StageState = { hl: 'recap', flows: [fl(['a', 'b'], 1.5, 'msg', [0.9, 0.5])] }
const pitchBase: StageState = { hl: 'demo', flows: [fl(['b', 'c'], 2, 'view', [0.5, 0.5])] }
const negBase: StageState = { hl: 'zone', flows: [fl(['l1'], 1.2, 'cash'), fl(['l2'], 1.2, 'cash')] }
const keepBase: StageState = { hl: 'check', flows: [fl(['c', 'd'], 2, 'cash', [0.9, 0.9])] }
const actorBase: StageState = { hl: 'nerves', flows: [fl(['a'], 2, 'view', [0.8])] }
const exportBase: StageState = { hl: 'exp', flows: [fl(['c'], 1.5, 'sale')] }
const conceptBase: StageState = { hl: 'brief', flows: [fl(['l1'], 1.2, 'msg'), fl(['l2'], 1.2, 'msg'), fl(['l3'], 1.2, 'msg')] }
const daysBase: StageState = { hl: 'd1', flows: [fl(['a'], 1.5, 'sale')] }
const castBase: StageState = { hl: 'release', flows: [fl(['c'], 1.5, 'msg')] }

export const practiceB: Exercise[] = [
  /* 1 */
  {
    id: 'prospect-time-block',
    group: 'Do the math',
    title: 'What does a 6-hour block produce?',
    teaser: 'Turn a weekly prospecting block into names, replies and real conversations.',
    lesson: 'prospecting',
    lessonTitle: lessonBySlug('prospecting')!.title,
    minutes: 3,
    level: 'Beginner',
    scene: lessonBySlug('prospecting')!.scene,
    metricLabels: { names: 'Names', good: 'Good conversations' },
    start: { state: prospectBase, metrics: { names: '?', good: '?' } },
    situation:
      'You protect a 6-hour prospecting block each week and spend 8 minutes of research per name. From past weeks, 15% of the names reply and 80% of the repliers are a real fit.',
    question: 'About how many good conversations does one block produce?',
    options: [
      {
        text: 'About 7',
        verdict: 'bad',
        state: { ...prospectBase, calc: ['360 ÷ 8 = 45 names', '45 × 15% = 6.75 replies'] },
        result: '6.75 is the number of replies, not good conversations. Only 80% of repliers are a real fit.',
        metrics: { names: '45', good: '7?' },
      },
      {
        text: 'About 5',
        verdict: 'best',
        state: { ...prospectBase, calc: ['6 h = 360 min; 360 ÷ 8 = 45 names', '45 × 15% = 6.75 replies', '6.75 × 80% = 5.4 good talks'] },
        result: '360 ÷ 8 = 45 names, × 15% = 6.75 replies, × 80% = 5.4. About 5 good conversations a week.',
        metrics: { names: '45', good: '5.4' },
      },
      {
        text: 'About 36',
        verdict: 'bad',
        state: { ...prospectBase, calc: ['45 × 80% = 36', 'but no reply rate applied'] },
        result: 'That applies the 80% fit rate to every name, as if all 45 replied. The 15% reply rate comes first.',
        metrics: { names: '45', good: '36?' },
      },
      {
        text: 'About 4',
        verdict: 'bad',
        state: { ...prospectBase, calc: ['240 ÷ 8 = 30 names', '30 × 15% × 80% = 3.6'] },
        result: 'That is the answer for a 4-hour block. Your block is 6 hours: 360 minutes, so 45 names, not 30.',
        metrics: { names: '30', good: '3.6' },
      },
    ],
    takeaway: 'Minutes ÷ minutes per name gives names; then multiply by the reply rate and the fit rate, in that order.',
  },

  /* 2 */
  {
    id: 'consult-not-worth-it',
    group: 'Quick check',
    title: 'When the gap is smaller than the price',
    teaser: 'The buyer\'s own numbers say the tool does not pay. What does a real adviser say?',
    lesson: 'consultative-selling',
    lessonTitle: lessonBySlug('consultative-selling')!.title,
    minutes: 2,
    level: 'Intermediate',
    scene: lessonBySlug('consultative-selling')!.scene,
    metricLabels: { value: 'Value a year', payback: 'Payback' },
    start: { state: consultBase, metrics: { value: '?', payback: '?' } },
    situation:
      'A buyer tells you the team loses 4 hours a month to manual reports, at about $40 an hour. Your tool would remove all of that and costs $3,000 a year.',
    question: 'What do you say?',
    options: [
      {
        text: 'Raise the hours to 12 in the model so it clearly pays back',
        verdict: 'bad',
        state: { ...consultBase, calc: ['12 h × $40 = $480 a month', '$480 × 12 = $5,760 a year'] },
        result: 'Those are not the buyer\'s numbers. A gap you invented falls apart the first time someone checks it, and so does your credibility.',
        metrics: { value: '$5,760?', payback: 'not real' },
      },
      {
        text: 'Show the numbers and say it is not worth it yet; offer to look again if volume grows',
        verdict: 'best',
        state: {
          ...consultBase,
          hl: 'rec',
          callout: { node: 'rec', text: 'Only what fits' },
          calc: ['4 h × $40 = $160 a month', '$160 × 12 = $1,920 a year', '$1,920 is less than $3,000: not yet'],
        },
        result: '4 × $40 = $160 a month, $1,920 a year, below the $3,000 price (payback about 19 months). Saying so earns trust that pays back through a later need or a referral.',
        metrics: { value: '$1,920', payback: '19 months' },
      },
      {
        text: 'Say it is not worth it and end the call',
        verdict: 'ok',
        state: { ...consultBase, hl: 'rec', calc: ['$1,920 a year vs $3,000 cost'] },
        result: 'The honesty is right, but you gave up the relationship. Agree what would change the answer, such as more report volume, and a date to check back.',
        metrics: { value: '$1,920', payback: '19 months' },
      },
      {
        text: 'Discount to $1,800 so the price fits under the gap',
        verdict: 'bad',
        state: { ...consultBase, hl: 'rec', calc: ['$1,920 − $1,800 = $120 gain a year'] },
        result: 'You would earn little and start the relationship by cutting price at the first doubt. The adviser move is to state the numbers, not to bend the price around them.',
        metrics: { value: '$1,920', payback: '11 months' },
      },
    ],
    takeaway: 'If the buyer\'s own numbers show a gap smaller than your price, say so and agree when to look again.',
  },

  /* 3 */
  {
    id: 'follow-up-new-reason',
    group: 'Fix the campaign',
    title: 'Four days of silence',
    teaser: 'You have a draft that says "just checking in". Fix it.',
    lesson: 'follow-up',
    lessonTitle: lessonBySlug('follow-up')!.title,
    minutes: 2,
    level: 'Beginner',
    scene: lessonBySlug('follow-up')!.scene,
    metricLabels: { reason: 'New reason to reply', next: 'Next step' },
    start: { state: followBase, metrics: { reason: '?', next: '?' } },
    situation:
      'You demoed to Sam, who said the board needs month-end numbers by the 14th. You sent a recap, and four days later there is no reply. Your draft says "Hi Sam, just checking in to see if you had a chance to look at my proposal."',
    question: 'What do you send instead?',
    options: [
      {
        text: 'Send the draft as written: short and polite',
        verdict: 'bad',
        state: { ...followBase, hl: 'value', callout: { node: 'value', text: 'Nothing new' } },
        result: '"Just checking in" asks Sam to do work and gives nothing back, so it is easy to ignore.',
        metrics: { reason: 'none', next: 'none' },
      },
      {
        text: 'Send the sample report you promised, in the board format, and propose Thursday at 10:00 to go through it',
        verdict: 'best',
        state: {
          hl: 'value',
          callout: { node: 'value', text: 'New reason + dated next step' },
          flows: [fl(['b', 'c'], 1.5, 'msg', [0.9, 0.9])],
        },
        result: 'It brings something Sam can use without replying, ties to the 14th, and offers a dated next step. Each touch in a sequence needs its own reason.',
        metrics: { reason: 'sample report', next: 'Thu 10:00' },
      },
      {
        text: 'Resend the same message every day until Sam answers',
        verdict: 'bad',
        state: { ...followBase, hl: 'nudge', flows: [fl(['b', 'c', 'd'], 3, 'msg', [0.7, 0.6, 0.5])], callout: { node: 'nudge', text: 'Nagging' } },
        result: 'The same message louder is nagging. Plan a sequence, for example days 1, 4, 9 and 16, where each message adds something.',
        metrics: { reason: 'none', next: 'none' },
      },
      {
        text: 'Send a break-up message now, closing the file',
        verdict: 'ok',
        state: { ...followBase, hl: 'brk', flows: [fl(['d', 'e'], 2, 'msg', [0.8, 0.7])] },
        result: 'Break-up messages can bring replies, but they come at the end of the sequence, around day 16. At day 4 you have not yet given Sam a single new reason to answer.',
        metrics: { reason: 'weak', next: 'none' },
      },
    ],
    takeaway: 'Replace "just checking in" with something useful and a dated next step.',
  },

  /* 4 */
  {
    id: 'pitch-demo-off-topic',
    group: 'Spot the weak point',
    title: 'The 12-feature demo plan',
    teaser: 'A 45-minute demo is planned. Find the weak point before the call.',
    lesson: 'the-pitch-and-demo',
    lessonTitle: lessonBySlug('the-pitch-and-demo')!.title,
    minutes: 3,
    level: 'Intermediate',
    scene: lessonBySlug('the-pitch-and-demo')!.scene,
    metricLabels: { feat: 'Features shown', off: 'Off topic' },
    start: { state: pitchBase, metrics: { feat: '12', off: '?' } },
    situation:
      'Your plan for a 45-minute demo shows 12 features at 3 minutes each, which leaves 9 minutes for questions and the next step. The buyer named 3 problems on the discovery call, and 3 of the 12 features address them.',
    question: 'What is the biggest weak point in the plan?',
    options: [
      {
        text: 'Only 9 minutes are left for questions and the next step',
        verdict: 'bad',
        state: { ...pitchBase, calc: ['9 ÷ 45 = 20%'] },
        result: '20% is close to the fifth of the slot that a good demo keeps for questions and the next step. That part is fine.',
        metrics: { feat: '12', off: '?' },
      },
      {
        text: '9 of the 12 features are off topic: 75% of the demo does not answer the buyer\'s problems',
        verdict: 'best',
        state: { ...pitchBase, calc: ['12 × 3 min = 36 min', '3 of 12 match the buyer', '9 ÷ 12 = 75% off topic'] },
        result: 'Three of twelve features fit, so 9 ÷ 12 = 75% of the features are noise. Rebuild the demo as three moments, one per problem, using their data.',
        metrics: { feat: '12', off: '75%' },
      },
      {
        text: 'There is no backup recording in case the login breaks',
        verdict: 'ok',
        state: { ...pitchBase, hl: 'next', callout: { node: 'next', text: 'Keep a backup' } },
        result: 'A real risk and worth fixing, but a smooth demo of the wrong things still loses the room. Fix the content first.',
        metrics: { feat: '12', off: '?' },
      },
      {
        text: 'The plan does not open with a history of your company',
        verdict: 'bad',
        state: { ...pitchBase, hl: 'goal' },
        result: 'Opening with your own story pushes the buyer further back. Open with the problems they named and say what you will show for each.',
        metrics: { feat: '12', off: '75%' },
      },
    ],
    takeaway: 'Count how many planned features answer the buyer\'s own problems, and cut the rest.',
  },

  /* 5 */
  {
    id: 'negotiate-trade-not-discount',
    group: 'Do the math',
    title: 'Which reply protects the margin?',
    teaser: 'The buyer asks for 20% off. Compare a discount, a split and a trade.',
    lesson: 'negotiation',
    lessonTitle: lessonBySlug('negotiation')!.title,
    minutes: 3,
    level: 'Intermediate',
    scene: lessonBySlug('negotiation')!.scene,
    metricLabels: { price: 'Price a year', margin: 'Margin a year' },
    start: { state: negBase, metrics: { price: '$12,000', margin: '$8,000' } },
    situation:
      'List price is $12,000 a year and it costs you $4,000 a year to serve, so margin is $8,000. The buyer says: "We love it, but we need 20% off."',
    question: 'Which reply keeps the most margin per year?',
    options: [
      {
        text: 'Give the 20% to close quickly',
        verdict: 'bad',
        state: { ...negBase, hl: 'deal', calc: ['$12,000 × 80% = $9,600', '$9,600 − $4,000 = $5,600 margin'] },
        result: 'Margin falls from $8,000 to $5,600, a 30% cut, and you got nothing in return.',
        metrics: { price: '$9,600', margin: '$5,600' },
      },
      {
        text: 'Meet in the middle at $10,800',
        verdict: 'bad',
        state: { ...negBase, hl: 'deal', calc: ['($12,000 + $9,600) ÷ 2 = $10,800', '$10,800 − $4,000 = $6,800'] },
        result: 'Splitting the difference rewards the buyer\'s anchor. You still give $1,200 for nothing and margin drops to $6,800.',
        metrics: { price: '$10,800', margin: '$6,800' },
      },
      {
        text: '"If you sign for two years and pay each year upfront, I can take 5% off"',
        verdict: 'best',
        state: {
          ...negBase,
          hl: 'deal',
          calc: ['$12,000 × 95% = $11,400', '$11,400 − $4,000 = $7,400 a year', '2 years × $7,400 = $14,800'],
          flows: [fl(['l3', 'l4'], 2, 'cash', [0.9, 0.9])],
        },
        result: 'A small conditional concession: margin is $7,400 a year, $1,200 more than the 20% discount, and you lock in a second year.',
        metrics: { price: '$11,400', margin: '$7,400' },
      },
      {
        text: '"If you sign for two years, I can take 10% off"',
        verdict: 'ok',
        state: { ...negBase, hl: 'deal', calc: ['$12,000 × 90% = $10,800', '$10,800 − $4,000 = $6,800 a year'] },
        result: 'Conditional is the right shape, and you gain a second year. But you give $1,200 where 5% ($600) might have been enough, and you did not ask for upfront payment as well.',
        metrics: { price: '$10,800', margin: '$6,800' },
      },
    ],
    takeaway: 'Trade a small, conditional concession for something valuable; compare options by margin, not by percentage.',
  },

  /* 6 */
  {
    id: 'upsell-churn-vs-addon',
    group: 'Do the math',
    title: 'Fewer cancellations or more add-ons?',
    teaser: 'One quarter of work, two possible projects. Which is worth more next year?',
    lesson: 'upsell-and-retention',
    lessonTitle: lessonBySlug('upsell-and-retention')!.title,
    minutes: 3,
    level: 'Intermediate',
    scene: lessonBySlug('upsell-and-retention')!.scene,
    metricLabels: { kept: 'Customers kept', rev: 'Yearly revenue' },
    start: { state: keepBase, metrics: { kept: '80', rev: '$86,400' } },
    situation:
      'You have 100 customers at $1,000 a year. Today 20% churn and 20% of the kept ones buy a $400 add-on: next year is 80 × $1,000 + 16 × $400 = $86,400. Project 1 cuts churn to 15%. Project 2 lifts the add-on rate to 35% (churn stays at 20%).',
    question: 'Which project adds more revenue next year?',
    options: [
      {
        text: 'Project 1, the churn cut: $91,800',
        verdict: 'best',
        state: {
          ...keepBase,
          calc: ['85 kept × $1,000 = $85,000', '85 × 20% = 17 × $400 = $6,800', '$85,000 + $6,800 = $91,800 (+$5,400)'],
        },
        result: 'Churn at 15% keeps 85 customers, who also buy add-ons: $91,800, which is $5,400 more than today. Keeping customers lifts both parts of revenue.',
        metrics: { kept: '85', rev: '$91,800' },
      },
      {
        text: 'Project 2, the add-on lift: $91,200',
        verdict: 'ok',
        state: {
          ...keepBase,
          hl: 'exp',
          calc: ['80 × $1,000 = $80,000', '80 × 35% = 28 × $400 = $11,200', '$91,200 (+$4,800)'],
        },
        result: 'A strong result, but $600 less than the churn cut. It can still be the right project if customers are already very sticky and the add-on is easy to sell.',
        metrics: { kept: '80', rev: '$91,200' },
      },
      {
        text: 'Project 2: add-on buyers rise 75%, while churn improves only 25%',
        verdict: 'bad',
        state: { ...keepBase, hl: 'exp', calc: ['16 → 28 buyers = +75%', 'but each is only $400'] },
        result: 'Percent jumps hide the size of the base. In dollars, 12 more add-on buyers are worth $4,800, and 5 more kept customers are worth $5,400.',
        metrics: { kept: '80', rev: '$91,200' },
      },
      {
        text: 'They are equal: each gives about 5% more',
        verdict: 'bad',
        state: { ...keepBase, calc: ['$5,400 ÷ $86,400 = 6.3%', '$4,800 ÷ $86,400 = 5.6%'] },
        result: 'Close, but not equal: +$5,400 against +$4,800. When two levers are near each other, work out the dollars before choosing.',
        metrics: { kept: '85 / 80', rev: '$91,800 / $91,200' },
      },
    ],
    takeaway: 'Compare retention and upsell projects in dollars; a kept customer also keeps buying add-ons.',
  },

  /* 7 */
  {
    id: 'non-actors-stiff-take',
    group: 'Fix the campaign',
    title: 'She sounds like an announcer',
    teaser: 'Take one is stiff, the plan has no spare time. What do you change?',
    lesson: 'directing-non-actors',
    lessonTitle: lessonBySlug('directing-non-actors')!.title,
    minutes: 3,
    level: 'Beginner',
    scene: lessonBySlug('directing-non-actors')!.scene,
    metricLabels: { takes: 'Takes planned', mins: 'Minutes' },
    start: { state: actorBase, metrics: { takes: '30', mins: '60' } },
    situation:
      'You are filming a shop owner in a 60-minute session. The plan is 10 lines × 3 takes × 2 minutes each = 60 minutes, with no spare time. On take one she recites her line from memory in a flat announcer voice.',
    question: 'What do you do next?',
    options: [
      {
        text: 'Chat for five minutes, ask the line as a question, give one note per take, and cut to 8 lines',
        verdict: 'best',
        state: {
          hl: 'task',
          calc: ['8 lines × 3 takes = 24 takes', '24 × 2 min = 48 min', '60 − 48 = 12 min spare (5 for the chat)'],
          flows: [fl(['b'], 2, 'msg'), fl(['c'], 1.5, 'lead')],
        },
        result: 'A question makes her think, and thinking looks natural. Cutting to 8 lines frees 12 spare minutes, enough for the chat and for the unexpected.',
        metrics: { takes: '24', mins: '48' },
      },
      {
        text: 'Keep rolling line one until it sounds perfect, even if it takes six takes',
        verdict: 'bad',
        state: { ...actorBase, hl: 'takes', calc: ['line 1: 6 takes', '9 lines × 3 = 27 takes', '33 × 2 min = 66 min, over 60'] },
        result: 'Repeating a recited line rarely makes it more natural, and the plan now runs 6 minutes over the session.',
        metrics: { takes: '33', mins: '66' },
      },
      {
        text: 'Give her four notes at once: slower, look up, smile, a bit louder',
        verdict: 'bad',
        state: { ...actorBase, hl: 'takes', callout: { node: 'takes', text: 'Too many notes' } },
        result: 'Stacked notes make a nervous person think about everything and do nothing naturally. Give one note per take, and say what was good first.',
        metrics: { takes: '30', mins: '60' },
      },
      {
        text: 'Hand her a cue card with the exact words so she stops forgetting them',
        verdict: 'ok',
        state: { ...actorBase, hl: 'task' },
        result: 'It removes the memory worry, but she will still be reading a line, so the voice stays flat. Asking a question gets the same words in her own voice.',
        metrics: { takes: '30', mins: '60' },
      },
    ],
    takeaway: 'Direct the task, give one note per take, and plan spare time so a nervous person can relax.',
  },

  /* 8 */
  {
    id: 'captions-bitrate-limit',
    group: 'Do the math',
    title: 'Fit the file under the upload limit',
    teaser: 'A 90-second film must be under 80 MB. Which bitrate is safe?',
    lesson: 'captions-thumbnails-export',
    lessonTitle: lessonBySlug('captions-thumbnails-export')!.title,
    minutes: 3,
    level: 'Intermediate',
    scene: lessonBySlug('captions-thumbnails-export')!.scene,
    metricLabels: { rate: 'Video bitrate', size: 'Size with audio' },
    start: { state: exportBase, metrics: { rate: '?', size: '?' } },
    situation:
      'A platform rejects files over 80 MB. Your film is 90 seconds long, and the audio track adds about 1.5 MB. File size in megabytes = bitrate (Mbit/s) × seconds ÷ 8.',
    question: 'Which video bitrate do you choose?',
    options: [
      {
        text: '10 Mbit/s',
        verdict: 'bad',
        state: { ...exportBase, calc: ['10 × 90 = 900 Mbit', '900 ÷ 8 = 112.5 MB', '+ 1.5 audio = 114 MB'] },
        result: '114 MB is far over the 80 MB limit. The upload would be rejected.',
        metrics: { rate: '10 Mbit/s', size: '114 MB' },
      },
      {
        text: '7 Mbit/s, the highest that seems to fit',
        verdict: 'bad',
        state: { ...exportBase, calc: ['7 × 90 ÷ 8 = 78.75 MB', '+ 1.5 audio = 80.25 MB', 'over the 80 MB limit'] },
        result: 'The video alone is 78.75 MB, but with audio the file is 80.25 MB, just over the limit. Leave room for the audio and some margin.',
        metrics: { rate: '7 Mbit/s', size: '80.25 MB' },
      },
      {
        text: '6 Mbit/s',
        verdict: 'best',
        state: { ...exportBase, calc: ['6 × 90 = 540 Mbit', '540 ÷ 8 = 67.5 MB', '+ 1.5 audio = 69 MB, under 80'] },
        result: '6 × 90 ÷ 8 = 67.5 MB, about 69 MB with audio. It fits with a safe margin and keeps the quality high.',
        metrics: { rate: '6 Mbit/s', size: '69 MB' },
      },
      {
        text: '5 Mbit/s',
        verdict: 'ok',
        state: { ...exportBase, calc: ['5 × 90 ÷ 8 = 56.25 MB', '+ 1.5 audio = 57.75 MB'] },
        result: 'It uploads without trouble, but at 57.75 MB you give up quality for room you do not need. 6 Mbit/s fits too.',
        metrics: { rate: '5 Mbit/s', size: '57.75 MB' },
      },
    ],
    takeaway: 'Size = bitrate × seconds ÷ 8. Add the audio and keep a margin under the limit.',
  },

  /* 9 */
  {
    id: 'brief-weighted-score',
    group: 'Quick check',
    title: 'Score the three concepts',
    teaser: 'The brief says budget matters most. Which concept wins on a weighted score?',
    lesson: 'brief-and-creative-concept',
    lessonTitle: lessonBySlug('brief-and-creative-concept')!.title,
    minutes: 3,
    level: 'Intermediate',
    scene: lessonBySlug('brief-and-creative-concept')!.scene,
    metricLabels: { a: 'Concept A', b: 'Concept B', c: 'Concept C' },
    start: { state: conceptBase, metrics: { a: '?', b: '?', c: '?' } },
    situation:
      'The brief has a fixed $5,000 budget, so you weight budget fit 50%, audience fit 30% and originality 20%. Scores out of 5, as audience, budget, originality: A (3, 5, 3), B (4, 4, 3), C (3, 1, 5).',
    question: 'Which concept do you take forward?',
    options: [
      {
        text: 'Concept A, "Behind the counter"',
        verdict: 'best',
        state: {
          hl: 'ca',
          calc: ['A: 0.9 + 2.5 + 0.6 = 4.0', 'B: 1.2 + 2.0 + 0.6 = 3.8', 'C: 0.9 + 0.5 + 1.0 = 2.4'],
          labels: { ca: 'score 4.0', cb: 'score 3.8', cc: 'score 2.4' },
          meters: { ca: 0.8, cb: 0.76, cc: 0.48 },
        },
        result: 'With budget at 50%, A scores 4.0 against 3.8 for B and 2.4 for C. The weights come from the brief, so the choice comes from the brief too.',
        metrics: { a: '4.0', b: '3.8', c: '2.4' },
      },
      {
        text: 'Concept B, "One bike, one day"',
        verdict: 'ok',
        state: {
          hl: 'cb',
          calc: ['B: 1.2 + 2.0 + 0.6 = 3.8', 'A: 0.9 + 2.5 + 0.6 = 4.0'],
          labels: { ca: 'score 4.0', cb: 'score 3.8', cc: 'score 2.4' },
          meters: { ca: 0.8, cb: 0.76, cc: 0.48 },
        },
        result: 'B has the best audience fit and is a close second, 3.8 against 4.0. It would win if audience fit mattered more than budget, but this brief says the opposite.',
        metrics: { a: '4.0', b: '3.8', c: '2.4' },
      },
      {
        text: 'Concept C, "The bike chase": it is the most original',
        verdict: 'bad',
        state: {
          hl: 'cc',
          calc: ['C: 0.9 + 0.5 + 1.0 = 2.4'],
          labels: { ca: 'score 4.0', cb: 'score 3.8', cc: 'score 2.4' },
          meters: { ca: 0.8, cb: 0.76, cc: 0.48 },
        },
        result: 'Originality is only 20% of the score, and C scores 1 out of 5 on budget, which is the heaviest weight. It fails the brief.',
        metrics: { a: '4.0', b: '3.8', c: '2.4' },
      },
      {
        text: 'A and B tie on a simple average (3.67 each), so choose by gut feeling',
        verdict: 'bad',
        state: {
          hl: 'brief',
          calc: ['A: (3 + 5 + 3) ÷ 3 = 3.67', 'B: (4 + 4 + 3) ÷ 3 = 3.67', 'weights break the tie'],
          flows: conceptBase.flows,
        },
        result: 'An unweighted average ignores what the brief says matters. Applying the weights breaks the tie: A 4.0, B 3.8.',
        metrics: { a: '3.67', b: '3.67', c: '3.0' },
      },
    ],
    takeaway: 'Weight the criteria from the brief, then multiply and add: an unweighted average can hide the winner.',
  },

  /* 10 */
  {
    id: 'schedule-days-needed',
    group: 'Do the math',
    title: 'How many days for 18 setups?',
    teaser: 'Count capacity per day, including the company move, before you promise a number.',
    lesson: 'scheduling-a-multi-day-shoot',
    lessonTitle: lessonBySlug('scheduling-a-multi-day-shoot')!.title,
    minutes: 3,
    level: 'Intermediate',
    scene: lessonBySlug('scheduling-a-multi-day-shoot')!.scene,
    metricLabels: { cap: 'Capacity (3 days)', days: 'Days to book' },
    start: { state: daysBase, metrics: { cap: '?', days: '?' } },
    situation:
      'The shot list has 18 setups and the client wants all of them. A day runs from call 8:00 to wrap 18:00, minus 30 minutes arrival, 60 minutes for the meal and 30 minutes for wrap. A setup averages 80 minutes. Day 1 is the studio, day 2 includes a 60-minute company move, day 3 is the location.',
    question: 'How many days do you book?',
    options: [
      {
        text: '3 days: 18 setups ÷ 6 per day = 3',
        verdict: 'bad',
        state: { ...daysBase, calc: ['480 ÷ 80 = 6 per day', '18 ÷ 6 = 3 days', 'ignores the move'] },
        result: 'That treats every day as a full day. Day 2 loses an hour to the company move, so it holds fewer setups.',
        metrics: { cap: '18?', days: '3' },
      },
      {
        text: '3 days: the move day still fits 5.25, which rounds up to 6',
        verdict: 'bad',
        state: { ...daysBase, hl: 'move', calc: ['420 ÷ 80 = 5.25', 'round DOWN to 5, not up to 6'] },
        result: 'Always round down. A fifth of a setup is not a setup, so the move day holds 5 and three days hold only 17.',
        metrics: { cap: '17', days: '3' },
      },
      {
        text: '4 days: three days hold 17 setups, which is one short',
        verdict: 'best',
        state: {
          hl: 'd2',
          calc: ['Days 1 and 3: 480 ÷ 80 = 6 each', 'Move day: 420 ÷ 80 = 5.25, so 5', '6 + 5 + 6 = 17, less than 18', 'Book a 4th day'],
          flows: [fl(['a'], 1.5, 'cash'), fl(['b'], 1.5, 'cash')],
        },
        result: 'Normal days fit 480 ÷ 80 = 6, and the move day fits 420 ÷ 80 = 5.25, so 5. 6 + 5 + 6 = 17 setups, one short of 18, so the plan needs a fourth day (it can be a short one).',
        metrics: { cap: '17', days: '4' },
      },
      {
        text: '3 days, and cut one setup from the list',
        verdict: 'ok',
        state: { ...daysBase, hl: 'd3', calc: ['6 + 5 + 6 = 17 setups', '17 planned = 17 capacity', 'no spare setup left'] },
        result: 'It works on paper if the client agrees to lose a shot, but you would have zero buffer. Fine as a cost-saving option, not as the plan for all 18.',
        metrics: { cap: '17', days: '3' },
      },
    ],
    takeaway: 'Setups per day = usable minutes ÷ minutes per setup, rounded down, with fewer setups on a move day.',
  },

  /* 11 */
  {
    id: 'casting-missing-releases',
    group: 'Spot the weak point',
    title: 'Three of five releases signed',
    teaser: 'Find the gap in the paperwork the night before the shoot.',
    lesson: 'casting-and-releases',
    lessonTitle: lessonBySlug('casting-and-releases')!.title,
    minutes: 3,
    level: 'Intermediate',
    scene: lessonBySlug('casting-and-releases')!.scene,
    metricLabels: { signed: 'Releases signed' },
    start: { state: castBase, metrics: { signed: '3 of 5' } },
    situation:
      'Five recognisable people appear in tomorrow\'s shoot: the lead, three customers and a 15-year-old apprentice. Signed releases exist for the lead and two customers. The third customer and the apprentice have only said "sure, no problem" in a chat.',
    question: 'What is the weak point, and what do you do?',
    options: [
      {
        text: '3 of 5 is 60% and the main people are signed, so go ahead',
        verdict: 'bad',
        state: { ...castBase, callout: { node: 'release', text: '2 missing' } },
        result: 'Every recognisable person needs consent, not most of them. A chat message does not record usage terms, and one of the two is a minor.',
        metrics: { signed: '3 of 5' },
      },
      {
        text: 'Two releases are missing. Before filming, send the customer a release with usage terms, and get a parent or guardian to sign for the apprentice (rules differ by country, so check local law)',
        verdict: 'best',
        state: { hl: 'release', callout: { node: 'release', text: 'Guardian signs for minors' }, flows: [fl(['c'], 1.5, 'msg'), fl(['d'], 1.5, 'sale')], calc: ['3 signed + 2 to get = 5 of 5'] },
        result: 'Written consent with clear terms before filming, and a guardian for the minor, closes both gaps. Keep a release log and check it is 5 of 5 before the first take.',
        metrics: { signed: '5 of 5' },
      },
      {
        text: 'Frame the two unsigned people out of tomorrow\'s shots',
        verdict: 'ok',
        state: { ...castBase, calc: ['5 people − 2 unsigned = 3 in shot'] },
        result: 'A fair fallback if they cannot be reached in time, but you lose the scenes they were meant to be in. Getting the signatures is the better fix.',
        metrics: { signed: '3 of 3 in shot' },
      },
      {
        text: 'Ask for a longer text from the customer, and let the 15-year-old sign for himself',
        verdict: 'bad',
        state: { ...castBase, callout: { node: 'release', text: 'Not valid' } },
        result: 'A longer text is still not a release with usage terms, and a minor generally cannot give consent alone. Rules differ by country, so check local law.',
        metrics: { signed: '3 of 5' },
      },
    ],
    takeaway: 'Count signed releases against everyone recognisable on screen, and get a guardian signature for minors before filming.',
  },
]
