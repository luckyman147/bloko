import type { FlowSpec, Kind, SceneDef } from '../types'

export const fl = (route: string[], rate: number, kind: Kind, pass?: number[], back?: boolean): FlowSpec => ({
  route,
  rate,
  kind,
  pass,
  back,
})

/** Marketing as a loop: problem -> listen -> offer -> message -> purchase -> loyalty -> back. */
export const marketScene: SceneDef = {
  id: 'market',
  nodes: [
    { id: 'prob', x: 140, y: 100, label: 'Problem', sub: 'what hurts', icon: 'Frown', tone: 'coral' },
    { id: 'research', x: 400, y: 100, label: 'Listen', sub: 'talk + data', icon: 'Search', tone: 'blue' },
    { id: 'offer', x: 660, y: 100, label: 'Offer', sub: 'what you promise', icon: 'Gift', tone: 'yellow' },
    { id: 'msg', x: 660, y: 340, label: 'Message', sub: 'words + channel', icon: 'Megaphone', tone: 'violet' },
    { id: 'buy', x: 400, y: 340, label: 'Purchase', sub: 'fair exchange', icon: 'ShoppingCart', tone: 'mint' },
    { id: 'loyal', x: 140, y: 340, label: 'Loyalty', sub: 'repeat + referrals', icon: 'Repeat', tone: 'mint' },
  ],
  links: [
    { id: 'a', from: 'prob', to: 'research' },
    { id: 'b', from: 'research', to: 'offer' },
    { id: 'c', from: 'offer', to: 'msg' },
    { id: 'd', from: 'msg', to: 'buy' },
    { id: 'e', from: 'buy', to: 'loyal' },
    { id: 'f', from: 'loyal', to: 'prob' },
  ],
}

/** Visitors -> engaged -> sign-ups -> customers -> referrals (AARRR loop). */
export const funnelScene: SceneDef = {
  id: 'funnel',
  nodes: [
    { crowd: true, id: 'visit', x: 110, y: 120, label: 'Visitors', sub: 'arrive', icon: 'Globe', tone: 'blue' },
    { id: 'engaged', x: 330, y: 120, label: 'Engaged', sub: 'read + click', icon: 'Eye', tone: 'violet' },
    { id: 'signup', x: 550, y: 120, label: 'Sign-ups', sub: 'leave an email', icon: 'Mail', tone: 'yellow' },
    { id: 'buy', x: 550, y: 330, label: 'Customers', sub: 'pay', icon: 'CreditCard', tone: 'mint' },
    { id: 'refer', x: 330, y: 330, label: 'Referrals', sub: 'bring friends', icon: 'Repeat', tone: 'coral' },
  ],
  links: [
    { id: 'l1', from: 'visit', to: 'engaged' },
    { id: 'l2', from: 'engaged', to: 'signup' },
    { id: 'l3', from: 'signup', to: 'buy' },
    { id: 'l4', from: 'buy', to: 'refer' },
    { id: 'l5', from: 'refer', to: 'visit', bend: -30 },
  ],
}

/** An offer page: doubt vs proof decides whether someone buys. */
export const pageScene: SceneDef = {
  id: 'page',
  nodes: [
    { crowd: true, id: 'see', x: 100, y: 220, label: 'Visitor', sub: 'lands on offer', icon: 'Eye', tone: 'blue' },
    { id: 'doubt', x: 300, y: 110, label: 'Doubt', sub: 'is it for me?', icon: 'CircleHelp', tone: 'coral' },
    { id: 'proof', x: 300, y: 330, label: 'Proof', sub: 'reviews, numbers', icon: 'Star', tone: 'yellow' },
    { id: 'decide', x: 500, y: 220, label: 'Decision', sub: 'weigh it up', icon: 'Scale', tone: 'violet' },
    { id: 'buy', x: 700, y: 220, label: 'Buys', sub: 'says yes', icon: 'CircleCheck', tone: 'mint' },
  ],
  links: [
    { id: 'a', from: 'see', to: 'doubt' },
    { id: 'b', from: 'see', to: 'proof' },
    { id: 'c', from: 'doubt', to: 'decide' },
    { id: 'd', from: 'proof', to: 'decide' },
    { id: 'e', from: 'decide', to: 'buy' },
  ],
}

/** The objection-handling loop of a sales conversation. */
export const objectionScene: SceneDef = {
  id: 'objection',
  nodes: [
    { crowd: true, id: 'pros', x: 110, y: 120, label: 'Prospect', sub: 'on the call', icon: 'User', tone: 'blue' },
    { id: 'obj', x: 330, y: 120, label: 'Objection', sub: 'trust meter', icon: 'TriangleAlert', tone: 'coral' },
    { id: 'ack', x: 550, y: 120, label: 'Acknowledge', sub: 'show you heard', icon: 'Handshake', tone: 'violet' },
    { id: 'ask', x: 550, y: 330, label: 'Ask', sub: 'find the real reason', icon: 'CircleHelp', tone: 'yellow' },
    { id: 'ans', x: 330, y: 330, label: 'Answer', sub: 'with proof', icon: 'Lightbulb', tone: 'blue' },
    { id: 'next', x: 110, y: 330, label: 'Next step', sub: 'agree on it', icon: 'CircleCheck', tone: 'mint' },
  ],
  links: [
    { id: 'a', from: 'pros', to: 'obj' },
    { id: 'b', from: 'obj', to: 'ack' },
    { id: 'c', from: 'ack', to: 'ask' },
    { id: 'd', from: 'ask', to: 'ans' },
    { id: 'e', from: 'ans', to: 'next' },
  ],
}

/** A 30-second video as a retention funnel. */
export const scriptScene = chain5('script', [
  ['hook', 'Hook', '0-3 s', 'Zap'],
  ['problem', 'Problem', '3-8 s', 'Frown'],
  ['solution', 'Solution', '8-18 s', 'Sparkles'],
  ['proof', 'Proof', '18-26 s', 'Video'],
  ['cta', 'Call to action', '26-30 s', 'MousePointerClick'],
])

/** Pre-production pipeline for a small shoot. */
export const shootScene = chain5(
  'shoot',
  [
    ['script', 'Script', 'locked', 'FileText'],
    ['shots', 'Shot list', 'every setup', 'Clapperboard'],
    ['call', 'Call sheet', 'who + where', 'ClipboardList'],
    ['day', 'Shoot day', 'budget used', 'Video'],
    ['edit', 'Edit', 'cut + deliver', 'Scissors'],
  ],
  false,
)


/** The 4Ps around the customer. */
export const fourPsScene: SceneDef = {
  id: 'fourps',
  nodes: [
    { id: 'cust', x: 400, y: 220, label: 'Customer', sub: 'the person you serve', icon: 'User', tone: 'mint' },
    { id: 'product', x: 150, y: 100, label: 'Product', sub: 'what you offer', icon: 'Gift', tone: 'blue' },
    { id: 'price', x: 650, y: 100, label: 'Price', sub: 'what it costs', icon: 'DollarSign', tone: 'yellow' },
    { id: 'place', x: 150, y: 340, label: 'Place', sub: 'where to buy', icon: 'Store', tone: 'violet' },
    { id: 'promo', x: 650, y: 340, label: 'Promotion', sub: 'how they hear', icon: 'Megaphone', tone: 'coral' },
  ],
  links: [
    { id: 'a', from: 'product', to: 'cust' },
    { id: 'b', from: 'price', to: 'cust' },
    { id: 'c', from: 'place', to: 'cust' },
    { id: 'd', from: 'promo', to: 'cust' },
  ],
}

/** One market split into segments, only one of which is the target. */
export const segScene: SceneDef = {
  id: 'segments',
  nodes: [
    { id: 'all', x: 110, y: 220, label: 'Everyone', sub: '10,000 people', icon: 'Globe', tone: 'blue', crowd: true },
    { id: 'p', x: 400, y: 90, label: 'Busy parents', sub: '4,000 people', icon: 'Users', tone: 'coral' },
    { id: 's', x: 400, y: 220, label: 'Students', sub: '3,000 people', icon: 'User', tone: 'yellow' },
    { id: 'a', x: 400, y: 350, label: 'Athletes', sub: '3,000 people', icon: 'Zap', tone: 'violet' },
    { id: 'offer', x: 690, y: 220, label: 'Your offer', sub: 'who actually buys', icon: 'Target', tone: 'mint' },
  ],
  links: [
    { id: 'l1', from: 'all', to: 'p' },
    { id: 'l2', from: 'all', to: 's' },
    { id: 'l3', from: 'all', to: 'a' },
    { id: 'l4', from: 'p', to: 'offer' },
    { id: 'l5', from: 's', to: 'offer' },
    { id: 'l6', from: 'a', to: 'offer' },
  ],
}

/** Five blocks in a snake: three across the top, then two back along the bottom. Rows are [id, label, sub-label, icon]. */
export function chain5(id: string, rows: [string, string, string, string][], crowd = true): SceneDef {
  const tones = ['blue', 'violet', 'yellow', 'coral', 'mint'] as const
  const pos = [[140, 95], [400, 95], [660, 95], [660, 245], [400, 245]]
  return {
    id,
    h: 350,
    nodes: rows.map(([nid, label, sub, icon], i) => ({
      id: nid, x: pos[i][0], y: pos[i][1], label, sub, icon, tone: tones[i], ...(crowd && i === 0 ? { crowd: true } : {}),
    })),
    links: rows.slice(1).map(([nid], i) => ({ id: 'abcd'[i], from: rows[i][0], to: nid })),
  }
}

/** Positioning: from the need to the reason to choose you. */
export const posScene = chain5('positioning', [
  ['need', 'Need', 'what they want', 'Heart'],
  ['alt', 'Alternatives', 'what they use now', 'Store'],
  ['diff', 'Difference', 'what only you do', 'Sparkles'],
  ['why', 'Reason', 'in one line', 'Lightbulb'],
  ['pick', 'Chosen', 'they pick you', 'CircleCheck'],
])
/** SPIN questions: Situation, Problem, Implication, Need-payoff. */
export const spinScene = chain5('spin', [
  ['buyer', 'Buyer', 'in the meeting', 'User'],
  ['sit', 'Situation', 'how it works now', 'Eye'],
  ['prob', 'Problem', 'what is hard', 'Frown'],
  ['imp', 'Implication', 'what it costs', 'TriangleAlert'],
  ['pay', 'Need-payoff', 'what fixing gives', 'Lightbulb'],
])
/** A landing page: each section can lose people. */
export const lpScene = chain5('landing', [
  ['land', 'Arrive', 'from the ad', 'Globe'],
  ['head', 'Headline', 'matches the ad', 'Type'],
  ['proof', 'Proof', 'reviews, numbers', 'Star'],
  ['form', 'Form', 'short and clear', 'Mail'],
  ['done', 'Sign-up', 'the one goal', 'CircleCheck'],
])
/** Launch phases. */
export const launchScene = chain5('launch', [
  ['tease', 'Teaser', 'build interest', 'Eye'],
  ['wait', 'Waitlist', 'collect emails', 'Mail'],
  ['open', 'Launch day', 'cart opens', 'Megaphone'],
  ['follow', 'Follow-up', 'reminders', 'Clock'],
  ['review', 'Review', 'what worked', 'Target'],
])
/** Shot sizes on a shoot. */
export const shotScene = chain5('shots', [
  ['cam', 'Camera', 'the viewpoint', 'Camera'],
  ['wide', 'Wide shot', 'where we are', 'Globe'],
  ['med', 'Medium shot', 'what happens', 'User'],
  ['close', 'Close-up', 'how it feels', 'Eye'],
  ['ins', 'Insert', 'the detail', 'Search'],
])

/** Paid ads: budget through an auction to sales. */
export const adsScene: SceneDef = {
  id: 'ads',
  nodes: [
    { id: 'bud', x: 110, y: 120, label: 'Ad budget', sub: 'what you spend', icon: 'DollarSign', tone: 'yellow' },
    { id: 'auc', x: 330, y: 120, label: 'Auction', sub: 'bid x quality', icon: 'Scale', tone: 'violet' },
    { id: 'imp', x: 550, y: 120, label: 'Impressions', sub: 'ad is shown', icon: 'Eye', tone: 'blue', crowd: true },
    { id: 'clk', x: 550, y: 330, label: 'Clicks', sub: 'they visit', icon: 'MousePointerClick', tone: 'coral' },
    { id: 'sale', x: 330, y: 330, label: 'Sales', sub: 'they buy', icon: 'ShoppingCart', tone: 'mint' },
  ],
  links: [
    { id: 'l1', from: 'bud', to: 'auc' },
    { id: 'l2', from: 'auc', to: 'imp' },
    { id: 'l3', from: 'imp', to: 'clk' },
    { id: 'l4', from: 'clk', to: 'sale' },
  ],
}

/** AIDA: Attention, Interest, Desire, Action. */
export const aidaScene: SceneDef = {
  id: 'aida',
  h: 350,
  nodes: [
    { id: 'att', x: 200, y: 95, label: 'Attention', sub: 'stop the scroll', icon: 'Eye', tone: 'blue', crowd: true },
    { id: 'int', x: 600, y: 95, label: 'Interest', sub: 'keep them reading', icon: 'Lightbulb', tone: 'violet' },
    { id: 'des', x: 600, y: 245, label: 'Desire', sub: 'make them want it', icon: 'Heart', tone: 'coral' },
    { id: 'act', x: 200, y: 245, label: 'Action', sub: 'one clear step', icon: 'MousePointerClick', tone: 'mint' },
  ],
  links: [
    { id: 'a', from: 'att', to: 'int' },
    { id: 'b', from: 'int', to: 'des' },
    { id: 'c', from: 'des', to: 'act' },
  ],
}

/** Who does what on a shoot. */
export const crewScene: SceneDef = {
  id: 'crew',
  nodes: [
    { id: 'prod', x: 400, y: 80, label: 'Producer', sub: 'money and schedule', icon: 'ClipboardList', tone: 'yellow' },
    { id: 'dir', x: 400, y: 215, label: 'Director', sub: 'the creative call', icon: 'Clapperboard', tone: 'coral' },
    { id: 'dp', x: 150, y: 350, label: 'Camera and light', sub: 'DP and gaffer', icon: 'Camera', tone: 'blue' },
    { id: 'snd', x: 400, y: 350, label: 'Sound', sub: 'clean audio', icon: 'Megaphone', tone: 'violet' },
    { id: 'ed', x: 650, y: 350, label: 'Editor', sub: 'cuts it together', icon: 'Scissors', tone: 'mint' },
  ],
  links: [
    { id: 'a', from: 'prod', to: 'dir' },
    { id: 'b', from: 'dir', to: 'dp' },
    { id: 'c', from: 'dir', to: 'snd' },
    { id: 'd', from: 'dir', to: 'ed' },
  ],
}


/** Customer journey. */
export const journeyScene = chain5('journey', [
  ['aware', 'Aware', 'sees it', 'Eye'],
  ['consider', 'Consider', 'compares', 'Search'],
  ['decide', 'Decide', 'weighs the risk', 'Scale'],
  ['buy', 'Buy', 'pays', 'ShoppingCart'],
  ['advocate', 'Advocate', 'tells friends', 'Heart'],
])
/** Sales pipeline. */
export const pipeScene = chain5('pipeline', [
  ['lead', 'Leads', 'people to contact', 'Users'],
  ['meet', 'Meetings', 'booked', 'Handshake'],
  ['prop', 'Proposals', 'sent', 'FileText'],
  ['deal', 'Deals', 'won', 'CircleCheck'],
  ['rev', 'Revenue', 'per month', 'DollarSign'],
])
/** How search works. */
export const seoScene = chain5('seo', [
  ['q', 'Searcher', 'types a query', 'Search'],
  ['crawl', 'Crawl, index', 'engine reads pages', 'Globe'],
  ['rank', 'Ranking', 'who goes first', 'Scale'],
  ['click', 'Click', 'they visit', 'MousePointerClick'],
  ['conv', 'Convert', 'they act', 'CircleCheck'],
])
/** An email send. */
export const emailScene = chain5('email', [
  ['list', 'List', 'said yes to you', 'Users'],
  ['send', 'Send', 'your message', 'Mail'],
  ['open', 'Open', 'read the subject', 'Eye'],
  ['click', 'Click', 'follow the link', 'MousePointerClick'],
  ['buy', 'Buy', 'they order', 'ShoppingCart'],
])
/** A story arc. */
export const storyScene = chain5('story', [
  ['hero', 'Hero', 'your customer', 'User'],
  ['want', 'Want', 'what they need', 'Heart'],
  ['obs', 'Obstacle', 'what blocks them', 'TriangleAlert'],
  ['guide', 'Guide', 'you help', 'Lightbulb'],
  ['win', 'Result', 'life after', 'Star'],
])

/** Price sits between cost, alternatives and value. */
export const priceScene: SceneDef = {
  id: 'pricing',
  nodes: [
    { id: 'cost', x: 110, y: 360, label: 'Your cost', sub: 'the floor', icon: 'Divide', tone: 'yellow' },
    { id: 'alt', x: 400, y: 360, label: 'Alternatives', sub: 'what else costs', icon: 'Store', tone: 'violet' },
    { id: 'value', x: 690, y: 360, label: 'Customer value', sub: 'the ceiling', icon: 'Heart', tone: 'coral' },
    { id: 'price', x: 400, y: 190, label: 'Your price', sub: 'a choice', icon: 'DollarSign', tone: 'mint' },
    { id: 'buy', x: 690, y: 190, label: 'Buyers', sub: 'who say yes', icon: 'ShoppingCart', tone: 'blue', crowd: true },
  ],
  links: [
    { id: 'l1', from: 'cost', to: 'price' },
    { id: 'l2', from: 'alt', to: 'price' },
    { id: 'l3', from: 'value', to: 'price' },
    { id: 'l4', from: 'price', to: 'buy' },
  ],
}

/** A referral loop: users invite friends who join and earn a reward for both. */
export const refScene: SceneDef = {
  id: 'referral',
  nodes: [
    { id: 'user', x: 110, y: 120, label: 'Happy user', sub: 'loves it', icon: 'Heart', tone: 'coral', crowd: true },
    { id: 'invite', x: 330, y: 120, label: 'Invites', sub: 'shares a link', icon: 'Megaphone', tone: 'violet' },
    { id: 'friend', x: 550, y: 120, label: 'Friend joins', sub: 'signs up', icon: 'Users', tone: 'blue' },
    { id: 'buy', x: 550, y: 330, label: 'Friend buys', sub: 'first order', icon: 'ShoppingCart', tone: 'mint' },
    { id: 'reward', x: 330, y: 330, label: 'Reward', sub: 'for both of them', icon: 'Gift', tone: 'yellow' },
  ],
  links: [
    { id: 'l1', from: 'user', to: 'invite' },
    { id: 'l2', from: 'invite', to: 'friend' },
    { id: 'l3', from: 'friend', to: 'buy' },
    { id: 'l4', from: 'buy', to: 'reward' },
    { id: 'l5', from: 'reward', to: 'user', bend: -30 },
  ],
}

/** One goal, four possible video formats. */
export const formatScene: SceneDef = {
  id: 'formats',
  nodes: [
    { id: 'goal', x: 110, y: 220, label: 'Your goal', sub: 'what should they do?', icon: 'Target', tone: 'blue' },
    { id: 'ad', x: 400, y: 70, label: 'Short ad', sub: '15 to 30 seconds', icon: 'Megaphone', tone: 'coral' },
    { id: 'ugc', x: 400, y: 165, label: 'Creator style', sub: 'UGC, talks to camera', icon: 'Users', tone: 'yellow' },
    { id: 'exp', x: 400, y: 260, label: 'Explainer', sub: '60 to 90 seconds', icon: 'Lightbulb', tone: 'violet' },
    { id: 'story', x: 400, y: 355, label: 'Customer story', sub: 'proof from a person', icon: 'Heart', tone: 'mint' },
    { id: 'out', x: 690, y: 220, label: 'Viewer acts', sub: 'clicks, buys, signs up', icon: 'MousePointerClick', tone: 'blue' },
  ],
  links: [
    { id: 'g1', from: 'goal', to: 'ad' },
    { id: 'g2', from: 'goal', to: 'ugc' },
    { id: 'g3', from: 'goal', to: 'exp' },
    { id: 'g4', from: 'goal', to: 'story' },
    { id: 'o1', from: 'ad', to: 'out' },
    { id: 'o2', from: 'ugc', to: 'out' },
    { id: 'o3', from: 'exp', to: 'out' },
    { id: 'o4', from: 'story', to: 'out' },
  ],
}

/** Three-point lighting. */
export const lightScene: SceneDef = {
  id: 'lighting',
  nodes: [
    { id: 'key', x: 150, y: 100, label: 'Key light', sub: 'the main light', icon: 'Sun', tone: 'yellow' },
    { id: 'fill', x: 150, y: 340, label: 'Fill light', sub: 'softens shadows', icon: 'Lightbulb', tone: 'violet' },
    { id: 'back', x: 650, y: 100, label: 'Back light', sub: 'separates from the wall', icon: 'Sparkles', tone: 'coral' },
    { id: 'subj', x: 400, y: 220, label: 'Subject', sub: 'lit and shaped', icon: 'User', tone: 'blue' },
    { id: 'cam', x: 650, y: 340, label: 'Camera', sub: 'what it records', icon: 'Camera', tone: 'mint' },
  ],
  links: [
    { id: 'a', from: 'key', to: 'subj' },
    { id: 'b', from: 'fill', to: 'subj' },
    { id: 'c', from: 'back', to: 'subj' },
    { id: 'd', from: 'subj', to: 'cam' },
  ],
}

/** Where a production budget goes. */
export const budgetScene: SceneDef = {
  id: 'budget',
  nodes: [
    { id: 'total', x: 110, y: 220, label: 'Total budget', sub: '$5,000', icon: 'DollarSign', tone: 'yellow' },
    { id: 'crew', x: 420, y: 70, label: 'Crew', sub: 'people and days', icon: 'Users', tone: 'blue' },
    { id: 'gear', x: 420, y: 165, label: 'Gear, places', sub: 'kit, locations', icon: 'Camera', tone: 'violet' },
    { id: 'talent', x: 420, y: 260, label: 'Talent', sub: 'on-screen people', icon: 'User', tone: 'coral' },
    { id: 'post', x: 420, y: 355, label: 'Edit, music', sub: 'after the shoot', icon: 'Scissors', tone: 'mint' },
  ],
  links: [
    { id: 'a', from: 'total', to: 'crew' },
    { id: 'b', from: 'total', to: 'gear' },
    { id: 'c', from: 'total', to: 'talent' },
    { id: 'd', from: 'total', to: 'post' },
  ],
}


export const researchScene = chain5('research', [
  ['q', 'Question', 'what to learn', 'CircleHelp'],
  ['who', 'Who to ask', '5 to 20 people', 'Users'],
  ['ask', 'Ask', 'open questions', 'Megaphone'],
  ['find', 'Findings', 'patterns, quotes', 'Search'],
  ['act', 'Decision', 'what changes', 'Target'],
])
export const closeScene = chain5('closing', [
  ['sum', 'Summarise', 'what you heard', 'ClipboardList'],
  ['trial', 'Trial close', 'are we on track?', 'CircleHelp'],
  ['ask', 'Ask', 'for the decision', 'Handshake'],
  ['quiet', 'Silence', 'let them think', 'Clock'],
  ['next', 'Next step', 'date and owner', 'CircleCheck'],
])
export const coldScene = chain5('cold', [
  ['res', 'Research', 'one real detail', 'Search'],
  ['subj', 'Subject', 'short, specific', 'Mail'],
  ['open', 'Opening', 'about them', 'Eye'],
  ['val', 'Value', 'one benefit', 'Gift'],
  ['ask', 'Ask', 'small and easy', 'MousePointerClick'],
])
export const frameScene = chain5('framing', [
  ['fact', 'Facts', 'the same numbers', 'Scale'],
  ['frame', 'Frame', 'how you say it', 'Type'],
  ['feel', 'Feeling', 'what it triggers', 'Heart'],
  ['choice', 'Choice', 'what they pick', 'Target'],
  ['trust', 'Trust', 'did it feel fair?', 'CircleCheck'],
])
export const editScene = chain5('editing', [
  ['rough', 'Rough cut', 'story in order', 'Clapperboard'],
  ['trim', 'Trim', 'cut the slack', 'Scissors'],
  ['sound', 'Sound', 'voice, then music', 'Megaphone'],
  ['colour', 'Colour', 'match the shots', 'Sparkles'],
  ['export', 'Export', 'per platform', 'Play'],
])
export const prepScene = chain5('prep', [
  ['script', 'Script', 'locked', 'FileText'],
  ['break', 'Breakdown', 'scene by scene', 'ClipboardList'],
  ['lists', 'Lists', 'props, wardrobe', 'Gift'],
  ['rehearse', 'Rehearse', 'walk it through', 'Users'],
  ['shoot', 'Shoot', 'ready on the day', 'Video'],
])

/** SWOT around a business. */
export const swotScene: SceneDef = {
  id: 'swot',
  nodes: [
    { id: 'biz', x: 400, y: 220, label: 'Your business', sub: 'the decision', icon: 'Store', tone: 'blue' },
    { id: 's', x: 150, y: 90, label: 'Strengths', sub: 'inside, helps', icon: 'Star', tone: 'mint' },
    { id: 'w', x: 650, y: 90, label: 'Weaknesses', sub: 'inside, hurts', icon: 'Frown', tone: 'coral' },
    { id: 'o', x: 150, y: 350, label: 'Opportunities', sub: 'outside, helps', icon: 'Lightbulb', tone: 'yellow' },
    { id: 't', x: 650, y: 350, label: 'Threats', sub: 'outside, hurts', icon: 'TriangleAlert', tone: 'violet' },
  ],
  links: [
    { id: 'a', from: 's', to: 'biz' },
    { id: 'b', from: 'w', to: 'biz' },
    { id: 'c', from: 'o', to: 'biz' },
    { id: 'd', from: 't', to: 'biz' },
  ],
}

/** An A/B test splits visitors at random. */
export const abScene: SceneDef = {
  id: 'abtest',
  nodes: [
    { id: 'vis', x: 90, y: 220, label: 'Visitors', sub: '2,000 people', icon: 'Globe', tone: 'blue', crowd: true },
    { id: 'split', x: 290, y: 220, label: 'Random split', sub: 'half and half', icon: 'Scale', tone: 'violet' },
    { id: 'a', x: 520, y: 100, label: 'Version A', sub: 'the current page', icon: 'FileText', tone: 'yellow' },
    { id: 'b', x: 520, y: 340, label: 'Version B', sub: 'one change', icon: 'Sparkles', tone: 'coral' },
    { id: 'win', x: 720, y: 220, label: 'Winner?', sub: 'compare results', icon: 'Star', tone: 'mint', w: 130 },
  ],
  links: [
    { id: 'l1', from: 'vis', to: 'split' },
    { id: 'l2', from: 'split', to: 'a' },
    { id: 'l3', from: 'split', to: 'b' },
    { id: 'l4', from: 'a', to: 'win' },
    { id: 'l5', from: 'b', to: 'win' },
  ],
}

/** Three touchpoints before one sale. */
export const attrScene: SceneDef = {
  id: 'attribution',
  nodes: [
    { id: 'ad', x: 120, y: 90, label: 'Social ad', sub: 'first touch', icon: 'Megaphone', tone: 'coral' },
    { id: 'search', x: 120, y: 220, label: 'Search', sub: 'looks you up', icon: 'Search', tone: 'violet' },
    { id: 'email', x: 120, y: 350, label: 'Email', sub: 'last touch', icon: 'Mail', tone: 'yellow' },
    { id: 'sale', x: 440, y: 220, label: 'Sale: $60', sub: 'one order', icon: 'ShoppingCart', tone: 'mint' },
    { id: 'credit', x: 690, y: 220, label: 'Who gets credit?', sub: 'depends on the model', icon: 'Scale', tone: 'blue', w: 170 },
  ],
  links: [
    { id: 'a', from: 'ad', to: 'sale' },
    { id: 'b', from: 'search', to: 'sale' },
    { id: 'c', from: 'email', to: 'sale' },
    { id: 'd', from: 'sale', to: 'credit' },
  ],
}

/** Four possible channels from one audience. */
export const channelScene: SceneDef = {
  id: 'channels',
  nodes: [
    { id: 'aud', x: 110, y: 220, label: 'Your audience', sub: 'where they spend time', icon: 'Users', tone: 'blue', crowd: true },
    { id: 'vid', x: 400, y: 70, label: 'Short video', sub: 'discovery', icon: 'Video', tone: 'coral' },
    { id: 'srch', x: 400, y: 165, label: 'Search', sub: 'people with a need', icon: 'Search', tone: 'violet' },
    { id: 'comm', x: 400, y: 260, label: 'Community', sub: 'trust, answers', icon: 'Users', tone: 'yellow' },
    { id: 'mail', x: 400, y: 355, label: 'Email', sub: 'owned reach', icon: 'Mail', tone: 'mint' },
    { id: 'cust', x: 690, y: 220, label: 'Customers', sub: 'what you measure', icon: 'ShoppingCart', tone: 'blue' },
  ],
  links: [
    { id: 'h1', from: 'aud', to: 'vid' },
    { id: 'h2', from: 'aud', to: 'srch' },
    { id: 'h3', from: 'aud', to: 'comm' },
    { id: 'h4', from: 'aud', to: 'mail' },
    { id: 'o1', from: 'vid', to: 'cust' },
    { id: 'o2', from: 'srch', to: 'cust' },
    { id: 'o3', from: 'comm', to: 'cust' },
    { id: 'o4', from: 'mail', to: 'cust' },
  ],
}
