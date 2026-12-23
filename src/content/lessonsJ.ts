import type { Lesson } from '../types'
import { chain5, fl } from './scenes'

/** Two promotion lessons. All example numbers are illustrative. */

/* ---------- scenes ---------- */

const guerrillaScene = chain5(
  'guerrilla-marketing-flow',
  [
    ['idea', 'One idea', 'simple, surprising', 'Lightbulb'],
    ['place', 'Real place', 'where they are', 'Map'],
    ['hook', 'Hook', 'worth sharing', 'Zap'],
    ['capture', 'Capture', 'photo, video, code', 'Camera'],
    ['result', 'Result', 'sign-ups, sales', 'Target'],
  ],
  true,
)

const campaignScene = chain5(
  'influencer-campaigns-flow',
  [
    ['fit', 'Creator fit', 'audience match', 'Search'],
    ['brief', 'Brief', 'goal, message', 'FileText'],
    ['deal', 'Deal', 'fee, rights', 'Handshake'],
    ['post', 'Post', 'labelled, tracked', 'Video'],
    ['result', 'Results', 'sales, ROAS', 'Target'],
  ],
  true,
)

/* ---------- 1. guerrilla marketing ---------- */

const guerrilla: Lesson = {
  slug: 'guerrilla-marketing',
  track: 'promotion',
  title: 'Guerrilla Marketing',
  minutes: 10,
  level: 'Intermediate',
  hook: 'When you cannot buy attention, earn it with a surprising idea in the right place, as long as you stay safe, legal and ready to follow up.',
  learn: [
    { text: 'What guerrilla marketing is, and what it is not', step: 1 },
    { text: 'The main forms you can choose from', step: 2 },
    { text: 'The four-part formula behind a good one', step: 3 },
    { text: 'How to plan one with a budget and a timeline', step: 4 },
    { text: 'Legal and safety limits, and the follow-up trap', step: 5 },
    { text: 'How to measure the result in cost per result', step: 6 },
  ],
  metrics: [
    { id: 'cost', label: 'Total cost', icon: 'DollarSign' },
    { id: 'signups', label: 'Sign-ups', icon: 'Users' },
    { id: 'cpr', label: 'Cost per redemption', icon: 'Target' },
  ],
  scene: guerrillaScene,
  cheat: [
    'Swap media budget for surprise, creativity and the right place.',
    'Formula: real audience in a real place, one clear idea, a hook worth sharing, a cheap way to capture it.',
    'Plan the money and the dates: costs added up, weeks counted back from the day.',
    'Check permits, property, safety and local rules first. Never deceive or harm anyone.',
    'Give every stunt a next step: a code, a link or a sign-up. Cost per result = total cost ÷ results.',
  ],
  steps: [
    {
      tag: 'PROBLEM',
      title: 'No media budget? Use surprise and place',
      body: `Paid ads buy attention with money. **Guerrilla marketing** tries to earn it with an unexpected idea, shown in a place where it feels natural and a little surprising.

It is not about being loud or rude. The best examples are simple: a small thing, in the right spot, that people want to photograph and tell a friend about.

Small businesses use it because it costs more imagination than cash. But it still needs a plan, a budget and a way to count what happened.`,
      example: {
        label: 'Example (illustrative)',
        text: `A bakery wants new customers on a quiet street. Instead of paying for ads, it puts a warm "bread bench" outside with a sign: "Sit. Smell. Free slice if you ask." Passers-by stop, smile, and a few post a photo.`,
      },
      note: { label: 'Key idea', text: 'Money buys reach. Guerrilla marketing earns it with an idea, a place and timing.' },
      state: { hl: 'idea', counts: true, unit: 1, flows: [fl(['a'], 2, 'view', [0.9])] },
    },
    {
      tag: 'TECHNIQUE',
      title: 'Seven forms to choose from',
      body: `Pick the form that fits your audience and your budget.

- **Street and ambient:** a bench, a sign or a display that changes how a place looks.
- **Stunts and flash events:** a short surprise at a set time.
- **Stickers and posters:** cheap, placed only where allowed.
- **Projection and installations:** light or objects that make people look up.
- **Ambush and piggyback:** joining a big event nearby, without claiming to be part of it.
- **Viral moments:** something made to be filmed and shared.
- **Product sampling:** let people try it where they already are.`,
      example: {
        label: 'Matching form to business (illustrative)',
        text: `Bakery: sampling and a flash event.\nBike shop: a "free tyre check" stand next to a cycle path.\nGym: chalk-free stencil messages on private walls, with the owner's written permission.`,
      },
      state: { hl: 'place', flows: [fl(['a'], 2, 'msg'), fl(['b'], 1.5, 'view')] },
    },
    {
      tag: 'TECHNIQUE',
      title: 'The formula: four parts, all needed',
      body: `A good guerrilla idea has four parts. If one is missing, it usually falls flat.

1. **A real audience in a real place.** Go where your buyers already walk, wait or gather.
2. **One clear idea.** If it needs explaining, it is too complicated.
3. **A hook people want to share.** Surprise, humour, beauty or a small reward.
4. **A cheap way to capture it.** A phone camera, a hashtag, a code on a card.

The last part is what turns a nice moment into reach and results.`,
      example: {
        label: 'Before and after',
        text: `Before: "We will hand out flyers downtown."\nAfter: "Friday at 12:30, in the market square, we give a free warm slice to anyone who brings a coin as a 'ticket'. A helper films the reactions. Each slice comes with a card with the code BREAD10."`,
      },
      state: {
        hl: 'hook',
        callout: { node: 'hook', text: 'Why would anyone share it?' },
        flows: [fl(['a'], 1.5, 'msg'), fl(['b'], 1.5, 'msg'), fl(['c'], 1.5, 'view')],
      },
    },
    {
      tag: 'EXAMPLE',
      title: 'Plan it with a budget and a timeline',
      body: `Write the costs line by line, add them up, and count weeks backwards from the day. A plan fits on one page.

**Timeline:**
- Week 1: idea, location, permission request.
- Week 2: build or buy materials, brief the helpers, test it once.
- Day of: run it, film it, hand out codes.
- Week after: post the best clips, send follow-ups, count results.`,
      example: {
        label: 'Worked example (illustrative budget)',
        text: `Stall fee or permit: $50\nSamples: 120 × $0.80 = $96\nSigns and code cards: $64\nHelpers: 2 people × 3 hours × $15 = $90\n\nTotal: 50 + 96 + 64 + 90 = $300.\nAdd a 10% buffer: $300 × 1.10 = $330 to hold in reserve.`,
      },
      state: {
        hl: 'capture',
        calc: ['50 + 96 + 64 + 90 = $300', '$300 × 1.10 = $330 with buffer'],
        flows: [fl(['b'], 1.5, 'cash'), fl(['c'], 1.5, 'cash')],
      },
      metrics: { cost: '$300' },
    },
    {
      tag: 'PITFALL',
      title: 'Know your limits, and give people a next step',
      body: `Rules differ by country and by city, so this is general caution, not legal advice. Ask the local authority or the property owner before you start.

- **Permits:** many public spaces need one for events, stands or sampling.
- **Property:** never paint, stick or project on property without permission.
- **Safety:** keep exits clear, avoid blocking paths, think about crowds, weather and food rules.
- **No deception, no harm:** do not fake emergencies or frighten people.
- **Brand risk:** if it goes wrong, the story is the mistake, not the idea.`,
      example: {
        label: 'Two ways it goes wrong (illustrative)',
        text: `A shop sprays stencils on a pavement with no permission. It gets a fine, an angry local post, and the opposite of good will.\n\nAnother team runs a lovely flash event, 1,200 people see the video, and nobody can tell what to do next. No code, no link, no sign-up: fun, but nothing to count.`,
      },
      note: { label: 'Pitfall', text: 'A stunt with no follow-up path is a cost, not a campaign. Add a code, a link or a sign-up before you go.' },
      state: {
        hl: 'capture',
        callout: { node: 'capture', text: 'Permission, safety, next step' },
        flows: [fl(['c'], 1.5, 'msg', [0.7]), fl(['d'], 1.5, 'lead')],
      },
    },
    {
      tag: 'EXAMPLE',
      title: 'Measure it in cost per result',
      body: `Decide before the day what counts as a result, then collect it.

- **Reach:** views of your clips, photos and posts.
- **Shares:** how many people passed it on.
- **Sign-ups:** emails or follows from the day.
- **Redemptions:** uses of the code on the card.
- **Cost per result:** total cost ÷ number of results.

Compare it with what the same money might get from ads.`,
      example: {
        label: 'Worked example (illustrative results)',
        text: `Total cost: $300.\nViews online: 6,000. Shares: 90 (90 ÷ 6,000 = 1.5%).\nSign-ups: 60 → $300 ÷ 60 = $5 each.\nCode BREAD10 redeemed: 30 → $300 ÷ 30 = $10 each.\n\nIf an average first order is worth $12, 30 × $12 = $360 comes back in the first month. The real prize is the 60 people you can now email.`,
      },
      state: {
        hl: 'result',
        calc: ['$300 ÷ 60 sign-ups = $5', '$300 ÷ 30 redemptions = $10', '30 × $12 = $360 first orders'],
        counts: true,
        unit: 10,
        flows: [fl(['c'], 3, 'view', [0.9]), fl(['d'], 1.5, 'sale')],
      },
      metrics: { cost: '$300', signups: '60', cpr: '$10' },
    },
  ],
}

/* ---------- 2. influencer campaigns ---------- */

const campaign: Lesson = {
  slug: 'influencer-campaigns',
  track: 'promotion',
  title: 'Influencer Campaigns',
  minutes: 11,
  level: 'Intermediate',
  hook: 'Run a creator campaign from start to finish: choose by fit, agree the terms, track every sale, and learn from the numbers.',
  learn: [
    { text: 'How to choose a creator by fit, not follower count', step: 1 },
    { text: 'How to check that an audience is real', step: 2 },
    { text: 'How to write a brief and a clear agreement', step: 3 },
    { text: 'How the pay models compare, with arithmetic', step: 4 },
    { text: 'How to track and compare two creators', step: 5 },
    { text: 'What to avoid, and what to do after the campaign', step: 6 },
  ],
  metrics: [
    { id: 'cpm', label: 'CPM', icon: 'Eye' },
    { id: 'cps', label: 'Cost per sale', icon: 'ShoppingCart' },
    { id: 'roas', label: 'ROAS', icon: 'Percent' },
  ],
  scene: campaignScene,
  cheat: [
    'Choose by audience fit and trust, not by follower count.',
    'Check real engagement, audience location and age, past sponsored posts, and the comments.',
    'The brief: goal, one message, must-haves, creative freedom, deliverables, dates.',
    'Label paid or gifted posts clearly. Rules differ by country, and both brand and creator are responsible.',
    'Give each creator a code and a tagged link. ROAS = revenue ÷ cost; cost per sale = cost ÷ sales.',
  ],
  steps: [
    {
      tag: 'PROBLEM',
      title: 'Choose by fit, not by follower count',
      body: `A big number is not the same as a good match. What matters is whether **the creator's audience is your customer**, and whether they trust the creator.

Rough tiers (the cut-offs vary by platform):
- **Nano** (about 1,000 to 10,000): close, trusting, cheap. Good for local and niche products.
- **Micro** (10,000 to 100,000): strong engagement, still affordable.
- **Mid** (100,000 to 500,000): wider reach, higher fees.
- **Macro** (500,000 and up): awareness, high cost, weaker personal link.`,
      example: {
        label: 'Example (illustrative)',
        text: `A local bakery with one shop does better with five nano creators in its own city than with one national name. Most of that big audience cannot walk into the shop.`,
      },
      note: { label: 'Key idea', text: 'Ask first: do these people live where I sell, and would they buy what I sell?' },
      state: { hl: 'fit', counts: true, unit: 1, flows: [fl(['a'], 2, 'view', [0.8])] },
    },
    {
      tag: 'TECHNIQUE',
      title: 'Check that the audience is real',
      body: `Before you write to anyone, spend ten minutes on their profile.

- **Engagement quality:** likes and comments from real accounts, not only emojis and generic praise.
- **Audience location and age:** ask for the platform's audience screenshots. Do they match your market?
- **Past sponsored posts:** do they promote everything, or only things they use? How did people react?
- **Comments:** real questions and conversation are a good sign. Repeated spam or odd bursts are not.
- **Growth:** sudden jumps can mean bought followers.`,
      example: {
        label: 'Before and after (illustrative)',
        text: `Before: "50,000 followers, 40 likes a post, 90% of the audience in another country."\nAfter: "12,000 followers, 600 likes, real replies, 70% in your region." The smaller account is the better buy.`,
      },
      state: { hl: 'fit', callout: { node: 'fit', text: 'Real people, right place' }, flows: [fl(['a'], 1.5, 'msg')] },
    },
    {
      tag: 'TECHNIQUE',
      title: 'Write the brief and agree the terms',
      body: `A brief is short and gives the creator room. Include the **goal**, **one message**, **must-haves** (offer, link, tags), the **freedom** they keep, the **deliverables** (for example one video and two stories) and the **dates**.

Then put the deal in writing: payment terms, usage rights, exclusivity, and approval rounds.

**Disclosure:** paid or gifted content must be clearly labelled, using the platform's tool and a plain word like "ad" or "gifted". Rules differ by country, and the creator and the brand can both be responsible.`,
      example: {
        label: 'Brief in one line each (illustrative)',
        text: `Goal: 30 first orders in two weeks.\nMessage: fresh bread, baked at 6 am.\nMust-have: code and link, "ad" label.\nFreedom: their own voice and style.\nDeliverables: 1 video, 2 stories.\nDates: draft by the 5th, post on the 12th.`,
      },
      note: { label: 'Not legal advice', text: 'Check the rules where you and the creator live, and have a professional review any contract.' },
      state: { hl: 'brief', flows: [fl(['a'], 1.5, 'msg'), fl(['b'], 1.5, 'msg')] },
    },
    {
      tag: 'EXAMPLE',
      title: 'Compare the pay models with arithmetic',
      body: `Four common ways to pay:

- **Flat fee:** a set price per post. Simple, but you carry the risk.
- **Gifted product:** product only. Cheap, but the creator has no duty to post unless you agree it.
- **Affiliate commission:** a percentage of sales through their code or link. Low risk for you.
- **Mix:** a smaller fee plus commission.

Assume each sale is $40 and the campaign brings 30 sales.`,
      example: {
        label: 'Worked example (illustrative)',
        text: `Flat fee $500: 500 ÷ 30 = $16.67 per sale.\nCommission 10%: 30 × $40 = $1,200 sales; 10% = $120; 120 ÷ 30 = $4 per sale.\nMix of $200 + 10%: 200 + 120 = $320; 320 ÷ 30 = $10.67 per sale.\nGifted: product $18 plus $4 postage = $22, if they post.\n\nCommission looks cheapest, but good creators may ask for a fee too.`,
      },
      state: {
        hl: 'deal',
        calc: ['Flat: $500 ÷ 30 = $16.67', 'Commission: $120 ÷ 30 = $4', 'Mix: ($200 + $120) ÷ 30 = $10.67'],
        flows: [fl(['b'], 1.5, 'cash'), fl(['c'], 1.5, 'cash')],
      },
      metrics: { cps: '$16.67' },
    },
    {
      tag: 'CASE',
      title: 'Track every post and compare the creators',
      body: `Set up tracking before the post goes live.

- A **unique code** for each creator (for example ANA10).
- A **unique link** with UTM tags, so analytics show which creator sent the visit.
- A **landing page** that matches the post and shows the offer.

Then use four numbers: **CPM** (cost per 1,000 views), **cost per click**, **cost per sale**, and **ROAS** (revenue ÷ cost).`,
      example: {
        label: 'Two creators (illustrative), $40 per sale',
        text: `A: micro, fee $300, 6,000 views, 3% click = 180 clicks, 10% buy = 18 sales.\nCPM 300 ÷ 6 = $50. Per click $1.67. Per sale $16.67. Revenue 18 × 40 = $720. ROAS 2.4.\n\nB: macro, fee $2,000, 80,000 views, 0.5% click = 400 clicks, 2% buy = 8 sales.\nCPM 2,000 ÷ 80 = $25. Per click $5. Per sale $250. Revenue 8 × 40 = $320. ROAS 0.16.\n\nB is cheaper per view. A is far better per sale.`,
      },
      state: {
        hl: 'post',
        calc: ['A: CPM $50, sale $16.67, ROAS 2.4', 'B: CPM $25, sale $250, ROAS 0.16'],
        counts: true,
        unit: 10,
        flows: [fl(['c'], 3, 'view', [0.9]), fl(['d'], 1.5, 'sale', [0.5])],
      },
      metrics: { cpm: '$50', cps: '$16.67', roas: '2.4' },
    },
    {
      tag: 'PITFALL',
      title: 'Reach with no tracking, then what to do next',
      body: `The classic mistake is paying for reach and having no way to see what it did. Buying followers or views is worse: fake accounts do not buy anything.

Use the same plain checks every time: a code, a tagged link, a landing page.

**After the campaign:**
- Ask permission, in writing, before reusing a creator's content in your ads or on your site.
- Repeat with the winners: a longer deal, new content, a fresh offer.
- Drop the ones that failed the numbers, kindly and clearly.`,
      example: {
        label: 'Example (illustrative)',
        text: `A shop pays $1,000 for "50,000 views". CPM = 1,000 ÷ 50 = $20, which looks cheap. But no code and no link means the week's 5 extra orders cannot be tied to the post. Nobody knows if it worked, so nobody knows what to do next.`,
      },
      note: { label: 'Pitfall', text: 'If you cannot track it, you cannot repeat it. Set up the code and link before the creator posts.' },
      state: { hl: 'result', callout: { node: 'result', text: 'Repeat the winners' }, flows: [fl(['d'], 2, 'sale')] },
      metrics: { cpm: '$20' },
    },
  ],
}

export const lessonsJ: Lesson[] = [guerrilla, campaign]
