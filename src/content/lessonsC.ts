import type { Lesson, SceneDef } from '../types'
import { chain5, fl } from './scenes'

/** Eight lessons on content, retargeting, local search and promotion. All example numbers are illustrative. */

/* ---------- Scenes ---------- */

const contentScene = chain5('content', [
  ['q', 'Customer question', 'what they search', 'Search'],
  ['post', 'Useful content', 'answers it fully', 'FileText'],
  ['find', 'Found and shared', 'search, social', 'Globe'],
  ['sub', 'Email signup', 'a reason to join', 'Mail'],
  ['buy', 'Customer', 'buys later', 'ShoppingCart'],
])

const retargetScene: SceneDef = {
  id: 'retargeting',
  h: 350,
  nodes: [
    { id: 'visit', x: 140, y: 95, label: 'Visitors', sub: 'browse the shop', icon: 'Users', tone: 'blue', crowd: true },
    { id: 'leave', x: 400, y: 95, label: 'Leave', sub: 'no purchase', icon: 'Pause', tone: 'violet' },
    { id: 'ad', x: 660, y: 95, label: 'Reminder ad', sub: 'for people who opted in', icon: 'Megaphone', tone: 'yellow' },
    { id: 'back', x: 660, y: 245, label: 'Come back', sub: 'click the ad', icon: 'MousePointerClick', tone: 'coral' },
    { id: 'buy', x: 400, y: 245, label: 'Buy', sub: 'finish the order', icon: 'ShoppingCart', tone: 'mint' },
    { id: 'excl', x: 140, y: 245, label: 'Exclusion list', sub: 'buyers stop seeing ads', icon: 'X', tone: 'blue' },
  ],
  links: [
    { id: 'l1', from: 'visit', to: 'leave' },
    { id: 'l2', from: 'leave', to: 'ad' },
    { id: 'l3', from: 'ad', to: 'back' },
    { id: 'l4', from: 'back', to: 'buy' },
    { id: 'l5', from: 'buy', to: 'excl' },
  ],
}

const localScene: SceneDef = {
  id: 'local',
  h: 350,
  nodes: [
    { id: 'search', x: 140, y: 95, label: 'Nearby search', sub: '"bakery near me"', icon: 'Search', tone: 'blue', crowd: true },
    { id: 'listing', x: 400, y: 95, label: 'Your listing', sub: 'map and profile', icon: 'Map', tone: 'violet' },
    { id: 'visit', x: 660, y: 95, label: 'Visit or call', sub: 'they choose you', icon: 'Store', tone: 'coral' },
    { id: 'happy', x: 660, y: 245, label: 'Happy customer', sub: 'you ask politely', icon: 'Heart', tone: 'mint' },
    { id: 'rev', x: 400, y: 245, label: 'Real reviews', sub: 'trust for the next one', icon: 'Star', tone: 'yellow' },
  ],
  links: [
    { id: 'l1', from: 'search', to: 'listing' },
    { id: 'l2', from: 'listing', to: 'visit' },
    { id: 'l3', from: 'visit', to: 'happy' },
    { id: 'l4', from: 'happy', to: 'rev' },
    { id: 'l5', from: 'rev', to: 'listing' },
  ],
}

const creatorScene: SceneDef = {
  id: 'creators',
  h: 350,
  nodes: [
    { id: 'brief', x: 140, y: 95, label: 'Clear brief', sub: 'goal and must-haves', icon: 'ClipboardList', tone: 'yellow' },
    { id: 'creator', x: 400, y: 95, label: 'Creator', sub: 'makes it their way', icon: 'Camera', tone: 'violet' },
    { id: 'aud', x: 660, y: 95, label: 'Their audience', sub: 'sees the post', icon: 'Users', tone: 'blue', crowd: true },
    { id: 'code', x: 660, y: 245, label: 'Code or link', sub: 'tracks each sale', icon: 'Target', tone: 'coral' },
    { id: 'sale', x: 400, y: 245, label: 'Sales', sub: 'orders with the code', icon: 'ShoppingCart', tone: 'mint' },
    { id: 'pay', x: 140, y: 245, label: 'Payout', sub: 'fee or commission', icon: 'DollarSign', tone: 'yellow' },
  ],
  links: [
    { id: 'l1', from: 'brief', to: 'creator' },
    { id: 'l2', from: 'creator', to: 'aud' },
    { id: 'l3', from: 'aud', to: 'code' },
    { id: 'l4', from: 'code', to: 'sale' },
    { id: 'l5', from: 'sale', to: 'pay' },
  ],
}

const communityScene: SceneDef = {
  id: 'community',
  nodes: [
    { id: 'mem', x: 110, y: 220, label: 'Members', sub: 'share an interest', icon: 'Users', tone: 'blue', crowd: true },
    { id: 'ans', x: 400, y: 90, label: 'Answers', sub: 'help each other', icon: 'CircleHelp', tone: 'violet' },
    { id: 'rit', x: 400, y: 220, label: 'Rituals', sub: 'weekly thread, events', icon: 'Handshake', tone: 'yellow' },
    { id: 'fb', x: 400, y: 350, label: 'Feedback', sub: 'ideas and complaints', icon: 'Lightbulb', tone: 'coral' },
    { id: 'trust', x: 690, y: 220, label: 'Trust', sub: 'word of mouth, loyalty', icon: 'Heart', tone: 'mint' },
  ],
  links: [
    { id: 'h1', from: 'mem', to: 'ans' },
    { id: 'h2', from: 'mem', to: 'rit' },
    { id: 'h3', from: 'mem', to: 'fb' },
    { id: 'o1', from: 'ans', to: 'trust' },
    { id: 'o2', from: 'rit', to: 'trust' },
    { id: 'o3', from: 'fb', to: 'trust' },
  ],
}

const promoBudgetScene: SceneDef = {
  id: 'promo-budget',
  nodes: [
    { id: 'bud', x: 140, y: 220, label: 'Monthly budget', sub: 'one fixed pot', icon: 'DollarSign', tone: 'yellow' },
    { id: 'core', x: 400, y: 90, label: 'Proven channels', sub: '70% of the pot', icon: 'Target', tone: 'blue' },
    { id: 'test', x: 400, y: 220, label: 'Tests', sub: '20% of the pot', icon: 'Zap', tone: 'violet' },
    { id: 'flex', x: 400, y: 350, label: 'Flex reserve', sub: '10% of the pot', icon: 'Undo2', tone: 'coral' },
    { id: 'res', x: 660, y: 220, label: 'Cost per customer', sub: 'compare every channel', icon: 'Scale', tone: 'mint' },
  ],
  links: [
    { id: 'b1', from: 'bud', to: 'core' },
    { id: 'b2', from: 'bud', to: 'test' },
    { id: 'b3', from: 'bud', to: 'flex' },
    { id: 'o1', from: 'core', to: 'res' },
    { id: 'o2', from: 'test', to: 'res' },
    { id: 'o3', from: 'flex', to: 'res' },
  ],
}

const prScene = chain5('pr', [
  ['angle', 'Story angle', 'why it is news', 'Lightbulb'],
  ['kit', 'Press kit', 'facts, photos, contact', 'FileText'],
  ['pitch', 'Personal pitch', 'to the right writer', 'Mail'],
  ['cov', 'Coverage', 'article, mention, link', 'Megaphone'],
  ['trf', 'Visits and trust', 'readers arrive', 'Users'],
])

const giveawayScene: SceneDef = {
  id: 'giveaway',
  h: 350,
  nodes: [
    { id: 'prize', x: 140, y: 95, label: 'Fitting prize', sub: 'only your buyer wants it', icon: 'Gift', tone: 'yellow' },
    { id: 'entry', x: 400, y: 95, label: 'Entry step', sub: 'join the list', icon: 'Pencil', tone: 'violet' },
    { id: 'ent', x: 660, y: 95, label: 'Entrants', sub: 'people sign up', icon: 'Users', tone: 'blue', crowd: true },
    { id: 'draw', x: 660, y: 245, label: 'Fair draw', sub: 'random, recorded', icon: 'Scale', tone: 'coral' },
    { id: 'follow', x: 400, y: 245, label: 'Follow-up offer', sub: 'for everyone who entered', icon: 'Mail', tone: 'mint' },
  ],
  links: [
    { id: 'l1', from: 'prize', to: 'entry' },
    { id: 'l2', from: 'entry', to: 'ent' },
    { id: 'l3', from: 'ent', to: 'draw' },
    { id: 'l4', from: 'draw', to: 'follow' },
  ],
}

/* ---------- 1. Content marketing ---------- */

const content: Lesson = {
  slug: 'content-marketing',
  track: 'online',
  title: 'Content Marketing',
  minutes: 9,
  level: 'Beginner',
  hook: 'Answer your customers\' questions in public, and the answers keep bringing buyers long after you publish them.',
  learn: [
    { text: 'Why content works like an asset, not an ad', step: 1 },
    { text: 'How to pick topics from real customer questions', step: 2 },
    { text: 'How to count what one article earns over a year', step: 3 },
    { text: 'How to reuse one idea in many formats', step: 4 },
    { text: 'Why content without a next step wastes traffic', step: 5 },
  ],
  metrics: [
    { id: 'visits', label: 'Visits', icon: 'Eye' },
    { id: 'subs', label: 'Subscribers', icon: 'Mail' },
    { id: 'buyers', label: 'Buyers', icon: 'ShoppingCart' },
  ],
  scene: contentScene,
  cheat: [
    'Start from the questions customers really ask, not from what you want to say.',
    'One strong answer keeps earning for months; an ad stops when the money stops.',
    'Value of a post = visits × signup rate × buy rate × profit per order.',
    'Make one big piece, then cut it into smaller formats.',
    'Every piece needs one clear next step.',
  ],
  steps: [
    {
      tag: 'PROBLEM',
      title: 'Ads stop when you stop paying',
      body: `An ad brings people only while you pay for it. **Content marketing** means publishing useful things (articles, guides, videos, checklists) that answer your customers' questions, so people find you when they are looking and trust you before they buy.\n\nIt is slower than ads at the start, but a good piece can keep working for a long time.`,
      note: { label: 'Key idea', text: 'Think of each piece as a small asset you build once and keep, not a post you throw away.' },
      state: { counts: true, unit: 10, flows: [fl(['a', 'b', 'c', 'd'], 5, 'visit', [0.9, 0.6, 0.1, 0.3])] },
      metrics: { visits: '0', subs: '0', buyers: '0' },
    },
    {
      tag: 'TECHNIQUE',
      title: 'Start from the question, not from your product',
      body: `The best topics are things people already ask. Collect them from customer emails, support chats, reviews, sales calls and the questions your search tool suggests.\n\nGroup them into three or four themes you can own. Then write the full answer, even if it feels obvious to you.`,
      example: {
        label: 'Example: a steel bottle shop',
        text: `"Does a steel bottle keep coffee hot all day?"\n"How do I remove the smell from a bottle?"\n"Which size fits a car cup holder?"\n\nEach question is a page. Together they form the theme "living with an insulated bottle".`,
      },
      state: { show: ['q', 'post', 'find'], hl: 'q', flows: [fl(['a', 'b'], 1.5, 'msg', [1, 1])] },
    },
    {
      tag: 'EXAMPLE',
      title: 'What one article earns over a year',
      body: `Add up the chain: visits, then signups, then buyers, then profit. Compare it with what the piece cost to make.`,
      example: {
        label: 'Worked example (illustrative)',
        text: `Cost to write: 8 hours × $30 = $240.\nVisits: 150 a month × 12 = 1,800.\nSignups: 1,800 × 4% = 72 subscribers.\nBuyers: 72 × 10% = 7.2 orders.\nProfit: 7.2 × $40 = $288.\n\n$288 − $240 = $48 after a year, and the article is still live.`,
      },
      note: { label: 'Try it', text: 'Use your own numbers. If year one only breaks even, ask whether the piece would still bring visits in year two.' },
      state: {
        hl: 'sub',
        calc: ['150 × 12 = 1,800 visits', '1,800 × 4% = 72 signups', '72 × 10% = 7.2 orders', '7.2 × $40 = $288 vs $240 cost'],
        counts: true,
        unit: 20,
        flows: [fl(['a', 'b', 'c', 'd'], 5, 'visit', [1, 0.8, 0.04, 0.1])],
      },
      metrics: { visits: '1,800', subs: '72', buyers: '7.2' },
    },
    {
      tag: 'TECHNIQUE',
      title: 'Make one big piece, then cut it up',
      body: `Writing a deep guide is the hard part. Once it exists, turn it into smaller pieces for other places: short videos, emails, a checklist, social posts that link back.\n\nKeep the idea the same and change the format to suit where people are.`,
      example: {
        label: 'Worked example (illustrative)',
        text: `One guide: 8 hours.\nCutting it up: 4 hours for 3 short videos, 4 emails and 1 checklist.\nTotal: 12 hours for 8 pieces = 1.5 hours per piece.\n\nFrom scratch at 4 hours each: 8 × 4 = 32 hours.`,
      },
      state: { show: ['post', 'find', 'sub'], hl: 'post', calc: ['8 + 4 = 12 hours, 8 pieces', '12 ÷ 8 = 1.5 hours each', 'From scratch: 8 × 4 = 32 hours'], flows: [fl(['b', 'c'], 3, 'msg', [1, 0.5])] },
    },
    {
      tag: 'PITFALL',
      title: 'Traffic without a next step is wasted',
      body: `A reader finishes your article and leaves. Nothing was lost on the page, but you lost the person. Give every piece one clear next step: join the list for the checklist, see the product that solves this exact problem, or read the next guide.\n\nAlso avoid thin posts written only for search engines. They rarely help and rarely convert.`,
      example: {
        label: 'Before / after the ending',
        text: `Before: "Thanks for reading!"\nAfter: "Want the one-page care checklist for steel bottles? Enter your email and we will send it."`,
      },
      note: { label: 'Pitfall', text: 'Do not judge content by page views alone. Track signups and sales that began on that page.' },
      state: { hl: 'sub', callout: { node: 'sub', text: 'One next step' }, flows: [fl(['c', 'd'], 2, 'lead', [0.04, 0.5])] },
      metrics: { subs: '72' },
    },
  ],
}

/* ---------- 2. Retargeting ---------- */

const retargeting: Lesson = {
  slug: 'retargeting',
  track: 'online',
  title: 'Retargeting',
  minutes: 9,
  level: 'Intermediate',
  hook: 'Most visitors leave without buying. Retargeting reminds the ones who showed interest, if you do it with care and honest numbers.',
  learn: [
    { text: 'What retargeting is and who it can reach', step: 1 },
    { text: 'How to split audiences by what they did', step: 2 },
    { text: 'How to work out whether it pays', step: 3 },
    { text: 'How to write a reminder that is useful, not creepy', step: 4 },
    { text: 'Why some of your sales would have happened anyway', step: 5 },
  ],
  metrics: [
    { id: 'left', label: 'Left without buying', icon: 'Frown' },
    { id: 'orders', label: 'Recovered orders', icon: 'ShoppingCart' },
    { id: 'net', label: 'Net profit', icon: 'DollarSign' },
  ],
  scene: retargetScene,
  cheat: [
    'Show reminders only to people who visited, and respect consent and tracking choices.',
    'Split by intent: cart abandoners differ from page browsers.',
    'Always exclude people who already bought.',
    'Cap how often one person sees the ad.',
    'Ask how many of these sales would have happened anyway.',
  ],
  steps: [
    {
      tag: 'PROBLEM',
      title: 'Most visitors leave, and that is normal',
      body: `On most shops, far more people leave than buy. Many of them were interested: they looked at a product, then got distracted, or wanted to think about it.\n\n**Retargeting** shows a reminder ad to some of those past visitors, on other sites and apps they use.\n\nRules differ by country and platform. In many places you need clear consent for the tracking behind it, so check local law and each platform's rules. This is not legal advice.`,
      state: { counts: true, unit: 10, flows: [fl(['l1', 'l2', 'l3', 'l4'], 6, 'visit', [0.7, 0.6, 0.2, 0.3])] },
      metrics: { left: '0', orders: '0', net: '$0' },
    },
    {
      tag: 'TECHNIQUE',
      title: 'Split by what people did',
      body: `Not every leaver is equal. Build separate audiences by behaviour and give each a different message and time window.\n\n- **Cart abandoners**: added to the cart, strongest intent, short window of a few days.\n- **Product viewers**: looked at items, medium intent, a week or two.\n- **Blog readers**: low intent, send them to a guide, not a discount.\n- **Buyers**: exclude them from sales reminders.`,
      example: {
        label: 'Example',
        text: `Cart abandoner: "Your bottle is still in your cart. Free returns for 30 days."\nProduct viewer: "Still comparing? Here is how ours stacks up."\nBuyer: no sales ad. Maybe a care guide by email instead.`,
      },
      state: { show: ['visit', 'leave', 'ad', 'excl'], hl: 'leave', flows: [fl(['l1', 'l2'], 2, 'view', [0.8, 0.6])] },
    },
    {
      tag: 'EXAMPLE',
      title: 'Work out whether it pays',
      body: `Follow the people through the stages and count the money. Include the ad spend.`,
      example: {
        label: 'Worked example (illustrative)',
        text: `1,000 visitors. 100 add to the cart, 30 buy, so 70 abandon.\nOnly 60% can be reached (consent, browser limits): 70 × 60% = 42 people.\n20% return and buy: 42 × 20% = 8.4 orders.\nProfit per order before ads: $20. 8.4 × $20 = $168.\nAd spend: $60. Result: $168 − $60 = $108.`,
      },
      state: {
        hl: 'back',
        calc: ['70 abandon × 60% = 42 reached', '42 × 20% = 8.4 orders', '8.4 × $20 = $168 profit', '$168 − $60 ads = $108'],
        counts: true,
        unit: 5,
        flows: [fl(['l2', 'l3', 'l4'], 4, 'sale', [0.6, 0.2, 1])],
      },
      metrics: { left: '970', orders: '8.4', net: '$108' },
    },
    {
      tag: 'BEFORE/AFTER',
      title: 'Be useful, not a stalker',
      body: `A reminder that names exactly what someone looked at, again and again, feels like being watched. Aim for helpful: answer the doubt that stopped them.\n\nCap how often one person sees the ad and stop it after the window ends or after they buy.`,
      example: {
        label: 'Before / after',
        text: `Before: "We saw you looking at the 750 ml bottle! Buy now!" (shown every day, for weeks)\nAfter: "Not sure about size? Our 500 ml fits a car cup holder, and returns are free for 30 days." (shown a few times a week, for 7 days)`,
      },
      note: { label: 'Key idea', text: 'Say something that removes a doubt. A reminder with no new information is just noise.' },
      state: { hl: 'ad', callout: { node: 'ad', text: 'Cap it, then stop' }, flows: [fl(['l2', 'l3'], 2, 'msg', [0.6, 0.2])] },
    },
    {
      tag: 'PITFALL',
      title: 'Some of those sales were coming anyway',
      body: `People who nearly bought are the people most likely to come back by themselves. If the platform counts every return after an ad view as an ad sale, it overstates the result.\n\nTo check, hold back a small random group that sees no reminders and compare their purchase rate with the group that does.`,
      example: {
        label: 'Worked example (illustrative)',
        text: `Suppose 40% of the 8.4 orders would have happened with no ad.\nReal extra orders: 8.4 × 60% = 5.04.\nExtra profit: 5.04 × $20 = $100.80.\nAfter $60 of ads: $100.80 − $60 = $40.80.\n\nStill positive, but not $108.`,
      },
      note: { label: 'Pitfall', text: 'Judge retargeting by extra sales, not by all sales that follow an ad view.' },
      state: { hl: 'buy', calc: ['8.4 × 60% = 5.04 extra', '5.04 × $20 = $100.80', '$100.80 − $60 = $40.80'], flows: [fl(['l3', 'l4'], 2, 'sale', [0.5, 0.6])] },
      metrics: { orders: '5.04', net: '$40.80' },
    },
  ],
}

/* ---------- 3. Local SEO and reviews ---------- */

const local: Lesson = {
  slug: 'local-seo-and-reviews',
  track: 'online',
  title: 'Local SEO & Reviews',
  minutes: 8,
  level: 'Beginner',
  hook: 'When someone searches "near me", a complete listing and honest recent reviews decide who they call.',
  learn: [
    { text: 'What decides who shows up in local results', step: 1 },
    { text: 'How to fill in a listing so it is complete and consistent', step: 2 },
    { text: 'How to ask every customer for a real review', step: 3 },
    { text: 'How reviews change your average rating', step: 4 },
    { text: 'How to answer a bad review', step: 5 },
  ],
  metrics: [
    { id: 'rev', label: 'Reviews', icon: 'Star' },
    { id: 'rate', label: 'Average rating', icon: 'Scale' },
    { id: 'ask', label: 'Asks per month', icon: 'Mail' },
  ],
  scene: localScene,
  cheat: [
    'Local results lean on relevance, distance and how well known you are.',
    'Name, address and phone must match everywhere they appear.',
    'Ask every customer, not only the happy ones, and never pay for a good review.',
    'New real reviews move a small average quickly.',
    'Reply to bad reviews calmly, in public, with a fix.',
  ],
  steps: [
    {
      tag: 'PROBLEM',
      title: 'People nearby are ready to act',
      body: `Someone searching for a place near them usually wants to visit or call soon. Map-style results show a few businesses, and most people choose from the top few.\n\nSearch services describe three things that shape local results: how **relevant** you are to the search, how **near** you are, and how well **known** you look (reviews, links, mentions). You cannot change your distance, but you can improve the other two.`,
      note: { label: 'Key idea', text: 'Local search rewards businesses that look complete, active and trusted.' },
      state: { counts: true, unit: 10, flows: [fl(['l1', 'l2'], 5, 'visit', [0.8, 0.3])] },
      metrics: { rev: '0', rate: '-', ask: '0' },
    },
    {
      tag: 'TECHNIQUE',
      title: 'Fill in the listing, then keep it consistent',
      body: `Claim your free business listing on the main map and search services your customers use. Then fill in every field.\n\n- **Name, address, phone**: write them the same way on your site, listing and directories.\n- **Categories**: choose the one that fits best first, then add true extras.\n- **Hours**: keep them right, including holidays.\n- **Photos**: real ones of the shop front, inside and products.\n- **Services and description**: plain words customers use.`,
      example: {
        label: 'Before / after',
        text: `Before: "Joe's", old hours, no photos, phone number differs from the website.\nAfter: "Joe's Bakery", correct hours, 12 real photos, same phone number and address everywhere.`,
      },
      state: { show: ['search', 'listing', 'visit'], hl: 'listing', flows: [fl(['l1', 'l2'], 2, 'view', [0.9, 0.4])] },
    },
    {
      tag: 'EXAMPLE',
      title: 'Ask every customer, with a simple routine',
      body: `Reviews come mostly from people who are asked. Build the ask into the moment right after a good visit: a card at the till, a text after pickup, a line on the receipt, with a direct link.\n\nAsk everyone, not only people who seem happy. Never offer money, discounts or gifts in return for a positive review, and never write reviews yourself or have staff or friends write them. Platforms ban this and rules differ by country, so check local law and each platform's rules. This is not legal advice.`,
      example: {
        label: 'Worked example (illustrative)',
        text: `150 customers a month are asked.\n12% leave a review: 150 × 12% = 18 reviews a month.\nOver 6 months: 18 × 6 = 108 real reviews.`,
      },
      note: { label: 'Try it', text: 'Write one sentence you can say at the till: "If you liked it, a short review helps other locals find us. Here is the link."' },
      state: { hl: 'happy', calc: ['150 asked × 12% = 18 a month', '18 × 6 months = 108 reviews'], counts: true, unit: 5, flows: [fl(['l3', 'l4'], 3, 'msg', [0.12, 1])] },
      metrics: { rev: '108', ask: '150' },
    },
    {
      tag: 'EXAMPLE',
      title: 'New reviews move a small average fast',
      body: `With few reviews, each new one counts a lot. The average is the total stars divided by the number of reviews.`,
      example: {
        label: 'Worked example (illustrative)',
        text: `20 reviews averaging 4.0 = 80 stars in total.\n10 new real reviews average 5.0 = 50 more stars.\nNew total: 80 + 50 = 130 stars over 30 reviews.\n130 ÷ 30 = 4.33.\n\nOnly reviews that reflect real experiences count here. The goal is a true picture, not a perfect score.`,
      },
      state: { hl: 'rev', calc: ['20 × 4.0 = 80 stars', '10 × 5.0 = 50 stars', '130 ÷ 30 = 4.33 average'], flows: [fl(['l5', 'l2'], 2, 'msg', [1, 0.5])] },
      metrics: { rev: '30', rate: '4.33' },
    },
    {
      tag: 'PITFALL',
      title: 'How to answer a bad review',
      body: `A bad review is read by every future customer. Reply publicly, briefly and kindly, own what is true, and offer a way to fix it offline. Do not argue, do not reveal private details and do not ask for it to be removed unless it breaks the platform's rules.`,
      example: {
        label: 'Before / after',
        text: `Before: "You are lying, we never had that problem."\nAfter: "Sorry the order was late, that is not our standard. Please email owner@ourshop.example with your order number and we will make it right."`,
      },
      note: { label: 'Pitfall', text: 'Deleting, hiding or faking reviews can get your listing penalised and destroys trust. Answer honestly instead.' },
      state: { hl: 'rev', callout: { node: 'rev', text: 'Reply, fix, move on' }, flows: [fl(['l4', 'l5'], 2, 'msg', [1, 1])] },
    },
  ],
}

/* ---------- 4. Influencers and affiliates ---------- */

const creators: Lesson = {
  slug: 'influencers-and-affiliates',
  track: 'promotion',
  title: 'Influencers & Affiliates',
  minutes: 10,
  level: 'Intermediate',
  hook: 'Borrow an audience that already trusts someone, and pay in a way that only costs you when it works.',
  learn: [
    { text: 'What creators and affiliates each offer', step: 1 },
    { text: 'How to write a brief that gets useful content', step: 2 },
    { text: 'How to test a flat fee against break-even', step: 3 },
    { text: 'Why commission can be safer than a fee', step: 4 },
    { text: 'How disclosure and tracking should work', step: 5 },
  ],
  metrics: [
    { id: 'orders', label: 'Orders', icon: 'ShoppingCart' },
    { id: 'cost', label: 'Cost to you', icon: 'DollarSign' },
    { id: 'profit', label: 'Profit after cost', icon: 'Percent' },
  ],
  scene: creatorScene,
  cheat: [
    'Pick creators whose audience matches your buyer, not just those with big numbers.',
    'Give a short brief: goal, must-say points, freedom for the rest.',
    'Max you can pay = profit per order × expected orders.',
    'Commission costs you only when a sale happens.',
    'Disclosure rules differ by country: check local law and platform rules.',
  ],
  steps: [
    {
      tag: 'PROBLEM',
      title: 'Trust is borrowed, so choose well',
      body: `An **influencer** (creator) shows your product to an audience that follows them. An **affiliate** promotes your product and is paid per sale or lead, often through a tracked link.\n\nThe audience matters more than the follower count. A small group who trust the creator and match your buyer can beat a huge group who do not.`,
      note: { label: 'Key idea', text: 'You are buying attention that someone else spent years earning. Respect that, and match the fit.' },
      state: { counts: true, unit: 10, flows: [fl(['l1', 'l2', 'l3', 'l4'], 5, 'view', [1, 0.9, 0.2, 0.3])] },
      metrics: { orders: '0', cost: '$0', profit: '$0' },
    },
    {
      tag: 'BEFORE/AFTER',
      title: 'Write a brief people can use',
      body: `A good brief is one page. State the goal, who the product is for, two or three points that must be true in the post, and what is off-limits. Then leave the voice and format to the creator. Their audience follows them for their style.`,
      example: {
        label: 'Before / after',
        text: `Before: "Please post about our bottle. Tag us."\nAfter: "Goal: show the bottle in a real morning routine. Must mention: keeps drinks hot for hours, leak-proof lid, 30-day returns. Do not claim health benefits. Use your own voice. Include the code and the link. Draft by Friday."`,
      },
      state: { show: ['brief', 'creator', 'aud'], hl: 'brief', flows: [fl(['l1', 'l2'], 2, 'msg', [1, 1])] },
    },
    {
      tag: 'EXAMPLE',
      title: 'Test a flat fee against break-even',
      body: `A flat fee is paid whether or not anyone buys. Before you agree, estimate the orders and compare them with the fee.`,
      example: {
        label: 'Worked example (illustrative)',
        text: `Fee: $300. Expected views: 5,000.\nClicks: 5,000 × 2% = 100.\nOrders: 100 × 4% = 4.\nProfit per order before the fee: $20.\n4 × $20 = $80 profit. After the fee: $80 − $300 = −$220.\n\nCost per order: $300 ÷ 4 = $75, which is more than the $20 profit.`,
      },
      note: { label: 'Try it', text: 'Ask the creator for typical views and click counts on past posts, then run these three lines with their numbers.' },
      state: {
        hl: 'sale',
        calc: ['5,000 × 2% = 100 clicks', '100 × 4% = 4 orders', '4 × $20 = $80 profit', '$80 − $300 fee = −$220'],
        counts: true,
        unit: 10,
        flows: [fl(['l2', 'l3', 'l4'], 5, 'visit', [1, 0.02, 0.04])],
      },
      metrics: { orders: '4', cost: '$300', profit: '-$220' },
    },
    {
      tag: 'EXAMPLE',
      title: 'Commission only costs you on a sale',
      body: `With an affiliate or a commission deal, you pay a share of each sale. The same four orders cost you much less, and a weak post costs you nothing. Creators may ask for a fee as well when they do real work, so find a fair mix, such as a small fee plus commission.`,
      example: {
        label: 'Worked example (illustrative)',
        text: `Order value: $50. Commission 15%: 15% × $50 = $7.50 per order.\n4 orders: 4 × $7.50 = $30 paid.\nProfit before commission: $80.\nAfter commission: $80 − $30 = $50.\n\nCompare with −$220 for the flat fee on the same result.`,
      },
      state: { hl: 'pay', calc: ['15% × $50 = $7.50 per order', '4 × $7.50 = $30 paid', '$80 − $30 = $50 profit'], flows: [fl(['l4', 'l5'], 3, 'cash', [1, 1])] },
      metrics: { orders: '4', cost: '$30', profit: '$50' },
    },
    {
      tag: 'PITFALL',
      title: 'Disclose, track and protect the relationship',
      body: `Paid and gifted posts should be clearly labelled. Rules about this differ by country and by platform, so check local law and each platform's rules, and put the requirement in your brief. This is not legal advice.\n\nGive every creator a unique code or link so you can see sales per person, and watch for returns and complaints, not just clicks. Pay on time, and never ask a creator to claim things you cannot prove.`,
      note: { label: 'Pitfall', text: 'Hidden sponsorship damages the creator and your brand. A clear label costs little.' },
      state: { hl: 'code', callout: { node: 'code', text: 'One code per creator' }, flows: [fl(['l3', 'l4'], 2, 'sale', [0.3, 0.5])] },
    },
  ],
}

/* ---------- 5. Community ---------- */

const community: Lesson = {
  slug: 'community',
  track: 'promotion',
  title: 'Community',
  minutes: 8,
  level: 'Beginner',
  hook: 'A community is not an audience you broadcast to. It is people who talk to each other because of what you share.',
  learn: [
    { text: 'How a community differs from followers', step: 1 },
    { text: 'How to pick a purpose and a place', step: 2 },
    { text: 'How to start with your first twenty members', step: 3 },
    { text: 'How to welcome people so they speak up', step: 4 },
    { text: 'Why member count is a weak measure', step: 5 },
  ],
  metrics: [
    { id: 'mem', label: 'Members', icon: 'Users' },
    { id: 'post', label: 'Posting', icon: 'Pencil' },
    { id: 'read', label: 'Only reading', icon: 'Eye' },
  ],
  scene: communityScene,
  cheat: [
    'Build around a shared interest or goal, not around your product alone.',
    'Start small, invite by hand, and run one weekly ritual.',
    'Welcome each new member with a question they can answer.',
    'Members helping members is the point; you are the host.',
    'Measure participation and what you learn, not just headcount.',
  ],
  steps: [
    {
      tag: 'PROBLEM',
      title: 'Followers listen. Members talk.',
      body: `On a follower account, you speak and people react. In a **community**, members also speak to each other: they answer questions, share results and recommend you without being asked.\n\nThat takes more care than posting, so start only if you can show up every week.`,
      note: { label: 'Key idea', text: 'A community is built around what members want to do, not around what you want to sell.' },
      state: { counts: true, unit: 5, flows: [fl(['h1', 'o1'], 3, 'msg', [0.6, 0.8]), fl(['h2', 'o2'], 3, 'msg', [0.4, 0.9])] },
      metrics: { mem: '0', post: '0', read: '0' },
    },
    {
      tag: 'TECHNIQUE',
      title: 'Pick a purpose and a place',
      body: `Write the purpose in one sentence that starts with the member: "A place for home bakers to share bread, ask for help and trade tips."\n\nThen choose a place your members already use: a group chat, a forum, a private group, or an email thread. Fewer tools is better.`,
      example: {
        label: 'Example',
        text: `Weak purpose: "A community for our customers."\nStronger purpose: "A place for people who commute by bike to swap routes, fixes and gear advice."`,
      },
      state: { show: ['mem', 'ans', 'rit'], hl: 'mem', flows: [fl(['h1'], 1.5, 'msg', [1]), fl(['h2'], 1.5, 'msg', [1])] },
    },
    {
      tag: 'EXAMPLE',
      title: 'Start with twenty, by hand',
      body: `An empty room stays empty. Invite people one by one: customers who already email you, people who answered your surveys, friends of the business who fit the topic. Then post something every week they can reply to.`,
      example: {
        label: 'Worked example (illustrative)',
        text: `You invite 50 people personally.\n40% accept: 50 × 40% = 20 founding members.\n25% post in a week: 20 × 25% = 5 posts.\n\nFive posts a week is enough to feel alive. Keep it going with one repeating ritual, such as "Friday show and tell".`,
      },
      state: { hl: 'rit', calc: ['50 invited × 40% = 20 members', '20 × 25% post = 5 posts a week'], counts: true, unit: 2, flows: [fl(['h2', 'o2'], 3, 'msg', [0.4, 0.8])] },
      metrics: { mem: '20', post: '5', read: '15' },
    },
    {
      tag: 'BEFORE/AFTER',
      title: 'Welcome with a question that is easy to answer',
      body: `New members hesitate. A welcome that asks one small, specific question gets more first replies than a long list of rules. Keep the rules short and link them.`,
      example: {
        label: 'Before / after',
        text: `Before: "Welcome to the group! Please read the rules. Do not spam."\nAfter: "Welcome, Sam! What is the one thing you want to get better at this month? Anna can point you to a thread on it."`,
      },
      state: { hl: 'ans', callout: { node: 'ans', text: 'One easy question' }, flows: [fl(['h1', 'o1'], 2, 'msg', [1, 0.7])] },
    },
    {
      tag: 'PITFALL',
      title: 'Member count is a vanity number',
      body: `A big number of members can hide a silent room. Most people in any community read and never post, which is normal. What matters is whether the people who participate get value and whether the group teaches you something.\n\nAlso never use the space only to push offers. If every message is a sale, members leave.`,
      example: {
        label: 'Worked example (illustrative)',
        text: `500 members: 25 post (5%), 75 react or comment (15%), 400 only read (80%).\n25 + 75 + 400 = 500.\n\nTrack posts per week, how many members return, and the ideas that come out of feedback.`,
      },
      note: { label: 'Pitfall', text: 'Moderate fairly and quickly. One ignored bully can empty a room.' },
      state: { hl: 'fb', calc: ['25 post, 75 react, 400 read', '25 + 75 + 400 = 500 members'], flows: [fl(['h3', 'o3'], 2, 'msg', [0.5, 0.9])] },
      metrics: { mem: '500', post: '25', read: '400' },
    },
  ],
}

/* ---------- 6. Promo budgeting ---------- */

const budgeting: Lesson = {
  slug: 'promo-budgeting',
  track: 'promotion',
  title: 'Promo Budgeting',
  minutes: 9,
  level: 'Intermediate',
  hook: 'Decide how much to spend, split it so you can learn without gambling it all, and move money toward what works.',
  learn: [
    { text: 'Two ways to choose a total budget', step: 1 },
    { text: 'The 70/20/10 split between proven, test and flex', step: 2 },
    { text: 'How to compare channels by cost per customer', step: 3 },
    { text: 'Why spreading too thin teaches you nothing', step: 4 },
    { text: 'When a result is too small to trust', step: 5 },
  ],
  metrics: [
    { id: 'budget', label: 'Budget', icon: 'DollarSign' },
    { id: 'cac', label: 'Cost per customer', icon: 'Divide' },
    { id: 'cust', label: 'New customers', icon: 'UserCheck' },
  ],
  scene: promoBudgetScene,
  cheat: [
    'Budget by share of revenue, or work back from customers wanted × affordable cost each.',
    'Try 70% proven, 20% tests, 10% flex; adjust to your risk.',
    'Cost per customer = channel spend ÷ customers from it.',
    'Put enough in each test to get a readable result.',
    'Move money slowly, after enough results.',
  ],
  steps: [
    {
      tag: 'PROBLEM',
      title: 'How much should you spend?',
      body: `There is no magic share. Two sensible starting points:\n\n- **From revenue**: set aside a fixed percentage of last month's revenue.\n- **From the goal**: new customers wanted × the most you can afford to pay for each one.\n\nCompare both and choose the lower number if cash is tight.`,
      example: {
        label: 'Worked example (illustrative)',
        text: `Revenue-based: $30,000 × 10% = $3,000.\nGoal-based: lifetime profit per customer $60. Spend at most half: $30 each.\n120 customers × $30 = $3,600.\n\nThe two numbers differ. Start with $3,000 and see if the goal still looks reachable.`,
      },
      state: { show: ['bud', 'core', 'test'], hl: 'bud', calc: ['$30,000 × 10% = $3,000', '120 × $30 = $3,600'], flows: [fl(['b1'], 1.5, 'cash')] },
      metrics: { budget: '$3,000' },
    },
    {
      tag: 'TECHNIQUE',
      title: 'A simple split: 70, 20, 10',
      body: `Put most of the pot into channels that already work, keep a slice for trying new ones, and hold a little back to react to surprises (a stock sale, a sudden chance, a channel that takes off).`,
      example: {
        label: 'Worked example (illustrative)',
        text: `$3,000 pot.\nProven: 70% × $3,000 = $2,100.\nTests: 20% × $3,000 = $600.\nFlex: 10% × $3,000 = $300.\nCheck: $2,100 + $600 + $300 = $3,000.`,
      },
      note: { label: 'Key idea', text: 'The test slice is what keeps your marketing from going stale. Without it you only repeat the past.' },
      state: { hl: 'bud', calc: ['70% × $3,000 = $2,100', '20% × $3,000 = $600', '10% × $3,000 = $300'], flows: [fl(['b1', 'o1'], 2, 'cash'), fl(['b2', 'o2'], 2, 'cash'), fl(['b3', 'o3'], 2, 'cash')] },
      metrics: { budget: '$3,000' },
    },
    {
      tag: 'EXAMPLE',
      title: 'Compare channels by cost per customer',
      body: `Put the same small amount into three new channels, count the customers each brings, and divide. The lowest cost per customer is not always the winner, but anything above your affordable limit is a warning.`,
      example: {
        label: 'Worked example (illustrative)',
        text: `$600 tests split into three: $200 each.\nA: 10 customers, $200 ÷ 10 = $20 each.\nB: 5 customers, $200 ÷ 5 = $40 each.\nC: 2 customers, $200 ÷ 2 = $100 each.\n\nAffordable limit is $30. Only A passes. B is close to a fix or a cut. C is far over.`,
      },
      state: { hl: 'res', calc: ['A: $200 ÷ 10 = $20', 'B: $200 ÷ 5 = $40', 'C: $200 ÷ 2 = $100', 'Limit $30: A passes'], counts: true, unit: 2, flows: [fl(['b2', 'o2'], 3, 'sale', [1, 0.5])] },
      metrics: { cac: '$20', cust: '17', budget: '$600' },
    },
    {
      tag: 'PITFALL',
      title: 'Spread too thin, learn nothing',
      body: `If you put a little into six channels at once, each one is too small to show a result, and you cannot tell what worked. Better to test one or two ideas properly than six weakly.`,
      example: {
        label: 'Before / after',
        text: `Before: $3,000 ÷ 6 channels = $500 each, no tracking, no clear winner.\nAfter: $2,100 on two proven channels, $600 on one tested idea at a time, $300 held back, each with its own tracked link or code.`,
      },
      note: { label: 'Pitfall', text: 'If you cannot trace customers back to a channel, you cannot compare channels. Set up tracking first.' },
      state: { hl: 'test', callout: { node: 'test', text: 'Fewer, bigger tests' }, flows: [fl(['b2'], 1.5, 'cash')] },
    },
    {
      tag: 'PITFALL',
      title: 'Do not trust a very small result',
      body: `Two customers from channel C could be bad luck. Before cutting or scaling, ask whether there were enough results to trust. If not, run it again with the same spend, or lengthen the test.\n\nMove money in steps, for example 10 to 20 percent of the pot at a time, so a single noisy month cannot break your plan.`,
      example: {
        label: 'Worked example (illustrative)',
        text: `Flex $300 goes to channel A, which now has proof.\nIf A keeps its $20 cost: $300 ÷ $20 = 15 more customers.\nIf its cost rises to $30: $300 ÷ $30 = 10 customers.\nWatch the cost as you spend more: it often rises.`,
      },
      state: { hl: 'flex', calc: ['$300 ÷ $20 = 15 customers', '$300 ÷ $30 = 10 customers'], flows: [fl(['b3', 'o3'], 2, 'cash', [1, 0.6])] },
      metrics: { cac: '$20', cust: '15' },
    },
  ],
}

/* ---------- 7. PR and press kits ---------- */

const pr: Lesson = {
  slug: 'pr-and-press-kits',
  track: 'promotion',
  title: 'PR & Press Kits',
  minutes: 9,
  level: 'Beginner',
  hook: 'Journalists and bloggers need a story, not an advert. Give them a clear angle and everything they need to run it.',
  learn: [
    { text: 'What makes something a story', step: 1 },
    { text: 'What goes in a press kit', step: 2 },
    { text: 'How to write a pitch that gets a reply', step: 3 },
    { text: 'How to estimate what coverage can bring', step: 4 },
    { text: 'What to avoid when dealing with the press', step: 5 },
  ],
  metrics: [
    { id: 'pitch', label: 'Pitches sent', icon: 'Mail' },
    { id: 'cov', label: 'Pieces published', icon: 'FileText' },
    { id: 'sales', label: 'Sales', icon: 'ShoppingCart' },
  ],
  scene: prScene,
  cheat: [
    'A story is news, a human angle or a useful insight, not "we exist".',
    'Press kit: short facts, photos, founder note, contact, easy to download.',
    'Pitch one person at a time, with their topic in mind, in under 150 words.',
    'Coverage is slow and uncertain; treat it as trust building too.',
    'Never exaggerate, and never pay for coverage that is not labelled.',
  ],
  steps: [
    {
      tag: 'PROBLEM',
      title: 'Writers need a story, not an advert',
      body: `People who write for a living receive many messages a day. They look for something their readers will care about: something new, a local or human angle, a surprising number, or a useful lesson.\n\n"We launched a product" is rarely enough. "Two nurses started a company to fix the boots they wore on night shifts" is a story.`,
      example: {
        label: 'Angle test',
        text: `Ask: why would a stranger care? Why now? Who is the person behind it? What is the proof?\n\nIf you cannot answer in one sentence, keep working on the angle.`,
      },
      state: { show: ['angle', 'kit', 'pitch'], hl: 'angle', flows: [fl(['a', 'b'], 1.5, 'msg', [1, 1])] },
    },
    {
      tag: 'TECHNIQUE',
      title: 'Build a press kit that saves time',
      body: `A press kit is one page or folder with what a writer needs so they do not have to ask. Put it on your site, no sign-in needed.\n\n- Two-sentence description and the story angle.\n- Key facts: founded when, where, what it does, real numbers you can prove.\n- A short founder bio and a quote they can use.\n- High-quality photos and a logo, with permission to use them.\n- A named contact with a phone and email who replies fast.`,
      note: { label: 'Key idea', text: 'Make it easy to say yes. Every missing fact is a reason for a busy person to move on.' },
      state: { show: ['angle', 'kit', 'pitch'], hl: 'kit', flows: [fl(['a', 'b'], 2, 'msg', [1, 1])] },
    },
    {
      tag: 'BEFORE/AFTER',
      title: 'Write a pitch to one person',
      body: `Read what the writer has covered lately. Pitch them a story that fits, name the angle in the first line, say why their readers care, and link the kit. Keep it short and send it to one person, not a hidden list.`,
      example: {
        label: 'Before / after',
        text: `Before: "Hi all, we are excited to announce our new boots. Please see attached. Let us know if you want to cover us."\n\nAfter: "Hi Maya, you wrote about night-shift health last month. Two nurses in your city built boots for 12-hour shifts, and 60 colleagues have trialled them. Photos and facts are here: [link]. I can arrange an interview this week."`,
      },
      note: { label: 'Try it', text: 'Write your pitch in under 150 words and check that the first sentence could stand alone as a headline.' },
      state: { hl: 'pitch', callout: { node: 'pitch', text: 'One writer, one angle' }, flows: [fl(['b', 'c'], 2, 'msg', [1, 0.15])] },
    },
    {
      tag: 'EXAMPLE',
      title: 'What coverage can bring',
      body: `Results are uncertain, so estimate with ranges and keep the numbers modest. Count replies, pieces, visits and sales.`,
      example: {
        label: 'Worked example (illustrative)',
        text: `40 pitches. 15% reply: 40 × 15% = 6.\n50% of those publish: 6 × 50% = 3 pieces.\nEach piece sends 300 visitors: 3 × 300 = 900.\n3% buy: 900 × 3% = 27 sales.\n\nPlus links and mentions that make you look more credible.`,
      },
      state: {
        hl: 'cov',
        calc: ['40 × 15% = 6 replies', '6 × 50% = 3 pieces', '3 × 300 = 900 visits', '900 × 3% = 27 sales'],
        counts: true,
        unit: 10,
        flows: [fl(['c', 'd'], 3, 'visit', [0.4, 1])],
      },
      metrics: { pitch: '40', cov: '3', sales: '27' },
    },
    {
      tag: 'PITFALL',
      title: 'Do not spam, overclaim or pay in secret',
      body: `Sending one message to hundreds of strangers wastes their time and your reputation. Claiming "the best" or "the first" without proof can get a story pulled and harm trust. Following up once politely is fine; repeated chasing is not.\n\nIf you pay for placement, it should be labelled. Rules about this differ by country and platform, so check local law. This is not legal advice.`,
      note: { label: 'Pitfall', text: 'If a claim is not something you can show a source for, leave it out.' },
      state: { hl: 'trf', callout: { node: 'trf', text: 'Earn it, keep it honest' }, flows: [fl(['d'], 2, 'visit', [1])] },
    },
  ],
}

/* ---------- 8. Giveaways and contests ---------- */

const giveaways: Lesson = {
  slug: 'giveaways-and-contests',
  track: 'promotion',
  title: 'Giveaways & Contests',
  minutes: 8,
  level: 'Beginner',
  hook: 'A giveaway can fill your list with the right people or with prize hunters. The prize and the entry step decide which.',
  learn: [
    { text: 'What a giveaway is for', step: 1 },
    { text: 'Why a fitting prize attracts better entrants', step: 2 },
    { text: 'How to count cost per relevant lead', step: 3 },
    { text: 'How to run it fairly and clearly', step: 4 },
    { text: 'What to do with entrants afterwards', step: 5 },
  ],
  metrics: [
    { id: 'ent', label: 'Entries', icon: 'Users' },
    { id: 'fit', label: 'Relevant leads', icon: 'UserCheck' },
    { id: 'cpl', label: 'Cost per relevant lead', icon: 'DollarSign' },
  ],
  scene: giveawayScene,
  cheat: [
    'Choose a prize only your ideal customer wants.',
    'Make the entry step the thing you actually need, such as joining your list.',
    'Cost per relevant lead = total cost ÷ entrants who fit.',
    'Publish clear rules; legal rules differ by country, so check local law and platform rules.',
    'Follow up with every entrant, not only the winner.',
  ],
  steps: [
    {
      tag: 'PROBLEM',
      title: 'A giveaway is a trade, so decide what you want',
      body: `A giveaway trades a prize for attention and details. Decide the goal first: more email signups, new followers who fit, or photos from customers. One clear goal makes the design easy.\n\nWithout a goal you collect a big number that does not help you.`,
      state: { counts: true, unit: 10, flows: [fl(['l1', 'l2', 'l3', 'l4'], 4, 'lead', [1, 0.8, 1, 0.5])] },
      metrics: { ent: '0', fit: '0', cpl: '-' },
    },
    {
      tag: 'TECHNIQUE',
      title: 'Choose a prize your buyer wants and nobody else does',
      body: `A cash prize or a new phone attracts everyone. A prize tied to your product attracts the people you want, even if it brings fewer entries. The best prize is your own product or a bundle that makes sense with it.`,
      example: {
        label: 'Before / after',
        text: `Before: win a $500 gadget. Hundreds of entrants who will never buy bottles.\nAfter: win the bottle, a carry case and a year of coffee. Entrants are people who actually drink coffee on the go.`,
      },
      note: { label: 'Key idea', text: 'Ask: would a person who does not need my product still want this prize? If yes, change it.' },
      state: { show: ['prize', 'entry', 'ent'], hl: 'prize', flows: [fl(['l1', 'l2'], 2, 'lead', [1, 0.8])] },
    },
    {
      tag: 'EXAMPLE',
      title: 'Count cost per relevant lead',
      body: `Entries are not the result. The result is the number of entrants who fit your customer. Compare two designs with the same method.`,
      example: {
        label: 'Worked example (illustrative)',
        text: `Generic: prize $500 + ads $80 = $580. 2,000 entries, 5% fit = 100. $580 ÷ 100 = $5.80 per relevant lead.\nFitting: prize $120 + ads $80 = $200. 600 entries, 30% fit = 180. $200 ÷ 180 = $1.11 per relevant lead.`,
      },
      state: {
        hl: 'ent',
        calc: ['Generic: $580 ÷ 100 = $5.80', 'Fitting: $120 + $80 = $200', '600 × 30% = 180 fit', '$200 ÷ 180 = $1.11'],
        counts: true,
        unit: 10,
        flows: [fl(['l2', 'l3'], 5, 'lead', [0.3, 1])],
      },
      metrics: { ent: '600', fit: '180', cpl: '$1.11' },
    },
    {
      tag: 'TECHNIQUE',
      title: 'Run it clearly and fairly',
      body: `Write short, plain rules before you start: who may enter, the start and end dates, how entries are counted, how the winner is picked and told, and where the prize is shipped. Use a random method and keep a record.\n\nRules for contests and prize draws differ by country, and each social platform has its own promotion rules, so check local law and the platform's terms. This is not legal advice.`,
      example: {
        label: 'Rules checklist',
        text: `Who can enter and the minimum age.\nDates and time zone.\nOne entry per person, and what counts as an entry.\nRandom draw, with a second winner in case the first does not reply.\nHow you will use entrants' data.`,
      },
      note: { label: 'Try it', text: 'Ask one person who has never seen your plan to read the rules and tell you how to win. If they are unsure, rewrite it.' },
      state: { hl: 'draw', callout: { node: 'draw', text: 'Random and recorded' }, flows: [fl(['l3'], 2, 'msg', [1])] },
    },
    {
      tag: 'PITFALL',
      title: 'The win is not the end: follow up',
      body: `Most entrants do not win. If you contact only the winner, you waste most of what you collected. Tell everyone the result, thank them, and send a useful offer they can ignore, such as a first-order discount or a short guide. Make unsubscribing easy.\n\nAvoid entry tricks that spam others, like "tag ten friends" mechanics, and never buy followers or fake entries to inflate the numbers.`,
      example: {
        label: 'Worked example (illustrative)',
        text: `180 relevant entrants. 8% buy within 60 days: 180 × 8% = 14.4 orders.\nProfit per order: $20. 14.4 × $20 = $288.\nAfter the $200 cost: $288 − $200 = $88.`,
      },
      state: { hl: 'follow', calc: ['180 × 8% = 14.4 orders', '14.4 × $20 = $288', '$288 − $200 = $88'], flows: [fl(['l4'], 2, 'sale', [0.08])] },
      metrics: { fit: '180', cpl: '$1.11' },
    },
  ],
}

export const lessonsC: Lesson[] = [content, retargeting, local, creators, community, budgeting, pr, giveaways]
