import type { Exercise } from './practice'
import type { StageState } from '../types'
import { fl } from './scenes'
import { lessonBySlug } from './lessons'

/** Practice problems for the objections, closing, cold outreach, SEO and storytelling lessons. All numbers are made-up examples. */

const objectionBase: StageState = { hl: 'ask', meters: { obj: 0.65 }, flows: [fl(['a', 'b', 'c'], 1, 'msg')] }
const closingBase: StageState = { hl: 'ask', flows: [fl(['a', 'b'], 1.2, 'msg', [1, 0.9])] }
const outreachBase: StageState = { hl: 'open', flows: [fl(['a', 'b', 'c'], 1.5, 'msg', [0.4, 0.4, 0.1])] }
const seoBase: StageState = { hl: 'rank', counts: true, unit: 100, flows: [fl(['a', 'b', 'c', 'd'], 5, 'visit', [1, 1, 0.04, 0.02])] }
const storyBase: StageState = { hl: 'hero', flows: [fl(['a', 'b'], 1.5, 'msg')] }

export const practiceI: Exercise[] = [
  {
    id: 'objection-price-proof',
    group: 'Do the math',
    title: 'Answer "that is too expensive"',
    teaser: 'You acknowledged and asked. Now the buyer has given you real numbers.',
    lesson: 'handling-objections',
    lessonTitle: lessonBySlug('handling-objections')!.title,
    minutes: 3,
    level: 'Intermediate',
    scene: lessonBySlug('handling-objections')!.scene,
    metricLabels: { trust: 'Trust', gain: 'Net gain a month' },
    start: { state: objectionBase, metrics: { trust: '65%', gain: '?' } },
    situation:
      'A buyer says your reporting tool at $180 a month is too expensive. You acknowledged that it is a real cost and asked what they compare it to. She answers: "My assistant spends about 3 hours a week building reports by hand, and I pay her $30 an hour." Prices and hours are made-up examples.',
    question: 'What do you say next?',
    options: [
      {
        text: '"With your numbers, 3 hours a week is $360 a month of time, against $180 for the tool. Shall we try it for 30 days and measure the hours saved?"',
        verdict: 'best',
        state: {
          hl: 'ans',
          meters: { obj: 0.9 },
          calc: ['3 h × 4 weeks × $30 = $360 / month', '$360 − $180 = $180 left over'],
          flows: [fl(['a', 'b', 'c', 'd', 'e'], 1, 'sale')],
        },
        result: 'You answered the real objection with her own numbers: 3 × 4 × $30 = $360 of time against $180, so $180 a month is left over if the tool really saves those hours. Ending with a dated, low-risk trial is the agreed next step.',
        metrics: { trust: '90%', gain: '$180' },
      },
      {
        text: '"I can take 30% off right now, so you pay $126 a month."',
        verdict: 'bad',
        state: { hl: 'ans', meters: { obj: 0.4 }, calc: ['$180 × 0.70 = $126', 'Cost per hour saved still unknown'], flows: [fl(['a', 'b', 'c', 'd'], 1, 'msg', [1, 1, 0.5, 0.4])] },
        result: 'You never used what she told you. A quick discount ($180 × 0.70 = $126) suggests the first price was made up, and it does not show any value. Show the value first, and only discuss price if it still stands in the way.',
        metrics: { trust: '40%', gain: '?' },
      },
      {
        text: '"Our customers love it and it is the best tool on the market."',
        verdict: 'ok',
        state: { hl: 'ans', meters: { obj: 0.6 }, flows: [fl(['a', 'b', 'c', 'd'], 1, 'msg', [1, 1, 0.8, 0.6])] },
        result: 'It is not hostile, but it is a claim with no proof and it ignores the numbers she just gave you. The answer that works is her 3 hours a week turned into money, with a small next step.',
        metrics: { trust: '60%', gain: '?' },
      },
      {
        text: '"It is not expensive, it is worth it! You are looking at it the wrong way."',
        verdict: 'bad',
        state: { hl: 'obj', meters: { obj: 0.2 }, callout: { node: 'obj', text: 'arguing: trust drops' }, flows: [fl(['a', 'b'], 1, 'msg', [1, 0.3])] },
        result: 'Arguing makes people dig in, and you ignored the information she gave you. Her numbers already make your case, so use them: $360 of time against $180.',
        metrics: { trust: '20%', gain: '?' },
      },
    ],
    takeaway: 'Answer the real objection with the buyer\'s own numbers, then agree on a small next step.',
  },
  {
    id: 'closing-weak-ending',
    group: 'Spot the weak point',
    title: 'A great call with no ending',
    teaser: 'The buyer agreed with everything. The call still ended in "let me know".',
    lesson: 'closing',
    lessonTitle: lessonBySlug('closing')!.title,
    minutes: 2,
    level: 'Intermediate',
    scene: lessonBySlug('closing')!.scene,
    metricLabels: { ask: 'Clear ask?', next: 'Next step' },
    start: { state: closingBase, metrics: { ask: 'No', next: 'None' } },
    situation:
      'You spent 25 minutes with a bakery owner. She said invoices take her about 20 hours a month, that this costs roughly $600, and that she wants them out the same day. She nodded at your demo. Then you said: "Anyway, let me know if you have any questions." A week later she has not replied.',
    question: 'What should the ending have been?',
    options: [
      {
        text: '"So invoices cost you about 20 hours and $600 a month, and you want them out the same day. Shall we start the two-week trial on Monday?" Then wait for her answer.',
        verdict: 'best',
        state: {
          hl: 'ask',
          callout: { node: 'ask', text: 'ask plainly, then stop talking' },
          calc: ['Summary in her words', 'One yes-or-no question', 'Then silence'],
          flows: [fl(['a', 'b', 'c', 'd'], 1.2, 'sale', [1, 0.9, 0.8, 0.8])],
        },
        result: 'You repeat her problem in her words, then ask a sentence that is easy to answer yes or no. Staying quiet afterwards gives her room to decide. If she says "not yet", agree on a dated next step.',
        metrics: { ask: 'Yes', next: 'Monday start' },
      },
      {
        text: '"How does this fit with what you need?" Then say goodbye if she sounds positive.',
        verdict: 'ok',
        state: { hl: 'trial', calc: ['Trial close = a check, not the ask'], flows: [fl(['a', 'b'], 1.2, 'msg', [1, 0.9])] },
        result: 'A trial close is the right question before asking, because it brings doubts into the open. But on its own it never asks for the decision, so you still leave without a next step.',
        metrics: { ask: 'No', next: 'None' },
      },
      {
        text: '"Would you like to start the trial on Monday?" Then, after 3 seconds of quiet, add: "I could also throw in a discount if that helps."',
        verdict: 'bad',
        state: { hl: 'quiet', callout: { node: 'quiet', text: 'do not fill the pause' }, flows: [fl(['a', 'b', 'c'], 1.2, 'msg', [1, 0.9, 0.5])] },
        result: 'The question is good, but you filled the silence yourself and offered a discount nobody asked for. The next person to speak usually loses the moment, so wait for her answer.',
        metrics: { ask: 'Yes', next: 'Weaker' },
      },
      {
        text: '"I know you are busy, so there is no pressure at all. Just let me know whenever."',
        verdict: 'bad',
        state: { hl: 'next', flows: [fl(['a'], 1.2, 'msg', [0.6])] },
        result: 'Being polite is fine, but this ending has no question, no date and no owner, so nothing is set to happen. Even a "not yet" should leave with a small step, such as a summary today and a call on Thursday at 10:00.',
        metrics: { ask: 'No', next: 'None' },
      },
    ],
    takeaway: 'Summarise in their words, ask plainly, stop talking, and never leave without a dated next step.',
  },
  {
    id: 'cold-email-rewrite',
    group: 'Fix the campaign',
    title: 'Rewrite the cold email',
    teaser: '200 sent, 80 opened, 2 replies. The message is the weak part.',
    lesson: 'cold-outreach',
    lessonTitle: lessonBySlug('cold-outreach')!.title,
    minutes: 3,
    level: 'Intermediate',
    scene: lessonBySlug('cold-outreach')!.scene,
    metricLabels: { opens: 'Opened', replies: 'Replies' },
    start: { state: outreachBase, metrics: { opens: '80', replies: '2' } },
    situation:
      'You sell an invoicing tool to small bakeries. You sent 200 emails with the subject "Quick question" and the opening "I hope this finds you well. We are a leading provider of business software." It asked for a one-hour demo. 80 emails were opened (40%) and 2 people replied. You researched Sunrise Bakery and know it takes wholesale orders for three cafés.',
    question: 'Which version of the next email is best?',
    options: [
      {
        text: 'Subject: "Invoices at Sunrise Bakery?" Opening: "I saw you take wholesale orders for three cafés. Do you still send those invoices by hand?" One benefit, then: "Worth a 15-minute call this week?" and a line to opt out.',
        verdict: 'best',
        state: {
          hl: 'open',
          callout: { node: 'open', text: 'a real detail about them' },
          flows: [fl(['a', 'b', 'c', 'd'], 1.5, 'msg', [0.9, 0.9, 0.8, 0.8])],
        },
        result: 'The subject is short and specific, the opening shows you looked at their business, there is one benefit, and the ask is small and easy. The opt-out line keeps it respectful. Test it on a small batch and compare against the 2 replies.',
        metrics: { opens: '80', replies: '?' },
      },
      {
        text: 'Keep "Quick question" but add three benefits, and ask for the one-hour demo with a calendar link.',
        verdict: 'bad',
        state: { hl: 'ask', callout: { node: 'ask', text: 'too big an ask' }, flows: [fl(['a', 'b', 'c'], 1.5, 'msg', [0.4, 0.3, 0.1])] },
        result: 'Nothing here is about the reader, and a one-hour demo is a big step for a stranger. More benefits make the message longer, not more relevant. Keep one benefit and one small ask.',
        metrics: { opens: '80', replies: '?' },
      },
      {
        text: 'Subject: "Re: our chat yesterday". Opening: "Thanks for your time." Then the pitch.',
        verdict: 'bad',
        state: { hl: 'subj', callout: { node: 'subj', text: 'misleading subject' }, flows: [fl(['a', 'b'], 1.5, 'msg', [0.6, 0.2])] },
        result: 'There was no chat, so the subject is deceptive. It may raise opens, but it destroys trust and can break rules about unsolicited messages, which differ by country. Be honest about who you are.',
        metrics: { opens: '?', replies: '?' },
      },
      {
        text: 'Add the owner\'s first name, then keep the generic opening and the one-hour demo ask.',
        verdict: 'ok',
        state: { hl: 'open', flows: [fl(['a', 'b', 'c'], 1.5, 'msg', [0.5, 0.5, 0.2])] },
        result: 'A name is a small step towards relevance, but the opening is still about you and the ask is still large. The real detail about the bakery, the single benefit and a smaller ask are what change the result.',
        metrics: { opens: '80', replies: '?' },
      },
    ],
    takeaway: 'A cold message earns attention with one real detail, one benefit and one small ask.',
  },
  {
    id: 'seo-position-value',
    group: 'Do the math',
    title: 'What is a higher position worth?',
    teaser: 'Position 6 today. What does position 2 mean in sales, and how do you get there?',
    lesson: 'seo-basics',
    lessonTitle: lessonBySlug('seo-basics')!.title,
    minutes: 3,
    level: 'Beginner',
    scene: lessonBySlug('seo-basics')!.scene,
    metricLabels: { clicks: 'Clicks a month', sales: 'Sales a month' },
    start: { state: seoBase, metrics: { clicks: '200', sales: '4' } },
    situation:
      'About 5,000 people a month search for "steel coffee bottle". Your product page ranks in position 6. Assume, for illustration only, that position 6 gets a 4% click rate, position 2 gets 15%, and 2% of visitors buy. The page title is "Home | Keep Co" and the page never says what the bottle does.',
    question: 'What is the right plan, and what is it worth if it works?',
    options: [
      {
        text: 'Match the searcher: a clear title, a main heading and first paragraph about the bottle. Expect weeks or months and track clicks. At position 2: 750 clicks, 15 sales a month.',
        verdict: 'best',
        state: {
          hl: 'rank',
          counts: true,
          unit: 100,
          calc: ['Now: 5,000 × 4% = 200 clicks', '200 × 2% = 4 sales', 'Position 2: 5,000 × 15% = 750 clicks', '750 × 2% = 15 sales'],
          flows: [fl(['a', 'b', 'c', 'd'], 5, 'visit', [1, 1, 0.15, 0.02])],
        },
        result: 'Clicks = searches × click rate, and sales = clicks × buy rate. 15 sales against 4 is 3.75 times more from the same searches. It is not instant, and nothing guarantees position 2, but the page now matches what people want.',
        metrics: { clicks: '750', sales: '15' },
      },
      {
        text: 'Buy a pack of links and repeat "steel coffee bottle" 25 times on the page to push it up fast.',
        verdict: 'bad',
        state: { hl: 'crawl', callout: { node: 'crawl', text: 'shortcuts backfire' }, flows: [fl(['a', 'b'], 5, 'visit', [1, 0.6])] },
        result: 'Bought links and stuffed keywords are shortcuts that tend to backfire, and visitors leave a page that reads badly. Write for people first. The extra 11 sales (15 − 4) come from a better match, not from tricks.',
        metrics: { clicks: '?', sales: '?' },
      },
      {
        text: 'Only compress the images and speed up the page, then wait.',
        verdict: 'ok',
        state: { hl: 'crawl', flows: [fl(['a', 'b', 'c'], 5, 'visit', [1, 1, 0.05])] },
        result: 'A fast page is one of the basics, so this helps. But it leaves the title and heading unclear, so the engine and the searcher still do not know what the page is. Do the on-page work too.',
        metrics: { clicks: '~200', sales: '~4' },
      },
      {
        text: 'Do nothing: position 6 gets 200 clicks, which is already half of the 750 you would get.',
        verdict: 'bad',
        state: { hl: 'click', calc: ['200 ÷ 750 = 27%, not 50%', '4 sales vs 15 sales'] , flows: [fl(['a', 'b', 'c'], 5, 'visit', [1, 1, 0.04])] },
        result: 'The comparison is wrong: 200 ÷ 750 is about 27%, so position 6 gets roughly a quarter of the clicks. You would be leaving 11 sales a month on the table.',
        metrics: { clicks: '200', sales: '4' },
      },
    ],
    takeaway: 'Clicks = searches × click rate. Earn a higher position by matching what people search for, not with tricks.',
  },
  {
    id: 'story-about-us-rewrite',
    group: 'Quick check',
    title: 'Who is the hero of this story?',
    teaser: 'Four rewrites of an About page. One is a story that is true and about the customer.',
    lesson: 'storytelling',
    lessonTitle: lessonBySlug('storytelling')!.title,
    minutes: 2,
    level: 'Beginner',
    scene: lessonBySlug('storytelling')!.scene,
    metricLabels: { hero: 'Hero', honest: 'Honest?' },
    start: { state: storyBase, metrics: { hero: 'The company', honest: 'Yes' } },
    situation:
      'A small shop sells insulated lunch boxes. Its About page says: "Founded in 2019, we are passionate about premium lunch solutions. Our boxes are double-walled, 900 ml and dishwasher safe." A real customer, Maria, has agreed in writing to share her story: she packed lunch at 6 am and ate it cold at 1 pm, then switched to the box last spring and now eats it warm.',
    question: 'Which rewrite is best?',
    options: [
      {
        text: '"Maria packed lunch at 6 am and ate it cold at 1 pm. Since last spring she opens her box at lunchtime and the soup is still warm. (Shared with Maria\'s permission.)"',
        verdict: 'best',
        state: { hl: 'guide', callout: { node: 'guide', text: 'brand as guide' }, flows: [fl(['a', 'b', 'c', 'd'], 1.5, 'msg', [1, 1, 1, 1])] },
        result: 'A real customer is the hero, she has a want and an obstacle, the shop plays the guide, and the result is easy to picture. It is true, and it is used with permission.',
        metrics: { hero: 'The customer', honest: 'Yes' },
      },
      {
        text: '"Our founder got tired of cold lunches at work in 2019, so he started the shop to fix it for everyone."',
        verdict: 'ok',
        state: { hl: 'want', flows: [fl(['a', 'b'], 1.5, 'msg', [0.8, 0.7])] },
        result: 'It is true and it has a person and a problem, so it is better than a feature list. But the founder is the hero, not the customer, and there is no result for the reader to picture. Maria\'s story does more.',
        metrics: { hero: 'The founder', honest: 'Yes' },
      },
      {
        text: '"Meet Jake, a busy nurse, who says: \'This box changed my life!\'" (Jake is made up to show the idea.)',
        verdict: 'bad',
        state: { hl: 'win', callout: { node: 'win', text: 'never invent customers' }, flows: [fl(['a', 'b', 'c'], 1.5, 'msg', [0.6, 0.4, 0.2])] },
        result: 'An invented customer with an invented quote, shown as if it were real, is dishonest. Trust built over years can be lost with one made-up review. Use a real person with permission, or say clearly that it is an illustration.',
        metrics: { hero: 'Made-up person', honest: 'No' },
      },
      {
        text: '"Double-walled. 900 ml. Dishwasher safe. Leak-proof. Premium steel. Order today!"',
        verdict: 'bad',
        state: { hl: 'obs', flows: [fl(['a'], 1.5, 'msg', [0.5])] },
        result: 'Every word is true, but a list of facts gives the reader nobody to follow and no problem to care about. The same facts work better inside a short story about one person.',
        metrics: { hero: 'The product', honest: 'Yes' },
      },
    ],
    takeaway: 'Make the customer the hero and the brand the guide, and keep every story true.',
  },
]
