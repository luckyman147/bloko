import type { Lesson, SceneDef } from '../types'
import { chain5, fl } from './scenes'

/** Turns a list of block ids into the link ids that connect them, in order. */
const path = (scene: SceneDef, ...ids: string[]) =>
  ids.slice(1).map((id, i) => {
    const link = scene.links.find((l) => l.from === ids[i] && l.to === id)
    if (!link) throw new Error(`no link ${ids[i]} -> ${id} in ${scene.id}`)
    return link.id
  })

/** Three lessons for the 'big' track. All example numbers are illustrative. */

/* ------------------------------------------------------------------ */
/* 1. Risk and insurance                                               */
/* ------------------------------------------------------------------ */

const riskScene: SceneDef = {
  id: 'risk',
  nodes: [
    { id: 'reg', x: 120, y: 220, label: 'Risk register', sub: 'what could go wrong', icon: 'ClipboardList', tone: 'yellow' },
    { id: 'score', x: 400, y: 220, label: 'Score it', sub: 'likelihood x impact', icon: 'Scale', tone: 'violet' },
    { id: 'backup', x: 680, y: 90, label: 'Backup plan', sub: 'if it happens', icon: 'Undo2', tone: 'blue' },
    { id: 'ins', x: 680, y: 350, label: 'Insurance', sub: 'for the big costs', icon: 'Handshake', tone: 'mint' },
  ],
  links: [
    { id: 'a', from: 'reg', to: 'score' },
    { id: 'b', from: 'score', to: 'backup' },
    { id: 'c', from: 'score', to: 'ins' },
  ],
}

const risk: Lesson = {
  slug: 'risk-and-insurance',
  track: 'big',
  title: 'Risk & Insurance',
  minutes: 10,
  level: 'Intermediate',
  hook: 'Most shoot disasters are predictable. Write them down, score them, plan around the likely ones and insure the expensive ones.',
  learn: [
    { text: 'The common risks on a shoot', step: 1 },
    { text: 'How to score a risk: likelihood x impact', step: 2 },
    { text: 'How to write a backup plan and compare its cost', step: 3 },
    { text: 'What production insurance generally covers', step: 4 },
    { text: 'What to check before you rely on cover', step: 5 },
  ],
  metrics: [
    { id: 'score', label: 'Top risk score', icon: 'TriangleAlert' },
    { id: 'loss', label: 'Expected loss', icon: 'DollarSign' },
    { id: 'paid', label: 'Insurer pays', icon: 'CircleCheck' },
  ],
  scene: riskScene,
  cheat: [
    'Risk score = likelihood (1 to 5) x impact (1 to 5).',
    'Common risks: weather, injury, equipment failure, permits, data loss.',
    'Backup plan: a trigger, an action, a named decision maker.',
    'Insurance usually covers equipment, liability and cancellation. Cover and rules differ by country and insurer, so ask a broker.',
  ],
  steps: [
    {
      tag: 'PROBLEM',
      title: 'Shoots fail in predictable ways',
      body: `A shoot day is expensive and cannot be repeated easily. The same few things go wrong again and again:

- **Weather**: rain, wind or a dark afternoon on an outdoor day.
- **Injury**: a slip, a trip over a cable, a hot light, a fall.
- **Equipment failure**: a camera, card, battery or microphone stops working.
- **Permits**: a location or filming permission is late or refused.
- **Data loss**: a memory card is damaged or the only copy is lost.

You cannot remove these risks, but you can decide what to do about each one before the day.`,
      note: { label: 'Key idea', text: 'A risk is not bad luck. It is a problem you can name, rate and plan for in advance.' },
      state: { show: ['reg', 'score'], hl: 'reg', flows: [fl(path(riskScene, 'reg', 'score'), 1.5, 'msg')] },
    },
    {
      tag: 'TECHNIQUE',
      title: 'A risk register: score likelihood x impact',
      body: `A **risk register** is a simple table: the risk, how likely it is, how bad it would be, and the score. Rate both likelihood and impact from 1 (low) to 5 (high), then multiply. Work on the highest scores first.

A simple banding: 1 to 5 is low, 6 to 10 is medium, 11 to 25 is high. Your own team can set different bands, as long as everyone uses the same ones.`,
      example: {
        label: 'Worked example (illustrative scores)',
        text: `Rain on the outdoor day: likelihood 4 × impact 3 = 12 (high)\nCamera failure: 2 × 5 = 10 (medium)\nData loss: 2 × 5 = 10 (medium)\nPermit delayed: 2 × 4 = 8 (medium)\nInjury: 1 × 5 = 5 (low, but serious, so it still gets a safety plan)\n\nThe top score is 12, so rain is where planning time goes first.`,
      },
      note: { label: 'Pitfall', text: 'A low score does not mean ignore it. A rare but serious risk, like injury, still needs a safety plan and the right cover.' },
      state: {
        hl: 'score',
        calc: ['Rain: 4 × 3 = 12', 'Camera: 2 × 5 = 10', 'Data loss: 2 × 5 = 10', 'Permit: 2 × 4 = 8'],
        flows: [fl(path(riskScene, 'reg', 'score'), 2, 'msg')],
      },
      metrics: { score: '12' },
    },
    {
      tag: 'BEFORE/AFTER',
      title: 'Backup plans: a trigger, an action, an owner',
      body: `A backup plan is only useful if it says **when** to switch, **what** to do and **who** decides. Compare the cost of the plan with the cost of the risk: expected loss = chance of it happening × what it costs.`,
      example: {
        label: 'Before and after (illustrative numbers)',
        text: `Before: "If it rains we will work something out."\n\nAfter: "Rain: if the forecast shows heavy rain at 6 pm the day before, the producer moves the interior scenes to the cafe we have held with a $150 deposit. Outdoor scenes move to the spare day."\n\nA lost day costs: crew $1,200 + location $400 + talent $200 = $1,800.\nExpected loss at a 30% chance: 30% × $1,800 = $540.\nThe backup costs $150, so it is worth it.`,
      },
      note: { label: 'Try it', text: 'For data loss, copy every card to two drives before it is wiped, and keep one copy in a different place from the shoot.' },
      state: {
        hl: 'backup',
        calc: ['$1,200 + $400 + $200 = $1,800', '30% × $1,800 = $540', 'Backup deposit: $150'],
        flows: [fl(path(riskScene, 'reg', 'score', 'backup'), 2, 'msg')],
      },
      metrics: { loss: '$540' },
    },
    {
      tag: 'TECHNIQUE',
      title: 'What production insurance generally covers',
      body: `Insurance is for costs too big to absorb, not for every small problem. Policies differ, but production insurance is generally built from a few parts:

- **Equipment**: damage to or theft of cameras, lights and sound gear, owned or hired.
- **Liability**: a claim if someone else is hurt or their property is damaged because of your shoot.
- **Cancellation**: extra costs if the shoot has to stop or be postponed for a reason the policy names.

Most policies have an **excess** (also called a deductible): the first part of a claim that you pay yourself.

Cover and rules differ by country and by insurer, so ask an insurance broker. This lesson is general information, not insurance or legal advice.`,
      example: {
        label: 'Worked example (illustrative)',
        text: `A hired lens is damaged and the repair bill is $2,400.\nThe policy excess is $500.\nIf the claim is covered: $2,400 − $500 = $1,900 paid by the insurer, $500 by you.`,
      },
      state: {
        hl: 'ins',
        calc: ['Repair bill: $2,400', 'Excess: $500', '$2,400 − $500 = $1,900'],
        flows: [fl(path(riskScene, 'reg', 'score', 'ins'), 2, 'cash')],
      },
      metrics: { paid: '$1,900' },
    },
    {
      tag: 'PITFALL',
      title: 'Do not assume you are covered',
      body: `Many people only read their policy after something goes wrong. Before the shoot, ask your broker and check the written policy:

- Does it cover **hired** gear, and is it covered while in transit?
- Are drones, stunts, water, or working at height excluded or priced extra?
- Which countries and locations are covered?
- Do you need to tell the insurer about crew, cast or dates, and what happens if the facts change?
- What is the excess, and what is the claim limit?

Also check whether a venue or hire company asks for proof of liability cover before you arrive.`,
      note: { label: 'Key idea', text: 'Ask a broker, read the exclusions, and keep the policy documents with the call sheet. Cover differs by country and insurer.' },
      state: { hl: 'ins', callout: { node: 'ins', text: 'Read the exclusions' } },
    },
  ],
}

/* ------------------------------------------------------------------ */
/* 2. Approvals and feedback rounds                                    */
/* ------------------------------------------------------------------ */

const approvalScene = chain5(
  'approvals',
  [
    ['concept', 'Concept', 'idea and look', 'Lightbulb'],
    ['script', 'Script', 'words and shots', 'FileText'],
    ['rough', 'Rough cut', 'story in order', 'Clapperboard'],
    ['fine', 'Fine cut', 'polish and detail', 'Scissors'],
    ['final', 'Final', 'locked and signed', 'CircleCheck'],
  ],
  false,
)

const approvals: Lesson = {
  slug: 'approvals-and-feedback',
  track: 'big',
  title: 'Approvals & Feedback Rounds',
  minutes: 9,
  level: 'Intermediate',
  hook: 'Feedback is cheap early and expensive late. Set the stages, name the decision maker and cap the rounds.',
  learn: [
    { text: 'The five approval stages of a video', step: 1 },
    { text: 'Who signs off at each stage', step: 2 },
    { text: 'How to turn many opinions into one list', step: 3 },
    { text: 'What an extra round costs in editor days', step: 4 },
    { text: 'How to limit rounds without damaging trust', step: 5 },
  ],
  metrics: [
    { id: 'rounds', label: 'Rounds', icon: 'Repeat' },
    { id: 'days', label: 'Editor days', icon: 'Clock' },
    { id: 'cost', label: 'Cost', icon: 'DollarSign' },
  ],
  scene: approvalScene,
  cheat: [
    'Approve in order: concept, script, rough cut, fine cut, final.',
    'One named person gives the final yes, in writing.',
    'Send the editor one consolidated, numbered list per round.',
    'Say how many rounds are included, and price extra ones in days.',
  ],
  steps: [
    {
      tag: 'PROBLEM',
      title: 'Late changes are the expensive ones',
      body: `A video moves through five stages: **concept**, **script**, **rough cut**, **fine cut** and **final**. Each approval locks a decision so the next stage can build on it.

When people comment on stage one during stage four, work has to be redone. A change to the story is cheap on paper and costly after the footage is cut, graded and mixed.`,
      note: { label: 'Key idea', text: 'Ask for the right feedback at the right stage, and treat each approval as a door that closes behind you.' },
      state: { counts: false, flows: [fl(path(approvalScene, 'concept', 'script', 'rough', 'fine', 'final'), 2, 'msg')] },
      metrics: { rounds: '2' },
    },
    {
      tag: 'TECHNIQUE',
      title: 'What is approved at each stage, and by whom',
      body: `Say in advance what each stage is for, so people comment on the right things:

- **Concept**: the idea, tone and look. Sign-off from the person who owns the message and the budget.
- **Script**: words, claims and shot plan. Add anyone who must check facts, legal wording or brand rules.
- **Rough cut**: story and order only. Not colour, not music polish, not small trims.
- **Fine cut**: timing, graphics, sound and small details.
- **Final**: one named person confirms the exact file.

Sign-off means a written yes (an email reply is enough) from a named person. One decision maker has the last word.`,
      note: { label: 'Pitfall', text: 'If three people can each say yes or no, you have three projects. Name one owner and let the others advise.' },
      state: { hl: 'rough', callout: { node: 'rough', text: 'Story only: no colour notes yet' }, flows: [fl(path(approvalScene, 'concept', 'script', 'rough'), 2, 'msg')] },
    },
    {
      tag: 'BEFORE/AFTER',
      title: 'Consolidate feedback into one list',
      body: `The editor should receive **one** list per round, not a trail of separate emails. Someone on your side collects the comments, settles conflicts and sends a numbered list with timecodes.`,
      example: {
        label: 'Before and after',
        text: `Before: three emails. One says "make it punchier". One says "slow down the middle". One says "love the music".\n\nAfter, one list from the project owner:\n1. 00:12 cut the first sentence of the intro.\n2. 00:41 hold the product shot 1 second longer.\n3. 00:58 replace the end card with the new logo file.\n\nNo change: music stays. Conflict resolved: the middle keeps its current pace.`,
      },
      note: { label: 'Try it', text: 'Ask for a time (00:41), an action (hold longer) and a reason if it is not obvious. "Make it better" is not a note.' },
      state: { hl: 'fine', flows: [fl(path(approvalScene, 'rough', 'fine'), 2, 'msg')] },
    },
    {
      tag: 'EXAMPLE',
      title: 'What an extra round costs',
      body: `Editors usually price in days, so you can price a round in days too. Suppose the edit is 12 days at $350 a day, with 2 rounds of changes included. All numbers are illustrative.`,
      example: {
        label: 'Worked example (illustrative)',
        text: `Edit fee: 12 days × $350 = $4,200 (2 rounds included).\nThe client asks for round 3: 2 days of changes and re-export.\nExtra round: 2 × $350 = $700.\n$700 ÷ $4,200 = 16.7% on top of the edit fee.\n\nThe same note at rough cut stage: half a day, 0.5 × $350 = $175.\nAfter colour and sound are locked: 3 days, 3 × $350 = $1,050.\nThat is 6 times the cost, for the same note.`,
      },
      state: {
        hl: 'final',
        calc: ['12 × $350 = $4,200', 'Round 3: 2 × $350 = $700', '$700 ÷ $4,200 = 16.7%', 'Late note: 3 × $350 = $1,050'],
        flows: [fl(path(approvalScene, 'rough', 'fine', 'final'), 2, 'cash')],
      },
      metrics: { rounds: '3', days: '2', cost: '$700' },
    },
    {
      tag: 'PITFALL',
      title: 'Limit the rounds and agree it in writing',
      body: `Unlimited revisions slow every project and strain the relationship. Put the rules in the quote or the agreement before the work starts:

- How many rounds are included at each stage (for example, 1 at rough cut and 2 at fine cut).
- Which days feedback is due, and what happens if it is late.
- What counts as a round: one consolidated list, not a stream of single notes.
- The price of an extra round, stated in days or money.

Keep the tone friendly: the limit protects the schedule for everyone, and a clear price makes it a business choice, not an argument.`,
      note: { label: 'Key idea', text: 'Fewer rounds come from better briefs and earlier approvals, not from refusing feedback.' },
      state: { hl: 'final', callout: { node: 'final', text: 'One owner signs the final' } },
    },
  ],
}

/* ------------------------------------------------------------------ */
/* 3. Launch and measure a video campaign                              */
/* ------------------------------------------------------------------ */

const campaignScene: SceneDef = {
  id: 'campaign',
  nodes: [
    { id: 'film', x: 110, y: 220, label: 'Finished film', sub: 'one master, cut per place', icon: 'Clapperboard', tone: 'blue', crowd: true },
    { id: 'short', x: 400, y: 90, label: 'Short-video feed', sub: 'vertical cut', icon: 'Video', tone: 'coral' },
    { id: 'long', x: 400, y: 220, label: 'Long-video site', sub: 'wide cut', icon: 'Play', tone: 'violet' },
    { id: 'mail', x: 400, y: 350, label: 'Email and site', sub: 'owned reach', icon: 'Mail', tone: 'yellow' },
    { id: 'rev', x: 690, y: 220, label: 'Weekly review', sub: 'views, clicks, results', icon: 'Target', tone: 'mint' },
  ],
  links: [
    { id: 'h1', from: 'film', to: 'short' },
    { id: 'h2', from: 'film', to: 'long' },
    { id: 'h3', from: 'film', to: 'mail' },
    { id: 'o1', from: 'short', to: 'rev' },
    { id: 'o2', from: 'long', to: 'rev' },
    { id: 'o3', from: 'mail', to: 'rev' },
  ],
}

const campaign: Lesson = {
  slug: 'launch-and-measure-a-video-campaign',
  track: 'big',
  title: 'Launch & Measure a Video Campaign',
  minutes: 11,
  level: 'Intermediate',
  hook: 'Posting a film is not a launch. Set a goal for each place, count the right things and review the first week.',
  learn: [
    { text: 'How to plan one film across several platforms', step: 1 },
    { text: 'How to set one goal per placement', step: 2 },
    { text: 'What view-through and click metrics mean', step: 3 },
    { text: 'How to work out cost per view and cost per result', step: 4 },
    { text: 'A first-week review routine', step: 5 },
    { text: 'Which numbers can mislead you', step: 6 },
  ],
  metrics: [
    { id: 'views', label: 'Views', icon: 'Eye' },
    { id: 'ctr', label: 'Click rate', icon: 'MousePointerClick' },
    { id: 'cpr', label: 'Cost per result', icon: 'DollarSign' },
  ],
  scene: campaignScene,
  cheat: [
    'One goal per placement, and a target written before launch.',
    'View-through: how much of the film people watched. Click: they acted.',
    'Cost per view = spend ÷ views. Cost per result = spend ÷ results.',
    'Review on days 1, 3 and 7, change one thing at a time.',
  ],
  steps: [
    {
      tag: 'PROBLEM',
      title: 'Uploading everywhere is not a plan',
      body: `A finished film still needs a launch. Each platform has its own format, its own audience habits and its own way of counting. If you post once and look at one big number a week later, you will not know what worked.

A launch plan answers four questions: **where** does the film go, **what** do we want from each place, **how** will we count it, and **when** do we look?`,
      state: {
        counts: true,
        unit: 100,
        flows: [fl(path(campaignScene, 'film', 'short'), 5, 'view', [0.3]), fl(path(campaignScene, 'film', 'long'), 3, 'view', [0.2]), fl(path(campaignScene, 'film', 'mail'), 2, 'view', [0.4])],
      },
    },
    {
      tag: 'TECHNIQUE',
      title: 'One goal and one target per placement',
      body: `Cut the master film for each place (a vertical short cut, a wide longer cut, a link in an email) and give each place **one** main goal:

- **Be seen**: the goal is views and watch time.
- **Get interest**: the goal is clicks to a page.
- **Get an action**: the goal is a result, such as a sign-up or an order.

Write the target before launch, and use tagged links so each place reports separately.`,
      example: {
        label: 'Worked example (illustrative)',
        text: `Budget for paid promotion: $600.\nTarget: at most $20 per sign-up.\n$600 ÷ $20 = 30 sign-ups needed to meet the target.\n\nShort-video feed: goal is views. Long-video site: goal is sign-ups. Email: goal is clicks.`,
      },
      state: { hl: 'film', calc: ['$600 ÷ $20 = 30 sign-ups'], flows: [fl(path(campaignScene, 'film', 'short', 'rev'), 2, 'view'), fl(path(campaignScene, 'film', 'long', 'rev'), 2, 'view')] },
      metrics: { cpr: '$20 target' },
    },
    {
      tag: 'TECHNIQUE',
      title: 'View-through and click metrics, in plain words',
      body: `- **Impression**: your film was shown on a screen. It does not mean it was watched.
- **View**: the platform counted a watch. Each platform defines this differently, so check the definition in each one and do not compare them blindly.
- **View-through**: how much people watched. The completion rate is people who watched to the end ÷ people who started.
- **Click**: someone pressed your link. Click rate = clicks ÷ impressions.
- **Result**: the action you wanted, such as a sign-up.

In ad reports, a "view-through" result can also mean someone saw the ad, did not click, and acted later. The time window for that varies, so read how your platform defines it.`,
      example: {
        label: 'Worked example (illustrative)',
        text: `Short-video feed: 30,000 impressions, 9,000 views, 240 clicks.\nView rate: 9,000 ÷ 30,000 = 30%.\nClick rate: 240 ÷ 30,000 = 0.8%.\nOf 1,000 viewers, 280 watched to the end: completion 28%.`,
      },
      note: { label: 'Pitfall', text: 'Do not use someone else\'s "good" numbers as a target. Compare each placement with your own past results and your own goal.' },
      state: {
        hl: 'short',
        calc: ['9,000 ÷ 30,000 = 30% view rate', '240 ÷ 30,000 = 0.8% click rate', '280 ÷ 1,000 = 28% completion'],
        flows: [fl(path(campaignScene, 'film', 'short', 'rev'), 3, 'view', [0.3, 0.8])],
      },
      metrics: { views: '9,000', ctr: '0.8%' },
    },
    {
      tag: 'EXAMPLE',
      title: 'Cost per view is not cost per result',
      body: `Divide the spend by what you counted. The cheapest view is not always the cheapest result, so check both.`,
      example: {
        label: 'Worked example (illustrative)',
        text: `Two paid placements, $300 each.\n\nShort-video feed: 9,000 views, 240 clicks, 15 sign-ups.\nCost per view: $300 ÷ 9,000 = $0.033.\nCost per click: $300 ÷ 240 = $1.25.\nCost per result: $300 ÷ 15 = $20.\n\nLong-video site: 4,000 views, 120 clicks, 20 sign-ups.\nCost per view: $300 ÷ 4,000 = $0.075.\nCost per click: $300 ÷ 120 = $2.50.\nCost per result: $300 ÷ 20 = $15.\n\nViews cost more on the long-video site, but sign-ups cost less. If a sign-up is worth $18 to you, the feed loses $2 on each ($18 − $20) and the long-video site gains $3 on each ($18 − $15).\n\nBlended: $600 ÷ 35 sign-ups = $17.14 each, under the $20 target.`,
      },
      state: {
        hl: 'rev',
        calc: ['Feed: $300 ÷ 15 = $20 per result', 'Long: $300 ÷ 20 = $15 per result', 'Feed view: $300 ÷ 9,000 = $0.033', 'Long view: $300 ÷ 4,000 = $0.075'],
        flows: [fl(path(campaignScene, 'film', 'long', 'rev'), 3, 'sale', [0.3, 0.6])],
      },
      metrics: { views: '13,000', cpr: '$17.14' },
    },
    {
      tag: 'TECHNIQUE',
      title: 'A first-week review routine',
      body: `Decide the review times before you launch so you are not reacting to every refresh:

- **Day 1**: does every link work, does the film play, is the tracking recording? Fix breakages only. Do not judge results yet.
- **Day 3**: first look at view rate, completion, click rate and cost per result for each placement. Note anything very different from the plan.
- **Day 7**: full review. For each placement write what you expected, what you got, and one action: keep, change one thing, or stop.

Change **one** thing at a time (the first seconds, the thumbnail, the link text, the audience) so you can tell what made the difference. Small numbers move around a lot early on, so wait for a reasonable amount of data before you call a winner.`,
      note: { label: 'Try it', text: 'Make a one-page table: placement, spend, views, clicks, results, cost per result, next action. Fill it in on days 3 and 7.' },
      state: { hl: 'rev', callout: { node: 'rev', text: 'Days 1, 3 and 7' }, flows: [fl(path(campaignScene, 'short', 'rev'), 2, 'msg'), fl(path(campaignScene, 'long', 'rev'), 2, 'msg'), fl(path(campaignScene, 'mail', 'rev'), 2, 'msg')] },
    },
    {
      tag: 'PITFALL',
      title: 'Numbers that look better than they are',
      body: `- **Vanity totals**: a big view count with no results is not a win unless being seen was the goal.
- **Double counting**: one person can see the film in the feed, on the long-video site and in an email. Each platform may claim the result, so the sum of reports can be more than your real total. Check against your own sign-up or order count.
- **Different definitions**: a view on one platform is not the same as a view on another.
- **Ignoring cost of the film**: the production cost is spent, but if the campaign never earns it back, say so in the review.`,
      note: { label: 'Key idea', text: 'Trust your own count of results first, then use platform numbers to explain it.' },
      state: { hl: 'rev', callout: { node: 'rev', text: 'Check against your own count' } },
    },
  ],
}

export const lessonsF: Lesson[] = [risk, approvals, campaign]
