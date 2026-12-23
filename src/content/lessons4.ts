import type { Lesson } from '../types'
import {
  abScene, attrScene, channelScene, closeScene, coldScene, editScene, fl, frameScene, prepScene, researchScene, swotScene,
} from './scenes'

/** A third batch of ten lessons. All example numbers are illustrative. */

const research: Lesson = {
  slug: 'market-research',
  track: 'fundamentals',
  title: 'Market Research & Surveys',
  minutes: 9,
  level: 'Beginner',
  hook: 'A few honest conversations beat a lot of guessing. Learn to ask, and to read the numbers you get back.',
  learn: [
    { text: 'The two kinds of research', step: 1 },
    { text: 'How to start from one question', step: 2 },
    { text: 'How to run useful interviews', step: 3 },
    { text: 'How sample size sets the margin of error', step: 4 },
    { text: 'How to avoid leading questions', step: 5 },
  ],
  metrics: [
    { id: 'people', label: 'People asked', icon: 'Users' },
    { id: 'err', label: 'Margin of error', icon: 'Percent' },
  ],
  scene: researchScene,
  cheat: [
    'Secondary research uses data that exists. Primary research asks people.',
    'Start from the decision the research will inform.',
    'Ask about what people did, not what they would do.',
    'Margin of error is roughly 1 ÷ √n for a yes/no question.',
  ],
  steps: [
    {
      tag: 'PROBLEM',
      title: 'Guessing is the expensive option',
      body: `Research lowers the risk of building or promoting the wrong thing. **Secondary research** uses what already exists: industry reports, competitor sites, reviews, search data. **Primary research** is what you collect yourself: interviews, surveys, observation.\n\nStart with secondary, because it is cheap, then fill the gaps with primary.`,
      state: { show: ['q', 'who'], hl: 'q', flows: [fl(['a'], 1, 'msg', [1], true)] },
    },
    {
      tag: 'TECHNIQUE',
      title: 'Start from one decision',
      body: `A good research question is tied to a decision. "What do people think of coffee?" is too broad. "Which problem should our first ad talk about?" tells you what to ask and when you are done.`,
      example: {
        label: 'Before / after',
        text: `Before: "Learn about our customers."\n\nAfter: "Find out why office workers stop drinking their coffee, so we can choose the headline for the launch ad."`,
      },
      state: { show: ['q', 'who', 'ask'], hl: 'who', flows: [fl(['a', 'b'], 1, 'msg', [1, 1], true)] },
    },
    {
      tag: 'TECHNIQUE',
      title: 'Interviews: ask about the past',
      body: `Talk to five to ten people from your target group. People are poor at predicting what they would buy but good at describing what they did last week, so ask about real events and listen more than you speak.`,
      example: {
        label: 'Questions that work',
        text: `> "Tell me about the last time your coffee went cold."\n> "What did you do about it?"\n> "What have you already tried?"\n\nQuestions that do not: "Would you buy a bottle like this?"`,
      },
      state: { hl: 'ask', flows: [fl(['a', 'b', 'c'], 1.1, 'msg', [1, 1, 1], true)] },
      metrics: { people: '8' },
    },
    {
      tag: 'EXAMPLE',
      title: 'Surveys: sample size and margin of error',
      body: `A survey tells you how common something is, but only roughly. For a yes/no question the margin of error is about 1 ÷ √n at a typical 95% confidence level, in proportion points. It shrinks slowly: four times the answers halves the error.`,
      example: {
        label: 'Worked example',
        text: `100 answers: 1 ÷ √100 = 0.10, so about ±10 points. "40% said yes" really means somewhere between 30% and 50%.\n400 answers: 1 ÷ √400 = 0.05, so about ±5 points.`,
      },
      state: { hl: 'find', calc: ['n = 100: 1 ÷ 10 = ±10 points', 'n = 400: 1 ÷ 20 = ±5 points'], flows: [fl(['a', 'b', 'c', 'd'], 1.2, 'view')] },
      metrics: { people: '400', err: '±5 pts' },
    },
    {
      tag: 'PITFALL',
      title: 'Do not lead the witness',
      body: `A leading question hints at the answer you want, and friends and family tend to be kind rather than honest. Ask neutral questions, ask strangers in your target group, and look for what people did, not for praise.`,
      example: {
        label: 'Before / after',
        text: `Before: "Don't you agree our bottle is great?"\nAfter: "What did you use for your coffee last week?"`,
      },
      state: { hl: 'act', callout: { node: 'act', text: 'Neutral questions' } },
    },
  ],
}

const swot: Lesson = {
  slug: 'swot-and-competitors',
  track: 'fundamentals',
  title: 'Competitor Analysis & SWOT',
  minutes: 9,
  level: 'Beginner',
  hook: 'Sort what you know into four boxes, compare it with your rivals, and choose one move.',
  learn: [
    { text: 'What SWOT sorts and why', step: 1 },
    { text: 'How to fill it from evidence', step: 2 },
    { text: 'How to compare competitors', step: 3 },
    { text: 'How to turn SWOT into actions', step: 4 },
    { text: 'How to keep SWOT honest', step: 5 },
  ],
  metrics: [{ id: 'cap', label: 'Daily capacity value', icon: 'DollarSign' }],
  scene: swotScene,
  cheat: [
    'SWOT: strengths and weaknesses are inside; opportunities and threats are outside.',
    'Back every item with evidence, and keep three or four per box.',
    'Compare competitors on the things customers choose by.',
    'Turn it into actions: use strengths on opportunities, fix weaknesses that threats exploit.',
  ],
  steps: [
    {
      tag: 'TECHNIQUE',
      title: 'Four boxes: inside and outside',
      body: `SWOT sorts what you know into **Strengths** and **Weaknesses** (about you, inside the business) and **Opportunities** and **Threats** (about the world around you). The point is to separate what you control from what you must respond to.`,
      state: { hl: 'biz', flows: [fl(['a'], 0.8, 'sale'), fl(['b'], 0.8, 'msg'), fl(['c'], 0.8, 'lead'), fl(['d'], 0.8, 'view')] },
    },
    {
      tag: 'EXAMPLE',
      title: 'Fill it from evidence',
      body: `Write each point so someone could check it. "Good service" is an opinion; "92% of orders delivered on time" is evidence.`,
      example: {
        label: 'Example: a cake bakery',
        text: `Strengths: custom cakes, 2-minute ordering.\nWeaknesses: one oven, so a limit of 40 cakes a day.\nOpportunities: busy parents, office birthdays.\nThreats: cheap supermarket cakes, rising butter prices.\n\nCapacity ceiling: 40 cakes × $35 = $1,400 a day of revenue, however good the marketing.`,
      },
      state: { hl: 'w', calc: ['40 cakes × $35 = $1,400 a day'], flows: [fl(['a'], 0.8, 'sale'), fl(['b'], 0.8, 'msg'), fl(['c'], 0.8, 'lead'), fl(['d'], 0.8, 'view')] },
      metrics: { cap: '$1,400' },
    },
    {
      tag: 'TECHNIQUE',
      title: 'Compare competitors on what customers choose by',
      body: `List three real competitors, including "doing nothing", and compare them on the few things customers actually choose by, such as price, speed, quality and trust. Look for where you can be clearly better, and for gaps nobody serves.`,
      example: {
        label: 'Example comparison',
        text: `Supermarket cake: cheapest, instant, not custom.\nOther bakery: custom, slow (3-day notice), higher price.\nYou: custom, next-day delivery, mid price.\n\nThe gap: custom cakes that arrive fast.`,
      },
      state: { show: ['biz', 'o', 't'], hl: 'o', flows: [fl(['c'], 1, 'lead'), fl(['d'], 1, 'view')] },
    },
    {
      tag: 'TECHNIQUE',
      title: 'Turn the boxes into actions',
      body: `A SWOT is only useful when it changes a decision. Pair the boxes: use a **strength** to seize an **opportunity**, and fix a **weakness** that a **threat** could exploit.`,
      example: {
        label: 'Example actions',
        text: `Strength + opportunity: advertise 2-minute ordering to office managers.\nWeakness + threat: add a second oven before a busy season, so a big order does not slip to a supermarket.`,
      },
      state: { hl: 'biz', callout: { node: 'biz', text: 'Strength × opportunity' }, flows: [fl(['a'], 1.2, 'sale'), fl(['c'], 1.2, 'lead')] },
    },
    {
      tag: 'PITFALL',
      title: 'Keep it short and honest',
      body: `Three or four points per box is enough. Be fair about weaknesses: a SWOT that flatters you is a waste of an afternoon. Review it once or twice a year, because opportunities and threats change.`,
      state: { hl: 'w', callout: { node: 'w', text: 'Evidence, not wishes' } },
    },
  ],
}

const closing: Lesson = {
  slug: 'closing',
  track: 'selling',
  title: 'Closing',
  minutes: 8,
  level: 'Intermediate',
  hook: 'Closing is the natural last step of a good conversation: summarise, check, ask, and agree on what happens next.',
  learn: [
    { text: 'Why closing is not a trick', step: 1 },
    { text: 'How to summarise what you heard', step: 2 },
    { text: 'How a trial close tests the water', step: 3 },
    { text: 'How to ask for the decision and stay quiet', step: 4 },
    { text: 'How to set a dated next step', step: 5 },
  ],
  metrics: [{ id: 'next', label: 'Next step', icon: 'CircleCheck' }],
  scene: closeScene,
  cheat: [
    'Summarise their needs in their words.',
    'Trial close: "How does this fit what you need?"',
    'Ask plainly for the decision, then stop talking.',
    'Always leave with a dated next step and an owner.',
  ],
  steps: [
    {
      tag: 'PROBLEM',
      title: 'Closing is not a trick',
      body: `Many sellers do everything right and then never ask. Closing is simply the natural end of a good conversation: you have shown a fit, so you ask whether to go ahead. It should feel to the buyer like the obvious next step.`,
      state: { show: ['sum', 'trial'], hl: 'sum', flows: [fl(['a'], 1, 'msg', [1], true)] },
      metrics: { next: '—' },
    },
    {
      tag: 'TECHNIQUE',
      title: 'Summarise in their words',
      body: `Before you ask, repeat what you heard: their problem, what it costs them, and what they said they need. It shows you listened, and it reminds them why they are talking to you.`,
      example: {
        label: 'Example script',
        text: `> "So invoices take you about 20 hours a month, that costs roughly $600, and you want them out the same day. Have I got that right?"`,
      },
      state: { show: ['sum', 'trial', 'ask'], hl: 'sum', flows: [fl(['a'], 1.1, 'msg', [1], true)] },
    },
    {
      tag: 'TECHNIQUE',
      title: 'Trial close: check before you ask',
      body: `A trial close is a low-pressure question that checks how they feel: "How does this fit with what you need?" If they raise a doubt, deal with it now, not after you have asked for the decision.`,
      state: { show: ['sum', 'trial', 'ask'], hl: 'trial', flows: [fl(['a', 'b'], 1.1, 'msg', [1, 0.9], true)] },
    },
    {
      tag: 'TECHNIQUE',
      title: 'Ask plainly, then stop talking',
      body: `Ask directly for the decision, in a sentence that is easy to say yes or no to. Then be silent. The urge to fill the pause is strong, but the next person to speak is usually the one who loses the moment.`,
      example: {
        label: 'Before / after',
        text: `Before: "So... yeah... let me know if this sounds like something you might want to maybe think about."\n\nAfter: "Shall we start the two-week trial on Monday?" (then wait)`,
      },
      state: { hl: 'ask', show: ['sum', 'trial', 'ask', 'quiet'], flows: [fl(['a', 'b', 'c'], 1.1, 'sale', [1, 0.9, 0.8], true)] },
    },
    {
      tag: 'EXAMPLE',
      title: 'Always leave with a next step',
      body: `If the answer is yes, confirm the details. If it is "not yet", do not leave it open: agree on a small next step with a date and an owner, so the conversation continues.`,
      example: {
        label: 'Example',
        text: `"Fine, you want to check with your partner. Shall I send a one-page summary today, and call you on Thursday at 10:00?"`,
      },
      state: { hl: 'next', calc: ['Next step: summary today', 'Call: Thursday 10:00'], flows: [fl(['a', 'b', 'c', 'd'], 1.1, 'sale', [1, 0.9, 0.8, 1], true)] },
      metrics: { next: 'Thursday 10:00' },
    },
  ],
}

const cold: Lesson = {
  slug: 'cold-outreach',
  track: 'selling',
  title: 'Cold Outreach',
  minutes: 9,
  level: 'Intermediate',
  hook: 'A cold message earns attention with one real detail, one clear benefit and one small ask.',
  learn: [
    { text: 'Why relevance is the only licence', step: 1 },
    { text: 'How to write a subject and opening line', step: 2 },
    { text: 'How to do the maths of outreach', step: 3 },
    { text: 'How to follow up without nagging', step: 4 },
    { text: 'How to stay respectful and lawful', step: 5 },
  ],
  metrics: [
    { id: 'sent', label: 'Emails sent', icon: 'Mail' },
    { id: 'meet', label: 'Meetings booked', icon: 'Handshake' },
  ],
  scene: coldScene,
  cheat: [
    'Research one real detail about the person.',
    'Short subject, opening about them, one benefit, one small ask.',
    'Meetings = emails × open rate × reply rate × share who book.',
    'Follow up two or three times, then stop. Always offer an opt-out.',
  ],
  steps: [
    {
      tag: 'PROBLEM',
      title: 'Relevance is the only licence',
      body: `A cold message arrives with no relationship behind it. The reader gives it two seconds. It earns more only by being clearly about them: a real detail, a problem they are likely to have, and a reason you are writing to them in particular.`,
      state: { show: ['res', 'subj'], hl: 'res', flows: [fl(['a'], 1, 'msg')] },
    },
    {
      tag: 'BEFORE/AFTER',
      title: 'Subject and opening line',
      body: `Keep the subject short and specific, and open with something only someone who looked at their business would know.`,
      example: {
        label: 'Before / after (selling an invoicing tool to bakeries)',
        text: `Before: "Quick question" / "I hope this finds you well. We are a leading provider of..."\n\nAfter: "Invoices at Sunrise Bakery?" / "I saw you take wholesale orders for three cafés. Do you still send those invoices by hand?"`,
      },
      state: { show: ['res', 'subj', 'open'], hl: 'open', flows: [fl(['a', 'b'], 1.2, 'msg', [0.7, 0.7])] },
    },
    {
      tag: 'EXAMPLE',
      title: 'The maths of outreach',
      body: `Outreach is a funnel like any other. Multiply the steps to see how many messages one meeting costs.`,
      example: {
        label: 'Worked example (illustrative)',
        text: `500 emails × 50% open = 250\n250 × 10% reply = 25\n25 × 40% agree to a meeting = 10 meetings.\n\nSo about 50 emails per meeting.`,
      },
      state: { calc: ['500 × 50% = 250 opens', '250 × 10% = 25 replies', '25 × 40% = 10 meetings'], counts: true, unit: 10, flows: [fl(['a', 'b', 'c', 'd'], 6, 'msg', [0.5, 0.5, 0.5, 0.8])] },
      metrics: { sent: '500', meet: '10' },
    },
    {
      tag: 'TECHNIQUE',
      title: 'Follow up without nagging',
      body: `Many replies come after the second or third message. Send two or three short follow-ups spaced a few days apart, each adding something new: a useful fact, a short example, a different angle. Then stop.`,
      example: {
        label: 'Example follow-up',
        text: `> "One thing I forgot: bakeries we work with cut invoice time from about 30 minutes to 5. Worth a 15-minute call this week?"`,
      },
      state: { hl: 'val', flows: [fl(['a', 'b', 'c', 'd'], 1.2, 'lead', [1, 1, 1, 1], true)] },
    },
    {
      tag: 'PITFALL',
      title: 'Respect people and the law',
      body: `Rules on unsolicited messages differ by country and by whether the reader is a business or a person, so check the ones that apply to you. Wherever you are, be honest about who you are, give an easy way to opt out, never mislead in the subject line, and stop when someone says no.`,
      state: { hl: 'ask', callout: { node: 'ask', text: 'Always offer an opt-out' } },
    },
  ],
}

const abtest: Lesson = {
  slug: 'ab-testing',
  track: 'online',
  title: 'A/B Testing',
  minutes: 9,
  level: 'Intermediate',
  hook: 'Two versions, one change, and enough visitors to tell luck from a real difference.',
  learn: [
    { text: 'How an A/B test is set up', step: 1 },
    { text: 'Why small gaps can be luck', step: 2 },
    { text: 'What more data changes', step: 3 },
    { text: 'The rules that keep a test fair', step: 4 },
    { text: 'What to test first', step: 5 },
  ],
  metrics: [
    { id: 'a', label: 'Version A', icon: 'FileText' },
    { id: 'b', label: 'Version B', icon: 'Sparkles' },
  ],
  scene: abScene,
  cheat: [
    'Split visitors at random, change one thing, decide the metric first.',
    'A small gap on a small sample can be pure luck.',
    'Run whole weeks and do not stop the moment one version leads.',
    'Test big ideas (offer, headline, form) before small ones (button colour).',
  ],
  steps: [
    {
      tag: 'TECHNIQUE',
      title: 'Random split, one change',
      body: `In an A/B test each visitor is shown either the current page (**A**) or a version with one change (**B**), chosen at random. Because the groups are alike, a difference in results can be credited to the change, not to who happened to visit.`,
      state: { show: ['vis', 'split', 'a', 'b'], hl: 'split', flows: [fl(['l1', 'l2'], 1.5, 'visit', [1, 1]), fl(['l1', 'l3'], 1.5, 'lead', [1, 1])] },
    },
    {
      tag: 'EXAMPLE',
      title: 'Is 40 against 50 a real difference?',
      body: `With small numbers, luck can easily make one version look better.`,
      example: {
        label: 'Worked example',
        text: `1,000 visitors saw each version.\nA: 40 sign-ups (4%). B: 50 sign-ups (5%).\n\nIt looks like B wins by 25%. But with these numbers there is roughly a 1-in-4 chance of seeing a gap this big even if the pages were identical. You cannot tell yet.`,
      },
      state: { hl: 'win', counts: true, unit: 10, calc: ['A: 40 of 1,000 = 4%', 'B: 50 of 1,000 = 5%', 'Roughly a 1-in-4 chance this is luck'], flows: [fl(['l1', 'l2', 'l4'], 3, 'visit', [1, 1, 0.04]), fl(['l1', 'l3', 'l5'], 3, 'lead', [1, 1, 0.05])] },
      metrics: { a: '40 (4%)', b: '50 (5%)' },
    },
    {
      tag: 'EXAMPLE',
      title: 'The same gap with ten times the data',
      body: `The same 4% against 5% becomes convincing when many more people have seen the pages.`,
      example: {
        label: 'Worked example',
        text: `10,000 visitors each.\nA: 400 sign-ups. B: 500 sign-ups.\n\nNow a gap this size would happen by luck far less than 1 time in 100. B is genuinely better.`,
      },
      state: { hl: 'b', counts: true, unit: 100, calc: ['A: 400 of 10,000 = 4%', 'B: 500 of 10,000 = 5%', 'Far less than 1 in 100 to be luck'], flows: [fl(['l1', 'l2', 'l4'], 3, 'visit', [1, 1, 0.04]), fl(['l1', 'l3', 'l5'], 3, 'lead', [1, 1, 0.05])] },
      metrics: { a: '400 (4%)', b: '500 (5%)' },
    },
    {
      tag: 'TECHNIQUE',
      title: 'Rules for a fair test',
      body: `- Choose one metric before you start\n- Change only one thing\n- Run for whole weeks, because weekdays and weekends differ\n- Do not stop the moment one version pulls ahead: early leads often fade\n- Keep both versions running at the same time`,
      state: { hl: 'split', flows: [fl(['l1', 'l2'], 1.4, 'visit', [1, 1]), fl(['l1', 'l3'], 1.4, 'lead', [1, 1])] },
    },
    {
      tag: 'PITFALL',
      title: 'Test big ideas first',
      body: `Changing the shade of a button rarely moves results enough to detect. Test the things that change what the visitor understands or risks: the offer, the headline, the price, the number of form fields. Write down every test and its result, so you do not repeat yourself.`,
      note: { label: 'Try it', text: 'Write one hypothesis: "If we change X to Y, then Z will rise, because ...". Test that.' },
      state: { hl: 'win', callout: { node: 'win', text: 'One idea, enough data' } },
    },
  ],
}

const attribution: Lesson = {
  slug: 'analytics-attribution',
  track: 'online',
  title: 'Analytics & Attribution',
  minutes: 10,
  level: 'Intermediate',
  hook: 'One sale usually has several touches behind it. Decide how to share the credit, and know the limits.',
  learn: [
    { text: 'Why one sale has many touches', step: 1 },
    { text: 'First-touch, last-touch and linear credit', step: 2 },
    { text: 'How the models split a $60 sale', step: 3 },
    { text: 'How to tag links so you can see sources', step: 4 },
    { text: 'Why no model is the truth', step: 5 },
  ],
  metrics: [
    { id: 'ad', label: 'Ad credit', icon: 'Megaphone' },
    { id: 'search', label: 'Search credit', icon: 'Search' },
    { id: 'email', label: 'Email credit', icon: 'Mail' },
  ],
  scene: attrScene,
  cheat: [
    'First-touch credits the first contact. Last-touch credits the final one.',
    'Linear splits the credit equally across touches.',
    'Tag links with source, medium and campaign (UTM parameters).',
    'Blended CAC = total spend ÷ all new customers. Use it as a sanity check.',
  ],
  steps: [
    {
      tag: 'PROBLEM',
      title: 'One sale, many touches',
      body: `A customer rarely buys after a single contact. They may see an ad, search for your name later, then click an email and buy. If you credit only the last click, the ad that started it all looks useless.`,
      state: { hl: 'sale', counts: true, unit: 1, flows: [fl(['a', 'd'], 1.2, 'lead'), fl(['b', 'd'], 1.2, 'view'), fl(['c', 'd'], 1.2, 'sale')] },
    },
    {
      tag: 'TECHNIQUE',
      title: 'Three simple models',
      body: `An **attribution model** is a rule for sharing credit for a sale across touchpoints.\n\n- **First-touch** gives it all to the first contact.\n- **Last-touch** gives it all to the final one.\n- **Linear** shares it equally.\n\nThey answer different questions: what starts customers, what closes them, and what helps along the way.`,
      state: { hl: 'credit', flows: [fl(['a', 'd'], 1, 'lead'), fl(['b', 'd'], 1, 'view'), fl(['c', 'd'], 1, 'sale')] },
    },
    {
      tag: 'EXAMPLE',
      title: 'One $60 sale, three answers',
      body: `The same sale, credited three ways. Touches in order: social ad, search, email.`,
      example: {
        label: 'Worked example',
        text: `First-touch: ad gets $60.\nLast-touch: email gets $60.\nLinear: $60 ÷ 3 = $20 each.\nPosition-based (40/20/40): ad $24, search $12, email $24 ($24 + $12 + $24 = $60).`,
      },
      state: { hl: 'credit', calc: ['First: ad $60', 'Last: email $60', 'Linear: $20 / $20 / $20', '40/20/40: $24 / $12 / $24'], flows: [fl(['a', 'd'], 1, 'lead'), fl(['b', 'd'], 1, 'view'), fl(['c', 'd'], 1, 'sale')] },
      metrics: { ad: '$20', search: '$20', email: '$20' },
    },
    {
      tag: 'TECHNIQUE',
      title: 'Tag your links',
      body: `To see where visitors come from, add tracking parameters (UTM tags) to links you control: the **source** (newsletter), the **medium** (email) and the **campaign** (launch). Use the same names every time, in lower case, or reports split into many rows.`,
      example: {
        label: 'Example link',
        text: `keep.example/bottle?utm_source=newsletter&utm_medium=email&utm_campaign=launch`,
      },
      state: { hl: 'email', flows: [fl(['c', 'd'], 1.4, 'sale')] },
    },
    {
      tag: 'PITFALL',
      title: 'No model is the truth',
      body: `Attribution cannot see everything: word of mouth, private browsing, a billboard. Use models to compare channels, not to settle arguments. Check them against a blunt number that cannot be gamed: total spend divided by all new customers.`,
      example: {
        label: 'Worked example',
        text: `Blended CAC = $2,000 total ad spend ÷ 80 new customers = $25.\nIf one channel says it brought customers at $8 but blended CAC is $25, someone is double-counting.`,
      },
      state: { hl: 'credit', callout: { node: 'credit', text: 'Blended CAC: $25' }, calc: ['$2,000 ÷ 80 = $25'] },
    },
  ],
}

const framing: Lesson = {
  slug: 'framing',
  track: 'persuasion',
  title: 'Framing & Loss Aversion',
  minutes: 8,
  level: 'Intermediate',
  hook: 'The same facts feel different depending on how you present them. Use that fairly.',
  learn: [
    { text: 'What a frame is', step: 1 },
    { text: 'Why losses weigh more than gains', step: 2 },
    { text: 'How to reframe a price', step: 3 },
    { text: 'How to keep a frame honest', step: 4 },
  ],
  metrics: [{ id: 'perday', label: 'Cost per day', icon: 'DollarSign' }],
  scene: frameScene,
  cheat: [
    'A frame is how the same facts are presented.',
    'Losses tend to feel bigger than equal gains (Kahneman and Tversky).',
    'Reframe a price into per-day or per-use, and show the total too.',
    'Test: would they feel misled when they see the full price?',
  ],
  steps: [
    {
      tag: 'PROBLEM',
      title: 'Same facts, different feeling',
      body: `A **frame** is how information is presented. "90% of customers are satisfied" and "10% of customers are unsatisfied" say the same thing, yet they feel different, and people can choose differently depending on the version they see.`,
      state: { hl: 'frame', flows: [fl(['a', 'b'], 1.2, 'msg', [1, 1]), fl(['b', 'c'], 1.2, 'lead', [1, 1])] },
    },
    {
      tag: 'TECHNIQUE',
      title: 'Losses weigh more than gains',
      body: `Research by Daniel Kahneman and Amos Tversky found that people tend to feel a loss more strongly than a gain of the same size. A loss frame can therefore be more motivating, but it can also feel pushy, so use it for real costs of waiting.`,
      example: {
        label: 'Before / after',
        text: `Gain frame: "Save $120 a year with an annual plan."\n\nLoss frame: "Right now you are losing $10 a month on the monthly plan."\n\n$10 × 12 = $120. Same number, a different feeling.`,
      },
      state: { hl: 'feel', calc: ['$10 × 12 = $120 a year'], flows: [fl(['a', 'b', 'c'], 1.2, 'lead', [1, 1, 1])] },
    },
    {
      tag: 'BEFORE/AFTER',
      title: 'Reframe the price',
      body: `Spreading a price over the time you use something makes it easier to compare with other costs. Always show the real total as well.`,
      example: {
        label: 'Worked example',
        text: `Before: "$39."\nAfter: "$39, about 11 cents a day over a year."\n\n$39 ÷ 365 = $0.107.\nOver three years it is $39 ÷ 1,095 = about 3.6 cents a day.`,
      },
      state: { hl: 'choice', calc: ['$39 ÷ 365 = $0.107 a day', '$39 ÷ 1,095 = $0.036 a day'], flows: [fl(['a', 'b', 'c', 'd'], 1.2, 'sale', [1, 1, 0.8, 1])] },
      metrics: { perday: '≈ 11 ¢' },
    },
    {
      tag: 'PITFALL',
      title: 'A frame must stay honest',
      body: `A frame should help people understand, not hide something. Do not bury the total cost, do not invent a "normal price", and do not frame a risk away. A good test: when the customer sees the full picture later, will they feel it was fair?`,
      state: { hl: 'trust', callout: { node: 'trust', text: 'Show the total too' } },
    },
  ],
}

const channels: Lesson = {
  slug: 'choosing-channels',
  track: 'promotion',
  title: 'Choosing Social Channels',
  minutes: 8,
  level: 'Beginner',
  hook: 'You cannot be everywhere. Score the channels, pick two or three, and give them a weekly rhythm.',
  learn: [
    { text: 'Why fewer channels work better', step: 1 },
    { text: 'What to weigh when choosing', step: 2 },
    { text: 'How to score channels', step: 3 },
    { text: 'How to plan five hours a week', step: 4 },
    { text: 'Which number to track', step: 5 },
  ],
  metrics: [{ id: 'hours', label: 'Hours a week', icon: 'Clock' }],
  scene: channelScene,
  cheat: [
    'Pick channels by where your audience is, what format you can make well, and the effort.',
    'Score = audience fit × ease, each from 1 to 5.',
    'Better a steady rhythm on two channels than a burst on six.',
    'Track one outcome per channel, not followers.',
  ],
  steps: [
    {
      tag: 'PROBLEM',
      title: 'You cannot be everywhere',
      body: `Every channel needs its own format, rhythm and replies. Spread across six, you do each one badly. Two or three done steadily beat six done in bursts.`,
      state: { hl: 'aud', flows: [fl(['h1', 'o1'], 0.9, 'view'), fl(['h2', 'o2'], 0.9, 'lead'), fl(['h3', 'o3'], 0.9, 'msg'), fl(['h4', 'o4'], 0.9, 'sale')] },
    },
    {
      tag: 'TECHNIQUE',
      title: 'Weigh three things',
      body: `1. **Audience fit**: do your target customers spend time there, and in the mood to hear about this?\n2. **Format fit**: can you make this kind of content well and often?\n3. **Effort**: what does it cost you each week?\n\nA channel with great reach but a format you cannot sustain is a bad choice for you.`,
      state: { hl: 'aud', flows: [fl(['h1'], 1.2, 'view'), fl(['h2'], 1.2, 'lead'), fl(['h3'], 1.2, 'msg'), fl(['h4'], 1.2, 'sale')] },
    },
    {
      tag: 'EXAMPLE',
      title: 'Score each channel',
      body: `Give each channel a 1 to 5 score for audience fit and for ease (5 is easiest), then multiply.`,
      example: {
        label: 'Worked example (a small bottle brand)',
        text: `Short video: fit 5 × ease 3 = 15\nSearch: fit 4 × ease 2 = 8\nCommunity: fit 3 × ease 4 = 12\nEmail: fit 4 × ease 4 = 16\n\nStart with email and short video.`,
      },
      state: { hl: 'mail', calc: ['Short video 5 × 3 = 15', 'Search 4 × 2 = 8', 'Community 3 × 4 = 12', 'Email 4 × 4 = 16'], flows: [fl(['h4', 'o4'], 1.6, 'sale'), fl(['h1', 'o1'], 1.4, 'view')] },
    },
    {
      tag: 'TECHNIQUE',
      title: 'A weekly rhythm',
      body: `Decide how many hours you can give every week and split them. A plan you can keep is better than a bigger one you drop in week three.`,
      example: {
        label: 'Worked example',
        text: `5 hours a week:\n3 hours: make and post short videos\n1 hour: write the weekly email\n1 hour: reply to comments and messages\n\n3 + 1 + 1 = 5.`,
      },
      state: { hl: 'vid', calc: ['3 h video + 1 h email + 1 h replies = 5 h'], flows: [fl(['h1', 'o1'], 1.6, 'view'), fl(['h4', 'o4'], 1, 'sale')] },
      metrics: { hours: '5' },
    },
    {
      tag: 'PITFALL',
      title: 'Count outcomes, not applause',
      body: `Followers and likes feel good but do not pay bills. For each channel choose one number tied to customers, such as sign-ups from that channel, and check it every week. If a channel produces nothing after a fair trial, stop and move the hours.`,
      state: { hl: 'cust', callout: { node: 'cust', text: 'One number per channel' } },
    },
  ],
}

const editing: Lesson = {
  slug: 'editing-and-pacing',
  track: 'production',
  title: 'Editing & Pacing',
  minutes: 9,
  level: 'Beginner',
  hook: 'Editing is where the film is made. Work in passes, cut with a reason, and export for where it will be seen.',
  learn: [
    { text: 'The five passes of an edit', step: 1 },
    { text: 'How shot length sets the pace', step: 2 },
    { text: 'How to cut on action and use sound to blend', step: 3 },
    { text: 'Why sound comes before colour', step: 4 },
    { text: 'How to export for each platform', step: 5 },
  ],
  metrics: [{ id: 'cuts', label: 'Cuts in 60 s', icon: 'Scissors' }],
  scene: editScene,
  cheat: [
    'Passes: rough cut, trim, sound, colour, export.',
    'Cuts in a video = length ÷ average shot length.',
    'Cut on action. Let sound lead or lag the picture.',
    'Vertical 9:16, widescreen 16:9, square 1:1: export a version for each place.',
  ],
  steps: [
    {
      tag: 'TECHNIQUE',
      title: 'Work in passes',
      body: `Do not polish while you assemble. Make a **rough cut** with the story in order, then **trim** the slack, fix the **sound**, match the **colour** between shots, and finally **export**. Each pass fixes one kind of problem.`,
      state: { hl: 'rough', flows: [fl(['a', 'b', 'c', 'd'], 1.2, 'view')] },
    },
    {
      tag: 'EXAMPLE',
      title: 'Shot length sets the pace',
      body: `Fast cuts feel energetic; long shots feel calm. The number of cuts is the length divided by the average shot length.`,
      example: {
        label: 'Worked example',
        text: `60-second ad, average shot 3 seconds: 60 ÷ 3 = 20 cuts.\nSame ad at 2 seconds a shot: 60 ÷ 2 = 30 cuts, so about one more every two seconds.`,
      },
      state: { hl: 'trim', calc: ['60 ÷ 3 s = 20 cuts', '60 ÷ 2 s = 30 cuts'], flows: [fl(['a', 'b'], 2.4, 'view')] },
      metrics: { cuts: '20' },
    },
    {
      tag: 'TECHNIQUE',
      title: 'Cut on action, and let sound lead',
      body: `A cut hides best in the middle of a movement: a hand reaching, a door opening. Let the sound of the next scene start a moment before the picture changes, or the sound of the last one linger, so the join feels smooth.`,
      state: { hl: 'trim', flows: [fl(['a', 'b', 'c'], 1.6, 'view')] },
    },
    {
      tag: 'TECHNIQUE',
      title: 'Sound before colour',
      body: `Viewers forgive a slightly flat picture much sooner than muffled or noisy speech. Clean up the dialogue first, then add music underneath, and lower the music while someone is talking. Only then match the colour between shots.`,
      state: { hl: 'sound', flows: [fl(['a', 'b', 'c', 'd'], 1.6, 'view')] },
    },
    {
      tag: 'EXAMPLE',
      title: 'Export for where it will be seen',
      body: `The same film needs different shapes for different places. Keep the important action in the middle so it survives cropping, and add captions, because many people watch without sound.`,
      example: {
        label: 'Common shapes',
        text: `Vertical 9:16, 1080 × 1920: short-video feeds.\nWidescreen 16:9, 1920 × 1080: websites and long video.\nSquare 1:1, 1080 × 1080: some feeds and ads.`,
      },
      state: { hl: 'export', flows: [fl(['a', 'b', 'c', 'd'], 1.6, 'sale')] },
    },
  ],
}

const prep: Lesson = {
  slug: 'preparing-scenes',
  track: 'big',
  title: 'Preparing Scenes: Breakdowns & Lists',
  minutes: 9,
  level: 'Intermediate',
  hook: 'The shoot day is for shooting. Break the script down, list everything, rehearse, and pack spares.',
  learn: [
    { text: 'Why preparation saves the day', step: 1 },
    { text: 'How to write a scene breakdown', step: 2 },
    { text: 'What goes on the lists', step: 3 },
    { text: 'How to rehearse and block', step: 4 },
    { text: 'How to count what to pack', step: 5 },
  ],
  metrics: [{ id: 'items', label: 'Items to pack', icon: 'ClipboardList' }],
  scene: prepScene,
  cheat: [
    'Breakdown per scene: place, time, people, props, wardrobe, notes.',
    'Lists: props, wardrobe, set dressing, with continuity photos.',
    'Rehearse and mark positions before the crew arrives.',
    'Pack one spare of every item the scene cannot work without.',
  ],
  steps: [
    {
      tag: 'PROBLEM',
      title: 'The day is for shooting',
      body: `Every minute spent looking for a missing prop on set is a minute of a full crew waiting. Preparation moves those problems to a quiet desk days before, where they cost almost nothing to solve.`,
      state: { show: ['script', 'break'], hl: 'script', flows: [fl(['a'], 1, 'msg', [1], true)] },
    },
    {
      tag: 'EXAMPLE',
      title: 'Break the script into scenes',
      body: `For each scene write down: where and when it happens, who is in it, and everything that must be there. One sheet per scene.`,
      example: {
        label: 'Breakdown sheet',
        text: `Scene 1: KITCHEN, MORNING\nPeople: 1 actor\nProps: kettle, mug, bottle, thermometer, cloth\nWardrobe: grey jumper (same in scene 2)\nNotes: window light from the left, steam needed for hook shot.`,
      },
      state: { show: ['script', 'break', 'lists'], hl: 'break', flows: [fl(['a', 'b'], 1.2, 'msg', [1, 1], true)] },
    },
    {
      tag: 'TECHNIQUE',
      title: 'Lists and continuity',
      body: `Make a list for props, one for wardrobe and one for set dressing. Photograph everything in place at the start, because the same scene is often shot out of order: a mug that is half full in one shot must be half full in the next.`,
      state: { hl: 'lists', flows: [fl(['a', 'b', 'c'], 1.2, 'msg', [1, 1, 1], true)] },
    },
    {
      tag: 'TECHNIQUE',
      title: 'Rehearse and mark positions',
      body: `Walk through each scene with a phone as the camera. Decide where people stand, where they move, and where the camera goes. Mark positions with tape on the floor. Rehearsing reveals problems, such as a door that blocks the shot, while they are still easy to fix.`,
      state: { hl: 'rehearse', flows: [fl(['a', 'b', 'c', 'd'], 1.2, 'view')] },
    },
    {
      tag: 'EXAMPLE',
      title: 'Count what to pack',
      body: `Add up the items, then add a spare of anything the scene cannot work without.`,
      example: {
        label: 'Worked example',
        text: `3 scenes need 14 props in total.\n4 of them are critical (the bottle, thermometer, mug, lid), so pack 1 spare each: 4 spares.\n\n14 + 4 = 18 items to pack.`,
      },
      state: { hl: 'shoot', calc: ['14 props + 4 spares = 18 items'], flows: [fl(['a', 'b', 'c', 'd'], 1.4, 'sale')] },
      metrics: { items: '18' },
    },
  ],
}

export const moreLessons3: Lesson[] = [research, swot, closing, cold, abtest, attribution, framing, channels, editing, prep]
