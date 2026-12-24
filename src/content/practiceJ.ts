import type { Exercise } from './practice'
import type { StageState } from '../types'
import { fl } from './scenes'
import { lessonBySlug } from './lessons'

/** Practice problems for copywriting, channels, launch planning, script formats and shoot days. All numbers are made-up examples. */

const aidaBase: StageState = { counts: true, unit: 10, flows: [fl(['a', 'b', 'c'], 6, 'view', [0.5, 0.5, 0.4])] }
const channelBase: StageState = { hl: 'aud', flows: [fl(['h1'], 1.2, 'view'), fl(['h2'], 1.2, 'lead'), fl(['h3'], 1.2, 'msg'), fl(['h4'], 1.2, 'sale')] }
const launchBase: StageState = { hl: 'wait', counts: true, unit: 10, flows: [fl(['b', 'c'], 6, 'lead', [0.4, 0.3])] }
const formatBase: StageState = { hl: 'goal', flows: [fl(['g3', 'o3'], 1.2, 'view')] }
const shootBase: StageState = { hl: 'call', flows: [fl(['c'], 1.2, 'msg')] }

export const practiceJ: Exercise[] = [
  {
    id: 'aida-rewrite-email',
    group: 'Fix the campaign',
    title: 'Rewrite the bottle email',
    teaser: 'A vague headline, hype words and a button that says Submit. Which rewrite fixes it?',
    lesson: 'copywriting-aida-pas',
    lessonTitle: lessonBySlug('copywriting-aida-pas')!.title,
    minutes: 3,
    level: 'Beginner',
    scene: lessonBySlug('copywriting-aida-pas')!.scene,
    metricLabels: { ctr: 'Click-through' },
    start: { state: aidaBase, metrics: { ctr: '2.0%' } },
    situation:
      'Your last email for a steel bottle reached 2,400 people and got 48 clicks, which is 2.0%. The headline was "Introducing our new thermal bottle". The body called it "a revolutionary, world-class bottle", and the button said "Submit". In your own test, coffee went in at 91 °C and was still 74 °C after 11 hours.',
    question: 'Which rewrite follows AIDA best?',
    options: [
      {
        text: 'Headline "Coffee still hot at 5 pm?", body "Hot for 11 hours: 91 °C in, 74 °C out", button "Get my bottle"',
        verdict: 'best',
        state: {
          hl: 'att',
          callout: { node: 'att', text: 'a question the reader feels' },
          counts: true,
          unit: 10,
          calc: ['Attention: a question', 'Interest + desire: benefit, then proof', 'Action: one plain button'],
          flows: [fl(['a', 'b', 'c'], 6, 'sale', [0.75, 0.7, 0.6])],
        },
        result: 'Each part now has one job. The headline earns the next line, the benefit comes first and the test numbers prove it, and one button names what the reader gets. Hype words are gone, replaced by a fact.',
        metrics: { ctr: 'Likely up' },
      },
      {
        text: 'Keep everything and change only the button to "Get my bottle"',
        verdict: 'ok',
        state: { hl: 'act', counts: true, unit: 10, flows: [fl(['a', 'b', 'c'], 6, 'view', [0.5, 0.5, 0.55])] },
        result: 'A plain call to action is a real improvement over "Submit". But the headline still describes you instead of stopping the reader, and "revolutionary" proves nothing. Fix the top of the message too.',
        metrics: { ctr: 'Slightly up' },
      },
      {
        text: 'Make it bigger: "The most revolutionary, world-class bottle ever made, buy now!"',
        verdict: 'bad',
        state: { hl: 'att', callout: { node: 'att', text: 'hype, no proof' }, counts: true, unit: 10, flows: [fl(['a', 'b', 'c'], 6, 'view', [0.4, 0.4, 0.3])] },
        result: 'Hype words are claims without evidence, and readers have learned to skip them. You already own a real number, so use it: 11 hours, 91 °C in, 74 °C out.',
        metrics: { ctr: 'Likely down' },
      },
      {
        text: 'Add three buttons at the end: "Buy", "Learn more" and "Follow us"',
        verdict: 'bad',
        state: { hl: 'act', callout: { node: 'act', text: 'three asks, no focus' }, counts: true, unit: 10, flows: [fl(['a', 'b', 'c'], 6, 'view', [0.5, 0.5, 0.25])] },
        result: 'Three asks split the reader\'s attention, so fewer people take any one of them. Ask for one action per message and name it in the customer\'s terms.',
        metrics: { ctr: 'Likely down' },
      },
    ],
    takeaway: 'Open with something the reader feels, lead with the benefit, prove it with a number, and ask for one plain action.',
  },
  {
    id: 'channel-score-pick',
    group: 'Do the math',
    title: 'Score four channels, pick two',
    teaser: 'Audience fit times ease for each channel, and only four hours a week to spend.',
    lesson: 'choosing-channels',
    lessonTitle: lessonBySlug('choosing-channels')!.title,
    minutes: 3,
    level: 'Beginner',
    scene: lessonBySlug('choosing-channels')!.scene,
    metricLabels: { score: 'Combined score', hours: 'Hours per channel' },
    start: { state: channelBase, metrics: { score: '?', hours: '?' } },
    situation:
      'A small candle shop can spend 4 hours a week on marketing. Scores are audience fit × ease, each from 1 to 5 (5 is easiest). Short video: fit 5, ease 2. Search: fit 3, ease 4. Community: fit 4, ease 2. Email: fit 4, ease 4.',
    question: 'What is the best plan?',
    options: [
      {
        text: 'Email (16) and search (12), 2 hours each',
        verdict: 'best',
        state: {
          hl: 'mail',
          calc: ['Video 5 × 2 = 10', 'Search 3 × 4 = 12', 'Community 4 × 2 = 8', 'Email 4 × 4 = 16', '2 h + 2 h = 4 h'],
          flows: [fl(['h4', 'o4'], 1.6, 'sale'), fl(['h2', 'o2'], 1.4, 'lead')],
        },
        result: 'The two highest scores are email at 16 and search at 12. Two channels at 2 hours each is 2 + 2 = 4 hours, a rhythm you can keep. Short video has the best fit, but its ease of 2 drags the score down to 10.',
        metrics: { score: '28', hours: '2' },
      },
      {
        text: 'Short video only, 4 hours, because it has the highest audience fit (5)',
        verdict: 'bad',
        state: { hl: 'vid', calc: ['5 × 2 = 10', 'Fit alone ignores effort'], flows: [fl(['h1', 'o1'], 1.6, 'view', [1, 0.5])] },
        result: 'Fit is only half of the score. With ease at 2, video costs you the most effort for a score of 10, below email at 16 and search at 12. Putting all 4 hours into the hardest channel is a plan that tends to be dropped by week three.',
        metrics: { score: '10', hours: '4' },
      },
      {
        text: 'Email (16) and short video (10), 2 hours each',
        verdict: 'ok',
        state: { hl: 'mail', calc: ['16 + 10 = 26', 'Best pair: 16 + 12 = 28'], flows: [fl(['h4', 'o4'], 1.6, 'sale'), fl(['h1', 'o1'], 1.2, 'view', [1, 0.6])] },
        result: 'Email is the right first pick, and 2 + 2 = 4 hours fits. But the pair scores 16 + 10 = 26, while email with search scores 16 + 12 = 28 for less effort. Video is a fine third channel once the rhythm holds.',
        metrics: { score: '26', hours: '2' },
      },
      {
        text: 'All four channels, 1 hour each, to be everywhere',
        verdict: 'bad',
        state: { hl: 'aud', calc: ['1 h × 4 = 4 h', 'Four formats in 4 hours'], flows: [fl(['h1'], 1.2, 'view', [0.5]), fl(['h2'], 1.2, 'lead', [0.5]), fl(['h3'], 1.2, 'msg', [0.5]), fl(['h4'], 1.2, 'sale', [0.5])] },
        result: 'The hours add up (1 × 4 = 4), but each channel needs its own format, rhythm and replies. One hour each means all four get done badly. Two channels done steadily beat four done in bursts.',
        metrics: { score: '46', hours: '1' },
      },
    ],
    takeaway: 'Score = fit × ease. Pick the top two or three and give each a rhythm you can keep.',
  },
  {
    id: 'launch-buyers-forecast',
    group: 'Do the math',
    title: 'How many buyers on launch week?',
    teaser: '2,500 emails, three drop-off steps. Forecast the buyers without fooling yourself.',
    lesson: 'planning-a-launch',
    lessonTitle: lessonBySlug('planning-a-launch')!.title,
    minutes: 3,
    level: 'Intermediate',
    scene: lessonBySlug('planning-a-launch')!.scene,
    metricLabels: { buyers: 'Buyers', rate: 'Of the list' },
    start: { state: launchBase, metrics: { buyers: '?', rate: '?' } },
    situation:
      'Your waitlist has 2,500 emails. For a launch email like this, you expect 40% to open it, 30% of openers to click, and 20% of clickers to buy. A friend says "40% of 2,500 is 1,000, so plan for 1,000 buyers".',
    question: 'What is the right forecast and plan?',
    options: [
      {
        text: '60 buyers, 2.4% of the list. Plan reminder emails, since many people decide near the deadline',
        verdict: 'best',
        state: {
          hl: 'open',
          show: ['tease', 'wait', 'open', 'follow'],
          calc: ['2,500 × 40% = 1,000 open', '1,000 × 30% = 300 click', '300 × 20% = 60 buy', '60 ÷ 2,500 = 2.4%'],
          flows: [fl(['b', 'c'], 6, 'lead', [0.4, 0.12])],
        },
        result: 'Each step loses people, so you multiply all three rates: 2,500 × 0.4 × 0.3 × 0.2 = 60 buyers, which is 2.4% of the list. Reminders and a real final deadline are how you add to that number.',
        metrics: { buyers: '60', rate: '2.4%' },
      },
      {
        text: '1,000 buyers, because 1,000 people will open the email',
        verdict: 'bad',
        state: { hl: 'open', calc: ['1,000 is opens, not buyers', 'Still 2 steps to go'], flows: [fl(['b', 'c'], 6, 'lead', [0.4, 0.9])] },
        result: 'Opening is only the first step. Of 1,000 openers, 30% click (300) and 20% of those buy (60). Planning stock, staff or ad budget around 1,000 buyers would leave you far off.',
        metrics: { buyers: '1,000', rate: '40%' },
      },
      {
        text: '300 buyers, because 300 people will click',
        verdict: 'bad',
        state: { hl: 'open', calc: ['300 is clicks, not buyers', '300 × 20% = 60'], flows: [fl(['b', 'c'], 6, 'lead', [0.4, 0.3])] },
        result: 'You stopped one step early. A click is interest, not a purchase, and 20% of 300 is 60. The forecast should end where the money changes hands.',
        metrics: { buyers: '300', rate: '12%' },
      },
      {
        text: '60 buyers, so send one email on day 1 and skip the rest',
        verdict: 'ok',
        state: { hl: 'follow', calc: ['60 buyers from the launch email', 'Reminders can add more'], flows: [fl(['b', 'c'], 6, 'lead', [0.4, 0.12])] },
        result: 'The forecast of 60 is right, but the plan leaves sales unclaimed. Many people decide only near the deadline, so a mid-week story or FAQ and a final-day reminder with a real close time usually add buyers.',
        metrics: { buyers: '60', rate: '2.4%' },
      },
    ],
    takeaway: 'Buyers = list × open rate × click rate × buy rate. Multiply every step, then plan reminders.',
  },
  {
    id: 'format-explainer-pick',
    group: 'Quick check',
    title: 'Which format shows the mechanism?',
    teaser: 'Shoppers ask how it works. You have 75 seconds. Pick the format and the word budget.',
    lesson: 'script-formats',
    lessonTitle: lessonBySlug('script-formats')!.title,
    minutes: 2,
    level: 'Beginner',
    scene: lessonBySlug('script-formats')!.scene,
    metricLabels: { len: 'Length', words: 'Word budget' },
    start: { state: formatBase, metrics: { len: '75 s', words: '?' } },
    situation:
      'Comments under your steel bottle posts keep asking "how can it stay hot with no battery?" Your goal is for shoppers to understand how the two walls and the vacuum between them keep heat in, then visit the product page. You have a 75-second slot. Speech runs about 2.5 words a second.',
    question: 'Which format and script length fit best?',
    options: [
      {
        text: 'An explainer: problem, how it works with a cut-away drawing, result. About 188 words',
        verdict: 'best',
        state: { hl: 'exp', calc: ['75 s × 2.5 = 187.5', 'About 188 words', 'Problem, how it works, result'], flows: [fl(['g3', 'o3'], 1.6, 'view')] },
        result: 'The goal is understanding something people cannot see, and that is the explainer\'s job. 75 × 2.5 = 187.5, so about 188 words, which sits inside the 150 to 225 word range for 60 to 90 seconds.',
        metrics: { len: '75 s', words: '188' },
      },
      {
        text: 'A 15-second ad, about 38 words, with the line "Hot for 11 hours"',
        verdict: 'bad',
        state: { hl: 'ad', calc: ['15 s × 2.5 = 37.5', 'About 38 words, no room to explain'], flows: [fl(['g1', 'o1'], 1.6, 'msg', [1, 0.5])] },
        result: 'A short ad suits attention, not explanation: 15 × 2.5 = 37.5 words leaves no room to show the walls and the vacuum. You also leave 60 of your 75 seconds unused.',
        metrics: { len: '15 s', words: '38' },
      },
      {
        text: 'A customer story of 50 seconds, about 125 words',
        verdict: 'ok',
        state: { hl: 'story', calc: ['50 s × 2.5 = 125 words'], flows: [fl(['g4', 'o4'], 1.6, 'sale', [1, 0.7])] },
        result: 'Proof from a real person builds belief, and 50 × 2.5 = 125 words is a fair budget. But it tells viewers that it works, not why, so the question in the comments stays unanswered. Use stories for proof, explainers for mechanism.',
        metrics: { len: '50 s', words: '125' },
      },
      {
        text: 'A creator-style video of 75 seconds, with the free bottle you sent not mentioned',
        verdict: 'bad',
        state: { hl: 'ugc', callout: { node: 'ugc', text: 'gifted, so say it' }, calc: ['75 s × 2.5 = 187.5 words'], flows: [fl(['g2', 'o2'], 1.6, 'lead', [1, 0.4])] },
        result: 'The word count is fine, but a friendly talk-to-camera style is not the best fit for showing a mechanism. Leaving out that the product was gifted is also a problem: many countries require paid or gifted content to be labelled clearly.',
        metrics: { len: '75 s', words: '188' },
      },
    ],
    takeaway: 'Pick the format from the goal: explainers show how it works, ads grab attention, stories give proof. Words = seconds × 2.5.',
  },
  {
    id: 'shoot-day-time-plan',
    group: 'Fix the campaign',
    title: 'Fix the shoot-day schedule',
    teaser: '8 setups at 25 minutes each. Which day plan actually adds up?',
    lesson: 'plan-a-shoot-day',
    lessonTitle: lessonBySlug('plan-a-shoot-day')!.title,
    minutes: 3,
    level: 'Intermediate',
    scene: lessonBySlug('plan-a-shoot-day')!.scene,
    metricLabels: { setups: 'Setups', hours: 'Day length' },
    start: { state: shootBase, metrics: { setups: '8', hours: '?' } },
    situation:
      'Your shot list has 8 setups: 4 in the kitchen, 2 at the desk and 2 in a studio corner. Plan 25 minutes a setup. You also need 30 minutes of first set-up, 20 minutes for each move between locations, and a 45-minute lunch. Call time is 08:30.',
    question: 'Which schedule is realistic?',
    options: [
      {
        text: 'Group by location: first set-up 30, kitchen 100, move 20, desk 50, lunch 45, move 20, studio 50. Wrap 13:45',
        verdict: 'best',
        state: {
          hl: 'call',
          calc: ['8 × 25 = 200 min of shooting', '30 + 100 + 20 + 50 + 45 + 20 + 50 = 315 min', '315 min = 5 h 15, 08:30 to 13:45'],
          flows: [fl(['c'], 1.2, 'msg')],
        },
        result: 'Shooting is 8 × 25 = 200 minutes, and adding 30 + 40 for two moves + 45 for lunch gives 315 minutes, so wrap at 13:45. Grouping by location keeps it to two moves, which is the point of ordering the day by place and light.',
        metrics: { setups: '8', hours: '5 h 15' },
      },
      {
        text: 'Count only the shooting: 200 minutes, so wrap at 11:50',
        verdict: 'bad',
        state: { hl: 'day', callout: { node: 'day', text: 'no set-up, moves or lunch' }, calc: ['08:30 + 200 min = 11:50', 'Missing: 30 + 40 + 45 = 115 min'], flows: [fl(['c'], 1.2, 'msg', [0.5])] },
        result: 'The arithmetic is right (08:30 plus 3 h 20 is 11:50), but the plan skips set-up, two moves and lunch, which together are 115 minutes. You would be shooting late with a tired crew and no slack.',
        metrics: { setups: '8', hours: '3 h 20' },
      },
      {
        text: 'Shoot in story order: kitchen 2, desk 2, kitchen 2, studio 2. Wrap 14:05',
        verdict: 'ok',
        state: { hl: 'shots', calc: ['Moves: 3 × 20 = 60 min', '200 + 30 + 60 + 45 = 335 min', '08:30 + 5 h 35 = 14:05'], flows: [fl(['b'], 1.2, 'msg')] },
        result: 'It works on paper: 335 minutes ends at 14:05. But returning to the kitchen adds a third move, so you finish 20 minutes later than the grouped plan. Order the day by location and light, not by story.',
        metrics: { setups: '8', hours: '5 h 35' },
      },
      {
        text: 'Cut each setup to 15 minutes so everything is done by 11:40',
        verdict: 'bad',
        state: { hl: 'day', callout: { node: 'day', text: 'rushed takes' }, calc: ['8 × 15 = 120 min', '30 + 120 + 40 = 190 min, no lunch'], flows: [fl(['c'], 1.2, 'msg', [0.4])] },
        result: 'It looks neat (8 × 15 = 120), but 25 minutes was your estimate for a reason. Rushing leaves no time for a second take of the hook shot, and the plan quietly drops lunch. Fix the schedule, not the setup time.',
        metrics: { setups: '8', hours: '3 h 10' },
      },
    ],
    takeaway: 'Shooting time is only part of the day: add set-up, moves and lunch, and group setups by location.',
  },
]
