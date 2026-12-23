"use strict";

// tools/extract.ts
var import_node_fs = require("node:fs");

// src/content/scenes.ts
var fl = (route, rate, kind, pass, back) => ({
  route,
  rate,
  kind,
  pass,
  back
});
var marketScene = {
  id: "market",
  nodes: [
    { id: "prob", x: 140, y: 100, label: "Problem", sub: "what hurts", icon: "Frown", tone: "coral" },
    { id: "research", x: 400, y: 100, label: "Listen", sub: "talk + data", icon: "Search", tone: "blue" },
    { id: "offer", x: 660, y: 100, label: "Offer", sub: "what you promise", icon: "Gift", tone: "yellow" },
    { id: "msg", x: 660, y: 340, label: "Message", sub: "words + channel", icon: "Megaphone", tone: "violet" },
    { id: "buy", x: 400, y: 340, label: "Purchase", sub: "fair exchange", icon: "ShoppingCart", tone: "mint" },
    { id: "loyal", x: 140, y: 340, label: "Loyalty", sub: "repeat + referrals", icon: "Repeat", tone: "mint" }
  ],
  links: [
    { id: "a", from: "prob", to: "research" },
    { id: "b", from: "research", to: "offer" },
    { id: "c", from: "offer", to: "msg" },
    { id: "d", from: "msg", to: "buy" },
    { id: "e", from: "buy", to: "loyal" },
    { id: "f", from: "loyal", to: "prob" }
  ]
};
var funnelScene = {
  id: "funnel",
  nodes: [
    { crowd: true, id: "visit", x: 110, y: 120, label: "Visitors", sub: "arrive", icon: "Globe", tone: "blue" },
    { id: "engaged", x: 330, y: 120, label: "Engaged", sub: "read + click", icon: "Eye", tone: "violet" },
    { id: "signup", x: 550, y: 120, label: "Sign-ups", sub: "leave an email", icon: "Mail", tone: "yellow" },
    { id: "buy", x: 550, y: 330, label: "Customers", sub: "pay", icon: "CreditCard", tone: "mint" },
    { id: "refer", x: 330, y: 330, label: "Referrals", sub: "bring friends", icon: "Repeat", tone: "coral" }
  ],
  links: [
    { id: "l1", from: "visit", to: "engaged" },
    { id: "l2", from: "engaged", to: "signup" },
    { id: "l3", from: "signup", to: "buy" },
    { id: "l4", from: "buy", to: "refer" },
    { id: "l5", from: "refer", to: "visit", bend: -30 }
  ]
};
var pageScene = {
  id: "page",
  nodes: [
    { crowd: true, id: "see", x: 100, y: 220, label: "Visitor", sub: "lands on offer", icon: "Eye", tone: "blue" },
    { id: "doubt", x: 300, y: 110, label: "Doubt", sub: "is it for me?", icon: "CircleHelp", tone: "coral" },
    { id: "proof", x: 300, y: 330, label: "Proof", sub: "reviews, numbers", icon: "Star", tone: "yellow" },
    { id: "decide", x: 500, y: 220, label: "Decision", sub: "weigh it up", icon: "Scale", tone: "violet" },
    { id: "buy", x: 700, y: 220, label: "Buys", sub: "says yes", icon: "CircleCheck", tone: "mint" }
  ],
  links: [
    { id: "a", from: "see", to: "doubt" },
    { id: "b", from: "see", to: "proof" },
    { id: "c", from: "doubt", to: "decide" },
    { id: "d", from: "proof", to: "decide" },
    { id: "e", from: "decide", to: "buy" }
  ]
};
var objectionScene = {
  id: "objection",
  nodes: [
    { crowd: true, id: "pros", x: 110, y: 120, label: "Prospect", sub: "on the call", icon: "User", tone: "blue" },
    { id: "obj", x: 330, y: 120, label: "Objection", sub: "trust meter", icon: "TriangleAlert", tone: "coral" },
    { id: "ack", x: 550, y: 120, label: "Acknowledge", sub: "show you heard", icon: "Handshake", tone: "violet" },
    { id: "ask", x: 550, y: 330, label: "Ask", sub: "find the real reason", icon: "CircleHelp", tone: "yellow" },
    { id: "ans", x: 330, y: 330, label: "Answer", sub: "with proof", icon: "Lightbulb", tone: "blue" },
    { id: "next", x: 110, y: 330, label: "Next step", sub: "agree on it", icon: "CircleCheck", tone: "mint" }
  ],
  links: [
    { id: "a", from: "pros", to: "obj" },
    { id: "b", from: "obj", to: "ack" },
    { id: "c", from: "ack", to: "ask" },
    { id: "d", from: "ask", to: "ans" },
    { id: "e", from: "ans", to: "next" }
  ]
};
var scriptScene = chain5("script", [
  ["hook", "Hook", "0-3 s", "Zap"],
  ["problem", "Problem", "3-8 s", "Frown"],
  ["solution", "Solution", "8-18 s", "Sparkles"],
  ["proof", "Proof", "18-26 s", "Video"],
  ["cta", "Call to action", "26-30 s", "MousePointerClick"]
]);
var shootScene = chain5(
  "shoot",
  [
    ["script", "Script", "locked", "FileText"],
    ["shots", "Shot list", "every setup", "Clapperboard"],
    ["call", "Call sheet", "who + where", "ClipboardList"],
    ["day", "Shoot day", "budget used", "Video"],
    ["edit", "Edit", "cut + deliver", "Scissors"]
  ],
  false
);
var fourPsScene = {
  id: "fourps",
  nodes: [
    { id: "cust", x: 400, y: 220, label: "Customer", sub: "the person you serve", icon: "User", tone: "mint" },
    { id: "product", x: 150, y: 100, label: "Product", sub: "what you offer", icon: "Gift", tone: "blue" },
    { id: "price", x: 650, y: 100, label: "Price", sub: "what it costs", icon: "DollarSign", tone: "yellow" },
    { id: "place", x: 150, y: 340, label: "Place", sub: "where to buy", icon: "Store", tone: "violet" },
    { id: "promo", x: 650, y: 340, label: "Promotion", sub: "how they hear", icon: "Megaphone", tone: "coral" }
  ],
  links: [
    { id: "a", from: "product", to: "cust" },
    { id: "b", from: "price", to: "cust" },
    { id: "c", from: "place", to: "cust" },
    { id: "d", from: "promo", to: "cust" }
  ]
};
var segScene = {
  id: "segments",
  nodes: [
    { id: "all", x: 110, y: 220, label: "Everyone", sub: "10,000 people", icon: "Globe", tone: "blue", crowd: true },
    { id: "p", x: 400, y: 90, label: "Busy parents", sub: "4,000 people", icon: "Users", tone: "coral" },
    { id: "s", x: 400, y: 220, label: "Students", sub: "3,000 people", icon: "User", tone: "yellow" },
    { id: "a", x: 400, y: 350, label: "Athletes", sub: "3,000 people", icon: "Zap", tone: "violet" },
    { id: "offer", x: 690, y: 220, label: "Your offer", sub: "who actually buys", icon: "Target", tone: "mint" }
  ],
  links: [
    { id: "l1", from: "all", to: "p" },
    { id: "l2", from: "all", to: "s" },
    { id: "l3", from: "all", to: "a" },
    { id: "l4", from: "p", to: "offer" },
    { id: "l5", from: "s", to: "offer" },
    { id: "l6", from: "a", to: "offer" }
  ]
};
function chain5(id, rows, crowd = true) {
  const tones = ["blue", "violet", "yellow", "coral", "mint"];
  const pos = [[140, 95], [400, 95], [660, 95], [660, 245], [400, 245]];
  return {
    id,
    h: 350,
    nodes: rows.map(([nid, label, sub, icon], i) => ({
      id: nid,
      x: pos[i][0],
      y: pos[i][1],
      label,
      sub,
      icon,
      tone: tones[i],
      ...crowd && i === 0 ? { crowd: true } : {}
    })),
    links: rows.slice(1).map(([nid], i) => ({ id: "abcd"[i], from: rows[i][0], to: nid }))
  };
}
var posScene = chain5("positioning", [
  ["need", "Need", "what they want", "Heart"],
  ["alt", "Alternatives", "what they use now", "Store"],
  ["diff", "Difference", "what only you do", "Sparkles"],
  ["why", "Reason", "in one line", "Lightbulb"],
  ["pick", "Chosen", "they pick you", "CircleCheck"]
]);
var spinScene = chain5("spin", [
  ["buyer", "Buyer", "in the meeting", "User"],
  ["sit", "Situation", "how it works now", "Eye"],
  ["prob", "Problem", "what is hard", "Frown"],
  ["imp", "Implication", "what it costs", "TriangleAlert"],
  ["pay", "Need-payoff", "what fixing gives", "Lightbulb"]
]);
var lpScene = chain5("landing", [
  ["land", "Arrive", "from the ad", "Globe"],
  ["head", "Headline", "matches the ad", "Type"],
  ["proof", "Proof", "reviews, numbers", "Star"],
  ["form", "Form", "short and clear", "Mail"],
  ["done", "Sign-up", "the one goal", "CircleCheck"]
]);
var launchScene = chain5("launch", [
  ["tease", "Teaser", "build interest", "Eye"],
  ["wait", "Waitlist", "collect emails", "Mail"],
  ["open", "Launch day", "cart opens", "Megaphone"],
  ["follow", "Follow-up", "reminders", "Clock"],
  ["review", "Review", "what worked", "Target"]
]);
var shotScene = chain5("shots", [
  ["cam", "Camera", "the viewpoint", "Camera"],
  ["wide", "Wide shot", "where we are", "Globe"],
  ["med", "Medium shot", "what happens", "User"],
  ["close", "Close-up", "how it feels", "Eye"],
  ["ins", "Insert", "the detail", "Search"]
]);
var adsScene = {
  id: "ads",
  nodes: [
    { id: "bud", x: 110, y: 120, label: "Ad budget", sub: "what you spend", icon: "DollarSign", tone: "yellow" },
    { id: "auc", x: 330, y: 120, label: "Auction", sub: "bid x quality", icon: "Scale", tone: "violet" },
    { id: "imp", x: 550, y: 120, label: "Impressions", sub: "ad is shown", icon: "Eye", tone: "blue", crowd: true },
    { id: "clk", x: 550, y: 330, label: "Clicks", sub: "they visit", icon: "MousePointerClick", tone: "coral" },
    { id: "sale", x: 330, y: 330, label: "Sales", sub: "they buy", icon: "ShoppingCart", tone: "mint" }
  ],
  links: [
    { id: "l1", from: "bud", to: "auc" },
    { id: "l2", from: "auc", to: "imp" },
    { id: "l3", from: "imp", to: "clk" },
    { id: "l4", from: "clk", to: "sale" }
  ]
};
var aidaScene = {
  id: "aida",
  h: 350,
  nodes: [
    { id: "att", x: 200, y: 95, label: "Attention", sub: "stop the scroll", icon: "Eye", tone: "blue", crowd: true },
    { id: "int", x: 600, y: 95, label: "Interest", sub: "keep them reading", icon: "Lightbulb", tone: "violet" },
    { id: "des", x: 600, y: 245, label: "Desire", sub: "make them want it", icon: "Heart", tone: "coral" },
    { id: "act", x: 200, y: 245, label: "Action", sub: "one clear step", icon: "MousePointerClick", tone: "mint" }
  ],
  links: [
    { id: "a", from: "att", to: "int" },
    { id: "b", from: "int", to: "des" },
    { id: "c", from: "des", to: "act" }
  ]
};
var crewScene = {
  id: "crew",
  nodes: [
    { id: "prod", x: 400, y: 80, label: "Producer", sub: "money and schedule", icon: "ClipboardList", tone: "yellow" },
    { id: "dir", x: 400, y: 215, label: "Director", sub: "the creative call", icon: "Clapperboard", tone: "coral" },
    { id: "dp", x: 150, y: 350, label: "Camera and light", sub: "DP and gaffer", icon: "Camera", tone: "blue" },
    { id: "snd", x: 400, y: 350, label: "Sound", sub: "clean audio", icon: "Megaphone", tone: "violet" },
    { id: "ed", x: 650, y: 350, label: "Editor", sub: "cuts it together", icon: "Scissors", tone: "mint" }
  ],
  links: [
    { id: "a", from: "prod", to: "dir" },
    { id: "b", from: "dir", to: "dp" },
    { id: "c", from: "dir", to: "snd" },
    { id: "d", from: "dir", to: "ed" }
  ]
};
var journeyScene = chain5("journey", [
  ["aware", "Aware", "sees it", "Eye"],
  ["consider", "Consider", "compares", "Search"],
  ["decide", "Decide", "weighs the risk", "Scale"],
  ["buy", "Buy", "pays", "ShoppingCart"],
  ["advocate", "Advocate", "tells friends", "Heart"]
]);
var pipeScene = chain5("pipeline", [
  ["lead", "Leads", "people to contact", "Users"],
  ["meet", "Meetings", "booked", "Handshake"],
  ["prop", "Proposals", "sent", "FileText"],
  ["deal", "Deals", "won", "CircleCheck"],
  ["rev", "Revenue", "per month", "DollarSign"]
]);
var seoScene = chain5("seo", [
  ["q", "Searcher", "types a query", "Search"],
  ["crawl", "Crawl, index", "engine reads pages", "Globe"],
  ["rank", "Ranking", "who goes first", "Scale"],
  ["click", "Click", "they visit", "MousePointerClick"],
  ["conv", "Convert", "they act", "CircleCheck"]
]);
var emailScene = chain5("email", [
  ["list", "List", "said yes to you", "Users"],
  ["send", "Send", "your message", "Mail"],
  ["open", "Open", "read the subject", "Eye"],
  ["click", "Click", "follow the link", "MousePointerClick"],
  ["buy", "Buy", "they order", "ShoppingCart"]
]);
var storyScene = chain5("story", [
  ["hero", "Hero", "your customer", "User"],
  ["want", "Want", "what they need", "Heart"],
  ["obs", "Obstacle", "what blocks them", "TriangleAlert"],
  ["guide", "Guide", "you help", "Lightbulb"],
  ["win", "Result", "life after", "Star"]
]);
var priceScene = {
  id: "pricing",
  nodes: [
    { id: "cost", x: 110, y: 360, label: "Your cost", sub: "the floor", icon: "Divide", tone: "yellow" },
    { id: "alt", x: 400, y: 360, label: "Alternatives", sub: "what else costs", icon: "Store", tone: "violet" },
    { id: "value", x: 690, y: 360, label: "Customer value", sub: "the ceiling", icon: "Heart", tone: "coral" },
    { id: "price", x: 400, y: 190, label: "Your price", sub: "a choice", icon: "DollarSign", tone: "mint" },
    { id: "buy", x: 690, y: 190, label: "Buyers", sub: "who say yes", icon: "ShoppingCart", tone: "blue", crowd: true }
  ],
  links: [
    { id: "l1", from: "cost", to: "price" },
    { id: "l2", from: "alt", to: "price" },
    { id: "l3", from: "value", to: "price" },
    { id: "l4", from: "price", to: "buy" }
  ]
};
var refScene = {
  id: "referral",
  nodes: [
    { id: "user", x: 110, y: 120, label: "Happy user", sub: "loves it", icon: "Heart", tone: "coral", crowd: true },
    { id: "invite", x: 330, y: 120, label: "Invites", sub: "shares a link", icon: "Megaphone", tone: "violet" },
    { id: "friend", x: 550, y: 120, label: "Friend joins", sub: "signs up", icon: "Users", tone: "blue" },
    { id: "buy", x: 550, y: 330, label: "Friend buys", sub: "first order", icon: "ShoppingCart", tone: "mint" },
    { id: "reward", x: 330, y: 330, label: "Reward", sub: "for both of them", icon: "Gift", tone: "yellow" }
  ],
  links: [
    { id: "l1", from: "user", to: "invite" },
    { id: "l2", from: "invite", to: "friend" },
    { id: "l3", from: "friend", to: "buy" },
    { id: "l4", from: "buy", to: "reward" },
    { id: "l5", from: "reward", to: "user", bend: -30 }
  ]
};
var formatScene = {
  id: "formats",
  nodes: [
    { id: "goal", x: 110, y: 220, label: "Your goal", sub: "what should they do?", icon: "Target", tone: "blue" },
    { id: "ad", x: 400, y: 70, label: "Short ad", sub: "15 to 30 seconds", icon: "Megaphone", tone: "coral" },
    { id: "ugc", x: 400, y: 165, label: "Creator style", sub: "UGC, talks to camera", icon: "Users", tone: "yellow" },
    { id: "exp", x: 400, y: 260, label: "Explainer", sub: "60 to 90 seconds", icon: "Lightbulb", tone: "violet" },
    { id: "story", x: 400, y: 355, label: "Customer story", sub: "proof from a person", icon: "Heart", tone: "mint" },
    { id: "out", x: 690, y: 220, label: "Viewer acts", sub: "clicks, buys, signs up", icon: "MousePointerClick", tone: "blue" }
  ],
  links: [
    { id: "g1", from: "goal", to: "ad" },
    { id: "g2", from: "goal", to: "ugc" },
    { id: "g3", from: "goal", to: "exp" },
    { id: "g4", from: "goal", to: "story" },
    { id: "o1", from: "ad", to: "out" },
    { id: "o2", from: "ugc", to: "out" },
    { id: "o3", from: "exp", to: "out" },
    { id: "o4", from: "story", to: "out" }
  ]
};
var lightScene = {
  id: "lighting",
  nodes: [
    { id: "key", x: 150, y: 100, label: "Key light", sub: "the main light", icon: "Sun", tone: "yellow" },
    { id: "fill", x: 150, y: 340, label: "Fill light", sub: "softens shadows", icon: "Lightbulb", tone: "violet" },
    { id: "back", x: 650, y: 100, label: "Back light", sub: "separates from the wall", icon: "Sparkles", tone: "coral" },
    { id: "subj", x: 400, y: 220, label: "Subject", sub: "lit and shaped", icon: "User", tone: "blue" },
    { id: "cam", x: 650, y: 340, label: "Camera", sub: "what it records", icon: "Camera", tone: "mint" }
  ],
  links: [
    { id: "a", from: "key", to: "subj" },
    { id: "b", from: "fill", to: "subj" },
    { id: "c", from: "back", to: "subj" },
    { id: "d", from: "subj", to: "cam" }
  ]
};
var budgetScene = {
  id: "budget",
  nodes: [
    { id: "total", x: 110, y: 220, label: "Total budget", sub: "$5,000", icon: "DollarSign", tone: "yellow" },
    { id: "crew", x: 420, y: 70, label: "Crew", sub: "people and days", icon: "Users", tone: "blue" },
    { id: "gear", x: 420, y: 165, label: "Gear, places", sub: "kit, locations", icon: "Camera", tone: "violet" },
    { id: "talent", x: 420, y: 260, label: "Talent", sub: "on-screen people", icon: "User", tone: "coral" },
    { id: "post", x: 420, y: 355, label: "Edit, music", sub: "after the shoot", icon: "Scissors", tone: "mint" }
  ],
  links: [
    { id: "a", from: "total", to: "crew" },
    { id: "b", from: "total", to: "gear" },
    { id: "c", from: "total", to: "talent" },
    { id: "d", from: "total", to: "post" }
  ]
};
var researchScene = chain5("research", [
  ["q", "Question", "what to learn", "CircleHelp"],
  ["who", "Who to ask", "5 to 20 people", "Users"],
  ["ask", "Ask", "open questions", "Megaphone"],
  ["find", "Findings", "patterns, quotes", "Search"],
  ["act", "Decision", "what changes", "Target"]
]);
var closeScene = chain5("closing", [
  ["sum", "Summarise", "what you heard", "ClipboardList"],
  ["trial", "Trial close", "are we on track?", "CircleHelp"],
  ["ask", "Ask", "for the decision", "Handshake"],
  ["quiet", "Silence", "let them think", "Clock"],
  ["next", "Next step", "date and owner", "CircleCheck"]
]);
var coldScene = chain5("cold", [
  ["res", "Research", "one real detail", "Search"],
  ["subj", "Subject", "short, specific", "Mail"],
  ["open", "Opening", "about them", "Eye"],
  ["val", "Value", "one benefit", "Gift"],
  ["ask", "Ask", "small and easy", "MousePointerClick"]
]);
var frameScene = chain5("framing", [
  ["fact", "Facts", "the same numbers", "Scale"],
  ["frame", "Frame", "how you say it", "Type"],
  ["feel", "Feeling", "what it triggers", "Heart"],
  ["choice", "Choice", "what they pick", "Target"],
  ["trust", "Trust", "did it feel fair?", "CircleCheck"]
]);
var editScene = chain5("editing", [
  ["rough", "Rough cut", "story in order", "Clapperboard"],
  ["trim", "Trim", "cut the slack", "Scissors"],
  ["sound", "Sound", "voice, then music", "Megaphone"],
  ["colour", "Colour", "match the shots", "Sparkles"],
  ["export", "Export", "per platform", "Play"]
]);
var prepScene = chain5("prep", [
  ["script", "Script", "locked", "FileText"],
  ["break", "Breakdown", "scene by scene", "ClipboardList"],
  ["lists", "Lists", "props, wardrobe", "Gift"],
  ["rehearse", "Rehearse", "walk it through", "Users"],
  ["shoot", "Shoot", "ready on the day", "Video"]
]);
var swotScene = {
  id: "swot",
  nodes: [
    { id: "biz", x: 400, y: 220, label: "Your business", sub: "the decision", icon: "Store", tone: "blue" },
    { id: "s", x: 150, y: 90, label: "Strengths", sub: "inside, helps", icon: "Star", tone: "mint" },
    { id: "w", x: 650, y: 90, label: "Weaknesses", sub: "inside, hurts", icon: "Frown", tone: "coral" },
    { id: "o", x: 150, y: 350, label: "Opportunities", sub: "outside, helps", icon: "Lightbulb", tone: "yellow" },
    { id: "t", x: 650, y: 350, label: "Threats", sub: "outside, hurts", icon: "TriangleAlert", tone: "violet" }
  ],
  links: [
    { id: "a", from: "s", to: "biz" },
    { id: "b", from: "w", to: "biz" },
    { id: "c", from: "o", to: "biz" },
    { id: "d", from: "t", to: "biz" }
  ]
};
var abScene = {
  id: "abtest",
  nodes: [
    { id: "vis", x: 90, y: 220, label: "Visitors", sub: "2,000 people", icon: "Globe", tone: "blue", crowd: true },
    { id: "split", x: 290, y: 220, label: "Random split", sub: "half and half", icon: "Scale", tone: "violet" },
    { id: "a", x: 520, y: 100, label: "Version A", sub: "the current page", icon: "FileText", tone: "yellow" },
    { id: "b", x: 520, y: 340, label: "Version B", sub: "one change", icon: "Sparkles", tone: "coral" },
    { id: "win", x: 720, y: 220, label: "Winner?", sub: "compare results", icon: "Star", tone: "mint", w: 130 }
  ],
  links: [
    { id: "l1", from: "vis", to: "split" },
    { id: "l2", from: "split", to: "a" },
    { id: "l3", from: "split", to: "b" },
    { id: "l4", from: "a", to: "win" },
    { id: "l5", from: "b", to: "win" }
  ]
};
var attrScene = {
  id: "attribution",
  nodes: [
    { id: "ad", x: 120, y: 90, label: "Social ad", sub: "first touch", icon: "Megaphone", tone: "coral" },
    { id: "search", x: 120, y: 220, label: "Search", sub: "looks you up", icon: "Search", tone: "violet" },
    { id: "email", x: 120, y: 350, label: "Email", sub: "last touch", icon: "Mail", tone: "yellow" },
    { id: "sale", x: 440, y: 220, label: "Sale: $60", sub: "one order", icon: "ShoppingCart", tone: "mint" },
    { id: "credit", x: 690, y: 220, label: "Who gets credit?", sub: "depends on the model", icon: "Scale", tone: "blue", w: 170 }
  ],
  links: [
    { id: "a", from: "ad", to: "sale" },
    { id: "b", from: "search", to: "sale" },
    { id: "c", from: "email", to: "sale" },
    { id: "d", from: "sale", to: "credit" }
  ]
};
var channelScene = {
  id: "channels",
  nodes: [
    { id: "aud", x: 110, y: 220, label: "Your audience", sub: "where they spend time", icon: "Users", tone: "blue", crowd: true },
    { id: "vid", x: 400, y: 70, label: "Short video", sub: "discovery", icon: "Video", tone: "coral" },
    { id: "srch", x: 400, y: 165, label: "Search", sub: "people with a need", icon: "Search", tone: "violet" },
    { id: "comm", x: 400, y: 260, label: "Community", sub: "trust, answers", icon: "Users", tone: "yellow" },
    { id: "mail", x: 400, y: 355, label: "Email", sub: "owned reach", icon: "Mail", tone: "mint" },
    { id: "cust", x: 690, y: 220, label: "Customers", sub: "what you measure", icon: "ShoppingCart", tone: "blue" }
  ],
  links: [
    { id: "h1", from: "aud", to: "vid" },
    { id: "h2", from: "aud", to: "srch" },
    { id: "h3", from: "aud", to: "comm" },
    { id: "h4", from: "aud", to: "mail" },
    { id: "o1", from: "vid", to: "cust" },
    { id: "o2", from: "srch", to: "cust" },
    { id: "o3", from: "comm", to: "cust" },
    { id: "o4", from: "mail", to: "cust" }
  ]
};

// src/content/blueprints.ts
var f = (rate, pass) => ({
  show: ["visit", "engaged", "signup", "buy"],
  counts: true,
  unit: 10,
  flows: [fl(["l1", "l2", "l3"], rate, "visit", pass)]
});
var blueprints = [
  {
    id: "local-shop",
    title: "A local shop launch",
    desc: "A neighbourhood bakery, salon or store winning its first regular customers.",
    range: "$100 to $10K / month",
    icon: "Store",
    scene: funnelScene,
    metricLabels: { reach: "Reach / mo", leads: "Leads", cust: "Customers", rev: "Revenue (illustr.)" },
    tags: ["Local", "Low budget", "Word of mouth"],
    stages: [
      {
        label: "$100",
        title: "Free and nearly free",
        body: "At this size, your time is the budget. Win the first 20 customers by hand and learn what they say.",
        items: [
          { name: "Google Business profile", text: "Claim it, add photos, hours and a phone number. Ask every happy customer for a review." },
          { name: "One flyer + one social account", text: "Pick one channel where neighbours already are and post at set times." },
          { name: "Customer conversations", text: "Ask 5 people why they chose you, and use their words." }
        ],
        state: { ...f(3, [0.3, 0.2, 0.4]), labels: { visit: "Walk-ins + profile", engaged: "Ask / browse", signup: "Leave contact" } },
        metrics: { reach: "800", leads: "50", cust: "20", rev: "$600" }
      },
      {
        label: "$500",
        title: "Add a simple offer",
        body: "A clear first-visit offer and a basic local ad turn browsers into customers.",
        items: [
          { name: "First-visit offer", text: "E.g. a free coffee with the first order. Real cost, clear limit." },
          { name: "Local social ads", text: "Target a 3 km radius, one ad, one landing page." },
          { name: "Loyalty card", text: "Buy 9, get the 10th free: starts the loyalty loop." }
        ],
        state: f(5, [0.35, 0.25, 0.4]),
        metrics: { reach: "4,000", leads: "200", cust: "70", rev: "$2,100" }
      },
      {
        label: "$2K",
        title: "Test and measure",
        body: "Now you have enough traffic to compare two versions and track CAC.",
        items: [
          { name: "Two ads, one budget", text: "Run two headlines for a week and keep the winner." },
          { name: "Email / SMS list", text: "Collect contacts at the till; send one useful message a week." },
          { name: "Referral reward", text: "Both sides get a small reward when a friend orders." }
        ],
        state: f(7, [0.4, 0.3, 0.45]),
        metrics: { reach: "15,000", leads: "900", cust: "300", rev: "$9,000" }
      },
      {
        label: "$10K",
        title: "A repeatable system",
        body: "Roles, tracking and a content calendar, with someone responsible for results.",
        items: [
          { name: "Part-time marketer", text: "Owns the calendar, ads and reporting." },
          { name: "Video + creators", text: "Short videos from staff and local creators." },
          { name: "Dashboard", text: "Weekly: reach, leads, customers, CAC, repeat rate." }
        ],
        state: f(10, [0.45, 0.35, 0.5]),
        metrics: { reach: "60,000", leads: "4,000", cust: "1,400", rev: "$42,000" }
      }
    ]
  },
  {
    id: "product-ad",
    title: "A 60-second product ad",
    desc: "From a phone-and-friends shoot to a full commercial crew.",
    range: "$200 to $200K",
    icon: "Clapperboard",
    scene: shootScene,
    metricLabels: { crew: "Crew", days: "Shoot days", gear: "Gear", budget: "Budget" },
    tags: ["Video", "Production", "Budget"],
    stages: [
      {
        label: "$200",
        title: "Phone, window light, a mic",
        body: "One person, one location, one day. The idea and the script matter more than anything else.",
        items: [
          { name: "Crew", text: "You plus a friend holding a reflector." },
          { name: "Gear", text: "A recent phone, a $20 lavalier mic, window light." },
          { name: "Plan", text: "One-page script, 6-shot list, 2-hour shoot." }
        ],
        state: { hl: "day", meters: { day: 0.06 }, flows: [fl(["a", "b", "c", "d"], 1.2, "cash")] },
        metrics: { crew: "1 to 2", days: "\xBD", gear: "Phone + mic", budget: "$200" }
      },
      {
        label: "$2K",
        title: "A small hired crew",
        body: "A camera operator and a sound person lift quality a lot, and let you direct.",
        items: [
          { name: "Crew", text: "Director (you), camera op, sound, one assistant." },
          { name: "Gear", text: "Rented camera package, two lights, a boom mic." },
          { name: "Plan", text: "Scene breakdown, shot list, schedule and a call sheet." }
        ],
        state: { hl: "day", meters: { day: 0.25 }, flows: [fl(["a", "b", "c", "d"], 1.2, "cash")] },
        metrics: { crew: "3 to 4", days: "1", gear: "Rental package", budget: "$2,000" }
      },
      {
        label: "$20K",
        title: "Professional production",
        body: "Producer, DP, gaffer, art direction and talent. Planning becomes a job of its own.",
        items: [
          { name: "Crew", text: "Producer, director, DP, gaffer, sound, art, editor." },
          { name: "Talent", text: "Cast actors with signed releases." },
          { name: "Plan", text: "Two-day schedule, location permits, insurance, approvals." }
        ],
        state: { hl: "day", meters: { day: 0.6 }, flows: [fl(["a", "b", "c", "d"], 1.2, "cash")] },
        metrics: { crew: "8 to 12", days: "2", gear: "Cinema package", budget: "$20,000" }
      },
      {
        label: "$200K",
        title: "Full commercial campaign",
        body: "A production company, agency review, multiple versions and a media plan around the film.",
        items: [
          { name: "Team", text: "Agency, production company, 30+ crew, post-production." },
          { name: "Versions", text: "Cut-downs for each platform: 60, 30, 15 and 6 seconds." },
          { name: "Risk", text: "Insurance, legal review, contingency, formal approval rounds." }
        ],
        state: { hl: "day", meters: { day: 0.95 }, flows: [fl(["a", "b", "c", "d"], 1.2, "cash")] },
        metrics: { crew: "30+", days: "3 to 5", gear: "Full unit", budget: "$200,000" }
      }
    ]
  }
];

// src/content/lessons2.ts
var fourPs = {
  slug: "the-4ps",
  track: "fundamentals",
  title: "The 4Ps and 7Ps",
  minutes: 8,
  level: "Beginner",
  hook: "Four choices decide how a customer meets your offer. Get all four to agree.",
  learn: [
    { text: "What the 4Ps are and why they work together", step: 1 },
    { text: "How to set a price from cost and value", step: 2 },
    { text: "How to choose where to sell", step: 3 },
    { text: "How to promote in the customer's words", step: 4 },
    { text: "What the extra 3Ps add for services", step: 5 }
  ],
  metrics: [
    { id: "price", label: "Price", icon: "DollarSign" },
    { id: "cost", label: "Cost to make", icon: "Divide" },
    { id: "margin", label: "Margin", icon: "Percent" }
  ],
  scene: fourPsScene,
  cheat: [
    "4Ps: Product, Price, Place, Promotion. Start from the customer.",
    "Margin = (price \u2212 cost) \xF7 price.",
    "7Ps for services add People, Process and Physical evidence.",
    "If one P is wrong, the other three cannot rescue it."
  ],
  steps: [
    {
      tag: "PROBLEM",
      title: "Four levers around one customer",
      body: `The marketing mix, popularised by E. Jerome McCarthy and Philip Kotler, names four things you control: the **product**, its **price**, the **place** where it is sold, and the **promotion** that tells people about it.

They are not four separate jobs. A great product at the wrong price in the wrong shop still fails.`,
      example: {
        label: "Example",
        text: `A steel bottle that keeps coffee hot for 11 hours. Priced at $4 it looks cheap and nobody trusts it. Priced at $39 but sold only in a hardware shop, office workers never see it. Each choice has to fit the same customer.`
      },
      note: { label: "Key idea", text: "Decide who the customer is first. The four Ps are choices you make for them." },
      state: {
        hl: "cust",
        flows: [fl(["a"], 0.7, "msg"), fl(["b"], 0.7, "cash"), fl(["c"], 0.7, "visit"), fl(["d"], 0.7, "lead")]
      }
    },
    {
      tag: "EXAMPLE",
      title: "Product and price: do the sum",
      body: `Price has three anchors: what it costs you, what it is worth to the customer, and what alternatives cost. The price must sit above your cost and inside what the customer will accept.`,
      example: {
        label: "Worked example",
        text: `Bottle cost to make and ship: $16.
Supermarket flask: $15. Premium brand: $59.
You choose $39: clearly better than the flask, clearly cheaper than the premium brand.

Margin = ($39 \u2212 $16) \xF7 $39 = $23 \xF7 $39 = 59%.`
      },
      state: {
        show: ["product", "price", "cust"],
        hl: "price",
        flows: [fl(["a"], 0.8, "msg"), fl(["b"], 0.8, "cash")],
        calc: ["Price $39 \u2212 cost $16 = $23", "$23 \xF7 $39 = 59% margin"]
      },
      metrics: { price: "$39", cost: "$16", margin: "59%" }
    },
    {
      tag: "TECHNIQUE",
      title: "Place: be where they already look",
      body: `Place means every way the customer can get the product: shops, a website, a delivery app, a stand. Choose the few places where your target customer already looks, not every place you can reach.`,
      example: {
        label: "Example",
        text: `The bottle sells on its own website and in 3 caf\xE9s near big offices, where people carry coffee all day. It stays out of supermarkets: the price looks high there, and the margin shrinks.`
      },
      note: { label: "Pitfall", text: "Every new place has a cost: stock, staff, fees, support. Add one at a time." },
      state: { show: ["product", "price", "place", "cust"], hl: "place", flows: [fl(["c"], 1.2, "visit", [1], true)] }
    },
    {
      tag: "TECHNIQUE",
      title: "Promotion: tell them in their words",
      body: `Promotion is everything that makes people aware and interested: ads, content, packaging, word of mouth, discounts. Use the words customers use, and put it where the place is.`,
      example: {
        label: "Before / after",
        text: `Before: "Introducing our innovative thermal hydration solution."

After: "Still hot at 5 pm. Coffee that lasts the whole workday."

A counter card in each caf\xE9 says the same thing, with the price.`
      },
      state: { hl: "promo", flows: [fl(["d"], 1.4, "lead")] }
    },
    {
      tag: "CASE",
      title: "Services need three more Ps",
      body: `For services, three more Ps matter: **people** (who serves the customer), **process** (how the service happens) and **physical evidence** (what proves it is good: reviews, photos, the look of the place).

Customers cannot try a service before buying, so these three carry the trust.`,
      example: {
        label: "Example: a cake delivery service",
        text: `People: friendly drivers who call before arriving.
Process: order in 2 minutes, delivered by 5 pm.
Physical evidence: a clean box, real photos, 4.8-star reviews on the page.`
      },
      state: { hl: "cust", callout: { node: "cust", text: "+ People, Process, Evidence" }, flows: [fl(["a"], 0.7, "msg"), fl(["b"], 0.7, "cash"), fl(["c"], 0.7, "visit"), fl(["d"], 0.7, "lead")] }
    }
  ]
};
var segmentation = {
  slug: "segmentation-and-targeting",
  track: "fundamentals",
  title: "Segmentation & Targeting",
  minutes: 9,
  level: "Beginner",
  hook: "You cannot serve everyone. Split the market, score each part, and pick one to serve first.",
  learn: [
    { text: 'Why a target beats "everyone"', step: 1 },
    { text: "Four ways to split a market", step: 2 },
    { text: "How to score segments with size, rate and value", step: 3 },
    { text: "How to choose a target", step: 4 },
    { text: "How many segments to start with", step: 5 }
  ],
  metrics: [
    { id: "cust", label: "Customers", icon: "Users" },
    { id: "rev", label: "Monthly revenue", icon: "DollarSign" }
  ],
  scene: segScene,
  cheat: [
    "Split by demographics, geography, psychographics (values) or behaviour.",
    "Score a segment: people \xD7 share who buy \xD7 value per customer.",
    "Pick the best segment you can reach. Start with one to three.",
    "STP: Segment, Target, Position."
  ],
  steps: [
    {
      tag: "PROBLEM",
      title: '"Everyone" is not a target',
      body: `If your message is for everyone, it is for no one. A person only stops when a message sounds like it is about them.

Segmentation splits a market into groups of people who want different things. Targeting chooses the group you serve first.`,
      state: { show: ["all"], hl: "all", flows: [] }
    },
    {
      tag: "TECHNIQUE",
      title: "Four ways to split a market",
      body: `- **Demographic**: age, income, job, family
- **Geographic**: city, region, climate
- **Psychographic**: values, lifestyle, attitudes
- **Behavioural**: how often and why they buy, what they use now`,
      example: {
        label: "Example: a gym app in one city of 10,000 people",
        text: `Busy parents (4,000) train at home in short bursts.
Students (3,000) are price-sensitive.
Athletes (3,000) want performance tracking.

Same city, three different reasons to buy.`
      },
      state: {
        show: ["all", "p", "s", "a"],
        hl: "all",
        flows: [fl(["l1"], 1.5, "visit"), fl(["l2"], 1.2, "lead"), fl(["l3"], 1.2, "view")]
      }
    },
    {
      tag: "EXAMPLE",
      title: "Score each segment: size, rate, value",
      body: `For each segment multiply three things: how many people, what share will buy, and what each customer is worth. The result is its potential monthly revenue.`,
      example: {
        label: "Worked example",
        text: `Parents: 4,000 \xD7 6% \xD7 $40 = $9,600
Students: 3,000 \xD7 2% \xD7 $15 = $900
Athletes: 3,000 \xD7 3% \xD7 $50 = $4,500

Total if you served all: $15,000 a month.`
      },
      state: {
        calc: ["Parents 4,000 \xD7 6% \xD7 $40 = $9,600", "Students 3,000 \xD7 2% \xD7 $15 = $900", "Athletes 3,000 \xD7 3% \xD7 $50 = $4,500"],
        flows: [fl(["l1", "l4"], 2.4, "sale", [1, 0.3]), fl(["l2", "l5"], 1.8, "lead", [1, 0.12]), fl(["l3", "l6"], 1.8, "view", [1, 0.2])]
      },
      metrics: { cust: "390", rev: "$15,000" }
    },
    {
      tag: "TECHNIQUE",
      title: "Choose one target first",
      body: `Pick the segment with the best score that you can also reach and serve well. Targeting is a choice to say no for now.`,
      example: {
        label: "Worked example",
        text: `Parents bring $9,600 of the $15,000: 64% of the revenue from 40% of the people (4,000 of 10,000).

So the first ad, message and offer are written for busy parents only.`
      },
      state: { show: ["all", "p", "offer"], hl: "p", flows: [fl(["l1", "l4"], 2.4, "sale", [1, 0.5])] },
      metrics: { cust: "240", rev: "$9,600" }
    },
    {
      tag: "PITFALL",
      title: "Not too many, not too small",
      body: `Every segment needs its own message and its own channel. Start with one to three. A segment that is too small cannot pay for the effort; too many segments spread you thin.`,
      note: { label: "Try it", text: "Write the one sentence a customer in your target segment would say about their problem. Use it as your headline." },
      state: { hl: "offer", callout: { node: "offer", text: "One target, one message" } }
    }
  ]
};
var positioning = {
  slug: "positioning",
  track: "fundamentals",
  title: "Positioning & Value Proposition",
  minutes: 9,
  level: "Beginner",
  hook: "Positioning is the place you hold in the customer's mind, next to the alternatives they already know.",
  learn: [
    { text: "What positioning means", step: 1 },
    { text: "How to find a difference that matters", step: 2 },
    { text: "How to write a positioning statement", step: 3 },
    { text: "How to say it in one line", step: 4 },
    { text: "How to test it on strangers", step: 5 }
  ],
  metrics: [
    { id: "words", label: "Words in your line", icon: "Type" },
    { id: "test", label: "Strangers who can repeat it", icon: "Users" }
  ],
  scene: posScene,
  cheat: [
    "Alternatives include doing nothing.",
    "A good difference is true, valued by the target, hard to copy and easy to say.",
    "For [target] who [need], [brand] is a [category] that [benefit]. Unlike [alternative], [difference].",
    "Test: can a stranger repeat it after five seconds?"
  ],
  steps: [
    {
      tag: "PROBLEM",
      title: "Compared with what?",
      body: `Customers never judge your offer alone. They compare it with what they use now, including doing nothing. Positioning is where you stand in that comparison.`,
      example: {
        label: "Example",
        text: `A custom birthday cake bakery is compared with: supermarket cakes (cheap, fast), other bakeries (nicer, slower), and baking at home (free, stressful). "Nice cakes" does not separate it from any of them.`
      },
      state: { show: ["need", "alt"], hl: "alt", flows: [fl(["a"], 1, "msg")] }
    },
    {
      tag: "TECHNIQUE",
      title: "Find a difference that matters",
      body: `A useful difference passes four tests: it is **true**, the target **cares**, it is **hard to copy**, and it is **easy to say**. "Tasty" fails: every bakery says it.`,
      example: {
        label: "Before / after",
        text: `Weak: "Delicious cakes made with love."

Strong: "Ordered in 2 minutes, delivered by 5 pm the next day."

The strong one is true, matters to busy parents, and needs a real system to copy.`
      },
      state: { show: ["need", "alt", "diff"], hl: "diff", flows: [fl(["a", "b"], 1, "msg")] }
    },
    {
      tag: "TECHNIQUE",
      title: "The positioning statement",
      body: `Fill in one sentence (a form popularised by Geoffrey Moore): **For** [target] **who** [need], [brand] **is a** [category] **that** [benefit]. **Unlike** [alternative], [difference].

It is an inside tool for your team. Customers will see only the one-line version you build from it.`,
      example: {
        label: "Example",
        text: `For busy parents who remember a birthday late, Sweetly is a cake service that delivers a custom cake by 5 pm the next day. Unlike supermarket cakes, ours are made to order, and unlike other bakeries, ours take two minutes to order.`
      },
      state: { show: ["need", "alt", "diff", "why"], hl: "why", flows: [fl(["a", "b", "c"], 1, "msg")] }
    },
    {
      tag: "BEFORE/AFTER",
      title: "Turn it into one line",
      body: `Your value proposition is the customer-facing line. Name who it is for, the result, and how easy it is, in words they would use.`,
      example: {
        label: "Before / after",
        text: `Before (5 words): "Quality cakes for every occasion."

After (13 words): "Birthday cakes for busy parents, ordered in 2 minutes, delivered by 5 pm."

The second says who, what, and why you.`
      },
      state: { hl: "why", flows: [fl(["a", "b", "c", "d"], 1, "msg")] },
      metrics: { words: "13" }
    },
    {
      tag: "EXAMPLE",
      title: "Test it on five strangers",
      body: `Show the line to five people in your target group for five seconds, then hide it and ask them to say it back in their own words. If they cannot, the line is too vague or too long.`,
      example: {
        label: "Worked example",
        text: `4 of 5 can repeat the idea: 4 \xF7 5 = 80%.
Fewer than 4 of 5: rewrite and test five new people.`
      },
      state: { hl: "pick", calc: ["4 of 5 repeat it = 80%", "Aim for at least 4 of 5"], flows: [fl(["a", "b", "c", "d"], 1.2, "sale", [0.9, 0.9, 0.9, 0.9])], counts: true, unit: 1 },
      metrics: { test: "4 of 5" }
    }
  ]
};
var discovery = {
  slug: "discovery-questions",
  track: "selling",
  title: "Discovery Questions (SPIN)",
  minutes: 9,
  level: "Intermediate",
  hook: "Ask four kinds of question in order, and let the buyer say why your product is worth it.",
  learn: [
    { text: "Why asking beats pitching", step: 1 },
    { text: "Situation questions, kept few", step: 2 },
    { text: "Problem questions", step: 3 },
    { text: "Implication questions that give a number", step: 4 },
    { text: "Need-payoff questions", step: 5 }
  ],
  metrics: [
    { id: "hours", label: "Hours lost / month", icon: "Clock" },
    { id: "cost", label: "Cost / month", icon: "DollarSign" }
  ],
  scene: spinScene,
  cheat: [
    "SPIN: Situation, Problem, Implication, Need-payoff (Neil Rackham).",
    "Research first so you ask few situation questions.",
    "Implication questions put a number on the problem.",
    "Let the buyer state the benefit. Then, and only then, present."
  ],
  steps: [
    {
      tag: "PROBLEM",
      title: "Pitching before asking",
      body: `A seller who starts with features is guessing what matters. Discovery turns the meeting around: the buyer explains their world, and your product is only the answer to what they just said.`,
      state: { show: ["buyer", "sit"], hl: "buyer", flows: [fl(["a"], 1, "msg", [1], true)] }
    },
    {
      tag: "TECHNIQUE",
      title: "S: Situation questions (keep them few)",
      body: `Situation questions gather facts. They are necessary but they bore buyers, so research first and ask only what you cannot find out yourself.`,
      example: {
        label: "Example script",
        text: `> "How do you send invoices today?"
> "Roughly how many do you send a month?"`
      },
      state: { show: ["buyer", "sit"], hl: "sit", flows: [fl(["a"], 1.1, "msg", [1], true)] }
    },
    {
      tag: "TECHNIQUE",
      title: "P: Problem questions",
      body: `Problem questions invite the buyer to say what is hard, slow or annoying. People often accept a problem more easily when they say it themselves.`,
      example: {
        label: "Example script",
        text: `> "What is the hardest part of that?"
> "How often do invoices go out late?"`
      },
      state: { show: ["buyer", "sit", "prob"], hl: "prob", flows: [fl(["a", "b"], 1.1, "msg", [1, 1], true)] }
    },
    {
      tag: "EXAMPLE",
      title: "I: Implication questions give it a number",
      body: `Implication questions explore what the problem costs: in time, money, risk or stress. Help the buyer do the sum.`,
      example: {
        label: "Worked example",
        text: `> "How long does each invoice take?"

40 invoices \xD7 30 minutes = 1,200 minutes = 20 hours a month.
20 hours \xD7 $30 an hour = $600 a month.

> "So the problem costs you about $600 a month, is that right?"`
      },
      state: { show: ["buyer", "sit", "prob", "imp"], hl: "imp", calc: ["40 \xD7 30 min = 1,200 min = 20 h", "20 h \xD7 $30 = $600 a month"], flows: [fl(["a", "b", "c"], 1.1, "msg", [1, 1, 1], true)] },
      metrics: { hours: "20", cost: "$600" }
    },
    {
      tag: "TECHNIQUE",
      title: "N: Need-payoff questions",
      body: `Need-payoff questions ask the buyer to describe the value of fixing it. When they say the benefit, it is their argument, not yours.

Present your solution only after this step, and link every feature to something they said.`,
      example: {
        label: "Example script",
        text: `> "If invoices went out the same day, what would that mean for your cash flow?"

Summarise what you heard, then show the one feature that solves it.`
      },
      note: { label: "Pitfall", text: "A long list of questions can feel like an interrogation. Listen, summarise, and keep it a conversation." },
      state: { hl: "pay", flows: [fl(["a", "b", "c", "d"], 1.1, "sale", [1, 1, 1, 1], true)] },
      metrics: { hours: "20", cost: "$600" }
    }
  ]
};
var paidAds = {
  slug: "paid-ads-and-roas",
  track: "online",
  title: "Paid Ads: Auction, CPC and ROAS",
  minutes: 11,
  level: "Intermediate",
  hook: "ROAS can look healthy and still lose money. Learn the numbers that tell you the truth.",
  learn: [
    { text: "How an ad auction picks a winner", step: 1 },
    { text: "CTR, CPC and CPM", step: 2 },
    { text: "How clicks become sales", step: 3 },
    { text: "Why break-even ROAS matters", step: 4 },
    { text: "Why fixing the page beats raising the bid", step: 5 }
  ],
  metrics: [
    { id: "spend", label: "Spend", icon: "DollarSign" },
    { id: "clicks", label: "Clicks", icon: "MousePointerClick" },
    { id: "sales", label: "Sales", icon: "ShoppingCart" },
    { id: "roas", label: "ROAS", icon: "Divide" }
  ],
  scene: adsScene,
  cheat: [
    "CTR = clicks \xF7 impressions. CPC = spend \xF7 clicks. CPM = spend \xF7 impressions \xD7 1,000.",
    "ROAS = revenue \xF7 ad spend.",
    "Break-even ROAS = 1 \xF7 profit margin.",
    "Improve the landing page before paying more per click."
  ],
  steps: [
    {
      tag: "TECHNIQUE",
      title: "An auction decides who is shown",
      body: `Each time an ad slot appears, the platform runs an auction. In simplified form, **ad rank = bid \xD7 quality**, where quality is relevance and expected clicks. Real platforms use more signals, but the idea holds.`,
      example: {
        label: "Worked example (simplified)",
        text: `Advertiser A bids $2 with quality 5: rank 10.
Advertiser B bids $3 with quality 2: rank 6.

A wins, even with the lower bid. Good ads are cheaper ads.`
      },
      state: { show: ["bud", "auc"], hl: "auc", flows: [fl(["l1"], 2, "cash")] }
    },
    {
      tag: "EXAMPLE",
      title: "Impressions, clicks and CPC",
      body: `Three numbers describe delivery: how many people **saw** the ad (impressions), what share **clicked** (CTR), and what each click **cost** (CPC).`,
      example: {
        label: "Worked example",
        text: `10,000 impressions \xD7 5% CTR = 500 clicks.
$500 \xF7 500 clicks = $1.00 CPC.
CPM = $500 \xF7 10,000 \xD7 1,000 = $50 per thousand views.`
      },
      state: {
        show: ["bud", "auc", "imp", "clk"],
        calc: ["10,000 \xD7 5% = 500 clicks", "$500 \xF7 500 = $1.00 per click"],
        counts: true,
        unit: 100,
        flows: [fl(["l1", "l2", "l3"], 6, "visit", [1, 0.9, 0.12])]
      },
      metrics: { spend: "$500", clicks: "500" }
    },
    {
      tag: "EXAMPLE",
      title: "From clicks to sales",
      body: `A click is not a sale. The conversion rate is the share of visitors who buy. Multiply by the order value to get revenue.`,
      example: {
        label: "Worked example",
        text: `500 clicks \xD7 4% = 20 sales.
20 sales \xD7 $60 = $1,200 revenue.`
      },
      state: {
        calc: ["500 \xD7 4% = 20 sales", "20 \xD7 $60 = $1,200 revenue"],
        counts: true,
        unit: 100,
        flows: [fl(["l1", "l2", "l3", "l4"], 6, "sale", [1, 0.9, 0.12, 0.05])]
      },
      metrics: { sales: "20" }
    },
    {
      tag: "PITFALL",
      title: "ROAS can look fine and still lose money",
      body: `**ROAS** (return on ad spend) is revenue divided by ad spend. It ignores your costs. What matters is whether the margin on that revenue covers the ads.`,
      example: {
        label: "Worked example",
        text: `ROAS = $1,200 \xF7 $500 = 2.4. That sounds good.

Profit margin is 40%, so margin on the sales is $1,200 \xD7 40% = $480.
$480 \u2212 $500 ad spend = \u2212$20: a loss.

Break-even ROAS = 1 \xF7 0.40 = 2.5. You are just under it.`
      },
      note: { label: "Key idea", text: "Break-even ROAS = 1 \xF7 profit margin. Know yours before you read any ROAS number." },
      state: { hl: "sale", callout: { node: "sale", text: "ROAS 2.4, still \u2212$20" }, calc: ["$1,200 \xF7 $500 = ROAS 2.4", "$480 margin \u2212 $500 ads = \u2212$20", "Break-even ROAS = 1 \xF7 40% = 2.5"] },
      metrics: { roas: "2.4" }
    },
    {
      tag: "BEFORE/AFTER",
      title: "Fix the page, not the bid",
      body: `Raising the bid buys more clicks at a higher price. Improving the page makes every click worth more. A one-point lift in conversion changes the whole sum.`,
      example: {
        label: "Worked example",
        text: `Conversion 4% \u2192 5%:
500 \xD7 5% = 25 sales \xD7 $60 = $1,500 revenue.
ROAS = $1,500 \xF7 $500 = 3.0.
Margin $1,500 \xD7 40% = $600; $600 \u2212 $500 = +$100 profit.`
      },
      state: { hl: "sale", counts: true, unit: 100, calc: ["500 \xD7 5% = 25 sales", "$1,500 \xF7 $500 = ROAS 3.0", "$600 \u2212 $500 = +$100"], flows: [fl(["l1", "l2", "l3", "l4"], 6, "sale", [1, 0.9, 0.12, 0.062])] },
      metrics: { sales: "25", roas: "3.0" }
    }
  ]
};
var landing = {
  slug: "landing-pages",
  track: "online",
  title: "Landing Pages & Conversion",
  minutes: 9,
  level: "Beginner",
  hook: "A landing page has one job. Find the section that loses the most people and fix it first.",
  learn: [
    { text: "Why one page needs one goal", step: 1 },
    { text: "What message match is", step: 2 },
    { text: "Where to put proof", step: 3 },
    { text: "How a shorter form helps", step: 4 },
    { text: "How to test one change at a time", step: 5 }
  ],
  metrics: [
    { id: "v", label: "Visitors", icon: "Globe" },
    { id: "s", label: "Sign-ups", icon: "Mail" },
    { id: "c", label: "Conversion", icon: "Percent" }
  ],
  scene: lpScene,
  cheat: [
    "One page, one goal, one button.",
    "The headline repeats the promise of the ad (message match).",
    "Put proof next to the ask.",
    "Fewer form fields, more sign-ups. Test one change at a time."
  ],
  steps: [
    {
      tag: "PROBLEM",
      title: "One page, one job",
      body: `A landing page is a page built for one action. Menus, extra links and second offers give visitors ways to leave. Watch where people drop out as they move down the page.`,
      example: {
        label: "Example (illustrative)",
        text: `1,000 visitors \xD7 60% read past the headline \xD7 70% see the proof \xD7 25% submit the form = 105 sign-ups. That is 10.5%.`
      },
      state: { counts: true, unit: 10, flows: [fl(["a", "b", "c", "d"], 6, "visit", [0.6, 0.7, 1, 0.25])] },
      metrics: { v: "1,000", s: "105", c: "10.5%" }
    },
    {
      tag: "BEFORE/AFTER",
      title: "Message match: the headline repeats the ad",
      body: `People arrive from an ad with a promise in mind. If the page opens with something else, they wonder whether they clicked the wrong thing and leave.`,
      example: {
        label: "Before / after",
        text: `Ad: "Birthday cakes ready by 5 pm."

Before, page headline: "Welcome to Sweetly."
After, page headline: "Birthday cakes ready by 5 pm. Order in 2 minutes."`
      },
      state: { hl: "head", counts: true, unit: 10, flows: [fl(["a", "b", "c", "d"], 6, "visit", [0.75, 0.7, 1, 0.25])] },
      metrics: { s: "131", c: "13.1%" }
    },
    {
      tag: "TECHNIQUE",
      title: "Put proof next to the ask",
      body: `Reviews, numbers, photos and recognisable names answer the question "can I trust this?" at the moment of doubt, which is just before the form.`,
      example: {
        label: "Example",
        text: `Directly above the form: "4.8 stars from 1,240 orders" and three customer quotes with first names and photos.`
      },
      state: { hl: "proof", counts: true, unit: 10, flows: [fl(["a", "b", "c", "d"], 6, "visit", [0.75, 0.85, 1, 0.25])] },
      metrics: { s: "159", c: "15.9%" }
    },
    {
      tag: "EXAMPLE",
      title: "Shorten the form",
      body: `Every field is a small cost for the visitor. Ask only for what you need to take the next step; you can ask more later.`,
      example: {
        label: "Worked example",
        text: `1,000 \xD7 75% \xD7 85% = 638 reach the form.
6 fields: 638 \xD7 25% \u2248 160 sign-ups.
3 fields: 638 \xD7 35% \u2248 223 sign-ups.

35 \xF7 25 = 1.4, so 40% more sign-ups from the same traffic.`
      },
      state: { hl: "form", counts: true, unit: 10, calc: ["638 reach the form", "25% \u2192 160 sign-ups", "35% \u2192 223 sign-ups (+40%)"], flows: [fl(["a", "b", "c", "d"], 6, "visit", [0.75, 0.85, 1, 0.35])] },
      metrics: { s: "223", c: "22.3%" }
    },
    {
      tag: "PITFALL",
      title: "Test one change at a time",
      body: `An A/B test shows half the visitors version A and half version B. If you change the headline, picture and button together, you will not know which one worked.

Small numbers are noisy: 100 visitors per version cannot reliably tell 10% from 12%. Wait for enough visitors, and keep the winner.`,
      note: { label: "Try it", text: "Pick the biggest drop in your page, write one change for it, and run it for a full week." },
      state: { hl: "done", callout: { node: "done", text: "One change per test" } }
    }
  ]
};
var copywriting = {
  slug: "copywriting-aida-pas",
  track: "persuasion",
  title: "Copywriting: AIDA & PAS",
  minutes: 9,
  level: "Beginner",
  hook: "Two simple frames put your words in the order a reader needs them.",
  learn: [
    { text: "The four steps of AIDA", step: 1 },
    { text: "How to write an attention-earning headline", step: 2 },
    { text: "How to turn features into benefits", step: 3 },
    { text: "How PAS works", step: 4 },
    { text: "How to write a plain call to action", step: 5 }
  ],
  metrics: [{ id: "ctr", label: "Click-through (illustrative)", icon: "MousePointerClick" }],
  scene: aidaScene,
  cheat: [
    "AIDA: Attention, Interest, Desire, Action.",
    "PAS: Problem, Agitate, Solution.",
    "Feature: what it is. Benefit: what it does for me.",
    'One action per message, named plainly ("Get my bottle").'
  ],
  steps: [
    {
      tag: "TECHNIQUE",
      title: "AIDA: the order readers need",
      body: `AIDA is an old advertising formula: get **Attention**, build **Interest**, create **Desire**, ask for **Action**. Readers drop off at each step, so each part has one job.`,
      example: {
        label: "Example: an ad for the steel bottle",
        text: `Attention: "Coffee still hot at 5 pm?"
Interest: "Double-wall steel keeps heat in for 11 hours."
Desire: "Imagine the 3 pm cup as good as the first."
Action: "Get yours this week."`
      },
      state: { counts: true, unit: 10, flows: [fl(["a", "b", "c"], 6, "view", [0.6, 0.6, 0.5])] },
      metrics: { ctr: "\u2248 18%" }
    },
    {
      tag: "BEFORE/AFTER",
      title: "Attention: a headline that earns the next line",
      body: `The headline is not there to describe you. It is there to make the right person read the next line. Use a question, a result, or something specific.`,
      example: {
        label: "Before / after",
        text: `Before: "Introducing our new thermal bottle."

After: "Coffee still hot at 5 pm?"`
      },
      state: { hl: "att", counts: true, unit: 10, flows: [fl(["a", "b", "c"], 6, "view", [0.75, 0.6, 0.5])] }
    },
    {
      tag: "TECHNIQUE",
      title: "Interest and desire: benefits, not features",
      body: `A **feature** is what the product is. A **benefit** is what it does for the customer. Say the benefit first; the feature proves it.`,
      example: {
        label: "Before / after",
        text: `Feature: "Double-wall vacuum insulation."
Benefit: "Hot for 11 hours, and cool enough to hold."

Then the proof: "Tested at 91 \xB0C, still 74 \xB0C after 11 hours."`
      },
      state: { hl: "des", counts: true, unit: 10, flows: [fl(["a", "b", "c"], 6, "view", [0.75, 0.75, 0.6])] }
    },
    {
      tag: "TECHNIQUE",
      title: "PAS: when the reader already feels the pain",
      body: `**Problem, Agitate, Solution** suits short emails and ads for a known pain. Name the problem, make the cost of ignoring it felt (without exaggerating), then offer the fix.`,
      example: {
        label: "Example email opening",
        text: `Problem: "You make coffee at 7 and drink it cold at 10."
Agitate: "So you microwave it again and lose ten minutes you did not have."
Solution: "The Keep bottle holds heat for 11 hours."`
      },
      state: { callout: { node: "int", text: "P, A, then S" }, hl: "int", counts: true, unit: 10, flows: [fl(["a", "b", "c"], 6, "view", [0.8, 0.75, 0.6])] }
    },
    {
      tag: "PITFALL",
      title: "Say it plain, ask once",
      body: `Cut hype words such as "revolutionary" or "world-class". Replace them with a number or a fact. End with one action named in the customer's terms.`,
      example: {
        label: "Before / after",
        text: `Before: "Submit"
After: "Get my bottle"

Before: "A revolutionary, world-class bottle."
After: "Keeps coffee above 70 \xB0C for 11 hours."`
      },
      state: { hl: "act", counts: true, unit: 10, flows: [fl(["a", "b", "c"], 6, "sale", [0.8, 0.75, 0.7])] },
      metrics: { ctr: "\u2248 31%" }
    }
  ]
};
var launch = {
  slug: "planning-a-launch",
  track: "promotion",
  title: "Planning a Launch",
  minutes: 10,
  level: "Intermediate",
  hook: "A launch concentrates attention into one week. Plan the weeks before and the days after.",
  learn: [
    { text: "The five phases of a launch", step: 1 },
    { text: "How to build a waitlist", step: 2 },
    { text: "How to do launch-day maths", step: 3 },
    { text: "Why follow-up emails matter", step: 4 },
    { text: "What to review afterwards", step: 5 }
  ],
  metrics: [
    { id: "list", label: "Email list", icon: "Mail" },
    { id: "buyers", label: "Buyers", icon: "ShoppingCart" },
    { id: "rate", label: "Of the list", icon: "Percent" }
  ],
  scene: launchScene,
  cheat: [
    "Phases: teaser, waitlist, launch, follow-up, review.",
    "Buyers = list \xD7 open-and-click rate \xD7 buy rate.",
    "Use a real deadline and send reminders.",
    "Review: open rate, click rate, buy rate, refunds."
  ],
  steps: [
    {
      tag: "PROBLEM",
      title: "A launch is a week, not a post",
      body: `One post reaches few people once. A launch builds attention for two weeks, opens a short selling window, and follows up. The five phases are: teaser, waitlist, launch day, follow-up, review.`,
      state: { show: ["tease"], hl: "tease", flows: [] }
    },
    {
      tag: "TECHNIQUE",
      title: "Build the waitlist first",
      body: `Collect emails before you sell. Offer something useful in exchange: a checklist, a template, early access. People who asked to hear from you buy more than strangers.`,
      example: {
        label: "Example",
        text: `A free "10-minute birthday cake planner" PDF on a simple page. After two weeks of short videos pointing to it: 1,000 emails.`
      },
      state: { show: ["tease", "wait"], hl: "wait", counts: true, unit: 10, flows: [fl(["a"], 5, "lead", [0.5])] },
      metrics: { list: "1,000" }
    },
    {
      tag: "EXAMPLE",
      title: "Launch-day maths",
      body: `Work backwards from the list. Each step loses some people: they open, they click, they buy.`,
      example: {
        label: "Worked example (illustrative)",
        text: `1,000 emails \xD7 40% open = 400
400 \xD7 30% click = 120
120 \xD7 20% buy = 24 buyers

24 \xF7 1,000 = 2.4% of the list.`
      },
      state: { show: ["tease", "wait", "open", "follow"], hl: "open", counts: true, unit: 10, calc: ["1,000 \xD7 40% = 400 open", "400 \xD7 30% = 120 click", "120 \xD7 20% = 24 buy"], flows: [fl(["b", "c"], 6, "lead", [0.12, 0.2])] },
      metrics: { buyers: "24", rate: "2.4%" }
    },
    {
      tag: "TECHNIQUE",
      title: "Follow-up is half the sales",
      body: `Many people decide only when the deadline is near. Plan three emails: the launch itself, a mid-week story or answer to a common question, and a final reminder for the last 24 hours. The deadline must be real.`,
      example: {
        label: "Worked example",
        text: `Day 1: launch. Day 3: story and FAQ. Day 5: "Closes tonight at 18:00."

If the reminders add 12 buyers: 24 + 12 = 36 buyers, or 3.6% of the list.`
      },
      state: { hl: "follow", counts: true, unit: 10, flows: [fl(["b", "c"], 6, "lead", [0.12, 0.3])] },
      metrics: { buyers: "36", rate: "3.6%" }
    },
    {
      tag: "TECHNIQUE",
      title: "Review within a week",
      body: `Write down the numbers while they are fresh: open rate, click rate, buy rate, refunds, and the questions people asked. Decide what you will change next time and keep the notes.`,
      note: { label: "Try it", text: "List the three numbers you will check after your next launch, and the result that would count as a success." },
      state: { hl: "review", show: ["tease", "wait", "open", "follow", "review"], flows: [fl(["a", "b", "c", "d"], 1.5, "msg", [1, 1, 1, 1], true)] }
    }
  ]
};
var shots = {
  slug: "framing-and-shot-types",
  track: "production",
  title: "Framing & Shot Types",
  minutes: 9,
  level: "Beginner",
  hook: "Wide, medium, close-up and insert. Four shot sizes tell almost any story.",
  learn: [
    { text: "The wide, medium and close-up trio", step: 1 },
    { text: "What inserts are for", step: 2 },
    { text: "How angle and height change meaning", step: 3 },
    { text: "The 180-degree rule", step: 4 },
    { text: "How to count your shots", step: 5 }
  ],
  metrics: [
    { id: "shots", label: "Shots planned", icon: "Clapperboard" },
    { id: "time", label: "Time per setup", icon: "Clock" }
  ],
  scene: shotScene,
  cheat: [
    "Wide = where. Medium = what happens. Close-up = how it feels.",
    "Insert = a detail that proves or explains.",
    "Keep the camera on one side of the line between two people (180\xB0 rule).",
    "Plan about 25 minutes per setup."
  ],
  steps: [
    {
      tag: "TECHNIQUE",
      title: "Wide, medium, close-up",
      body: `Cover each scene with three sizes. The **wide** shot shows where we are. The **medium** shot shows what happens. The **close-up** shows how it feels. Editors cut between them to keep the viewer oriented.`,
      example: {
        label: "Example: a kitchen scene",
        text: `Wide: the whole kitchen, a person at the counter.
Medium: waist-up, pouring coffee into the bottle.
Close-up: the lid clicking shut.`
      },
      state: { show: ["cam", "wide", "med", "close"], hl: "wide", flows: [fl(["a", "b", "c"], 1.4, "view")] }
    },
    {
      tag: "EXAMPLE",
      title: "Inserts prove the claim",
      body: `An insert is a close shot of a detail, such as steam, a thermometer, a hand pressing a button. Inserts are cheap to shoot and they turn a claim into proof.`,
      example: {
        label: "Example",
        text: `Claim: "Still hot after 11 hours."
Insert: a thermometer in frame reading 74 \xB0C.`
      },
      state: { hl: "ins", flows: [fl(["a", "b", "c", "d"], 1.4, "view")] }
    },
    {
      tag: "TECHNIQUE",
      title: "Angle and height change meaning",
      body: `Eye level feels neutral. A camera below the subject makes it feel strong; above makes it feel small. Use height with a reason, and be consistent within a scene.`,
      example: {
        label: "Example",
        text: `Product ad: put the camera at the bottle's eye level, slightly low, so it looks solid and confident. Tilting the camera for no reason just looks like a mistake.`
      },
      state: { show: ["cam", "wide"], hl: "cam", flows: [fl(["a"], 1.2, "view")] }
    },
    {
      tag: "TECHNIQUE",
      title: "The 180-degree rule",
      body: `Imagine a line between two people talking. Keep the camera on one side of it. Then the first person always looks left and the second always looks right, and viewers are never confused about who is where.`,
      note: { label: "Pitfall", text: "Crossing the line by accident makes people look as if they are facing the wrong way. Mark the line on set with tape." },
      state: { show: ["cam", "wide", "med"], hl: "med", flows: [fl(["a", "b"], 1.2, "view")] }
    },
    {
      tag: "EXAMPLE",
      title: "Count your shots",
      body: `A shot list turns into a schedule: more setups means more time. Count before you commit.`,
      example: {
        label: "Worked example",
        text: `3 scenes \xD7 4 shots (wide, medium, close-up, insert) = 12 shots.
12 setups \xD7 25 minutes = 300 minutes = 5 hours of shooting.`
      },
      state: { calc: ["3 \xD7 4 = 12 shots", "12 \xD7 25 min = 300 min = 5 h"], flows: [fl(["a", "b", "c", "d"], 1.6, "view")] },
      metrics: { shots: "12", time: "25 min" }
    }
  ]
};
var crew = {
  slug: "crew-roles",
  track: "big",
  title: "Crew Roles and Day Rates",
  minutes: 10,
  level: "Intermediate",
  hook: "Every role exists so that each decision has an owner. Learn who does what and what it costs.",
  learn: [
    { text: "Why a crew is a chain of decisions", step: 1 },
    { text: "What a producer does", step: 2 },
    { text: "Director, camera, light and sound", step: 3 },
    { text: "The editor and the one-person crew", step: 4 },
    { text: "How to cost a one-day crew", step: 5 }
  ],
  metrics: [
    { id: "crew", label: "People", icon: "Users" },
    { id: "cost", label: "Crew cost", icon: "DollarSign" }
  ],
  scene: crewScene,
  cheat: [
    "Producer: budget, schedule, people. Director: the creative call.",
    "DP: camera and lighting design. Gaffer: leads the lights. Sound mixer: clean audio.",
    "Editor: assembles the story afterwards.",
    "Small shoots: one person can hold several roles, but protect sound."
  ],
  steps: [
    {
      tag: "PROBLEM",
      title: "A crew is a chain of decisions",
      body: `On a shoot, hundreds of small decisions happen every hour. Roles exist so each decision has one owner: money and time flow down from the producer, creative decisions come from the director, and craft decisions belong to the specialists.`,
      state: { hl: "dir", flows: [fl(["a", "b"], 1.1, "msg", [1, 1], true), fl(["a", "c"], 0.8, "msg", [1, 1], true), fl(["a", "d"], 0.6, "msg", [1, 1], true)] }
    },
    {
      tag: "TECHNIQUE",
      title: "Producer: money, people and time",
      body: `The producer hires the crew, keeps the budget, builds the schedule and solves problems before they cost money. If the director asks "what if?", the producer asks "what does it cost?".`,
      example: {
        label: "Example",
        text: `The director wants a second location. The producer checks: 45 minutes of travel plus a permit fee of $120. They agree to shoot it at the end of the day, using the same crew.`
      },
      state: { show: ["prod", "dir"], hl: "prod", flows: [fl(["a"], 1.1, "cash", [1], true)] }
    },
    {
      tag: "TECHNIQUE",
      title: "Director, camera, light and sound",
      body: `The **director** decides what the audience should feel and how each shot serves that. The **director of photography (DP)** chooses lenses and lighting, with a **gaffer** leading the lights. The **sound mixer** records clean audio, which viewers forgive much less than a slightly soft picture.`,
      state: { hl: "dp", flows: [fl(["b"], 1.1, "msg", [1], true), fl(["c"], 1.1, "msg", [1], true)] }
    },
    {
      tag: "TECHNIQUE",
      title: "The editor, and the one-person crew",
      body: `The editor assembles the footage into the story and often changes it more than anyone expects. On a small shoot one person may hold several roles. Even then, try not to direct and record sound at the same time: it is the first thing to go wrong.`,
      state: { hl: "ed", flows: [fl(["d"], 1.1, "msg", [1], true)] }
    },
    {
      tag: "EXAMPLE",
      title: "Cost a one-day crew",
      body: `Add up day rates for the shoot day, then the editing days. Rates vary by country and experience; these are illustrative.`,
      example: {
        label: "Worked example",
        text: `Producer $600, director $800, DP $700, gaffer $400, sound $450 = $2,950.
Editor 3 days \xD7 $350 = $1,050.

Total crew: $2,950 + $1,050 = $4,000.`
      },
      state: { calc: ["600 + 800 + 700 + 400 + 450 = $2,950", "3 editing days \xD7 $350 = $1,050", "Total $4,000"], hl: "prod", meters: { prod: 0.4 }, flows: [fl(["a", "b"], 1.2, "cash")] },
      metrics: { crew: "6", cost: "$4,000" }
    }
  ]
};
var moreLessons = [fourPs, segmentation, positioning, discovery, paidAds, landing, copywriting, launch, shots, crew];

// src/content/lessons3.ts
var journey = {
  slug: "customer-journey",
  track: "fundamentals",
  title: "The Customer Journey",
  minutes: 9,
  level: "Beginner",
  hook: "Nobody buys in one step. Map what a person thinks at each stage and answer it.",
  learn: [
    { text: "The five stages of a journey", step: 1 },
    { text: "What people need in awareness", step: 2 },
    { text: "What people ask while comparing", step: 3 },
    { text: "How to find where people drop out", step: 4 },
    { text: "Why the journey is a loop", step: 5 }
  ],
  metrics: [
    { id: "aware", label: "Aware", icon: "Eye" },
    { id: "buy", label: "Bought", icon: "ShoppingCart" },
    { id: "adv", label: "Told a friend", icon: "Heart" }
  ],
  scene: journeyScene,
  cheat: [
    "Stages: aware, consider, decide, buy, advocate.",
    "At each stage write the question in the customer's head, and answer it.",
    "Measure the drop between stages to find the biggest gap.",
    "Happy customers feed awareness for the next person."
  ],
  steps: [
    {
      tag: "PROBLEM",
      title: "Buying is a journey, not a moment",
      body: `People pass through stages before they buy: they become **aware**, they **consider** options, they **decide**, they **buy**, and some **advocate**. Each stage has a different question in the customer's head, and you lose people at every one.`,
      example: {
        label: "Example (illustrative)",
        text: `1,000 people see your bottle video. 300 look into it, 90 are close to deciding, 36 buy, and 7 tell a friend. The overall rate is 3.6%.`
      },
      state: { counts: true, unit: 10, flows: [fl(["a", "b", "c", "d"], 6, "visit", [0.3, 0.3, 0.4, 0.2])] },
      metrics: { aware: "1,000", buy: "36", adv: "7" }
    },
    {
      tag: "TECHNIQUE",
      title: "Awareness: be seen by the right people",
      body: `In awareness the question is "is this for me?". The goal is not to sell: it is to be noticed by the target customer and to show you understand their problem.`,
      example: {
        label: "Touchpoints for the bottle",
        text: `A 15-second video about cold coffee.
A search result for "bottle that keeps coffee hot".
A friend's photo with the bottle on a desk.`
      },
      state: { show: ["aware", "consider"], hl: "aware", flows: [fl(["a"], 1.2, "view")] }
    },
    {
      tag: "TECHNIQUE",
      title: "Consideration: answer the comparing questions",
      body: `Now the question is "is this better than the other options?". People look for comparisons, reviews, specifications and answers to what they are unsure about.`,
      example: {
        label: "Content that helps",
        text: `A comparison table with two other bottles.
Reviews with real names.
An FAQ: "Does it leak? Does it fit a car cup holder?"`
      },
      state: { show: ["aware", "consider", "decide"], hl: "consider", flows: [fl(["a", "b"], 1.2, "view", [0.5, 0.5])] }
    },
    {
      tag: "EXAMPLE",
      title: "Decision and purchase: remove the doubts",
      body: `At the decision stage people worry about risk: price surprises, returns, delivery, "what if it is not as good?". Remove each doubt, and measure the drop between stages to see where to work first.`,
      example: {
        label: "Worked example",
        text: `1,000 \xD7 30% consider = 300
300 \xD7 30% reach a decision = 90
90 \xD7 40% buy = 36

The smallest share is at "decision". Add a 30-day refund and free delivery to the page, and watch that step first.`
      },
      state: { hl: "decide", calc: ["1,000 \xD7 30% = 300", "300 \xD7 30% = 90", "90 \xD7 40% = 36 buyers"], counts: true, unit: 10, flows: [fl(["a", "b", "c"], 6, "visit", [0.3, 0.3, 0.4])] },
      metrics: { buy: "36" }
    },
    {
      tag: "TECHNIQUE",
      title: "Advocacy: the journey is a loop",
      body: `After the purchase a happy customer can become someone else's awareness stage: through a review, a photo, a recommendation. Ask for it at the right moment, such as a week after delivery.`,
      example: {
        label: "Worked example",
        text: `36 buyers \xD7 20% tell a friend or leave a review = about 7 people.
Each of those seeds the awareness of someone new, at no ad cost.`
      },
      state: { hl: "advocate", calc: ["36 \xD7 20% \u2248 7 advocates"], flows: [fl(["a", "b", "c", "d"], 5, "sale", [0.3, 0.3, 0.4, 0.2])], counts: true, unit: 10 },
      metrics: { adv: "7" }
    }
  ]
};
var pricing = {
  slug: "pricing-basics",
  track: "fundamentals",
  title: "Pricing Basics",
  minutes: 10,
  level: "Beginner",
  hook: "Price is a signal and a lever. Find the price that earns the most profit, not just the most sales.",
  learn: [
    { text: "The three anchors of a price", step: 2 },
    { text: "How to compare prices by profit", step: 3 },
    { text: "What good-better-best tiers do", step: 4 },
    { text: "What a discount really costs", step: 5 }
  ],
  metrics: [
    { id: "price", label: "Price", icon: "DollarSign" },
    { id: "buyers", label: "Buyers", icon: "Users" },
    { id: "profit", label: "Profit", icon: "Percent" }
  ],
  scene: priceScene,
  cheat: [
    "Floor = your cost. Ceiling = customer value. Alternatives = the reference.",
    "Compare prices by profit = (price \u2212 cost) \xD7 buyers.",
    "Tiers make a middle choice feel safe.",
    "Units needed after a discount = old profit per unit \xF7 new profit per unit."
  ],
  steps: [
    {
      tag: "PROBLEM",
      title: "Price is a signal and a lever",
      body: `A price tells people what to expect: a very low price can make them doubt quality, a very high one makes them ask for proof. It is also the strongest profit lever you have: a small change moves profit more than most ad changes.`,
      note: { label: "Key idea", text: "You are not choosing a number. You are choosing who buys, and what they expect." },
      state: { show: ["cost", "alt", "value", "price"], hl: "price", flows: [fl(["l1"], 0.8, "cash"), fl(["l2"], 0.8, "msg"), fl(["l3"], 0.8, "lead")] }
    },
    {
      tag: "TECHNIQUE",
      title: "Three anchors: cost, alternatives, value",
      body: `Your **cost** is the floor. The **alternatives** show what people compare you to. The **value** to the customer is the ceiling. The price sits between the floor and the ceiling, placed by how you want to be seen.`,
      example: {
        label: "Worked example",
        text: `Cost to make and ship: $16 (floor).
Supermarket flask $15, premium brand $59 (alternatives).
Value: if the bottle replaces a $4 caf\xE9 coffee on 3 days a week, it saves $4 \xD7 3 \xD7 52 = $624 a year (ceiling for a heavy user).

A price of $39 is above cost, well under the premium brand, and a small share of the value.`
      },
      state: { show: ["cost", "alt", "value", "price"], hl: "price", flows: [fl(["l1"], 0.8, "cash"), fl(["l2"], 0.8, "msg"), fl(["l3"], 0.8, "lead")] },
      metrics: { price: "$39" }
    },
    {
      tag: "EXAMPLE",
      title: "Test prices by profit, not by sales",
      body: `The price with the most buyers is rarely the price with the most profit. Estimate how many of 1,000 interested people buy at each price, and compare profit = (price \u2212 cost) \xD7 buyers.`,
      example: {
        label: "Worked example (illustrative demand)",
        text: `$29: 500 buy \xD7 ($29 \u2212 $16) = $6,500
$39: 350 buy \xD7 ($39 \u2212 $16) = $8,050
$59: 150 buy \xD7 ($59 \u2212 $16) = $6,450

The middle price earns the most.`
      },
      state: {
        hl: "price",
        calc: ["$29: 500 \xD7 $13 = $6,500", "$39: 350 \xD7 $23 = $8,050", "$59: 150 \xD7 $43 = $6,450"],
        counts: true,
        unit: 10,
        flows: [fl(["l4"], 6, "sale", [0.35])]
      },
      metrics: { price: "$39", buyers: "350", profit: "$8,050" }
    },
    {
      tag: "TECHNIQUE",
      title: "Good, better, best",
      body: `Offering three versions helps people choose and lets you serve different budgets. Many buyers pick the middle one because it feels like a safe choice. Make sure each step up has a clear extra benefit.`,
      example: {
        label: "Example",
        text: `Basic $29: plain bottle.
Standard $39: insulated, with a leak-proof lid.
Premium $59: also a carry case and free engraving.`
      },
      state: { show: ["cost", "alt", "value", "price", "buy"], hl: "buy", flows: [fl(["l4"], 3, "sale", [0.5])] }
    },
    {
      tag: "PITFALL",
      title: "Discounts cost more than they look",
      body: `A discount cuts the profit on every unit you sell, so you need many more sales to break even.`,
      example: {
        label: "Worked example",
        text: `20% off $39 = $31.20.
Profit per bottle falls from $23 to $31.20 \u2212 $16 = $15.20.
Units needed to earn the same profit: $23 \xF7 $15.20 = 1.51, so 51% more sales just to stand still.`
      },
      state: { hl: "price", callout: { node: "price", text: "20% off = 51% more sales" }, calc: ["$31.20 \u2212 $16 = $15.20", "$23 \xF7 $15.20 = 1.51"] },
      metrics: { price: "$31.20" }
    }
  ]
};
var pipeline = {
  slug: "pipeline-math",
  track: "selling",
  title: "Pipeline Math",
  minutes: 9,
  level: "Intermediate",
  hook: "Work out how many leads you need for a target, then find the step that is holding the numbers down.",
  learn: [
    { text: "The stages of a sales pipeline", step: 1 },
    { text: "How to forecast forwards", step: 2 },
    { text: "How to plan backwards from a target", step: 3 },
    { text: "How to pick the step to improve", step: 4 },
    { text: "How to keep a pipeline honest", step: 5 }
  ],
  metrics: [
    { id: "leads", label: "Leads", icon: "Users" },
    { id: "deals", label: "Deals", icon: "CircleCheck" },
    { id: "rev", label: "Revenue", icon: "DollarSign" }
  ],
  scene: pipeScene,
  cheat: [
    "Pipeline: leads, meetings, proposals, deals, revenue.",
    "Forward: leads \xD7 each conversion rate \xD7 deal value.",
    "Backward: target \xF7 deal value, then divide by each rate in turn.",
    "Improve the weakest step first."
  ],
  steps: [
    {
      tag: "PROBLEM",
      title: "Revenue is the end of a pipeline",
      body: `Every sale passes through the same stages: someone becomes a **lead**, books a **meeting**, gets a **proposal**, and becomes a **deal**. Each step has a conversion rate, and the rates multiply.`,
      example: {
        label: "Example (illustrative)",
        text: `200 leads \xD7 10% meet = 20 meetings
20 \xD7 50% get a proposal = 10
10 \xD7 30% sign = 3 deals
3 \xD7 $4,000 = $12,000 a month.`
      },
      state: { counts: true, unit: 10, flows: [fl(["a", "b", "c", "d"], 6, "lead", [0.1, 0.5, 0.3, 1])] },
      metrics: { leads: "200", deals: "3", rev: "$12,000" }
    },
    {
      tag: "EXAMPLE",
      title: "Forward: what do these leads give you?",
      body: `Take what you have and multiply forward. This is the simplest forecast and it shows which steps you could push on.`,
      state: { hl: "deal", calc: ["200 \xD7 10% = 20 meetings", "20 \xD7 50% = 10 proposals", "10 \xD7 30% = 3 deals", "3 \xD7 $4,000 = $12,000"], flows: [fl(["a", "b", "c", "d"], 3, "lead", [0.1, 0.5, 0.3, 1])] },
      metrics: { leads: "200", deals: "3", rev: "$12,000" }
    },
    {
      tag: "EXAMPLE",
      title: "Backward: how many leads for a target?",
      body: `Start from the revenue you want and divide back through each step.`,
      example: {
        label: "Worked example",
        text: `Target $20,000 \xF7 $4,000 per deal = 5 deals.
5 deals \xF7 30% = 17 proposals.
17 \xF7 50% = 34 meetings.
34 \xF7 10% = 340 leads.

So you need about 340 leads a month, not 200.`
      },
      state: { hl: "lead", calc: ["$20,000 \xF7 $4,000 = 5 deals", "5 \xF7 30% = 17 proposals", "17 \xF7 50% = 34 meetings", "34 \xF7 10% = 340 leads"], counts: true, unit: 10, flows: [fl(["a", "b", "c", "d"], 6, "lead", [0.1, 0.5, 0.3, 1])] },
      metrics: { leads: "340", deals: "5", rev: "$20,000" }
    },
    {
      tag: "EXAMPLE",
      title: "Improve the weakest step",
      body: `Instead of finding 140 more leads, ask which step could improve cheaply. A better proposal could raise the win rate.`,
      example: {
        label: "Worked example",
        text: `17 proposals \xD7 30% = 5.1 deals = $20,400.
17 proposals \xD7 40% = 6.8 deals = $27,200.

6.8 \xF7 5.1 = 1.33: a ten-point gain in one step adds 33% to revenue, with no extra leads.`
      },
      note: { label: "Key idea", text: "Every step multiplies the result, so a gain at any step lifts the whole pipeline." },
      state: { hl: "prop", calc: ["17 \xD7 30% = 5.1 deals = $20,400", "17 \xD7 40% = 6.8 deals = $27,200", "+33%"], flows: [fl(["c", "d"], 3, "sale", [0.4, 1])] },
      metrics: { deals: "6.8", rev: "$27,200" }
    },
    {
      tag: "PITFALL",
      title: "Keep the pipeline honest",
      body: `A pipeline full of old, silent deals gives a false forecast. Give each stage a clear exit rule ("proposal sent", "budget confirmed"), set a next step with a date for every deal, and remove deals that have been quiet too long.`,
      note: { label: "Try it", text: "List your stages, write the one question that moves a deal to the next stage, and count how many deals have had no activity for 30 days." },
      state: { hl: "prop", callout: { node: "prop", text: "Next step + date" } }
    }
  ]
};
var seo = {
  slug: "seo-basics",
  track: "online",
  title: "SEO Basics",
  minutes: 9,
  level: "Beginner",
  hook: "Search brings people who are already looking. Learn how engines rank pages and how to earn the click.",
  learn: [
    { text: "How a search engine finds and ranks pages", step: 1 },
    { text: "What search intent is", step: 2 },
    { text: "The on-page basics", step: 3 },
    { text: "Why position is worth so many clicks", step: 4 },
    { text: "Why SEO is slow, and what to avoid", step: 5 }
  ],
  metrics: [
    { id: "searches", label: "Searches / month", icon: "Search" },
    { id: "clicks", label: "Clicks", icon: "MousePointerClick" },
    { id: "sales", label: "Sales", icon: "ShoppingCart" }
  ],
  scene: seoScene,
  cheat: [
    "Search engines crawl, index, then rank pages.",
    "Match the intent: learn, compare, buy, or find a site.",
    "Title tag: say what the page is, under about 60 characters.",
    "Clicks = searches \xD7 click-through rate. SEO takes months."
  ],
  steps: [
    {
      tag: "TECHNIQUE",
      title: "Crawl, index, rank",
      body: `A search engine sends programs to **crawl** pages by following links, stores what it finds in an **index**, and when someone searches it **ranks** the pages it thinks best answer that query. Rankings use many signals; three that always matter are relevance to the query, how trusted the page is (other sites link to it), and how good the page is to use.`,
      state: { show: ["q", "crawl", "rank"], hl: "rank", flows: [fl(["a", "b"], 1.2, "msg", [1, 1], true)] }
    },
    {
      tag: "TECHNIQUE",
      title: "Match the intent behind the words",
      body: `Every search has an intent: to **learn**, to **compare**, to **buy**, or to **find a place**. A page ranks and converts when it matches the intent.`,
      example: {
        label: "Example",
        text: `"how to keep coffee hot": learn. An article fits.
"best steel coffee bottle": compare. A comparison page fits.
"buy steel coffee bottle": buy. A product page fits.`
      },
      state: { show: ["q", "crawl", "rank", "click"], hl: "q", flows: [fl(["a", "b", "c"], 1.2, "lead", [1, 1, 1])] }
    },
    {
      tag: "BEFORE/AFTER",
      title: "On-page basics",
      body: `Put the main topic in the **title** (what people see in results), in the main **heading**, and in plain words in the first paragraph. Use short readable URLs, describe images, and make the page fast.`,
      example: {
        label: "Before / after",
        text: `Before, title: "Home | Keep Co"
After, title: "Steel Coffee Bottle That Stays Hot 11 Hours | Keep" (50 characters)

The second says what the page is and gives a reason to click.`
      },
      state: { hl: "crawl", flows: [fl(["a", "b", "c"], 1.2, "msg", [1, 1, 1], true)] }
    },
    {
      tag: "EXAMPLE",
      title: "Position is worth clicks",
      body: `Higher positions get far more clicks. The exact share varies by query and layout; these are illustrative numbers.`,
      example: {
        label: "Worked example (illustrative)",
        text: `10,000 searches a month.
Position 1, 25% click: 2,500 clicks \xD7 3% buy = 75 sales.
Position 5, 5% click: 500 clicks \xD7 3% buy = 15 sales.

Five times the sales from the same keyword.`
      },
      state: { hl: "click", calc: ["Position 1: 10,000 \xD7 25% = 2,500 clicks", "2,500 \xD7 3% = 75 sales", "Position 5: 500 clicks \u2192 15 sales"], counts: true, unit: 100, flows: [fl(["a", "b", "c", "d"], 6, "visit", [1, 1, 0.25, 0.03])] },
      metrics: { searches: "10,000", clicks: "2,500", sales: "75" }
    },
    {
      tag: "PITFALL",
      title: "SEO is slow, and shortcuts hurt",
      body: `New pages often take weeks or months to rank, so plan for patience and measure impressions and clicks in your search tools. Do not buy links, stuff a page with repeated keywords or copy other pages: search engines work against these, and visitors leave.`,
      note: { label: "Try it", text: "Write down five searches your customer would type, and which page of yours should answer each one." },
      state: { hl: "conv", callout: { node: "conv", text: "Write for people" } }
    }
  ]
};
var email = {
  slug: "email-and-lists",
  track: "online",
  title: "Email & Lists",
  minutes: 9,
  level: "Beginner",
  hook: "A list is an audience you own. Build it with permission and learn what one send is worth.",
  learn: [
    { text: "Why a list beats borrowed audiences", step: 1 },
    { text: "How to ask permission and welcome people", step: 2 },
    { text: "How to write a subject line", step: 3 },
    { text: "How to work out what a send earns", step: 4 },
    { text: "Why relevance beats volume", step: 5 }
  ],
  metrics: [
    { id: "list", label: "List", icon: "Users" },
    { id: "orders", label: "Orders", icon: "ShoppingCart" },
    { id: "rps", label: "Revenue / subscriber", icon: "DollarSign" }
  ],
  scene: emailScene,
  cheat: [
    "Ask permission, say what you will send, make unsubscribing easy.",
    "Send a welcome email straight away.",
    "Revenue per subscriber = orders \xD7 order value \xF7 list size.",
    "Segment by interest. Remove people who never open."
  ],
  steps: [
    {
      tag: "PROBLEM",
      title: "You own the list",
      body: `On social platforms a change to the algorithm can cut your reach overnight. An email list belongs to you: people gave you their address and asked to hear from you.`,
      state: { show: ["list", "send"], hl: "list", flows: [fl(["a"], 1.2, "msg")] }
    },
    {
      tag: "TECHNIQUE",
      title: "Ask permission and send a welcome",
      body: `Say clearly what people will get and how often, use an unticked consent box where the law asks for it, and always include an easy unsubscribe link. Rules differ by country, so check them for where your readers live.

Send a welcome email immediately: thank them, deliver what you promised, and say what comes next.`,
      example: {
        label: "Example welcome email",
        text: `Subject: "Your planner is here (and what to expect)"

> "Thanks for joining. Your planner is attached. Once a week I will send one short tip for cakes people remember. You can leave any time with one click."`
      },
      state: { show: ["list", "send", "open"], hl: "send", flows: [fl(["a", "b"], 1.2, "msg", [1, 0.7], true)] }
    },
    {
      tag: "BEFORE/AFTER",
      title: "Subject line and preview text",
      body: `The subject line decides whether the email is opened. Make it specific, say what is inside, and match what the email delivers.`,
      example: {
        label: "Before / after",
        text: `Before: "Newsletter #14"
After: "Still-hot coffee at 5 pm: 3 customer tests"

Preview text continues the thought: "See the numbers and the one mistake to avoid."`
      },
      state: { hl: "open", counts: true, unit: 10, flows: [fl(["a", "b"], 6, "msg", [1, 0.5])] }
    },
    {
      tag: "EXAMPLE",
      title: "What does one send earn?",
      body: `Follow the list through each step and attach a value to what happens at the end.`,
      example: {
        label: "Worked example (illustrative)",
        text: `2,000 subscribers \xD7 40% open = 800
800 \xD7 15% click = 120
120 \xD7 10% buy = 12 orders
12 \xD7 $39 = $468
$468 \xF7 2,000 = $0.23 for each subscriber, for one send.`
      },
      state: { hl: "buy", calc: ["2,000 \xD7 40% = 800 opens", "800 \xD7 15% = 120 clicks", "120 \xD7 10% = 12 orders", "12 \xD7 $39 = $468"], counts: true, unit: 10, flows: [fl(["a", "b", "c", "d"], 6, "sale", [1, 0.4, 0.15, 0.1])] },
      metrics: { list: "2,000", orders: "12", rps: "$0.23" }
    },
    {
      tag: "PITFALL",
      title: "Relevance beats volume",
      body: `Sending more to everyone eventually trains people to ignore you. Group subscribers by what they asked for or bought, send each group what fits, and every few months remove people who never open so your messages reach inboxes.`,
      example: {
        label: "Example segments",
        text: `Bought a bottle: care tips and accessories.
Downloaded the planner, never bought: a first-order offer.
Not opened in 6 months: one last "still want these?" email, then remove.`
      },
      state: { hl: "list", callout: { node: "list", text: "Send what fits them" } }
    }
  ]
};
var story = {
  slug: "storytelling",
  track: "persuasion",
  title: "Storytelling That Sells",
  minutes: 8,
  level: "Beginner",
  hook: "Facts inform. A true story makes people care enough to remember and act.",
  learn: [
    { text: "Why stories are remembered", step: 1 },
    { text: "The five beats of a story", step: 2 },
    { text: "Why the customer is the hero", step: 3 },
    { text: "How to turn a feature list into a story", step: 4 },
    { text: "Why every story must be true", step: 5 }
  ],
  metrics: [{ id: "read", label: "Still reading (illustrative)", icon: "Eye" }],
  scene: storyScene,
  cheat: [
    "Beats: hero, want, obstacle, guide, result.",
    "The customer is the hero. You are the guide.",
    "Keep one person, one problem, one change.",
    "Never invent customers, quotes or numbers."
  ],
  steps: [
    {
      tag: "TECHNIQUE",
      title: "Why stories work",
      body: `A story gives people a person to follow, a problem to care about and a reason to keep reading. Stories tend to be easier to remember than a list of facts, and they let a reader imagine themselves in the result.`,
      state: { counts: true, unit: 10, flows: [fl(["a", "b", "c", "d"], 6, "view", [0.9, 0.9, 0.9, 0.9])] },
      metrics: { read: "\u2248 66%" }
    },
    {
      tag: "TECHNIQUE",
      title: "Five beats",
      body: `1. A **hero** (a person like your customer)
2. who **wants** something
3. but an **obstacle** is in the way,
4. until a **guide** helps (that is you),
5. and the **result** changes their day.

Short stories need only a sentence or two for each beat.`,
      state: { hl: "obs", flows: [fl(["a", "b", "c", "d"], 2, "msg", [1, 1, 1, 1])] }
    },
    {
      tag: "TECHNIQUE",
      title: "The customer is the hero",
      body: `Most weak brand stories are about the company. Strong ones are about the customer, with the brand as the guide: empathic about the problem and clear about the way out.`,
      example: {
        label: "Before / after",
        text: `About us: "Founded in 2019, we are passionate about premium drinkware."

About them: "You make coffee at 7, drink it cold at 10, and microwave it twice. We built a bottle so 3 pm tastes like 7."`
      },
      state: { hl: "hero", flows: [fl(["a", "b"], 1.5, "msg")] }
    },
    {
      tag: "BEFORE/AFTER",
      title: "From a feature list to a story",
      body: `A feature list is true but flat. The same facts inside a short story become something a reader pictures.`,
      example: {
        label: "Before / after (example customer, shared with permission)",
        text: `Before: "Double-wall steel. 600 ml. Leak-proof lid."

After: "Sam used to give up on her coffee by ten. She swapped to the Keep bottle in March. Now her 3 pm cup is as hot as her first, and she has stopped buying a second one."`
      },
      state: { hl: "guide", counts: true, unit: 10, flows: [fl(["a", "b", "c", "d"], 6, "view", [0.95, 0.9, 0.95, 0.95])] },
      metrics: { read: "\u2248 73%" }
    },
    {
      tag: "PITFALL",
      title: "Every story must be true",
      body: `Never invent customers, quotes or results. Ask real customers for permission before you use their story, check the numbers, and say when an example is an illustration. Trust is built over years and lost with one made-up review.`,
      state: { hl: "win", callout: { node: "win", text: "True, and with permission" } }
    }
  ]
};
var referral = {
  slug: "referral-loops",
  track: "promotion",
  title: "Viral Loops & Referrals",
  minutes: 10,
  level: "Intermediate",
  hook: "Learn the one number that tells you whether your users can bring in the next users.",
  learn: [
    { text: "What a referral loop is", step: 1 },
    { text: "Why rewards work best for both sides", step: 2 },
    { text: "How to compute the viral coefficient", step: 3 },
    { text: "How to add up total reach", step: 4 },
    { text: "How to raise k without losing money", step: 5 }
  ],
  metrics: [
    { id: "users", label: "Starting users", icon: "Users" },
    { id: "k", label: "Viral coefficient k", icon: "Divide" },
    { id: "total", label: "Total reach", icon: "Globe" }
  ],
  scene: refScene,
  cheat: [
    "k = invites per user \xD7 share of invites that join.",
    "Total reach = starting users \xF7 (1 \u2212 k), when k is below 1.",
    "Reward both sides, and make sharing take one click.",
    "Check the reward against your margin on the first order."
  ],
  steps: [
    {
      tag: "PROBLEM",
      title: "Growth that feeds itself",
      body: `In a referral loop, customers invite friends, friends join and buy, and a reward closes the loop and encourages the next invite. Each turn of the loop is customers you did not pay to reach.`,
      state: { counts: true, unit: 1, flows: [fl(["l1", "l2", "l3", "l4", "l5"], 3, "lead", [1, 0.4, 0.5, 1, 1])] }
    },
    {
      tag: "TECHNIQUE",
      title: "Reward both sides",
      body: `A reward for the person who invites and for the friend who joins feels fair and gives the friend a reason to say yes. Dropbox's well-known programme worked this way, giving extra storage to both people.`,
      example: {
        label: "Example",
        text: `"Give a friend $10 off their first order. When they buy, you get $10 too."

The message to the friend is a gift, not a request.`
      },
      state: { hl: "reward", flows: [fl(["l3", "l4", "l5"], 2, "cash")] }
    },
    {
      tag: "EXAMPLE",
      title: "The viral coefficient",
      body: `**k** is how many new users each user brings in: the number of invites each sends, multiplied by the share of invites that become users.`,
      example: {
        label: "Worked example",
        text: `100 users \xD7 4 invites = 400 invites.
400 \xD7 15% join = 60 new users.
k = 60 \xF7 100 = 0.6.`
      },
      state: { hl: "invite", calc: ["100 \xD7 4 = 400 invites", "400 \xD7 15% = 60 new users", "k = 60 \xF7 100 = 0.6"], counts: true, unit: 1, flows: [fl(["l1", "l2"], 4, "lead", [1, 0.15])] },
      metrics: { users: "100", k: "0.6" }
    },
    {
      tag: "EXAMPLE",
      title: "Add up the waves",
      body: `The 60 new users also invite friends, who invite more. Each wave is k times the last. When k is below 1 the waves shrink and the total is finite.`,
      example: {
        label: "Worked example",
        text: `100 + 60 + 36 + 21.6 + \u2026 = 100 \xF7 (1 \u2212 0.6) = 250 users.

With k = 0.8 the same 100 users reach 100 \xF7 0.2 = 500. With k at 1 or above, the loop keeps growing without more spend (in practice it is hard to stay there).`
      },
      state: { hl: "friend", calc: ["100 + 60 + 36 + 21.6 + \u2026 = 250", "100 \xF7 (1 \u2212 0.6) = 250", "k = 0.8 \u2192 500"], flows: [fl(["l1", "l2", "l3"], 3, "lead", [1, 0.6, 0.6])] },
      metrics: { total: "250" }
    },
    {
      tag: "PITFALL",
      title: "Raise k, but check the reward",
      body: `You can raise k by making sharing a single tap, asking right after a good moment (a delivery, a win), and writing a message people are happy to send. But a reward is a cost.`,
      example: {
        label: "Worked example",
        text: `The bottle earns $23 margin on a $39 order.
Rewards of $10 + $10 = $20.
$23 \u2212 $20 = $3 left on the first order.

Still positive, and the friend may buy again, but a $15 reward would lose money.`
      },
      state: { hl: "reward", callout: { node: "reward", text: "$23 margin \u2212 $20 rewards = $3" }, calc: ["$23 \u2212 $20 = $3 on the first order"] }
    }
  ]
};
var formats = {
  slug: "script-formats",
  track: "script",
  title: "Script Formats: Ads, UGC, Explainers, Stories",
  minutes: 10,
  level: "Beginner",
  hook: "The same product needs a different script depending on the goal. Pick the format first.",
  learn: [
    { text: "How to pick a format from the goal", step: 1 },
    { text: "How a short ad is built", step: 2 },
    { text: "How creator-style videos work", step: 3 },
    { text: "How an explainer is organised", step: 4 },
    { text: "How to get a good customer story", step: 5 }
  ],
  metrics: [
    { id: "len", label: "Length", icon: "Clock" },
    { id: "words", label: "Word budget", icon: "Type" }
  ],
  scene: formatScene,
  cheat: [
    "Ad: hook, benefit, proof, action in 15 to 30 seconds.",
    "Creator style: first person, product in use, say if it is paid or gifted.",
    "Explainer: problem, how it works, result in 60 to 90 seconds.",
    "Speaking pace is about 2.5 words a second."
  ],
  steps: [
    {
      tag: "PROBLEM",
      title: "Pick the format for the goal",
      body: `A video that tries to do everything does nothing well. Decide what the viewer should do, then choose the format that does that job best: a **short ad** to get attention, a **creator-style** video for trust, an **explainer** for something that needs showing, a **customer story** for proof.`,
      state: {
        hl: "goal",
        flows: [fl(["g1", "o1"], 1.2, "msg"), fl(["g2", "o2"], 1.2, "lead"), fl(["g3", "o3"], 1.2, "view"), fl(["g4", "o4"], 1.2, "sale")]
      }
    },
    {
      tag: "EXAMPLE",
      title: "Short ad: hook, benefit, proof, action",
      body: `A short ad is 15 to 30 seconds, so every line has a job. At 2.5 words a second, 15 seconds is about 38 words.`,
      example: {
        label: "15-second script (about 38 words)",
        text: `0-3 s: "Coffee cold by ten?"
3-8 s: "The Keep bottle holds heat for eleven hours."
8-12 s: "Tested: 91 degrees in, 74 out."
12-15 s: "Get yours this week."`
      },
      state: { show: ["goal", "ad", "out"], hl: "ad", flows: [fl(["g1", "o1"], 1.6, "msg")] },
      metrics: { len: "15 s", words: "\u2248 38" }
    },
    {
      tag: "TECHNIQUE",
      title: "Creator style: talk like a person",
      body: `Creator-style (user-generated) videos look like a friend talking to the camera: first person, a real setting, the product in use. They feel less like an ad and build trust.

If you paid the creator or gave them the product, say so clearly, as advertising rules in many countries require.`,
      example: {
        label: "Example opening",
        text: `> "I used to give up on my coffee by ten. A friend sent me this bottle and I did not believe the eleven hours, so I tested it."

Then show the test, and say how it ended.`
      },
      state: { show: ["goal", "ugc", "out"], hl: "ugc", flows: [fl(["g2", "o2"], 1.6, "lead")] },
      metrics: { len: "30 to 45 s", words: "75 to 112" }
    },
    {
      tag: "TECHNIQUE",
      title: "Explainer: problem, how it works, result",
      body: `An explainer runs 60 to 90 seconds, which is about 150 to 225 words. Spend the first third on the problem, the middle on how the product solves it step by step, and the last third on the result and a single action.`,
      example: {
        label: "Structure for the bottle",
        text: `Problem (20 s): why coffee goes cold.
How it works (40 s): the two walls and the vacuum between them, shown as a cut-away.
Result (20 s): what 11 hours looks like, and where to buy.`
      },
      state: { show: ["goal", "exp", "out"], hl: "exp", calc: ["60 s \xD7 2.5 = 150 words", "90 s \xD7 2.5 = 225 words"], flows: [fl(["g3", "o3"], 1.6, "view")] },
      metrics: { len: "60 to 90 s", words: "150 to 225" }
    },
    {
      tag: "TECHNIQUE",
      title: "Customer story: ask for a good one",
      body: `A customer story is proof from a real person. Ask open questions and let them talk:

- "What was it like before?"
- "What made you try it?"
- "What changed, and can you give a number?"

Get written permission to use their words and image.`,
      state: { show: ["goal", "story", "out"], hl: "story", flows: [fl(["g4", "o4"], 1.6, "sale")] },
      metrics: { len: "45 to 60 s", words: "112 to 150" }
    }
  ]
};
var lighting = {
  slug: "lighting-basics",
  track: "production",
  title: "Lighting: Key, Fill and Back",
  minutes: 9,
  level: "Beginner",
  hook: "Good light is shape and direction. Three lights, or one window and a white card, are enough.",
  learn: [
    { text: "What the key light does", step: 1 },
    { text: "How fill sets the contrast", step: 2 },
    { text: "Why a back light helps", step: 3 },
    { text: "The difference between soft and hard light", step: 4 },
    { text: "The most common lighting mistakes", step: 5 }
  ],
  metrics: [{ id: "ratio", label: "Key to fill ratio", icon: "Scale" }],
  scene: lightScene,
  cheat: [
    "Key: main light, about 45 degrees to the side and a little above eye level.",
    "Fill: softer, from the other side. A 2:1 ratio means fill is half the key.",
    "Back light: behind and above, separates the subject from the background.",
    "Bigger and closer sources are softer. Match colour temperature."
  ],
  steps: [
    {
      tag: "TECHNIQUE",
      title: "Key light: one main source",
      body: `The key light is the main light and sets the look. Put it about 45 degrees to one side of the camera and a little above eye level, so shadows fall across the face and give it shape. A large window works well.`,
      state: { show: ["key", "subj", "cam"], hl: "key", flows: [fl(["a"], 1.4, "lead"), fl(["d"], 1, "view")] }
    },
    {
      tag: "TECHNIQUE",
      title: "Fill: set how dark the shadows are",
      body: `The fill light or a white reflector on the other side lifts the shadows. A **2:1 ratio** means the key is twice as bright as the fill (a difference of one stop): a soft, natural look. Higher ratios look more dramatic.`,
      example: {
        label: "Cheap version",
        text: `Window as key, a white foam board as fill on the other side. Move the board closer for lighter shadows, and further for darker ones.`
      },
      state: { show: ["key", "fill", "subj", "cam"], hl: "fill", flows: [fl(["a"], 1.4, "lead"), fl(["b"], 0.8, "msg"), fl(["d"], 1, "view")] },
      metrics: { ratio: "2:1" }
    },
    {
      tag: "TECHNIQUE",
      title: "Back light: separate subject and background",
      body: `A light behind and above the subject draws a thin bright edge around the hair and shoulders. It lifts the subject off the background and gives depth. Keep it subtle, and keep it out of the lens.`,
      state: { hl: "back", flows: [fl(["a"], 1.4, "lead"), fl(["b"], 0.8, "msg"), fl(["c"], 1, "sale"), fl(["d"], 1, "view")] },
      metrics: { ratio: "2:1" }
    },
    {
      tag: "TECHNIQUE",
      title: "Soft or hard",
      body: `Light is **soft** when the source is large compared with the subject and close to it: shadows fade gently, skin looks smooth. It is **hard** when the source is small or far away: sharp shadows, strong drama.

A lamp pointed through a white sheet or a diffusion panel becomes a larger, softer source.`,
      example: {
        label: "Example",
        text: `Interview or product ad: soft, large source, close.
A tense scene or a gritty look: hard, small source, further away.`
      },
      state: { hl: "key", flows: [fl(["a"], 2, "lead"), fl(["d"], 1, "view")] }
    },
    {
      tag: "PITFALL",
      title: "Mixed colours and bright windows",
      body: `Daylight is cool (around 5600 K) and warm household bulbs are around 2700 to 3200 K. Mixing them gives orange on one side of the face and blue on the other. Turn off the room lights when you use a window, or buy bulbs that match.

Do not put the subject with a bright window behind them: the camera will expose for the window and they will turn into a silhouette.`,
      note: { label: "Try it", text: "Film the same person facing a window, then with their back to it, and compare the faces." },
      state: { hl: "subj", callout: { node: "subj", text: "Face the window" } }
    }
  ]
};
var budget = {
  slug: "production-budget",
  track: "big",
  title: "The Production Budget",
  minutes: 10,
  level: "Intermediate",
  hook: "Fit the idea to the money before you shoot, keep a reserve, and know where you can cut.",
  learn: [
    { text: "Why the idea must fit the budget", step: 1 },
    { text: "The buckets of a production budget", step: 2 },
    { text: "How a $5,000 spot splits up", step: 3 },
    { text: "How to get quotes and keep a reserve", step: 4 },
    { text: "How to cut 20% without ruining the film", step: 5 }
  ],
  metrics: [
    { id: "total", label: "Total budget", icon: "DollarSign" },
    { id: "crew", label: "Crew share", icon: "Percent" }
  ],
  scene: budgetScene,
  cheat: [
    "Buckets: crew, gear and locations, talent, post-production, contingency.",
    "Keep about 10% in reserve.",
    "Get written quotes from two or three suppliers.",
    "Cut by simplifying the idea, not by cutting sound or planning."
  ],
  steps: [
    {
      tag: "PROBLEM",
      title: "Fit the idea to the money",
      body: `A script with five locations and a crowd scene costs far more than one with a single room. Decide the budget before the concept is final, and let it shape the idea: the best small-budget films use what they can afford, well.`,
      state: { hl: "total", flows: [fl(["a"], 1, "cash"), fl(["b"], 1, "cash"), fl(["c"], 1, "cash"), fl(["d"], 1, "cash")] },
      metrics: { total: "$5,000" }
    },
    {
      tag: "TECHNIQUE",
      title: "The buckets",
      body: `- **Crew**: the people and the days they work
- **Gear and locations**: cameras, lights, sound, permits, hire fees
- **Talent**: actors or presenters, and usage fees
- **Post-production**: editing, music licence, colour, subtitles
- **Contingency**: a reserve for what you did not predict`,
      state: { hl: "crew", flows: [fl(["a"], 1.2, "cash"), fl(["b"], 1.2, "cash"), fl(["c"], 1.2, "cash"), fl(["d"], 1.2, "cash")] }
    },
    {
      tag: "EXAMPLE",
      title: "A $5,000 spot",
      body: `Here is one way to split the money for a 60-second product film. The shares vary a lot between projects.`,
      example: {
        label: "Worked example",
        text: `Crew 40% = $2,000
Gear and locations 20% = $1,000
Talent 10% = $500
Post-production 20% = $1,000
Contingency 10% = $500

$2,000 + $1,000 + $500 + $1,000 + $500 = $5,000.`
      },
      state: { calc: ["40% crew = $2,000", "20% gear + places = $1,000", "10% talent = $500", "20% post = $1,000", "10% reserve = $500"], meters: { crew: 0.4, gear: 0.2, talent: 0.1, post: 0.2 }, flows: [fl(["a"], 1.6, "cash"), fl(["b"], 0.8, "cash"), fl(["c"], 0.4, "cash"), fl(["d"], 0.8, "cash")] },
      metrics: { total: "$5,000", crew: "40%" }
    },
    {
      tag: "TECHNIQUE",
      title: "Get quotes, keep a reserve",
      body: `Ask two or three suppliers for written quotes that say what is included: days, hours, equipment, usage rights, number of revisions. Prices that look the same can include very different things.

Always keep about 10% unallocated. Something will cost more: a longer day, a replacement lens, a reshoot of one shot.`,
      state: { hl: "gear", flows: [fl(["b"], 1.4, "cash", [1], true)] }
    },
    {
      tag: "EXAMPLE",
      title: "Cut 20% without ruining it",
      body: `When the budget drops, cut the things that do not carry the film. Keep planning and sound, which protect everything else.`,
      example: {
        label: "Worked example",
        text: `20% of $5,000 = $1,000.
One fewer crew member: \u2212$400.
Shoot in one location instead of two: \u2212$200.
Use your own camera kit instead of renting: \u2212$300.
A simpler music licence: \u2212$100.

$400 + $200 + $300 + $100 = $1,000.`
      },
      state: { calc: ["\u2212$400 crew", "\u2212$200 location", "\u2212$300 gear", "\u2212$100 music", "= \u2212$1,000 (20%)"], hl: "total", flows: [fl(["a"], 1, "cash"), fl(["b"], 0.6, "cash"), fl(["d"], 0.6, "cash")] },
      metrics: { total: "$4,000" }
    }
  ]
};
var moreLessons2 = [journey, pricing, pipeline, seo, email, story, referral, formats, lighting, budget];

// src/content/lessons4.ts
var research = {
  slug: "market-research",
  track: "fundamentals",
  title: "Market Research & Surveys",
  minutes: 9,
  level: "Beginner",
  hook: "A few honest conversations beat a lot of guessing. Learn to ask, and to read the numbers you get back.",
  learn: [
    { text: "The two kinds of research", step: 1 },
    { text: "How to start from one question", step: 2 },
    { text: "How to run useful interviews", step: 3 },
    { text: "How sample size sets the margin of error", step: 4 },
    { text: "How to avoid leading questions", step: 5 }
  ],
  metrics: [
    { id: "people", label: "People asked", icon: "Users" },
    { id: "err", label: "Margin of error", icon: "Percent" }
  ],
  scene: researchScene,
  cheat: [
    "Secondary research uses data that exists. Primary research asks people.",
    "Start from the decision the research will inform.",
    "Ask about what people did, not what they would do.",
    "Margin of error is roughly 1 \xF7 \u221An for a yes/no question."
  ],
  steps: [
    {
      tag: "PROBLEM",
      title: "Guessing is the expensive option",
      body: `Research lowers the risk of building or promoting the wrong thing. **Secondary research** uses what already exists: industry reports, competitor sites, reviews, search data. **Primary research** is what you collect yourself: interviews, surveys, observation.

Start with secondary, because it is cheap, then fill the gaps with primary.`,
      state: { show: ["q", "who"], hl: "q", flows: [fl(["a"], 1, "msg", [1], true)] }
    },
    {
      tag: "TECHNIQUE",
      title: "Start from one decision",
      body: `A good research question is tied to a decision. "What do people think of coffee?" is too broad. "Which problem should our first ad talk about?" tells you what to ask and when you are done.`,
      example: {
        label: "Before / after",
        text: `Before: "Learn about our customers."

After: "Find out why office workers stop drinking their coffee, so we can choose the headline for the launch ad."`
      },
      state: { show: ["q", "who", "ask"], hl: "who", flows: [fl(["a", "b"], 1, "msg", [1, 1], true)] }
    },
    {
      tag: "TECHNIQUE",
      title: "Interviews: ask about the past",
      body: `Talk to five to ten people from your target group. People are poor at predicting what they would buy but good at describing what they did last week, so ask about real events and listen more than you speak.`,
      example: {
        label: "Questions that work",
        text: `> "Tell me about the last time your coffee went cold."
> "What did you do about it?"
> "What have you already tried?"

Questions that do not: "Would you buy a bottle like this?"`
      },
      state: { hl: "ask", flows: [fl(["a", "b", "c"], 1.1, "msg", [1, 1, 1], true)] },
      metrics: { people: "8" }
    },
    {
      tag: "EXAMPLE",
      title: "Surveys: sample size and margin of error",
      body: `A survey tells you how common something is, but only roughly. For a yes/no question the margin of error is about 1 \xF7 \u221An at a typical 95% confidence level, in proportion points. It shrinks slowly: four times the answers halves the error.`,
      example: {
        label: "Worked example",
        text: `100 answers: 1 \xF7 \u221A100 = 0.10, so about \xB110 points. "40% said yes" really means somewhere between 30% and 50%.
400 answers: 1 \xF7 \u221A400 = 0.05, so about \xB15 points.`
      },
      state: { hl: "find", calc: ["n = 100: 1 \xF7 10 = \xB110 points", "n = 400: 1 \xF7 20 = \xB15 points"], flows: [fl(["a", "b", "c", "d"], 1.2, "view")] },
      metrics: { people: "400", err: "\xB15 pts" }
    },
    {
      tag: "PITFALL",
      title: "Do not lead the witness",
      body: `A leading question hints at the answer you want, and friends and family tend to be kind rather than honest. Ask neutral questions, ask strangers in your target group, and look for what people did, not for praise.`,
      example: {
        label: "Before / after",
        text: `Before: "Don't you agree our bottle is great?"
After: "What did you use for your coffee last week?"`
      },
      state: { hl: "act", callout: { node: "act", text: "Neutral questions" } }
    }
  ]
};
var swot = {
  slug: "swot-and-competitors",
  track: "fundamentals",
  title: "Competitor Analysis & SWOT",
  minutes: 9,
  level: "Beginner",
  hook: "Sort what you know into four boxes, compare it with your rivals, and choose one move.",
  learn: [
    { text: "What SWOT sorts and why", step: 1 },
    { text: "How to fill it from evidence", step: 2 },
    { text: "How to compare competitors", step: 3 },
    { text: "How to turn SWOT into actions", step: 4 },
    { text: "How to keep SWOT honest", step: 5 }
  ],
  metrics: [{ id: "cap", label: "Daily capacity value", icon: "DollarSign" }],
  scene: swotScene,
  cheat: [
    "SWOT: strengths and weaknesses are inside; opportunities and threats are outside.",
    "Back every item with evidence, and keep three or four per box.",
    "Compare competitors on the things customers choose by.",
    "Turn it into actions: use strengths on opportunities, fix weaknesses that threats exploit."
  ],
  steps: [
    {
      tag: "TECHNIQUE",
      title: "Four boxes: inside and outside",
      body: `SWOT sorts what you know into **Strengths** and **Weaknesses** (about you, inside the business) and **Opportunities** and **Threats** (about the world around you). The point is to separate what you control from what you must respond to.`,
      state: { hl: "biz", flows: [fl(["a"], 0.8, "sale"), fl(["b"], 0.8, "msg"), fl(["c"], 0.8, "lead"), fl(["d"], 0.8, "view")] }
    },
    {
      tag: "EXAMPLE",
      title: "Fill it from evidence",
      body: `Write each point so someone could check it. "Good service" is an opinion; "92% of orders delivered on time" is evidence.`,
      example: {
        label: "Example: a cake bakery",
        text: `Strengths: custom cakes, 2-minute ordering.
Weaknesses: one oven, so a limit of 40 cakes a day.
Opportunities: busy parents, office birthdays.
Threats: cheap supermarket cakes, rising butter prices.

Capacity ceiling: 40 cakes \xD7 $35 = $1,400 a day of revenue, however good the marketing.`
      },
      state: { hl: "w", calc: ["40 cakes \xD7 $35 = $1,400 a day"], flows: [fl(["a"], 0.8, "sale"), fl(["b"], 0.8, "msg"), fl(["c"], 0.8, "lead"), fl(["d"], 0.8, "view")] },
      metrics: { cap: "$1,400" }
    },
    {
      tag: "TECHNIQUE",
      title: "Compare competitors on what customers choose by",
      body: `List three real competitors, including "doing nothing", and compare them on the few things customers actually choose by, such as price, speed, quality and trust. Look for where you can be clearly better, and for gaps nobody serves.`,
      example: {
        label: "Example comparison",
        text: `Supermarket cake: cheapest, instant, not custom.
Other bakery: custom, slow (3-day notice), higher price.
You: custom, next-day delivery, mid price.

The gap: custom cakes that arrive fast.`
      },
      state: { show: ["biz", "o", "t"], hl: "o", flows: [fl(["c"], 1, "lead"), fl(["d"], 1, "view")] }
    },
    {
      tag: "TECHNIQUE",
      title: "Turn the boxes into actions",
      body: `A SWOT is only useful when it changes a decision. Pair the boxes: use a **strength** to seize an **opportunity**, and fix a **weakness** that a **threat** could exploit.`,
      example: {
        label: "Example actions",
        text: `Strength + opportunity: advertise 2-minute ordering to office managers.
Weakness + threat: add a second oven before a busy season, so a big order does not slip to a supermarket.`
      },
      state: { hl: "biz", callout: { node: "biz", text: "Strength \xD7 opportunity" }, flows: [fl(["a"], 1.2, "sale"), fl(["c"], 1.2, "lead")] }
    },
    {
      tag: "PITFALL",
      title: "Keep it short and honest",
      body: `Three or four points per box is enough. Be fair about weaknesses: a SWOT that flatters you is a waste of an afternoon. Review it once or twice a year, because opportunities and threats change.`,
      state: { hl: "w", callout: { node: "w", text: "Evidence, not wishes" } }
    }
  ]
};
var closing = {
  slug: "closing",
  track: "selling",
  title: "Closing",
  minutes: 8,
  level: "Intermediate",
  hook: "Closing is the natural last step of a good conversation: summarise, check, ask, and agree on what happens next.",
  learn: [
    { text: "Why closing is not a trick", step: 1 },
    { text: "How to summarise what you heard", step: 2 },
    { text: "How a trial close tests the water", step: 3 },
    { text: "How to ask for the decision and stay quiet", step: 4 },
    { text: "How to set a dated next step", step: 5 }
  ],
  metrics: [{ id: "next", label: "Next step", icon: "CircleCheck" }],
  scene: closeScene,
  cheat: [
    "Summarise their needs in their words.",
    'Trial close: "How does this fit what you need?"',
    "Ask plainly for the decision, then stop talking.",
    "Always leave with a dated next step and an owner."
  ],
  steps: [
    {
      tag: "PROBLEM",
      title: "Closing is not a trick",
      body: `Many sellers do everything right and then never ask. Closing is simply the natural end of a good conversation: you have shown a fit, so you ask whether to go ahead. It should feel to the buyer like the obvious next step.`,
      state: { show: ["sum", "trial"], hl: "sum", flows: [fl(["a"], 1, "msg", [1], true)] },
      metrics: { next: "\u2014" }
    },
    {
      tag: "TECHNIQUE",
      title: "Summarise in their words",
      body: `Before you ask, repeat what you heard: their problem, what it costs them, and what they said they need. It shows you listened, and it reminds them why they are talking to you.`,
      example: {
        label: "Example script",
        text: `> "So invoices take you about 20 hours a month, that costs roughly $600, and you want them out the same day. Have I got that right?"`
      },
      state: { show: ["sum", "trial", "ask"], hl: "sum", flows: [fl(["a"], 1.1, "msg", [1], true)] }
    },
    {
      tag: "TECHNIQUE",
      title: "Trial close: check before you ask",
      body: `A trial close is a low-pressure question that checks how they feel: "How does this fit with what you need?" If they raise a doubt, deal with it now, not after you have asked for the decision.`,
      state: { show: ["sum", "trial", "ask"], hl: "trial", flows: [fl(["a", "b"], 1.1, "msg", [1, 0.9], true)] }
    },
    {
      tag: "TECHNIQUE",
      title: "Ask plainly, then stop talking",
      body: `Ask directly for the decision, in a sentence that is easy to say yes or no to. Then be silent. The urge to fill the pause is strong, but the next person to speak is usually the one who loses the moment.`,
      example: {
        label: "Before / after",
        text: `Before: "So... yeah... let me know if this sounds like something you might want to maybe think about."

After: "Shall we start the two-week trial on Monday?" (then wait)`
      },
      state: { hl: "ask", show: ["sum", "trial", "ask", "quiet"], flows: [fl(["a", "b", "c"], 1.1, "sale", [1, 0.9, 0.8], true)] }
    },
    {
      tag: "EXAMPLE",
      title: "Always leave with a next step",
      body: `If the answer is yes, confirm the details. If it is "not yet", do not leave it open: agree on a small next step with a date and an owner, so the conversation continues.`,
      example: {
        label: "Example",
        text: `"Fine, you want to check with your partner. Shall I send a one-page summary today, and call you on Thursday at 10:00?"`
      },
      state: { hl: "next", calc: ["Next step: summary today", "Call: Thursday 10:00"], flows: [fl(["a", "b", "c", "d"], 1.1, "sale", [1, 0.9, 0.8, 1], true)] },
      metrics: { next: "Thursday 10:00" }
    }
  ]
};
var cold = {
  slug: "cold-outreach",
  track: "selling",
  title: "Cold Outreach",
  minutes: 9,
  level: "Intermediate",
  hook: "A cold message earns attention with one real detail, one clear benefit and one small ask.",
  learn: [
    { text: "Why relevance is the only licence", step: 1 },
    { text: "How to write a subject and opening line", step: 2 },
    { text: "How to do the maths of outreach", step: 3 },
    { text: "How to follow up without nagging", step: 4 },
    { text: "How to stay respectful and lawful", step: 5 }
  ],
  metrics: [
    { id: "sent", label: "Emails sent", icon: "Mail" },
    { id: "meet", label: "Meetings booked", icon: "Handshake" }
  ],
  scene: coldScene,
  cheat: [
    "Research one real detail about the person.",
    "Short subject, opening about them, one benefit, one small ask.",
    "Meetings = emails \xD7 open rate \xD7 reply rate \xD7 share who book.",
    "Follow up two or three times, then stop. Always offer an opt-out."
  ],
  steps: [
    {
      tag: "PROBLEM",
      title: "Relevance is the only licence",
      body: `A cold message arrives with no relationship behind it. The reader gives it two seconds. It earns more only by being clearly about them: a real detail, a problem they are likely to have, and a reason you are writing to them in particular.`,
      state: { show: ["res", "subj"], hl: "res", flows: [fl(["a"], 1, "msg")] }
    },
    {
      tag: "BEFORE/AFTER",
      title: "Subject and opening line",
      body: `Keep the subject short and specific, and open with something only someone who looked at their business would know.`,
      example: {
        label: "Before / after (selling an invoicing tool to bakeries)",
        text: `Before: "Quick question" / "I hope this finds you well. We are a leading provider of..."

After: "Invoices at Sunrise Bakery?" / "I saw you take wholesale orders for three caf\xE9s. Do you still send those invoices by hand?"`
      },
      state: { show: ["res", "subj", "open"], hl: "open", flows: [fl(["a", "b"], 1.2, "msg", [0.7, 0.7])] }
    },
    {
      tag: "EXAMPLE",
      title: "The maths of outreach",
      body: `Outreach is a funnel like any other. Multiply the steps to see how many messages one meeting costs.`,
      example: {
        label: "Worked example (illustrative)",
        text: `500 emails \xD7 50% open = 250
250 \xD7 10% reply = 25
25 \xD7 40% agree to a meeting = 10 meetings.

So about 50 emails per meeting.`
      },
      state: { calc: ["500 \xD7 50% = 250 opens", "250 \xD7 10% = 25 replies", "25 \xD7 40% = 10 meetings"], counts: true, unit: 10, flows: [fl(["a", "b", "c", "d"], 6, "msg", [0.5, 0.5, 0.5, 0.8])] },
      metrics: { sent: "500", meet: "10" }
    },
    {
      tag: "TECHNIQUE",
      title: "Follow up without nagging",
      body: `Many replies come after the second or third message. Send two or three short follow-ups spaced a few days apart, each adding something new: a useful fact, a short example, a different angle. Then stop.`,
      example: {
        label: "Example follow-up",
        text: `> "One thing I forgot: bakeries we work with cut invoice time from about 30 minutes to 5. Worth a 15-minute call this week?"`
      },
      state: { hl: "val", flows: [fl(["a", "b", "c", "d"], 1.2, "lead", [1, 1, 1, 1], true)] }
    },
    {
      tag: "PITFALL",
      title: "Respect people and the law",
      body: `Rules on unsolicited messages differ by country and by whether the reader is a business or a person, so check the ones that apply to you. Wherever you are, be honest about who you are, give an easy way to opt out, never mislead in the subject line, and stop when someone says no.`,
      state: { hl: "ask", callout: { node: "ask", text: "Always offer an opt-out" } }
    }
  ]
};
var abtest = {
  slug: "ab-testing",
  track: "online",
  title: "A/B Testing",
  minutes: 9,
  level: "Intermediate",
  hook: "Two versions, one change, and enough visitors to tell luck from a real difference.",
  learn: [
    { text: "How an A/B test is set up", step: 1 },
    { text: "Why small gaps can be luck", step: 2 },
    { text: "What more data changes", step: 3 },
    { text: "The rules that keep a test fair", step: 4 },
    { text: "What to test first", step: 5 }
  ],
  metrics: [
    { id: "a", label: "Version A", icon: "FileText" },
    { id: "b", label: "Version B", icon: "Sparkles" }
  ],
  scene: abScene,
  cheat: [
    "Split visitors at random, change one thing, decide the metric first.",
    "A small gap on a small sample can be pure luck.",
    "Run whole weeks and do not stop the moment one version leads.",
    "Test big ideas (offer, headline, form) before small ones (button colour)."
  ],
  steps: [
    {
      tag: "TECHNIQUE",
      title: "Random split, one change",
      body: `In an A/B test each visitor is shown either the current page (**A**) or a version with one change (**B**), chosen at random. Because the groups are alike, a difference in results can be credited to the change, not to who happened to visit.`,
      state: { show: ["vis", "split", "a", "b"], hl: "split", flows: [fl(["l1", "l2"], 1.5, "visit", [1, 1]), fl(["l1", "l3"], 1.5, "lead", [1, 1])] }
    },
    {
      tag: "EXAMPLE",
      title: "Is 40 against 50 a real difference?",
      body: `With small numbers, luck can easily make one version look better.`,
      example: {
        label: "Worked example",
        text: `1,000 visitors saw each version.
A: 40 sign-ups (4%). B: 50 sign-ups (5%).

It looks like B wins by 25%. But with these numbers there is roughly a 1-in-4 chance of seeing a gap this big even if the pages were identical. You cannot tell yet.`
      },
      state: { hl: "win", counts: true, unit: 10, calc: ["A: 40 of 1,000 = 4%", "B: 50 of 1,000 = 5%", "Roughly a 1-in-4 chance this is luck"], flows: [fl(["l1", "l2", "l4"], 3, "visit", [1, 1, 0.04]), fl(["l1", "l3", "l5"], 3, "lead", [1, 1, 0.05])] },
      metrics: { a: "40 (4%)", b: "50 (5%)" }
    },
    {
      tag: "EXAMPLE",
      title: "The same gap with ten times the data",
      body: `The same 4% against 5% becomes convincing when many more people have seen the pages.`,
      example: {
        label: "Worked example",
        text: `10,000 visitors each.
A: 400 sign-ups. B: 500 sign-ups.

Now a gap this size would happen by luck far less than 1 time in 100. B is genuinely better.`
      },
      state: { hl: "b", counts: true, unit: 100, calc: ["A: 400 of 10,000 = 4%", "B: 500 of 10,000 = 5%", "Far less than 1 in 100 to be luck"], flows: [fl(["l1", "l2", "l4"], 3, "visit", [1, 1, 0.04]), fl(["l1", "l3", "l5"], 3, "lead", [1, 1, 0.05])] },
      metrics: { a: "400 (4%)", b: "500 (5%)" }
    },
    {
      tag: "TECHNIQUE",
      title: "Rules for a fair test",
      body: `- Choose one metric before you start
- Change only one thing
- Run for whole weeks, because weekdays and weekends differ
- Do not stop the moment one version pulls ahead: early leads often fade
- Keep both versions running at the same time`,
      state: { hl: "split", flows: [fl(["l1", "l2"], 1.4, "visit", [1, 1]), fl(["l1", "l3"], 1.4, "lead", [1, 1])] }
    },
    {
      tag: "PITFALL",
      title: "Test big ideas first",
      body: `Changing the shade of a button rarely moves results enough to detect. Test the things that change what the visitor understands or risks: the offer, the headline, the price, the number of form fields. Write down every test and its result, so you do not repeat yourself.`,
      note: { label: "Try it", text: 'Write one hypothesis: "If we change X to Y, then Z will rise, because ...". Test that.' },
      state: { hl: "win", callout: { node: "win", text: "One idea, enough data" } }
    }
  ]
};
var attribution = {
  slug: "analytics-attribution",
  track: "online",
  title: "Analytics & Attribution",
  minutes: 10,
  level: "Intermediate",
  hook: "One sale usually has several touches behind it. Decide how to share the credit, and know the limits.",
  learn: [
    { text: "Why one sale has many touches", step: 1 },
    { text: "First-touch, last-touch and linear credit", step: 2 },
    { text: "How the models split a $60 sale", step: 3 },
    { text: "How to tag links so you can see sources", step: 4 },
    { text: "Why no model is the truth", step: 5 }
  ],
  metrics: [
    { id: "ad", label: "Ad credit", icon: "Megaphone" },
    { id: "search", label: "Search credit", icon: "Search" },
    { id: "email", label: "Email credit", icon: "Mail" }
  ],
  scene: attrScene,
  cheat: [
    "First-touch credits the first contact. Last-touch credits the final one.",
    "Linear splits the credit equally across touches.",
    "Tag links with source, medium and campaign (UTM parameters).",
    "Blended CAC = total spend \xF7 all new customers. Use it as a sanity check."
  ],
  steps: [
    {
      tag: "PROBLEM",
      title: "One sale, many touches",
      body: `A customer rarely buys after a single contact. They may see an ad, search for your name later, then click an email and buy. If you credit only the last click, the ad that started it all looks useless.`,
      state: { hl: "sale", counts: true, unit: 1, flows: [fl(["a", "d"], 1.2, "lead"), fl(["b", "d"], 1.2, "view"), fl(["c", "d"], 1.2, "sale")] }
    },
    {
      tag: "TECHNIQUE",
      title: "Three simple models",
      body: `An **attribution model** is a rule for sharing credit for a sale across touchpoints.

- **First-touch** gives it all to the first contact.
- **Last-touch** gives it all to the final one.
- **Linear** shares it equally.

They answer different questions: what starts customers, what closes them, and what helps along the way.`,
      state: { hl: "credit", flows: [fl(["a", "d"], 1, "lead"), fl(["b", "d"], 1, "view"), fl(["c", "d"], 1, "sale")] }
    },
    {
      tag: "EXAMPLE",
      title: "One $60 sale, three answers",
      body: `The same sale, credited three ways. Touches in order: social ad, search, email.`,
      example: {
        label: "Worked example",
        text: `First-touch: ad gets $60.
Last-touch: email gets $60.
Linear: $60 \xF7 3 = $20 each.
Position-based (40/20/40): ad $24, search $12, email $24 ($24 + $12 + $24 = $60).`
      },
      state: { hl: "credit", calc: ["First: ad $60", "Last: email $60", "Linear: $20 / $20 / $20", "40/20/40: $24 / $12 / $24"], flows: [fl(["a", "d"], 1, "lead"), fl(["b", "d"], 1, "view"), fl(["c", "d"], 1, "sale")] },
      metrics: { ad: "$20", search: "$20", email: "$20" }
    },
    {
      tag: "TECHNIQUE",
      title: "Tag your links",
      body: `To see where visitors come from, add tracking parameters (UTM tags) to links you control: the **source** (newsletter), the **medium** (email) and the **campaign** (launch). Use the same names every time, in lower case, or reports split into many rows.`,
      example: {
        label: "Example link",
        text: `keep.example/bottle?utm_source=newsletter&utm_medium=email&utm_campaign=launch`
      },
      state: { hl: "email", flows: [fl(["c", "d"], 1.4, "sale")] }
    },
    {
      tag: "PITFALL",
      title: "No model is the truth",
      body: `Attribution cannot see everything: word of mouth, private browsing, a billboard. Use models to compare channels, not to settle arguments. Check them against a blunt number that cannot be gamed: total spend divided by all new customers.`,
      example: {
        label: "Worked example",
        text: `Blended CAC = $2,000 total ad spend \xF7 80 new customers = $25.
If one channel says it brought customers at $8 but blended CAC is $25, someone is double-counting.`
      },
      state: { hl: "credit", callout: { node: "credit", text: "Blended CAC: $25" }, calc: ["$2,000 \xF7 80 = $25"] }
    }
  ]
};
var framing = {
  slug: "framing",
  track: "persuasion",
  title: "Framing & Loss Aversion",
  minutes: 8,
  level: "Intermediate",
  hook: "The same facts feel different depending on how you present them. Use that fairly.",
  learn: [
    { text: "What a frame is", step: 1 },
    { text: "Why losses weigh more than gains", step: 2 },
    { text: "How to reframe a price", step: 3 },
    { text: "How to keep a frame honest", step: 4 }
  ],
  metrics: [{ id: "perday", label: "Cost per day", icon: "DollarSign" }],
  scene: frameScene,
  cheat: [
    "A frame is how the same facts are presented.",
    "Losses tend to feel bigger than equal gains (Kahneman and Tversky).",
    "Reframe a price into per-day or per-use, and show the total too.",
    "Test: would they feel misled when they see the full price?"
  ],
  steps: [
    {
      tag: "PROBLEM",
      title: "Same facts, different feeling",
      body: `A **frame** is how information is presented. "90% of customers are satisfied" and "10% of customers are unsatisfied" say the same thing, yet they feel different, and people can choose differently depending on the version they see.`,
      state: { hl: "frame", flows: [fl(["a", "b"], 1.2, "msg", [1, 1]), fl(["b", "c"], 1.2, "lead", [1, 1])] }
    },
    {
      tag: "TECHNIQUE",
      title: "Losses weigh more than gains",
      body: `Research by Daniel Kahneman and Amos Tversky found that people tend to feel a loss more strongly than a gain of the same size. A loss frame can therefore be more motivating, but it can also feel pushy, so use it for real costs of waiting.`,
      example: {
        label: "Before / after",
        text: `Gain frame: "Save $120 a year with an annual plan."

Loss frame: "Right now you are losing $10 a month on the monthly plan."

$10 \xD7 12 = $120. Same number, a different feeling.`
      },
      state: { hl: "feel", calc: ["$10 \xD7 12 = $120 a year"], flows: [fl(["a", "b", "c"], 1.2, "lead", [1, 1, 1])] }
    },
    {
      tag: "BEFORE/AFTER",
      title: "Reframe the price",
      body: `Spreading a price over the time you use something makes it easier to compare with other costs. Always show the real total as well.`,
      example: {
        label: "Worked example",
        text: `Before: "$39."
After: "$39, about 11 cents a day over a year."

$39 \xF7 365 = $0.107.
Over three years it is $39 \xF7 1,095 = about 3.6 cents a day.`
      },
      state: { hl: "choice", calc: ["$39 \xF7 365 = $0.107 a day", "$39 \xF7 1,095 = $0.036 a day"], flows: [fl(["a", "b", "c", "d"], 1.2, "sale", [1, 1, 0.8, 1])] },
      metrics: { perday: "\u2248 11 \xA2" }
    },
    {
      tag: "PITFALL",
      title: "A frame must stay honest",
      body: `A frame should help people understand, not hide something. Do not bury the total cost, do not invent a "normal price", and do not frame a risk away. A good test: when the customer sees the full picture later, will they feel it was fair?`,
      state: { hl: "trust", callout: { node: "trust", text: "Show the total too" } }
    }
  ]
};
var channels = {
  slug: "choosing-channels",
  track: "promotion",
  title: "Choosing Social Channels",
  minutes: 8,
  level: "Beginner",
  hook: "You cannot be everywhere. Score the channels, pick two or three, and give them a weekly rhythm.",
  learn: [
    { text: "Why fewer channels work better", step: 1 },
    { text: "What to weigh when choosing", step: 2 },
    { text: "How to score channels", step: 3 },
    { text: "How to plan five hours a week", step: 4 },
    { text: "Which number to track", step: 5 }
  ],
  metrics: [{ id: "hours", label: "Hours a week", icon: "Clock" }],
  scene: channelScene,
  cheat: [
    "Pick channels by where your audience is, what format you can make well, and the effort.",
    "Score = audience fit \xD7 ease, each from 1 to 5.",
    "Better a steady rhythm on two channels than a burst on six.",
    "Track one outcome per channel, not followers."
  ],
  steps: [
    {
      tag: "PROBLEM",
      title: "You cannot be everywhere",
      body: `Every channel needs its own format, rhythm and replies. Spread across six, you do each one badly. Two or three done steadily beat six done in bursts.`,
      state: { hl: "aud", flows: [fl(["h1", "o1"], 0.9, "view"), fl(["h2", "o2"], 0.9, "lead"), fl(["h3", "o3"], 0.9, "msg"), fl(["h4", "o4"], 0.9, "sale")] }
    },
    {
      tag: "TECHNIQUE",
      title: "Weigh three things",
      body: `1. **Audience fit**: do your target customers spend time there, and in the mood to hear about this?
2. **Format fit**: can you make this kind of content well and often?
3. **Effort**: what does it cost you each week?

A channel with great reach but a format you cannot sustain is a bad choice for you.`,
      state: { hl: "aud", flows: [fl(["h1"], 1.2, "view"), fl(["h2"], 1.2, "lead"), fl(["h3"], 1.2, "msg"), fl(["h4"], 1.2, "sale")] }
    },
    {
      tag: "EXAMPLE",
      title: "Score each channel",
      body: `Give each channel a 1 to 5 score for audience fit and for ease (5 is easiest), then multiply.`,
      example: {
        label: "Worked example (a small bottle brand)",
        text: `Short video: fit 5 \xD7 ease 3 = 15
Search: fit 4 \xD7 ease 2 = 8
Community: fit 3 \xD7 ease 4 = 12
Email: fit 4 \xD7 ease 4 = 16

Start with email and short video.`
      },
      state: { hl: "mail", calc: ["Short video 5 \xD7 3 = 15", "Search 4 \xD7 2 = 8", "Community 3 \xD7 4 = 12", "Email 4 \xD7 4 = 16"], flows: [fl(["h4", "o4"], 1.6, "sale"), fl(["h1", "o1"], 1.4, "view")] }
    },
    {
      tag: "TECHNIQUE",
      title: "A weekly rhythm",
      body: `Decide how many hours you can give every week and split them. A plan you can keep is better than a bigger one you drop in week three.`,
      example: {
        label: "Worked example",
        text: `5 hours a week:
3 hours: make and post short videos
1 hour: write the weekly email
1 hour: reply to comments and messages

3 + 1 + 1 = 5.`
      },
      state: { hl: "vid", calc: ["3 h video + 1 h email + 1 h replies = 5 h"], flows: [fl(["h1", "o1"], 1.6, "view"), fl(["h4", "o4"], 1, "sale")] },
      metrics: { hours: "5" }
    },
    {
      tag: "PITFALL",
      title: "Count outcomes, not applause",
      body: `Followers and likes feel good but do not pay bills. For each channel choose one number tied to customers, such as sign-ups from that channel, and check it every week. If a channel produces nothing after a fair trial, stop and move the hours.`,
      state: { hl: "cust", callout: { node: "cust", text: "One number per channel" } }
    }
  ]
};
var editing = {
  slug: "editing-and-pacing",
  track: "production",
  title: "Editing & Pacing",
  minutes: 9,
  level: "Beginner",
  hook: "Editing is where the film is made. Work in passes, cut with a reason, and export for where it will be seen.",
  learn: [
    { text: "The five passes of an edit", step: 1 },
    { text: "How shot length sets the pace", step: 2 },
    { text: "How to cut on action and use sound to blend", step: 3 },
    { text: "Why sound comes before colour", step: 4 },
    { text: "How to export for each platform", step: 5 }
  ],
  metrics: [{ id: "cuts", label: "Cuts in 60 s", icon: "Scissors" }],
  scene: editScene,
  cheat: [
    "Passes: rough cut, trim, sound, colour, export.",
    "Cuts in a video = length \xF7 average shot length.",
    "Cut on action. Let sound lead or lag the picture.",
    "Vertical 9:16, widescreen 16:9, square 1:1: export a version for each place."
  ],
  steps: [
    {
      tag: "TECHNIQUE",
      title: "Work in passes",
      body: `Do not polish while you assemble. Make a **rough cut** with the story in order, then **trim** the slack, fix the **sound**, match the **colour** between shots, and finally **export**. Each pass fixes one kind of problem.`,
      state: { hl: "rough", flows: [fl(["a", "b", "c", "d"], 1.2, "view")] }
    },
    {
      tag: "EXAMPLE",
      title: "Shot length sets the pace",
      body: `Fast cuts feel energetic; long shots feel calm. The number of cuts is the length divided by the average shot length.`,
      example: {
        label: "Worked example",
        text: `60-second ad, average shot 3 seconds: 60 \xF7 3 = 20 cuts.
Same ad at 2 seconds a shot: 60 \xF7 2 = 30 cuts, so about one more every two seconds.`
      },
      state: { hl: "trim", calc: ["60 \xF7 3 s = 20 cuts", "60 \xF7 2 s = 30 cuts"], flows: [fl(["a", "b"], 2.4, "view")] },
      metrics: { cuts: "20" }
    },
    {
      tag: "TECHNIQUE",
      title: "Cut on action, and let sound lead",
      body: `A cut hides best in the middle of a movement: a hand reaching, a door opening. Let the sound of the next scene start a moment before the picture changes, or the sound of the last one linger, so the join feels smooth.`,
      state: { hl: "trim", flows: [fl(["a", "b", "c"], 1.6, "view")] }
    },
    {
      tag: "TECHNIQUE",
      title: "Sound before colour",
      body: `Viewers forgive a slightly flat picture much sooner than muffled or noisy speech. Clean up the dialogue first, then add music underneath, and lower the music while someone is talking. Only then match the colour between shots.`,
      state: { hl: "sound", flows: [fl(["a", "b", "c", "d"], 1.6, "view")] }
    },
    {
      tag: "EXAMPLE",
      title: "Export for where it will be seen",
      body: `The same film needs different shapes for different places. Keep the important action in the middle so it survives cropping, and add captions, because many people watch without sound.`,
      example: {
        label: "Common shapes",
        text: `Vertical 9:16, 1080 \xD7 1920: short-video feeds.
Widescreen 16:9, 1920 \xD7 1080: websites and long video.
Square 1:1, 1080 \xD7 1080: some feeds and ads.`
      },
      state: { hl: "export", flows: [fl(["a", "b", "c", "d"], 1.6, "sale")] }
    }
  ]
};
var prep = {
  slug: "preparing-scenes",
  track: "big",
  title: "Preparing Scenes: Breakdowns & Lists",
  minutes: 9,
  level: "Intermediate",
  hook: "The shoot day is for shooting. Break the script down, list everything, rehearse, and pack spares.",
  learn: [
    { text: "Why preparation saves the day", step: 1 },
    { text: "How to write a scene breakdown", step: 2 },
    { text: "What goes on the lists", step: 3 },
    { text: "How to rehearse and block", step: 4 },
    { text: "How to count what to pack", step: 5 }
  ],
  metrics: [{ id: "items", label: "Items to pack", icon: "ClipboardList" }],
  scene: prepScene,
  cheat: [
    "Breakdown per scene: place, time, people, props, wardrobe, notes.",
    "Lists: props, wardrobe, set dressing, with continuity photos.",
    "Rehearse and mark positions before the crew arrives.",
    "Pack one spare of every item the scene cannot work without."
  ],
  steps: [
    {
      tag: "PROBLEM",
      title: "The day is for shooting",
      body: `Every minute spent looking for a missing prop on set is a minute of a full crew waiting. Preparation moves those problems to a quiet desk days before, where they cost almost nothing to solve.`,
      state: { show: ["script", "break"], hl: "script", flows: [fl(["a"], 1, "msg", [1], true)] }
    },
    {
      tag: "EXAMPLE",
      title: "Break the script into scenes",
      body: `For each scene write down: where and when it happens, who is in it, and everything that must be there. One sheet per scene.`,
      example: {
        label: "Breakdown sheet",
        text: `Scene 1: KITCHEN, MORNING
People: 1 actor
Props: kettle, mug, bottle, thermometer, cloth
Wardrobe: grey jumper (same in scene 2)
Notes: window light from the left, steam needed for hook shot.`
      },
      state: { show: ["script", "break", "lists"], hl: "break", flows: [fl(["a", "b"], 1.2, "msg", [1, 1], true)] }
    },
    {
      tag: "TECHNIQUE",
      title: "Lists and continuity",
      body: `Make a list for props, one for wardrobe and one for set dressing. Photograph everything in place at the start, because the same scene is often shot out of order: a mug that is half full in one shot must be half full in the next.`,
      state: { hl: "lists", flows: [fl(["a", "b", "c"], 1.2, "msg", [1, 1, 1], true)] }
    },
    {
      tag: "TECHNIQUE",
      title: "Rehearse and mark positions",
      body: `Walk through each scene with a phone as the camera. Decide where people stand, where they move, and where the camera goes. Mark positions with tape on the floor. Rehearsing reveals problems, such as a door that blocks the shot, while they are still easy to fix.`,
      state: { hl: "rehearse", flows: [fl(["a", "b", "c", "d"], 1.2, "view")] }
    },
    {
      tag: "EXAMPLE",
      title: "Count what to pack",
      body: `Add up the items, then add a spare of anything the scene cannot work without.`,
      example: {
        label: "Worked example",
        text: `3 scenes need 14 props in total.
4 of them are critical (the bottle, thermometer, mug, lid), so pack 1 spare each: 4 spares.

14 + 4 = 18 items to pack.`
      },
      state: { hl: "shoot", calc: ["14 props + 4 spares = 18 items"], flows: [fl(["a", "b", "c", "d"], 1.4, "sale")] },
      metrics: { items: "18" }
    }
  ]
};
var moreLessons3 = [research, swot, closing, cold, abtest, attribution, framing, channels, editing, prep];

// src/content/lessonsA.ts
var brandScene = {
  id: "brand",
  nodes: [
    { id: "aud", x: 110, y: 220, label: "Customer", sub: "what they expect", icon: "User", tone: "blue", crowd: true },
    { id: "look", x: 400, y: 90, label: "Identity", sub: "name, look, voice", icon: "Type", tone: "violet" },
    { id: "promise", x: 400, y: 350, label: "Promise", sub: "what you say you do", icon: "Handshake", tone: "yellow" },
    { id: "exp", x: 690, y: 220, label: "Experience", sub: "what you really do", icon: "Star", tone: "mint" }
  ],
  links: [
    { id: "l1", from: "aud", to: "look" },
    { id: "l2", from: "aud", to: "promise" },
    { id: "l3", from: "look", to: "exp" },
    { id: "l4", from: "promise", to: "exp" }
  ]
};
var planScene = chain5("plan", [
  ["goal", "Goal", "one number + date", "Target"],
  ["aud", "Audience", "who exactly", "Users"],
  ["chan", "Channels", "where you reach them", "Megaphone"],
  ["bud", "Budget", "what you can spend", "DollarSign"],
  ["kpi", "KPIs", "what you track", "ClipboardCheck"]
], false);
var ethicsScene = {
  id: "ethics",
  nodes: [
    { id: "camp", x: 400, y: 220, label: "Your campaign", sub: "what goes out", icon: "Megaphone", tone: "blue" },
    { id: "claims", x: 130, y: 90, label: "Honest claims", sub: "you can prove them", icon: "CircleCheck", tone: "mint" },
    { id: "disc", x: 670, y: 90, label: "Disclosure", sub: "say who paid", icon: "Eye", tone: "yellow" },
    { id: "cons", x: 130, y: 350, label: "Consent", sub: "they agreed", icon: "UserCheck", tone: "violet" },
    { id: "priv", x: 670, y: 350, label: "Privacy", sub: "keep less, guard it", icon: "FileText", tone: "coral" }
  ],
  links: [
    { id: "a", from: "claims", to: "camp" },
    { id: "b", from: "disc", to: "camp" },
    { id: "c", from: "cons", to: "camp" },
    { id: "d", from: "priv", to: "camp" }
  ]
};
var cialdiniScene = {
  id: "cialdini1",
  h: 350,
  nodes: [
    { id: "recip", x: 130, y: 95, label: "Reciprocity", sub: "give first", icon: "Gift", tone: "coral" },
    { id: "commit", x: 400, y: 95, label: "Commitment", sub: "a small yes first", icon: "ClipboardCheck", tone: "yellow" },
    { id: "like", x: 670, y: 95, label: "Liking", sub: "a real connection", icon: "Heart", tone: "violet" },
    { id: "yes", x: 400, y: 245, label: "Says yes", sub: "by free choice", icon: "CircleCheck", tone: "mint" }
  ],
  links: [
    { id: "a", from: "recip", to: "yes" },
    { id: "b", from: "commit", to: "yes" },
    { id: "c", from: "like", to: "yes" }
  ]
};
var authScene = {
  id: "authunity",
  h: 350,
  nodes: [
    { id: "buyer", x: 110, y: 170, label: "Visitors", sub: "not sure yet", icon: "Users", tone: "blue", crowd: true },
    { id: "auth", x: 400, y: 95, label: "Authority", sub: "real expertise", icon: "GraduationCap", tone: "violet" },
    { id: "unity", x: 400, y: 245, label: "Unity", sub: "we are alike", icon: "Users", tone: "yellow" },
    { id: "trust", x: 690, y: 170, label: "Trust", sub: "they believe you", icon: "Handshake", tone: "mint" }
  ],
  links: [
    { id: "l1", from: "buyer", to: "auth" },
    { id: "l2", from: "buyer", to: "unity" },
    { id: "l3", from: "auth", to: "trust" },
    { id: "l4", from: "unity", to: "trust" }
  ]
};
var nudgeScene = {
  id: "nudges",
  nodes: [
    { id: "person", x: 110, y: 220, label: "Customer", sub: "busy, distracted", icon: "User", tone: "blue", crowd: true },
    { id: "def", x: 400, y: 90, label: "Default", sub: "the pre-set choice", icon: "CircleCheck", tone: "yellow" },
    { id: "ease", x: 400, y: 220, label: "Ease", sub: "fewer steps", icon: "MousePointerClick", tone: "violet" },
    { id: "remind", x: 400, y: 350, label: "Reminder", sub: "at the right time", icon: "Clock", tone: "coral" },
    { id: "out", x: 690, y: 220, label: "Good outcome", sub: "they would pick it", icon: "Star", tone: "mint" }
  ],
  links: [
    { id: "h1", from: "person", to: "def" },
    { id: "h2", from: "person", to: "ease" },
    { id: "h3", from: "person", to: "remind" },
    { id: "o1", from: "def", to: "out" },
    { id: "o2", from: "ease", to: "out" },
    { id: "o3", from: "remind", to: "out" }
  ]
};
var manipScene = chain5("manip", [
  ["goal", "Goal", "what you want", "Target"],
  ["truth", "Truth", "is it accurate?", "CircleCheck"],
  ["choice", "Free choice", "easy to say no", "Scale"],
  ["benefit", "Benefit", "good for them too", "Heart"],
  ["trust", "Trust", "they come back", "Handshake"]
], false);
var brand = {
  slug: "brand-basics",
  track: "fundamentals",
  title: "Brand",
  minutes: 8,
  level: "Beginner",
  hook: "A brand is not a logo. It is the promise people expect you to keep, and the gap when you do not.",
  learn: [
    { text: "What a brand really is", step: 1 },
    { text: "The four parts of a brand", step: 2 },
    { text: "How a kept promise turns into repeat buyers", step: 3 },
    { text: "How to write a brand voice people can feel", step: 4 },
    { text: "Why overpromising damages a brand", step: 5 }
  ],
  metrics: [
    { id: "kept", label: "Promise kept", icon: "CircleCheck" },
    { id: "repeat", label: "Repeat buyers", icon: "Repeat" },
    { id: "rate", label: "Repeat rate", icon: "Percent" }
  ],
  scene: brandScene,
  cheat: [
    "Brand = the expectations people link to you, not the logo.",
    "Four parts: name and look, voice, promise, experience.",
    "A promise kept is the cheapest marketing there is.",
    "Never promise more than you can deliver every time."
  ],
  steps: [
    {
      tag: "PROBLEM",
      title: "A brand lives in people's heads",
      body: `A logo is something you draw. A **brand** is what people expect, feel and say when they think of you. You do not fully control it: customers build it from every touch, from the first ad to the delivery box.

Two sellers can offer the same bottle. The one with a clear name, a clear promise and a record of keeping it is the one people choose without comparing for an hour.`,
      note: { label: "Key idea", text: "You do not own your brand. Your customers do. You earn it by being consistent." },
      state: { hl: "aud", flows: [fl(["l1", "l3"], 2, "view"), fl(["l2", "l4"], 2, "msg")] }
    },
    {
      tag: "TECHNIQUE",
      title: "Four parts: look, voice, promise, experience",
      body: `- **Name and look:** the name, logo, colours and style that make you recognisable.
- **Voice:** how you sound in words: friendly, plain, playful or precise.
- **Promise:** the one thing you say customers can count on.
- **Experience:** what really happens when they use you.

The first three are what you say. The fourth is what you do, and it is the one people remember.`,
      example: {
        label: "Example brand: Keep bottle (made up)",
        text: `Promise: "Your drink is as hot at 3 pm as it was at 7 am."
Voice: plain and warm, short sentences, no jargon.
Look: one colour, one typeface, a simple mark.
Experience: the bottle does keep drinks hot, and a broken lid is replaced fast.`
      },
      note: { label: "Try it", text: "Write your promise in one sentence a customer could repeat to a friend." },
      state: { show: ["aud", "look", "promise", "exp"], hl: "look", flows: [fl(["l1", "l3"], 2, "view")], callout: { node: "promise", text: "One clear promise" } }
    },
    {
      tag: "EXAMPLE",
      title: "Why a kept promise pays",
      body: `Say the promise is "delivered in 3 days". Customers who get it on time tend to buy again more than customers whose order was late. Here is what that does to repeat buyers. All rates are illustrative.`,
      example: {
        label: "Worked example (illustrative rates)",
        text: `200 customers. 170 get the order in 3 days: 170 \xF7 200 = 85% kept.
30 are late.
On-time customers reorder 40% of the time: 170 \xD7 40% = 68.
Late customers reorder 10% of the time: 30 \xD7 10% = 3.
Repeat buyers: 68 + 3 = 71.
Repeat rate: 71 \xF7 200 = 35.5%.`
      },
      state: {
        hl: "exp",
        calc: ["170 \xF7 200 = 85% kept", "170 \xD7 40% = 68 reorder", "30 \xD7 10% = 3 reorder", "71 \xF7 200 = 35.5% repeat"],
        counts: true,
        unit: 10,
        flows: [fl(["l1", "l3"], 4, "visit", [0.85, 0.4])]
      },
      metrics: { kept: "85%", repeat: "71", rate: "35.5%" }
    },
    {
      tag: "BEFORE/AFTER",
      title: "Give the voice some edges",
      body: `A voice that could belong to any company belongs to none. Choose three words for how you sound, then check each line of copy against them. Be specific about what the customer gets.`,
      example: {
        label: "Before / after",
        text: `Before: "We offer innovative, high-quality drinkware solutions for modern lifestyles."

After: "Your coffee, still hot at 3 pm. That is the whole idea."

Voice words: plain, warm, specific.`
      },
      state: { hl: "look", flows: [fl(["l1", "l3"], 2, "msg")], callout: { node: "look", text: "Plain, warm, specific" } }
    },
    {
      tag: "PITFALL",
      title: "Promise less than you can always deliver",
      body: `A brand promise is a debt: each order either pays it or adds to it. Stretching the promise gets attention now and costs trust later. It is usually better to promise a little less and beat it.

Back to the numbers: if you fix delivery so 95% arrive in 3 days, the same 200 customers behave differently.`,
      example: {
        label: "Worked example (illustrative)",
        text: `95% of 200 = 190 on time: 190 \xD7 40% = 76.
10 late: 10 \xD7 10% = 1.
Repeat buyers: 76 + 1 = 77, against 71 before.
That is 6 more repeat buyers. At $23 margin each (example price $39, cost $16): 6 \xD7 $23 = $138 per 200 customers.`
      },
      note: { label: "Pitfall", text: 'Never say "3 days" in your ads if your real delivery is 5. Fix the delivery or change the promise.' },
      state: {
        hl: "promise",
        calc: ["190 \xD7 40% = 76", "10 \xD7 10% = 1", "77 repeat (was 71)", "6 \xD7 $23 = $138"],
        counts: true,
        unit: 10,
        flows: [fl(["l2", "l4"], 4, "sale", [0.95, 0.4])]
      },
      metrics: { kept: "95%", repeat: "77", rate: "38.5%" }
    }
  ]
};
var plan = {
  slug: "marketing-plan-kpis",
  track: "fundamentals",
  title: "Marketing Plan, Budget & KPIs",
  minutes: 11,
  level: "Intermediate",
  hook: "Start from the result you want, work backwards to a budget, and decide in advance what you will measure.",
  learn: [
    { text: "The five parts of a one-page plan", step: 1 },
    { text: "How to write a goal with a number and a date", step: 2 },
    { text: "How to work backwards from sales to budget", step: 3 },
    { text: "How to check profit, CAC and return on spend", step: 4 },
    { text: "How to reserve test money and review weekly", step: 5 }
  ],
  metrics: [
    { id: "budget", label: "Budget", icon: "DollarSign" },
    { id: "sales", label: "Sales", icon: "ShoppingCart" },
    { id: "cac", label: "Cost per sale", icon: "Target" },
    { id: "profit", label: "Profit", icon: "Percent" }
  ],
  scene: planScene,
  cheat: [
    "Plan = goal, audience, channels, budget, KPIs.",
    "Goal = one number + a date. Then work backwards.",
    "CAC = spend \xF7 new customers. It must stay under margin per sale.",
    "Keep a test budget, and review KPIs every week."
  ],
  steps: [
    {
      tag: "PROBLEM",
      title: "Spending without a plan is guessing",
      body: `A marketing plan is not a long document. One page is enough, with five parts: a **goal**, the **audience**, the **channels**, the **budget** and the **KPIs** (key performance indicators, the few numbers you check to see if it works).

Without a plan you cannot tell a good month from a bad one, because you never said what good meant.`,
      state: { counts: true, unit: 1, flows: [fl(["a", "b", "c", "d"], 3, "msg")] }
    },
    {
      tag: "TECHNIQUE",
      title: "A goal is one number and one date",
      body: `"Grow awareness" cannot be missed, so it cannot be managed. A useful goal says how much, by when, and at what limit on cost.`,
      example: {
        label: "Before / after",
        text: `Before: "Get more customers for the bottle."

After: "Sell 120 bottles in the next 90 days, paying no more than $15 for each new customer."`
      },
      note: { label: "Try it", text: "Write your goal as: how many, by when, at what cost per customer." },
      state: { hl: "goal", callout: { node: "goal", text: "120 sales in 90 days" }, flows: [fl(["a"], 2, "msg")] },
      metrics: { sales: "120" }
    },
    {
      tag: "EXAMPLE",
      title: "Work backwards from the goal to the budget",
      body: `Start at the sales you want and divide by each rate down the funnel. You need a guess for the conversion rate (the share of visitors who buy) and the cost per visit. Use past data if you have it, and mark anything else as an assumption.`,
      example: {
        label: "Worked example (illustrative assumptions)",
        text: `Goal: 120 sales.
Conversion rate assumed: 2%, so visits needed = 120 \xF7 0.02 = 6,000.
Cost per visit assumed: $0.20, so budget = 6,000 \xD7 $0.20 = $1,200.
Cost per sale (CAC) = $1,200 \xF7 120 = $10.`
      },
      state: {
        hl: "bud",
        calc: ["120 \xF7 2% = 6,000 visits", "6,000 \xD7 $0.20 = $1,200", "$1,200 \xF7 120 = $10 per sale"],
        counts: true,
        unit: 100,
        flows: [fl(["c", "d"], 5, "visit", [0.02, 1])]
      },
      metrics: { budget: "$1,200", sales: "120", cac: "$10" }
    },
    {
      tag: "EXAMPLE",
      title: "Check that the plan makes money",
      body: `A cheap sale is only good if it is cheaper than what the sale earns. Compare CAC with margin per sale, then look at return on ad spend (ROAS = revenue \xF7 ad spend).`,
      example: {
        label: "Worked example (example price $39, cost $16)",
        text: `Margin per bottle: $39 \u2212 $16 = $23.
Margin on 120 sales: 120 \xD7 $23 = $2,760.
Profit: $2,760 \u2212 $1,200 = $1,560.
Revenue: 120 \xD7 $39 = $4,680. ROAS = $4,680 \xF7 $1,200 = 3.9.
CAC $10 is under the $23 margin, so each sale pays for itself.`
      },
      note: { label: "Key idea", text: "The most you can ever spend per sale is the margin per sale. Plan well below it." },
      state: {
        hl: "kpi",
        calc: ["$39 \u2212 $16 = $23 margin", "120 \xD7 $23 = $2,760", "$2,760 \u2212 $1,200 = $1,560 profit", "$4,680 \xF7 $1,200 = 3.9 ROAS"]
      },
      metrics: { profit: "$1,560" }
    },
    {
      tag: "PITFALL",
      title: "Plans meet reality: test, review, adjust",
      body: `Your assumptions will be wrong somewhere. Keep part of the budget for tests, pick 3 to 5 KPIs, and review them every week. Watch numbers that connect to money (sales, CAC, profit), not only likes or views.

See how sensitive the plan is to one guess.`,
      example: {
        label: "Worked example (illustrative)",
        text: `Reserve 20% for tests: 20% of $1,200 = $240. The other $960 goes to what already works. ($240 + $960 = $1,200.)

If the real conversion rate is 1%, not 2%: 6,000 visits \xD7 1% = 60 sales.
CAC = $1,200 \xF7 60 = $20, still under $23, but profit = 60 \xD7 $23 \u2212 $1,200 = $1,380 \u2212 $1,200 = $180.
One wrong guess cut profit from $1,560 to $180.`
      },
      note: { label: "Pitfall", text: "Vanity metrics (followers, impressions) can rise while profit falls. Always pair them with a money number." },
      state: {
        hl: "kpi",
        calc: ["20% \xD7 $1,200 = $240 tests", "6,000 \xD7 1% = 60 sales", "$1,200 \xF7 60 = $20 CAC", "60 \xD7 $23 \u2212 $1,200 = $180"]
      },
      metrics: { sales: "60", cac: "$20", profit: "$180" }
    }
  ]
};
var ethics = {
  slug: "ethics-and-legal-basics",
  track: "fundamentals",
  title: "Ethics & Legal Basics",
  minutes: 10,
  level: "Beginner",
  hook: "Honest claims, clear disclosure and real consent protect your customers first, and your business second.",
  learn: [
    { text: "Why rules differ and where to check", step: 1 },
    { text: "How to make claims you can prove", step: 2 },
    { text: "How to state a discount honestly", step: 3 },
    { text: "When and how to disclose sponsorship", step: 4 },
    { text: "The basics of consent and privacy", step: 5 },
    { text: "Where to get professional advice", step: 6 }
  ],
  metrics: [{ id: "list", label: "Email list", icon: "Mail" }, { id: "sales", label: "Sales", icon: "ShoppingCart" }],
  scene: ethicsScene,
  cheat: [
    "Rules differ by country and change: check local law. This is not legal advice.",
    "Only claim what you can prove, and keep the proof.",
    "Say plainly when something is an ad, a gift or paid.",
    "Collect only the data you need, and only with real consent."
  ],
  steps: [
    {
      tag: "PROBLEM",
      title: "Trust is the asset, the law is the floor",
      body: `Marketing works when people believe it. Dishonest claims, hidden payments and misused data lose that belief, and in many places they also break consumer, advertising or privacy rules.

**Important:** laws differ by country and region, and they change. Always check the rules where you sell, and ask a qualified professional for anything high stakes. This lesson is general education, not legal advice.`,
      note: { label: "Key idea", text: "Treat the law as the minimum. If you would be embarrassed to explain the ad to the customer, change the ad." },
      state: { hl: "camp", flows: [fl(["a"], 1.2, "msg"), fl(["b"], 1.2, "view"), fl(["c"], 1.2, "lead"), fl(["d"], 1.2, "cash")] }
    },
    {
      tag: "TECHNIQUE",
      title: "Claims you can prove",
      body: `Each claim in an ad is a promise a customer can hold you to. Before you publish, ask: what is my proof, is it recent, and would a reasonable person read it the way I mean it? Keep the evidence (test notes, dates, sources) on file.`,
      example: {
        label: "Before / after",
        text: `Before: "The best bottle in the world. Keeps drinks hot forever."

After (only if your own test showed it): "In our test on 5 March, 500 ml of 90\xB0C water was still above 60\xB0C after 6 hours."

Say how you tested it and avoid vague superlatives.`
      },
      state: { hl: "claims", callout: { node: "claims", text: "Proof, date, method" }, flows: [fl(["a"], 2, "msg")] }
    },
    {
      tag: "EXAMPLE",
      title: "Honest prices and discounts",
      body: `"Was / now" prices are easy to stretch. If the "was" price is one almost nobody paid, the discount you advertise is bigger than the real saving. Many countries have rules on reference prices, so check yours. The safe habit: compare to the price you really charged recently.`,
      example: {
        label: "Worked example (illustrative prices)",
        text: `Honest: regular price $49, now $39.
Saving: $49 \u2212 $39 = $10. Share: $10 \xF7 $49 = 20.4%, so say "about 20% off".

Stretched: "was $60", though it was never sold at $60.
Claimed saving: $21 \xF7 $60 = 35%.
The real saving is 20.4%, so the claim overstates it by about 15 points.`
      },
      note: { label: "Pitfall", text: "A bigger discount claim lifts sales for a week and risks complaints, refunds and regulator attention for years." },
      state: {
        hl: "claims",
        calc: ["$49 \u2212 $39 = $10", "$10 \xF7 $49 = 20.4% off", 'fake "was $60": 35% claimed', "35% vs 20.4%: overstated"]
      }
    },
    {
      tag: "TECHNIQUE",
      title: "Disclose who paid and who gave what",
      body: `If you were paid, gifted a product, earn commission on sales, or are friends with the owner, the audience should know before they decide. Put the disclosure where people will see it: near the claim, in plain words, not hidden in a pile of hashtags. Platforms and countries have their own wording rules, so check both.`,
      example: {
        label: "Example script for a creator video",
        text: `"This is a paid partnership with Keep. They sent me the bottle for free and I earn a commission on sales from this link. I would not say it if it did not work for me, but you should know."

Say it at the start, aloud and in the caption.`
      },
      note: { label: "Try it", text: "Check your last three posts: could a stranger tell in two seconds which parts were paid?" },
      state: { hl: "disc", callout: { node: "disc", text: "Clear, near the claim" }, flows: [fl(["b"], 2, "view")] }
    },
    {
      tag: "EXAMPLE",
      title: "Consent and privacy: ask, keep less, protect it",
      body: `For email and messages, many places expect **real consent**: a clear, unticked yes, for a stated purpose, that is easy to withdraw. Collect only the data you need, say what you do with it, and keep it safe. Buying a list of strangers is usually worse on rules, results and reputation.

See why consent is also better business.`,
      example: {
        label: "Worked example (illustrative rates)",
        text: `Opt-in list: 400 people who asked to hear from you. 400 \xD7 3% buy = 12 sales.
Bought list: 1,000 strangers. 1,000 \xD7 0.5% buy = 5 sales, plus spam complaints and a risk of getting blocked.

The smaller list makes 12 \u2212 5 = 7 more sales.`
      },
      state: {
        hl: "cons",
        calc: ["400 \xD7 3% = 12 sales", "1,000 \xD7 0.5% = 5 sales", "12 \u2212 5 = 7 more from the opt-in list"],
        callout: { node: "priv", text: "Collect less, guard it" }
      },
      metrics: { list: "400", sales: "12" }
    },
    {
      tag: "PITFALL",
      title: "High-stakes areas need a professional",
      body: `Some topics have stricter rules in many countries: health and medical claims, money and investment offers, children, contests and giveaways, and "free trial" subscriptions. Also be careful with testimonials: use real ones, with permission, and never fake reviews.

A short checklist before you launch:
- Can I prove every claim?
- Is every payment or gift disclosed?
- Did people really agree to be contacted?
- Have I checked the local rules, or asked someone qualified?`,
      note: { label: "Pitfall", text: "Copying what a bigger competitor does is not a defence. They may be breaking a rule, or have a lawyer you do not." },
      state: { hl: "camp", callout: { node: "camp", text: "Check local law" } }
    }
  ]
};
var reciprocity = {
  slug: "reciprocity-commitment-liking",
  track: "persuasion",
  title: "Reciprocity, Commitment & Liking",
  minutes: 10,
  level: "Intermediate",
  hook: "Three of Cialdini's principles, used honestly: give first, ask for small steps, and be someone people like dealing with.",
  learn: [
    { text: "Why these three principles work", step: 1 },
    { text: "How to give first without strings", step: 2 },
    { text: "How to work out whether a giveaway pays", step: 3 },
    { text: "How a small first step leads to a larger one", step: 4 },
    { text: "How to build liking without faking it", step: 5 },
    { text: "How these principles turn into pressure", step: 6 }
  ],
  metrics: [
    { id: "cost", label: "Spent", icon: "DollarSign" },
    { id: "buyers", label: "Buyers", icon: "ShoppingCart" },
    { id: "net", label: "Net margin", icon: "Percent" }
  ],
  scene: cialdiniScene,
  cheat: [
    "Reciprocity: give something useful first, with no hidden strings.",
    "Commitment: ask for a small step, then the next one. Never trick.",
    "Liking: similarity, genuine praise and working together.",
    "Check every gift: does it pay back its cost in margin?"
  ],
  steps: [
    {
      tag: "PROBLEM",
      title: "People say yes for reasons other than price",
      body: `Robert Cialdini's book Influence describes several principles that shape how people decide. Three are about relationships: **reciprocity** (we want to repay a favour), **commitment and consistency** (we like to act in line with what we already said or did) and **liking** (we say yes to people we like).

This lesson does not repeat social proof or scarcity, which have their own lessons. Used honestly, these three make buying easier. Used to corner people, they backfire.`,
      state: { flows: [fl(["a"], 1.5, "msg"), fl(["b"], 1.5, "msg"), fl(["c"], 1.5, "msg")] }
    },
    {
      tag: "TECHNIQUE",
      title: "Reciprocity: give first, and make it useful",
      body: `A gift works when it is **useful**, **personal** and **without strings**. A checklist, a sample, a free consultation or a clear guide shows what working with you is like. If you attach an obligation, it stops being a gift.`,
      example: {
        label: "Example script",
        text: `Before: "Sign up and get 5% off if you buy today."

After: "Here is our 1-page guide to keeping drinks hot, free, no email needed. If you want to try the bottle, 30-day returns, no questions."`
      },
      note: { label: "Try it", text: "List three things you know that a customer would pay a friend to explain. Give one away." },
      state: { hl: "recip", callout: { node: "recip", text: "Useful and no strings" }, flows: [fl(["a"], 2, "msg")] }
    },
    {
      tag: "EXAMPLE",
      title: "Does the giveaway pay for itself?",
      body: `A gift is an investment, so check it. Cost of the gift, times the number given, against the margin on the sales it brings. The percentage who buy is a guess until you test it.`,
      example: {
        label: "Worked example (illustrative; $39 price, $23 margin)",
        text: `200 samples at $2 each = $400.
15% of 200 buy the full product: 200 \xD7 0.15 = 30 buyers.
Margin: 30 \xD7 $23 = $690.
Net: $690 \u2212 $400 = $290.

If only 8% bought: 16 buyers \xD7 $23 = $368, which is $32 short of the $400 spent. Break-even is about 17.4 buyers, or 8.7%.`
      },
      state: {
        hl: "recip",
        calc: ["200 \xD7 $2 = $400", "200 \xD7 15% = 30 buyers", "30 \xD7 $23 = $690", "$690 \u2212 $400 = $290 net"],
        counts: true,
        unit: 5,
        flows: [fl(["a"], 5, "sale", [0.15])]
      },
      metrics: { cost: "$400", buyers: "30", net: "$290" }
    },
    {
      tag: "TECHNIQUE",
      title: "Commitment: start with a small, honest yes",
      body: `People who have taken a small step are more comfortable taking the next. The step should be easy, real and useful to them, such as a quiz, a saved list or a sample request. It is not a trap: they can stop at any point.

Here is an illustrative comparison.`,
      example: {
        label: "Worked example (illustrative rates)",
        text: `Direct ask: 1,000 visitors \xD7 2% buy = 20 buyers.

Small step first: 1,000 \xD7 30% take a 2-minute "which size?" quiz = 300.
300 \xD7 10% buy afterwards = 30 buyers.

The quiz also helps the person choose the right size, which means fewer returns.`
      },
      note: { label: "Key idea", text: "Each step must be good for the customer on its own, even if they never go further." },
      state: {
        hl: "commit",
        calc: ["1,000 \xD7 2% = 20 buyers", "1,000 \xD7 30% = 300 quiz", "300 \xD7 10% = 30 buyers"],
        flows: [fl(["b"], 2, "lead")]
      },
      metrics: { buyers: "30" }
    },
    {
      tag: "BEFORE/AFTER",
      title: "Liking: be a person, not a pitch",
      body: `We like people who are similar to us, who treat us well, who mention something true about us and who work with us on a shared goal. You can show these honestly: write like a real person, say who is behind the brand, and answer questions as a helper.

Do not fake common ground or invent compliments.`,
      example: {
        label: "Before / after",
        text: `Before: "Dear valued customer, we are pleased to announce a new product line."

After: "Hi Sam, you bought the 600 ml bottle in March and mentioned long train commutes. I built the new one for exactly that. Tell me what you think, I read every reply."`
      },
      state: { hl: "like", callout: { node: "like", text: "True and personal" }, flows: [fl(["c"], 2, "msg")] }
    },
    {
      tag: "PITFALL",
      title: "When these principles turn into pressure",
      body: `- **Guilt gifts:** a "free" item with a hint that you now owe a purchase.
- **Foot-in-the-door traps:** a free trial that is hard to cancel.
- **Fake friendship:** scripted warmth, made-up shared hobbies.

A simple test: if the person knew exactly why you did it, would they still feel fine about it? If not, redesign it.`,
      note: { label: "Pitfall", text: "People notice when a gift comes with a hook. The damage to trust costs more than the sale was worth." },
      state: { hl: "yes", callout: { node: "yes", text: "Free to say no" }, flows: [fl(["a"], 1, "msg"), fl(["b"], 1, "msg"), fl(["c"], 1, "msg")] }
    }
  ]
};
var authority = {
  slug: "authority-and-unity",
  track: "persuasion",
  title: "Authority & Unity",
  minutes: 9,
  level: "Intermediate",
  hook: "People follow real expertise and people like them. Show both truthfully, and never borrow either.",
  learn: [
    { text: "What authority and unity mean", step: 1 },
    { text: "Which kinds of authority are real", step: 2 },
    { text: "How to test whether authority lifts sales", step: 3 },
    { text: 'How to write "we" language people accept', step: 4 },
    { text: "How fake authority and self-selection mislead", step: 5 }
  ],
  metrics: [
    { id: "rateA", label: "Version A rate", icon: "Percent" },
    { id: "rateB", label: "Version B rate", icon: "Percent" },
    { id: "lift", label: "Lift", icon: "Divide" },
    { id: "reorder", label: "Reorders", icon: "Repeat" }
  ],
  scene: authScene,
  cheat: [
    "Authority: real, relevant and checkable expertise.",
    'Unity: a shared identity, shown with "we", not faked.',
    "Test the effect with an A/B split, and beware small numbers.",
    "Never invent credentials, endorsements or communities."
  ],
  steps: [
    {
      tag: "PROBLEM",
      title: "Whom do people follow?",
      body: `When people are unsure, they look for someone who knows more (**authority**) or someone who belongs to their group (**unity**). Cialdini named authority in his original list and later added unity: a shared identity, such as "we are runners" or "we are parents of toddlers".

Both only work if they are true. Fake versions are easy to spot and expensive to lose.`,
      state: { hl: "buyer", flows: [fl(["l1", "l3"], 2, "view"), fl(["l2", "l4"], 2, "view")] }
    },
    {
      tag: "TECHNIQUE",
      title: "Authority you can show honestly",
      body: `Real authority comes from things a customer can check:

- **Expertise:** your years or training, stated plainly and in the right field.
- **Experience:** how many people you have actually helped, if you know the number.
- **Independent proof:** a test, certificate or review by someone not paid by you, with the source.
- **Clarity:** explaining a hard thing simply.`,
      example: {
        label: "Before / after",
        text: `Before: "Experts love it."

After: "Designed by Lena Ortiz, a materials engineer with 12 years in insulated containers. Her test notes are on the page."

(Name and details are an example. Use only your own real ones.)`
      },
      note: { label: "Key idea", text: "Authority must be relevant. A famous chef cannot vouch for a bank account." },
      state: { hl: "auth", callout: { node: "auth", text: "Checkable and relevant" }, flows: [fl(["l1", "l3"], 2, "view")] }
    },
    {
      tag: "EXAMPLE",
      title: "Test whether authority helps you",
      body: `Do not assume. Split visitors at random: half see the page as it is (A), half see it with a clear expert box (B). Compare the share who buy. Lift is the increase relative to A.`,
      example: {
        label: "Worked example (illustrative)",
        text: `A: 1,000 visitors, 20 buy: 20 \xF7 1,000 = 2.0%.
B: 1,000 visitors, 27 buy: 27 \xF7 1,000 = 2.7%.
Lift: (2.7 \u2212 2.0) \xF7 2.0 = 0.35, or 35%.

Caution: 7 extra buyers is a small gap and could be chance. Run it longer before you trust it.`
      },
      note: { label: "Pitfall", text: "A big percentage lift on tiny numbers is often noise. Wait for more visitors before you decide." },
      state: {
        hl: "auth",
        calc: ["A: 20 \xF7 1,000 = 2.0%", "B: 27 \xF7 1,000 = 2.7%", "(2.7 \u2212 2.0) \xF7 2.0 = 35% lift"]
      },
      metrics: { rateA: "2.0%", rateB: "2.7%", lift: "35%" }
    },
    {
      tag: "BEFORE/AFTER",
      title: 'Unity: say "we" when it is true',
      body: `Unity is about identity: who we are and who we are not. A brand can honestly share a group's values and problems: it serves them, belongs to them, or is made by someone like them. Keep it inclusive, never "us against them".

A community can also keep customers close. Here is a rough picture, with a warning attached.`,
      example: {
        label: "Before / after, then worked example (illustrative)",
        text: `Before: "Our customers are demanding professionals."
After: "We are early risers too. Our bottles are made for the cold walk to the first train."

Community: 800 buyers, 25% join = 200 members.
Members reorder 40%: 200 \xD7 40% = 80. Others 20%: 600 \xD7 20% = 120.
Total reorders: 80 + 120 = 200, which is 25% of 800.
With no community at 20% for everyone: 800 \xD7 20% = 160. The gap: 200 \u2212 160 = 40.`
      },
      state: {
        hl: "unity",
        calc: ["800 \xD7 25% = 200 members", "200 \xD7 40% = 80 reorders", "600 \xD7 20% = 120 reorders", "200 vs 160: 40 more"],
        flows: [fl(["l2", "l4"], 2, "msg")]
      },
      metrics: { reorder: "200" }
    },
    {
      tag: "PITFALL",
      title: "Fake authority and self-selection",
      body: `Two traps:

**Faked or borrowed authority.** A white coat in a stock photo, "doctor recommended" with no doctor, a made-up award or a made-up community. Customers and regulators treat this as deception, and in many places it breaks advertising rules.

**Self-selection.** In the community example, members might reorder more because they already love the product, not because the community made them. So the "40 more reorders" is not proof of cause. Test it, for example by inviting a random half of buyers first.`,
      note: { label: "Pitfall", text: "Never claim an endorsement you were not given, or an authority you do not hold." },
      state: { hl: "trust", callout: { node: "trust", text: "Earned, not borrowed" } }
    }
  ]
};
var nudges = {
  slug: "loss-aversion-and-nudges",
  track: "persuasion",
  title: "Loss Aversion & Nudges",
  minutes: 9,
  level: "Intermediate",
  hook: "Every layout nudges people. Design the defaults, the effort and the reminders so the easy choice is a good one for them.",
  learn: [
    { text: "A short recap of loss aversion", step: 1 },
    { text: "What choice architecture is", step: 2 },
    { text: "How a default shifts what people choose", step: 3 },
    { text: "How ease and timing change behaviour", step: 4 },
    { text: "How to tell a nudge from a dark pattern", step: 5 }
  ],
  metrics: [
    { id: "opt", label: "Choose the option", icon: "CircleCheck" },
    { id: "orders", label: "Reorders", icon: "Repeat" }
  ],
  scene: nudgeScene,
  cheat: [
    "Loss aversion: a loss feels bigger than an equal gain, so be exact and true.",
    "There is no neutral layout: someone always chooses the default.",
    "Set defaults that are good for the customer and easy to change.",
    "Make the helpful action easy and remind at the right moment."
  ],
  steps: [
    {
      tag: "PROBLEM",
      title: "Recap: losses loom larger than gains",
      body: `Daniel Kahneman and Amos Tversky found that people feel a loss more strongly than an equal gain. Studies often put it at roughly two to one, but it varies by person and situation. The framing lesson covers this in depth, so here is the short version for marketers:

- Be **true**: a deadline must be real, a "you will lose" must be real.
- Be **specific**: "Your $10 credit expires Friday" is clearer than "hurry".

The rest of this lesson is about something wider: the setting in which people choose.`,
      state: { hl: "person", flows: [fl(["h1", "o1"], 2, "view")] }
    },
    {
      tag: "TECHNIQUE",
      title: "Choice architecture: there is no neutral menu",
      body: `In their book Nudge, Richard Thaler and Cass Sunstein call the way options are presented **choice architecture**. A **nudge** is a change to it that steers people towards a better choice without banning options or changing the price.

Someone always decides the order, the pre-selected option, how many clicks each path takes and when the reminder arrives. Doing it with no thought is still a design.`,
      example: {
        label: "Three levers",
        text: `Default: which option is already chosen.
Ease: how many steps the good action takes.
Timing: when the reminder arrives (the day they need it, not when you want to send it).`
      },
      note: { label: "Key idea", text: "A nudge helps people do what they already want to do. If they would not want it on reflection, it is not a nudge." },
      state: { show: ["person", "def", "ease", "remind", "out"], hl: "def", flows: [fl(["h1", "o1"], 2, "msg"), fl(["h2", "o2"], 2, "msg"), fl(["h3", "o3"], 2, "msg")] }
    },
    {
      tag: "EXAMPLE",
      title: "Defaults: most people keep what is chosen",
      body: `Many people go with the pre-selected option because it is easiest and seems recommended. Use this where the default is good for them and easy to change, for example "recycled packaging, no extra cost".

(For marketing emails or paid add-ons, be careful: many places require an active opt-in, so check your local rules and see the next steps.)`,
      example: {
        label: "Worked example (illustrative rates)",
        text: `1,000 orders.
Box unticked, people must tick "recycled packaging": 15% do, so 1,000 \xD7 15% = 150.
Box ticked by default, people can untick: 70% keep it, so 1,000 \xD7 70% = 700.
Same option, same price, 700 \u2212 150 = 550 more orders with it.`
      },
      state: {
        hl: "def",
        calc: ["unticked: 1,000 \xD7 15% = 150", "ticked: 1,000 \xD7 70% = 700", "700 \u2212 150 = 550 more"],
        counts: true,
        unit: 20,
        flows: [fl(["h1", "o1"], 6, "lead", [1, 0.7])],
        meters: { def: 0.7 }
      },
      metrics: { opt: "700" }
    },
    {
      tag: "TECHNIQUE",
      title: "Ease and timing: help at the moment of need",
      body: `People do not fail to reorder because they decided not to. They forget, or it feels like effort. Remove steps (a one-click reorder with saved details) and send a reminder when they are about to run out.`,
      example: {
        label: "Worked example (illustrative; $23 margin per order)",
        text: `400 buyers. A reminder at day 25 (before the 30-day supply runs out): 8% reorder = 400 \xD7 8% = 32.
No reminder: 3% reorder = 400 \xD7 3% = 12.
Extra orders: 32 \u2212 12 = 20. Margin: 20 \xD7 $23 = $460.

Reminder text: "Your coffee blend runs out around Friday. Reorder in one click, or skip this month."`
      },
      note: { label: "Try it", text: "Find the step in your checkout with the most drop-off and remove one field or one click." },
      state: {
        hl: "remind",
        calc: ["400 \xD7 8% = 32 reorders", "400 \xD7 3% = 12 reorders", "20 \xD7 $23 = $460 extra margin"],
        counts: true,
        unit: 4,
        flows: [fl(["h3", "o3"], 5, "sale", [0.08, 1])]
      },
      metrics: { orders: "32" }
    },
    {
      tag: "PITFALL",
      title: "Nudge or dark pattern? The reflection test",
      body: `The same tools can serve people or trap them. Ask: if the customer thought about it calmly, would they choose this? Can they change it as easily as it was set?

- **Nudge:** recycled packaging pre-selected, with an obvious untick.
- **Dark pattern:** a paid insurance add-on pre-ticked and buried in grey text, or a subscription that is one click to start and six to cancel.

A few places restrict pre-ticked boxes and hard cancellations by law, and it differs by country, so check yours.`,
      example: {
        label: "Before / after",
        text: `Before: "[x] Yes, add Premium Care for $9.99 a month" (pre-ticked, small grey text)

After: "Add Premium Care for $9.99 a month? [ ] Yes   [ ] No thanks" (nothing pre-selected, price in the same size as the rest)`
      },
      note: { label: "Pitfall", text: "A default that costs the customer money they did not clearly agree to is not a nudge. It is a trap." },
      state: { hl: "out", callout: { node: "out", text: "Would they pick it calmly?" } }
    }
  ]
};
var manip = {
  slug: "persuasion-vs-manipulation",
  track: "persuasion",
  title: "Persuasion vs Manipulation",
  minutes: 9,
  level: "Intermediate",
  hook: "The same technique can help a customer decide or trick them. Learn four questions that tell the difference, and why honesty wins on the numbers.",
  learn: [
    { text: "The line between persuasion and manipulation", step: 1 },
    { text: "Four questions to test any tactic", step: 2 },
    { text: "How to replace a fake tactic with a true one", step: 3 },
    { text: "Why manipulation loses over time", step: 4 },
    { text: "How to apply the test to a cancel flow", step: 5 }
  ],
  metrics: [
    { id: "orders", label: "Orders kept", icon: "ShoppingCart" },
    { id: "margin", label: "Margin", icon: "DollarSign" }
  ],
  scene: manipScene,
  cheat: [
    "Persuasion: true information, free choice, good for them too.",
    "Manipulation: deceives, pressures or hides the real cost.",
    "Test: true? free to say no? good for them? OK if they saw how?",
    "Honest tactics usually win on refunds and repeat sales."
  ],
  steps: [
    {
      tag: "PROBLEM",
      title: "Same technique, different intent",
      body: `Scarcity, urgency, social proof and emotion appear in good marketing and in bad. The tactic is not the problem: the **intent and truth** are.

**Persuasion** helps a person reach a decision they would stand by, using true information and appeals that fit their goals. **Manipulation** gets the yes by deceiving, pressuring, or hiding what they would object to.

There is a grey area. A test helps.`,
      state: { hl: "goal", flows: [fl(["a", "b", "c", "d"], 1.5, "msg")] }
    },
    {
      tag: "TECHNIQUE",
      title: "Four questions for any tactic",
      body: `1. **Truth:** is everything I say accurate, including what I imply?
2. **Free choice:** is it as easy to say no (or cancel) as to say yes?
3. **Benefit:** is this good for the person, not only for me?
4. **Daylight:** would they still say yes if they saw exactly how and why I designed it?

If any answer is no, change the tactic.`,
      note: { label: "Try it", text: "Pick one tactic from your last campaign and answer the four questions out loud, as if the customer were in the room." },
      state: { show: ["goal", "truth", "choice", "benefit", "trust"], hl: "truth", flows: [fl(["a", "b"], 2, "view")] }
    },
    {
      tag: "BEFORE/AFTER",
      title: "Swap the fake for the true",
      body: `Most manipulative tactics have an honest cousin that works nearly as well.`,
      example: {
        label: "Before / after",
        text: `Fake urgency
Before: a countdown timer that resets every time the page reloads.
After: "The launch price ends Sunday at midnight, because the next batch costs more to make." (and it really ends)

Confirmshaming
Before: "No thanks, I do not want to save money."
After: "No thanks"

Hidden cost
Before: $39 shown, with $8 "handling" added at the last step.
After: "$39 + $8 delivery" shown from the start.`
      },
      note: { label: "Key idea", text: "If you need to hide or invent something for the tactic to work, it is manipulation." },
      state: { hl: "choice", callout: { node: "choice", text: "As easy to decline as to accept" }, flows: [fl(["b", "c"], 2, "msg")] }
    },
    {
      tag: "EXAMPLE",
      title: "Why the honest page earns more",
      body: `A pushy tactic often lifts first-day sales. Then refunds, complaints and lost repeat buyers arrive. Count the whole path, not only the first order.`,
      example: {
        label: "Worked example (illustrative; $23 margin per order)",
        text: `1,000 visitors.

Honest page: 5% buy = 50 sales. 4% refund: 50 \xD7 4% = 2, so 48 kept. 25% reorder: 48 \xD7 25% = 12. Orders kept: 48 + 12 = 60.

Pushy page: 6% buy = 60 sales. 25% refund: 60 \xD7 25% = 15, so 45 kept. 20% reorder: 45 \xD7 20% = 9. Orders kept: 45 + 9 = 54.

Margin: 60 \xD7 $23 = $1,380 against 54 \xD7 $23 = $1,242. The honest page earns $138 more, and it also has far fewer complaints.`
      },
      note: { label: "Pitfall", text: "These rates are made up to show the method. Measure your own refunds and reorders before you decide." },
      state: {
        hl: "benefit",
        calc: ["Honest: 50 \u2212 2 + 12 = 60 kept", "Pushy: 60 \u2212 15 + 9 = 54 kept", "60 \xD7 $23 = $1,380", "54 \xD7 $23 = $1,242"],
        counts: true,
        unit: 5,
        flows: [fl(["c", "d"], 4, "sale", [0.05, 0.9])]
      },
      metrics: { orders: "60", margin: "$1,380" }
    },
    {
      tag: "CASE",
      title: "Case: the cancel button",
      body: `A small subscription box makes starting a plan one click. Cancelling takes a phone call during office hours. Churn looks low, so it feels like a win.

Run the four questions: free choice fails (cancelling is much harder than joining), and daylight fails (the team would not want customers to know it was designed that way). Customers who feel trapped leave angry, dispute charges and tell others.

Legal note: in some countries, making cancellation harder than sign-up is restricted. Check your local rules.`,
      example: {
        label: "Redesign, in the customer's words",
        text: `"Cancel in two clicks, any time. If it is the price, you can pause for a month or switch to a smaller box. Or just leave, no hard feelings."

The offers are real, shown once, and the exit is always visible.`
      },
      note: { label: "Key idea", text: "Making leaving easy makes joining feel safe. That is a persuasion advantage." },
      state: { hl: "trust", callout: { node: "trust", text: "Easy exit builds trust" }, flows: [fl(["d"], 2, "msg")] }
    }
  ]
};
var lessonsA = [brand, plan, ethics, reciprocity, authority, nudges, manip];

// src/content/lessonsB.ts
var prospectScene = chain5("prospecting", [
  ["icp", "Ideal profile", "who fits", "Target"],
  ["list", "Source list", "where to look", "Search"],
  ["qual", "Qualify", "fit, need, timing", "ClipboardCheck"],
  ["reach", "Reach out", "one real reason", "Mail"],
  ["meet", "Meeting", "booked", "Handshake"]
]);
var prospecting = {
  slug: "prospecting",
  track: "selling",
  title: "Prospecting",
  minutes: 9,
  level: "Beginner",
  hook: "A better list beats a better message: choose who deserves your time before you write a single word.",
  learn: [
    { text: "Why a short, fitting list beats a long one", step: 1 },
    { text: "How to write an ideal customer profile with a trigger", step: 2 },
    { text: "Where to find prospects, from warmest to coldest", step: 3 },
    { text: "How to budget research time per prospect", step: 4 },
    { text: "How to qualify early and walk away politely", step: 5 }
  ],
  metrics: [
    { id: "names", label: "Names contacted", icon: "Users" },
    { id: "replies", label: "Replies", icon: "Mail" },
    { id: "good", label: "Good conversations", icon: "Handshake" }
  ],
  scene: prospectScene,
  cheat: [
    "Write the ideal customer profile: who, pain, trigger event, disqualifiers.",
    "Start with the warmest source: referrals, then people who raised a hand.",
    "Budget about 8 minutes of research per name and protect a weekly block.",
    "Qualify on need, decision maker, timing and money, and let poor fits go."
  ],
  steps: [
    {
      tag: "PROBLEM",
      title: "A long list is not a pipeline",
      body: `Many weak pipelines are not caused by weak messages. They are caused by weak lists. If half the people you contact could never buy, no email can rescue the week. Prospecting is the job of choosing who deserves your time.`,
      example: {
        label: "Example (illustrative): same 800 minutes, two lists",
        text: `Rep A: 400 names \xD7 2 minutes = 800 minutes. 3% reply = 12 replies. 25% of those are a real fit = 3 good conversations.
Rep B: 100 names \xD7 8 minutes = 800 minutes. 15% reply = 15 replies. 80% of those are a real fit = 12 good conversations.

12 \xF7 3 = 4 times the result for the same time.`
      },
      state: {
        counts: true,
        unit: 10,
        calc: ["A: 400 \xD7 3% = 12, \xD7 25% = 3", "B: 100 \xD7 15% = 15, \xD7 80% = 12", "Same 800 minutes: 12 vs 3"],
        flows: [fl(["a", "b", "c", "d"], 6, "lead", [1, 0.85, 0.15, 0.8])]
      },
      metrics: { names: "100", replies: "15", good: "12" }
    },
    {
      tag: "TECHNIQUE",
      title: "Write the ideal customer profile",
      body: `Before you search, describe who you want in four lines: **who** they are, the **pain** you fix, a **trigger event** that makes the pain urgent, and the **disqualifiers** that tell you to skip them. The trigger is the key: it turns "could use us" into "needs us now".`,
      example: {
        label: "Example: a bookkeeping service for dental clinics",
        text: `Who: owner-dentists with 2 to 10 staff.
Pain: month-end close drags and the owner finishes it at night.
Trigger: hired a second dentist, opened a second site, or changed practice manager.
Disqualifier: already has an in-house accountant.`
      },
      note: { label: "Key idea", text: "A profile you can check in two minutes per name is a profile you will actually use." },
      state: { hl: "icp", show: ["icp", "list", "qual"], flows: [fl(["a"], 1.2, "view")] }
    },
    {
      tag: "TECHNIQUE",
      title: "Hunt where it is warmest",
      body: `Sources differ in warmth, and warm sources convert better and cost less effort. Work them in this order:

- **Referrals** from happy customers.
- **Raised hands**: people who replied, attended an event or asked a question.
- **Your network and communities** where your buyers already talk.
- **Cold lists** from directories and searches, filtered by your profile.`,
      example: {
        label: "Asking for a referral",
        text: `"Who else do you know who is opening a second site this year? I would not mention you unless you said yes. I would just like to be useful to them."`
      },
      note: { label: "Try it", text: "Ask your three best customers for one name each this week. Three warm names are worth more than thirty cold ones." },
      state: { hl: "list", show: ["icp", "list", "qual", "reach"], flows: [fl(["a", "b"], 1.5, "lead", [1, 0.8])] }
    },
    {
      tag: "EXAMPLE",
      title: "Budget research time per name",
      body: `Eight good minutes per prospect is a practical budget: 3 to find the trigger, 3 to find the right person, 2 to write one opening line that only fits them. Then protect a weekly block so prospecting does not lose to urgent work.`,
      example: {
        label: "Worked example (illustrative)",
        text: `A 4-hour block = 4 \xD7 60 = 240 minutes.
240 \xF7 8 minutes = 30 prospects a week.
30 \xD7 15% reply = 4.5 replies.
4.5 \xD7 80% fit = 3.6, about 4 good conversations a week.

A list of 100 names takes 800 \xF7 240 = 3.3 weeks, so a bit over three weekly blocks.`
      },
      state: {
        hl: "reach",
        calc: ["240 min \xF7 8 = 30 prospects", "30 \xD7 15% = 4.5 replies", "4.5 \xD7 80% = 3.6 good talks", "100 names = 3.3 weekly blocks"],
        counts: true,
        unit: 5,
        flows: [fl(["c", "d"], 3, "msg", [0.15, 0.8])]
      },
      metrics: { names: "30", replies: "4.5", good: "3.6" }
    },
    {
      tag: "PITFALL",
      title: "Qualify early and let poor fits go",
      body: `Polite interest is not a lead. Check four things: a real **need**, the **decision maker**, the **timing**, and the **money** or a way to get it. Ask early, and say out loud when it is not a fit. It protects your time and your credibility.`,
      example: {
        label: "Before / after",
        text: `Before: "Would something like this be useful for you?" (Anyone says yes.)
After: "Who else would weigh in on a decision like this, and what usually comes first: a budget request or a trial?"

When it is not a fit: "From what you describe, this is probably not the right time. Shall I check back in March?"`
      },
      note: { label: "Pitfall", text: "Friendly people who never buy are the most expensive prospects, because they feel like progress." },
      state: { hl: "qual", callout: { node: "qual", text: "Need, owner, timing, money" }, flows: [fl(["b", "c"], 2, "lead", [0.6, 0.5])] }
    }
  ]
};
var consultScene = {
  id: "consultative",
  h: 350,
  nodes: [
    { id: "buyer", x: 140, y: 95, label: "Buyer", sub: "has a problem", icon: "User", tone: "blue", crowd: true },
    { id: "diag", x: 400, y: 95, label: "Diagnose", sub: "ask before telling", icon: "Search", tone: "violet" },
    { id: "gap", x: 660, y: 95, label: "The gap", sub: "today vs goal", icon: "Scale", tone: "coral" },
    { id: "plan", x: 660, y: 245, label: "Mutual plan", sub: "steps, owners, dates", icon: "ClipboardCheck", tone: "yellow" },
    { id: "rec", x: 400, y: 245, label: "Recommend", sub: "only what fits", icon: "Lightbulb", tone: "blue" },
    { id: "out", x: 140, y: 245, label: "Outcome", sub: "a goal reached", icon: "Target", tone: "mint" }
  ],
  links: [
    { id: "a", from: "buyer", to: "diag" },
    { id: "b", from: "diag", to: "gap" },
    { id: "c", from: "gap", to: "plan" },
    { id: "d", from: "plan", to: "rec" },
    { id: "e", from: "rec", to: "out" }
  ]
};
var consultative = {
  slug: "consultative-selling",
  track: "selling",
  title: "SPIN & Consultative Selling",
  minutes: 10,
  level: "Intermediate",
  hook: "Diagnose before you prescribe: sell like an adviser who is paid for being right, not for talking.",
  learn: [
    { text: "Why pitching first turns you into a vendor", step: 1 },
    { text: "How to ask permission to diagnose", step: 2 },
    { text: "How to build the gap with the buyer's own numbers", step: 3 },
    { text: "How a mutual plan replaces chasing", step: 4 },
    { text: "When a real adviser says this is not worth it", step: 5 }
  ],
  metrics: [
    { id: "hours", label: "Hours saved a month", icon: "Clock" },
    { id: "value", label: "Value a year", icon: "DollarSign" },
    { id: "payback", label: "Payback (months)", icon: "Percent" }
  ],
  scene: consultScene,
  cheat: [
    "Diagnose first, recommend second, and only recommend what fits.",
    "SPIN-style questions are the tool for the diagnosis step, not the whole approach.",
    "Use the buyer's own numbers and trim them to stay credible.",
    "Write a mutual plan with steps, owners and dates, working back from their deadline.",
    "If the gap is smaller than the price, say so."
  ],
  steps: [
    {
      tag: "PROBLEM",
      title: "Prescribing before examining",
      body: `A pitch-first seller hands over the prescription before the examination. The buyer hears features they did not ask for, compares prices, and sees you as a vendor. A consultative seller learns what is wrong, what it costs, and what a good result is worth, then recommends only what fits.

The seller's job shifts from **talking about the product** to **helping the buyer decide well**.`,
      example: {
        label: "The doctor test",
        text: `Would you trust a doctor who recommends a treatment in the first minute, before asking a single question? Buyers feel the same about a seller who pitches in the first minute.`
      },
      state: { show: ["buyer", "diag", "gap"], hl: "buyer", flows: [fl(["a"], 1.2, "msg"), fl(["a"], 0.8, "msg", void 0, true)] }
    },
    {
      tag: "BEFORE/AFTER",
      title: "Open by asking permission to diagnose",
      body: `The first minute sets the roles. Ask for permission to learn first, and promise honesty in both directions. That one sentence moves you from presenter to adviser.`,
      example: {
        label: "Before / after",
        text: `Before: "Thanks for your time. Let me tell you about us: we were founded in 2015, we have 40 features, and..."

After: "Before I show you anything, I would like to understand how reporting works for you today and what you would like to change. If it is a fit I will say so, and if it is not I will tell you that too. Is that OK?"`
      },
      note: { label: "Try it", text: "Write your own one-sentence opening that asks permission and promises an honest answer. Say it aloud before your next call." },
      state: { show: ["buyer", "diag", "gap"], hl: "diag", flows: [fl(["a", "b"], 1.5, "msg", [1, 0.8])] }
    },
    {
      tag: "EXAMPLE",
      title: "Build the gap with their numbers",
      body: `The **gap** is the distance between where the buyer is and where they want to be, stated in their own numbers. This is where SPIN-style problem and implication questions earn their place: they are the tools of the diagnosis step (the full question set is in the discovery questions lesson). Then trim the figures, so the result survives a sceptical CFO.`,
      example: {
        label: "Worked example (illustrative figures the buyer gave)",
        text: `The buyer says the team loses 30 hours a month to manual reports, at about $40 an hour.
You assume the tool fixes 70% of that: 30 \xD7 70% = 21 hours.
21 \xD7 $40 = $840 a month.
$840 \xD7 12 = $10,080 a year.
The tool costs $6,000 a year: $10,080 \u2212 $6,000 = $4,080 gained in year one.
Payback: $6,000 \xF7 $840 = 7.1 months.`
      },
      state: {
        hl: "gap",
        calc: ["30 h \xD7 70% = 21 h a month", "21 h \xD7 $40 = $840 a month", "$840 \xD7 12 = $10,080 a year", "$6,000 \xF7 $840 = 7.1 months payback"],
        flows: [fl(["b", "c"], 2, "cash", [1, 0.9])]
      },
      metrics: { hours: "21", value: "$10,080", payback: "7.1" }
    },
    {
      tag: "TECHNIQUE",
      title: "Agree a mutual plan",
      body: `A **mutual plan** is a shared page that lists every step between now and the result, with an owner and a date for each. Build it working backward from the date the buyer needs the result. It replaces "just checking in" with "how is step 3 going?", and it reveals the hidden steps (security review, legal, budget approval) early.`,
      example: {
        label: "Example: live by day 60",
        text: `Day 60: live in the team.
Day 30: kickoff and set-up (you and their lead).
Day 21: contract signed (their finance).
Day 14: legal review done (their legal).
Day 7: security questionnaire back (their IT).
Day 0: both sides agree this plan.`
      },
      note: { label: "Key idea", text: "A plan the buyer helped write is evidence they are serious. Steps with no owner tell you the deal is weak." },
      state: { show: ["gap", "plan", "rec"], hl: "plan", flows: [fl(["c", "d"], 1.5, "lead", [1, 0.9])] }
    },
    {
      tag: "PITFALL",
      title: "Be willing to say it is not worth it",
      body: `Being consultative is not a script that always ends in your product. An adviser's advice is only valuable if "no" is a possible answer. Sometimes the numbers say the gap is smaller than your price, and saying so earns trust that pays back later, through a future need or a referral.`,
      example: {
        label: "Worked example (illustrative)",
        text: `The buyer loses only 3 hours a month.
3 \xD7 $40 = $120 a month = $1,440 a year.
The tool costs $6,000 a year, which is more than four times the gap.

Say it: "On these numbers I would not buy this yet. If volume grows, let us look again."`
      },
      note: { label: "Pitfall", text: "Asking many questions and then pitching anyway is an interrogation, not a consultation." },
      state: { hl: "rec", calc: ["3 h \xD7 $40 = $120 a month", "$120 \xD7 12 = $1,440 a year", "$1,440 vs $6,000 cost: not worth it yet"], callout: { node: "rec", text: "Only what fits" } },
      metrics: { hours: "3", value: "$1,440", payback: "50" }
    }
  ]
};
var followScene = {
  id: "followup",
  h: 350,
  nodes: [
    { id: "meet", x: 140, y: 95, label: "Meeting", sub: "day 0", icon: "Handshake", tone: "blue", crowd: true },
    { id: "recap", x: 400, y: 95, label: "Recap", sub: "day 1", icon: "Mail", tone: "violet" },
    { id: "value", x: 660, y: 95, label: "Add value", sub: "day 4", icon: "Gift", tone: "yellow" },
    { id: "nudge", x: 660, y: 245, label: "Short nudge", sub: "day 9", icon: "Clock", tone: "coral" },
    { id: "brk", x: 400, y: 245, label: "Break-up", sub: "day 16", icon: "Undo2", tone: "violet" },
    { id: "reply", x: 140, y: 245, label: "Reply", sub: "yes, no or later", icon: "CircleCheck", tone: "mint" }
  ],
  links: [
    { id: "a", from: "meet", to: "recap" },
    { id: "b", from: "recap", to: "value" },
    { id: "c", from: "value", to: "nudge" },
    { id: "d", from: "nudge", to: "brk" },
    { id: "e", from: "brk", to: "reply" }
  ]
};
var followUp = {
  slug: "follow-up",
  track: "selling",
  title: "Follow-up",
  minutes: 8,
  level: "Beginner",
  hook: "Silence after a meeting usually means busy, not no: a short sequence, each message with a new reason, wins the replies.",
  learn: [
    { text: "Why most replies arrive after the first message", step: 1 },
    { text: "The same-day recap and its four lines", step: 2 },
    { text: 'How to replace "just checking in" with value', step: 3 },
    { text: "A four-touch cadence and what it costs", step: 4 },
    { text: "How to end a sequence without nagging", step: 5 }
  ],
  metrics: [
    { id: "pros", label: "Prospects", icon: "Users" },
    { id: "replies", label: "Replies", icon: "Mail" },
    { id: "hours", label: "Hours spent", icon: "Clock" }
  ],
  scene: followScene,
  cheat: [
    "Send a recap the same day: heard, I will, you will, next step with a date.",
    "Every touch needs a new reason: an answer, a resource, a number.",
    "Cadence example: day 1, 4, 9, 16, then stop.",
    "End with a polite break-up message, and respect a no."
  ],
  steps: [
    {
      tag: "PROBLEM",
      title: "Silence is not a no",
      body: `After a meeting people get busy, not negative. A deal often dies because the seller stopped after one message, not because the buyer said no. When you count replies by touch, the first message usually gets the smallest share of the total.`,
      example: {
        label: "Example (illustrative): 100 prospects, four touches",
        text: `Touch 1 gets 20 replies.
Touch 2 gets 12 more.
Touch 3 gets 8 more.
Touch 4 gets 5 more.

20 + 12 + 8 + 5 = 45 replies in total.
25 of the 45 came after the first message: 25 \xF7 45 = 56%.`
      },
      state: {
        counts: true,
        unit: 10,
        calc: ["20 + 12 + 8 + 5 = 45 replies", "After touch 1: 25 of 45 = 56%"],
        flows: [fl(["a", "b", "c", "d", "e"], 6, "msg", [0.9, 0.8, 0.8, 0.8, 0.8])]
      },
      metrics: { pros: "100", replies: "45" }
    },
    {
      tag: "TECHNIQUE",
      title: "The same-day recap",
      body: `Send a recap within hours, while the meeting is fresh. Four lines do the job: **what I heard**, **what I will do**, **what you will do**, **the next step with a date**. It proves you listened, it gives your champion something to forward, and it fixes misunderstandings early.`,
      example: {
        label: "Example recap",
        text: `Hi Sam, thanks for today.

What I heard: reports take two days, and the board needs them by the 14th.
What I will do: send a sample report in your format by Thursday.
What you will do: share the template and the names of the two approvers.
Next step: 20 minutes on Friday at 10:00 to review the sample.`
      },
      note: { label: "Key idea", text: 'A recap with a dated next step turns "let us stay in touch" into a commitment.' },
      state: { show: ["meet", "recap", "value"], hl: "recap", flows: [fl(["a"], 1.5, "msg", [0.95])] }
    },
    {
      tag: "BEFORE/AFTER",
      title: 'Replace "just checking in"',
      body: `"Just checking in" asks the buyer to do work and gives them nothing. Make every follow-up carry a new reason to answer: the thing you promised, a relevant result, or an answer to a question they raised.`,
      example: {
        label: "Before / after",
        text: `Before: "Hi Sam, just checking in to see if you had a chance to look at my proposal."

After: "Hi Sam, you said the board meets on the 14th. I put your three numbers on one page in the format your CFO asked for (attached). Does Thursday at 10:00 still work to go through it?"`
      },
      note: { label: "Try it", text: 'Rewrite your last "just checking in" message so that it contains something the reader can use without replying.' },
      state: { show: ["recap", "value", "nudge"], hl: "value", flows: [fl(["b", "c"], 1.5, "msg", [0.9, 0.9])] }
    },
    {
      tag: "EXAMPLE",
      title: "A cadence and what it costs",
      body: `Plan the whole sequence before the first message, so you do not improvise or give up. A simple pattern: a recap on day 1, a value message on day 4, a short nudge with a question on day 9, and a break-up message on day 16. Four touches in about two weeks, each with its own reason.`,
      example: {
        label: "Worked example (illustrative)",
        text: `Touches 2 to 4 for 100 prospects: 3 \xD7 5 minutes = 15 minutes each, so 100 \xD7 15 = 1,500 minutes.
1,500 \xF7 60 = 25 hours.
Extra replies from those touches: 12 + 8 + 5 = 25.

About one extra reply for every hour spent.`
      },
      state: {
        hl: "nudge",
        calc: ["100 \xD7 3 touches \xD7 5 min = 1,500 min", "1,500 \xF7 60 = 25 hours", "12 + 8 + 5 = 25 extra replies", "1 extra reply per hour"],
        flows: [fl(["b", "c", "d"], 2, "msg", [0.9, 0.8, 0.8])]
      },
      metrics: { pros: "100", replies: "45", hours: "25" }
    },
    {
      tag: "PITFALL",
      title: "Nagging, and how to stop well",
      body: `Repeating the same message louder is nagging. A sequence only works if each touch adds something, and it must end. The break-up message gives the buyer an easy way to answer, even if the answer is no, and it often gets replies from people who were embarrassed to say "not now".`,
      example: {
        label: "Break-up message",
        text: `"Hi Sam, I have not heard back, so I will assume the timing is not right and close this on my side. If things change, I am easy to find. If I have got this wrong, a one-word reply is enough."`
      },
      note: { label: "Pitfall", text: "After a clear no, stop the sequence. Pushing past a no costs you the future conversation." },
      state: { hl: "brk", callout: { node: "brk", text: "Four touches, then stop" }, flows: [fl(["d", "e"], 2, "msg", [0.8, 0.7])] }
    }
  ]
};
var pitchScene = chain5("pitchdemo", [
  ["goal", "Their goal", "open with it", "Target"],
  ["story", "Pitch story", "problem to result", "Megaphone"],
  ["demo", "Demo", "3 moments only", "Play"],
  ["proof", "Proof", "a similar customer", "Star"],
  ["next", "Next step", "date and owner", "CircleCheck"]
], false);
var pitchDemo = {
  slug: "the-pitch-and-demo",
  track: "selling",
  title: "The Pitch & Demo",
  minutes: 9,
  level: "Intermediate",
  hook: "Show the three moments the buyer told you about, not the twenty features you are proud of.",
  learn: [
    { text: "Why a feature tour loses the room", step: 1 },
    { text: "A pitch structure built from what the buyer said", step: 2 },
    { text: "How to open a demo with their words", step: 3 },
    { text: "How to budget demo time by moments", step: 4 },
    { text: "How to prepare for tangents and failures", step: 5 }
  ],
  metrics: [
    { id: "feat", label: "Features shown", icon: "ClipboardList" },
    { id: "moments", label: "Moments", icon: "Target" },
    { id: "mins", label: "Minutes", icon: "Clock" }
  ],
  scene: pitchScene,
  cheat: [
    "Pitch in their words: situation, cost, future, how, proof, ask.",
    "Open the demo by repeating the problems they named.",
    "Show only the moments that solve those problems, with their data.",
    "Keep a quarter of the time for questions and the next step."
  ],
  steps: [
    {
      tag: "PROBLEM",
      title: "The feature tour",
      body: `The common demo clicks through every menu. The seller is proud of the product, so nothing is cut. But the buyer came with a few problems, and each minute spent on something else lowers attention and adds doubt.`,
      example: {
        label: "Example (illustrative)",
        text: `A product with 20 features and a 45-minute slot: 45 \xF7 20 = 2.25 minutes each, so 2 minutes 15 seconds per feature.
The buyer named 3 problems. 17 of 20 features are off topic: 17 \xF7 20 = 85% of the demo is noise.`
      },
      state: {
        calc: ["45 min \xF7 20 features = 2.25 min each", "3 of 20 matter to this buyer", "17 \xF7 20 = 85% noise"],
        hl: "demo",
        flows: [fl(["b", "c"], 2, "view", [0.5, 0.5])]
      },
      metrics: { feat: "20", moments: "3", mins: "45" }
    },
    {
      tag: "TECHNIQUE",
      title: "A pitch built from what they said",
      body: `Structure the pitch like a short story about the buyer, not about you:

- **Their situation**, in their own words.
- **The cost** of staying as they are.
- **The future** when it is solved.
- **How** it works, in a sentence or two.
- **Proof** from a similar customer.
- **The ask**: a clear next step.`,
      example: {
        label: "Example (five sentences)",
        text: `"You told me month-end reporting takes two days and nobody trusts the numbers. That costs your team roughly 21 hours a month. Picture the report ready on day one, from one source. It pulls from your accounting system and refreshes itself. A clinic group of your size does this today; shall we look at their set-up together on Friday?"`
      },
      note: { label: "Key idea", text: "The most persuasive sentences in a pitch are the buyer's own, repeated back to them." },
      state: { show: ["goal", "story", "demo"], hl: "story", flows: [fl(["a", "b"], 1.5, "msg", [1, 0.9])] }
    },
    {
      tag: "BEFORE/AFTER",
      title: "Open the demo with their words",
      body: `The first 30 seconds of a demo decide whether the buyer watches for fit or for flaws. Start by repeating the problems they named and saying what you will show for each.`,
      example: {
        label: "Before / after",
        text: `Before: "Let me share my screen and show you the dashboard. Over here we have settings, and over here reports..."

After: "Last time you named three things: month-end reporting takes two days, nobody trusts the numbers, and your team rekeys data. I will show each one in about eight minutes, and after each I will stop and ask if it matches what you need."`
      },
      note: { label: "Try it", text: "Before your next demo, write the buyer's three problems on a sticky note beside your screen." },
      state: { show: ["goal", "story", "demo", "proof"], hl: "demo", flows: [fl(["b", "c"], 1.5, "view", [0.9, 0.9])] }
    },
    {
      tag: "EXAMPLE",
      title: "Budget the time by moments",
      body: `Treat each problem as one **moment**: state the problem, show the fix with their data, state the result, and check it. Then give proof, and keep real time for questions and the next step.`,
      example: {
        label: "Worked example (45-minute slot)",
        text: `Recap of their goals: 5 minutes.
Three moments \xD7 8 minutes = 24 minutes.
Proof from a similar customer: 6 minutes.
Questions and next step: 10 minutes.

5 + 24 + 6 + 10 = 45 minutes.

Questions and next step take 10 \xF7 45 = 22%, about a fifth of the slot.`
      },
      state: {
        hl: "demo",
        calc: ["Recap 5 + moments 3 \xD7 8 = 24", "Proof 6 + questions 10", "5 + 24 + 6 + 10 = 45 min"],
        flows: [fl(["c", "d"], 2, "view", [0.9, 0.9])]
      },
      metrics: { feat: "3", moments: "3", mins: "45" }
    },
    {
      tag: "PITFALL",
      title: "Tangents, failures and no next step",
      body: `Three things sink good demos. **Tangents**: a question about a feature that is off topic pulls you away, so park it politely and write it down. **Failures**: a broken login or empty data in front of the buyer costs trust, so rehearse with their data and keep a recording or screenshots as backup. **No ending**: always close by agreeing the next step with a date and an owner.`,
      example: {
        label: "Parking a tangent",
        text: `"Good question, and I do not want to rush it. Let me note it and come back to it in the last ten minutes. If we run out of time I will send you a short answer today."`
      },
      note: { label: "Pitfall", text: "Never debug live. If something breaks, switch to the backup and carry on with the story." },
      state: { hl: "next", callout: { node: "next", text: "End with date and owner" }, flows: [fl(["d"], 2, "msg", [0.9])] }
    }
  ]
};
var negotiateScene = {
  id: "negotiation",
  nodes: [
    { id: "me", x: 150, y: 90, label: "Your walk-away", sub: "floor and alternative", icon: "Scale", tone: "yellow" },
    { id: "them", x: 650, y: 90, label: "Their limit", sub: "budget and need", icon: "User", tone: "blue" },
    { id: "zone", x: 400, y: 220, label: "Zone of agreement", sub: "where both say yes", icon: "Handshake", tone: "violet", w: 160 },
    { id: "trade", x: 150, y: 350, label: "Trade", sub: "if you, then I", icon: "Repeat", tone: "coral" },
    { id: "deal", x: 650, y: 350, label: "Deal", sub: "written, with a date", icon: "CircleCheck", tone: "mint" }
  ],
  links: [
    { id: "l1", from: "me", to: "zone" },
    { id: "l2", from: "them", to: "zone" },
    { id: "l3", from: "zone", to: "trade" },
    { id: "l4", from: "trade", to: "deal" }
  ]
};
var negotiation = {
  slug: "negotiation",
  track: "selling",
  title: "Negotiation",
  minutes: 10,
  level: "Intermediate",
  hook: "Never give a concession for free: trade it for something, and know your walk-away before you sit down.",
  learn: [
    { text: "What a discount really does to margin", step: 1 },
    { text: "How to prepare a walk-away point and a trade list", step: 2 },
    { text: 'How to answer "we need a discount" with an if-then', step: 3 },
    { text: "How to compare a trade with a plain discount", step: 4 },
    { text: "The traps: negotiating against yourself and splitting the difference", step: 5 }
  ],
  metrics: [
    { id: "price", label: "Price", icon: "DollarSign" },
    { id: "margin", label: "Margin a year", icon: "Percent" },
    { id: "term", label: "Term (years)", icon: "Clock" }
  ],
  scene: negotiateScene,
  cheat: [
    "Know your walk-away and your best alternative before the talk starts.",
    "List what is cheap for you but valuable to them, and trade those first.",
    'Use if-then: "If you do X, I can do Y."',
    "Pause after you name a number, and never negotiate against yourself."
  ],
  steps: [
    {
      tag: "PROBLEM",
      title: "The discount reflex",
      body: `When a buyer asks for a discount, the reflex is to give something to keep the deal moving. But a price cut comes straight off your margin, so a small-sounding percentage can be a large cut to what you earn.`,
      example: {
        label: "Worked example (illustrative)",
        text: `List price $12,000 a year, cost to serve $4,000, so margin is $8,000.
20% off: $12,000 \xD7 80% = $9,600.
New margin: $9,600 \u2212 $4,000 = $5,600.
Margin lost: $8,000 \u2212 $5,600 = $2,400, and $2,400 \xF7 $8,000 = 30%.

A 20% price cut is a 30% cut to margin.`
      },
      state: {
        hl: "me",
        calc: ["$12,000 \xD7 80% = $9,600", "$9,600 \u2212 $4,000 = $5,600 margin", "$2,400 \xF7 $8,000 = 30% less margin"],
        flows: [fl(["l1"], 1.2, "cash")]
      },
      metrics: { price: "$9,600", margin: "$5,600", term: "1" }
    },
    {
      tag: "TECHNIQUE",
      title: "Prepare before you sit down",
      body: `Decide three things in advance. Your **walk-away point**: the lowest deal you would still accept. Your **best alternative** if no deal happens (the idea of a BATNA comes from Fisher and Ury's book Getting to Yes). And your **trade list**: things that cost you little but matter to the buyer, ranked.

The **zone of agreement** is the range between your walk-away and their limit. If the ranges do not overlap, walking away is the right result.`,
      example: {
        label: "Trade list (cheap for you, valuable to them)",
        text: `A longer term, such as two years.
Payment upfront instead of monthly.
A case study or reference from them.
Extra training sessions.
A faster signature date.

Expensive for you: a price cut, free custom work.

Zone example: you walk away below $10,000 and they can pay up to $11,500. The zone is $11,500 \u2212 $10,000 = $1,500 wide.`
      },
      note: { label: "Try it", text: "Write your walk-away number on paper before the call. Numbers decided in the heat of the moment tend to drift." },
      state: { show: ["me", "them", "zone"], hl: "zone", flows: [fl(["l1"], 1.2, "cash"), fl(["l2"], 1.2, "cash")] }
    },
    {
      tag: "BEFORE/AFTER",
      title: "Answer with if-then",
      body: `Every concession should be conditional and linked to something you get. "If you do X, I can do Y" keeps the exchange fair and shows the buyer that your flexibility has a price too.`,
      example: {
        label: "Before / after",
        text: `Buyer: "We love it, but we need 20% off."

Before: "Let me see what I can do... OK, I can do 15%."

After: "We can look at price if we can look at terms. If you sign for two years and pay annually upfront, I can take 5% off. What would that make possible on your side?"`
      },
      note: { label: "Key idea", text: "Make the first concession small and conditional. It shows the room is limited." },
      state: { show: ["zone", "trade", "deal"], hl: "trade", flows: [fl(["l3", "l4"], 1.5, "msg", [0.9, 0.8])] }
    },
    {
      tag: "EXAMPLE",
      title: "Compare the trade with a plain discount",
      body: `Put numbers on both options before you choose. The trade gives up much less margin each year, and it locks in a second year.`,
      example: {
        label: "Worked example (illustrative)",
        text: `Trade: $12,000 \xD7 95% = $11,400 a year for two years.
Margin: $11,400 \u2212 $4,000 = $7,400 a year.
Margin lost vs list: $600 \xF7 $8,000 = 7.5%.
Two years: 2 \xD7 $7,400 = $14,800.

Plain 20% off for one year: $5,600 margin.

$7,400 \u2212 $5,600 = $1,800 more margin every year, plus a committed second year.`
      },
      state: {
        hl: "deal",
        calc: ["$12,000 \xD7 95% = $11,400", "$11,400 \u2212 $4,000 = $7,400 a year", "2 years \xD7 $7,400 = $14,800", "vs 20% off: $5,600 a year"],
        flows: [fl(["l3", "l4"], 2, "cash", [0.9, 0.9])]
      },
      metrics: { price: "$11,400", margin: "$7,400", term: "2" }
    },
    {
      tag: "PITFALL",
      title: "Two traps: caving and splitting",
      body: `**Negotiating against yourself**: you name a price, the buyer stays silent, and you lower it before they have said anything. After you state a number, pause and let them respond.

**Splitting the difference**: it sounds fair, but if the buyer opened with a low anchor, the midpoint rewards that anchor. Always ask what you get in return, and write down the final terms.`,
      example: {
        label: "Worked example (illustrative)",
        text: `You list $12,000. The buyer says $9,600.
The midpoint: ($12,000 + $9,600) \xF7 2 = $10,800.
That is 10% off ($1,200), given with nothing in return.`
      },
      note: { label: "Pitfall", text: "A concession given for free teaches the buyer to ask again. Always attach a condition." },
      state: { hl: "zone", callout: { node: "zone", text: "Pause. Then trade." }, calc: ["($12,000 + $9,600) \xF7 2 = $10,800", "$1,200 off for nothing"] },
      metrics: { price: "$10,800" }
    }
  ]
};
var keepScene = {
  id: "retention",
  h: 350,
  nodes: [
    { id: "sold", x: 140, y: 95, label: "New customer", sub: "just signed", icon: "Handshake", tone: "blue", crowd: true },
    { id: "onb", x: 400, y: 95, label: "Onboard", sub: "first 30 days", icon: "ClipboardCheck", tone: "violet" },
    { id: "win", x: 660, y: 95, label: "First win", sub: "goal reached", icon: "Star", tone: "yellow" },
    { id: "check", x: 660, y: 245, label: "Health check", sub: "is it working?", icon: "Heart", tone: "coral" },
    { id: "exp", x: 400, y: 245, label: "Expand", sub: "add-on that fits", icon: "ShoppingCart", tone: "mint" },
    { id: "renew", x: 140, y: 245, label: "Renew", sub: "start 90 days early", icon: "Repeat", tone: "blue" }
  ],
  links: [
    { id: "a", from: "sold", to: "onb" },
    { id: "b", from: "onb", to: "win" },
    { id: "c", from: "win", to: "check" },
    { id: "d", from: "check", to: "exp" },
    { id: "e", from: "exp", to: "renew" }
  ]
};
var upsell = {
  slug: "upsell-and-retention",
  track: "selling",
  title: "Upsell & Retention",
  minutes: 9,
  level: "Intermediate",
  hook: "The sale is the start: keeping customers is usually worth more than selling them more.",
  learn: [
    { text: "How yearly revenue splits into kept customers and add-ons", step: 1 },
    { text: "How to engineer a first win in the first month", step: 2 },
    { text: "Why a retention gain beats an equal upsell gain", step: 3 },
    { text: "How to tie an upsell to a signal, not a quota", step: 4 },
    { text: "How to spot churn signals and start renewals early", step: 5 }
  ],
  metrics: [
    { id: "kept", label: "Customers kept", icon: "Users" },
    { id: "addon", label: "Add-on buyers", icon: "ShoppingCart" },
    { id: "rev", label: "Yearly revenue", icon: "DollarSign" }
  ],
  scene: keepScene,
  cheat: [
    "Revenue next year = customers kept \xD7 price, plus add-ons sold to them.",
    "Agree the first win in the sale and deliver it inside 30 days.",
    "Check retention before upsell: a churn gain usually beats an equal upsell gain.",
    "Upsell on a usage signal, and never to an unhappy customer.",
    "Start the renewal talk about 90 days early."
  ],
  steps: [
    {
      tag: "PROBLEM",
      title: "The sale is the start",
      body: `Next year's revenue from a customer base has two parts: the customers you **keep**, and what the kept ones **add**. Neither happens by accident, and both are decided mostly after the first signature.`,
      example: {
        label: "Worked example (illustrative base case)",
        text: `100 customers at $1,000 a year = $100,000.
Churn 20%: 100 \xD7 80% = 80 kept, worth $80,000.
Add-on: 20% of the kept buy a $400 add-on: 80 \xD7 20% = 16 buyers, 16 \xD7 $400 = $6,400.

Next year: $80,000 + $6,400 = $86,400.`
      },
      state: {
        counts: true,
        unit: 10,
        calc: ["100 \xD7 80% kept = 80", "80 \xD7 $1,000 = $80,000", "16 add-ons \xD7 $400 = $6,400", "Total: $86,400"],
        flows: [fl(["a", "b", "c", "d", "e"], 6, "sale", [1, 0.95, 0.9, 0.9, 0.9])]
      },
      metrics: { kept: "80", addon: "16", rev: "$86,400" }
    },
    {
      tag: "TECHNIQUE",
      title: "Engineer a first win",
      body: `Customers who see a result quickly stay; those who do not get a result quietly drift away. Agree the **first win** while you are still selling (it comes straight from your mutual plan), and deliver it inside the first month. Then check in against the goal they named, using their words.`,
      example: {
        label: "Example onboarding plan",
        text: `Day 1: kickoff, confirm the goal in their words.
Day 7: first report built with their data.
Day 30: review call: "You wanted month-end in one day. Where are we?"
Day 90: review again and discuss what is next.`
      },
      note: { label: "Key idea", text: "If you cannot name the first win in one sentence, the customer cannot either." },
      state: { show: ["sold", "onb", "win"], hl: "win", flows: [fl(["a", "b"], 1.5, "lead", [1, 0.9])] }
    },
    {
      tag: "EXAMPLE",
      title: "Retention beats upsell",
      body: `Try the same ten-point gain in each lever. Compare against the base case from the first step: $86,400.`,
      example: {
        label: "Worked example (illustrative)",
        text: `Retention: churn 10% instead of 20%.
90 kept \xD7 $1,000 = $90,000.
90 \xD7 20% = 18 add-on buyers \xD7 $400 = $7,200.
Total $97,200, which is $97,200 \u2212 $86,400 = $10,800 more (12.5%).

Upsell: add-on rate 30% instead of 20%, churn still 20%.
80 \xD7 30% = 24 buyers \xD7 $400 = $9,600.
Total $80,000 + $9,600 = $89,600, which is only $3,200 more.

The same ten points are worth $10,800 in retention and $3,200 in upsell.`
      },
      state: {
        hl: "check",
        calc: ["Churn 10%: $90,000 + $7,200 = $97,200", "Upsell 30%: $80,000 + $9,600 = $89,600", "Gain: +$10,800 vs +$3,200"],
        flows: [fl(["c", "d"], 2, "cash", [0.95, 0.9])]
      },
      metrics: { kept: "90", addon: "18", rev: "$97,200" }
    },
    {
      tag: "BEFORE/AFTER",
      title: "Upsell on a signal",
      body: `An upsell works when it answers something the customer is already experiencing. Look for usage signals: they hit a limit, they ask about a feature, a new team joins. Then link the add-on to that moment and to the goal they named.`,
      example: {
        label: "Before / after",
        text: `Before: "We have a new premium plan. Do you want to upgrade?"

After: "I noticed your team hit the report limit three times this month and two people asked about exports. The add-on removes both limits and costs $400 a year. Last month you said saving reporting hours was the goal. Shall I switch it on for a 30-day trial?"`
      },
      note: { label: "Try it", text: 'List three usage signals in your product that mean "this customer is ready for more", and check them weekly.' },
      state: { show: ["check", "exp", "renew"], hl: "exp", flows: [fl(["d", "e"], 1.5, "sale", [0.3, 0.9])] }
    },
    {
      tag: "PITFALL",
      title: "Churn signals and early renewals",
      body: `Customers rarely announce they are leaving. Watch for quiet signals: usage falling, the champion leaving, unresolved support tickets, missed review calls. Never pitch an add-on to a customer who is unhappy; fix the problem first. And start the renewal conversation about 90 days ahead, so there is time to repair anything you find.`,
      example: {
        label: "When the champion leaves",
        text: `Within two weeks, ask for an introduction to the new owner and repeat the first-win conversation: "What does success look like for you this year?" A new owner who did not choose you has no reason to defend you, so give them one.`
      },
      note: { label: "Pitfall", text: "Asking for the renewal in the last week gives you no room to fix a problem, only room to discount." },
      state: { hl: "renew", callout: { node: "renew", text: "Start 90 days early" }, flows: [fl(["d", "e"], 1.5, "msg", [0.9, 0.9])] }
    }
  ]
};
var lessonsB = [prospecting, consultative, followUp, pitchDemo, negotiation, upsell];

// src/content/lessonsC.ts
var contentScene = chain5("content", [
  ["q", "Customer question", "what they search", "Search"],
  ["post", "Useful content", "answers it fully", "FileText"],
  ["find", "Found and shared", "search, social", "Globe"],
  ["sub", "Email signup", "a reason to join", "Mail"],
  ["buy", "Customer", "buys later", "ShoppingCart"]
]);
var retargetScene = {
  id: "retargeting",
  h: 350,
  nodes: [
    { id: "visit", x: 140, y: 95, label: "Visitors", sub: "browse the shop", icon: "Users", tone: "blue", crowd: true },
    { id: "leave", x: 400, y: 95, label: "Leave", sub: "no purchase", icon: "Pause", tone: "violet" },
    { id: "ad", x: 660, y: 95, label: "Reminder ad", sub: "for people who opted in", icon: "Megaphone", tone: "yellow" },
    { id: "back", x: 660, y: 245, label: "Come back", sub: "click the ad", icon: "MousePointerClick", tone: "coral" },
    { id: "buy", x: 400, y: 245, label: "Buy", sub: "finish the order", icon: "ShoppingCart", tone: "mint" },
    { id: "excl", x: 140, y: 245, label: "Exclusion list", sub: "buyers stop seeing ads", icon: "X", tone: "blue" }
  ],
  links: [
    { id: "l1", from: "visit", to: "leave" },
    { id: "l2", from: "leave", to: "ad" },
    { id: "l3", from: "ad", to: "back" },
    { id: "l4", from: "back", to: "buy" },
    { id: "l5", from: "buy", to: "excl" }
  ]
};
var localScene = {
  id: "local",
  h: 350,
  nodes: [
    { id: "search", x: 140, y: 95, label: "Nearby search", sub: '"bakery near me"', icon: "Search", tone: "blue", crowd: true },
    { id: "listing", x: 400, y: 95, label: "Your listing", sub: "map and profile", icon: "Map", tone: "violet" },
    { id: "visit", x: 660, y: 95, label: "Visit or call", sub: "they choose you", icon: "Store", tone: "coral" },
    { id: "happy", x: 660, y: 245, label: "Happy customer", sub: "you ask politely", icon: "Heart", tone: "mint" },
    { id: "rev", x: 400, y: 245, label: "Real reviews", sub: "trust for the next one", icon: "Star", tone: "yellow" }
  ],
  links: [
    { id: "l1", from: "search", to: "listing" },
    { id: "l2", from: "listing", to: "visit" },
    { id: "l3", from: "visit", to: "happy" },
    { id: "l4", from: "happy", to: "rev" },
    { id: "l5", from: "rev", to: "listing" }
  ]
};
var creatorScene = {
  id: "creators",
  h: 350,
  nodes: [
    { id: "brief", x: 140, y: 95, label: "Clear brief", sub: "goal and must-haves", icon: "ClipboardList", tone: "yellow" },
    { id: "creator", x: 400, y: 95, label: "Creator", sub: "makes it their way", icon: "Camera", tone: "violet" },
    { id: "aud", x: 660, y: 95, label: "Their audience", sub: "sees the post", icon: "Users", tone: "blue", crowd: true },
    { id: "code", x: 660, y: 245, label: "Code or link", sub: "tracks each sale", icon: "Target", tone: "coral" },
    { id: "sale", x: 400, y: 245, label: "Sales", sub: "orders with the code", icon: "ShoppingCart", tone: "mint" },
    { id: "pay", x: 140, y: 245, label: "Payout", sub: "fee or commission", icon: "DollarSign", tone: "yellow" }
  ],
  links: [
    { id: "l1", from: "brief", to: "creator" },
    { id: "l2", from: "creator", to: "aud" },
    { id: "l3", from: "aud", to: "code" },
    { id: "l4", from: "code", to: "sale" },
    { id: "l5", from: "sale", to: "pay" }
  ]
};
var communityScene = {
  id: "community",
  nodes: [
    { id: "mem", x: 110, y: 220, label: "Members", sub: "share an interest", icon: "Users", tone: "blue", crowd: true },
    { id: "ans", x: 400, y: 90, label: "Answers", sub: "help each other", icon: "CircleHelp", tone: "violet" },
    { id: "rit", x: 400, y: 220, label: "Rituals", sub: "weekly thread, events", icon: "Handshake", tone: "yellow" },
    { id: "fb", x: 400, y: 350, label: "Feedback", sub: "ideas and complaints", icon: "Lightbulb", tone: "coral" },
    { id: "trust", x: 690, y: 220, label: "Trust", sub: "word of mouth, loyalty", icon: "Heart", tone: "mint" }
  ],
  links: [
    { id: "h1", from: "mem", to: "ans" },
    { id: "h2", from: "mem", to: "rit" },
    { id: "h3", from: "mem", to: "fb" },
    { id: "o1", from: "ans", to: "trust" },
    { id: "o2", from: "rit", to: "trust" },
    { id: "o3", from: "fb", to: "trust" }
  ]
};
var promoBudgetScene = {
  id: "promo-budget",
  nodes: [
    { id: "bud", x: 140, y: 220, label: "Monthly budget", sub: "one fixed pot", icon: "DollarSign", tone: "yellow" },
    { id: "core", x: 400, y: 90, label: "Proven channels", sub: "70% of the pot", icon: "Target", tone: "blue" },
    { id: "test", x: 400, y: 220, label: "Tests", sub: "20% of the pot", icon: "Zap", tone: "violet" },
    { id: "flex", x: 400, y: 350, label: "Flex reserve", sub: "10% of the pot", icon: "Undo2", tone: "coral" },
    { id: "res", x: 660, y: 220, label: "Cost per customer", sub: "compare every channel", icon: "Scale", tone: "mint" }
  ],
  links: [
    { id: "b1", from: "bud", to: "core" },
    { id: "b2", from: "bud", to: "test" },
    { id: "b3", from: "bud", to: "flex" },
    { id: "o1", from: "core", to: "res" },
    { id: "o2", from: "test", to: "res" },
    { id: "o3", from: "flex", to: "res" }
  ]
};
var prScene = chain5("pr", [
  ["angle", "Story angle", "why it is news", "Lightbulb"],
  ["kit", "Press kit", "facts, photos, contact", "FileText"],
  ["pitch", "Personal pitch", "to the right writer", "Mail"],
  ["cov", "Coverage", "article, mention, link", "Megaphone"],
  ["trf", "Visits and trust", "readers arrive", "Users"]
]);
var giveawayScene = {
  id: "giveaway",
  h: 350,
  nodes: [
    { id: "prize", x: 140, y: 95, label: "Fitting prize", sub: "only your buyer wants it", icon: "Gift", tone: "yellow" },
    { id: "entry", x: 400, y: 95, label: "Entry step", sub: "join the list", icon: "Pencil", tone: "violet" },
    { id: "ent", x: 660, y: 95, label: "Entrants", sub: "people sign up", icon: "Users", tone: "blue", crowd: true },
    { id: "draw", x: 660, y: 245, label: "Fair draw", sub: "random, recorded", icon: "Scale", tone: "coral" },
    { id: "follow", x: 400, y: 245, label: "Follow-up offer", sub: "for everyone who entered", icon: "Mail", tone: "mint" }
  ],
  links: [
    { id: "l1", from: "prize", to: "entry" },
    { id: "l2", from: "entry", to: "ent" },
    { id: "l3", from: "ent", to: "draw" },
    { id: "l4", from: "draw", to: "follow" }
  ]
};
var content = {
  slug: "content-marketing",
  track: "online",
  title: "Content Marketing",
  minutes: 9,
  level: "Beginner",
  hook: "Answer your customers' questions in public, and the answers keep bringing buyers long after you publish them.",
  learn: [
    { text: "Why content works like an asset, not an ad", step: 1 },
    { text: "How to pick topics from real customer questions", step: 2 },
    { text: "How to count what one article earns over a year", step: 3 },
    { text: "How to reuse one idea in many formats", step: 4 },
    { text: "Why content without a next step wastes traffic", step: 5 }
  ],
  metrics: [
    { id: "visits", label: "Visits", icon: "Eye" },
    { id: "subs", label: "Subscribers", icon: "Mail" },
    { id: "buyers", label: "Buyers", icon: "ShoppingCart" }
  ],
  scene: contentScene,
  cheat: [
    "Start from the questions customers really ask, not from what you want to say.",
    "One strong answer keeps earning for months; an ad stops when the money stops.",
    "Value of a post = visits \xD7 signup rate \xD7 buy rate \xD7 profit per order.",
    "Make one big piece, then cut it into smaller formats.",
    "Every piece needs one clear next step."
  ],
  steps: [
    {
      tag: "PROBLEM",
      title: "Ads stop when you stop paying",
      body: `An ad brings people only while you pay for it. **Content marketing** means publishing useful things (articles, guides, videos, checklists) that answer your customers' questions, so people find you when they are looking and trust you before they buy.

It is slower than ads at the start, but a good piece can keep working for a long time.`,
      note: { label: "Key idea", text: "Think of each piece as a small asset you build once and keep, not a post you throw away." },
      state: { counts: true, unit: 10, flows: [fl(["a", "b", "c", "d"], 5, "visit", [0.9, 0.6, 0.1, 0.3])] },
      metrics: { visits: "0", subs: "0", buyers: "0" }
    },
    {
      tag: "TECHNIQUE",
      title: "Start from the question, not from your product",
      body: `The best topics are things people already ask. Collect them from customer emails, support chats, reviews, sales calls and the questions your search tool suggests.

Group them into three or four themes you can own. Then write the full answer, even if it feels obvious to you.`,
      example: {
        label: "Example: a steel bottle shop",
        text: `"Does a steel bottle keep coffee hot all day?"
"How do I remove the smell from a bottle?"
"Which size fits a car cup holder?"

Each question is a page. Together they form the theme "living with an insulated bottle".`
      },
      state: { show: ["q", "post", "find"], hl: "q", flows: [fl(["a", "b"], 1.5, "msg", [1, 1])] }
    },
    {
      tag: "EXAMPLE",
      title: "What one article earns over a year",
      body: `Add up the chain: visits, then signups, then buyers, then profit. Compare it with what the piece cost to make.`,
      example: {
        label: "Worked example (illustrative)",
        text: `Cost to write: 8 hours \xD7 $30 = $240.
Visits: 150 a month \xD7 12 = 1,800.
Signups: 1,800 \xD7 4% = 72 subscribers.
Buyers: 72 \xD7 10% = 7.2 orders.
Profit: 7.2 \xD7 $40 = $288.

$288 \u2212 $240 = $48 after a year, and the article is still live.`
      },
      note: { label: "Try it", text: "Use your own numbers. If year one only breaks even, ask whether the piece would still bring visits in year two." },
      state: {
        hl: "sub",
        calc: ["150 \xD7 12 = 1,800 visits", "1,800 \xD7 4% = 72 signups", "72 \xD7 10% = 7.2 orders", "7.2 \xD7 $40 = $288 vs $240 cost"],
        counts: true,
        unit: 20,
        flows: [fl(["a", "b", "c", "d"], 5, "visit", [1, 0.8, 0.04, 0.1])]
      },
      metrics: { visits: "1,800", subs: "72", buyers: "7.2" }
    },
    {
      tag: "TECHNIQUE",
      title: "Make one big piece, then cut it up",
      body: `Writing a deep guide is the hard part. Once it exists, turn it into smaller pieces for other places: short videos, emails, a checklist, social posts that link back.

Keep the idea the same and change the format to suit where people are.`,
      example: {
        label: "Worked example (illustrative)",
        text: `One guide: 8 hours.
Cutting it up: 4 hours for 3 short videos, 4 emails and 1 checklist.
Total: 12 hours for 8 pieces = 1.5 hours per piece.

From scratch at 4 hours each: 8 \xD7 4 = 32 hours.`
      },
      state: { show: ["post", "find", "sub"], hl: "post", calc: ["8 + 4 = 12 hours, 8 pieces", "12 \xF7 8 = 1.5 hours each", "From scratch: 8 \xD7 4 = 32 hours"], flows: [fl(["b", "c"], 3, "msg", [1, 0.5])] }
    },
    {
      tag: "PITFALL",
      title: "Traffic without a next step is wasted",
      body: `A reader finishes your article and leaves. Nothing was lost on the page, but you lost the person. Give every piece one clear next step: join the list for the checklist, see the product that solves this exact problem, or read the next guide.

Also avoid thin posts written only for search engines. They rarely help and rarely convert.`,
      example: {
        label: "Before / after the ending",
        text: `Before: "Thanks for reading!"
After: "Want the one-page care checklist for steel bottles? Enter your email and we will send it."`
      },
      note: { label: "Pitfall", text: "Do not judge content by page views alone. Track signups and sales that began on that page." },
      state: { hl: "sub", callout: { node: "sub", text: "One next step" }, flows: [fl(["c", "d"], 2, "lead", [0.04, 0.5])] },
      metrics: { subs: "72" }
    }
  ]
};
var retargeting = {
  slug: "retargeting",
  track: "online",
  title: "Retargeting",
  minutes: 9,
  level: "Intermediate",
  hook: "Most visitors leave without buying. Retargeting reminds the ones who showed interest, if you do it with care and honest numbers.",
  learn: [
    { text: "What retargeting is and who it can reach", step: 1 },
    { text: "How to split audiences by what they did", step: 2 },
    { text: "How to work out whether it pays", step: 3 },
    { text: "How to write a reminder that is useful, not creepy", step: 4 },
    { text: "Why some of your sales would have happened anyway", step: 5 }
  ],
  metrics: [
    { id: "left", label: "Left without buying", icon: "Frown" },
    { id: "orders", label: "Recovered orders", icon: "ShoppingCart" },
    { id: "net", label: "Net profit", icon: "DollarSign" }
  ],
  scene: retargetScene,
  cheat: [
    "Show reminders only to people who visited, and respect consent and tracking choices.",
    "Split by intent: cart abandoners differ from page browsers.",
    "Always exclude people who already bought.",
    "Cap how often one person sees the ad.",
    "Ask how many of these sales would have happened anyway."
  ],
  steps: [
    {
      tag: "PROBLEM",
      title: "Most visitors leave, and that is normal",
      body: `On most shops, far more people leave than buy. Many of them were interested: they looked at a product, then got distracted, or wanted to think about it.

**Retargeting** shows a reminder ad to some of those past visitors, on other sites and apps they use.

Rules differ by country and platform. In many places you need clear consent for the tracking behind it, so check local law and each platform's rules. This is not legal advice.`,
      state: { counts: true, unit: 10, flows: [fl(["l1", "l2", "l3", "l4"], 6, "visit", [0.7, 0.6, 0.2, 0.3])] },
      metrics: { left: "0", orders: "0", net: "$0" }
    },
    {
      tag: "TECHNIQUE",
      title: "Split by what people did",
      body: `Not every leaver is equal. Build separate audiences by behaviour and give each a different message and time window.

- **Cart abandoners**: added to the cart, strongest intent, short window of a few days.
- **Product viewers**: looked at items, medium intent, a week or two.
- **Blog readers**: low intent, send them to a guide, not a discount.
- **Buyers**: exclude them from sales reminders.`,
      example: {
        label: "Example",
        text: `Cart abandoner: "Your bottle is still in your cart. Free returns for 30 days."
Product viewer: "Still comparing? Here is how ours stacks up."
Buyer: no sales ad. Maybe a care guide by email instead.`
      },
      state: { show: ["visit", "leave", "ad", "excl"], hl: "leave", flows: [fl(["l1", "l2"], 2, "view", [0.8, 0.6])] }
    },
    {
      tag: "EXAMPLE",
      title: "Work out whether it pays",
      body: `Follow the people through the stages and count the money. Include the ad spend.`,
      example: {
        label: "Worked example (illustrative)",
        text: `1,000 visitors. 100 add to the cart, 30 buy, so 70 abandon.
Only 60% can be reached (consent, browser limits): 70 \xD7 60% = 42 people.
20% return and buy: 42 \xD7 20% = 8.4 orders.
Profit per order before ads: $20. 8.4 \xD7 $20 = $168.
Ad spend: $60. Result: $168 \u2212 $60 = $108.`
      },
      state: {
        hl: "back",
        calc: ["70 abandon \xD7 60% = 42 reached", "42 \xD7 20% = 8.4 orders", "8.4 \xD7 $20 = $168 profit", "$168 \u2212 $60 ads = $108"],
        counts: true,
        unit: 5,
        flows: [fl(["l2", "l3", "l4"], 4, "sale", [0.6, 0.2, 1])]
      },
      metrics: { left: "970", orders: "8.4", net: "$108" }
    },
    {
      tag: "BEFORE/AFTER",
      title: "Be useful, not a stalker",
      body: `A reminder that names exactly what someone looked at, again and again, feels like being watched. Aim for helpful: answer the doubt that stopped them.

Cap how often one person sees the ad and stop it after the window ends or after they buy.`,
      example: {
        label: "Before / after",
        text: `Before: "We saw you looking at the 750 ml bottle! Buy now!" (shown every day, for weeks)
After: "Not sure about size? Our 500 ml fits a car cup holder, and returns are free for 30 days." (shown a few times a week, for 7 days)`
      },
      note: { label: "Key idea", text: "Say something that removes a doubt. A reminder with no new information is just noise." },
      state: { hl: "ad", callout: { node: "ad", text: "Cap it, then stop" }, flows: [fl(["l2", "l3"], 2, "msg", [0.6, 0.2])] }
    },
    {
      tag: "PITFALL",
      title: "Some of those sales were coming anyway",
      body: `People who nearly bought are the people most likely to come back by themselves. If the platform counts every return after an ad view as an ad sale, it overstates the result.

To check, hold back a small random group that sees no reminders and compare their purchase rate with the group that does.`,
      example: {
        label: "Worked example (illustrative)",
        text: `Suppose 40% of the 8.4 orders would have happened with no ad.
Real extra orders: 8.4 \xD7 60% = 5.04.
Extra profit: 5.04 \xD7 $20 = $100.80.
After $60 of ads: $100.80 \u2212 $60 = $40.80.

Still positive, but not $108.`
      },
      note: { label: "Pitfall", text: "Judge retargeting by extra sales, not by all sales that follow an ad view." },
      state: { hl: "buy", calc: ["8.4 \xD7 60% = 5.04 extra", "5.04 \xD7 $20 = $100.80", "$100.80 \u2212 $60 = $40.80"], flows: [fl(["l3", "l4"], 2, "sale", [0.5, 0.6])] },
      metrics: { orders: "5.04", net: "$40.80" }
    }
  ]
};
var local = {
  slug: "local-seo-and-reviews",
  track: "online",
  title: "Local SEO & Reviews",
  minutes: 8,
  level: "Beginner",
  hook: 'When someone searches "near me", a complete listing and honest recent reviews decide who they call.',
  learn: [
    { text: "What decides who shows up in local results", step: 1 },
    { text: "How to fill in a listing so it is complete and consistent", step: 2 },
    { text: "How to ask every customer for a real review", step: 3 },
    { text: "How reviews change your average rating", step: 4 },
    { text: "How to answer a bad review", step: 5 }
  ],
  metrics: [
    { id: "rev", label: "Reviews", icon: "Star" },
    { id: "rate", label: "Average rating", icon: "Scale" },
    { id: "ask", label: "Asks per month", icon: "Mail" }
  ],
  scene: localScene,
  cheat: [
    "Local results lean on relevance, distance and how well known you are.",
    "Name, address and phone must match everywhere they appear.",
    "Ask every customer, not only the happy ones, and never pay for a good review.",
    "New real reviews move a small average quickly.",
    "Reply to bad reviews calmly, in public, with a fix."
  ],
  steps: [
    {
      tag: "PROBLEM",
      title: "People nearby are ready to act",
      body: `Someone searching for a place near them usually wants to visit or call soon. Map-style results show a few businesses, and most people choose from the top few.

Search services describe three things that shape local results: how **relevant** you are to the search, how **near** you are, and how well **known** you look (reviews, links, mentions). You cannot change your distance, but you can improve the other two.`,
      note: { label: "Key idea", text: "Local search rewards businesses that look complete, active and trusted." },
      state: { counts: true, unit: 10, flows: [fl(["l1", "l2"], 5, "visit", [0.8, 0.3])] },
      metrics: { rev: "0", rate: "-", ask: "0" }
    },
    {
      tag: "TECHNIQUE",
      title: "Fill in the listing, then keep it consistent",
      body: `Claim your free business listing on the main map and search services your customers use. Then fill in every field.

- **Name, address, phone**: write them the same way on your site, listing and directories.
- **Categories**: choose the one that fits best first, then add true extras.
- **Hours**: keep them right, including holidays.
- **Photos**: real ones of the shop front, inside and products.
- **Services and description**: plain words customers use.`,
      example: {
        label: "Before / after",
        text: `Before: "Joe's", old hours, no photos, phone number differs from the website.
After: "Joe's Bakery", correct hours, 12 real photos, same phone number and address everywhere.`
      },
      state: { show: ["search", "listing", "visit"], hl: "listing", flows: [fl(["l1", "l2"], 2, "view", [0.9, 0.4])] }
    },
    {
      tag: "EXAMPLE",
      title: "Ask every customer, with a simple routine",
      body: `Reviews come mostly from people who are asked. Build the ask into the moment right after a good visit: a card at the till, a text after pickup, a line on the receipt, with a direct link.

Ask everyone, not only people who seem happy. Never offer money, discounts or gifts in return for a positive review, and never write reviews yourself or have staff or friends write them. Platforms ban this and rules differ by country, so check local law and each platform's rules. This is not legal advice.`,
      example: {
        label: "Worked example (illustrative)",
        text: `150 customers a month are asked.
12% leave a review: 150 \xD7 12% = 18 reviews a month.
Over 6 months: 18 \xD7 6 = 108 real reviews.`
      },
      note: { label: "Try it", text: 'Write one sentence you can say at the till: "If you liked it, a short review helps other locals find us. Here is the link."' },
      state: { hl: "happy", calc: ["150 asked \xD7 12% = 18 a month", "18 \xD7 6 months = 108 reviews"], counts: true, unit: 5, flows: [fl(["l3", "l4"], 3, "msg", [0.12, 1])] },
      metrics: { rev: "108", ask: "150" }
    },
    {
      tag: "EXAMPLE",
      title: "New reviews move a small average fast",
      body: `With few reviews, each new one counts a lot. The average is the total stars divided by the number of reviews.`,
      example: {
        label: "Worked example (illustrative)",
        text: `20 reviews averaging 4.0 = 80 stars in total.
10 new real reviews average 5.0 = 50 more stars.
New total: 80 + 50 = 130 stars over 30 reviews.
130 \xF7 30 = 4.33.

Only reviews that reflect real experiences count here. The goal is a true picture, not a perfect score.`
      },
      state: { hl: "rev", calc: ["20 \xD7 4.0 = 80 stars", "10 \xD7 5.0 = 50 stars", "130 \xF7 30 = 4.33 average"], flows: [fl(["l5", "l2"], 2, "msg", [1, 0.5])] },
      metrics: { rev: "30", rate: "4.33" }
    },
    {
      tag: "PITFALL",
      title: "How to answer a bad review",
      body: `A bad review is read by every future customer. Reply publicly, briefly and kindly, own what is true, and offer a way to fix it offline. Do not argue, do not reveal private details and do not ask for it to be removed unless it breaks the platform's rules.`,
      example: {
        label: "Before / after",
        text: `Before: "You are lying, we never had that problem."
After: "Sorry the order was late, that is not our standard. Please email owner@ourshop.example with your order number and we will make it right."`
      },
      note: { label: "Pitfall", text: "Deleting, hiding or faking reviews can get your listing penalised and destroys trust. Answer honestly instead." },
      state: { hl: "rev", callout: { node: "rev", text: "Reply, fix, move on" }, flows: [fl(["l4", "l5"], 2, "msg", [1, 1])] }
    }
  ]
};
var creators = {
  slug: "influencers-and-affiliates",
  track: "promotion",
  title: "Influencers & Affiliates",
  minutes: 10,
  level: "Intermediate",
  hook: "Borrow an audience that already trusts someone, and pay in a way that only costs you when it works.",
  learn: [
    { text: "What creators and affiliates each offer", step: 1 },
    { text: "How to write a brief that gets useful content", step: 2 },
    { text: "How to test a flat fee against break-even", step: 3 },
    { text: "Why commission can be safer than a fee", step: 4 },
    { text: "How disclosure and tracking should work", step: 5 }
  ],
  metrics: [
    { id: "orders", label: "Orders", icon: "ShoppingCart" },
    { id: "cost", label: "Cost to you", icon: "DollarSign" },
    { id: "profit", label: "Profit after cost", icon: "Percent" }
  ],
  scene: creatorScene,
  cheat: [
    "Pick creators whose audience matches your buyer, not just those with big numbers.",
    "Give a short brief: goal, must-say points, freedom for the rest.",
    "Max you can pay = profit per order \xD7 expected orders.",
    "Commission costs you only when a sale happens.",
    "Disclosure rules differ by country: check local law and platform rules."
  ],
  steps: [
    {
      tag: "PROBLEM",
      title: "Trust is borrowed, so choose well",
      body: `An **influencer** (creator) shows your product to an audience that follows them. An **affiliate** promotes your product and is paid per sale or lead, often through a tracked link.

The audience matters more than the follower count. A small group who trust the creator and match your buyer can beat a huge group who do not.`,
      note: { label: "Key idea", text: "You are buying attention that someone else spent years earning. Respect that, and match the fit." },
      state: { counts: true, unit: 10, flows: [fl(["l1", "l2", "l3", "l4"], 5, "view", [1, 0.9, 0.2, 0.3])] },
      metrics: { orders: "0", cost: "$0", profit: "$0" }
    },
    {
      tag: "BEFORE/AFTER",
      title: "Write a brief people can use",
      body: `A good brief is one page. State the goal, who the product is for, two or three points that must be true in the post, and what is off-limits. Then leave the voice and format to the creator. Their audience follows them for their style.`,
      example: {
        label: "Before / after",
        text: `Before: "Please post about our bottle. Tag us."
After: "Goal: show the bottle in a real morning routine. Must mention: keeps drinks hot for hours, leak-proof lid, 30-day returns. Do not claim health benefits. Use your own voice. Include the code and the link. Draft by Friday."`
      },
      state: { show: ["brief", "creator", "aud"], hl: "brief", flows: [fl(["l1", "l2"], 2, "msg", [1, 1])] }
    },
    {
      tag: "EXAMPLE",
      title: "Test a flat fee against break-even",
      body: `A flat fee is paid whether or not anyone buys. Before you agree, estimate the orders and compare them with the fee.`,
      example: {
        label: "Worked example (illustrative)",
        text: `Fee: $300. Expected views: 5,000.
Clicks: 5,000 \xD7 2% = 100.
Orders: 100 \xD7 4% = 4.
Profit per order before the fee: $20.
4 \xD7 $20 = $80 profit. After the fee: $80 \u2212 $300 = \u2212$220.

Cost per order: $300 \xF7 4 = $75, which is more than the $20 profit.`
      },
      note: { label: "Try it", text: "Ask the creator for typical views and click counts on past posts, then run these three lines with their numbers." },
      state: {
        hl: "sale",
        calc: ["5,000 \xD7 2% = 100 clicks", "100 \xD7 4% = 4 orders", "4 \xD7 $20 = $80 profit", "$80 \u2212 $300 fee = \u2212$220"],
        counts: true,
        unit: 10,
        flows: [fl(["l2", "l3", "l4"], 5, "visit", [1, 0.02, 0.04])]
      },
      metrics: { orders: "4", cost: "$300", profit: "-$220" }
    },
    {
      tag: "EXAMPLE",
      title: "Commission only costs you on a sale",
      body: `With an affiliate or a commission deal, you pay a share of each sale. The same four orders cost you much less, and a weak post costs you nothing. Creators may ask for a fee as well when they do real work, so find a fair mix, such as a small fee plus commission.`,
      example: {
        label: "Worked example (illustrative)",
        text: `Order value: $50. Commission 15%: 15% \xD7 $50 = $7.50 per order.
4 orders: 4 \xD7 $7.50 = $30 paid.
Profit before commission: $80.
After commission: $80 \u2212 $30 = $50.

Compare with \u2212$220 for the flat fee on the same result.`
      },
      state: { hl: "pay", calc: ["15% \xD7 $50 = $7.50 per order", "4 \xD7 $7.50 = $30 paid", "$80 \u2212 $30 = $50 profit"], flows: [fl(["l4", "l5"], 3, "cash", [1, 1])] },
      metrics: { orders: "4", cost: "$30", profit: "$50" }
    },
    {
      tag: "PITFALL",
      title: "Disclose, track and protect the relationship",
      body: `Paid and gifted posts should be clearly labelled. Rules about this differ by country and by platform, so check local law and each platform's rules, and put the requirement in your brief. This is not legal advice.

Give every creator a unique code or link so you can see sales per person, and watch for returns and complaints, not just clicks. Pay on time, and never ask a creator to claim things you cannot prove.`,
      note: { label: "Pitfall", text: "Hidden sponsorship damages the creator and your brand. A clear label costs little." },
      state: { hl: "code", callout: { node: "code", text: "One code per creator" }, flows: [fl(["l3", "l4"], 2, "sale", [0.3, 0.5])] }
    }
  ]
};
var community = {
  slug: "community",
  track: "promotion",
  title: "Community",
  minutes: 8,
  level: "Beginner",
  hook: "A community is not an audience you broadcast to. It is people who talk to each other because of what you share.",
  learn: [
    { text: "How a community differs from followers", step: 1 },
    { text: "How to pick a purpose and a place", step: 2 },
    { text: "How to start with your first twenty members", step: 3 },
    { text: "How to welcome people so they speak up", step: 4 },
    { text: "Why member count is a weak measure", step: 5 }
  ],
  metrics: [
    { id: "mem", label: "Members", icon: "Users" },
    { id: "post", label: "Posting", icon: "Pencil" },
    { id: "read", label: "Only reading", icon: "Eye" }
  ],
  scene: communityScene,
  cheat: [
    "Build around a shared interest or goal, not around your product alone.",
    "Start small, invite by hand, and run one weekly ritual.",
    "Welcome each new member with a question they can answer.",
    "Members helping members is the point; you are the host.",
    "Measure participation and what you learn, not just headcount."
  ],
  steps: [
    {
      tag: "PROBLEM",
      title: "Followers listen. Members talk.",
      body: `On a follower account, you speak and people react. In a **community**, members also speak to each other: they answer questions, share results and recommend you without being asked.

That takes more care than posting, so start only if you can show up every week.`,
      note: { label: "Key idea", text: "A community is built around what members want to do, not around what you want to sell." },
      state: { counts: true, unit: 5, flows: [fl(["h1", "o1"], 3, "msg", [0.6, 0.8]), fl(["h2", "o2"], 3, "msg", [0.4, 0.9])] },
      metrics: { mem: "0", post: "0", read: "0" }
    },
    {
      tag: "TECHNIQUE",
      title: "Pick a purpose and a place",
      body: `Write the purpose in one sentence that starts with the member: "A place for home bakers to share bread, ask for help and trade tips."

Then choose a place your members already use: a group chat, a forum, a private group, or an email thread. Fewer tools is better.`,
      example: {
        label: "Example",
        text: `Weak purpose: "A community for our customers."
Stronger purpose: "A place for people who commute by bike to swap routes, fixes and gear advice."`
      },
      state: { show: ["mem", "ans", "rit"], hl: "mem", flows: [fl(["h1"], 1.5, "msg", [1]), fl(["h2"], 1.5, "msg", [1])] }
    },
    {
      tag: "EXAMPLE",
      title: "Start with twenty, by hand",
      body: `An empty room stays empty. Invite people one by one: customers who already email you, people who answered your surveys, friends of the business who fit the topic. Then post something every week they can reply to.`,
      example: {
        label: "Worked example (illustrative)",
        text: `You invite 50 people personally.
40% accept: 50 \xD7 40% = 20 founding members.
25% post in a week: 20 \xD7 25% = 5 posts.

Five posts a week is enough to feel alive. Keep it going with one repeating ritual, such as "Friday show and tell".`
      },
      state: { hl: "rit", calc: ["50 invited \xD7 40% = 20 members", "20 \xD7 25% post = 5 posts a week"], counts: true, unit: 2, flows: [fl(["h2", "o2"], 3, "msg", [0.4, 0.8])] },
      metrics: { mem: "20", post: "5", read: "15" }
    },
    {
      tag: "BEFORE/AFTER",
      title: "Welcome with a question that is easy to answer",
      body: `New members hesitate. A welcome that asks one small, specific question gets more first replies than a long list of rules. Keep the rules short and link them.`,
      example: {
        label: "Before / after",
        text: `Before: "Welcome to the group! Please read the rules. Do not spam."
After: "Welcome, Sam! What is the one thing you want to get better at this month? Anna can point you to a thread on it."`
      },
      state: { hl: "ans", callout: { node: "ans", text: "One easy question" }, flows: [fl(["h1", "o1"], 2, "msg", [1, 0.7])] }
    },
    {
      tag: "PITFALL",
      title: "Member count is a vanity number",
      body: `A big number of members can hide a silent room. Most people in any community read and never post, which is normal. What matters is whether the people who participate get value and whether the group teaches you something.

Also never use the space only to push offers. If every message is a sale, members leave.`,
      example: {
        label: "Worked example (illustrative)",
        text: `500 members: 25 post (5%), 75 react or comment (15%), 400 only read (80%).
25 + 75 + 400 = 500.

Track posts per week, how many members return, and the ideas that come out of feedback.`
      },
      note: { label: "Pitfall", text: "Moderate fairly and quickly. One ignored bully can empty a room." },
      state: { hl: "fb", calc: ["25 post, 75 react, 400 read", "25 + 75 + 400 = 500 members"], flows: [fl(["h3", "o3"], 2, "msg", [0.5, 0.9])] },
      metrics: { mem: "500", post: "25", read: "400" }
    }
  ]
};
var budgeting = {
  slug: "promo-budgeting",
  track: "promotion",
  title: "Promo Budgeting",
  minutes: 9,
  level: "Intermediate",
  hook: "Decide how much to spend, split it so you can learn without gambling it all, and move money toward what works.",
  learn: [
    { text: "Two ways to choose a total budget", step: 1 },
    { text: "The 70/20/10 split between proven, test and flex", step: 2 },
    { text: "How to compare channels by cost per customer", step: 3 },
    { text: "Why spreading too thin teaches you nothing", step: 4 },
    { text: "When a result is too small to trust", step: 5 }
  ],
  metrics: [
    { id: "budget", label: "Budget", icon: "DollarSign" },
    { id: "cac", label: "Cost per customer", icon: "Divide" },
    { id: "cust", label: "New customers", icon: "UserCheck" }
  ],
  scene: promoBudgetScene,
  cheat: [
    "Budget by share of revenue, or work back from customers wanted \xD7 affordable cost each.",
    "Try 70% proven, 20% tests, 10% flex; adjust to your risk.",
    "Cost per customer = channel spend \xF7 customers from it.",
    "Put enough in each test to get a readable result.",
    "Move money slowly, after enough results."
  ],
  steps: [
    {
      tag: "PROBLEM",
      title: "How much should you spend?",
      body: `There is no magic share. Two sensible starting points:

- **From revenue**: set aside a fixed percentage of last month's revenue.
- **From the goal**: new customers wanted \xD7 the most you can afford to pay for each one.

Compare both and choose the lower number if cash is tight.`,
      example: {
        label: "Worked example (illustrative)",
        text: `Revenue-based: $30,000 \xD7 10% = $3,000.
Goal-based: lifetime profit per customer $60. Spend at most half: $30 each.
120 customers \xD7 $30 = $3,600.

The two numbers differ. Start with $3,000 and see if the goal still looks reachable.`
      },
      state: { show: ["bud", "core", "test"], hl: "bud", calc: ["$30,000 \xD7 10% = $3,000", "120 \xD7 $30 = $3,600"], flows: [fl(["b1"], 1.5, "cash")] },
      metrics: { budget: "$3,000" }
    },
    {
      tag: "TECHNIQUE",
      title: "A simple split: 70, 20, 10",
      body: `Put most of the pot into channels that already work, keep a slice for trying new ones, and hold a little back to react to surprises (a stock sale, a sudden chance, a channel that takes off).`,
      example: {
        label: "Worked example (illustrative)",
        text: `$3,000 pot.
Proven: 70% \xD7 $3,000 = $2,100.
Tests: 20% \xD7 $3,000 = $600.
Flex: 10% \xD7 $3,000 = $300.
Check: $2,100 + $600 + $300 = $3,000.`
      },
      note: { label: "Key idea", text: "The test slice is what keeps your marketing from going stale. Without it you only repeat the past." },
      state: { hl: "bud", calc: ["70% \xD7 $3,000 = $2,100", "20% \xD7 $3,000 = $600", "10% \xD7 $3,000 = $300"], flows: [fl(["b1", "o1"], 2, "cash"), fl(["b2", "o2"], 2, "cash"), fl(["b3", "o3"], 2, "cash")] },
      metrics: { budget: "$3,000" }
    },
    {
      tag: "EXAMPLE",
      title: "Compare channels by cost per customer",
      body: `Put the same small amount into three new channels, count the customers each brings, and divide. The lowest cost per customer is not always the winner, but anything above your affordable limit is a warning.`,
      example: {
        label: "Worked example (illustrative)",
        text: `$600 tests split into three: $200 each.
A: 10 customers, $200 \xF7 10 = $20 each.
B: 5 customers, $200 \xF7 5 = $40 each.
C: 2 customers, $200 \xF7 2 = $100 each.

Affordable limit is $30. Only A passes. B is close to a fix or a cut. C is far over.`
      },
      state: { hl: "res", calc: ["A: $200 \xF7 10 = $20", "B: $200 \xF7 5 = $40", "C: $200 \xF7 2 = $100", "Limit $30: A passes"], counts: true, unit: 2, flows: [fl(["b2", "o2"], 3, "sale", [1, 0.5])] },
      metrics: { cac: "$20", cust: "17", budget: "$600" }
    },
    {
      tag: "PITFALL",
      title: "Spread too thin, learn nothing",
      body: `If you put a little into six channels at once, each one is too small to show a result, and you cannot tell what worked. Better to test one or two ideas properly than six weakly.`,
      example: {
        label: "Before / after",
        text: `Before: $3,000 \xF7 6 channels = $500 each, no tracking, no clear winner.
After: $2,100 on two proven channels, $600 on one tested idea at a time, $300 held back, each with its own tracked link or code.`
      },
      note: { label: "Pitfall", text: "If you cannot trace customers back to a channel, you cannot compare channels. Set up tracking first." },
      state: { hl: "test", callout: { node: "test", text: "Fewer, bigger tests" }, flows: [fl(["b2"], 1.5, "cash")] }
    },
    {
      tag: "PITFALL",
      title: "Do not trust a very small result",
      body: `Two customers from channel C could be bad luck. Before cutting or scaling, ask whether there were enough results to trust. If not, run it again with the same spend, or lengthen the test.

Move money in steps, for example 10 to 20 percent of the pot at a time, so a single noisy month cannot break your plan.`,
      example: {
        label: "Worked example (illustrative)",
        text: `Flex $300 goes to channel A, which now has proof.
If A keeps its $20 cost: $300 \xF7 $20 = 15 more customers.
If its cost rises to $30: $300 \xF7 $30 = 10 customers.
Watch the cost as you spend more: it often rises.`
      },
      state: { hl: "flex", calc: ["$300 \xF7 $20 = 15 customers", "$300 \xF7 $30 = 10 customers"], flows: [fl(["b3", "o3"], 2, "cash", [1, 0.6])] },
      metrics: { cac: "$20", cust: "15" }
    }
  ]
};
var pr = {
  slug: "pr-and-press-kits",
  track: "promotion",
  title: "PR & Press Kits",
  minutes: 9,
  level: "Beginner",
  hook: "Journalists and bloggers need a story, not an advert. Give them a clear angle and everything they need to run it.",
  learn: [
    { text: "What makes something a story", step: 1 },
    { text: "What goes in a press kit", step: 2 },
    { text: "How to write a pitch that gets a reply", step: 3 },
    { text: "How to estimate what coverage can bring", step: 4 },
    { text: "What to avoid when dealing with the press", step: 5 }
  ],
  metrics: [
    { id: "pitch", label: "Pitches sent", icon: "Mail" },
    { id: "cov", label: "Pieces published", icon: "FileText" },
    { id: "sales", label: "Sales", icon: "ShoppingCart" }
  ],
  scene: prScene,
  cheat: [
    'A story is news, a human angle or a useful insight, not "we exist".',
    "Press kit: short facts, photos, founder note, contact, easy to download.",
    "Pitch one person at a time, with their topic in mind, in under 150 words.",
    "Coverage is slow and uncertain; treat it as trust building too.",
    "Never exaggerate, and never pay for coverage that is not labelled."
  ],
  steps: [
    {
      tag: "PROBLEM",
      title: "Writers need a story, not an advert",
      body: `People who write for a living receive many messages a day. They look for something their readers will care about: something new, a local or human angle, a surprising number, or a useful lesson.

"We launched a product" is rarely enough. "Two nurses started a company to fix the boots they wore on night shifts" is a story.`,
      example: {
        label: "Angle test",
        text: `Ask: why would a stranger care? Why now? Who is the person behind it? What is the proof?

If you cannot answer in one sentence, keep working on the angle.`
      },
      state: { show: ["angle", "kit", "pitch"], hl: "angle", flows: [fl(["a", "b"], 1.5, "msg", [1, 1])] }
    },
    {
      tag: "TECHNIQUE",
      title: "Build a press kit that saves time",
      body: `A press kit is one page or folder with what a writer needs so they do not have to ask. Put it on your site, no sign-in needed.

- Two-sentence description and the story angle.
- Key facts: founded when, where, what it does, real numbers you can prove.
- A short founder bio and a quote they can use.
- High-quality photos and a logo, with permission to use them.
- A named contact with a phone and email who replies fast.`,
      note: { label: "Key idea", text: "Make it easy to say yes. Every missing fact is a reason for a busy person to move on." },
      state: { show: ["angle", "kit", "pitch"], hl: "kit", flows: [fl(["a", "b"], 2, "msg", [1, 1])] }
    },
    {
      tag: "BEFORE/AFTER",
      title: "Write a pitch to one person",
      body: `Read what the writer has covered lately. Pitch them a story that fits, name the angle in the first line, say why their readers care, and link the kit. Keep it short and send it to one person, not a hidden list.`,
      example: {
        label: "Before / after",
        text: `Before: "Hi all, we are excited to announce our new boots. Please see attached. Let us know if you want to cover us."

After: "Hi Maya, you wrote about night-shift health last month. Two nurses in your city built boots for 12-hour shifts, and 60 colleagues have trialled them. Photos and facts are here: [link]. I can arrange an interview this week."`
      },
      note: { label: "Try it", text: "Write your pitch in under 150 words and check that the first sentence could stand alone as a headline." },
      state: { hl: "pitch", callout: { node: "pitch", text: "One writer, one angle" }, flows: [fl(["b", "c"], 2, "msg", [1, 0.15])] }
    },
    {
      tag: "EXAMPLE",
      title: "What coverage can bring",
      body: `Results are uncertain, so estimate with ranges and keep the numbers modest. Count replies, pieces, visits and sales.`,
      example: {
        label: "Worked example (illustrative)",
        text: `40 pitches. 15% reply: 40 \xD7 15% = 6.
50% of those publish: 6 \xD7 50% = 3 pieces.
Each piece sends 300 visitors: 3 \xD7 300 = 900.
3% buy: 900 \xD7 3% = 27 sales.

Plus links and mentions that make you look more credible.`
      },
      state: {
        hl: "cov",
        calc: ["40 \xD7 15% = 6 replies", "6 \xD7 50% = 3 pieces", "3 \xD7 300 = 900 visits", "900 \xD7 3% = 27 sales"],
        counts: true,
        unit: 10,
        flows: [fl(["c", "d"], 3, "visit", [0.4, 1])]
      },
      metrics: { pitch: "40", cov: "3", sales: "27" }
    },
    {
      tag: "PITFALL",
      title: "Do not spam, overclaim or pay in secret",
      body: `Sending one message to hundreds of strangers wastes their time and your reputation. Claiming "the best" or "the first" without proof can get a story pulled and harm trust. Following up once politely is fine; repeated chasing is not.

If you pay for placement, it should be labelled. Rules about this differ by country and platform, so check local law. This is not legal advice.`,
      note: { label: "Pitfall", text: "If a claim is not something you can show a source for, leave it out." },
      state: { hl: "trf", callout: { node: "trf", text: "Earn it, keep it honest" }, flows: [fl(["d"], 2, "visit", [1])] }
    }
  ]
};
var giveaways = {
  slug: "giveaways-and-contests",
  track: "promotion",
  title: "Giveaways & Contests",
  minutes: 8,
  level: "Beginner",
  hook: "A giveaway can fill your list with the right people or with prize hunters. The prize and the entry step decide which.",
  learn: [
    { text: "What a giveaway is for", step: 1 },
    { text: "Why a fitting prize attracts better entrants", step: 2 },
    { text: "How to count cost per relevant lead", step: 3 },
    { text: "How to run it fairly and clearly", step: 4 },
    { text: "What to do with entrants afterwards", step: 5 }
  ],
  metrics: [
    { id: "ent", label: "Entries", icon: "Users" },
    { id: "fit", label: "Relevant leads", icon: "UserCheck" },
    { id: "cpl", label: "Cost per relevant lead", icon: "DollarSign" }
  ],
  scene: giveawayScene,
  cheat: [
    "Choose a prize only your ideal customer wants.",
    "Make the entry step the thing you actually need, such as joining your list.",
    "Cost per relevant lead = total cost \xF7 entrants who fit.",
    "Publish clear rules; legal rules differ by country, so check local law and platform rules.",
    "Follow up with every entrant, not only the winner."
  ],
  steps: [
    {
      tag: "PROBLEM",
      title: "A giveaway is a trade, so decide what you want",
      body: `A giveaway trades a prize for attention and details. Decide the goal first: more email signups, new followers who fit, or photos from customers. One clear goal makes the design easy.

Without a goal you collect a big number that does not help you.`,
      state: { counts: true, unit: 10, flows: [fl(["l1", "l2", "l3", "l4"], 4, "lead", [1, 0.8, 1, 0.5])] },
      metrics: { ent: "0", fit: "0", cpl: "-" }
    },
    {
      tag: "TECHNIQUE",
      title: "Choose a prize your buyer wants and nobody else does",
      body: `A cash prize or a new phone attracts everyone. A prize tied to your product attracts the people you want, even if it brings fewer entries. The best prize is your own product or a bundle that makes sense with it.`,
      example: {
        label: "Before / after",
        text: `Before: win a $500 gadget. Hundreds of entrants who will never buy bottles.
After: win the bottle, a carry case and a year of coffee. Entrants are people who actually drink coffee on the go.`
      },
      note: { label: "Key idea", text: "Ask: would a person who does not need my product still want this prize? If yes, change it." },
      state: { show: ["prize", "entry", "ent"], hl: "prize", flows: [fl(["l1", "l2"], 2, "lead", [1, 0.8])] }
    },
    {
      tag: "EXAMPLE",
      title: "Count cost per relevant lead",
      body: `Entries are not the result. The result is the number of entrants who fit your customer. Compare two designs with the same method.`,
      example: {
        label: "Worked example (illustrative)",
        text: `Generic: prize $500 + ads $80 = $580. 2,000 entries, 5% fit = 100. $580 \xF7 100 = $5.80 per relevant lead.
Fitting: prize $120 + ads $80 = $200. 600 entries, 30% fit = 180. $200 \xF7 180 = $1.11 per relevant lead.`
      },
      state: {
        hl: "ent",
        calc: ["Generic: $580 \xF7 100 = $5.80", "Fitting: $120 + $80 = $200", "600 \xD7 30% = 180 fit", "$200 \xF7 180 = $1.11"],
        counts: true,
        unit: 10,
        flows: [fl(["l2", "l3"], 5, "lead", [0.3, 1])]
      },
      metrics: { ent: "600", fit: "180", cpl: "$1.11" }
    },
    {
      tag: "TECHNIQUE",
      title: "Run it clearly and fairly",
      body: `Write short, plain rules before you start: who may enter, the start and end dates, how entries are counted, how the winner is picked and told, and where the prize is shipped. Use a random method and keep a record.

Rules for contests and prize draws differ by country, and each social platform has its own promotion rules, so check local law and the platform's terms. This is not legal advice.`,
      example: {
        label: "Rules checklist",
        text: `Who can enter and the minimum age.
Dates and time zone.
One entry per person, and what counts as an entry.
Random draw, with a second winner in case the first does not reply.
How you will use entrants' data.`
      },
      note: { label: "Try it", text: "Ask one person who has never seen your plan to read the rules and tell you how to win. If they are unsure, rewrite it." },
      state: { hl: "draw", callout: { node: "draw", text: "Random and recorded" }, flows: [fl(["l3"], 2, "msg", [1])] }
    },
    {
      tag: "PITFALL",
      title: "The win is not the end: follow up",
      body: `Most entrants do not win. If you contact only the winner, you waste most of what you collected. Tell everyone the result, thank them, and send a useful offer they can ignore, such as a first-order discount or a short guide. Make unsubscribing easy.

Avoid entry tricks that spam others, like "tag ten friends" mechanics, and never buy followers or fake entries to inflate the numbers.`,
      example: {
        label: "Worked example (illustrative)",
        text: `180 relevant entrants. 8% buy within 60 days: 180 \xD7 8% = 14.4 orders.
Profit per order: $20. 14.4 \xD7 $20 = $288.
After the $200 cost: $288 \u2212 $200 = $88.`
      },
      state: { hl: "follow", calc: ["180 \xD7 8% = 14.4 orders", "14.4 \xD7 $20 = $288", "$288 \u2212 $200 = $88"], flows: [fl(["l4"], 2, "sale", [0.08])] },
      metrics: { fit: "180", cpl: "$1.11" }
    }
  ]
};
var lessonsC = [content, retargeting, local, creators, community, budgeting, pr, giveaways];

// src/content/lessonsD.ts
var whyVideoScene = {
  id: "whyvideo",
  nodes: [
    { id: "viewer", x: 110, y: 220, label: "Viewer", sub: "lands on the page", icon: "Eye", tone: "blue", crowd: true },
    { id: "show", x: 400, y: 70, label: "Shows it", sub: "sees it work", icon: "Video", tone: "coral" },
    { id: "trust", x: 400, y: 220, label: "Builds trust", sub: "a real face and voice", icon: "Heart", tone: "violet" },
    { id: "fast", x: 400, y: 370, label: "Saves time", sub: "understood in seconds", icon: "Clock", tone: "yellow" },
    { id: "act", x: 690, y: 220, label: "Acts", sub: "clicks, buys", icon: "MousePointerClick", tone: "mint" }
  ],
  links: [
    { id: "v1", from: "viewer", to: "show" },
    { id: "v2", from: "viewer", to: "trust" },
    { id: "v3", from: "viewer", to: "fast" },
    { id: "o1", from: "show", to: "act" },
    { id: "o2", from: "trust", to: "act" },
    { id: "o3", from: "fast", to: "act" }
  ]
};
var whyVideoSells = {
  slug: "why-video-sells",
  track: "script",
  title: "Why Video Sells",
  minutes: 8,
  level: "Beginner",
  hook: "Video does three jobs that a paragraph of text struggles with: it shows, it builds trust and it saves time.",
  learn: [
    { text: "Why text alone loses busy people", step: 1 },
    { text: "The three jobs video does for a sale", step: 2 },
    { text: "How to work out what a video is worth", step: 3 },
    { text: "How to turn a claim into a demonstration", step: 4 },
    { text: "Why video cannot rescue a weak offer", step: 5 }
  ],
  metrics: [
    { id: "visits", label: "Visitors", icon: "Users" },
    { id: "sales", label: "Sales", icon: "ShoppingCart" },
    { id: "rate", label: "Conversion", icon: "Percent" },
    { id: "extra", label: "Extra profit", icon: "DollarSign" }
  ],
  scene: whyVideoScene,
  cheat: [
    "Video does three jobs: show it, build trust, save time.",
    "Show the result instead of describing it.",
    "Value of a video = extra sales \xD7 profit per sale, compared with its cost.",
    "Test one video against none. Never promise a lift.",
    "A weak offer stays weak on camera."
  ],
  steps: [
    {
      tag: "PROBLEM",
      title: "Busy people skim, and text is slow",
      body: `A visitor gives a page a few seconds. A block of text asks them to read, imagine the product, and decide whether to believe you, all at once. Many people will not do that work and will leave.

Video removes some of that work. The viewer can watch the thing happen, hear a human voice and understand the idea without reading a line.`,
      example: {
        label: "Example (illustrative)",
        text: `2,000 visitors reach a product page. 40 of them buy. That is a 2% conversion rate, and 1,960 people leave without buying. Some of them left because they never understood the product in time.`
      },
      state: {
        counts: true,
        unit: 10,
        flows: [fl(["v3", "o3"], 5, "visit", [0.2, 1])],
        labels: { fast: "most skim and leave" }
      },
      metrics: { visits: "2,000", sales: "40", rate: "2%" }
    },
    {
      tag: "TECHNIQUE",
      title: "Three jobs: show, trust, save time",
      body: `A good sales video does three jobs.

- **Show it.** A demonstration proves more than an adjective.
- **Build trust.** A real face, voice and place make a business feel like people.
- **Save time.** Fifteen seconds of picture can carry what takes a page of text.

Pick the job that matters most for your product, and design the first seconds around it.`,
      example: {
        label: "Same message, two ways",
        text: `Text: "Our flask keeps soup hot for hours."

Video line: "Watch this: soup poured at 8 a.m. Same flask, opened at noon. Still steaming."`
      },
      note: { label: "Key idea", text: "Do not say the claim. Show the proof, and keep the claim true." },
      state: {
        hl: "show",
        flows: [fl(["v1", "o1"], 2, "view"), fl(["v2", "o2"], 2, "view"), fl(["v3", "o3"], 2, "view")]
      }
    },
    {
      tag: "EXAMPLE",
      title: "Work out what a video is worth",
      body: `Before you spend money, put a number on the upside. The value of a video is the extra sales it brings, times the profit on each sale, compared with what it cost to make.

These numbers are illustrative. Your real lift could be bigger, smaller or zero, and you only find out by testing.`,
      example: {
        label: "Worked example (illustrative)",
        text: `Without video: 2,000 visitors \xD7 2% = 40 sales.
With video, if conversion reaches 2.6%: 2,000 \xD7 2.6% = 52 sales.
Extra sales: 52 \u2212 40 = 12.
Profit per sale $30: 12 \xD7 $30 = $360 extra for each 2,000 visitors.

If the video cost $600: $600 \xF7 $360 = 1.67, so it pays for itself after about 3,333 visitors (1.67 \xD7 2,000).`
      },
      state: {
        hl: "act",
        calc: ["2,000 \xD7 2.6% = 52 sales", "52 \u2212 40 = 12 extra sales", "12 \xD7 $30 = $360 extra", "$600 \xF7 $360 \xD7 2,000 \u2248 3,333"],
        counts: true,
        unit: 10,
        flows: [fl(["v1", "o1"], 4, "sale", [0.6, 0.35])]
      },
      metrics: { visits: "2,000", sales: "52", rate: "2.6%", extra: "$360" }
    },
    {
      tag: "BEFORE/AFTER",
      title: "Open on the result, not the logo",
      body: `The most common waste is a video that spends its first seconds on a logo and a greeting. The viewer has not yet been given a reason to stay.

Rewrite the opening so the first line shows the outcome or the problem.`,
      example: {
        label: "Opening line, before and after",
        text: `Before (4 seconds of intro): "Hello and welcome to Noon Flask. We are a family company that makes flasks."

After (first 3 seconds): a hand lifts the lid at noon and steam rises. Voice: "Soup made at 8. Still hot at lunch."

The logo can arrive at the end, with the call to action. Noon Flask is a made-up product.`
      },
      note: { label: "Try it", text: "Take one product page you know. Write the one thing you could film in three seconds that proves its main promise." },
      state: { hl: "show", callout: { node: "show", text: "result first, logo last" }, flows: [fl(["v1", "o1"], 3, "view", [0.8, 0.8])] }
    },
    {
      tag: "PITFALL",
      title: "Video cannot rescue a weak offer",
      body: `A video makes a page clearer and more human. It does not make a product wanted, a price fair or a promise true. If the offer is weak, a polished video simply shows more people the weak offer.

- Never film a claim you cannot support.
- Do not promise results to every viewer. If a result is typical only for some people, say so.
- Test: run the page with the video and without it for the same time, and compare the conversion rates.
- Add captions, because some people watch with the sound off.`,
      example: {
        label: "How to read a test (illustrative)",
        text: `Page A (no video): 1,000 visitors, 20 sales = 2.0%.
Page B (video): 1,000 visitors, 26 sales = 2.6%.

A gap this small on so few people may be luck. Keep the test running until you have a few hundred sales, not a few dozen.`
      },
      note: { label: "Pitfall", text: "One good week is not proof. Compare like with like, and over enough time." },
      state: {
        hl: "act",
        callout: { node: "act", text: "test it, do not assume" },
        calc: ["A: 20 \xF7 1,000 = 2.0%", "B: 26 \xF7 1,000 = 2.6%"]
      },
      metrics: { rate: "2.6%" }
    }
  ]
};
var founderScene = {
  id: "founderstory",
  h: 350,
  nodes: [
    { id: "founder", x: 130, y: 95, label: "Founder", sub: "your real story", icon: "User", tone: "blue" },
    { id: "story", x: 400, y: 95, label: "Story", sub: "before, moment, result", icon: "BookOpen", tone: "violet" },
    { id: "video", x: 670, y: 95, label: "Video", sub: "edited honestly", icon: "Clapperboard", tone: "yellow" },
    { id: "customer", x: 130, y: 245, label: "Customer", sub: "real, willing", icon: "Heart", tone: "coral" },
    { id: "consent", x: 400, y: 245, label: "Consent", sub: "in writing", icon: "ClipboardCheck", tone: "mint" },
    { id: "viewer", x: 670, y: 245, label: "Viewer", sub: "decides to trust", icon: "Eye", tone: "blue" }
  ],
  links: [
    { id: "a", from: "founder", to: "story" },
    { id: "b", from: "story", to: "video" },
    { id: "c", from: "customer", to: "consent" },
    { id: "d", from: "consent", to: "video" },
    { id: "e", from: "video", to: "viewer" }
  ]
};
var founderStory = {
  slug: "founder-story-and-testimonials",
  track: "script",
  title: "Founder Story & Testimonials",
  minutes: 10,
  level: "Beginner",
  hook: "People trust people. A true founder story and honest customer words build that trust, and invented ones destroy it.",
  learn: [
    { text: "Why truth and permission come first", step: 1 },
    { text: "The four beats of a founder story", step: 2 },
    { text: "How many customers to ask for the clips you need", step: 3 },
    { text: "How to ask questions that get specific answers", step: 4 },
    { text: "What makes a testimonial dishonest", step: 5 }
  ],
  metrics: [
    { id: "words", label: "Words", icon: "Type" },
    { id: "secs", label: "Seconds", icon: "Clock" },
    { id: "asked", label: "Asked", icon: "Mail" },
    { id: "clips", label: "Usable clips", icon: "Video" }
  ],
  scene: founderScene,
  cheat: [
    "Both formats only work if they are true. Never invent a story or a customer.",
    "Founder story: before, the moment, what you built, who it is for.",
    "Get written consent from every person on camera, and say where the clip will be used.",
    'Ask open questions: "what changed?" gets better answers than "did you like it?"',
    "Plan backwards: clips needed \xF7 yes rate \xF7 usable rate = people to ask."
  ],
  steps: [
    {
      tag: "PROBLEM",
      title: "Strangers trust people before brands",
      body: `A viewer cannot touch your product. A founder who explains why they made it, and customers who describe what changed for them, answer the question "can I believe this?".

That only works while it is true. A founder story is **your** story, told plainly. A testimonial is a **real customer's** words, used with their permission. Invented versions are dishonest, and they can break advertising rules in many countries. This lesson is not legal advice: check the rules where you sell.`,
      note: { label: "Key idea", text: "Truth first, permission second, polish last." },
      state: { hl: "founder", flows: [fl(["a", "b", "e"], 1.5, "msg", [1, 0.9, 0.7]), fl(["c", "d", "e"], 1.5, "msg", [1, 1, 0.8])] }
    },
    {
      tag: "TECHNIQUE",
      title: "Four beats for a founder story",
      body: `Keep it short and human. Four beats are enough.

- **Before:** the situation that bothered you.
- **The moment:** what you tried and what failed, or what you noticed.
- **What you built:** the product, in one sentence.
- **Who it is for:** the person who will recognise themselves.

Use only events that happened. Small, real details are more believable than big dramatic claims.`,
      example: {
        label: "Example script (made-up founder, illustrative)",
        text: `"Two years ago my daughter's lunch came home cold, again. I tried six food flasks. None kept soup warm until noon. So I spent a winter testing lids and linings in my garage. This is the result. It keeps soup warm until lunchtime and it fits a school bag. I made it for parents who are tired of cold lunches. Try it for thirty days, and if it fails, send it back."

Length: 72 words \xF7 2.5 words a second = 28.8 seconds.`
      },
      note: { label: "Try it", text: "Write your own four beats in four sentences first. If one sentence is not true, remove it." },
      state: { hl: "story", calc: ["72 words \xF7 2.5 = 28.8 s", "About 29 seconds"], flows: [fl(["a", "b"], 2, "msg")] },
      metrics: { words: "72", secs: "29" }
    },
    {
      tag: "EXAMPLE",
      title: "Plan backwards for the clips you need",
      body: `Not everyone you ask will say yes, and not every yes will give you a clip with clear sound and a clear point. Work out how many people to ask.

Remember that each customer must agree freely. Do not pressure anyone, and do not hide that a clip may be used in marketing.`,
      example: {
        label: "Worked example (illustrative rates)",
        text: `Goal: 3 usable clips.
About 50% of those who agree give a usable clip: 3 \xF7 50% = 6 people who say yes.
About 40% of those asked say yes: 6 \xF7 40% = 15 people to ask.

Check forwards: 15 \xD7 40% = 6 yes, and 6 \xD7 50% = 3 clips.`
      },
      state: {
        hl: "customer",
        calc: ["3 \xF7 50% = 6 say yes", "6 \xF7 40% = 15 to ask", "Check: 15 \xD7 40% \xD7 50% = 3"],
        counts: true,
        unit: 1,
        flows: [fl(["c", "d"], 3, "msg", [0.4, 0.5])]
      },
      metrics: { asked: "15", clips: "3" }
    },
    {
      tag: "BEFORE/AFTER",
      title: "Ask open questions, keep their words",
      body: `"Great product, love it!" tells the viewer nothing. A specific answer does the work. Ask open questions and let the person answer in their own words.

- What were you using before?
- What was the problem?
- What changed after you started using it?
- Who would you recommend it to?

You may trim for length, but you must never change the meaning or add words they did not say.`,
      example: {
        label: "Illustrative wording only",
        text: `Weak: "Great product, love it!"

Specific, if a real customer said it: "My son's soup was cold by ten every morning. Now it is warm at lunch, and he eats it."

The second one is only usable if a real customer said it, and agreed to its use.`
      },
      state: { hl: "customer", callout: { node: "customer", text: "their words, not yours" }, flows: [fl(["c"], 2, "msg")] }
    },
    {
      tag: "PITFALL",
      title: "Consent in writing, and nothing invented",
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
      note: { label: "Pitfall", text: "One fake testimonial that is found out can cost you every real one." },
      state: { hl: "consent", callout: { node: "consent", text: "no consent, no clip" }, flows: [fl(["d", "e"], 1.5, "msg", [1, 0.9])] }
    }
  ]
};
var lengthScene = {
  id: "lengths",
  h: 350,
  nodes: [
    { id: "cold", x: 130, y: 95, label: "Cold viewers", sub: "never heard of you", icon: "Globe", tone: "blue", crowd: true },
    { id: "warm", x: 130, y: 245, label: "Warm viewers", sub: "already curious", icon: "Eye", tone: "violet" },
    { id: "short", x: 400, y: 95, label: "Short-form", sub: "under 30 seconds", icon: "Zap", tone: "coral" },
    { id: "long", x: 400, y: 245, label: "Long-form", sub: "one to three minutes", icon: "Clapperboard", tone: "yellow" },
    { id: "act", x: 670, y: 170, label: "Next step", sub: "follow, click, buy", icon: "MousePointerClick", tone: "mint" }
  ],
  links: [
    { id: "a", from: "cold", to: "short" },
    { id: "b", from: "warm", to: "long" },
    { id: "c", from: "short", to: "act" },
    { id: "d", from: "long", to: "act" },
    { id: "e", from: "short", to: "long" }
  ]
};
var shortVsLong = {
  slug: "short-form-vs-long-form",
  track: "script",
  title: "Short-form vs Long-form",
  minutes: 9,
  level: "Intermediate",
  hook: "Length is a decision about the viewer, not a preference. Choose it by who is watching and what they already know.",
  learn: [
    { text: "How audience warmth decides length", step: 1 },
    { text: "What a short video must do in its first seconds", step: 2 },
    { text: "What a long video can do that a short one cannot", step: 3 },
    { text: "How to cut one script into several clips", step: 4 },
    { text: "How to fix a long video that loses people early", step: 5 }
  ],
  metrics: [
    { id: "words", label: "Words", icon: "Type" },
    { id: "secs", label: "Seconds", icon: "Clock" },
    { id: "clips", label: "Clips", icon: "Scissors" }
  ],
  scene: lengthScene,
  cheat: [
    "Cold audience: short, one idea, hook in the first 2 to 3 seconds.",
    "Warm audience: long enough to answer questions and show proof.",
    "Seconds = words \xF7 2.5. Plan the length before you write.",
    "One long script can become several short clips, each with its own hook and call to action.",
    "Every length needs a reason to keep watching, not just the short ones."
  ],
  steps: [
    {
      tag: "PROBLEM",
      title: "No length is right for everyone",
      body: `A stranger scrolling past gives you a moment and knows nothing about you. A person who already follows you, or just clicked "learn more", will give you more time and wants more detail.

So the question is not "what is the best length?". It is "who is watching, and what do they already know?".`,
      example: {
        label: "Rule of thumb",
        text: `Cold audience: short, simple, one idea.
Warm audience: longer, with detail and proof.
Both need a reason to keep watching.`
      },
      state: {
        counts: true,
        unit: 10,
        flows: [fl(["a", "c"], 5, "visit", [0.3, 0.3]), fl(["b", "d"], 2, "lead", [0.6, 0.5])]
      }
    },
    {
      tag: "TECHNIQUE",
      title: "Short-form: one idea, fast hook",
      body: `Short videos are built for people who did not choose to watch. So:

- **Hook inside the first 2 to 3 seconds**: a result, a question or a surprising true fact.
- **One idea only.** If you have two, make two videos.
- **Captions on**, because many people watch silently.
- **End on one action**, such as follow, click or save.

Keep the script around 65 to 75 words for 26 to 30 seconds.`,
      example: {
        label: "Check the length",
        text: `75 words \xF7 2.5 words a second = 30 seconds.
A 30-second video needs about 75 words, including the hook and the call to action.`
      },
      note: { label: "Key idea", text: "In a short video, every sentence must earn its seconds." },
      state: { hl: "short", calc: ["75 \xF7 2.5 = 30 s"], flows: [fl(["a", "c"], 4, "view", [0.5, 0.4])] },
      metrics: { words: "75", secs: "30" }
    },
    {
      tag: "TECHNIQUE",
      title: "Long-form: earn the time, then use it",
      body: `Long videos suit people who are already interested and need detail: how it works, who it is for, what it costs, what goes wrong. A simple structure keeps them watching.

- **Promise** in the first 10 seconds: what they will know by the end.
- **Chapters:** three to five parts, each with a clear point.
- **Proof** inside each part, not only at the end.
- **Call to action** at the end, and a short reminder in the middle.

Say what is coming, so viewers can decide to stay.`,
      example: {
        label: "Outline for a 90-second explainer",
        text: `0 to 10 s: "In 90 seconds you will see how to keep soup warm all morning."
10 to 30 s: the problem.
30 to 60 s: how the flask works, shown.
60 to 80 s: a real customer clip, with permission.
80 to 90 s: price, guarantee, link.`
      },
      state: { hl: "long", flows: [fl(["b", "d"], 2, "lead", [0.7, 0.6])] }
    },
    {
      tag: "EXAMPLE",
      title: "One script, three short clips",
      body: `Write the long version once, then cut shorter clips from it. Each clip is its own video, so it needs its own hook and its own call to action. Do not just chop the middle out.

Illustrative numbers below.`,
      example: {
        label: "Worked example (illustrative)",
        text: `Long script: 90 s \xD7 2.5 = 225 words.
Each short clip: 30 s \xD7 2.5 = 75 words.
Add a hook of 8 words and a call to action of 8 words: 75 \u2212 8 \u2212 8 = 59 words of content per clip.
3 clips \xD7 59 = 177 words of content.
Left only in the long version: 225 \u2212 177 = 48 words.`
      },
      state: {
        hl: "short",
        calc: ["90 \xD7 2.5 = 225 words", "75 \u2212 8 \u2212 8 = 59 per clip", "3 \xD7 59 = 177 words reused", "225 \u2212 177 = 48 words left"],
        flows: [fl(["e"], 2, "msg")]
      },
      metrics: { words: "225", secs: "90", clips: "3" }
    },
    {
      tag: "BEFORE/AFTER",
      title: "Fix a long video that loses people early",
      body: `A long video is not slow because it is long. It is slow when the first minute gives no reason to stay. Move the promise and the best proof to the start, and cut the introduction.`,
      example: {
        label: "Before and after (made-up product)",
        text: `Before: "Hi everyone, thanks for joining. Let me start with our company history. We began in a garage..."

After: "By the end you will know if this flask will keep your soup warm until lunch. First, watch it work."

The history can still appear later, as one chapter, for people who want it.`
      },
      note: { label: "Pitfall", text: "Padding to reach a target length makes the whole video worse. Stop when the idea is complete." },
      state: { hl: "long", callout: { node: "long", text: "promise first, history later" }, flows: [fl(["b", "d"], 3, "lead", [0.8, 0.7])] }
    }
  ]
};
var demoScene = {
  id: "demo",
  h: 350,
  nodes: [
    { id: "pain", x: 130, y: 95, label: "The pain", sub: "what they want fixed", icon: "Frown", tone: "coral" },
    { id: "task", x: 400, y: 95, label: "One task", sub: "one job, not a tour", icon: "Target", tone: "blue" },
    { id: "show", x: 670, y: 95, label: "Show it", sub: "a few clear actions", icon: "Play", tone: "violet" },
    { id: "result", x: 670, y: 245, label: "Result", sub: "the finished outcome", icon: "CircleCheck", tone: "mint" },
    { id: "skip", x: 400, y: 245, label: "Leave out", sub: "settings, side features", icon: "X", tone: "yellow" }
  ],
  links: [
    { id: "a", from: "pain", to: "task" },
    { id: "b", from: "task", to: "show" },
    { id: "c", from: "show", to: "result" },
    { id: "d", from: "show", to: "skip" }
  ]
};
var demoScripts = {
  slug: "product-demo-scripts",
  track: "script",
  title: "Product Demo Scripts",
  minutes: 9,
  level: "Intermediate",
  hook: "A demo is not a tour of features. It is one job, done in front of the viewer, from problem to result.",
  learn: [
    { text: "Why a feature tour loses viewers", step: 1 },
    { text: "The shape of a good demo", step: 2 },
    { text: "How to time a 45-second demo", step: 3 },
    { text: "How to rewrite a tour as a job", step: 4 },
    { text: "How to keep a demo honest and clean", step: 5 }
  ],
  metrics: [
    { id: "secs", label: "Seconds", icon: "Clock" },
    { id: "words", label: "Words", icon: "Type" },
    { id: "actions", label: "Actions shown", icon: "MousePointerClick" }
  ],
  scene: demoScene,
  cheat: [
    "Pick one job the viewer wants done, and demo only that.",
    "Show the result first, then the steps, then the result again.",
    "Narrate the benefit, not the button name.",
    "Use real product and clean data. Say so if you sped it up or edited it.",
    "Spoken time = total time \xD7 share spoken, then \xD7 2.5 words a second."
  ],
  steps: [
    {
      tag: "PROBLEM",
      title: "A feature tour is about you, not them",
      body: `The usual demo walks through menus: "here is the dashboard, here are the settings, here is the reports tab". The viewer is waiting for the moment it solves **their** problem, and it never arrives.

A good demo starts from a problem the viewer has and shows how one task gets done. Everything else is left out.`,
      example: {
        label: "Two openings (made-up invoicing app)",
        text: `Tour: "Welcome to TidyBill. On the left you will find the dashboard..."

Job: "Chasing a late invoice takes ten minutes. Watch it take ten seconds."`
      },
      state: { hl: "pain", flows: [fl(["a", "b"], 2, "view", [0.9, 0.5])] }
    },
    {
      tag: "TECHNIQUE",
      title: "The shape of a good demo",
      body: `Use a simple shape.

- **Result preview (about 5 seconds):** show the finished outcome first.
- **The task (3 to 5 actions):** one clear action at a time.
- **Benefit narration:** say what it does for them, not the name of the button.
- **Result and call to action:** show the outcome again, then one next step.

Cut anything the viewer does not need for this one task: settings, onboarding screens, side features.`,
      note: { label: "Key idea", text: 'Narrate the benefit, not the button. "Reminder sent" beats "I click the blue button".' },
      state: { hl: "show", flows: [fl(["b", "c"], 2, "view", [0.9, 0.9]), fl(["c"], 1, "msg")] }
    },
    {
      tag: "EXAMPLE",
      title: "Time a 45-second demo",
      body: `Plan the clock before you write. Screen actions need silent moments, so you cannot fill every second with talking. Assume part of the video is quiet and work out the words that fit.

Illustrative numbers.`,
      example: {
        label: "Worked example (illustrative)",
        text: `Result preview: 5 s.
5 actions \xD7 6 s = 30 s.
Call to action: 10 s.
Total: 5 + 30 + 10 = 45 s.

If the voice is silent for 20% of the time, the voice runs for 45 \xD7 80% = 36 s.
At 2.5 words a second: 36 \xD7 2.5 = 90 words.`
      },
      state: {
        hl: "show",
        calc: ["5 + 5 \xD7 6 + 10 = 45 s", "45 \xD7 80% = 36 s spoken", "36 \xD7 2.5 = 90 words"],
        flows: [fl(["b", "c"], 3, "view")]
      },
      metrics: { secs: "45", words: "90", actions: "5" }
    },
    {
      tag: "BEFORE/AFTER",
      title: "Rewrite the tour as a job",
      body: `Take a tour script and turn each feature into a step of one task. Anything that does not serve the task goes.`,
      example: {
        label: "Script excerpt (made-up app, illustrative)",
        text: `Before: "Here is the clients tab. This is the filters menu. Here you can sort by date. This is the template editor."

After: "Late payment? Open the client, tap Remind. The message is already written. Send. Done: the client has it in seconds, and you did not type a word."

Before: 4 features named, no result. After: 1 job, 3 actions, 1 clear result.`
      },
      note: { label: "Try it", text: "List five features of your product. Circle the one that solves a pain the viewer already has. Demo that one." },
      state: { hl: "skip", callout: { node: "skip", text: "cut what is not the job" }, flows: [fl(["c"], 2, "view"), fl(["d"], 1, "msg", [0.2])] }
    },
    {
      tag: "PITFALL",
      title: "Keep the demo honest and clean",
      body: `A demo is a promise about what the product does. Keep it true.

- Show the real product, not a mock-up that does things it cannot do.
- If you sped up a slow step or cut a wait, say so on screen, for example "sped up".
- Do not show results that need special setup unless you say what the setup is.
- Clean the screen before recording: close personal tabs, hide notifications, and use fake or consented data, never real customer names, emails or amounts.
- Zoom in on what matters and slow the cursor so people can follow it.`,
      note: { label: "Pitfall", text: "Real customer data on screen is a privacy problem, and it cannot be taken back once published." },
      state: { hl: "result", callout: { node: "result", text: "true, clean, clear" }, flows: [fl(["c"], 2, "view")] }
    }
  ]
};
var reviewScene = chain5("review", [
  ["hook", "Hook", "first 3 seconds", "Zap"],
  ["idea", "One idea", "one promise", "Target"],
  ["truth", "True claims", "proof and consent", "ClipboardCheck"],
  ["action", "One action", "one next step", "MousePointerClick"],
  ["read", "Read aloud", "length and ear", "Clock"]
]);
var reviewChecklist = {
  slug: "script-review-checklist",
  track: "script",
  title: "Script Review Checklist",
  minutes: 8,
  level: "Beginner",
  hook: "A script is cheapest to fix on paper. Run eight checks before anyone picks up a camera.",
  learn: [
    { text: "Why reviewing before the shoot saves money", step: 1 },
    { text: "How to check the length by counting words", step: 2 },
    { text: "How to check every claim and permission", step: 3 },
    { text: "What a marked-up script looks like", step: 4 },
    { text: "How to get an honest outside read", step: 5 }
  ],
  metrics: [
    { id: "words", label: "Words", icon: "Type" },
    { id: "secs", label: "Seconds", icon: "Clock" },
    { id: "passed", label: "Checks passed", icon: "CircleCheck" },
    { id: "cost", label: "Reshoot cost", icon: "DollarSign" }
  ],
  scene: reviewScene,
  cheat: [
    "Hook in 3 seconds, one idea, one action.",
    "Length check: words \xF7 2.5 = seconds. Cut words, not speed.",
    "Every claim must be true and provable. Every person, song and place needs permission.",
    "Make sure it works with the sound off.",
    "Ask someone fresh to repeat your offer in one sentence."
  ],
  steps: [
    {
      tag: "PROBLEM",
      title: "Mistakes cost more the later you find them",
      body: `A wrong line on paper takes a minute to change. The same wrong line found after filming can mean a second shoot day.

Review the script with a fixed checklist while changes are still cheap.`,
      example: {
        label: "Worked example (illustrative costs)",
        text: `Reshoot: 2 people \xD7 4 hours \xD7 $30 an hour = $240.
Plus $60 for a location: $240 + $60 = $300.
Fixing the line on paper: about 15 minutes.`
      },
      state: {
        hl: "hook",
        calc: ["2 \xD7 4 h \xD7 $30 = $240", "$240 + $60 = $300 reshoot"],
        flows: [fl(["a", "b", "c", "d"], 3, "msg", [0.9, 0.8, 0.8, 0.8])]
      },
      metrics: { cost: "$300" }
    },
    {
      tag: "TECHNIQUE",
      title: "The eight checks",
      body: `Go through these in order. Tick or fix each one.

- **1. Hook:** does the first line show a result or a problem, within 3 seconds?
- **2. One idea:** can you state the video's promise in one sentence?
- **3. Length:** does word count \xF7 2.5 fit the time you planned?
- **4. Claims:** is every claim true, and can you prove it?
- **5. Permission:** do you have consent for every person, song, logo and location?
- **6. One action:** is there a single, clear next step?
- **7. Sound off:** does it make sense with captions and pictures only?
- **8. Read aloud:** can you say every line without tripping?`,
      state: { hl: "idea", flows: [fl(["a", "b"], 2, "msg")] },
      metrics: { passed: "0 of 8" }
    },
    {
      tag: "EXAMPLE",
      title: "Check the length by counting",
      body: `Count the words, divide by 2.5, and compare with your time. If it is over, cut words. Do not ask the speaker to talk faster, because that hurts clarity.

Illustrative numbers.`,
      example: {
        label: "Worked example (illustrative)",
        text: `Draft: 88 words.
88 \xF7 2.5 = 35.2 seconds.
Target: 30 seconds. Over by 5.2 seconds.
Words to cut: 5.2 \xD7 2.5 = 13.
88 \u2212 13 = 75 words, and 75 \xF7 2.5 = 30 seconds.`
      },
      note: { label: "Key idea", text: "Cut the introduction and the second example first. Keep the hook, the proof and the action." },
      state: { hl: "read", calc: ["88 \xF7 2.5 = 35.2 s", "35.2 \u2212 30 = 5.2 s over", "5.2 \xD7 2.5 = 13 words to cut", "88 \u2212 13 = 75 words = 30 s"], flows: [fl(["d"], 2, "msg")] },
      metrics: { words: "75", secs: "30", passed: "3 of 8" }
    },
    {
      tag: "BEFORE/AFTER",
      title: "Mark up the claims and the action",
      body: `Check four and five by underlining every claim and every person, song or place. For each, write where the proof or the permission is. If you cannot, change the line.`,
      example: {
        label: "Made-up lines, illustrative",
        text: `Before: "The best flask in the world. Everyone loves it. Buy now, or call, or visit the shop, or follow us!"

After: "Keeps soup warm until noon in our test (see the test clip). Try it for 30 days. Tap the link below."

Fixed: an unprovable "best", an unsupported "everyone", and four actions turned into one. If the test result is not documented, remove the line.`
      },
      state: { hl: "truth", callout: { node: "truth", text: "no proof, no claim" }, flows: [fl(["c", "d"], 2, "msg", [1, 0.9])] },
      metrics: { passed: "6 of 8" }
    },
    {
      tag: "PITFALL",
      title: "You cannot review your own script alone",
      body: `You know what you meant, so you read it that way. Give the script to someone who has not seen it, and ask two things:

- "In one sentence, what is this video offering?"
- "Where did you stop paying attention?"

If their sentence does not match yours, the script is not clear yet. Fix the script, not the viewer.

Then run all eight checks again after every big change. A script is ready when it passes them all.`,
      note: { label: "Try it", text: "Read the script aloud to one person, then ask them to repeat your offer. Do this before you book a single hour of crew time." },
      state: { hl: "read", callout: { node: "read", text: "fresh eyes, then shoot" }, flows: [fl(["a", "b", "c", "d"], 3, "msg")] },
      metrics: { passed: "8 of 8" }
    }
  ]
};
var gearScene = chain5(
  "gear",
  [
    ["sound", "Sound", "buy first", "Megaphone"],
    ["light", "Light", "buy second", "Sun"],
    ["stable", "Stability", "buy third", "Pause"],
    ["cam", "Camera", "last, use your phone", "Camera"],
    ["kit", "Your kit", "add up the cost", "DollarSign"]
  ],
  false
);
var gearBudget = {
  slug: "gear-on-a-budget",
  track: "production",
  title: "Gear on a Budget",
  minutes: 10,
  level: "Beginner",
  hook: "Spend in this order: sound, light, stability, then camera. A phone with a good mic beats a good camera with a bad one.",
  learn: [
    { text: "Why the camera comes last", step: 1 },
    { text: "The spending order and the reason for each", step: 2 },
    { text: "How to add up a starter kit", step: 3 },
    { text: "When to rent and when to buy", step: 4 },
    { text: "What to do with money left over", step: 5 }
  ],
  metrics: [
    { id: "kit", label: "Kit cost", icon: "DollarSign" },
    { id: "share", label: "Sound share", icon: "Percent" },
    { id: "days", label: "Break-even days", icon: "Clock" },
    { id: "left", label: "Left over", icon: "Scale" }
  ],
  scene: gearScene,
  cheat: [
    "Order: sound, light, stability, then camera.",
    "Use the phone you already own as the camera.",
    "Add up the whole kit before you buy any of it.",
    "Break-even days = price to buy \xF7 rental price per day.",
    "Test gear for a week before the return period ends."
  ],
  steps: [
    {
      tag: "PROBLEM",
      title: "Most people spend on the wrong thing first",
      body: `The camera is the exciting purchase, so people buy it first and run out of money for everything else. But most viewers forgive a slightly soft picture. They do not forgive sound that is hard to hear or a face lost in shadow.

Gear is a means to a clear message. Spend where viewers notice most.`,
      note: { label: "Key idea", text: "Viewers will watch a plain picture with clear sound. They will leave a great picture with bad sound." },
      state: { hl: "cam", flows: [fl(["a", "b", "c", "d"], 2, "cash", [1, 1, 1, 1])] }
    },
    {
      tag: "TECHNIQUE",
      title: "The order: sound, light, stability, camera",
      body: `Spend in this order, and stop when the video is good enough.

- **1. Sound:** a clip-on or close microphone. Clear voice is the base of every video.
- **2. Light:** daylight from a window, then one inexpensive lamp, so the face is clearly lit.
- **3. Stability:** a tripod or a fixed phone mount. Shaky footage looks unprofessional.
- **4. Camera:** a recent phone is already enough for web and social video. Upgrade later, once the first three are solved.`,
      example: {
        label: "Why this order",
        text: `Sound: bad audio makes people leave.
Light: it makes any camera look better.
Stability: it costs little and removes a visible flaw.
Camera: the smallest visible gain for the biggest cost.`
      },
      state: { hl: "sound", flows: [fl(["a", "b", "c"], 2, "msg")] }
    },
    {
      tag: "EXAMPLE",
      title: "Add up a starter kit",
      body: `Write the whole kit down with a price for every item, then add it up before you buy anything. The prices below are illustrative: check what things cost where you live, and buy used where it is safe.`,
      example: {
        label: "Worked example (illustrative prices)",
        text: `Clip-on microphone: $30
LED lamp: $45
Tripod: $25
Phone mount: $10
White foam board for reflecting light: $8
Camera: your phone, $0

$30 + $45 = $75
$75 + $25 = $100
$100 + $10 = $110
$110 + $8 = $118 total.

Sound share: $30 \xF7 $118 = 0.254, about 25%.`
      },
      state: {
        hl: "kit",
        calc: ["30 + 45 + 25 + 10 + 8 = $118", "Sound: 30 \xF7 118 = 25%", "Camera: phone = $0"],
        flows: [fl(["a", "b", "c", "d"], 2, "cash")]
      },
      metrics: { kit: "$118", share: "25%" }
    },
    {
      tag: "TECHNIQUE",
      title: "Rent or buy? Find the break-even",
      body: `Gear you use rarely is cheaper to rent. Gear you use often is cheaper to buy. Divide the price to buy by the price to rent for one day to find the break-even number of days.

Also check what the rental includes: a deposit, insurance, delivery, and late fees. And rent from a reputable shop, test the item on the first day, and keep the receipt.`,
      example: {
        label: "Worked example (illustrative)",
        text: `A lens: $360 to buy, $45 to rent for a day.
$360 \xF7 $45 = 8 days.

Shoot 2 days a year: rent for 2 \xD7 $45 = $90.
Shoot 10 days a year: buying wins, because 10 days of rent would cost $450.

Buying may also keep some resale value, which makes buying look even better.`
      },
      note: { label: "Try it", text: "Before any purchase over $100, count how many days you will really use it this year." },
      state: { hl: "cam", calc: ["$360 \xF7 $45 = 8 days", "2 days: rent $90", "10 days: rent $450, buy $360"], flows: [fl(["d"], 2, "cash")] },
      metrics: { days: "8" }
    },
    {
      tag: "CASE",
      title: "A $150 budget, step by step",
      body: `You have $150. The kit above costs $118. Do not spend the rest at once. First shoot with the kit, then note what actually held the video back.

A phone drains its battery and fills its storage fast, so basic backups are a sensible use of the remainder.`,
      example: {
        label: "Worked example (illustrative)",
        text: `Budget $150 \u2212 kit $118 = $32 left.
A power bank $18 + a spare cable $14 = $32.

Or keep the $32 and spend it on the first problem you notice, such as a better light stand.`
      },
      note: { label: "Pitfall", text: "Buying gear before the script is written. The script tells you which shots you need, so it tells you what to buy." },
      state: { hl: "kit", calc: ["150 \u2212 118 = $32 left", "18 + 14 = $32"], flows: [fl(["d"], 2, "cash")] },
      metrics: { kit: "$118", left: "$32" }
    }
  ]
};
var soundScene = {
  id: "sound",
  h: 350,
  nodes: [
    { id: "voice", x: 130, y: 95, label: "Voice", sub: "the speaker", icon: "User", tone: "blue" },
    { id: "noise", x: 130, y: 245, label: "Noise", sub: "room, wind, hum", icon: "TriangleAlert", tone: "coral" },
    { id: "mic", x: 400, y: 170, label: "Microphone", sub: "closer is cleaner", icon: "Megaphone", tone: "yellow" },
    { id: "rec", x: 670, y: 95, label: "Recorder", sub: "watch the level", icon: "Video", tone: "violet" },
    { id: "check", x: 670, y: 245, label: "Test", sub: "listen on headphones", icon: "ClipboardCheck", tone: "mint" }
  ],
  links: [
    { id: "a", from: "voice", to: "mic" },
    { id: "b", from: "noise", to: "mic" },
    { id: "c", from: "mic", to: "rec" },
    { id: "d", from: "rec", to: "check" }
  ]
};
var soundBasics = {
  slug: "sound-basics",
  track: "production",
  title: "Sound",
  minutes: 10,
  level: "Beginner",
  hook: "Clear sound comes from three habits: get the mic close, quiet the room, and set the level with headroom.",
  learn: [
    { text: "Why sound decides whether people keep watching", step: 1 },
    { text: "How mic distance changes the clarity of a voice", step: 2 },
    { text: "How to deal with room noise, echo and wind", step: 3 },
    { text: "How to set a recording level that does not distort", step: 4 },
    { text: "The pre-roll checklist to run every time", step: 5 }
  ],
  metrics: [
    { id: "dist", label: "Mic distance", icon: "Search" },
    { id: "gain", label: "Voice vs noise", icon: "Zap" },
    { id: "peak", label: "Peak level", icon: "Percent" }
  ],
  scene: soundScene,
  cheat: [
    "Halve the mic distance and the voice gets about twice as strong at the mic, about 6 dB.",
    "Fix noise at the source: switch it off, move away, add soft things.",
    "Record 10 seconds of silence (room tone) for the edit.",
    "Set levels so loud peaks stay well below the top. Distortion cannot be repaired.",
    "Always do a test recording and listen on headphones before the real take."
  ],
  steps: [
    {
      tag: "PROBLEM",
      title: "Bad sound is the fastest way to lose a viewer",
      body: `People will put up with a plain picture. They are far less patient with a voice that is faint, echoey, buzzing or crackling. It is tiring to listen to, and it makes the speaker seem less credible.

The good news is that clear sound is mostly about habits, not money. Most sound problems can be prevented before you press record, and few of them can be fixed afterwards.`,
      note: { label: "Key idea", text: "Prevent it while recording. Software can reduce some noise, but it cannot restore a voice that was never captured clearly." },
      state: { hl: "mic", flows: [fl(["a", "c"], 2, "msg", [1, 0.9]), fl(["b"], 2, "lead", [0.8])] }
    },
    {
      tag: "EXAMPLE",
      title: "Distance: closer is clearer",
      body: `The voice gets weaker with distance, while the noise of the room is much the same wherever the mic is. So the closer the mic is to the mouth, the more of the recording is voice and the less is room.

As a rule of thumb in open space, each time you **halve** the distance, the voice at the mic gets about **twice as strong** (about 6 dB louder). Indoors, echoes make this less exact, but the direction is the same. A clip-on mic is usually placed on the chest, roughly a hand-span or two below the chin.`,
      example: {
        label: "Worked example (rule of thumb, approximate)",
        text: `Mic 60 cm from the mouth, moved to 30 cm: half the distance.
Voice at the mic: about 2 times stronger (about +6 dB).
Room noise at the mic: about the same.
So the voice stands out by about 6 dB more over the noise.

Move to 15 cm (halved again): about 4 times the original voice strength, about +12 dB.`
      },
      note: { label: "Try it", text: "Record the same sentence at arm's length, then at a hand-span. Listen to both on headphones." },
      state: {
        hl: "mic",
        calc: ["60 cm to 30 cm: half the distance", "Voice about 2x stronger (+6 dB)", "Room noise about the same", "15 cm: about 4x (+12 dB)"],
        flows: [fl(["a", "c"], 3, "msg")],
        labels: { mic: "30 cm: clear" }
      },
      metrics: { dist: "60 to 30 cm", gain: "+6 dB" }
    },
    {
      tag: "BEFORE/AFTER",
      title: "Room noise, echo and wind",
      body: `Listen to the room with headphones before you record. You will hear fridges, fans, air conditioning, traffic and computers that your ears had ignored.

- **Turn off** what you can: fans, fridge hum if practical, notifications, and put phones on silent.
- **Reduce echo:** bare walls and floors bounce sound. Rugs, curtains, sofas, bookshelves and blankets absorb it.
- **Record room tone:** 10 seconds of silence in the same room, useful to smooth gaps in the edit.
- **Outdoors, deal with wind:** use a windscreen (a foam or furry cover) on the mic, shelter it with your body or a wall, and keep it close to the mouth.`,
      example: {
        label: "Before and after (illustrative)",
        text: `Before: phone on a tripod 2 metres away, in a bare kitchen, fridge running, window open.

After: clip-on mic at the chest, a rug and curtains in a quiet room, fridge and fan off, window closed, 10 seconds of room tone recorded.

Same speaker, same words, much clearer voice.`
      },
      state: { hl: "noise", callout: { node: "noise", text: "quiet it at the source" }, flows: [fl(["b"], 2, "lead", [0.5]), fl(["a", "c"], 2, "msg")] }
    },
    {
      tag: "EXAMPLE",
      title: "Levels: leave headroom",
      body: `Every recorder has a meter. The top of the meter is the limit. If the sound goes past it, it **clips**: it becomes harsh and distorted, and nobody can repair that. If the level is too low, you have to boost it later, and that boosts the noise too.

So aim for peaks that sit high in the meter, but clearly below the top. Many people use a peak range of about -12 to -6 dB on a digital meter, where 0 dB is the top. Check what your own recorder shows. Do a test at the loudest you will speak, because people usually get louder when they laugh, are excited, or do the real take.`,
      example: {
        label: "Worked example (illustrative)",
        text: `Test peak -9 dB. The real take is 6 dB louder at one moment: -9 + 6 = -3 dB. Still under 0, so it is clean.

Test peak -3 dB. The same 6 dB jump: -3 + 6 = +3 dB. Over the top, so it clips.

The room to spare under 0 dB is called headroom. Here, 9 dB of headroom is safe, and 3 dB is not.`
      },
      state: {
        hl: "rec",
        meters: { rec: 0.6 },
        calc: ["-9 + 6 = -3 dB: clean", "-3 + 6 = +3 dB: clipped", "Keep peaks about -12 to -6 dB"],
        flows: [fl(["c"], 3, "msg")],
        labels: { rec: "peaks around -9 dB" }
      },
      metrics: { peak: "-9 dB" }
    },
    {
      tag: "TECHNIQUE",
      title: "The pre-roll checklist",
      body: `Run this before every take. It takes about a minute and it saves reshoots.

- **Power:** fresh batteries in the mic and recorder.
- **Input:** the right microphone is selected as the input, and the cable is fully plugged in.
- **Placement:** mic close to the mouth, not rubbing on clothes or jewellery.
- **Silence:** phones on silent, fans and appliances off, windows closed.
- **Level test:** speak at full energy, check the meter, leave headroom.
- **Headphones:** listen to the test recording. Do you hear hum, echo, rustling?
- **Room tone:** record 10 seconds of silence.
- **First take check:** play back the first few seconds of the first take before continuing.`,
      note: { label: "Pitfall", text: 'Not listening. A recorder can show "recording" while capturing the wrong mic, or nothing at all.' },
      state: { hl: "check", callout: { node: "check", text: "listen before you commit" }, flows: [fl(["c", "d"], 2, "msg")] }
    }
  ]
};
var lessonsD = [
  whyVideoSells,
  founderStory,
  shortVsLong,
  demoScripts,
  reviewChecklist,
  gearBudget,
  soundBasics
];

// src/content/lessonsE.ts
var nonActorScene = {
  id: "non-actors",
  h: 350,
  nodes: [
    { id: "nerves", x: 140, y: 95, label: "Nervous person", sub: "freezes on camera", icon: "Frown", tone: "coral", crowd: true },
    { id: "ease", x: 400, y: 95, label: "Put at ease", sub: "talk first", icon: "Heart", tone: "mint" },
    { id: "task", x: 660, y: 95, label: "Real task", sub: "not lines", icon: "Target", tone: "yellow" },
    { id: "takes", x: 660, y: 245, label: "Few takes", sub: "one note each", icon: "Repeat", tone: "violet" },
    { id: "keep", x: 400, y: 245, label: "Keep it", sub: "the true moment", icon: "CircleCheck", tone: "blue" }
  ],
  links: [
    { id: "a", from: "nerves", to: "ease" },
    { id: "b", from: "ease", to: "task" },
    { id: "c", from: "task", to: "takes" },
    { id: "d", from: "takes", to: "keep" }
  ]
};
var finishScene = chain5("finishing", [
  ["cut", "Locked cut", "picture done", "Scissors"],
  ["cap", "Captions", "read in time", "Type"],
  ["thumb", "Thumbnail", "small and clear", "Eye"],
  ["exp", "Export", "right specs", "Play"],
  ["check", "Final check", "watch it all", "CircleCheck"]
]);
var conceptScene = {
  id: "concept",
  nodes: [
    { id: "brief", x: 110, y: 220, label: "Brief", sub: "goal, audience, limits", icon: "FileText", tone: "yellow" },
    { id: "ca", x: 400, y: 90, label: "Concept A", sub: "behind the counter", icon: "Lightbulb", tone: "blue" },
    { id: "cb", x: 400, y: 220, label: "Concept B", sub: "one bike, one day", icon: "Lightbulb", tone: "violet" },
    { id: "cc", x: 400, y: 350, label: "Concept C", sub: "the bike chase", icon: "Lightbulb", tone: "coral" },
    { id: "pick", x: 690, y: 220, label: "Chosen idea", sub: "signed off", icon: "CircleCheck", tone: "mint" }
  ],
  links: [
    { id: "l1", from: "brief", to: "ca" },
    { id: "l2", from: "brief", to: "cb" },
    { id: "l3", from: "brief", to: "cc" },
    { id: "l4", from: "ca", to: "pick" },
    { id: "l5", from: "cb", to: "pick" },
    { id: "l6", from: "cc", to: "pick" }
  ]
};
var multiDayScene = chain5(
  "multi-day",
  [
    ["d1", "Day 1", "studio", "Sun"],
    ["move", "Company move", "studio to location", "Map"],
    ["d2", "Day 2", "the move day", "Sun"],
    ["rest", "Turnaround", "rest between days", "Moon"],
    ["d3", "Day 3", "location", "Clock"]
  ],
  false
);
var castScene = {
  id: "casting",
  h: 350,
  nodes: [
    { id: "role", x: 140, y: 95, label: "Role profile", sub: "who we need", icon: "ClipboardList", tone: "blue", crowd: true },
    { id: "tape", x: 400, y: 95, label: "Self-tapes", sub: "short auditions", icon: "Video", tone: "violet" },
    { id: "offer", x: 660, y: 95, label: "Offer", sub: "role, fee, terms", icon: "Handshake", tone: "yellow" },
    { id: "release", x: 270, y: 245, label: "Signed release", sub: "before the shoot", icon: "FileText", tone: "coral" },
    { id: "shoot", x: 530, y: 245, label: "Shoot", sub: "cleared on set", icon: "Clapperboard", tone: "mint" }
  ],
  links: [
    { id: "a", from: "role", to: "tape" },
    { id: "b", from: "tape", to: "offer" },
    { id: "c", from: "offer", to: "release" },
    { id: "d", from: "release", to: "shoot" }
  ]
};
var nonActors = {
  slug: "directing-non-actors",
  track: "production",
  title: "Directing Non-actors",
  minutes: 9,
  level: "Beginner",
  hook: "Customers, staff and friends can look natural on camera if you direct the situation, not the performance.",
  learn: [
    { text: "Why real people freeze on camera", step: 1 },
    { text: "How to put someone at ease before you roll", step: 2 },
    { text: "How to give tasks instead of lines", step: 3 },
    { text: "How to plan takes and a session", step: 4 },
    { text: "How to give notes without making it worse", step: 5 }
  ],
  metrics: [
    { id: "lines", label: "Lines", icon: "ClipboardList" },
    { id: "takes", label: "Takes", icon: "Repeat" },
    { id: "mins", label: "Minutes", icon: "Clock" }
  ],
  scene: nonActorScene,
  cheat: [
    "Talk for ten minutes before you roll. Show the shot, explain the plan.",
    "Give a task or a question, not a line to recite.",
    "Plan the session: lines \xD7 takes \xD7 minutes per take, plus spare time.",
    "One note per take, and say what was good first."
  ],
  steps: [
    {
      tag: "PROBLEM",
      title: "Non-actors are not bad actors, they are nervous",
      body: `A camera, a crew watching and a script to remember are a lot at once. Most people react by going stiff, speaking too fast, or reciting words in a voice they never use in real life.

Your job is not to teach acting. It is to **make the situation feel normal** so the person behaves the way they do on an ordinary day.`,
      example: {
        label: "Example (illustrative)",
        text: `You film the owner of a bike shop for a 90-minute session. In the first take she reads her line from memory and sounds like an announcer. In the fourth take, after a chat about her favourite repair, she says almost the same thing in her own words, and it is the one you use.`
      },
      note: { label: "Key idea", text: "Direct the situation and the task. The performance follows." },
      state: { hl: "nerves", counts: true, unit: 1, flows: [fl(["a"], 2, "view", [0.8])] }
    },
    {
      tag: "TECHNIQUE",
      title: "Put them at ease before you roll",
      body: `Ten minutes of calm work before the first take pays back all day.

- Talk about something other than the shoot first: their work, their day.
- Show them the frame on the monitor so the camera is not a mystery.
- Tell them the plan: how many questions, how long, that you will do each one several times.
- Let **one person** give directions. Four voices make anyone tense.
- Keep the crew small and quiet, and tell them to look at the person, not at their phones.`,
      example: {
        label: "What to say",
        text: `"There is no wrong answer. We will do each one a few times, and I will only use the best. If you stumble, just stop and start the sentence again, and we will carry on."`
      },
      state: { hl: "ease", flows: [fl(["a"], 2, "msg"), fl(["b"], 1, "msg")] }
    },
    {
      tag: "BEFORE/AFTER",
      title: "Give tasks and questions, not lines",
      body: `A memorised line has no thought behind it. A question makes the person think, and thinking looks natural. If you need an exact phrase, get it by asking, then edit or ask again.

Notes work the same way: replace a feeling ("be more natural") with something the person can actually do.`,
      example: {
        label: "Before and after",
        text: `Before: "Say: Our workshop fixes any bike in 24 hours."
After: "Tell me about the last bike that came in looking hopeless. What did you do?"

Before note: "Be more relaxed."
After note: "Say it to Sam, as if you were telling a friend a secret."`
      },
      note: { label: "Try it", text: "Rewrite two of your lines as questions, and keep the answers you like in the edit." },
      state: { hl: "task", flows: [fl(["b"], 2, "msg"), fl(["c"], 1.2, "lead")] }
    },
    {
      tag: "EXAMPLE",
      title: "Plan the session with simple arithmetic",
      body: `Non-actors improve over the first few takes, then often tire. Plan a small number of takes per line and leave spare time for resets, water breaks and the one moment you did not expect.`,
      example: {
        label: "Worked example (illustrative)",
        text: `Session length: 90 minutes.
12 lines \xD7 3 takes = 36 takes.
Each take with reset and a note about 2 minutes: 36 \xD7 2 = 72 minutes.
90 \u2212 72 = 18 minutes spare.

If the person needs 4 takes per line, 12 \xD7 4 \xD7 2 = 96 minutes, which is over the session. Cut two lines or book longer.`
      },
      state: {
        hl: "takes",
        calc: ["12 lines \xD7 3 takes = 36 takes", "36 \xD7 2 min = 72 min", "90 \u2212 72 = 18 min spare"],
        counts: true,
        unit: 1,
        flows: [fl(["c"], 3, "view", [0.9]), fl(["d"], 1.5, "sale")]
      },
      metrics: { lines: "12", takes: "36", mins: "72" }
    },
    {
      tag: "PITFALL",
      title: "Too many notes, too many takes",
      body: `The common mistake is to stack notes ("slower, look up, smile, and say it louder") until the person thinks about everything and does nothing naturally.

- Give **one note per take**, and say what was good first.
- Keep rolling after the line. The relieved smile or the laugh after "cut" is often the best moment.
- Record clean sound on every take, since the voice is half of the performance.
- Do not wait until the end to ask for permission: have the release signed before you start (see the casting and releases lesson).`,
      note: { label: "Pitfall", text: "If take six is worse than take three, stop, take a short break, and go back to the plan." },
      state: { hl: "keep", callout: { node: "keep", text: "Keep the true moment" }, flows: [fl(["d"], 2, "sale")] }
    }
  ]
};
var captions = {
  slug: "captions-thumbnails-export",
  track: "production",
  title: "Captions, Thumbnails & Export",
  minutes: 9,
  level: "Beginner",
  hook: "A good edit can still lose people at the last mile: unreadable captions, a weak thumbnail, or a file the platform rejects.",
  learn: [
    { text: "Why captions and thumbnails matter", step: 1 },
    { text: "How to time and break captions", step: 2 },
    { text: "What makes a caption easy to read", step: 3 },
    { text: "How to design a thumbnail that works small", step: 4 },
    { text: "How to check delivery specs and file size", step: 5 }
  ],
  metrics: [
    { id: "caps", label: "Captions", icon: "Type" },
    { id: "secs", label: "Seconds each", icon: "Clock" },
    { id: "size", label: "File size", icon: "FileText" }
  ],
  scene: finishScene,
  cheat: [
    "Captions: short chunks, two lines at most, break at natural phrases.",
    "Time check: characters \xF7 seconds on screen should stay readable.",
    "Thumbnail: one subject, big contrast, few words, test it small.",
    "File size = bitrate \xD7 seconds \xF7 8. Read the platform guide before export."
  ],
  steps: [
    {
      tag: "PROBLEM",
      title: "The last mile decides who understands and who clicks",
      body: `Many people watch with the sound off, in a public place or in a second language. Captions let them follow the video, and they also make it accessible to viewers who are deaf or hard of hearing. A thumbnail is the promise people see before they watch. An export is the file the platform will actually play.

Treat all three as part of the edit, not as chores after it. Do them from a **locked cut**: captions timed to a picture that still changes need to be redone.`,
      note: { label: "Key idea", text: "Lock the picture first, then captions, then thumbnail, then export." },
      state: { hl: "cut", flows: [fl(["a"], 2, "view")] }
    },
    {
      tag: "TECHNIQUE",
      title: "Caption in short, timed chunks",
      body: `Start from the final script or a transcript, then fix mistakes by ear. Split the text into chunks a viewer can read at a glance, and give each one enough time on screen.

- Keep to two lines at most, and break at natural phrases, not in the middle of a name or a verb phrase.
- Aim for short chunks of about five words in fast speech.
- Use a caption file such as SRT when the platform supports it, or burned-in captions when it does not.
- Check the platform's own style guide for line length and reading speed.`,
      example: {
        label: "Worked example (illustrative)",
        text: `A 30-second ad has about 70 spoken words.
70 words \xF7 5 words per caption = 14 captions.
30 s \xF7 14 = 2.1 seconds on screen for each caption on average.

A caption of 5 words is about 29 characters: 29 \xF7 2.1 is roughly 14 characters per second, comfortable to read.`
      },
      state: {
        hl: "cap",
        calc: ["70 words \xF7 5 = 14 captions", "30 s \xF7 14 = 2.1 s each", "29 characters \xF7 2.1 s \u2248 14 per second"],
        flows: [fl(["a"], 2, "msg"), fl(["b"], 1.5, "msg")]
      },
      metrics: { caps: "14", secs: "2.1 s" }
    },
    {
      tag: "BEFORE/AFTER",
      title: "Break captions where people breathe",
      body: `Where you split a caption changes how fast it reads. Break at the pause in the sentence, keep the two lines balanced, and do not hold a caption after the speaker has moved on.`,
      example: {
        label: "Before and after",
        text: `Before (one long line, 78 characters):
So what we actually wanted to do with this whole project was to make something

After (two captions):
"We wanted to make something" (27 characters)
"that people could use on day one" (32 characters)

Each new caption appears as the speaker says it.`
      },
      note: { label: "Try it", text: "Mute your video and watch it once. If you cannot follow it, the captions are not ready." },
      state: { hl: "cap", callout: { node: "cap", text: "Break at the pause" }, flows: [fl(["b"], 2, "msg")] }
    },
    {
      tag: "TECHNIQUE",
      title: "A thumbnail has to work very small",
      body: `Most thumbnails are seen at a tiny size next to many others. Design for that.

- One clear subject: a face, a hand, an object. Not a collage.
- Strong contrast between subject and background.
- Three or four words of text at most, large enough to read at a small size.
- Show something the video really delivers. A misleading thumbnail brings quick clicks and quick exits.
- Pick a sharp frame from the shoot, or plan one extra setup for it on the shoot day.`,
      example: {
        label: "Before and after",
        text: `Before: a wide shot of the whole workshop with the title in small type.
After: a close-up of the owner holding a repaired wheel, with the words "Fixed in 24 hours" in large letters.

Test: shrink it to about the size of a postage stamp on your screen. If you cannot tell what it is, simplify.`
      },
      state: { hl: "thumb", flows: [fl(["b"], 1.5, "view"), fl(["c"], 1.5, "view")] }
    },
    {
      tag: "EXAMPLE",
      title: "Export: read the spec, then do the maths",
      body: `Every platform publishes current limits for length, resolution, frame rate, file size and caption format. Read them before you export, because they change. The shapes (9:16 vertical, 16:9 horizontal) were covered in the editing lesson. Here the job is the check.

A quick estimate of file size avoids a failed upload: **size = bitrate \xD7 duration \xF7 8**, since there are 8 bits in a byte.`,
      example: {
        label: "Worked example (illustrative)",
        text: `A 60-second video at 8 megabits per second:
8 Mbit/s \xD7 60 s = 480 megabits.
480 \xF7 8 = 60 megabytes.

If the limit were 50 MB, you would lower the bitrate: 50 \xD7 8 \xF7 60 is about 6.7 Mbit/s at most, so choose 6 Mbit/s and add margin for the audio.`
      },
      note: { label: "Pitfall", text: "Always play the exported file from start to end. Check sound, captions and the last frame, not just the first ten seconds." },
      state: {
        hl: "exp",
        calc: ["8 Mbit/s \xD7 60 s = 480 Mbit", "480 \xF7 8 = 60 MB", "50 MB limit: 50 \xD7 8 \xF7 60 \u2248 6.7 Mbit/s"],
        flows: [fl(["c"], 1.5, "sale"), fl(["d"], 1.5, "sale")]
      },
      metrics: { size: "60 MB" }
    }
  ]
};
var brief = {
  slug: "brief-and-creative-concept",
  track: "big",
  title: "Brief & Creative Concept",
  minutes: 10,
  level: "Intermediate",
  hook: "Big shoots go wrong early: a vague brief, then an idea nobody can afford. Fix both on paper first.",
  learn: [
    { text: "Why a written brief saves money", step: 1 },
    { text: "What a sharp brief contains", step: 2 },
    { text: "How to state a concept in one sentence", step: 3 },
    { text: "How to score ideas against the brief", step: 4 },
    { text: "How to pitch and get sign-off", step: 5 }
  ],
  metrics: [
    { id: "a", label: "Concept A", icon: "Target" },
    { id: "b", label: "Concept B", icon: "Star" },
    { id: "c", label: "Concept C", icon: "Scale" }
  ],
  scene: conceptScene,
  cheat: [
    "Brief: goal, audience, one message, tone, must-haves, budget, deadline.",
    "Concept in one sentence: for whom, what idea, what proof.",
    "Score ideas against weighted criteria taken from the brief.",
    "Get the chosen idea and budget approved in writing before you plan."
  ],
  steps: [
    {
      tag: "PROBLEM",
      title: "Without a brief everyone is guessing",
      body: `On a small shoot one person holds the whole idea in their head. On a big shoot there are a client, a producer, a director, a crew and sometimes an agency. If the goal is not written down, each of them pictures a different video, and you find out on the shoot day, when changes cost the most.

A **brief** is a short document that says what the video must achieve and what limits it must respect. A **creative concept** is the idea that answers it.`,
      example: {
        label: "Example (illustrative)",
        text: `A bike shop asks for "a cool video about us". The owner pictures a funny ad, the editor pictures a documentary, and the budget fits neither. One page of questions at the start would have shown the gap.`
      },
      state: { hl: "brief", flows: [fl(["l1"], 1.2, "msg"), fl(["l2"], 1.2, "msg"), fl(["l3"], 1.2, "msg")] }
    },
    {
      tag: "TECHNIQUE",
      title: "Write a brief that can say no",
      body: `A useful brief is short, usually one page, and specific enough to reject ideas. Include:

- **Goal:** what should change after people watch (a booking, a sign-up, a recognised name).
- **Audience:** one clear group, described by situation, not only by age.
- **Key message:** one sentence, not three.
- **Tone and references:** two or three examples of videos you like and why.
- **Must-haves:** logo, legal lines, locations, people who must appear.
- **Budget and deadline:** real numbers, including what is fixed.
- **Deliverables:** lengths and formats, for example one 45-second film and two cut-downs.`,
      example: {
        label: "Before and after",
        text: `Before: "Make a video that shows how great our shop is."

After: "Get 20 new repair bookings a month from commuters aged 25 to 45. One message: repairs done in 24 hours. Warm, funny, real staff. Budget $5,000, delivery in six weeks. One 45-second film plus two 15-second cut-downs."`
      },
      note: { label: "Key idea", text: "A brief that cannot reject any idea is not yet a brief." },
      state: { hl: "brief", flows: [fl(["l1"], 1.2, "msg")] }
    },
    {
      tag: "TECHNIQUE",
      title: "State the concept in one sentence",
      body: `A concept is not a list of shots. It is one idea you can say in a breath. A useful pattern: **for [audience], [the idea], shown through [the proof or device]**.

Develop at least three different concepts at a different level of ambition, for example one safe, one middle, one bold. A single idea is not a choice, it is a decision made too early.`,
      example: {
        label: "Three concepts (illustrative)",
        text: `A, "Behind the counter": for commuters, meet the people who fix bikes, shown through one real morning at the shop.
B, "One bike, one day": for commuters, a bike arrives broken at 8:00 and leaves fixed, shown as a timed story.
C, "The bike chase": a stunt chase through the city. Exciting, but it needs permits, extra crew and a stunt budget.`
      },
      state: { hl: "cb", flows: [fl(["l1"], 1.2, "lead"), fl(["l2"], 1.2, "lead"), fl(["l3"], 1.2, "lead")] }
    },
    {
      tag: "EXAMPLE",
      title: "Score the ideas against the brief",
      body: `When opinions differ, score each concept against criteria taken from the brief, and weight the criteria by importance. The scores do not decide for you, but they make the discussion about reasons.`,
      example: {
        label: "Worked example (illustrative)",
        text: `Weights: audience fit 40%, budget fit 30%, originality 30%. Scores out of 5.

A: 4, 5, 2 \u2192 0.4\xD74 + 0.3\xD75 + 0.3\xD72 = 1.6 + 1.5 + 0.6 = 3.7
B: 5, 3, 4 \u2192 2.0 + 0.9 + 1.2 = 4.1
C: 3, 2, 5 \u2192 1.2 + 0.6 + 1.5 = 3.3

B wins on balance. C is the most original, but it fails on budget.`
      },
      note: { label: "Pitfall", text: "Do not hide a strong gut feeling inside the numbers. If the result feels wrong, find out which weight or score you disagree with." },
      state: {
        hl: "cb",
        calc: ["A: 1.6 + 1.5 + 0.6 = 3.7", "B: 2.0 + 0.9 + 1.2 = 4.1", "C: 1.2 + 0.6 + 1.5 = 3.3"],
        labels: { ca: "score 3.7", cb: "score 4.1", cc: "score 3.3" },
        meters: { ca: 0.74, cb: 0.82, cc: 0.66 }
      },
      metrics: { a: "3.7", b: "4.1", c: "3.3" }
    },
    {
      tag: "PITFALL",
      title: "Pitch it on one page and get sign-off",
      body: `Present the chosen concept as a short **treatment**: the idea in one sentence, the look and tone with two or three references, a rough shot outline, who appears, and a first cost estimate. Then ask for approval in writing: an email reply is enough for a small job, a signed document for a large one.

The usual pitfall is **scope creep**: new requests arriving after approval, each one small, together enough to double the shoot. Keep the approved brief and treatment as the reference, and price every change against them.`,
      note: { label: "Try it", text: "Write the one-sentence concept for your next project. Then list the first thing in the idea that the budget cannot pay for." },
      state: { hl: "pick", callout: { node: "pick", text: "Approved in writing" }, flows: [fl(["l5"], 1.5, "sale")] }
    }
  ]
};
var schedule = {
  slug: "scheduling-a-multi-day-shoot",
  track: "big",
  title: "Scheduling a Multi-day Shoot",
  minutes: 11,
  level: "Intermediate",
  hook: "A schedule is a plan for time and energy. Count setups, moves, meals and rest before you promise a number of days.",
  learn: [
    { text: "Why a schedule is built from time per setup", step: 1 },
    { text: "How to count setups in one day", step: 2 },
    { text: "What a company move costs", step: 3 },
    { text: "How to order scenes across days", step: 4 },
    { text: "How meals and turnaround limit the plan", step: 5 }
  ],
  metrics: [
    { id: "per", label: "Setups per day", icon: "Camera" },
    { id: "tot", label: "Setups planned", icon: "ClipboardList" },
    { id: "days", label: "Days", icon: "Clock" }
  ],
  scene: multiDayScene,
  cheat: [
    "Usable time = day length \u2212 arrival \u2212 meal \u2212 wrap.",
    "Setups per day = usable minutes \xF7 average minutes per setup, rounded down.",
    "A company move can take an hour or more, so a move day holds fewer setups.",
    "Check meal timing and turnaround against local rules and agreements."
  ],
  steps: [
    {
      tag: "PROBLEM",
      title: "Days are limited by setups, not by pages",
      body: `A page of script can take ten minutes or four hours. What fills the day is the number of **setups**: each new camera position, lens or lighting arrangement needs time to build, rehearse and shoot.

So a schedule starts from the shot list. Count the setups, estimate the time each needs, then fit them into days. The worst mistake is to promise a number of days before you have done this count.`,
      example: {
        label: "Example (illustrative)",
        text: `A shot list has 16 setups: 8 in a studio and 8 at a location. How many days is that? You cannot answer until you know how many setups fit in one day, and what moving between places costs.`
      },
      state: { hl: "d1", counts: true, unit: 1, flows: [fl(["a"], 2, "view", [0.9])] },
      metrics: { tot: "16" }
    },
    {
      tag: "EXAMPLE",
      title: "Count the setups in one day",
      body: `Take the length of the day and remove what is not shooting: arrival and camera prep, the meal break, and the wrap at the end. What is left, divided by the average time per setup, gives the number of setups. Round down, not up.`,
      example: {
        label: "Worked example (illustrative)",
        text: `Call 8:00, wrap 18:00: a 10-hour day.
Minus 30 min arrival and camera prep, 60 min meal, 30 min wrap.
10 h \u2212 0.5 \u2212 1 \u2212 0.5 = 8 hours = 480 minutes.
Average setup (light, rehearse, shoot): 80 minutes.
480 \xF7 80 = 6 setups.`
      },
      note: { label: "Key idea", text: "Use your own past average time per setup. A fast crew with a simple look may do 40 minutes, a complex lighting plan may take two hours." },
      state: {
        hl: "d1",
        calc: ["10 h \u2212 0.5 \u2212 1 \u2212 0.5 = 8 h", "8 h = 480 min", "480 \xF7 80 = 6 setups"],
        flows: [fl(["a"], 2, "sale")]
      },
      metrics: { per: "6", tot: "16" }
    },
    {
      tag: "EXAMPLE",
      title: "A company move eats a slice of the day",
      body: `A **company move** is when the whole crew and kit pack up, travel and set up somewhere else. Count the packing, the travel and the unpack as lost shooting time, usually at least an hour.

Fit it into the plan: put the move on the day where you lose the least, and give that day fewer setups.`,
      example: {
        label: "Worked example (illustrative)",
        text: `Day 2 includes a 60-minute move.
480 \u2212 60 = 420 minutes.
420 \xF7 80 = 5.25, so round down to 5 setups.

Plan: Day 1 studio 6, Day 2 move day 5, Day 3 location 6.
6 + 5 + 6 = 17 setups of capacity for 16 planned: one spare setup as a buffer.`
      },
      state: {
        hl: "move",
        calc: ["480 \u2212 60 = 420 min", "420 \xF7 80 = 5.25 \u2192 5 setups", "6 + 5 + 6 = 17 \u2265 16 planned"],
        flows: [fl(["a"], 1.5, "cash"), fl(["b"], 1.5, "cash")]
      },
      metrics: { per: "5", tot: "16", days: "3" }
    },
    {
      tag: "TECHNIQUE",
      title: "Order the scenes across the days",
      body: `Once you know the capacity, decide what goes where.

- Group by **location**, so the crew moves as little as possible.
- Group by **cast**, so people are not booked for days they barely use.
- Match **light**: scenes that need daylight go in the daytime hours; night scenes go together, late.
- Put the hardest and most important shots early in the day and early in the shoot, when everyone is fresh.
- Put flexible shots last, and keep a **cover set**, an indoor option for outdoor scenes if the weather changes.
- Leave the spare setup from the calculation unscheduled rather than filling it.`,
      state: { hl: "d2", flows: [fl(["b"], 1.5, "msg"), fl(["c"], 1.5, "msg")] }
    },
    {
      tag: "PITFALL",
      title: "Meals and turnaround are hard limits",
      body: `Tired crews make mistakes and get hurt. Two limits shape any multi-day schedule: how long before a meal break, and how much rest before the next call. Rules and agreements differ by country, union and contract, so check the ones that apply to you. The numbers below are only an example.

Check each wrap time against the next day's call before you lock the plan.`,
      example: {
        label: "Worked example (illustrative)",
        text: `Meal: with a call at 8:00 and a rule of a meal within 6 hours, lunch must start by 14:00. Plan it for 12:30 to leave room for a late scene.

Turnaround: a night scene wraps at 22:00 and the next call is 7:00.
22:00 to 7:00 = 9 hours of rest. With a 10-hour minimum, that breaks the rule.
Fix: move the call to 22:00 + 10 h = 8:00.`
      },
      note: { label: "Try it", text: "Write the wrap time and the next call for each day of your plan, and subtract. Mark any gap under your rest limit." },
      state: {
        hl: "rest",
        calc: ["22:00 to 7:00 = 9 h rest", "minimum 10 h: too short", "22:00 + 10 h = 8:00 new call"],
        callout: { node: "rest", text: "Check the rest gap" },
        flows: [fl(["c"], 1.5, "msg"), fl(["d"], 1.5, "msg")]
      },
      metrics: { per: "5", tot: "16", days: "3" }
    }
  ]
};
var casting = {
  slug: "casting-and-releases",
  track: "big",
  title: "Casting & Releases",
  minutes: 10,
  level: "Intermediate",
  hook: "Find the right people, then get their permission in writing before you film. Footage you cannot clear is footage you cannot use.",
  learn: [
    { text: "Why a clear role profile saves time", step: 1 },
    { text: "How to run casting with self-tapes", step: 2 },
    { text: "What a release must say", step: 3 },
    { text: "What changes for minors and public places", step: 4 },
    { text: "How usage terms affect the fee", step: 5 }
  ],
  metrics: [
    { id: "apps", label: "Applicants", icon: "Users" },
    { id: "short", label: "Shortlisted", icon: "UserCheck" },
    { id: "fee", label: "Fees", icon: "DollarSign" }
  ],
  scene: castScene,
  cheat: [
    "Write the role profile first: age range, look, skills, availability, fee.",
    "A release is written consent, signed before filming, with clear usage terms.",
    "Usage terms: where, for how long, in which media.",
    "Minors need a parent or guardian to consent. Rules differ by country, so check local law."
  ],
  steps: [
    {
      tag: "PROBLEM",
      title: "Great footage you cannot clear is wasted",
      body: `Anyone recognisable in your video, paid or not, is giving you something: their face, voice and time. If you use it without agreement you can face complaints, takedowns or legal claims, and a finished video may have to be pulled or re-shot.

So casting has two jobs: **find the right person** and **record what they agreed to**. Do both before the shoot day.

This lesson is general guidance, not legal advice. Rules differ by country and by type of use. Check local law and use a template from a professional.`,
      example: {
        label: "Example (illustrative)",
        text: `A shop shoots a customer testimonial with no paperwork, and the customer later asks for it to be removed. The shop has paid for the shoot and the edit, and has nothing in writing to say it can keep the video online.`
      },
      state: { hl: "role", counts: true, unit: 1, flows: [fl(["a"], 2, "lead", [0.8])] }
    },
    {
      tag: "TECHNIQUE",
      title: "Cast from a profile, with self-tapes",
      body: `Write a **role profile** before you look at anyone: what the person does on screen, age range if it matters, skills (rides a bike, speaks to camera), availability on your dates, and the fee. Share it widely and ask for a short **self-tape**: a phone video of a simple task or a few lines.

Self-tapes let you review at your own pace and compare people fairly. Shortlist, then hold short callbacks for chemistry, for example with the other person in the scene.`,
      example: {
        label: "Worked example (illustrative)",
        text: `24 applicants send self-tapes. Reviewing each takes about 4 minutes: 24 \xD7 4 = 96 minutes.
Shortlist 25%: 24 \xD7 25% = 6 people.
Callbacks of 15 minutes: 6 \xD7 15 = 90 minutes.

About three hours of work, spread over two sessions.`
      },
      note: { label: "Try it", text: "Ask every applicant to do the same short task in their self-tape, so you compare like with like." },
      state: {
        hl: "tape",
        calc: ["24 \xD7 4 min = 96 min", "24 \xD7 25% = 6 shortlisted", "6 \xD7 15 min = 90 min"],
        flows: [fl(["a"], 2, "lead", [0.5]), fl(["b"], 1.5, "lead")]
      },
      metrics: { apps: "24", short: "6" }
    },
    {
      tag: "BEFORE/AFTER",
      title: "A release is written consent with clear terms",
      body: `A **release** is a signed document in which a person agrees to be filmed and says how the footage may be used. Get it signed before filming, keep a copy for them and one for you, and use a template from a professional adapted to your country.

A good release names the people involved, the project, the fee if any, and three usage terms: **where** the video will appear, **how long** it can be used, and **in which media** (online, broadcast, print, events).`,
      example: {
        label: "Before and after",
        text: `Before: a text message saying "ok, you can use the video".

After: a signed release that states the person's name and contact details, the project title, the fee of $200, and that the video may be used on the company website and social channels for 12 months from the first publication. It is signed, dated, and a copy is filed with the project.`
      },
      note: { label: "Pitfall", text: "A vague message is not a release. If the terms are not written, you are relying on memory later, when it matters most." },
      state: { hl: "release", flows: [fl(["c"], 1.5, "msg"), fl(["d"], 1.5, "sale")] }
    },
    {
      tag: "CASE",
      title: "Minors, crowds and everything else in the frame",
      body: `Some situations need more care. Rules differ by country, so check local law and ask the relevant authority or a professional when unsure.

- **Minors:** a parent or legal guardian must give consent, and there are often extra rules on working hours, breaks, permits and supervision.
- **Crowds and public places:** a person who is clearly the subject usually needs a release. Many places expect notices where filming is under way. Check what applies where you shoot.
- **Background people:** collect releases from anyone who is recognisable and important to the shot.
- **Property, logos and music:** a private location needs the owner's permission, and branded items and music have their own rights.
- **Staff and friends:** being unpaid does not remove the need for written consent.`,
      example: {
        label: "Worked example (illustrative)",
        text: `Five people appear: 1 lead and 4 customers in the background. 5 releases are needed. One customer is 15, so that release is signed by a parent or guardian, who also agrees to the shoot times.

Keep a release log: name, role, date signed, usage term, expiry. Five rows, one check before wrap: 5 of 5 signed.`
      },
      state: { hl: "release", callout: { node: "release", text: "Guardian signs for minors" }, flows: [fl(["c"], 1.5, "msg")] }
    },
    {
      tag: "EXAMPLE",
      title: "Usage terms change the fee",
      body: `The longer, wider and more media a video is used in, the more the person is usually paid, because you are using more of their image. Agree the terms in the offer, and price extensions up front. It is easier to buy 24 months now than to track people down later.`,
      example: {
        label: "Worked example (illustrative fees)",
        text: `Offer: $200 per person, use online for 12 months.
2 people \xD7 $200 = $400.

Later you want 24 months. The agreed extension is +50%: $200 \xD7 1.5 = $300 each.
2 \xD7 $300 = $600 in total, an extra $200.

Put a reminder in the calendar one month before the end of each term, so footage is taken down or renewed on time.`
      },
      note: { label: "Key idea", text: "Rights have an end date. Track it like a deadline." },
      state: {
        hl: "offer",
        calc: ["2 \xD7 $200 = $400 (12 months)", "$200 \xD7 150% = $300 each", "2 \xD7 $300 = $600 (24 months)"],
        flows: [fl(["b"], 1.5, "cash"), fl(["c"], 1.5, "cash")]
      },
      metrics: { fee: "$600" }
    }
  ]
};
var lessonsE = [nonActors, captions, brief, schedule, casting];

// src/content/lessonsF.ts
var path = (scene, ...ids) => ids.slice(1).map((id, i) => {
  const link = scene.links.find((l) => l.from === ids[i] && l.to === id);
  if (!link) throw new Error(`no link ${ids[i]} -> ${id} in ${scene.id}`);
  return link.id;
});
var riskScene = {
  id: "risk",
  nodes: [
    { id: "reg", x: 120, y: 220, label: "Risk register", sub: "what could go wrong", icon: "ClipboardList", tone: "yellow" },
    { id: "score", x: 400, y: 220, label: "Score it", sub: "likelihood x impact", icon: "Scale", tone: "violet" },
    { id: "backup", x: 680, y: 90, label: "Backup plan", sub: "if it happens", icon: "Undo2", tone: "blue" },
    { id: "ins", x: 680, y: 350, label: "Insurance", sub: "for the big costs", icon: "Handshake", tone: "mint" }
  ],
  links: [
    { id: "a", from: "reg", to: "score" },
    { id: "b", from: "score", to: "backup" },
    { id: "c", from: "score", to: "ins" }
  ]
};
var risk = {
  slug: "risk-and-insurance",
  track: "big",
  title: "Risk & Insurance",
  minutes: 10,
  level: "Intermediate",
  hook: "Most shoot disasters are predictable. Write them down, score them, plan around the likely ones and insure the expensive ones.",
  learn: [
    { text: "The common risks on a shoot", step: 1 },
    { text: "How to score a risk: likelihood x impact", step: 2 },
    { text: "How to write a backup plan and compare its cost", step: 3 },
    { text: "What production insurance generally covers", step: 4 },
    { text: "What to check before you rely on cover", step: 5 }
  ],
  metrics: [
    { id: "score", label: "Top risk score", icon: "TriangleAlert" },
    { id: "loss", label: "Expected loss", icon: "DollarSign" },
    { id: "paid", label: "Insurer pays", icon: "CircleCheck" }
  ],
  scene: riskScene,
  cheat: [
    "Risk score = likelihood (1 to 5) x impact (1 to 5).",
    "Common risks: weather, injury, equipment failure, permits, data loss.",
    "Backup plan: a trigger, an action, a named decision maker.",
    "Insurance usually covers equipment, liability and cancellation. Cover and rules differ by country and insurer, so ask a broker."
  ],
  steps: [
    {
      tag: "PROBLEM",
      title: "Shoots fail in predictable ways",
      body: `A shoot day is expensive and cannot be repeated easily. The same few things go wrong again and again:

- **Weather**: rain, wind or a dark afternoon on an outdoor day.
- **Injury**: a slip, a trip over a cable, a hot light, a fall.
- **Equipment failure**: a camera, card, battery or microphone stops working.
- **Permits**: a location or filming permission is late or refused.
- **Data loss**: a memory card is damaged or the only copy is lost.

You cannot remove these risks, but you can decide what to do about each one before the day.`,
      note: { label: "Key idea", text: "A risk is not bad luck. It is a problem you can name, rate and plan for in advance." },
      state: { show: ["reg", "score"], hl: "reg", flows: [fl(path(riskScene, "reg", "score"), 1.5, "msg")] }
    },
    {
      tag: "TECHNIQUE",
      title: "A risk register: score likelihood x impact",
      body: `A **risk register** is a simple table: the risk, how likely it is, how bad it would be, and the score. Rate both likelihood and impact from 1 (low) to 5 (high), then multiply. Work on the highest scores first.

A simple banding: 1 to 5 is low, 6 to 10 is medium, 11 to 25 is high. Your own team can set different bands, as long as everyone uses the same ones.`,
      example: {
        label: "Worked example (illustrative scores)",
        text: `Rain on the outdoor day: likelihood 4 \xD7 impact 3 = 12 (high)
Camera failure: 2 \xD7 5 = 10 (medium)
Data loss: 2 \xD7 5 = 10 (medium)
Permit delayed: 2 \xD7 4 = 8 (medium)
Injury: 1 \xD7 5 = 5 (low, but serious, so it still gets a safety plan)

The top score is 12, so rain is where planning time goes first.`
      },
      note: { label: "Pitfall", text: "A low score does not mean ignore it. A rare but serious risk, like injury, still needs a safety plan and the right cover." },
      state: {
        hl: "score",
        calc: ["Rain: 4 \xD7 3 = 12", "Camera: 2 \xD7 5 = 10", "Data loss: 2 \xD7 5 = 10", "Permit: 2 \xD7 4 = 8"],
        flows: [fl(path(riskScene, "reg", "score"), 2, "msg")]
      },
      metrics: { score: "12" }
    },
    {
      tag: "BEFORE/AFTER",
      title: "Backup plans: a trigger, an action, an owner",
      body: `A backup plan is only useful if it says **when** to switch, **what** to do and **who** decides. Compare the cost of the plan with the cost of the risk: expected loss = chance of it happening \xD7 what it costs.`,
      example: {
        label: "Before and after (illustrative numbers)",
        text: `Before: "If it rains we will work something out."

After: "Rain: if the forecast shows heavy rain at 6 pm the day before, the producer moves the interior scenes to the cafe we have held with a $150 deposit. Outdoor scenes move to the spare day."

A lost day costs: crew $1,200 + location $400 + talent $200 = $1,800.
Expected loss at a 30% chance: 30% \xD7 $1,800 = $540.
The backup costs $150, so it is worth it.`
      },
      note: { label: "Try it", text: "For data loss, copy every card to two drives before it is wiped, and keep one copy in a different place from the shoot." },
      state: {
        hl: "backup",
        calc: ["$1,200 + $400 + $200 = $1,800", "30% \xD7 $1,800 = $540", "Backup deposit: $150"],
        flows: [fl(path(riskScene, "reg", "score", "backup"), 2, "msg")]
      },
      metrics: { loss: "$540" }
    },
    {
      tag: "TECHNIQUE",
      title: "What production insurance generally covers",
      body: `Insurance is for costs too big to absorb, not for every small problem. Policies differ, but production insurance is generally built from a few parts:

- **Equipment**: damage to or theft of cameras, lights and sound gear, owned or hired.
- **Liability**: a claim if someone else is hurt or their property is damaged because of your shoot.
- **Cancellation**: extra costs if the shoot has to stop or be postponed for a reason the policy names.

Most policies have an **excess** (also called a deductible): the first part of a claim that you pay yourself.

Cover and rules differ by country and by insurer, so ask an insurance broker. This lesson is general information, not insurance or legal advice.`,
      example: {
        label: "Worked example (illustrative)",
        text: `A hired lens is damaged and the repair bill is $2,400.
The policy excess is $500.
If the claim is covered: $2,400 \u2212 $500 = $1,900 paid by the insurer, $500 by you.`
      },
      state: {
        hl: "ins",
        calc: ["Repair bill: $2,400", "Excess: $500", "$2,400 \u2212 $500 = $1,900"],
        flows: [fl(path(riskScene, "reg", "score", "ins"), 2, "cash")]
      },
      metrics: { paid: "$1,900" }
    },
    {
      tag: "PITFALL",
      title: "Do not assume you are covered",
      body: `Many people only read their policy after something goes wrong. Before the shoot, ask your broker and check the written policy:

- Does it cover **hired** gear, and is it covered while in transit?
- Are drones, stunts, water, or working at height excluded or priced extra?
- Which countries and locations are covered?
- Do you need to tell the insurer about crew, cast or dates, and what happens if the facts change?
- What is the excess, and what is the claim limit?

Also check whether a venue or hire company asks for proof of liability cover before you arrive.`,
      note: { label: "Key idea", text: "Ask a broker, read the exclusions, and keep the policy documents with the call sheet. Cover differs by country and insurer." },
      state: { hl: "ins", callout: { node: "ins", text: "Read the exclusions" } }
    }
  ]
};
var approvalScene = chain5(
  "approvals",
  [
    ["concept", "Concept", "idea and look", "Lightbulb"],
    ["script", "Script", "words and shots", "FileText"],
    ["rough", "Rough cut", "story in order", "Clapperboard"],
    ["fine", "Fine cut", "polish and detail", "Scissors"],
    ["final", "Final", "locked and signed", "CircleCheck"]
  ],
  false
);
var approvals = {
  slug: "approvals-and-feedback",
  track: "big",
  title: "Approvals & Feedback Rounds",
  minutes: 9,
  level: "Intermediate",
  hook: "Feedback is cheap early and expensive late. Set the stages, name the decision maker and cap the rounds.",
  learn: [
    { text: "The five approval stages of a video", step: 1 },
    { text: "Who signs off at each stage", step: 2 },
    { text: "How to turn many opinions into one list", step: 3 },
    { text: "What an extra round costs in editor days", step: 4 },
    { text: "How to limit rounds without damaging trust", step: 5 }
  ],
  metrics: [
    { id: "rounds", label: "Rounds", icon: "Repeat" },
    { id: "days", label: "Editor days", icon: "Clock" },
    { id: "cost", label: "Cost", icon: "DollarSign" }
  ],
  scene: approvalScene,
  cheat: [
    "Approve in order: concept, script, rough cut, fine cut, final.",
    "One named person gives the final yes, in writing.",
    "Send the editor one consolidated, numbered list per round.",
    "Say how many rounds are included, and price extra ones in days."
  ],
  steps: [
    {
      tag: "PROBLEM",
      title: "Late changes are the expensive ones",
      body: `A video moves through five stages: **concept**, **script**, **rough cut**, **fine cut** and **final**. Each approval locks a decision so the next stage can build on it.

When people comment on stage one during stage four, work has to be redone. A change to the story is cheap on paper and costly after the footage is cut, graded and mixed.`,
      note: { label: "Key idea", text: "Ask for the right feedback at the right stage, and treat each approval as a door that closes behind you." },
      state: { counts: false, flows: [fl(path(approvalScene, "concept", "script", "rough", "fine", "final"), 2, "msg")] },
      metrics: { rounds: "2" }
    },
    {
      tag: "TECHNIQUE",
      title: "What is approved at each stage, and by whom",
      body: `Say in advance what each stage is for, so people comment on the right things:

- **Concept**: the idea, tone and look. Sign-off from the person who owns the message and the budget.
- **Script**: words, claims and shot plan. Add anyone who must check facts, legal wording or brand rules.
- **Rough cut**: story and order only. Not colour, not music polish, not small trims.
- **Fine cut**: timing, graphics, sound and small details.
- **Final**: one named person confirms the exact file.

Sign-off means a written yes (an email reply is enough) from a named person. One decision maker has the last word.`,
      note: { label: "Pitfall", text: "If three people can each say yes or no, you have three projects. Name one owner and let the others advise." },
      state: { hl: "rough", callout: { node: "rough", text: "Story only: no colour notes yet" }, flows: [fl(path(approvalScene, "concept", "script", "rough"), 2, "msg")] }
    },
    {
      tag: "BEFORE/AFTER",
      title: "Consolidate feedback into one list",
      body: `The editor should receive **one** list per round, not a trail of separate emails. Someone on your side collects the comments, settles conflicts and sends a numbered list with timecodes.`,
      example: {
        label: "Before and after",
        text: `Before: three emails. One says "make it punchier". One says "slow down the middle". One says "love the music".

After, one list from the project owner:
1. 00:12 cut the first sentence of the intro.
2. 00:41 hold the product shot 1 second longer.
3. 00:58 replace the end card with the new logo file.

No change: music stays. Conflict resolved: the middle keeps its current pace.`
      },
      note: { label: "Try it", text: 'Ask for a time (00:41), an action (hold longer) and a reason if it is not obvious. "Make it better" is not a note.' },
      state: { hl: "fine", flows: [fl(path(approvalScene, "rough", "fine"), 2, "msg")] }
    },
    {
      tag: "EXAMPLE",
      title: "What an extra round costs",
      body: `Editors usually price in days, so you can price a round in days too. Suppose the edit is 12 days at $350 a day, with 2 rounds of changes included. All numbers are illustrative.`,
      example: {
        label: "Worked example (illustrative)",
        text: `Edit fee: 12 days \xD7 $350 = $4,200 (2 rounds included).
The client asks for round 3: 2 days of changes and re-export.
Extra round: 2 \xD7 $350 = $700.
$700 \xF7 $4,200 = 16.7% on top of the edit fee.

The same note at rough cut stage: half a day, 0.5 \xD7 $350 = $175.
After colour and sound are locked: 3 days, 3 \xD7 $350 = $1,050.
That is 6 times the cost, for the same note.`
      },
      state: {
        hl: "final",
        calc: ["12 \xD7 $350 = $4,200", "Round 3: 2 \xD7 $350 = $700", "$700 \xF7 $4,200 = 16.7%", "Late note: 3 \xD7 $350 = $1,050"],
        flows: [fl(path(approvalScene, "rough", "fine", "final"), 2, "cash")]
      },
      metrics: { rounds: "3", days: "2", cost: "$700" }
    },
    {
      tag: "PITFALL",
      title: "Limit the rounds and agree it in writing",
      body: `Unlimited revisions slow every project and strain the relationship. Put the rules in the quote or the agreement before the work starts:

- How many rounds are included at each stage (for example, 1 at rough cut and 2 at fine cut).
- Which days feedback is due, and what happens if it is late.
- What counts as a round: one consolidated list, not a stream of single notes.
- The price of an extra round, stated in days or money.

Keep the tone friendly: the limit protects the schedule for everyone, and a clear price makes it a business choice, not an argument.`,
      note: { label: "Key idea", text: "Fewer rounds come from better briefs and earlier approvals, not from refusing feedback." },
      state: { hl: "final", callout: { node: "final", text: "One owner signs the final" } }
    }
  ]
};
var campaignScene = {
  id: "campaign",
  nodes: [
    { id: "film", x: 110, y: 220, label: "Finished film", sub: "one master, cut per place", icon: "Clapperboard", tone: "blue", crowd: true },
    { id: "short", x: 400, y: 90, label: "Short-video feed", sub: "vertical cut", icon: "Video", tone: "coral" },
    { id: "long", x: 400, y: 220, label: "Long-video site", sub: "wide cut", icon: "Play", tone: "violet" },
    { id: "mail", x: 400, y: 350, label: "Email and site", sub: "owned reach", icon: "Mail", tone: "yellow" },
    { id: "rev", x: 690, y: 220, label: "Weekly review", sub: "views, clicks, results", icon: "Target", tone: "mint" }
  ],
  links: [
    { id: "h1", from: "film", to: "short" },
    { id: "h2", from: "film", to: "long" },
    { id: "h3", from: "film", to: "mail" },
    { id: "o1", from: "short", to: "rev" },
    { id: "o2", from: "long", to: "rev" },
    { id: "o3", from: "mail", to: "rev" }
  ]
};
var campaign = {
  slug: "launch-and-measure-a-video-campaign",
  track: "big",
  title: "Launch & Measure a Video Campaign",
  minutes: 11,
  level: "Intermediate",
  hook: "Posting a film is not a launch. Set a goal for each place, count the right things and review the first week.",
  learn: [
    { text: "How to plan one film across several platforms", step: 1 },
    { text: "How to set one goal per placement", step: 2 },
    { text: "What view-through and click metrics mean", step: 3 },
    { text: "How to work out cost per view and cost per result", step: 4 },
    { text: "A first-week review routine", step: 5 },
    { text: "Which numbers can mislead you", step: 6 }
  ],
  metrics: [
    { id: "views", label: "Views", icon: "Eye" },
    { id: "ctr", label: "Click rate", icon: "MousePointerClick" },
    { id: "cpr", label: "Cost per result", icon: "DollarSign" }
  ],
  scene: campaignScene,
  cheat: [
    "One goal per placement, and a target written before launch.",
    "View-through: how much of the film people watched. Click: they acted.",
    "Cost per view = spend \xF7 views. Cost per result = spend \xF7 results.",
    "Review on days 1, 3 and 7, change one thing at a time."
  ],
  steps: [
    {
      tag: "PROBLEM",
      title: "Uploading everywhere is not a plan",
      body: `A finished film still needs a launch. Each platform has its own format, its own audience habits and its own way of counting. If you post once and look at one big number a week later, you will not know what worked.

A launch plan answers four questions: **where** does the film go, **what** do we want from each place, **how** will we count it, and **when** do we look?`,
      state: {
        counts: true,
        unit: 100,
        flows: [fl(path(campaignScene, "film", "short"), 5, "view", [0.3]), fl(path(campaignScene, "film", "long"), 3, "view", [0.2]), fl(path(campaignScene, "film", "mail"), 2, "view", [0.4])]
      }
    },
    {
      tag: "TECHNIQUE",
      title: "One goal and one target per placement",
      body: `Cut the master film for each place (a vertical short cut, a wide longer cut, a link in an email) and give each place **one** main goal:

- **Be seen**: the goal is views and watch time.
- **Get interest**: the goal is clicks to a page.
- **Get an action**: the goal is a result, such as a sign-up or an order.

Write the target before launch, and use tagged links so each place reports separately.`,
      example: {
        label: "Worked example (illustrative)",
        text: `Budget for paid promotion: $600.
Target: at most $20 per sign-up.
$600 \xF7 $20 = 30 sign-ups needed to meet the target.

Short-video feed: goal is views. Long-video site: goal is sign-ups. Email: goal is clicks.`
      },
      state: { hl: "film", calc: ["$600 \xF7 $20 = 30 sign-ups"], flows: [fl(path(campaignScene, "film", "short", "rev"), 2, "view"), fl(path(campaignScene, "film", "long", "rev"), 2, "view")] },
      metrics: { cpr: "$20 target" }
    },
    {
      tag: "TECHNIQUE",
      title: "View-through and click metrics, in plain words",
      body: `- **Impression**: your film was shown on a screen. It does not mean it was watched.
- **View**: the platform counted a watch. Each platform defines this differently, so check the definition in each one and do not compare them blindly.
- **View-through**: how much people watched. The completion rate is people who watched to the end \xF7 people who started.
- **Click**: someone pressed your link. Click rate = clicks \xF7 impressions.
- **Result**: the action you wanted, such as a sign-up.

In ad reports, a "view-through" result can also mean someone saw the ad, did not click, and acted later. The time window for that varies, so read how your platform defines it.`,
      example: {
        label: "Worked example (illustrative)",
        text: `Short-video feed: 30,000 impressions, 9,000 views, 240 clicks.
View rate: 9,000 \xF7 30,000 = 30%.
Click rate: 240 \xF7 30,000 = 0.8%.
Of 1,000 viewers, 280 watched to the end: completion 28%.`
      },
      note: { label: "Pitfall", text: `Do not use someone else's "good" numbers as a target. Compare each placement with your own past results and your own goal.` },
      state: {
        hl: "short",
        calc: ["9,000 \xF7 30,000 = 30% view rate", "240 \xF7 30,000 = 0.8% click rate", "280 \xF7 1,000 = 28% completion"],
        flows: [fl(path(campaignScene, "film", "short", "rev"), 3, "view", [0.3, 0.8])]
      },
      metrics: { views: "9,000", ctr: "0.8%" }
    },
    {
      tag: "EXAMPLE",
      title: "Cost per view is not cost per result",
      body: `Divide the spend by what you counted. The cheapest view is not always the cheapest result, so check both.`,
      example: {
        label: "Worked example (illustrative)",
        text: `Two paid placements, $300 each.

Short-video feed: 9,000 views, 240 clicks, 15 sign-ups.
Cost per view: $300 \xF7 9,000 = $0.033.
Cost per click: $300 \xF7 240 = $1.25.
Cost per result: $300 \xF7 15 = $20.

Long-video site: 4,000 views, 120 clicks, 20 sign-ups.
Cost per view: $300 \xF7 4,000 = $0.075.
Cost per click: $300 \xF7 120 = $2.50.
Cost per result: $300 \xF7 20 = $15.

Views cost more on the long-video site, but sign-ups cost less. If a sign-up is worth $18 to you, the feed loses $2 on each ($18 \u2212 $20) and the long-video site gains $3 on each ($18 \u2212 $15).

Blended: $600 \xF7 35 sign-ups = $17.14 each, under the $20 target.`
      },
      state: {
        hl: "rev",
        calc: ["Feed: $300 \xF7 15 = $20 per result", "Long: $300 \xF7 20 = $15 per result", "Feed view: $300 \xF7 9,000 = $0.033", "Long view: $300 \xF7 4,000 = $0.075"],
        flows: [fl(path(campaignScene, "film", "long", "rev"), 3, "sale", [0.3, 0.6])]
      },
      metrics: { views: "13,000", cpr: "$17.14" }
    },
    {
      tag: "TECHNIQUE",
      title: "A first-week review routine",
      body: `Decide the review times before you launch so you are not reacting to every refresh:

- **Day 1**: does every link work, does the film play, is the tracking recording? Fix breakages only. Do not judge results yet.
- **Day 3**: first look at view rate, completion, click rate and cost per result for each placement. Note anything very different from the plan.
- **Day 7**: full review. For each placement write what you expected, what you got, and one action: keep, change one thing, or stop.

Change **one** thing at a time (the first seconds, the thumbnail, the link text, the audience) so you can tell what made the difference. Small numbers move around a lot early on, so wait for a reasonable amount of data before you call a winner.`,
      note: { label: "Try it", text: "Make a one-page table: placement, spend, views, clicks, results, cost per result, next action. Fill it in on days 3 and 7." },
      state: { hl: "rev", callout: { node: "rev", text: "Days 1, 3 and 7" }, flows: [fl(path(campaignScene, "short", "rev"), 2, "msg"), fl(path(campaignScene, "long", "rev"), 2, "msg"), fl(path(campaignScene, "mail", "rev"), 2, "msg")] }
    },
    {
      tag: "PITFALL",
      title: "Numbers that look better than they are",
      body: `- **Vanity totals**: a big view count with no results is not a win unless being seen was the goal.
- **Double counting**: one person can see the film in the feed, on the long-video site and in an email. Each platform may claim the result, so the sum of reports can be more than your real total. Check against your own sign-up or order count.
- **Different definitions**: a view on one platform is not the same as a view on another.
- **Ignoring cost of the film**: the production cost is spent, but if the campaign never earns it back, say so in the review.`,
      note: { label: "Key idea", text: "Trust your own count of results first, then use platform numbers to explain it." },
      state: { hl: "rev", callout: { node: "rev", text: "Check against your own count" } }
    }
  ]
};
var lessonsF = [risk, approvals, campaign];

// src/content/lessonsG.ts
var typesScene = {
  id: "types-of-marketing-map",
  nodes: [
    { id: "goal", x: 110, y: 220, label: "Your goal", sub: "what you need", icon: "Target", tone: "blue" },
    { id: "owned", x: 400, y: 90, label: "Owned", sub: "site, email", icon: "Mail", tone: "mint" },
    { id: "paid", x: 400, y: 220, label: "Paid", sub: "ads, sponsors", icon: "DollarSign", tone: "yellow" },
    { id: "earned", x: 400, y: 350, label: "Earned", sub: "press, reviews", icon: "Star", tone: "violet" },
    { id: "out", x: 690, y: 220, label: "Customers", sub: "who say yes", icon: "ShoppingCart", tone: "coral" }
  ],
  links: [
    { id: "g1", from: "goal", to: "owned" },
    { id: "g2", from: "goal", to: "paid" },
    { id: "g3", from: "goal", to: "earned" },
    { id: "o1", from: "owned", to: "out" },
    { id: "o2", from: "paid", to: "out" },
    { id: "o3", from: "earned", to: "out" }
  ]
};
var b2bScene = chain5("b2b-marketing-pipeline", [
  ["lead", "Leads", "show interest", "Users"],
  ["mql", "MQL", "marketing ready", "Mail"],
  ["sql", "SQL", "sales ready", "Handshake"],
  ["prop", "Proposal", "sent", "FileText"],
  ["won", "Won", "signed deal", "CircleCheck"]
]);
var b2cScene = chain5("b2c-marketing-loop", [
  ["see", "Sees it", "ad, post, shelf", "Eye"],
  ["trust", "Trusts it", "reviews, brand", "Star"],
  ["buy", "Buys", "first order", "ShoppingCart"],
  ["again", "Buys again", "repeat order", "Repeat"],
  ["tell", "Tells friends", "word of mouth", "Heart"]
]);
var types = {
  slug: "types-of-marketing",
  track: "fundamentals",
  title: "Types of Marketing",
  minutes: 9,
  level: "Beginner",
  hook: "There are dozens of ways to market. A simple map shows what exists, and a few questions tell you which to try first.",
  learn: [
    { text: "Why a map of marketing types helps", step: 1 },
    { text: "The difference between paid, owned and earned media", step: 2 },
    { text: "The main kinds of marketing and inbound vs outbound", step: 3 },
    { text: "How to choose by goal, budget and audience", step: 4 },
    { text: "Why trying everything at once fails", step: 5 }
  ],
  metrics: [
    { id: "budget", label: "Monthly budget", icon: "DollarSign" },
    { id: "picked", label: "Types chosen", icon: "Target" },
    { id: "share", label: "Biggest share", icon: "Percent" }
  ],
  scene: typesScene,
  cheat: [
    "Start from the goal, then the audience, then the budget. The type comes last.",
    "Owned media you control, paid media you rent, earned media others give you.",
    "Inbound pulls people in with help. Outbound reaches out first.",
    "Pick one or two types and run them for a full cycle before adding more.",
    "Match the type to where your buyers already look."
  ],
  steps: [
    {
      tag: "PROBLEM",
      title: "So many types, no map",
      body: `Content, SEO, ads, social, email, influencers, events, PR, cold calls, flyers. A beginner hears about all of them at once and does not know where to start.

Every type is a **different way to get a message in front of the right person**. They differ in speed, cost, and how much trust they build. None is best for everyone.

A map helps you see the options before you commit.`,
      example: {
        label: "Example (illustrative)",
        text: `A new bakery owner reads that she "must" be on TikTok, run Google ads, send a newsletter and sponsor the school fair. She has $1,200 a month and eight hours a week. She cannot do it all, and she does not yet know which one fits.`
      },
      state: {
        hl: "goal",
        flows: [fl(["g1"], 1.2, "msg"), fl(["g2"], 1.2, "msg"), fl(["g3"], 1.2, "msg")]
      }
    },
    {
      tag: "TECHNIQUE",
      title: "Paid, owned and earned",
      body: `The fastest way to sort the types is by **who controls the channel**.

- **Paid:** you pay to use someone else's space. Search ads, social ads, sponsorships. Fast, but it stops when you stop paying.
- **Owned:** you control it. Your website, blog, email list, shop window. Slow to build, cheap to keep.
- **Earned:** others spread it for you. Press, reviews, word of mouth, shares. Cannot be bought directly, and builds the most trust.`,
      example: {
        label: "Example (illustrative)",
        text: `The bakery pays for a local Instagram ad (paid), writes a weekly email with the menu (owned), and a food blogger posts about the sourdough (earned). One loaf, three routes to the customer.`
      },
      note: { label: "Key idea", text: "Paid brings speed. Owned brings control. Earned brings trust. Most good plans use a mix." },
      state: {
        hl: "owned",
        labels: { owned: "you control it", paid: "you rent it", earned: "others give it" },
        flows: [fl(["g1", "o1"], 1.5, "sale", [0.8, 0.5]), fl(["g2", "o2"], 2, "sale", [0.8, 0.4]), fl(["g3", "o3"], 0.8, "sale", [0.8, 0.7])]
      }
    },
    {
      tag: "TECHNIQUE",
      title: "The main kinds, in plain words",
      body: `- **Content and SEO:** useful articles and videos that search engines show. Slow, lasting.
- **Paid search and social ads:** instant reach, priced per click or view.
- **Social media:** posts and community. Good for discovery and brand.
- **Email:** messages to people who said yes. Cheap and direct.
- **Influencer and affiliate:** creators and partners promote you, often for a fee or commission.
- **Referral and word of mouth:** customers bring customers.
- **Events, partnerships, PR:** meet people in person, share audiences, earn press.
- **Outbound sales, offline, guerrilla:** direct outreach, flyers, signs, stunts.

**Inbound** pulls people in by helping them. **Outbound** reaches out first.`,
      example: {
        label: "Inbound vs outbound",
        text: `Inbound: a plumber writes "how to bleed a radiator" and gets calls from people who searched it.
Outbound: a plumber knocks on doors in a cold street. Both can work. Inbound is slower to start and cheaper per customer.`
      },
      state: {
        hl: "paid",
        callout: { node: "paid", text: "Reach out, or pull in" },
        flows: [fl(["g1"], 1.5, "msg"), fl(["g2"], 1.5, "msg"), fl(["g3"], 1.5, "msg")]
      }
    },
    {
      tag: "EXAMPLE",
      title: "Choose by goal, audience and budget",
      body: `Ask three questions, in this order.

1. **Goal:** awareness, leads, sales, or repeat orders?
2. **Audience:** where do these people already spend time?
3. **Budget:** how much money and how many hours do you really have?

Then pick the one or two types that fit all three, and put most of the money there.`,
      example: {
        label: "Worked example (illustrative)",
        text: `Bakery goal: 40 new weekly customers within 3 months.
Audience: people within 3 km, aged 25 to 45, active on Instagram and Google Maps.
Budget: $1,200 a month.

Pick two: local social ads (60%) and email plus loyalty card (25%), plus 15% for flyers at the school.
$1,200 \xD7 60% = $720 ads
$1,200 \xD7 25% = $300 email and cards
$1,200 \xD7 15% = $180 flyers`
      },
      note: { label: "Try it", text: "Write your goal, audience and budget in one line each. Cross out every type that does not fit all three." },
      state: {
        hl: "paid",
        calc: ["$1,200 \xD7 60% = $720 ads", "$1,200 \xD7 25% = $300 email, cards", "$1,200 \xD7 15% = $180 flyers"],
        labels: { owned: "25% of budget", paid: "60% of budget", earned: "15% of budget" },
        meters: { owned: 0.25, paid: 0.6, earned: 0.15 },
        flows: [fl(["g2", "o2"], 2, "sale", [0.9, 0.5])]
      },
      metrics: { budget: "$1,200", picked: "3", share: "60%" }
    },
    {
      tag: "PITFALL",
      title: "Doing all of them at once",
      body: `The common mistake is to launch five types in the same week. Time and money get split so thin that none of them works, and you cannot tell which one would have.

- Run **one or two** types for a full cycle, often 8 to 12 weeks.
- Keep notes on cost and results for each.
- Add a new type only when the first has a steady, measured result.`,
      example: {
        label: "Before and after",
        text: `Before: $1,200 split across ads, a blog, influencers, a podcast and flyers. $240 each, and no clear result from any.

After: $900 on local ads and $300 on email for 10 weeks. One clear winner, then a second test.`
      },
      state: {
        hl: "out",
        callout: { node: "out", text: "Focus beats spread" },
        flows: [fl(["g2", "o2"], 2, "sale", [0.9, 0.6])]
      }
    }
  ]
};
var b2b = {
  slug: "b2b-marketing",
  track: "fundamentals",
  title: "B2B Marketing",
  minutes: 10,
  level: "Intermediate",
  hook: "When you sell to a company, a group decides, the sale takes months, and proof matters more than flair.",
  learn: [
    { text: "How B2B buying differs from selling to one person", step: 1 },
    { text: "The buying committee and the proof each role needs", step: 2 },
    { text: "The main B2B channels and ABM", step: 3 },
    { text: "How to count a pipeline from lead to deal", step: 4 },
    { text: "How to align sales and marketing on qualification", step: 5 }
  ],
  metrics: [
    { id: "leads", label: "Leads", icon: "Users" },
    { id: "deals", label: "Deals won", icon: "Handshake" },
    { id: "rev", label: "Yearly revenue", icon: "DollarSign" }
  ],
  scene: b2bScene,
  cheat: [
    "Several people decide: user, champion, economic buyer, blocker. Speak to each.",
    "Expect long cycles and higher prices. Trust is the product.",
    "Proof wins: case studies, numbers, references, clear ROI.",
    "MQL means marketing thinks they fit. SQL means sales agrees. Write the rules down.",
    "Pipeline maths: leads \xD7 each stage rate \xD7 average deal size."
  ],
  steps: [
    {
      tag: "PROBLEM",
      title: "Selling to a business is not selling to a person",
      body: `A business buyer is spending **company money**, so mistakes can cost them their job. That changes everything.

- Several people take part in the decision.
- Prices are higher, and the sale can take weeks or months.
- Buyers compare, ask for references, and need a reason they can defend to their boss.

The message is less "you will love it" and more "here is the risk we remove and the number we improve".`,
      example: {
        label: "Example (illustrative)",
        text: `A company sells booking software to gyms for $500 a month. The gym owner likes the demo, but the manager, the accountant and the front desk team all have a say. The first call is in March and the contract is signed in June.`
      },
      state: { hl: "lead", counts: true, unit: 10, flows: [fl(["a"], 3, "lead", [0.5])] }
    },
    {
      tag: "TECHNIQUE",
      title: "Know the buying committee and give each proof",
      body: `Most B2B deals involve four kinds of people.

- **User:** will use it daily. Cares about ease.
- **Champion:** likes it and pushes inside. Give them tools to sell it.
- **Economic buyer:** signs the budget. Cares about return and risk.
- **Blocker:** worried about security, cost or change. Answer their worry early.

Trust comes from **proof**: case studies with real numbers, references, free trials and a clear ROI.`,
      example: {
        label: "What proof looks like",
        text: `"A gym in Leeds cut missed bookings from 18% to 7% in 3 months. At 400 bookings a month that is 44 more kept sessions."

A one-page case study like this helps the champion and the economic buyer in the same sentence.`
      },
      note: { label: "Key idea", text: "Give your champion what they need to win the argument when you are not in the room." },
      state: {
        hl: "prop",
        labels: { prop: "case study, ROI" },
        flows: [fl(["c"], 2, "msg", [0.7]), fl(["d"], 1.2, "lead", [0.4])]
      }
    },
    {
      tag: "TECHNIQUE",
      title: "B2B channels: LinkedIn, email, webinars, ABM",
      body: `Go where professionals already look for work answers.

- **LinkedIn:** organic posts and targeted ads by job title and company size.
- **Email:** useful guides and short sequences to people who opted in.
- **Webinars and events:** show expertise and collect interested leads.
- **Content and search:** guides that answer the questions buyers ask before they talk to anyone.
- **Account-based marketing (ABM):** pick a short list of ideal companies and aim everything at them, by name.`,
      example: {
        label: "Example (illustrative)",
        text: `The gym software company lists 50 gym chains it wants. Sales emails the owners, LinkedIn ads show only to those companies, and a webinar "Cut no-shows" is sent to their managers. Fewer people, but every one matters.`
      },
      state: {
        hl: "mql",
        callout: { node: "mql", text: "Right people, not most people" },
        flows: [fl(["a"], 2.5, "lead", [0.6]), fl(["b"], 1.2, "msg", [0.5])]
      }
    },
    {
      tag: "EXAMPLE",
      title: "Count the pipeline",
      body: `Pipeline maths turns channel results into revenue. Multiply the leads by the rate at each stage, then by the average deal size.

- **MQL:** a lead marketing judges a good fit and interested.
- **SQL:** an MQL that sales has talked to and accepts as a real chance.`,
      example: {
        label: "Worked example (illustrative)",
        text: `400 leads a quarter.
Lead to MQL 30%: 400 \xD7 30% = 120
MQL to SQL 40%: 120 \xD7 40% = 48
SQL to proposal 75%: 48 \xD7 75% = 36
Proposal to won 33%: 36 \xD7 33% = 12 deals
Average deal $6,000 a year: 12 \xD7 $6,000 = $72,000.

If marketing spent $18,000, cost per deal is $18,000 \xF7 12 = $1,500.`
      },
      state: {
        hl: "won",
        counts: true,
        unit: 10,
        calc: ["400 \xD7 30% \xD7 40% = 48 SQL", "48 \xD7 75% \xD7 33% = 12 deals", "12 \xD7 $6,000 = $72,000"],
        flows: [fl(["a", "b", "c", "d"], 3, "sale", [0.3, 0.4, 0.75, 0.33])]
      },
      metrics: { leads: "400", deals: "12", rev: "$72,000" }
    },
    {
      tag: "PITFALL",
      title: "Marketing and sales that do not agree",
      body: `Marketing hands over lots of "leads". Sales says they are poor and ignores them. Marketing says sales is slow. Both are partly right, because **nobody agreed what a good lead is**.

- Write the MQL and SQL rules together: company size, role, need, timing.
- Agree how fast sales follows up, for example within one working day.
- Meet monthly and review which leads became deals, then fix the rules.`,
      note: { label: "Pitfall", text: "Counting leads without counting deals rewards volume over quality." },
      state: {
        hl: "sql",
        callout: { node: "sql", text: "One shared definition" },
        flows: [fl(["b"], 2, "lead", [0.4]), fl(["c"], 1.5, "lead", [0.75])]
      },
      metrics: { leads: "400", deals: "12" }
    }
  ]
};
var b2c = {
  slug: "b2c-marketing",
  track: "fundamentals",
  title: "B2C Marketing",
  minutes: 9,
  level: "Beginner",
  hook: "When you sell to consumers, decisions are quick and emotional, so brand, proof and repeat purchase do most of the work.",
  learn: [
    { text: "How consumers decide, and how B2C compares with B2B", step: 1 },
    { text: "How brand, story and short video earn attention", step: 2 },
    { text: "How reviews, promotions and pricing psychology help", step: 3 },
    { text: "How to calculate conversion and repeat purchase", step: 4 },
    { text: "How to avoid discount habits and build loyalty", step: 5 }
  ],
  metrics: [
    { id: "orders", label: "First orders", icon: "ShoppingCart" },
    { id: "repeat", label: "Repeat orders", icon: "Repeat" },
    { id: "rev", label: "Revenue", icon: "DollarSign" }
  ],
  scene: b2cScene,
  cheat: [
    "Consumers choose fast and feel first. Make the next step easy and the benefit clear.",
    "Impulse buys need a spark and low risk. Considered buys need proof and comparison.",
    "Tell a story people remember. Show it in short video where they scroll.",
    "Reviews and photos from real buyers beat your own claims.",
    "Count repeat orders. Keeping a customer is cheaper than finding a new one."
  ],
  steps: [
    {
      tag: "PROBLEM",
      title: "Consumers decide fast and feel first",
      body: `Most consumer purchases take minutes or seconds. People decide on feeling, then justify with reasons.

- **Impulse purchases** (a snack, a phone case): low price, low risk, a quick spark is enough.
- **Considered purchases** (a mattress, a laptop): higher price, so people read reviews and compare.

Your job is to match the type. Make impulse buys easy. Give considered buys proof and time.`,
      example: {
        label: "B2B vs B2C",
        text: `B2C: one buyer or a family, minutes to weeks, emotion plus price, reviews and social, lower value per sale.
B2B: a committee, weeks to months, return on investment, case studies and sales calls, higher value per sale.

Same skill, different pace and proof.`
      },
      state: { hl: "see", counts: true, unit: 10, flows: [fl(["a"], 3, "view", [0.5])] }
    },
    {
      tag: "TECHNIQUE",
      title: "Brand, story and short video",
      body: `When products look alike, people pick the one they **remember and like**. That is brand: the feeling and the promise behind the name.

- A clear **story**: who you help, what you stand for, why you exist.
- **Short video** (15 to 45 seconds) on social platforms: show the product being used, a face, a result.
- Be consistent in look and voice, so people know you at a glance.`,
      example: {
        label: "Example (illustrative)",
        text: `A small candle brand posts 20-second clips of pouring wax in a home kitchen, with the founder's voice. People remember "the candles from the kitchen" more than any ad slogan.`
      },
      note: { label: "Key idea", text: "Do not just show the product. Show the moment it improves." },
      state: { hl: "see", callout: { node: "see", text: "Be remembered, not just seen" }, flows: [fl(["a"], 2.5, "view", [0.6])] }
    },
    {
      tag: "TECHNIQUE",
      title: "Reviews, promotions and price psychology",
      body: `People trust other buyers more than brands, so **reviews, photos and ratings** are your strongest proof. Ask every happy customer.

Promotions work when they have a reason and an end date: a launch offer, a bundle, free delivery over a set amount.

Pricing psychology is useful, not magic:
- $19 feels lower than $20.
- A crossed-out "was" price shows a gain, but only if it was real.
- Three options make the middle one look sensible.`,
      example: {
        label: "Before and after",
        text: `Before: "Best candles in town. Buy now!"
After: "4.8 stars from 312 buyers. Free delivery over $35. Launch offer ends Sunday."`
      },
      state: { hl: "trust", labels: { trust: "4.8 stars, 312 reviews" }, flows: [fl(["a"], 2, "view", [0.7]), fl(["b"], 1.5, "lead", [0.6])] }
    },
    {
      tag: "EXAMPLE",
      title: "Count conversion and repeat purchase",
      body: `Two numbers tell most of the B2C story: **conversion rate** (visitors who buy) and **repeat rate** (buyers who come back). Many small shops make more profit from the second than the first.`,
      example: {
        label: "Worked example (illustrative)",
        text: `2,000 visitors a month.
Conversion 2.5%: 2,000 \xD7 2.5% = 50 first orders.
Average order $30: 50 \xD7 $30 = $1,500.
Repeat rate 30%: 50 \xD7 30% = 15 repeat orders = $450.
Total: 65 orders and $1,950, or 1.3 orders per customer.

Raise repeat from 30% to 40% and you get 5 more orders: $150 extra, with no new ad spend.`
      },
      state: {
        hl: "again",
        counts: true,
        unit: 10,
        calc: ["2,000 \xD7 2.5% = 50 first orders", "50 \xD7 30% = 15 repeat orders", "65 orders \xD7 $30 = $1,950"],
        flows: [fl(["a", "b"], 3, "view", [0.3, 0.08]), fl(["c"], 1.2, "sale", [0.3])]
      },
      metrics: { orders: "50", repeat: "15", rev: "$1,950" }
    },
    {
      tag: "PITFALL",
      title: "Discounts as a habit, loyalty as a plan",
      body: `Constant sales teach customers to wait. Margin shrinks and the brand looks cheap.

- Use discounts for a reason: a launch, a bundle, a first order.
- Build loyalty with **small rewards**: a stamp card, early access, a thank-you note, a reminder when it is time to reorder.
- Make it easy to share: a referral code, a review request after delivery.`,
      note: { label: "Pitfall", text: "If every order needs a discount, people are buying the discount, not you." },
      state: { hl: "tell", callout: { node: "tell", text: "Happy buyers bring buyers" }, flows: [fl(["d"], 1.5, "sale", [0.5])] }
    }
  ]
};
var lessonsG = [types, b2b, b2c];

// src/content/lessonsH.ts
var personaScene = chain5("buyer-personas-flow", [
  ["evid", "Evidence", "talk, tickets, data", "Search"],
  ["pat", "Patterns", "what repeats", "Eye"],
  ["pers", "Persona", "one page", "User"],
  ["copy", "Copy", "their words", "Type"],
  ["chan", "Channels", "where they look", "Megaphone"]
]);
var segModelScene = {
  id: "segmentation-models-flow",
  h: 350,
  nodes: [
    { id: "mkt", x: 140, y: 95, label: "Market", sub: "everyone nearby", icon: "Globe", tone: "blue", crowd: true },
    { id: "split", x: 400, y: 95, label: "Split", sub: "pick a model", icon: "Divide", tone: "violet" },
    { id: "test", x: 660, y: 95, label: "Test", sub: "five checks", icon: "ClipboardCheck", tone: "yellow" },
    { id: "size", x: 660, y: 245, label: "Size", sub: "simple arithmetic", icon: "DollarSign", tone: "coral" },
    { id: "pick", x: 400, y: 245, label: "Target", sub: "start with one", icon: "Target", tone: "mint" }
  ],
  links: [
    { id: "a", from: "mkt", to: "split" },
    { id: "b", from: "split", to: "test" },
    { id: "c", from: "test", to: "size" },
    { id: "d", from: "size", to: "pick" }
  ]
};
var personas = {
  slug: "buyer-personas",
  track: "fundamentals",
  title: "Buyer Personas",
  minutes: 10,
  level: "Beginner",
  hook: "A persona is a short, evidence-based picture of one kind of buyer. Done well, it tells you what to say and where to say it.",
  learn: [
    { text: "What a persona is, and what it is not", step: 1 },
    { text: "How to build one from real evidence", step: 2 },
    { text: "The fields that matter, with a worked example", step: 3 },
    { text: "Jobs-to-be-done, negative personas and B2B", step: 4 },
    { text: "How to use a persona, and the stereotype trap", step: 5 }
  ],
  metrics: [
    { id: "src", label: "Evidence sources", icon: "Library" },
    { id: "quotes", label: "Customer quotes", icon: "Users" },
    { id: "pers", label: "Personas", icon: "User" }
  ],
  scene: personaScene,
  cheat: [
    "A persona is a summary of patterns in real customers, not a made-up character.",
    "Build it from at least five conversations plus tickets, reviews and data.",
    "Fields that matter: goal, trigger, pains, objections, where they look, who decides, their words.",
    "Write the job they hire your product to do, not only who they are.",
    "Name a negative persona: the person you are not trying to win.",
    "Check every persona claim against evidence. Stereotypes are not evidence."
  ],
  steps: [
    {
      tag: "PROBLEM",
      title: "A persona is a summary of patterns, not a character",
      body: `A **buyer persona** is a short description of one type of customer, built from what real customers said and did. Its job is simple: help everyone on the team make the same decision about words, offers and channels.

It is **not** a stock photo with a name and a hobby list. "Marketing Mia, 32, loves yoga and lattes" tells you nothing about why she buys.

A useful persona answers one question: what would this person need to hear to say yes?`,
      example: {
        label: "Example (illustrative)",
        text: `A bakery says "our customer is a woman aged 25 to 45". That is a demographic, and it does not help write a single sign. The persona "office organiser who must feed 12 people by Friday and cannot get it wrong" does.`
      },
      note: { label: "Key idea", text: "Describe motivation and situation first. Age and gender rarely explain a purchase." },
      state: { hl: "pers", flows: [fl(["a"], 2, "view", [0.9]), fl(["b"], 1.5, "msg")] }
    },
    {
      tag: "TECHNIQUE",
      title: "Build it from evidence you already have",
      body: `Start with what is near you. Each source shows a different side of the buyer.

- **Interviews:** five to eight short calls with recent customers. Ask what happened before they bought.
- **Support tickets and chats:** the exact questions and complaints.
- **Reviews:** yours and your competitors', for words and disappointments.
- **Sales calls and emails:** objections and the questions asked before a yes.
- **Analytics:** which pages, searches and sources the buyers used.

Highlight phrases that repeat. A pattern is something you hear **three or more times**.`,
      example: {
        label: "Worked example (illustrative)",
        text: `Sources: 6 interviews, 40 support tickets, 25 reviews, 10 sales emails.
In 11 of the 40 tickets: "Can you deliver by Thursday?"
In 9 of the 25 reviews: "Arrived on time for our meeting."

Pattern: timing matters more than price for this group.`
      },
      state: {
        hl: "evid",
        calc: ["6 interviews + 40 tickets", "+ 25 reviews + 10 emails", "= 4 sources, 81 pieces of evidence"],
        flows: [fl(["a"], 2, "msg"), fl(["b"], 1.2, "lead", [0.5])]
      },
      metrics: { src: "4", quotes: "81" }
    },
    {
      tag: "EXAMPLE",
      title: "The fields that matter, in one page",
      body: `Keep the persona to a page. Use these fields and cut the rest.

- **Goal:** what they are trying to get done.
- **Trigger:** the event that makes them start looking.
- **Pains:** what is hard or risky today.
- **Objections:** reasons they might not choose you.
- **Where they look:** places they search and ask.
- **Who decides:** who uses it, who pays, who can veto.
- **Their words:** phrases copied from real quotes.`,
      example: {
        label: "Short persona (illustrative): the office organiser",
        text: `Goal: feed 12 colleagues on Friday without fuss.
Trigger: a client visit was just added to the calendar.
Pains: late delivery, forgotten allergies, no invoice.
Objections: "Is it too expensive for a lunch?"
Where they look: Google Maps search, a colleague's tip.
Who decides: she picks, the manager approves above $150.
Their words: "order by Wednesday", "something for everyone".`
      },
      state: { hl: "pers", flows: [fl(["b"], 1.5, "msg"), fl(["c"], 2, "lead", [0.6])] }
    },
    {
      tag: "TECHNIQUE",
      title: "Jobs, negative personas and B2B",
      body: `**Jobs-to-be-done:** people "hire" a product to make progress. Write it as: *When [situation], I want to [motivation], so I can [outcome].* The job often matters more than the person.

**Negative persona:** the buyer you should not chase, for example a bargain hunter who will never pay your price or someone who needs a feature you will not build. It stops you wasting ads.

**B2B:** there are several people. Write a persona for the **user**, the **buyer** who holds the budget, and any **blocker** such as IT or legal. Each has different goals and objections.`,
      example: {
        label: "Job statement (illustrative)",
        text: `When a client visit is added to my calendar, I want food ordered in two minutes, so I look organised and do not spend my morning on it.

Negative persona: the person who only wants the cheapest sandwich platter and compares five prices.`
      },
      note: { label: "B2B tip", text: "If the user and the buyer are different people, your page must speak to both." },
      state: { hl: "pat", callout: { node: "pat", text: "Job, not just person" }, flows: [fl(["a"], 1.5, "view"), fl(["b"], 1.5, "msg")] }
    },
    {
      tag: "PITFALL",
      title: "Use it in copy and channels, and avoid stereotypes",
      body: `Put the persona to work. Open the copy with the **trigger**. Use **their words** in headlines. Answer the top **objection** near the button. Pick channels from **where they look**, not from where you are comfortable.

The pitfall is inventing a persona from stereotypes, such as "young people use TikTok". If you cannot point to a quote, a ticket or a data point behind a line, mark it as a guess and test it.`,
      example: {
        label: "Before and after",
        text: `Before: "Delicious catering for every occasion."
After: "Lunch for 12, ordered by Wednesday, with an invoice and every allergy labelled."

The second line uses the trigger, the pains and her own words.`
      },
      note: { label: "Try it", text: "Mark each line of your persona as Evidence or Guess. Turn every Guess into a question for your next customer call." },
      state: {
        hl: "chan",
        callout: { node: "chan", text: "Go where they look" },
        flows: [fl(["c"], 1.5, "msg"), fl(["d"], 2, "sale", [0.7])]
      },
      metrics: { pers: "1" }
    }
  ]
};
var segModels = {
  slug: "segmentation-models",
  track: "fundamentals",
  title: "Segmentation Models",
  minutes: 11,
  level: "Intermediate",
  hook: "There are many ways to split a market. Learn the main models, test each segment, and size it with simple arithmetic.",
  learn: [
    { text: "The main segmentation models", step: 1 },
    { text: "B2B firmographics and needs-based splits", step: 2 },
    { text: "RFM scoring with a small table", step: 3 },
    { text: "Five tests for a segment worth targeting", step: 4 },
    { text: "How to size a segment, and the tiny segment trap", step: 5 }
  ],
  metrics: [
    { id: "score", label: "RFM score", icon: "Star" },
    { id: "seg", label: "Segment size", icon: "Users" },
    { id: "rev", label: "Yearly revenue", icon: "DollarSign" }
  ],
  scene: segModelScene,
  cheat: [
    "Models: demographic, geographic, psychographic, behavioural, needs-based, firmographic.",
    "Behaviour splits by usage, loyalty and purchase stage predict action best.",
    "RFM: score Recency, Frequency and Monetary value from 1 to 5.",
    "A good segment is measurable, reachable, big enough, different and profitable.",
    "Size = market \xD7 share that fits \xD7 share you can reach \xD7 share you win \xD7 value.",
    "Start with a few segments. Many tiny ones cost more than they earn."
  ],
  steps: [
    {
      tag: "TECHNIQUE",
      title: "Six ways to split a market",
      body: `Segmentation divides a market into groups that respond differently. The existing lesson on segmentation covers why. Here are the models in more depth.

- **Demographic:** age, income, job, household.
- **Geographic:** city, neighbourhood, climate, language.
- **Psychographic:** values, interests, attitudes.
- **Behavioural:** usage level, loyalty, purchase stage, occasion.
- **Needs-based:** the problem they want solved.
- **Firmographic (B2B):** company size, industry, role.

Behaviour and needs usually predict purchases better than demographics.`,
      example: {
        label: "Example: a local gym (illustrative)",
        text: `Demographic: adults 25 to 40.
Geographic: within 3 km.
Behavioural: members who visited 8+ times last month.
Needs-based: "I want to be fit for my wedding in 4 months".

The last two tell you what to say, the first two only whom to say it to.`
      },
      state: { hl: "split", flows: [fl(["a"], 2, "view", [0.9]), fl(["b"], 1.5, "lead", [0.6])] }
    },
    {
      tag: "EXAMPLE",
      title: "Behaviour, needs and B2B firmographics",
      body: `Behavioural splits are practical because you can measure them.

- **Usage:** heavy, light, non-users.
- **Loyalty:** first-time, repeat, lapsed.
- **Purchase stage:** just browsing, comparing, ready to buy.

In B2B, **firmographics** play the role of demographics: company size, industry and the role of the person you talk to. A 5-person studio and a 500-person firm buy differently even in the same industry.`,
      example: {
        label: "Example: accounting software (illustrative)",
        text: `Size: freelancers vs 10 to 50 staff.
Industry: creative studios vs building firms.
Role: owner (cares about cost) vs finance lead (cares about reports).

Three different headlines for the same product.`
      },
      note: { label: "Key idea", text: 'Use two or three variables at once, for example "owners of 10 to 50 person studios who are comparing tools".' },
      state: { hl: "split", callout: { node: "split", text: "Mix two or three variables" }, flows: [fl(["a"], 1.5, "msg"), fl(["b"], 1.5, "lead")] }
    },
    {
      tag: "EXAMPLE",
      title: "RFM: score customers by what they did",
      body: `**RFM** ranks existing customers by three behaviours:

- **Recency:** how recently they bought.
- **Frequency:** how often they buy.
- **Monetary:** how much they spend.

Give each a score from 1 (weak) to 5 (strong), then read the pattern. 5-5-5 is your best customers. 1-3-3 bought a while ago and is slipping away.`,
      example: {
        label: "Worked scoring (illustrative)",
        text: `Customer | Last order | Orders/yr | Spend | R F M | Sum
Anna | 4 days | 14 | $620 | 5 5 5 | 15
Ben | 20 days | 6 | $240 | 4 3 3 | 10
Cara | 200 days | 5 | $300 | 1 3 3 | 7
Dev | 10 days | 1 | $30 | 5 1 1 | 7

Anna: reward and ask for referrals. Cara: win-back offer. Dev: help him buy a second time.`
      },
      state: {
        hl: "size",
        calc: ["Anna 5 + 5 + 5 = 15", "Ben 4 + 3 + 3 = 10", "Cara 1 + 3 + 3 = 7, Dev 5 + 1 + 1 = 7"],
        flows: [fl(["c"], 1.5, "sale", [0.8])]
      },
      metrics: { score: "15 / 10 / 7" }
    },
    {
      tag: "TECHNIQUE",
      title: "Five tests for a segment worth targeting",
      body: `Not every split is useful. Before you invest, check the segment is:

- **Measurable:** you can tell who is in it and count them.
- **Reachable:** a channel exists where you can talk to them.
- **Big enough:** enough people to pay for your effort.
- **Different:** they respond to a different message or offer.
- **Profitable:** value per customer is higher than the cost to win them.

A segment that fails one test needs a fix. One that fails two should be dropped.`,
      example: {
        label: 'Test: "dog owners who want fresh food" (illustrative)',
        text: `Measurable: yes, pet shop loyalty cards.
Reachable: yes, vet clinics and local groups.
Big enough: about 2,000 in the city.
Different: they care about ingredients, not price.
Profitable: $45 a month against a $60 cost to win.

5 of 5. A good first target.`
      },
      note: { label: "Try it", text: "Score your own segment 1 to 5 on each test and fix the lowest score first." },
      state: {
        hl: "test",
        callout: { node: "test", text: "Fail two, drop it" },
        flows: [fl(["b"], 2, "lead", [0.7]), fl(["c"], 1.5, "sale", [0.6])]
      }
    },
    {
      tag: "PITFALL",
      title: "Size it, then resist tiny segments",
      body: `Sizing is a chain of shares. Start from the whole market and narrow step by step, then multiply by value.

The pitfall is **too many tiny segments**. Each one needs its own message, page and tests. If a segment cannot cover that work, merge it into a neighbour. Three to five segments are plenty for a small team.`,
      example: {
        label: "Worked example (illustrative)",
        text: `City: 10,000 dog owners.
Want fresh food: 20% = 2,000.
Reachable: 50% = 1,000.
You can win: 8% = 80 customers.
Value: 80 \xD7 $45 \xD7 12 = $43,200 a year.

If you split this into 8 sub-segments, each has about 10 customers. That is not enough to learn from or to pay for a page.`
      },
      state: {
        hl: "pick",
        calc: ["10,000 \xD7 20% \xD7 50% = 1,000", "1,000 \xD7 8% = 80 customers", "80 \xD7 $45 \xD7 12 = $43,200 a year"],
        flows: [fl(["c"], 1.5, "lead", [0.8]), fl(["d"], 1.5, "cash")]
      },
      metrics: { seg: "1,000", rev: "$43,200" }
    }
  ]
};
var lessonsH = [personas, segModels];

// src/content/lessonsI.ts
var metaSetupScene = {
  id: "meta-business-basics-flow",
  h: 350,
  nodes: [
    { id: "port", x: 140, y: 95, label: "Business portfolio", sub: "owns the assets", icon: "Store", tone: "blue" },
    { id: "suite", x: 400, y: 95, label: "Business Suite", sub: "posts + inbox", icon: "Mail", tone: "violet" },
    { id: "ads", x: 660, y: 95, label: "Ads Manager", sub: "paid campaigns", icon: "Megaphone", tone: "yellow" },
    { id: "site", x: 140, y: 245, label: "Your website", sub: "visitors act", icon: "Globe", tone: "coral", crowd: true },
    { id: "events", x: 400, y: 245, label: "Pixel + CAPI", sub: "Events Manager", icon: "Target", tone: "mint" },
    { id: "aud", x: 660, y: 245, label: "Audiences", sub: "who to reach", icon: "Users", tone: "blue" }
  ],
  links: [
    { id: "a", from: "port", to: "suite" },
    { id: "b", from: "suite", to: "ads" },
    { id: "c", from: "site", to: "events" },
    { id: "d", from: "events", to: "aud" },
    { id: "e", from: "aud", to: "ads" }
  ]
};
var metaCampaignScene = chain5("perfect-meta-campaign-flow", [
  ["obj", "Objective", "one goal", "Target"],
  ["aud", "Audience", "who sees it", "Users"],
  ["bud", "Budget", "test size", "DollarSign"],
  ["cre", "Creative", "hook + offer", "Video"],
  ["opt", "Measure", "keep or kill", "ClipboardCheck"]
]);
var metaBasics = {
  slug: "meta-business-basics",
  track: "online",
  title: "Meta Business Suite & Pixel",
  minutes: 10,
  level: "Intermediate",
  hook: "Before you spend on Meta ads, set up the accounts and tracking properly, or you will pay to learn nothing.",
  learn: [
    { text: "What the Business portfolio holds and who owns it", step: 1 },
    { text: "When to use Business Suite and when to use Ads Manager", step: 2 },
    { text: "What the Pixel and the Conversions API do, and why you want both", step: 3 },
    { text: "Why domain verification and consent matter", step: 4 },
    { text: "The four kinds of audience", step: 5 },
    { text: "A simple set-up checklist", step: 6 }
  ],
  metrics: [
    { id: "assets", label: "Assets", icon: "Store" },
    { id: "events", label: "Events seen", icon: "Target" },
    { id: "size", label: "Audience", icon: "Users" }
  ],
  scene: metaSetupScene,
  cheat: [
    "The business portfolio owns the Page, Instagram account, ad account and payment method, not a person.",
    "Business Suite is for organic posts and messages. Ads Manager is for paid campaigns.",
    "Use the Pixel and the Conversions API together, and deduplicate with an event ID.",
    "Verify your domain, ask for consent where the law requires it, and send only the data you need.",
    "Audiences: core, custom, lookalike. Start broad, and keep your customer list clean."
  ],
  steps: [
    {
      tag: "PROBLEM",
      title: "One company, many accounts, one place to own them",
      body: `Meta runs Facebook, Instagram, Messenger and WhatsApp. One ad campaign can reach people on several of them. Small businesses often start with a personal profile and a few loose accounts, and then lose access when one person leaves.

The fix is a **Business portfolio** (formerly called Business Manager). It is the container that owns your business assets:

- Facebook Page and Instagram account
- Ad account
- Payment method
- People and their roles

Button names change from time to time. The ideas stay the same.`,
      example: {
        label: "Example (illustrative)",
        text: `A bakery has one portfolio. Inside it: the Page, the Instagram account, one ad account and one card. The owner is admin. A freelancer gets access to ads only, and it can be removed in one click when the job ends.`
      },
      note: { label: "Key idea", text: "Business assets belong to the portfolio, not to one person." },
      state: { hl: "port", flows: [fl(["a"], 1.5, "msg")] },
      metrics: { assets: "4" }
    },
    {
      tag: "TECHNIQUE",
      title: "Business Suite for organic, Ads Manager for paid",
      body: `**Business Suite** is the everyday tool: schedule posts, answer comments and read messages from Facebook, Instagram, Messenger and sometimes WhatsApp in one inbox.

**Ads Manager** is where paid campaigns are built, budgeted and measured.

Give people the least access they need. Someone who answers messages does not need to see the card or change ads.`,
      example: {
        label: "Who gets what (illustrative)",
        text: `Owner: full control of the portfolio.
Community helper: inbox and posting only.
Freelance media buyer: ads only, no payment settings.

Check the list every few months and remove people who have left.`
      },
      state: { hl: "suite", flows: [fl(["a"], 1.5, "msg"), fl(["b"], 1.2, "msg")] }
    },
    {
      tag: "TECHNIQUE",
      title: "The Pixel and the Conversions API",
      body: `**Events Manager** is where you connect tracking. Two tools send the same kind of signal:

- The **Pixel** is a small code snippet in the browser. It reports actions on your site.
- The **Conversions API** sends events from your server, so browser limits and blockers affect it less.

Use **both**, and give each event the same event ID so Meta counts it once. Standard events include PageView, ViewContent, AddToCart, Lead and Purchase.`,
      example: {
        label: "Worked example (illustrative)",
        text: `50 real purchases this week.
Pixel alone records 38 of them.
With the Conversions API added and deduplicated: 47.

Without an event ID, the same purchase could be counted twice: 38 + 47 = 85, which is wrong.`
      },
      state: {
        hl: "events",
        calc: ["Pixel alone: 38 of 50", "Pixel + server, deduplicated: 47 of 50", "No event ID: 38 + 47 = 85 (double)"],
        flows: [fl(["c"], 2, "visit", [0.8]), fl(["d"], 1.2, "lead")]
      },
      metrics: { events: "47" }
    },
    {
      tag: "PITFALL",
      title: "Verify your domain and respect consent",
      body: `**Domain verification** proves the website is yours. It protects your events and helps Meta trust them.

**Consent** is about people. Many countries and regions require a notice, and often an opt-in, before tracking cookies or sharing data with ad platforms. Rules differ and change, so ask a professional for your situation.

- Show a clear privacy policy and a cookie banner that works.
- Send only the data you need.
- Never send sensitive data such as health details.`,
      note: { label: "Pitfall", text: "Pasting a Pixel snippet and ignoring consent can create legal risk and bad data. Set up both." },
      state: { hl: "events", callout: { node: "events", text: "Verify + consent first" }, flows: [fl(["c"], 1.5, "visit", [0.9])] }
    },
    {
      tag: "TECHNIQUE",
      title: "Four kinds of audience",
      body: `An audience is the group of people your ad can reach.

- **Core:** chosen by place, age, language and interests.
- **Custom:** people who visited your site, engaged with your Page or video, or are on your customer list.
- **Lookalike:** people similar to a source audience, such as your best customers.
- **Retargeting:** a custom audience of people who already know you.

A clean, large source gives a better lookalike.`,
      example: {
        label: "Worked example (illustrative)",
        text: `Customer list: 1,000 emails.
Matched to accounts: 1,000 \xD7 60% = 600 people.

That custom audience can be used for retargeting, excluded from a "new customers" campaign, or used as the source of a lookalike.`
      },
      state: {
        hl: "aud",
        calc: ["1,000 emails \xD7 60% match = 600 people"],
        flows: [fl(["c", "d", "e"], 1.5, "lead", [0.9, 0.7, 0.9])]
      },
      metrics: { size: "600" }
    },
    {
      tag: "EXAMPLE",
      title: "A simple set-up checklist",
      body: `Do it in this order, and write down who owns each login.

1. Create the Business portfolio with a business email.
2. Add your Page and Instagram account.
3. Add an ad account and a payment method.
4. Add people with the least access they need.
5. Verify your domain.
6. Install the Pixel and the Conversions API, then test events.
7. Add a consent banner and privacy policy.
8. Build a first custom audience.`,
      example: {
        label: "Test it (illustrative)",
        text: `Open your site, add a product to the cart, and check that Events Manager shows ViewContent and AddToCart within a few minutes. If it shows nothing, fix tracking before you spend.`
      },
      state: { hl: "ads", flows: [fl(["c", "d", "e"], 1.5, "sale", [0.9, 0.8, 0.9])] }
    }
  ]
};
var metaCampaign = {
  slug: "perfect-meta-campaign",
  track: "online",
  title: "Build the Perfect Meta Campaign",
  minutes: 11,
  level: "Intermediate",
  hook: "A repeatable five-step method: one goal, one audience, a test budget you can afford, one clear creative, and patient measuring.",
  learn: [
    { text: "How to match one objective to your goal, and the three levels", step: 1 },
    { text: "How to choose and shape an audience", step: 2 },
    { text: "How to size a test budget with arithmetic", step: 3 },
    { text: "How to build a creative that earns the first two seconds", step: 4 },
    { text: "How to read the numbers and decide to keep, kill or scale", step: 5 },
    { text: "A launch checklist and the pitfall to avoid", step: 6 }
  ],
  metrics: [
    { id: "spend", label: "Spend", icon: "DollarSign" },
    { id: "cpc", label: "CPC", icon: "MousePointerClick" },
    { id: "cpa", label: "CPA", icon: "ShoppingCart" },
    { id: "roas", label: "ROAS", icon: "Divide" }
  ],
  scene: metaCampaignScene,
  cheat: [
    "One campaign, one objective, one business goal.",
    "Start broad, exclude existing customers, and watch frequency.",
    "Budget for the test: target CPA \xD7 the conversions you need to learn.",
    "Hook in two seconds, one message, one clear call to action.",
    "Wait several days, change one thing at a time, and know your break-even ROAS."
  ],
  steps: [
    {
      tag: "TECHNIQUE",
      title: "Step 1: one objective, three levels",
      body: `Meta builds a campaign on three levels:

- **Campaign:** the objective (awareness, traffic, engagement, leads or sales).
- **Ad set:** audience, placements, budget and schedule.
- **Ad:** the creative and the call to action.

Pick the objective that matches the business goal. Meta then looks for the people most likely to take that action.`,
      example: {
        label: "Before and after",
        text: `Before: the goal is online sales, but the objective is "traffic". Meta finds people who click and browse, not people who buy.

After: the objective is "sales", optimised for Purchase. Same shop, different people reached.`
      },
      note: { label: "Key idea", text: "Choose the objective by the result you want to pay for." },
      state: { hl: "obj", flows: [fl(["a"], 1.5, "msg")] }
    },
    {
      tag: "TECHNIQUE",
      title: "Step 2: audience, size and exclusions",
      body: `Four options, from widest to closest:

- **Broad:** only place and age. Meta finds buyers using your tracking.
- **Interest:** people grouped by topics.
- **Lookalike:** people similar to your customers.
- **Retargeting:** people who already know you.

Start broad or lookalike for new customers, retargeting for warm ones. **Exclude** current customers from acquisition ads. Keep the audience large enough: a tiny one repeats the ad to the same people.`,
      example: {
        label: "Worked example (illustrative)",
        text: `Audience of 5,000 people, 14,000 impressions in a week.
Frequency = 14,000 \xF7 5,000 = 2.8 per person.

The same ad with a 500,000 audience: 14,000 \xF7 500,000 = 0.03 per person. Plenty of room.`
      },
      state: {
        hl: "aud",
        calc: ["14,000 \xF7 5,000 = 2.8 frequency", "14,000 \xF7 500,000 = 0.03 frequency"],
        flows: [fl(["a"], 1.5, "msg"), fl(["b"], 1.5, "visit", [0.9])]
      }
    },
    {
      tag: "EXAMPLE",
      title: "Step 3: placements and budget",
      body: `Start with automatic placements, so Meta can find the cheapest results. Choose a **daily** budget for tests, or a **lifetime** budget when you have a fixed total and an end date.

An ad set needs time and results to learn. Meta describes a **learning phase** and commonly points to roughly 50 conversions in a week. Check the current guidance, because it can change.`,
      example: {
        label: "Worked example (illustrative)",
        text: `Target CPA $20. 50 conversions \xD7 $20 = $1,000 a week = $143 a day.

You can only spend $20 a day: $140 a week. That buys about 7 purchases, not 50.

Option: optimise for AddToCart at about $5 each. 50 \xD7 $5 = $250 a week, about $36 a day. Still more than $20, so run it longer or accept slower learning.`
      },
      note: { label: "Try it", text: "Write your CPA target first. Then multiply by the conversions you need." },
      state: {
        hl: "bud",
        calc: ["50 \xD7 $20 = $1,000 a week", "$1,000 \xF7 7 = $143 a day", "$20 \xD7 7 = $140 buys about 7 purchases"],
        flows: [fl(["b"], 1.5, "cash"), fl(["c"], 1.5, "cash", [0.8])]
      },
      metrics: { spend: "$140" }
    },
    {
      tag: "TECHNIQUE",
      title: "Step 4: a creative that earns two seconds",
      body: `People scroll fast. The first two seconds decide whether they stop.

- **Hook:** show the result or the problem at once.
- **One message:** one offer per ad.
- **Formats:** image, short video, carousel, UGC (a real customer filmed on a phone).
- **Safe areas:** keep text away from the edges, where the app interface covers it.
- **Captions:** many people watch with the sound off.
- **Call to action:** say what happens next.`,
      example: {
        label: "Before and after",
        text: `Before: a logo for three seconds, then a list of ten products.

After: a close-up of a warm loaf being cut, with the words "Fresh sourdough, delivered by 8 am", captions on, and a "Shop now" button.

Make two or three variations to test.`
      },
      state: { hl: "cre", flows: [fl(["c"], 1.5, "msg"), fl(["d"], 1.5, "view", [0.9])] }
    },
    {
      tag: "EXAMPLE",
      title: "Step 5: measure and decide",
      body: `Read the chain from the top:

- **CPM:** cost per 1,000 impressions.
- **CTR:** clicks \xF7 impressions.
- **CPC:** spend \xF7 clicks.
- **Conversion rate:** purchases \xF7 clicks.
- **CPA:** spend \xF7 purchases.
- **ROAS:** revenue \xF7 spend.

Break-even ROAS = 1 \xF7 profit margin.`,
      example: {
        label: "Worked example (illustrative)",
        text: `$20 a day for 7 days = $140. CPM $10.
Impressions: $140 \xF7 $10 \xD7 1,000 = 14,000.
CTR 2%: 14,000 \xD7 2% = 280 clicks. CPC = $140 \xF7 280 = $0.50.
Conversion rate 2.5%: 280 \xD7 2.5% = 7 purchases. CPA = $140 \xF7 7 = $20.

Price $50, margin 40%: $20 profit a sale. Break-even CPA = $20. Revenue 7 \xD7 $50 = $350. ROAS = $350 \xF7 $140 = 2.5 = break-even (1 \xF7 0.40).`
      },
      state: {
        hl: "opt",
        calc: ["14,000 \xD7 2% = 280 clicks, CPC $0.50", "280 \xD7 2.5% = 7 purchases, CPA $20", "ROAS 2.5 = break-even (1 \xF7 40%)"],
        flows: [fl(["d"], 1.5, "view"), fl(["a", "b", "c", "d"], 1.2, "sale", [0.9, 0.8, 0.5, 0.3], true)]
      },
      metrics: { spend: "$140", cpc: "$0.50", cpa: "$20", roas: "2.5" }
    },
    {
      tag: "PITFALL",
      title: "Wait, change one thing, then use a launch checklist",
      body: `The classic mistake is editing ads every day. Big edits can restart learning, and you never see what worked. Wait several days, or until you have enough conversions. Change **one thing** at a time.

- **Kill:** spend of 2\xD7 target CPA ($40) with no purchase.
- **Scale:** raise budget by about 20% every few days while CPA holds.
- **Fatigue:** frequency up and CTR down means a fresh creative.

**Launch checklist:** objective, tracking tested, audience excludes customers, budget sized, two creatives, rules written down.`,
      note: { label: "Pitfall", text: "Break-even is not failure for a test. A test that earns its spend back while it learns is a fair start." },
      state: { hl: "opt", callout: { node: "opt", text: "One change at a time" }, flows: [fl(["d"], 1.5, "sale", [0.9])] }
    }
  ]
};
var lessonsI = [metaBasics, metaCampaign];

// src/content/lessonsJ.ts
var guerrillaScene = chain5(
  "guerrilla-marketing-flow",
  [
    ["idea", "One idea", "simple, surprising", "Lightbulb"],
    ["place", "Real place", "where they are", "Map"],
    ["hook", "Hook", "worth sharing", "Zap"],
    ["capture", "Capture", "photo, video, code", "Camera"],
    ["result", "Result", "sign-ups, sales", "Target"]
  ],
  true
);
var campaignScene2 = chain5(
  "influencer-campaigns-flow",
  [
    ["fit", "Creator fit", "audience match", "Search"],
    ["brief", "Brief", "goal, message", "FileText"],
    ["deal", "Deal", "fee, rights", "Handshake"],
    ["post", "Post", "labelled, tracked", "Video"],
    ["result", "Results", "sales, ROAS", "Target"]
  ],
  true
);
var guerrilla = {
  slug: "guerrilla-marketing",
  track: "promotion",
  title: "Guerrilla Marketing",
  minutes: 10,
  level: "Intermediate",
  hook: "When you cannot buy attention, earn it with a surprising idea in the right place, as long as you stay safe, legal and ready to follow up.",
  learn: [
    { text: "What guerrilla marketing is, and what it is not", step: 1 },
    { text: "The main forms you can choose from", step: 2 },
    { text: "The four-part formula behind a good one", step: 3 },
    { text: "How to plan one with a budget and a timeline", step: 4 },
    { text: "Legal and safety limits, and the follow-up trap", step: 5 },
    { text: "How to measure the result in cost per result", step: 6 }
  ],
  metrics: [
    { id: "cost", label: "Total cost", icon: "DollarSign" },
    { id: "signups", label: "Sign-ups", icon: "Users" },
    { id: "cpr", label: "Cost per redemption", icon: "Target" }
  ],
  scene: guerrillaScene,
  cheat: [
    "Swap media budget for surprise, creativity and the right place.",
    "Formula: real audience in a real place, one clear idea, a hook worth sharing, a cheap way to capture it.",
    "Plan the money and the dates: costs added up, weeks counted back from the day.",
    "Check permits, property, safety and local rules first. Never deceive or harm anyone.",
    "Give every stunt a next step: a code, a link or a sign-up. Cost per result = total cost \xF7 results."
  ],
  steps: [
    {
      tag: "PROBLEM",
      title: "No media budget? Use surprise and place",
      body: `Paid ads buy attention with money. **Guerrilla marketing** tries to earn it with an unexpected idea, shown in a place where it feels natural and a little surprising.

It is not about being loud or rude. The best examples are simple: a small thing, in the right spot, that people want to photograph and tell a friend about.

Small businesses use it because it costs more imagination than cash. But it still needs a plan, a budget and a way to count what happened.`,
      example: {
        label: "Example (illustrative)",
        text: `A bakery wants new customers on a quiet street. Instead of paying for ads, it puts a warm "bread bench" outside with a sign: "Sit. Smell. Free slice if you ask." Passers-by stop, smile, and a few post a photo.`
      },
      note: { label: "Key idea", text: "Money buys reach. Guerrilla marketing earns it with an idea, a place and timing." },
      state: { hl: "idea", counts: true, unit: 1, flows: [fl(["a"], 2, "view", [0.9])] }
    },
    {
      tag: "TECHNIQUE",
      title: "Seven forms to choose from",
      body: `Pick the form that fits your audience and your budget.

- **Street and ambient:** a bench, a sign or a display that changes how a place looks.
- **Stunts and flash events:** a short surprise at a set time.
- **Stickers and posters:** cheap, placed only where allowed.
- **Projection and installations:** light or objects that make people look up.
- **Ambush and piggyback:** joining a big event nearby, without claiming to be part of it.
- **Viral moments:** something made to be filmed and shared.
- **Product sampling:** let people try it where they already are.`,
      example: {
        label: "Matching form to business (illustrative)",
        text: `Bakery: sampling and a flash event.
Bike shop: a "free tyre check" stand next to a cycle path.
Gym: chalk-free stencil messages on private walls, with the owner's written permission.`
      },
      state: { hl: "place", flows: [fl(["a"], 2, "msg"), fl(["b"], 1.5, "view")] }
    },
    {
      tag: "TECHNIQUE",
      title: "The formula: four parts, all needed",
      body: `A good guerrilla idea has four parts. If one is missing, it usually falls flat.

1. **A real audience in a real place.** Go where your buyers already walk, wait or gather.
2. **One clear idea.** If it needs explaining, it is too complicated.
3. **A hook people want to share.** Surprise, humour, beauty or a small reward.
4. **A cheap way to capture it.** A phone camera, a hashtag, a code on a card.

The last part is what turns a nice moment into reach and results.`,
      example: {
        label: "Before and after",
        text: `Before: "We will hand out flyers downtown."
After: "Friday at 12:30, in the market square, we give a free warm slice to anyone who brings a coin as a 'ticket'. A helper films the reactions. Each slice comes with a card with the code BREAD10."`
      },
      state: {
        hl: "hook",
        callout: { node: "hook", text: "Why would anyone share it?" },
        flows: [fl(["a"], 1.5, "msg"), fl(["b"], 1.5, "msg"), fl(["c"], 1.5, "view")]
      }
    },
    {
      tag: "EXAMPLE",
      title: "Plan it with a budget and a timeline",
      body: `Write the costs line by line, add them up, and count weeks backwards from the day. A plan fits on one page.

**Timeline:**
- Week 1: idea, location, permission request.
- Week 2: build or buy materials, brief the helpers, test it once.
- Day of: run it, film it, hand out codes.
- Week after: post the best clips, send follow-ups, count results.`,
      example: {
        label: "Worked example (illustrative budget)",
        text: `Stall fee or permit: $50
Samples: 120 \xD7 $0.80 = $96
Signs and code cards: $64
Helpers: 2 people \xD7 3 hours \xD7 $15 = $90

Total: 50 + 96 + 64 + 90 = $300.
Add a 10% buffer: $300 \xD7 1.10 = $330 to hold in reserve.`
      },
      state: {
        hl: "capture",
        calc: ["50 + 96 + 64 + 90 = $300", "$300 \xD7 1.10 = $330 with buffer"],
        flows: [fl(["b"], 1.5, "cash"), fl(["c"], 1.5, "cash")]
      },
      metrics: { cost: "$300" }
    },
    {
      tag: "PITFALL",
      title: "Know your limits, and give people a next step",
      body: `Rules differ by country and by city, so this is general caution, not legal advice. Ask the local authority or the property owner before you start.

- **Permits:** many public spaces need one for events, stands or sampling.
- **Property:** never paint, stick or project on property without permission.
- **Safety:** keep exits clear, avoid blocking paths, think about crowds, weather and food rules.
- **No deception, no harm:** do not fake emergencies or frighten people.
- **Brand risk:** if it goes wrong, the story is the mistake, not the idea.`,
      example: {
        label: "Two ways it goes wrong (illustrative)",
        text: `A shop sprays stencils on a pavement with no permission. It gets a fine, an angry local post, and the opposite of good will.

Another team runs a lovely flash event, 1,200 people see the video, and nobody can tell what to do next. No code, no link, no sign-up: fun, but nothing to count.`
      },
      note: { label: "Pitfall", text: "A stunt with no follow-up path is a cost, not a campaign. Add a code, a link or a sign-up before you go." },
      state: {
        hl: "capture",
        callout: { node: "capture", text: "Permission, safety, next step" },
        flows: [fl(["c"], 1.5, "msg", [0.7]), fl(["d"], 1.5, "lead")]
      }
    },
    {
      tag: "EXAMPLE",
      title: "Measure it in cost per result",
      body: `Decide before the day what counts as a result, then collect it.

- **Reach:** views of your clips, photos and posts.
- **Shares:** how many people passed it on.
- **Sign-ups:** emails or follows from the day.
- **Redemptions:** uses of the code on the card.
- **Cost per result:** total cost \xF7 number of results.

Compare it with what the same money might get from ads.`,
      example: {
        label: "Worked example (illustrative results)",
        text: `Total cost: $300.
Views online: 6,000. Shares: 90 (90 \xF7 6,000 = 1.5%).
Sign-ups: 60 \u2192 $300 \xF7 60 = $5 each.
Code BREAD10 redeemed: 30 \u2192 $300 \xF7 30 = $10 each.

If an average first order is worth $12, 30 \xD7 $12 = $360 comes back in the first month. The real prize is the 60 people you can now email.`
      },
      state: {
        hl: "result",
        calc: ["$300 \xF7 60 sign-ups = $5", "$300 \xF7 30 redemptions = $10", "30 \xD7 $12 = $360 first orders"],
        counts: true,
        unit: 10,
        flows: [fl(["c"], 3, "view", [0.9]), fl(["d"], 1.5, "sale")]
      },
      metrics: { cost: "$300", signups: "60", cpr: "$10" }
    }
  ]
};
var campaign2 = {
  slug: "influencer-campaigns",
  track: "promotion",
  title: "Influencer Campaigns",
  minutes: 11,
  level: "Intermediate",
  hook: "Run a creator campaign from start to finish: choose by fit, agree the terms, track every sale, and learn from the numbers.",
  learn: [
    { text: "How to choose a creator by fit, not follower count", step: 1 },
    { text: "How to check that an audience is real", step: 2 },
    { text: "How to write a brief and a clear agreement", step: 3 },
    { text: "How the pay models compare, with arithmetic", step: 4 },
    { text: "How to track and compare two creators", step: 5 },
    { text: "What to avoid, and what to do after the campaign", step: 6 }
  ],
  metrics: [
    { id: "cpm", label: "CPM", icon: "Eye" },
    { id: "cps", label: "Cost per sale", icon: "ShoppingCart" },
    { id: "roas", label: "ROAS", icon: "Percent" }
  ],
  scene: campaignScene2,
  cheat: [
    "Choose by audience fit and trust, not by follower count.",
    "Check real engagement, audience location and age, past sponsored posts, and the comments.",
    "The brief: goal, one message, must-haves, creative freedom, deliverables, dates.",
    "Label paid or gifted posts clearly. Rules differ by country, and both brand and creator are responsible.",
    "Give each creator a code and a tagged link. ROAS = revenue \xF7 cost; cost per sale = cost \xF7 sales."
  ],
  steps: [
    {
      tag: "PROBLEM",
      title: "Choose by fit, not by follower count",
      body: `A big number is not the same as a good match. What matters is whether **the creator's audience is your customer**, and whether they trust the creator.

Rough tiers (the cut-offs vary by platform):
- **Nano** (about 1,000 to 10,000): close, trusting, cheap. Good for local and niche products.
- **Micro** (10,000 to 100,000): strong engagement, still affordable.
- **Mid** (100,000 to 500,000): wider reach, higher fees.
- **Macro** (500,000 and up): awareness, high cost, weaker personal link.`,
      example: {
        label: "Example (illustrative)",
        text: `A local bakery with one shop does better with five nano creators in its own city than with one national name. Most of that big audience cannot walk into the shop.`
      },
      note: { label: "Key idea", text: "Ask first: do these people live where I sell, and would they buy what I sell?" },
      state: { hl: "fit", counts: true, unit: 1, flows: [fl(["a"], 2, "view", [0.8])] }
    },
    {
      tag: "TECHNIQUE",
      title: "Check that the audience is real",
      body: `Before you write to anyone, spend ten minutes on their profile.

- **Engagement quality:** likes and comments from real accounts, not only emojis and generic praise.
- **Audience location and age:** ask for the platform's audience screenshots. Do they match your market?
- **Past sponsored posts:** do they promote everything, or only things they use? How did people react?
- **Comments:** real questions and conversation are a good sign. Repeated spam or odd bursts are not.
- **Growth:** sudden jumps can mean bought followers.`,
      example: {
        label: "Before and after (illustrative)",
        text: `Before: "50,000 followers, 40 likes a post, 90% of the audience in another country."
After: "12,000 followers, 600 likes, real replies, 70% in your region." The smaller account is the better buy.`
      },
      state: { hl: "fit", callout: { node: "fit", text: "Real people, right place" }, flows: [fl(["a"], 1.5, "msg")] }
    },
    {
      tag: "TECHNIQUE",
      title: "Write the brief and agree the terms",
      body: `A brief is short and gives the creator room. Include the **goal**, **one message**, **must-haves** (offer, link, tags), the **freedom** they keep, the **deliverables** (for example one video and two stories) and the **dates**.

Then put the deal in writing: payment terms, usage rights, exclusivity, and approval rounds.

**Disclosure:** paid or gifted content must be clearly labelled, using the platform's tool and a plain word like "ad" or "gifted". Rules differ by country, and the creator and the brand can both be responsible.`,
      example: {
        label: "Brief in one line each (illustrative)",
        text: `Goal: 30 first orders in two weeks.
Message: fresh bread, baked at 6 am.
Must-have: code and link, "ad" label.
Freedom: their own voice and style.
Deliverables: 1 video, 2 stories.
Dates: draft by the 5th, post on the 12th.`
      },
      note: { label: "Not legal advice", text: "Check the rules where you and the creator live, and have a professional review any contract." },
      state: { hl: "brief", flows: [fl(["a"], 1.5, "msg"), fl(["b"], 1.5, "msg")] }
    },
    {
      tag: "EXAMPLE",
      title: "Compare the pay models with arithmetic",
      body: `Four common ways to pay:

- **Flat fee:** a set price per post. Simple, but you carry the risk.
- **Gifted product:** product only. Cheap, but the creator has no duty to post unless you agree it.
- **Affiliate commission:** a percentage of sales through their code or link. Low risk for you.
- **Mix:** a smaller fee plus commission.

Assume each sale is $40 and the campaign brings 30 sales.`,
      example: {
        label: "Worked example (illustrative)",
        text: `Flat fee $500: 500 \xF7 30 = $16.67 per sale.
Commission 10%: 30 \xD7 $40 = $1,200 sales; 10% = $120; 120 \xF7 30 = $4 per sale.
Mix of $200 + 10%: 200 + 120 = $320; 320 \xF7 30 = $10.67 per sale.
Gifted: product $18 plus $4 postage = $22, if they post.

Commission looks cheapest, but good creators may ask for a fee too.`
      },
      state: {
        hl: "deal",
        calc: ["Flat: $500 \xF7 30 = $16.67", "Commission: $120 \xF7 30 = $4", "Mix: ($200 + $120) \xF7 30 = $10.67"],
        flows: [fl(["b"], 1.5, "cash"), fl(["c"], 1.5, "cash")]
      },
      metrics: { cps: "$16.67" }
    },
    {
      tag: "CASE",
      title: "Track every post and compare the creators",
      body: `Set up tracking before the post goes live.

- A **unique code** for each creator (for example ANA10).
- A **unique link** with UTM tags, so analytics show which creator sent the visit.
- A **landing page** that matches the post and shows the offer.

Then use four numbers: **CPM** (cost per 1,000 views), **cost per click**, **cost per sale**, and **ROAS** (revenue \xF7 cost).`,
      example: {
        label: "Two creators (illustrative), $40 per sale",
        text: `A: micro, fee $300, 6,000 views, 3% click = 180 clicks, 10% buy = 18 sales.
CPM 300 \xF7 6 = $50. Per click $1.67. Per sale $16.67. Revenue 18 \xD7 40 = $720. ROAS 2.4.

B: macro, fee $2,000, 80,000 views, 0.5% click = 400 clicks, 2% buy = 8 sales.
CPM 2,000 \xF7 80 = $25. Per click $5. Per sale $250. Revenue 8 \xD7 40 = $320. ROAS 0.16.

B is cheaper per view. A is far better per sale.`
      },
      state: {
        hl: "post",
        calc: ["A: CPM $50, sale $16.67, ROAS 2.4", "B: CPM $25, sale $250, ROAS 0.16"],
        counts: true,
        unit: 10,
        flows: [fl(["c"], 3, "view", [0.9]), fl(["d"], 1.5, "sale", [0.5])]
      },
      metrics: { cpm: "$50", cps: "$16.67", roas: "2.4" }
    },
    {
      tag: "PITFALL",
      title: "Reach with no tracking, then what to do next",
      body: `The classic mistake is paying for reach and having no way to see what it did. Buying followers or views is worse: fake accounts do not buy anything.

Use the same plain checks every time: a code, a tagged link, a landing page.

**After the campaign:**
- Ask permission, in writing, before reusing a creator's content in your ads or on your site.
- Repeat with the winners: a longer deal, new content, a fresh offer.
- Drop the ones that failed the numbers, kindly and clearly.`,
      example: {
        label: "Example (illustrative)",
        text: `A shop pays $1,000 for "50,000 views". CPM = 1,000 \xF7 50 = $20, which looks cheap. But no code and no link means the week's 5 extra orders cannot be tied to the post. Nobody knows if it worked, so nobody knows what to do next.`
      },
      note: { label: "Pitfall", text: "If you cannot track it, you cannot repeat it. Set up the code and link before the creator posts." },
      state: { hl: "result", callout: { node: "result", text: "Repeat the winners" }, flows: [fl(["d"], 2, "sale")] },
      metrics: { cpm: "$20" }
    }
  ]
};
var lessonsJ = [guerrilla, campaign2];

// src/content/lessons.ts
var m1 = {
  slug: "what-is-marketing",
  track: "fundamentals",
  title: "What Marketing Really Is",
  minutes: 8,
  level: "Beginner",
  hook: "It is not ads. It is a loop that starts with a person and a problem.",
  learn: [
    { text: "Why marketing starts before the ad", step: 1 },
    { text: "How to listen before you sell", step: 2 },
    { text: "What a clear offer sounds like", step: 3 },
    { text: "Why the sale is the middle, not the end", step: 5 },
    { text: "How to work out cost per customer", step: 6 }
  ],
  metrics: [
    { id: "spend", label: "Promo spend", icon: "DollarSign" },
    { id: "cust", label: "New customers", icon: "UserCheck" },
    { id: "cac", label: "Cost / customer", icon: "Divide" }
  ],
  scene: marketScene,
  cheat: [
    "Marketing = finding a real problem, making an offer, and telling the right people, profitably.",
    "Listen first: 5 short customer conversations beat 50 guesses.",
    "Offer formula: [who] + [problem solved] + [how fast / how easy].",
    "CAC = promo spend \xF7 new customers."
  ],
  steps: [
    {
      tag: "PROBLEM",
      title: "Marketing is not advertising",
      body: 'Most people say "marketing" and picture an ad. But an ad is only the last, loudest step.\n\nMarketing is the whole job of finding a real problem, making something that fixes it, and telling the right people, in a way that pays for itself.',
      example: {
        label: "Example",
        text: "A bakery owner posts a cake photo every day and sells almost nothing. Her photos are good. The problem: she never asked who orders cakes, or why. Posting is not marketing; understanding the buyer is."
      },
      note: { label: "Key idea", text: "Marketing starts with a person and their problem, not with a post." },
      state: { show: ["prob"], hl: "prob" }
    },
    {
      tag: "TECHNIQUE",
      title: "Listen before you speak",
      body: 'Talk to 5 real customers (or people like them). Do not pitch. Ask about the last time they had the problem.\n\n- "What did you do the last time this happened?"\n- "What was annoying about that?"\n- "What did you try before?"\n\nWrite down their exact words. Those words become your headlines.',
      example: {
        label: "Example",
        text: 'Three parents tell the bakery owner: "I forget until the day before." "I cannot spend an hour picking up." Her real problem to solve is last-minute, no-fuss birthday cakes, not "beautiful cakes".'
      },
      state: { show: ["prob", "research"], hl: "research", flows: [fl(["a"], 1.1, "msg", void 0, true)] }
    },
    {
      tag: "BEFORE/AFTER",
      title: "Turn what you heard into an offer",
      body: "An offer names who it is for, the problem it removes, and how easy it is. If a stranger cannot repeat it in one breath, tighten it.",
      example: {
        label: "Before / after",
        text: 'Before: "We make delicious custom cakes."\n\nAfter: "Birthday cakes for busy parents: order in 2 minutes, collect by 5 pm the next day."'
      },
      note: { label: "Try it", text: "Write your own offer as: [who] + [problem solved] + [how fast or easy]." },
      state: { show: ["prob", "research", "offer"], hl: "offer", flows: [fl(["a", "b"], 1.1, "msg", void 0, true)] }
    },
    {
      tag: "CASE",
      title: "Carry it to the right people",
      body: "Now the message and the channel. Go where the people with the problem already are, and use their words.\n\nDollar Shave Club's well-known launch video is a good case: one clear problem (razors that cost too much and do too much), one clear offer, one clear action, said in the customer's own tone.",
      note: { label: "Key idea", text: "Right words + right place beats big budget + wrong place." },
      state: {
        show: ["prob", "research", "offer", "msg"],
        hl: "msg",
        flows: [fl(["a", "b", "c"], 1.1, "msg", void 0, true)]
      }
    },
    {
      tag: "TECHNIQUE",
      title: "The sale is the middle, not the end",
      body: "A purchase is a fair exchange, and it is also the best moment to earn the next one. Happy customers come back and bring friends, which feeds the loop for free.",
      example: {
        label: "Example",
        text: 'The bakery adds a card to each box: "Order again in 2 clicks, and get a free cupcake when a friend orders." Repeat orders and referrals now start the loop again at no ad cost.'
      },
      state: {
        hl: "loyal",
        counts: true,
        unit: 1,
        flows: [fl(["d", "e", "f"], 1.2, "sale", [1, 0.7, 1])]
      }
    },
    {
      tag: "EXAMPLE",
      title: "Measure the loop: cost per customer",
      body: "Marketing you cannot measure is guessing. The simplest number is CAC: customer acquisition cost.",
      example: {
        label: "Worked example",
        text: "The bakery spends $200 on a local flyer and a Saturday promo and wins 8 new customers.\n\nCAC = $200 \xF7 8 = $25.\n\nIf an average customer is worth $60 profit over a year, each one is worth more than it cost to win."
      },
      note: { label: "Pitfall", text: "Count all the promo cost (flyers, ads, discounts, your time if you can), not just the ads." },
      state: { hl: "buy", calc: ["$200 \xF7 8 customers = $25 CAC", "$60 profit per customer \u2212 $25 CAC = $35 left"] },
      metrics: { spend: "$200", cust: "8", cac: "$25" }
    }
  ]
};
var m2 = {
  slug: "the-funnel",
  track: "online",
  title: "The Marketing Funnel (AARRR)",
  minutes: 10,
  level: "Beginner",
  hook: "Every business is a leaky pipe. Find the biggest leak before you spend on more water.",
  learn: [
    { text: "What a funnel is and why it leaks", step: 1 },
    { text: "The AARRR stages", step: 2 },
    { text: "How to find the biggest leak with simple maths", step: 3 },
    { text: "How to fix a sign-up page", step: 4 },
    { text: "What CAC is and how to improve it", step: 5 },
    { text: "How a referral loop works", step: 6 }
  ],
  metrics: [
    { id: "visitors", label: "Visitors", icon: "Globe" },
    { id: "cust", label: "Customers", icon: "CreditCard" },
    { id: "conv", label: "Conversion", icon: "Percent" },
    { id: "cac", label: "CAC", icon: "Divide" }
  ],
  scene: funnelScene,
  cheat: [
    "AARRR: Acquisition, Activation, Retention, Referral, Revenue.",
    "Customers = visitors \xD7 step 1 rate \xD7 step 2 rate \xD7 step 3 rate.",
    "Fix the weakest step first: it usually costs less than buying more traffic.",
    "CAC = spend \xF7 customers. Compare it with profit per customer (LTV)."
  ],
  steps: [
    {
      tag: "PROBLEM",
      title: "Every business is a leaky pipe",
      body: 'People do not go straight from "never heard of you" to "paid". They drop off at every step. The dots here are visitors; watch where they disappear.',
      example: {
        label: "Example (illustrative numbers)",
        text: "Out of 1,000 visitors: 400 engage, 100 sign up, 30 buy. That is 3% overall, and most of the loss is in the middle."
      },
      note: { label: "Note", text: "This is a live simulation, so the counters wobble. One dot stands for 10 people." },
      state: {
        show: ["visit", "engaged", "signup", "buy"],
        counts: true,
        unit: 10,
        flows: [fl(["l1", "l2", "l3"], 6, "visit", [0.4, 0.25, 0.3])]
      },
      metrics: { visitors: "1,000", cust: "30", conv: "3.0%" }
    },
    {
      tag: "TECHNIQUE",
      title: "Name the stages (AARRR)",
      body: 'The "pirate metrics" give every step a name: Acquisition, Activation, Retention, Referral, Revenue. Here we use a short version: people arrive, engage, sign up, pay, then refer others.\n\nNaming stages lets you ask a sharp question: which one is weakest?',
      state: {
        counts: true,
        unit: 10,
        labels: {
          visit: "Acquisition",
          engaged: "Activation",
          signup: "Retention",
          buy: "Revenue",
          refer: "Referral"
        },
        flows: [fl(["l1", "l2", "l3", "l4", "l5"], 5, "visit", [0.4, 0.25, 0.3, 0.25, 0.5])]
      }
    },
    {
      tag: "EXAMPLE",
      title: "Find the biggest leak with maths",
      body: "Multiply the steps. Then ask what happens if one step improves a little.",
      example: {
        label: "Worked example",
        text: "1,000 visitors \xD7 40% engage = 400\n400 \xD7 25% sign up = 100\n100 \xD7 30% buy = 30 customers\n\nNow lift sign-ups from 25% to 35%:\n400 \xD7 35% = 140 \u2192 140 \xD7 30% = 42 customers (+40%)."
      },
      note: { label: "Key idea", text: "A 10-point gain on the weakest step often beats doubling traffic." },
      state: {
        show: ["visit", "engaged", "signup", "buy"],
        hl: "signup",
        calc: [
          "1,000 \xD7 40% = 400 engaged",
          "400 \xD7 25% = 100 sign-ups",
          "100 \xD7 30% = 30 customers",
          "Sign-ups at 35%: 400 \xD7 35% \xD7 30% = 42 (+40%)"
        ]
      }
    },
    {
      tag: "BEFORE/AFTER",
      title: "Fix the leak: the sign-up page",
      body: "A sign-up page should answer three questions fast: what do I get, how hard is it, and is it safe?",
      example: {
        label: "Before / after",
        text: 'Before: "Welcome to Acme CRM. Sign up for updates." with 6 fields.\n\nAfter: "Sort your first 10 leads in 5 minutes. Free." with 2 fields (name, email) and a note: "No card needed."'
      },
      state: {
        show: ["visit", "engaged", "signup", "buy"],
        hl: "signup",
        counts: true,
        unit: 10,
        flows: [fl(["l1", "l2", "l3"], 6, "visit", [0.4, 0.35, 0.3])]
      },
      metrics: { cust: "42", conv: "4.2%" }
    },
    {
      tag: "EXAMPLE",
      title: "Cost per customer (CAC)",
      body: 'Marketing is only "working" if a customer is worth more than they cost to win.',
      example: {
        label: "Worked example",
        text: "Ad spend: $900.\nBefore the fix: $900 \xF7 30 = $30 per customer.\nAfter the fix: $900 \xF7 42 = $21.43 per customer.\n\nSame spend, 29% cheaper customers (21.43 \xF7 30 = 0.71)."
      },
      note: { label: "Rule of thumb", text: "If profit per customer over their lifetime (LTV) is not clearly above CAC, do not scale yet." },
      state: {
        hl: "buy",
        calc: ["$900 \xF7 30 = $30.00 CAC", "$900 \xF7 42 = $21.43 CAC", "Same budget, more customers"]
      },
      metrics: { cac: "$21.43" }
    },
    {
      tag: "CASE",
      title: "Close the loop: referrals",
      body: "The last arrow sends happy customers back to the top as new visitors, for free.\n\nDropbox's referral programme is the classic case: it rewarded both the person who invited and the friend who joined with extra storage, so each new user became a small acquisition channel.",
      note: { label: "Pitfall", text: "A referral loop amplifies what is already good. If the product disappoints, it only spreads the disappointment faster." },
      state: {
        hl: "refer",
        counts: true,
        unit: 10,
        flows: [fl(["l1", "l2", "l3", "l4", "l5"], 5, "visit", [0.4, 0.35, 0.3, 0.3, 0.5])]
      }
    }
  ]
};
var m3 = {
  slug: "social-proof-and-scarcity",
  track: "persuasion",
  title: "Social Proof, Scarcity & Anchoring",
  minutes: 10,
  level: "Beginner",
  hook: "Three of the strongest nudges in Cialdini-style persuasion, and the line you should not cross.",
  learn: [
    { text: "How social proof lowers doubt", step: 1 },
    { text: "Why specific proof beats vague proof", step: 2 },
    { text: "When scarcity is honest and when it is not", step: 3 },
    { text: "How anchoring changes what a price feels like", step: 4 },
    { text: "A 3-question test for ethical persuasion", step: 6 }
  ],
  metrics: [
    { id: "conv", label: "Conversion (illustrative)", icon: "Percent" },
    { id: "trust", label: "Trust", icon: "Heart" }
  ],
  scene: pageScene,
  cheat: [
    "Social proof: show that people like the visitor chose this. Be specific.",
    "Scarcity: only use limits that are real (seats, stock, a real deadline).",
    "Anchoring: show the reference price first, then the offer price.",
    "Reciprocity: give something useful first.",
    "Test: is it true, would they still choose it if they knew everything, does it help them?"
  ],
  steps: [
    {
      tag: "PROBLEM",
      title: "People copy people",
      body: "When we are unsure, we look at what others like us did. A bare offer leaves visitors alone with their doubts, and most leave.\n\nThe numbers below are illustrative, not real benchmarks.",
      example: {
        label: "Before / after",
        text: 'Before: "Great product. Buy now."\n\nAfter: "4.8 \u2605 from 1,240 reviews. 312 bakeries use it."'
      },
      state: {
        show: ["see", "doubt", "decide", "buy"],
        counts: true,
        unit: 10,
        flows: [fl(["a", "c", "e"], 6, "visit", [1, 0.7, 0.08])]
      },
      metrics: { conv: "\u2248 2%", trust: "low" }
    },
    {
      tag: "TECHNIQUE",
      title: "Add proof, and make it specific",
      body: 'A second path opens: proof answers the doubt. Vague proof ("loved by many") is easy to ignore; specific proof is believable.',
      example: {
        label: "Before / after",
        text: 'Vague: "Trusted by teams everywhere."\nSpecific: "Used by 312 bakeries. Sam from Lyon booked 3 orders yesterday."\n\nA real name, a real number, a real place.'
      },
      state: {
        hl: "proof",
        counts: true,
        unit: 10,
        flows: [fl(["a", "c", "e"], 3, "visit", [1, 0.7, 0.08]), fl(["b", "d", "e"], 3, "visit", [1, 0.95, 0.2])]
      },
      metrics: { conv: "\u2248 3.5%", trust: "higher" }
    },
    {
      tag: "PITFALL",
      title: "Scarcity must be true",
      body: "People value what might disappear. That works only when the limit is real: seats, stock, or a genuine deadline.\n\nFake timers that reset on every visit break trust the moment someone notices.",
      example: {
        label: "Honest vs fake",
        text: 'Honest: "12 seats left. Doors close Friday 18:00 because the venue holds 40."\n\nFake: a countdown that restarts when you reload the page.'
      },
      note: { label: "Rule", text: "If you would be embarrassed to explain the limit, do not use it." },
      state: {
        hl: "decide",
        callout: { node: "decide", text: "12 seats left (real limit)" },
        counts: true,
        unit: 10,
        flows: [fl(["b", "d", "e"], 5, "visit", [1, 0.95, 0.24])]
      },
      metrics: { conv: "\u2248 4%" }
    },
    {
      tag: "EXAMPLE",
      title: "Anchoring: the first number sets the scale",
      body: "We judge a price against the first number we see. Show the reference first, then the offer. The reference must be a price you really charge or have charged.",
      example: {
        label: "Worked example",
        text: 'Course price: $199 (what it sells for after launch week).\nLaunch price: $79 until Friday.\n\n$79 feels like a gain next to $199. Without the $199, it is just "$79".\n\nSaving = 199 \u2212 79 = $120 (60%).'
      },
      state: { hl: "decide", calc: ["$199 \u2192 $79", "Saving: $120 (60%)", "Only if $199 is a real price"] }
    },
    {
      tag: "TECHNIQUE",
      title: "Reciprocity: give first",
      body: "When someone gives us something useful, we feel like returning the favour. Free, genuinely useful help earns attention and a fair hearing.",
      example: {
        label: "Example",
        text: 'A bakery gives away a free "10-minute birthday cake planner" PDF. People who download it are far more likely to order than cold visitors, because they already got value.'
      },
      state: { hl: "see", counts: true, unit: 10, flows: [fl(["b", "d", "e"], 5, "lead", [1, 0.95, 0.25])] }
    },
    {
      tag: "PITFALL",
      title: "Persuade, do not manipulate",
      body: "Persuasion helps people choose something that is good for them, faster. Manipulation hides facts or pushes people into choices they would regret.\n\nBefore you publish, ask three questions:\n\n- Is it true?\n- Would they still choose it if they knew everything I know?\n- Does it actually help them?",
      note: { label: "Key idea", text: "If any answer is no, change the message, not the buyer." },
      state: { hl: "buy", callout: { node: "buy", text: "Yes, because it is true" } },
      metrics: { trust: "kept" }
    }
  ]
};
var m4 = {
  slug: "handling-objections",
  track: "selling",
  title: "Handling Objections",
  minutes: 9,
  level: "Intermediate",
  hook: "An objection is the buyer still talking to you. Learn the four moves that keep trust and move forward.",
  learn: [
    { text: "Why objections signal interest", step: 1 },
    { text: "Acknowledge before you answer", step: 2 },
    { text: "Ask to find the real reason", step: 3 },
    { text: "Answer with proof, not pressure", step: 4 },
    { text: "Close on a clear next step", step: 5 }
  ],
  metrics: [{ id: "trust", label: "Trust", icon: "Heart" }],
  scene: objectionScene,
  cheat: [
    "Four moves: Acknowledge, Ask, Answer, Agree on a next step.",
    "Common objections: price, timing, trust, need, authority.",
    "Never argue. Reflect, then ask a question.",
    '"Compared to what?" turns "too expensive" into a real conversation.'
  ],
  steps: [
    {
      tag: "PROBLEM",
      title: 'An objection is not a "no"',
      body: 'A bored buyer says nothing. A buyer who says "that is expensive" is still thinking about buying. Most objections fall into five groups:\n\n- Price ("too expensive")\n- Timing ("not now")\n- Trust ("I do not know you")\n- Need ("we are fine as we are")\n- Authority ("I must ask my boss")',
      state: { show: ["pros", "obj"], hl: "obj", meters: { obj: 0.35 }, flows: [fl(["a"], 0.9, "msg", void 0, true)] },
      metrics: { trust: "35%" }
    },
    {
      tag: "TECHNIQUE",
      title: "Move 1: Acknowledge",
      body: "Arguing makes people dig in. First show you heard them, in your own words.",
      example: {
        label: "Before / after",
        text: 'Before:\n> "It is not expensive, it is worth it!"\n\nAfter:\n> "That is fair. It is a real investment, and you should be sure about it."'
      },
      state: {
        show: ["pros", "obj", "ack"],
        hl: "ack",
        meters: { obj: 0.5 },
        flows: [fl(["a", "b"], 0.9, "msg", void 0, true)]
      },
      metrics: { trust: "50%" }
    },
    {
      tag: "TECHNIQUE",
      title: "Move 2: Ask",
      body: "The stated objection is often not the real one. A calm question finds what sits behind it.",
      example: {
        label: "Example script",
        text: '> "When you say it is expensive, is that compared to something you are using now, or to your budget for this quarter?"\n\nTwo very different answers need two different responses.'
      },
      state: {
        show: ["pros", "obj", "ack", "ask"],
        hl: "ask",
        meters: { obj: 0.65 },
        flows: [fl(["a", "b", "c"], 0.9, "msg", void 0, true)]
      },
      metrics: { trust: "65%" }
    },
    {
      tag: "TECHNIQUE",
      title: "Move 3: Answer with proof",
      body: "Now answer the real objection with evidence: a number, a story, a guarantee. Keep it short and let them respond.",
      example: {
        label: "Worked example",
        text: 'Real objection: "We are paying $150 a month for a spreadsheet and it costs us time."\n\n> "Teams like yours save about 4 hours a week. At $25 an hour that is $400 a month. It pays for itself in the first week, and there is a 30-day refund."\n\n4 h \xD7 4 weeks \xD7 $25 = $400.'
      },
      state: {
        show: ["pros", "obj", "ack", "ask", "ans"],
        hl: "ans",
        meters: { obj: 0.8 },
        calc: ["4 h \xD7 4 weeks \xD7 $25 = $400 / month", "$400 saved vs $150 cost"],
        flows: [fl(["a", "b", "c", "d"], 0.9, "msg", void 0, true)]
      },
      metrics: { trust: "80%" }
    },
    {
      tag: "TECHNIQUE",
      title: "Move 4: Agree on a next step",
      body: 'Do not end with "so, what do you think?". Agree on a small, specific next step with a date.',
      example: {
        label: "Before / after",
        text: 'Before: "Let me know if you have questions."\n\nAfter: "Shall we start a 2-week trial on Monday? I will send the set-up link today."'
      },
      state: { hl: "next", meters: { obj: 0.9 }, flows: [fl(["a", "b", "c", "d", "e"], 0.9, "sale")] },
      metrics: { trust: "90%" }
    },
    {
      tag: "PITFALL",
      title: "What not to do",
      body: 'Three habits that destroy trust:\n\n- Talking over the buyer\n- Dropping the price straight away (it signals the price was made up)\n- Inventing urgency\n\nIf the answer is truly "no", thank them and leave the door open. People remember how they were treated.',
      note: { label: "Try it", text: "Write down the 3 objections you hear most, then draft Acknowledge, Ask, Answer for each." },
      state: { hl: "obj", meters: { obj: 0.9 } }
    }
  ]
};
var m5 = {
  slug: "write-a-30-second-script",
  track: "script",
  title: "Write a 30-Second Video Script",
  minutes: 9,
  level: "Beginner",
  hook: "Viewers decide in three seconds. Write the hook first, then give every second a job.",
  learn: [
    { text: "Why the first 3 seconds decide everything", step: 1 },
    { text: "A hook with visual, voice and text", step: 2 },
    { text: "How to state the problem in one line", step: 3 },
    { text: "Why proof beats claims", step: 4 },
    { text: "The word budget for 30 seconds", step: 6 }
  ],
  metrics: [
    { id: "hold", label: "Viewers at end", icon: "Eye" },
    { id: "words", label: "Word budget", icon: "Type" }
  ],
  scene: scriptScene,
  cheat: [
    "Structure: Hook (0-3 s) \xB7 Problem \xB7 Solution \xB7 Proof \xB7 One call to action.",
    "Hook = visual + spoken line + on-screen text, all in the first 3 seconds.",
    "Speaking pace \u2248 2.5 words per second \u2192 30 s \u2248 75 words.",
    "One video, one message, one action.",
    "Read it out loud and time it before you shoot."
  ],
  steps: [
    {
      tag: "PROBLEM",
      title: "Viewers decide in three seconds",
      body: "Every second of a video loses some viewers. The biggest drop is at the start. Watch the retention here: about 4 in 10 are gone after the hook.\n\nIllustrative numbers, but the shape is real.",
      state: {
        counts: true,
        unit: 10,
        flows: [fl(["a", "b", "c", "d"], 6, "view", [0.6, 0.85, 0.9, 0.8])]
      },
      metrics: { hold: "\u2248 37%" }
    },
    {
      tag: "BEFORE/AFTER",
      title: "Write the hook first",
      body: "A strong hook has three layers at once: something to see, something to hear, and a line of text on screen. Lead with a result, a question, or a surprise. Never lead with your name.",
      example: {
        label: "Before / after",
        text: 'Before (weak):\n> "Hi guys, today I want to tell you about our new bottle."\n\nAfter (strong):\n> "This bottle kept my coffee hot for 11 hours. Here is the test."\n\nVisual: steam rising from the cup.\nText on screen: "Hot after 11 hours?"'
      },
      state: {
        hl: "hook",
        show: ["hook", "problem"],
        counts: true,
        unit: 10,
        flows: [fl(["a"], 6, "view", [0.75])]
      },
      metrics: { hold: "\u2248 75% pass the hook" }
    },
    {
      tag: "TECHNIQUE",
      title: "State the problem in one line",
      body: "Name the pain the viewer already feels, in their words. One sentence. If you need two, the idea is too big for 30 seconds.",
      example: {
        label: "Example",
        text: '> "Cold coffee by 10 a.m. is the worst start to a workday."'
      },
      state: {
        hl: "problem",
        show: ["hook", "problem", "solution"],
        counts: true,
        unit: 10,
        flows: [fl(["a", "b"], 6, "view", [0.75, 0.9])]
      }
    },
    {
      tag: "TECHNIQUE",
      title: "Proof beats claims",
      body: 'Anyone can say "best quality". Show it: a test, a number, a real customer, a before and after shot.',
      example: {
        label: "Before / after",
        text: 'Claim: "Keeps drinks hot for ages."\n\nProof: a thermometer in frame: 91 \xB0C at start, 74 \xB0C after 11 hours.'
      },
      state: {
        hl: "proof",
        counts: true,
        unit: 10,
        flows: [fl(["a", "b", "c"], 6, "view", [0.75, 0.9, 0.92])]
      }
    },
    {
      tag: "EXAMPLE",
      title: "One call to action. Then stop.",
      body: "Tell people the single next step, give a reason to do it now, and end. Two asks split attention.",
      example: {
        label: "A full 30-second script (about 70 words)",
        text: '0-3 s \xB7 HOOK \xB7 V: steam from a cup. VO: "This bottle kept my coffee hot for 11 hours. Here is the test."\n3-8 s \xB7 PROBLEM \xB7 V: cold mug on a desk. VO: "Cold coffee by ten ruins the morning."\n8-18 s \xB7 SOLUTION \xB7 V: pour into the bottle, close the lid. VO: "The Keep bottle has double walls and a lid that seals."\n18-26 s \xB7 PROOF \xB7 V: thermometer, 91 to 74 degrees. VO: "Eleven hours later: still 74. Over 3,000 people already use it."\n26-30 s \xB7 CTA \xB7 V: product + price on screen. VO: "Get yours this week at keep.example."'
      },
      state: {
        hl: "cta",
        counts: true,
        unit: 10,
        flows: [fl(["a", "b", "c", "d"], 6, "view", [0.75, 0.9, 0.92, 0.85])]
      },
      metrics: { hold: "\u2248 53%" }
    },
    {
      tag: "TECHNIQUE",
      title: "Read it out loud: the word budget",
      body: "People speak at about 2.5 words per second. Count your words before you shoot; a script that is too long will be rushed or cut.",
      example: {
        label: "Worked example",
        text: "30 seconds \xD7 2.5 words = 75 words.\n15 seconds \xD7 2.5 = about 38 words.\n60 seconds \xD7 2.5 = about 150 words."
      },
      note: { label: "Try it", text: "Write your hook in 3 different ways and pick the one that makes you curious about the next line." },
      state: { calc: ["30 s \xD7 2.5 words/s = 75 words", "15 s \u2192 ~38 words", "60 s \u2192 ~150 words"] },
      metrics: { words: "\u2248 75" }
    }
  ]
};
var m6 = {
  slug: "plan-a-shoot-day",
  track: "production",
  title: "Plan a Shoot Day",
  minutes: 11,
  level: "Beginner",
  hook: "A calm shoot day is built on paper first: scenes, shot list, schedule, call sheet and a small budget.",
  learn: [
    { text: "Why pre-production saves money", step: 1 },
    { text: "How to break a script into scenes", step: 2 },
    { text: "How to write a shot list", step: 3 },
    { text: "How to order the day", step: 4 },
    { text: "What goes on a call sheet", step: 5 },
    { text: "How to budget a small shoot", step: 6 }
  ],
  metrics: [
    { id: "setups", label: "Setups", icon: "Clapperboard" },
    { id: "hours", label: "Shoot hours", icon: "Clock" },
    { id: "budget", label: "Budget", icon: "DollarSign" }
  ],
  scene: shootScene,
  cheat: [
    "Pre-production: script \u2192 scene breakdown \u2192 shot list \u2192 schedule \u2192 call sheet.",
    "Shot types: wide (context), medium (action), close-up (emotion/detail), insert (object).",
    "Order the day by location and light, not by story.",
    "Budget = crew + gear + locations + props + music + 10% contingency.",
    "Audio first: viewers forgive soft focus, not bad sound."
  ],
  steps: [
    {
      tag: "PROBLEM",
      title: "Mistakes are cheap on paper",
      body: "Forgetting a prop at the shoot costs a crew's time. Forgetting it on paper costs a line in a list. That is the whole point of pre-production.\n\nThe pipeline: script, shot list, call sheet, shoot day, edit.",
      state: { hl: "script", show: ["script", "shots", "call", "day", "edit"], flows: [fl(["a", "b", "c", "d"], 1, "msg")] }
    },
    {
      tag: "EXAMPLE",
      title: "Break the script into scenes",
      body: "For each scene, list where it happens, when (day/night), who is in it, and what you need to bring.",
      example: {
        label: "Scene breakdown (from the 30-second bottle ad)",
        text: "Scene 1 \xB7 INT. KITCHEN \xB7 MORNING\nPeople: 1 actor\nProps: kettle, mug, bottle, thermometer\n\nScene 2 \xB7 INT. OFFICE DESK \xB7 DAY\nPeople: 1 actor\nProps: cold mug, laptop\n\nScene 3 \xB7 PRODUCT SHOT \xB7 STUDIO CORNER\nPeople: none\nProps: bottle, white card, small light"
      },
      state: { hl: "script", show: ["script", "shots", "call", "day", "edit"], flows: [fl(["a"], 1, "msg")] },
      metrics: { setups: "\u2014" }
    },
    {
      tag: "TECHNIQUE",
      title: "Write a shot list",
      body: "A shot list is every camera setup you need, in plain words. Cover each scene with a wide shot for context, a medium for action, and a close-up for detail.",
      example: {
        label: "Shot list (excerpt)",
        text: "1A \xB7 Kitchen \xB7 WIDE \xB7 actor pours coffee\n1B \xB7 Kitchen \xB7 MEDIUM \xB7 pours into bottle, closes lid\n1C \xB7 Kitchen \xB7 CLOSE-UP \xB7 steam rising (hook shot)\n2A \xB7 Desk \xB7 MEDIUM \xB7 actor sips cold coffee, grimaces\n3A \xB7 Studio \xB7 INSERT \xB7 thermometer 91 \u2192 74"
      },
      note: { label: "Key idea", text: "Shoot the hook shot (1C) twice. It carries the whole video." },
      state: { hl: "shots", flows: [fl(["a", "b"], 1, "msg")] },
      metrics: { setups: "6" }
    },
    {
      tag: "EXAMPLE",
      title: "Order the day by location and light",
      body: "Do not shoot in story order. Group setups by location, and place anything that needs morning light early. Allow about 25 minutes per setup, more for complex ones.",
      example: {
        label: "Worked example",
        text: "6 setups \xD7 25 min = 150 min = 2.5 hours of pure shooting.\nAdd set-up, lunch, reset: plan a 6-hour day.\n\n08:30 Call \xB7 09:00 Kitchen (1A, 1B, 1C) \xB7 11:00 Desk (2A) \xB7 12:00 Lunch \xB7 12:45 Studio (3A) \xB7 14:30 Wrap"
      },
      state: { hl: "call", calc: ["6 setups \xD7 25 min = 2.5 h", "Plan a 6 h day (setup, lunch, reset)"] },
      metrics: { hours: "6" }
    },
    {
      tag: "TECHNIQUE",
      title: "The call sheet",
      body: "One page that tells everyone where to be and when. Send it the day before.",
      example: {
        label: "What goes on it",
        text: "- Date, location, parking and address\n- Call time for each person\n- The schedule for the day\n- Contacts (producer, director, location owner)\n- Weather and sunset time\n- Nearest hospital (just in case)"
      },
      state: { hl: "call", flows: [fl(["a", "b", "c"], 1, "msg")] }
    },
    {
      tag: "EXAMPLE",
      title: "Budget a small shoot",
      body: "A simple budget has five lines and a safety margin. Always add contingency: something will cost more than planned.",
      example: {
        label: "Worked example (illustrative prices)",
        text: "Crew: 2 people \xD7 $150 = $300\nGear rental (light, mic): $120\nLocation: $0 (a friend's kitchen)\nProps: $40\nMusic licence: $30\nSubtotal: $490\nContingency 10%: $49\nTotal: $539"
      },
      note: { label: "Pitfall", text: "Spend on sound and light before a better camera. A phone with a good mic beats a great camera with a bad one." },
      state: {
        hl: "day",
        meters: { day: 0.54 },
        calc: ["300 + 120 + 0 + 40 + 30 = $490", "10% contingency = $49", "Total: $539"],
        flows: [fl(["a", "b", "c", "d"], 1.2, "cash")]
      },
      metrics: { budget: "$539" }
    }
  ]
};
var lessons = [m1, m2, m3, m4, m5, m6, ...moreLessons, ...moreLessons2, ...moreLessons3, ...lessonsA, ...lessonsB, ...lessonsC, ...lessonsD, ...lessonsE, ...lessonsF, ...lessonsG, ...lessonsH, ...lessonsI, ...lessonsJ];
var lessonBySlug = (slug) => lessons.find((l) => l.slug === slug);

// src/content/practice2.ts
var segBase = {
  flows: [fl(["l1", "l4"], 2.4, "sale", [1, 0.3]), fl(["l2", "l5"], 1.8, "lead", [1, 0.12]), fl(["l3", "l6"], 1.8, "view", [1, 0.2])]
};
var adsBase = {
  counts: true,
  unit: 100,
  flows: [fl(["l1", "l2", "l3", "l4"], 6, "sale", [1, 0.9, 0.12, 0.05])]
};
var lpBase = { counts: true, unit: 10, flows: [fl(["a", "b", "c", "d"], 6, "visit", [0.75, 0.85, 1, 0.25])] };
var moreExercises = [
  {
    id: "pick-the-target",
    group: "Do the math",
    title: "Which segment first?",
    teaser: "Three groups in a city of 10,000. Which one do you serve first?",
    lesson: "segmentation-and-targeting",
    lessonTitle: "Segmentation & Targeting",
    minutes: 3,
    level: "Beginner",
    scene: segScene,
    metricLabels: { rev: "Potential / month", share: "Share of total" },
    start: { state: segBase, metrics: { rev: "?", share: "?" } },
    situation: "A gym app has three segments. Parents: 4,000 people, 6% would buy, $40 a month. Students: 3,000 people, 2% would buy, $15. Athletes: 3,000 people, 3% would buy, $50. You have budget for one message.",
    question: "Who do you target first?",
    options: [
      {
        text: "Students: they are the cheapest to reach",
        verdict: "bad",
        state: { ...segBase, hl: "s", calc: ["3,000 \xD7 2% \xD7 $15 = $900"] },
        result: "Students are worth $900 a month: 3,000 \xD7 2% \xD7 $15. It is the smallest prize, however cheap the reach.",
        metrics: { rev: "$900", share: "6%" }
      },
      {
        text: "Busy parents",
        verdict: "best",
        state: { ...segBase, hl: "p", calc: ["4,000 \xD7 6% \xD7 $40 = $9,600", "Total of all three = $15,000"] },
        result: "Parents score 4,000 \xD7 6% \xD7 $40 = $9,600, which is 64% of the $15,000 total. Largest size, best buy rate, solid price.",
        metrics: { rev: "$9,600", share: "64%" }
      },
      {
        text: "Athletes: they pay the most per person",
        verdict: "ok",
        state: { ...segBase, hl: "a", calc: ["3,000 \xD7 3% \xD7 $50 = $4,500"] },
        result: "Athletes pay the most per person, but 3,000 \xD7 3% \xD7 $50 = $4,500 is less than half of parents. A good second target.",
        metrics: { rev: "$4,500", share: "30%" }
      },
      {
        text: "All three at once with one message",
        verdict: "bad",
        state: { ...segBase, hl: "all", callout: { node: "all", text: "One message for everyone" } },
        result: "A message for everyone is a message for no one. Each group wants something different, so you need a different message, and a different channel, for each.",
        metrics: { rev: "$15,000?", share: "unlikely" }
      }
    ],
    takeaway: "Score every segment as size \xD7 share who buy \xD7 value, then serve the best one first."
  },
  {
    id: "is-the-ad-profitable",
    group: "Do the math",
    title: "Is this ad profitable?",
    teaser: "$500 of ads brought $1,200 of sales, at a 40% margin. Keep it or stop it?",
    lesson: "paid-ads-and-roas",
    lessonTitle: "Paid Ads: Auction, CPC and ROAS",
    minutes: 3,
    level: "Intermediate",
    scene: adsScene,
    metricLabels: { roas: "ROAS", profit: "Profit after ads" },
    start: { state: adsBase, metrics: { roas: "2.4", profit: "?" } },
    situation: 'You spent $500 on ads and sold $1,200 of product. Your profit margin on each sale is 40% (after product costs, before ads). The agency says: "ROAS is 2.4. That is good."',
    question: "What is the right reading?",
    options: [
      {
        text: "It is good: any ROAS above 2 is fine",
        verdict: "bad",
        state: { ...adsBase, hl: "sale" },
        result: 'There is no universal "good" ROAS. It depends on margin. With a 40% margin the break-even ROAS is 1 \xF7 0.40 = 2.5, so 2.4 is below it.',
        metrics: { roas: "2.4", profit: "\u2212$20" }
      },
      {
        text: "It loses $20: break-even ROAS is 2.5",
        verdict: "best",
        state: { ...adsBase, hl: "sale", calc: ["$1,200 \xD7 40% = $480 margin", "$480 \u2212 $500 ads = \u2212$20", "Break-even ROAS = 1 \xF7 0.40 = 2.5"], callout: { node: "sale", text: "\u2212$20" } },
        result: "Margin on the sales is $1,200 \xD7 40% = $480. After $500 of ads you are $20 down. A small fix, such as 4% \u2192 5% conversion, turns it into +$100.",
        metrics: { roas: "2.4", profit: "\u2212$20" }
      },
      {
        text: "You cannot tell without more click data",
        verdict: "bad",
        state: adsBase,
        result: "You can tell. Spend, revenue and margin are all you need: $480 margin minus $500 spend. More click data helps you find the fix, not to know whether it pays.",
        metrics: { roas: "2.4", profit: "\u2212$20" }
      },
      {
        text: "Double the budget: more of a good thing",
        verdict: "bad",
        state: { ...adsBase, flows: [fl(["l1", "l2", "l3", "l4"], 12, "sale", [1, 0.9, 0.12, 0.05])] },
        result: "Doubling a slightly losing ad doubles the loss: \u2212$40. Fix the conversion or the margin first, then scale.",
        metrics: { roas: "2.4", profit: "\u2212$40" }
      }
    ],
    takeaway: "Compare ROAS with break-even ROAS (1 \xF7 margin). A ROAS that sounds good can still lose money."
  },
  {
    id: "find-the-page-leak",
    group: "Fix the campaign",
    title: "The landing page that loses people",
    teaser: "1,000 visitors, but only 160 sign up. You can change one thing this week.",
    lesson: "landing-pages",
    lessonTitle: "Landing Pages & Conversion",
    minutes: 3,
    level: "Beginner",
    scene: lpScene,
    metricLabels: { s: "Sign-ups", c: "Conversion" },
    start: { state: lpBase, metrics: { s: "160", c: "16%" } },
    situation: "Of 1,000 visitors, 75% read past the headline and 85% see the proof. Of the 638 who reach the form, only 25% submit it. The form has six fields. The menu has seven links.",
    question: "What do you change first?",
    options: [
      {
        text: "Add a countdown timer above the form",
        verdict: "bad",
        state: { ...lpBase, callout: { node: "form", text: "Fake urgency" } },
        result: "A timer does not make the form easier. If the deadline is not real it also costs trust. Fix the friction first.",
        metrics: { s: "\u2248 160", c: "16%" }
      },
      {
        text: "Cut the form from six fields to three",
        verdict: "best",
        state: { ...lpBase, hl: "form", flows: [fl(["a", "b", "c", "d"], 6, "visit", [0.75, 0.85, 1, 0.35])], calc: ["638 \xD7 25% \u2248 160", "638 \xD7 35% \u2248 223 (+40%)"] },
        result: "The biggest drop is at the form, and every field is friction. Three fields lift submissions from 25% to 35%: about 223 sign-ups from the same traffic.",
        metrics: { s: "223", c: "22.3%" }
      },
      {
        text: "Spend more on ads to bring more visitors",
        verdict: "ok",
        state: { ...lpBase, flows: [fl(["a", "b", "c", "d"], 12, "visit", [0.75, 0.85, 1, 0.25])] },
        result: "Twice the visitors gives about 320 sign-ups, but at twice the cost, so each sign-up costs the same. You still lose three out of four people at the form.",
        metrics: { s: "\u2248 320", c: "16%" }
      },
      {
        text: "Add more links to the menu so people can explore",
        verdict: "bad",
        state: { ...lpBase, flows: [fl(["a", "b", "c", "d"], 6, "visit", [0.6, 0.7, 1, 0.2])] },
        result: "Extra links give visitors more ways to leave. A landing page works when there is one goal and one button.",
        metrics: { s: "\u2248 84", c: "8.4%" }
      }
    ],
    takeaway: "Find the section that loses the most people and fix that one first."
  }
];

// src/content/practice3.ts
var priceBase = { hl: "price", counts: true, unit: 10, flows: [fl(["l4"], 6, "sale", [0.35])] };
var pipeBase = { counts: true, unit: 10, flows: [fl(["a", "b", "c", "d"], 6, "lead", [0.1, 0.5, 0.3, 1])] };
var abBase = {
  counts: true,
  unit: 10,
  flows: [fl(["l1", "l2", "l4"], 3, "visit", [1, 1, 0.04]), fl(["l1", "l3", "l5"], 3, "lead", [1, 1, 0.05])]
};
var emailBase = { counts: true, unit: 10, flows: [fl(["a", "b", "c", "d"], 6, "sale", [1, 0.3, 0.1, 0.05])] };
var refBase = { counts: true, unit: 1, flows: [fl(["l1", "l2", "l3", "l4", "l5"], 3, "lead", [1, 0.1, 0.5, 1, 1])] };
var budBase = { meters: { crew: 0.4, gear: 0.2, talent: 0.1, post: 0.2 }, flows: [fl(["a"], 1.6, "cash"), fl(["b"], 0.8, "cash"), fl(["c"], 0.4, "cash"), fl(["d"], 0.8, "cash")] };
var moreExercises2 = [
  {
    id: "best-price",
    group: "Do the math",
    title: "Which price earns the most?",
    teaser: "Three prices, three levels of demand. Pick the one that earns the most profit.",
    lesson: "pricing-basics",
    lessonTitle: "Pricing Basics",
    minutes: 3,
    level: "Beginner",
    scene: priceScene,
    metricLabels: { buyers: "Buyers", profit: "Profit" },
    start: { state: priceBase, metrics: { buyers: "?", profit: "?" } },
    situation: "A bottle costs $16 to make and ship. Of 1,000 interested people, 500 would buy at $29, 350 at $39 and 150 at $59.",
    question: "Which price do you choose?",
    options: [
      {
        text: "$29, because it has the most buyers",
        verdict: "bad",
        state: { ...priceBase, flows: [fl(["l4"], 6, "sale", [0.5])], calc: ["500 \xD7 ($29 \u2212 $16) = $6,500"] },
        result: "You would sell the most, but each sale earns only $13: 500 \xD7 $13 = $6,500.",
        metrics: { buyers: "500", profit: "$6,500" }
      },
      {
        text: "$39",
        verdict: "best",
        state: { ...priceBase, calc: ["350 \xD7 ($39 \u2212 $16) = $8,050"] },
        result: "350 \xD7 $23 = $8,050, the highest profit of the three. A middle price balances margin and buyers.",
        metrics: { buyers: "350", profit: "$8,050" }
      },
      {
        text: "$59, because the margin per bottle is biggest",
        verdict: "ok",
        state: { ...priceBase, flows: [fl(["l4"], 6, "sale", [0.15])], calc: ["150 \xD7 ($59 \u2212 $16) = $6,450"] },
        result: "A $43 margin is the best per bottle, but only 150 buy: $6,450 in total, below $39. It can still be right if you want a premium brand and can serve fewer people.",
        metrics: { buyers: "150", profit: "$6,450" }
      },
      {
        text: "The price with the most revenue",
        verdict: "bad",
        state: { ...priceBase, flows: [fl(["l4"], 6, "sale", [0.5])], calc: ["$29: $14,500 revenue", "$39: $13,650", "$59: $8,850"] },
        result: "Revenue ($14,500 at $29) ignores cost. Choosing by revenue points you at the $29 price, which earns less profit than $39.",
        metrics: { buyers: "500", profit: "$6,500" }
      }
    ],
    takeaway: "Compare prices by profit, (price \u2212 cost) \xD7 buyers, not by buyers or revenue."
  },
  {
    id: "leads-needed",
    group: "Do the math",
    title: "How many leads for the target?",
    teaser: "You want $20,000 a month. Work back through the pipeline.",
    lesson: "pipeline-math",
    lessonTitle: "Pipeline Math",
    minutes: 3,
    level: "Intermediate",
    scene: pipeScene,
    metricLabels: { leads: "Leads needed", deals: "Deals" },
    start: { state: pipeBase, metrics: { leads: "?", deals: "5" } },
    situation: "A deal is worth $4,000, so $20,000 needs 5 deals. Your rates: 10% of leads book a meeting, 50% of meetings get a proposal, 30% of proposals are won.",
    question: "About how many leads do you need each month?",
    options: [
      {
        text: "34",
        verdict: "bad",
        state: pipeBase,
        result: "34 is the number of meetings you need, not the leads. You still have to divide by the 10% meeting rate.",
        metrics: { leads: "34", deals: "5" }
      },
      {
        text: "170",
        verdict: "bad",
        state: pipeBase,
        result: "That skips a step. 170 = 17 proposals \xF7 10%, but you need meetings first: 17 proposals \xF7 50% = 34 meetings.",
        metrics: { leads: "170", deals: "5" }
      },
      {
        text: "340",
        verdict: "best",
        state: { ...pipeBase, hl: "lead", calc: ["5 \xF7 30% = 17 proposals", "17 \xF7 50% = 34 meetings", "34 \xF7 10% = 340 leads"] },
        result: "5 deals \xF7 30% = 17 proposals; \xF7 50% = 34 meetings; \xF7 10% = 340 leads.",
        metrics: { leads: "340", deals: "5" }
      },
      {
        text: "200, the same as last month",
        verdict: "bad",
        state: pipeBase,
        result: "200 leads gave 3 deals and $12,000. A $20,000 target needs more, unless one of the rates improves.",
        metrics: { leads: "200", deals: "3" }
      }
    ],
    takeaway: "Work backwards: divide the target by each conversion rate in turn, from the end to the start."
  },
  {
    id: "is-b-really-better",
    group: "Spot the weak point",
    title: "Is version B really better?",
    teaser: "B has 10 sign-ups to A's 8. Ship it?",
    lesson: "ab-testing",
    lessonTitle: "A/B Testing",
    minutes: 3,
    level: "Intermediate",
    scene: abScene,
    metricLabels: { a: "Version A", b: "Version B" },
    start: { state: abBase, metrics: { a: "8 of 200", b: "10 of 200" } },
    situation: 'You tested a new headline. After 3 days, 200 visitors saw each version: A got 8 sign-ups (4%), B got 10 (5%). A teammate says "B wins by 25%, ship it."',
    question: "What is the right call?",
    options: [
      {
        text: "Ship B now: it is 25% better",
        verdict: "bad",
        state: { ...abBase, hl: "b" },
        result: "A gap of 2 sign-ups is well within luck at this size. Early leads often fade as more people arrive.",
        metrics: { a: "8 of 200", b: "10 of 200" }
      },
      {
        text: "Keep both running until each has many more visitors",
        verdict: "best",
        state: { ...abBase, hl: "split", callout: { node: "split", text: "Wait for enough data" } },
        result: "Correct. With so few sign-ups the result is noise. Keep running whole weeks, and decide only when you have enough visitors to separate a real gain from luck.",
        metrics: { a: "running", b: "running" }
      },
      {
        text: "Keep A: it is the original",
        verdict: "bad",
        state: { ...abBase, hl: "a" },
        result: "Being the original does not make A better. You have no evidence either way yet.",
        metrics: { a: "8 of 200", b: "10 of 200" }
      },
      {
        text: "Change the button colour too, to get a clearer result",
        verdict: "bad",
        state: abBase,
        result: "Changing a second thing makes it impossible to tell which change worked. Change one thing at a time.",
        metrics: { a: "8 of 200", b: "10 of 200" }
      }
    ],
    takeaway: "Small samples are noisy. Run the test until the gap is bigger than luck, and change one thing only."
  },
  {
    id: "blended-cac",
    group: "Do the math",
    title: "Whose numbers are right?",
    teaser: "Every channel claims a cheap customer, but the total tells a different story.",
    lesson: "analytics-attribution",
    lessonTitle: "Analytics & Attribution",
    minutes: 3,
    level: "Intermediate",
    scene: attrScene,
    metricLabels: { cac: "Blended CAC" },
    start: { state: { hl: "credit", flows: [fl(["a", "d"], 1, "lead"), fl(["b", "d"], 1, "view"), fl(["c", "d"], 1, "sale")] }, metrics: { cac: "?" } },
    situation: 'You spent $2,000 on ads last month and won 80 new customers. The ad platform report says its customers cost $8 each, and the email tool says it brought "most" of the sales.',
    question: "What does the blunt total tell you?",
    options: [
      {
        text: "Customers cost $8, as the ad report says",
        verdict: "bad",
        state: { hl: "credit", flows: [fl(["a", "d"], 1, "lead")] },
        result: "A platform report only shows what it can see and tends to claim every sale it touched. $8 and $25 cannot both be true.",
        metrics: { cac: "$8?" }
      },
      {
        text: "Blended CAC is $25, so some channel reports are double-counting",
        verdict: "best",
        state: { hl: "credit", calc: ["$2,000 \xF7 80 = $25"], flows: [fl(["a", "d"], 1, "lead"), fl(["b", "d"], 1, "view"), fl(["c", "d"], 1, "sale")] },
        result: "$2,000 \xF7 80 customers = $25. If a report says $8, it is crediting itself with customers that other channels also claimed. Use blended CAC as the check.",
        metrics: { cac: "$25" }
      },
      {
        text: "$25 means the ads are failing",
        verdict: "bad",
        state: { hl: "credit", flows: [fl(["a", "d"], 1, "lead")] },
        result: "Whether $25 is good depends on what a customer is worth. Compare it with profit per customer, not with a feeling.",
        metrics: { cac: "$25" }
      },
      {
        text: "It cannot be worked out without a perfect model",
        verdict: "bad",
        state: { hl: "credit" },
        result: "Blended CAC needs no model: total spend divided by all new customers.",
        metrics: { cac: "$25" }
      }
    ],
    takeaway: "Check channel reports against blended CAC: total spend \xF7 all new customers."
  },
  {
    id: "email-revenue",
    group: "Do the math",
    title: "What is one email worth?",
    teaser: "3,000 subscribers, one send. Revenue per subscriber?",
    lesson: "email-and-lists",
    lessonTitle: "Email & Lists",
    minutes: 3,
    level: "Beginner",
    scene: emailScene,
    metricLabels: { orders: "Orders", rps: "Revenue per subscriber" },
    start: { state: emailBase, metrics: { orders: "?", rps: "?" } },
    situation: "You send one email to 3,000 subscribers. 30% open it, 10% of openers click, and 5% of clickers buy a $40 order.",
    question: "Roughly what did one send earn per subscriber?",
    options: [
      {
        text: "About $0.06",
        verdict: "best",
        state: { ...emailBase, hl: "buy", calc: ["3,000 \xD7 30% = 900 opens", "900 \xD7 10% = 90 clicks", "90 \xD7 5% = 4.5 orders", "4.5 \xD7 $40 = $180 \xF7 3,000 = $0.06"] },
        result: "900 opens \u2192 90 clicks \u2192 4.5 orders \u2192 $180. $180 \xF7 3,000 = $0.06 per subscriber. Small, but it adds up with a weekly send and a bigger list.",
        metrics: { orders: "4.5", rps: "$0.06" }
      },
      {
        text: "About $0.60",
        verdict: "bad",
        state: emailBase,
        result: "That is ten times too much. 4.5 orders is only $180 in total, and $180 \xF7 3,000 is $0.06.",
        metrics: { orders: "4.5", rps: "$0.06" }
      },
      {
        text: "About $40, the order value",
        verdict: "bad",
        state: emailBase,
        result: "$40 is the value of an order, not per subscriber. Most subscribers do not buy.",
        metrics: { orders: "4.5", rps: "$0.06" }
      },
      {
        text: "$180, the total",
        verdict: "ok",
        state: { ...emailBase, calc: ["$180 total"] },
        result: "$180 is the total for the send, which is correct, but the question asks per subscriber: $180 \xF7 3,000 = $0.06.",
        metrics: { orders: "4.5", rps: "$0.06" }
      }
    ],
    takeaway: "Multiply down the funnel, then divide by the list size to get revenue per subscriber."
  },
  {
    id: "viral-k",
    group: "Do the math",
    title: "Is the referral loop growing?",
    teaser: "200 users, 5 invites each, 10% join. What is k, and the total reach?",
    lesson: "referral-loops",
    lessonTitle: "Viral Loops & Referrals",
    minutes: 3,
    level: "Intermediate",
    scene: refScene,
    metricLabels: { k: "k", total: "Total reach" },
    start: { state: refBase, metrics: { k: "?", total: "?" } },
    situation: "You have 200 users. Each sends 5 invites, and 10% of invites become new users. Later waves behave the same way.",
    question: "What are k and the total reach?",
    options: [
      {
        text: "k = 0.5, total 400",
        verdict: "best",
        state: { ...refBase, hl: "invite", calc: ["200 \xD7 5 = 1,000 invites", "1,000 \xD7 10% = 100 new users", "k = 100 \xF7 200 = 0.5", "200 \xF7 (1 \u2212 0.5) = 400"] },
        result: "1,000 invites \xD7 10% = 100 new users, so k = 100 \xF7 200 = 0.5. Total reach = 200 \xF7 (1 \u2212 0.5) = 400.",
        metrics: { k: "0.5", total: "400" }
      },
      {
        text: "k = 5, it grows without limit",
        verdict: "bad",
        state: refBase,
        result: "5 is the number of invites, not k. k also multiplies by the share who join: 5 \xD7 10% = 0.5.",
        metrics: { k: "0.5", total: "400" }
      },
      {
        text: "k = 0.5, total 300",
        verdict: "bad",
        state: refBase,
        result: "The waves are 200 + 100 + 50 + 25 + \u2026 = 400. 300 is only the first two waves added up.",
        metrics: { k: "0.5", total: "400" }
      },
      {
        text: "k = 1, it sustains itself",
        verdict: "bad",
        state: refBase,
        result: "You would need each user to bring in one new user. Here each brings in half a user.",
        metrics: { k: "0.5", total: "400" }
      }
    ],
    takeaway: "k = invites per user \xD7 share who join. Total reach = starting users \xF7 (1 \u2212 k) while k is below 1."
  },
  {
    id: "cut-the-budget",
    group: "Fix the campaign",
    title: "Cut the budget by 20%",
    teaser: "The client wants $1,600 off an $8,000 film. What goes?",
    lesson: "production-budget",
    lessonTitle: "The Production Budget",
    minutes: 3,
    level: "Intermediate",
    scene: budgetScene,
    metricLabels: { total: "Budget", saved: "Saved" },
    start: { state: budBase, metrics: { total: "$8,000", saved: "$0" } },
    situation: "A client wants 20% off an $8,000 product film: $1,600. The plan has two locations, rented camera kit, an 8-hour day, a sound mixer and a 10% reserve.",
    question: "What do you cut?",
    options: [
      {
        text: "Drop the sound mixer and the 10% reserve",
        verdict: "bad",
        state: { ...budBase, callout: { node: "post", text: "No safety net" } },
        result: "Bad sound ruins a film and cannot be fixed later, and with no reserve any surprise becomes a crisis. Protect both.",
        metrics: { total: "$6,400", saved: "$1,600" }
      },
      {
        text: "One location, your own camera kit, and a shorter day",
        verdict: "best",
        state: { ...budBase, calc: ["One location \u2212$500", "Own camera kit \u2212$600", "Shorter day \u2212$500", "= \u2212$1,600"] },
        result: "Simplifying the idea saves $500 + $600 + $500 = $1,600 without touching sound, planning or the reserve.",
        metrics: { total: "$6,400", saved: "$1,600" }
      },
      {
        text: "Cut every line by 20%, including planning days",
        verdict: "ok",
        state: budBase,
        result: "It is even-handed but it cuts the things that protect the shoot, such as planning and rehearsal. Cut scope instead of cutting evenly.",
        metrics: { total: "$6,400", saved: "$1,600" }
      },
      {
        text: "Ask the crew to work for free",
        verdict: "bad",
        state: budBase,
        result: "Unpaid crew is unfair and unreliable, and it hurts your relationship with the people you want to hire again.",
        metrics: { total: "$8,000", saved: "$0" }
      }
    ],
    takeaway: "Cut scope (locations, days, rentals), not sound, planning or the reserve."
  },
  {
    id: "which-question",
    group: "Quick check",
    title: "Which one is the implication question?",
    teaser: "Four SPIN questions. Pick the one that puts a number on the problem.",
    lesson: "discovery-questions",
    lessonTitle: "Discovery Questions (SPIN)",
    minutes: 2,
    level: "Intermediate",
    scene: spinScene,
    metricLabels: { kind: "Question type" },
    start: { state: { hl: "buyer", flows: [fl(["a"], 1, "msg", [1], true)] }, metrics: { kind: "?" } },
    situation: 'You are selling invoicing software to a small business owner who says invoices are "a bit of a pain".',
    question: "Which question explores what the problem costs them?",
    options: [
      {
        text: '"How do you send invoices today?"',
        verdict: "bad",
        state: { hl: "sit", flows: [fl(["a"], 1.2, "msg", [1], true)] },
        result: "That is a situation question: it collects facts about how things work now.",
        metrics: { kind: "Situation" }
      },
      {
        text: '"What is the hardest part of that?"',
        verdict: "bad",
        state: { hl: "prob", flows: [fl(["a", "b"], 1.2, "msg", [1, 1], true)] },
        result: "That is a problem question: it invites them to say what is hard or slow.",
        metrics: { kind: "Problem" }
      },
      {
        text: '"How much time does that take each month, and what does it cost you?"',
        verdict: "best",
        state: { hl: "imp", calc: ["20 hours \xD7 $30 = $600 a month"], flows: [fl(["a", "b", "c"], 1.2, "msg", [1, 1, 1], true)] },
        result: 'Yes: an implication question. It turns "a pain" into a number, such as 20 hours \xD7 $30 = $600 a month.',
        metrics: { kind: "Implication" }
      },
      {
        text: '"If invoices went out the same day, what would that mean?"',
        verdict: "ok",
        state: { hl: "pay", flows: [fl(["a", "b", "c", "d"], 1.2, "sale", [1, 1, 1, 1], true)] },
        result: "That is a need-payoff question: it asks them to describe the value of a fix. It comes after the implication question.",
        metrics: { kind: "Need-payoff" }
      }
    ],
    takeaway: "S for facts, P for pain, I for cost, N for the value of fixing it, in that order."
  },
  {
    id: "shot-length",
    group: "Do the math",
    title: "How long is each shot?",
    teaser: "A 90-second film with about 30 cuts. What is the average shot length?",
    lesson: "editing-and-pacing",
    lessonTitle: "Editing & Pacing",
    minutes: 2,
    level: "Beginner",
    scene: editScene,
    metricLabels: { len: "Average shot" },
    start: { state: { hl: "trim", flows: [fl(["a", "b"], 1.5, "view")] }, metrics: { len: "?" } },
    situation: "You want a brisk 90-second film with about 30 cuts.",
    question: "About how long should the average shot be?",
    options: [
      {
        text: "2 seconds",
        verdict: "bad",
        state: { hl: "trim", calc: ["90 \xF7 2 s = 45 cuts"], flows: [fl(["a", "b"], 3, "view")] },
        result: "90 \xF7 2 = 45 cuts. That is faster than you wanted.",
        metrics: { len: "2 s" }
      },
      {
        text: "3 seconds",
        verdict: "best",
        state: { hl: "trim", calc: ["90 \xF7 3 s = 30 cuts"], flows: [fl(["a", "b"], 2, "view")] },
        result: "90 \xF7 3 = 30 cuts. Cuts = length \xF7 average shot length.",
        metrics: { len: "3 s" }
      },
      {
        text: "5 seconds",
        verdict: "bad",
        state: { hl: "trim", calc: ["90 \xF7 5 s = 18 cuts"], flows: [fl(["a", "b"], 1.2, "view")] },
        result: "90 \xF7 5 = 18 cuts. A calmer pace than you planned.",
        metrics: { len: "5 s" }
      },
      {
        text: "30 seconds",
        verdict: "bad",
        state: { hl: "trim", calc: ["90 \xF7 30 s = 3 cuts"], flows: [fl(["a", "b"], 0.6, "view")] },
        result: "30 is the number of cuts, not the length of a shot. 90 \xF7 30 s = 3 cuts.",
        metrics: { len: "30 s" }
      }
    ],
    takeaway: "Cuts = length \xF7 average shot length. Faster cuts feel more energetic."
  },
  {
    id: "honest-frame",
    group: "Spot the weak point",
    title: "Which frame is honest?",
    teaser: "Four ways to present a $39 price. Only one passes the fairness test.",
    lesson: "framing",
    lessonTitle: "Framing & Loss Aversion",
    minutes: 2,
    level: "Intermediate",
    scene: frameScene,
    metricLabels: { trust: "Trust afterwards" },
    start: { state: { hl: "frame", flows: [fl(["a", "b"], 1, "msg")] }, metrics: { trust: "?" } },
    situation: "You sell a bottle for $39 and want to make the price feel as fair as it is.",
    question: 'Which wording passes the test "will they feel it was fair when they see the full picture"?',
    options: [
      {
        text: '"$39, about 11 cents a day over a year (one payment)"',
        verdict: "best",
        state: { hl: "trust", calc: ["$39 \xF7 365 = $0.107 a day"], flows: [fl(["a", "b", "c", "d", "e"].slice(0, 4), 1.2, "sale", [1, 1, 1, 1])] },
        result: "It makes the price easy to compare and shows the real total. The customer feels informed.",
        metrics: { trust: "kept" }
      },
      {
        text: '"Only 11 cents a day!" with the $39 hidden',
        verdict: "bad",
        state: { hl: "trust", callout: { node: "trust", text: "Hidden total" } },
        result: "Hiding the total feels like a trick when they reach the checkout. People remember feeling misled.",
        metrics: { trust: "lost" }
      },
      {
        text: '"Was $79, now $39" where it was never sold at $79',
        verdict: "bad",
        state: { hl: "trust", callout: { node: "trust", text: "Invented price" } },
        result: 'An invented "normal price" is false, and in many places it is illegal. Use a price you really charged.',
        metrics: { trust: "lost" }
      },
      {
        text: '"You are losing coffee money every day" with a countdown that resets',
        verdict: "bad",
        state: { hl: "trust", callout: { node: "trust", text: "Fake urgency" } },
        result: "A loss frame can be fair when the loss is real. Fake urgency and a timer that resets are not.",
        metrics: { trust: "lost" }
      }
    ],
    takeaway: "Reframe to help comparison, never to hide the total or invent a reference."
  },
  {
    id: "best-one-liner",
    group: "Quick check",
    title: "Pick the strongest one-liner",
    teaser: "Four value propositions for a cake service. Which passes the five-second test?",
    lesson: "positioning",
    lessonTitle: "Positioning & Value Proposition",
    minutes: 2,
    level: "Beginner",
    scene: posScene,
    metricLabels: { test: "Strangers who repeat it" },
    start: { state: { hl: "why", flows: [fl(["a", "b", "c"], 1, "msg")] }, metrics: { test: "?" } },
    situation: "Sweetly makes custom birthday cakes for busy parents and delivers them next day.",
    question: "Which line is the strongest value proposition?",
    options: [
      {
        text: '"Quality cakes for every occasion."',
        verdict: "bad",
        state: { hl: "why", flows: [fl(["a", "b", "c"], 1, "msg", [0.5, 0.5, 0.5])], counts: true, unit: 1 },
        result: "It could describe any bakery. No target, no difference, no reason to pick you.",
        metrics: { test: "1 of 5" }
      },
      {
        text: '"Birthday cakes for busy parents, ordered in 2 minutes, delivered by 5 pm."',
        verdict: "best",
        state: { hl: "pick", flows: [fl(["a", "b", "c", "d"], 1.2, "sale", [0.95, 0.95, 0.95, 0.95])], counts: true, unit: 1 },
        result: "It names who it is for, what it is, and the difference that matters. Strangers can repeat it after five seconds.",
        metrics: { test: "4 of 5" }
      },
      {
        text: '"We are passionate about delicious baking."',
        verdict: "bad",
        state: { hl: "why", flows: [fl(["a", "b", "c"], 1, "msg", [0.5, 0.5, 0.5])], counts: true, unit: 1 },
        result: 'It talks about the company, not the customer, and "delicious" is what every bakery says.',
        metrics: { test: "1 of 5" }
      },
      {
        text: '"The best cakes in the city, at the lowest prices, with the fastest delivery and the friendliest service."',
        verdict: "ok",
        state: { hl: "why", flows: [fl(["a", "b", "c"], 1, "msg", [0.7, 0.7, 0.7])], counts: true, unit: 1 },
        result: "It makes four promises at once, which nobody believes, and it is too long to repeat. Pick the one difference that matters.",
        metrics: { test: "2 of 5" }
      }
    ],
    takeaway: "A value proposition names who, what and why you in words a stranger can repeat."
  }
];

// src/content/practiceA.ts
var brandBase = { hl: "exp", counts: true, unit: 10, flows: [fl(["l2", "l4"], 4, "sale", [0.2, 0.4])] };
var planBase = { hl: "goal", flows: [fl(["a", "b", "c", "d"], 2, "msg")] };
var ethBase = { hl: "disc", flows: [fl(["b"], 2, "view")] };
var recBase = { flows: [fl(["a"], 1.5, "msg"), fl(["b"], 1.5, "msg"), fl(["c"], 1.5, "msg")] };
var authBase = { hl: "buyer", flows: [fl(["l1", "l3"], 2, "view"), fl(["l2", "l4"], 2, "view")] };
var nudgeBase = { hl: "def", counts: true, unit: 20, flows: [fl(["h1", "o1"], 6, "lead", [1, 0.15])], meters: { def: 0.15 } };
var manipBase = { hl: "choice", flows: [fl(["a", "b"], 2, "msg")] };
var riskBase = { hl: "score", flows: [fl(["a"], 2, "msg")] };
var apprBase = { hl: "fine", flows: [fl(["c"], 2, "msg")] };
var launchBase = {
  counts: true,
  unit: 100,
  flows: [fl(["h1", "o1"], 4, "view", [0.3, 0.8]), fl(["h2", "o2"], 3, "view", [0.2, 0.6])]
};
var practiceA = [
  {
    id: "brand-promise-gap",
    group: "Spot the weak point",
    title: "The promise nobody can keep",
    teaser: "Ads say 2-day delivery, but most orders take 5. Where is the weak point?",
    lesson: "brand-basics",
    lessonTitle: lessonBySlug("brand-basics").title,
    minutes: 3,
    level: "Beginner",
    scene: lessonBySlug("brand-basics").scene,
    metricLabels: { kept: "Promise kept", rate: "Repeat rate" },
    start: { state: brandBase, metrics: { kept: "20%", rate: "16%" } },
    situation: 'A bottle shop promises "delivered in 2 days". Of its last 200 customers, only 40 got the order that fast, so the promise was kept 20% of the time. On-time customers reorder 40% of the time, late ones 10%. Repeat buyers are 32 of 200 (16%), and the owner wants to fix it.',
    question: "What should the owner do first?",
    options: [
      {
        text: "Redesign the logo and colours so the brand feels fresh",
        verdict: "bad",
        state: { hl: "look", callout: { node: "look", text: "Looks fixed, promise not" }, flows: [fl(["l1", "l3"], 2, "view")] },
        result: "The look is not the problem. The experience still breaks the promise 80% of the time, so repeat buyers stay at 32.",
        metrics: { kept: "20%", rate: "16%" }
      },
      {
        text: 'Change the promise to "3 to 5 days" and work on speeding up delivery',
        verdict: "best",
        state: {
          hl: "promise",
          calc: ["190 \xF7 200 = 95% kept", "190 \xD7 40% = 76", "10 \xD7 10% = 1", "77 \xF7 200 = 38.5% repeat"],
          counts: true,
          unit: 10,
          flows: [fl(["l2", "l4"], 4, "sale", [0.95, 0.4])]
        },
        result: "If 190 of 200 orders arrive within the new promise, 76 + 1 = 77 customers reorder, up from 32. A promise you can always keep is the cheapest marketing.",
        metrics: { kept: "95%", rate: "38.5%" }
      },
      {
        text: "Spend more on ads: more customers will fix the repeat rate",
        verdict: "bad",
        state: { hl: "aud", flows: [fl(["l1", "l3"], 5, "visit"), fl(["l2", "l4"], 5, "visit", [1, 0.2])] },
        result: "More customers meet the same broken promise, so the repeat rate stays at 16%. You pay more to repeat the disappointment.",
        metrics: { kept: "20%", rate: "16%" }
      },
      {
        text: "Keep the 2-day promise and pay for express couriers on every order, $6 each",
        verdict: "ok",
        state: {
          hl: "exp",
          calc: ["200 \xD7 $6 = $1,200 extra cost", "77 \u2212 32 = 45 more repeat buyers", "45 \xD7 $23 margin = $1,035", "$1,035 \u2212 $1,200 = \u2212$165"],
          counts: true,
          unit: 10,
          flows: [fl(["l2", "l4"], 4, "sale", [0.95, 0.4])]
        },
        result: "It does keep the promise, but at a cost of $1,200 it earns back only $1,035 in margin, so it loses $165. It could be right if the margin or the lifetime value were higher.",
        metrics: { kept: "95%", rate: "38.5%" }
      }
    ],
    takeaway: "A brand is the promise plus the experience: fix the gap between them before you touch the logo."
  },
  {
    id: "plan-budget-backwards",
    group: "Do the math",
    title: "Work back from 90 sales",
    teaser: "A goal, a conversion rate and a cost per visit. What budget, and what profit?",
    lesson: "marketing-plan-kpis",
    lessonTitle: lessonBySlug("marketing-plan-kpis").title,
    minutes: 3,
    level: "Intermediate",
    scene: lessonBySlug("marketing-plan-kpis").scene,
    metricLabels: { budget: "Budget", cac: "Cost per sale", profit: "Profit" },
    start: { state: planBase, metrics: { budget: "?", cac: "?", profit: "?" } },
    situation: "The goal is 90 sales in 90 days. You assume 2% of visitors buy, and a visit costs $0.25. The product sells for $50 and costs $20 to make and ship, so the margin is $30 per sale.",
    question: "What budget do you need, and what is the profit if the assumptions hold?",
    options: [
      {
        text: "Budget $1,125, cost per sale $12.50, profit $1,575",
        verdict: "best",
        state: {
          hl: "bud",
          calc: ["90 \xF7 2% = 4,500 visits", "4,500 \xD7 $0.25 = $1,125", "$1,125 \xF7 90 = $12.50 per sale", "90 \xD7 $30 \u2212 $1,125 = $1,575"],
          flows: [fl(["c", "d"], 3, "visit", [0.02, 1])]
        },
        result: "4,500 visits cost $1,125. Margin is 90 \xD7 $30 = $2,700, and $2,700 \u2212 $1,125 = $1,575. The $12.50 cost per sale is well under the $30 margin.",
        metrics: { budget: "$1,125", cac: "$12.50", profit: "$1,575" }
      },
      {
        text: "Budget $22.50, because 90 sales \xD7 $0.25",
        verdict: "bad",
        state: { hl: "bud", calc: ["90 \xD7 $0.25 = $22.50?", "but $0.25 is per visit, not per sale"], flows: [fl(["c", "d"], 3, "visit", [0.02, 1])] },
        result: "The $0.25 is the price of a visit, not of a sale. At 2% conversion you need 4,500 visits first, so $22.50 would buy only 90 visits.",
        metrics: { budget: "$22.50", cac: "?", profit: "?" }
      },
      {
        text: "Budget $1,125, profit $3,375 (revenue $4,500 minus the budget)",
        verdict: "bad",
        state: { hl: "kpi", calc: ["90 \xD7 $50 = $4,500 revenue", "$4,500 \u2212 $1,125 = $3,375?", "product cost is missing"] },
        result: "Revenue minus ad spend forgets the $20 it costs to make each product. Use margin: 90 \xD7 $30 = $2,700, minus $1,125 gives $1,575.",
        metrics: { budget: "$1,125", cac: "$12.50", profit: "$3,375" }
      },
      {
        text: "Budget $1,125, profit $2,700 (the margin is the profit)",
        verdict: "bad",
        state: { hl: "kpi", calc: ["90 \xD7 $30 = $2,700 margin", "ad spend $1,125 not subtracted"] },
        result: "$2,700 is the margin before ad spend. The $1,125 budget is a real cost, so profit is $2,700 \u2212 $1,125 = $1,575.",
        metrics: { budget: "$1,125", cac: "$12.50", profit: "$2,700" }
      }
    ],
    takeaway: "Work backwards: visits = sales \xF7 conversion rate, budget = visits \xD7 cost per visit, profit = sales \xD7 margin \u2212 budget."
  },
  {
    id: "ethics-gifted-video",
    group: "Quick check",
    title: "Gifted bottle, honest video",
    teaser: "A creator was given a free product and earns a commission. How should they say so?",
    lesson: "ethics-and-legal-basics",
    lessonTitle: lessonBySlug("ethics-and-legal-basics").title,
    minutes: 2,
    level: "Beginner",
    scene: lessonBySlug("ethics-and-legal-basics").scene,
    metricLabels: { clear: "Clear to a stranger?" },
    start: { state: ethBase, metrics: { clear: "?" } },
    situation: "A creator got a free bottle from a brand and earns a commission on every sale from their link. They genuinely like the bottle and are about to post a video review.",
    question: "Which way of telling viewers is best? (Rules differ by country, so check local rules and platform guidance.)",
    options: [
      {
        text: 'Say it at the start of the video and in the caption: "Gifted bottle, and I earn a commission from this link"',
        verdict: "best",
        state: { hl: "disc", callout: { node: "disc", text: "Clear, near the claim" }, flows: [fl(["b"], 2, "view")] },
        result: "It is plain, it comes before the claims, and it names both the gift and the commission. Viewers can weigh the opinion with the full picture.",
        metrics: { clear: "Yes" }
      },
      {
        text: "Add the tag among 20 other hashtags at the end of the caption",
        verdict: "bad",
        state: { hl: "disc", callout: { node: "disc", text: "Buried in hashtags" }, flows: [fl(["b"], 2, "view", [0.1])] },
        result: "A disclosure that needs hunting for is not a disclosure. Most viewers will never see it.",
        metrics: { clear: "No" }
      },
      {
        text: "Put it in the profile bio only, since the opinion is honest anyway",
        verdict: "bad",
        state: { hl: "disc", callout: { node: "disc", text: "Not near the video" }, flows: [fl(["b"], 2, "view", [0.1])] },
        result: "An honest opinion can still be influenced by a gift and a commission, and people deserve to know. A bio line is not near the claim.",
        metrics: { clear: "No" }
      },
      {
        text: 'Add a short "ad" label at the very end of a long caption',
        verdict: "ok",
        state: { hl: "disc", callout: { node: "disc", text: "Present but late and vague" }, flows: [fl(["b"], 2, "view", [0.5])] },
        result: "It is a step in the right direction, but it comes late and does not say that the bottle was a gift or that there is a commission. Say it where people will see it, in plain words.",
        metrics: { clear: "Partly" }
      }
    ],
    takeaway: "Disclose gifts, payments and commissions early, in plain words and near the claim, and check local rules."
  },
  {
    id: "reciprocity-real-gift",
    group: "Quick check",
    title: "Which gift is a real gift?",
    teaser: "Four ways to give first. Only one is reciprocity without a hook.",
    lesson: "reciprocity-commitment-liking",
    lessonTitle: lessonBySlug("reciprocity-commitment-liking").title,
    minutes: 2,
    level: "Intermediate",
    scene: lessonBySlug("reciprocity-commitment-liking").scene,
    metricLabels: { free: "Free to say no?" },
    start: { state: recBase, metrics: { free: "?" } },
    situation: "A small bakery wants to use reciprocity to win new customers for its birthday cakes. It has budget for one idea.",
    question: "Which idea uses reciprocity honestly?",
    options: [
      {
        text: "A free one-page guide to planning a birthday party, no email needed, with an open invitation to order",
        verdict: "best",
        state: { hl: "recip", callout: { node: "recip", text: "Useful and no strings" }, flows: [fl(["a"], 2, "msg")] },
        result: "It is useful, it is personal to their need and it has no strings. People remember who helped them first.",
        metrics: { free: "Yes" }
      },
      {
        text: 'A free cupcake handed over with "now you owe us an order, right?"',
        verdict: "bad",
        state: { hl: "yes", callout: { node: "yes", text: "A guilt gift" }, flows: [fl(["a"], 1, "msg", [0.4])] },
        result: "Attaching an obligation turns a gift into pressure. People notice the hook, and the sale costs you their trust.",
        metrics: { free: "No" }
      },
      {
        text: "A free month of a cake subscription that is easy to start and hard to cancel",
        verdict: "bad",
        state: { hl: "commit", callout: { node: "commit", text: "A trap, not a step" }, flows: [fl(["b"], 1, "msg", [0.4])] },
        result: "A free trial that is hard to leave is a foot-in-the-door trap. A small step must be good for the customer even if they stop there.",
        metrics: { free: "No" }
      },
      {
        text: "5% off, but only if they order today",
        verdict: "ok",
        state: { hl: "recip", callout: { node: "recip", text: "A discount, not a gift" }, flows: [fl(["a"], 2, "msg", [0.7])] },
        result: "A discount is a fair offer, but it is a deal with a deadline, not a gift given first. It builds no goodwill, so it is a different tool for a different goal.",
        metrics: { free: "Partly" }
      }
    ],
    takeaway: "A gift works when it is useful, personal and has no strings attached."
  },
  {
    id: "authority-small-lift",
    group: "Spot the weak point",
    title: "A 40% lift from an expert box",
    teaser: 'Page B shows an expert box and "wins" by 40%. What is wrong with the conclusion?',
    lesson: "authority-and-unity",
    lessonTitle: lessonBySlug("authority-and-unity").title,
    minutes: 3,
    level: "Intermediate",
    scene: lessonBySlug("authority-and-unity").scene,
    metricLabels: { rateA: "Version A rate", rateB: "Version B rate", lift: "Lift" },
    start: { state: authBase, metrics: { rateA: "10 of 500", rateB: "14 of 500", lift: "?" } },
    situation: 'You split visitors at random. Page A has 500 visitors and 10 buy. Page B adds a box about the designer, who is a real engineer with 12 years of experience, and has 500 visitors with 14 buyers. A teammate says "40% lift, authority works, roll it out everywhere".',
    question: "What is the right response?",
    options: [
      {
        text: "Roll it out everywhere now: a 40% lift is proof",
        verdict: "bad",
        state: {
          hl: "auth",
          calc: ["A: 10 \xF7 500 = 2.0%", "B: 14 \xF7 500 = 2.8%", "Lift: 0.8 \xF7 2.0 = 40%", "but only 4 more buyers"],
          flows: [fl(["l1", "l3"], 2, "view")]
        },
        result: "The 40% is correct as a percentage, but it rests on just 4 extra buyers, which could easily be chance. Big lifts on tiny numbers often fade.",
        metrics: { rateA: "2.0%", rateB: "2.8%", lift: "40%" }
      },
      {
        text: "Keep the test running to get more data, and keep the expert box only because it is real and checkable",
        verdict: "best",
        state: {
          hl: "auth",
          calc: ["A: 10 \xF7 500 = 2.0%", "B: 14 \xF7 500 = 2.8%", "Lift: 0.8 \xF7 2.0 = 40%", "Only 4 more buyers: wait"],
          callout: { node: "auth", text: "Real, but not proven yet" },
          flows: [fl(["l1", "l3"], 2, "view")]
        },
        result: "The numbers are 2.0% against 2.8%, a 40% lift on a gap of 4 buyers. Run it longer before you trust it, and keep the authority honest either way.",
        metrics: { rateA: "2.0%", rateB: "2.8%", lift: "40% (unproven)" }
      },
      {
        text: "Add a stock photo of a doctor in a white coat to make the effect stronger",
        verdict: "bad",
        state: { hl: "trust", callout: { node: "trust", text: "Borrowed authority" }, flows: [fl(["l1", "l3"], 1, "view", [0.5])] },
        result: "A made-up or borrowed authority is deception, and in many places it breaks advertising rules. Authority only works when it is real and relevant.",
        metrics: { rateA: "2.0%", rateB: "2.8%", lift: "?" }
      },
      {
        text: "Drop the idea: 4 buyers is noise, so authority does not work",
        verdict: "ok",
        state: { hl: "auth", callout: { node: "auth", text: "Not proven, not disproven" }, flows: [fl(["l1", "l3"], 2, "view", [0.6])] },
        result: "You are right that the gap is too small to trust. But noise cuts both ways: it does not prove the box does nothing. Collect more data first.",
        metrics: { rateA: "2.0%", rateB: "2.8%", lift: "unproven" }
      }
    ],
    takeaway: "A big percentage lift on a handful of buyers is noise until more data says otherwise, and authority must always be real."
  },
  {
    id: "nudges-recycled-default",
    group: "Fix the campaign",
    title: "The unticked box",
    teaser: "Only 15% pick the free recycled packaging. How do you raise it fairly?",
    lesson: "loss-aversion-and-nudges",
    lessonTitle: lessonBySlug("loss-aversion-and-nudges").title,
    minutes: 3,
    level: "Intermediate",
    scene: lessonBySlug("loss-aversion-and-nudges").scene,
    metricLabels: { opt: "Choose recycled box" },
    start: { state: nudgeBase, metrics: { opt: "300 of 2,000" } },
    situation: "A shop gets 2,000 orders a month. Recycled packaging costs the customer nothing, but the box is unticked and only 15% tick it: 2,000 \xD7 15% = 300 orders. The owner wants more orders to use it without tricking anyone.",
    question: "What is the best fix?",
    options: [
      {
        text: 'Pre-tick the recycled box, with a clear "untick if you prefer standard" line',
        verdict: "best",
        state: {
          hl: "def",
          calc: ["2,000 \xD7 15% = 300 now", "2,000 \xD7 70% = 1,400 pre-ticked", "1,400 \u2212 300 = 1,100 more"],
          counts: true,
          unit: 20,
          flows: [fl(["h1", "o1"], 6, "lead", [1, 0.7])],
          meters: { def: 0.7 }
        },
        result: "With a good, free, easy-to-change default, say 70% keep it: 2,000 \xD7 70% = 1,400, which is 1,100 more than 300. The customer pays nothing and can untick in one click.",
        metrics: { opt: "1,400 of 2,000" }
      },
      {
        text: 'Pre-tick a paid "Premium Care $9.99 a month" add-on in small grey text',
        verdict: "bad",
        state: { hl: "out", callout: { node: "out", text: "Would they pick it calmly?" }, flows: [fl(["h1", "o1"], 4, "lead", [1, 0.6])] },
        result: 'That is a dark pattern, not a nudge: it costs the customer money they did not clearly agree to. It fails the test of "would they choose it if they thought about it calmly".',
        metrics: { opt: "By accident" }
      },
      {
        text: 'Add the label "No thanks, I do not care about the planet" on the untick link',
        verdict: "bad",
        state: { hl: "out", callout: { node: "out", text: "Shaming, not helping" }, flows: [fl(["h1", "o1"], 4, "lead", [1, 0.3])] },
        result: "Shaming people for saying no is manipulation, and it makes the checkout feel hostile. A nudge makes the good choice easy, not the other choice embarrassing.",
        metrics: { opt: "Unclear" }
      },
      {
        text: "Keep it unticked, but add a one-line reason and a larger box",
        verdict: "ok",
        state: {
          hl: "ease",
          calc: ["2,000 \xD7 25% = 500", "500 \u2212 300 = 200 more"],
          counts: true,
          unit: 20,
          flows: [fl(["h2", "o2"], 6, "lead", [1, 0.25])]
        },
        result: "Clearer wording and an easier target can help a little. If it lifts the rate to 25%, that is 500 orders, only 200 more, well short of what a good default gives.",
        metrics: { opt: "500 of 2,000" }
      }
    ],
    takeaway: "Set defaults that are good for the customer and easy to change, never ones that cost them money in the dark."
  },
  {
    id: "persuasion-cancel-flow",
    group: "Quick check",
    title: "Redesign the cancel flow",
    teaser: "Joining takes one click, cancelling takes a phone call. Run the four questions.",
    lesson: "persuasion-vs-manipulation",
    lessonTitle: lessonBySlug("persuasion-vs-manipulation").title,
    minutes: 2,
    level: "Intermediate",
    scene: lessonBySlug("persuasion-vs-manipulation").scene,
    metricLabels: { test: "Four-question test" },
    start: { state: manipBase, metrics: { test: "Fails: free choice" } },
    situation: "A subscription box starts a plan in one click, but cancelling needs a phone call during office hours. Churn looks low, and the team is proud of it. In some countries, making cancellation harder than sign-up is restricted, so check local rules.",
    question: "Which redesign passes the truth, free choice, benefit and daylight questions?",
    options: [
      {
        text: "Cancel online in two clicks, with one real offer to pause or switch to a smaller box shown once",
        verdict: "best",
        state: { hl: "trust", callout: { node: "trust", text: "Easy exit builds trust" }, flows: [fl(["a", "b", "c", "d"], 2, "msg")] },
        result: "It is true, as easy to leave as to join, and the offers help people who are leaving for price reasons. Easy exits make joining feel safe.",
        metrics: { test: "Passes all four" }
      },
      {
        text: "Keep the phone-only cancel, but train staff to sound very friendly",
        verdict: "bad",
        state: { hl: "choice", callout: { node: "choice", text: "Still harder to leave" }, flows: [fl(["b"], 1, "msg", [0.4])] },
        result: "A friendly voice does not fix a hard exit. It still fails free choice, and the team would not want customers to know why it was designed that way.",
        metrics: { test: "Fails: free choice" }
      },
      {
        text: 'Add a pop-up "No, I do not want to save money" on the cancel button',
        verdict: "bad",
        state: { hl: "truth", callout: { node: "truth", text: "Confirmshaming" }, flows: [fl(["a"], 1, "msg", [0.4])] },
        result: "Confirmshaming makes the person feel foolish for deciding. It pressures instead of informing and fails the benefit and daylight questions.",
        metrics: { test: "Fails: truth, benefit" }
      },
      {
        text: "Move cancelling online, but spread it over five screens with an offer on each",
        verdict: "ok",
        state: { hl: "choice", callout: { node: "choice", text: "Better, still a maze" }, flows: [fl(["b"], 1.5, "msg", [0.7])] },
        result: "It is better than a phone call, but five screens of offers is still far harder than one click to join. The exit should be as easy as the entrance.",
        metrics: { test: "Fails: free choice" }
      }
    ],
    takeaway: "If leaving is harder than joining, the tactic fails the test: make saying no as easy as saying yes."
  },
  {
    id: "risk-rain-backup",
    group: "Do the math",
    title: "Is the rain backup worth it?",
    teaser: "A 30% chance of rain and a $2,400 lost day. Weigh it against a $180 deposit.",
    lesson: "risk-and-insurance",
    lessonTitle: lessonBySlug("risk-and-insurance").title,
    minutes: 3,
    level: "Intermediate",
    scene: lessonBySlug("risk-and-insurance").scene,
    metricLabels: { loss: "Expected loss", cost: "Backup cost" },
    start: { state: riskBase, metrics: { loss: "?", cost: "$180" } },
    situation: "An outdoor shoot day has a 30% chance of rain. A lost day costs crew $1,500, location $500 and talent $400. A backup plan, an indoor room held with a deposit, costs $180.",
    question: "What is the expected loss from rain, and what should you do?",
    options: [
      {
        text: "Expected loss $720: pay the $180 deposit, because it is far below the risk",
        verdict: "best",
        state: {
          hl: "backup",
          calc: ["$1,500 + $500 + $400 = $2,400", "30% \xD7 $2,400 = $720", "Backup deposit: $180", "$720 > $180: take the backup"],
          flows: [fl(["a", "b"], 2, "msg")]
        },
        result: "A lost day is $2,400, and 30% of that is $720 of expected loss. A $180 backup costs a quarter of that, so it is worth it. Write down the trigger and who decides.",
        metrics: { loss: "$720", cost: "$180" }
      },
      {
        text: "Skip it: a 30% chance means it will probably stay dry",
        verdict: "bad",
        state: { hl: "score", calc: ["30% chance, $2,400 if it happens", "30% \xD7 $2,400 = $720"], flows: [fl(["a"], 2, "msg")] },
        result: "It is more likely dry than wet, but a risk is chance times cost, not chance alone. $720 of expected loss is much more than the $180 deposit.",
        metrics: { loss: "$720", cost: "$0" }
      },
      {
        text: "Expected loss $2,400, so pay the deposit",
        verdict: "ok",
        state: { hl: "backup", calc: ["$2,400 is the cost if it happens", "expected loss = 30% \xD7 $2,400 = $720"], flows: [fl(["a", "b"], 2, "msg")] },
        result: "The decision is right, but the number is not: $2,400 is the cost of the lost day, not the expected loss. Multiply by the 30% chance to get $720.",
        metrics: { loss: "$2,400?", cost: "$180" }
      },
      {
        text: "No backup: insurance will pay the full $2,400 if it rains",
        verdict: "bad",
        state: { hl: "ins", callout: { node: "ins", text: "Read the exclusions" }, flows: [fl(["a", "c"], 2, "cash", [1, 0.3])] },
        result: "Never assume you are covered. Weather may be excluded or only covered for named causes, and there is usually an excess. Ask a broker and read the policy, because cover differs by country and insurer.",
        metrics: { loss: "$720", cost: "$0" }
      }
    ],
    takeaway: "Expected loss = chance \xD7 cost, and a backup is worth it when it costs less than that."
  },
  {
    id: "approvals-late-reorder",
    group: "Fix the campaign",
    title: "Three emails and a story change",
    teaser: "At fine cut, three people send separate notes and one wants the story reordered.",
    lesson: "approvals-and-feedback",
    lessonTitle: lessonBySlug("approvals-and-feedback").title,
    minutes: 3,
    level: "Intermediate",
    scene: lessonBySlug("approvals-and-feedback").scene,
    metricLabels: { rounds: "Rounds", days: "Editor days", cost: "Extra cost" },
    start: { state: apprBase, metrics: { rounds: "2 included", days: "10", cost: "$0" } },
    situation: "The edit is 10 days at $400 a day, $4,000, with 2 rounds included. At fine cut, three stakeholders email separate, partly conflicting notes. One wants the story reordered, which would mean 4 days of re-editing, because colour and sound are already done. The story was approved at rough cut.",
    question: "What do you do?",
    options: [
      {
        text: "Ask the project owner for one numbered list with timecodes, and price the reorder as an extra round",
        verdict: "best",
        state: {
          hl: "fine",
          calc: ["10 \xD7 $400 = $4,000 (2 rounds)", "Reorder: 4 \xD7 $400 = $1,600", "$1,600 \xF7 $4,000 = 40% more"],
          flows: [fl(["c", "d"], 2, "cash")]
        },
        result: "One list settles the conflicts and keeps one owner in charge. Pricing the reorder at 4 \xD7 $400 = $1,600, 40% of the edit fee, lets the client choose with the full cost in view.",
        metrics: { rounds: "3", days: "4", cost: "$1,600" }
      },
      {
        text: "Do all three sets of notes in the order they arrive, at no charge",
        verdict: "bad",
        state: { hl: "fine", callout: { node: "fine", text: "Three bosses, no list" }, flows: [fl(["c", "d"], 2, "msg")] },
        result: "Conflicting notes will keep coming, and you absorb the 4 days, $1,600, yourself. Late changes are the expensive ones, and unlimited rounds slow every project.",
        metrics: { rounds: "3+", days: "4+", cost: "$1,600 lost" }
      },
      {
        text: "Refuse everything: the story was approved at rough cut",
        verdict: "ok",
        state: { hl: "rough", callout: { node: "rough", text: "Approved, but be helpful" }, flows: [fl(["b"], 1.5, "msg")] },
        result: "Approvals do lock decisions, so you are right to defend the process. But a flat refusal damages trust: it is better to say what the change costs and let the owner decide.",
        metrics: { rounds: "2", days: "0", cost: "$0" }
      },
      {
        text: "Quietly apply the small notes and ignore the story note",
        verdict: "bad",
        state: { hl: "fine", callout: { node: "fine", text: "Silent, then surprise" }, flows: [fl(["c"], 2, "msg", [0.5])] },
        result: "Ignoring a note without saying so leads to a surprise at final review. Tell the owner what is in the list, what is not and what the reorder would cost.",
        metrics: { rounds: "2", days: "0", cost: "$0" }
      }
    ],
    takeaway: "Collect feedback into one list, name one owner, and price late changes in days."
  },
  {
    id: "launch-cost-per-result",
    group: "Do the math",
    title: "Cheapest view or cheapest result?",
    teaser: "Two $400 placements with very different views. Which one actually pays?",
    lesson: "launch-and-measure-a-video-campaign",
    lessonTitle: lessonBySlug("launch-and-measure-a-video-campaign").title,
    minutes: 3,
    level: "Intermediate",
    scene: lessonBySlug("launch-and-measure-a-video-campaign").scene,
    metricLabels: { views: "Views", cpr: "Cost per result" },
    start: { state: launchBase, metrics: { views: "25,000", cpr: "?" } },
    situation: "You spent $400 on each of two placements. The short-video feed gave 20,000 views, 200 clicks and 10 sign-ups. The long-video site gave 5,000 views, 100 clicks and 16 sign-ups. A sign-up is worth $30 to you.",
    question: "Which placement earns its money?",
    options: [
      {
        text: "The feed: $0.02 a view beats $0.08 on the long-video site",
        verdict: "bad",
        state: {
          hl: "short",
          calc: ["Feed: $400 \xF7 20,000 = $0.02 a view", "Long: $400 \xF7 5,000 = $0.08 a view", "but views are not sign-ups"],
          flows: [fl(["h1", "o1"], 4, "view", [0.3, 0.8])]
        },
        result: "The feed has the cheapest view, but sign-ups were the goal. Judge each placement by the number that matches its goal, not by the biggest total.",
        metrics: { views: "20,000", cpr: "$40" }
      },
      {
        text: "The long-video site: $25 a sign-up beats $40, so shift budget there and change one thing on the feed",
        verdict: "best",
        state: {
          hl: "long",
          calc: ["Feed: $400 \xF7 10 = $40 a sign-up", "Long: $400 \xF7 16 = $25 a sign-up", "$30 \u2212 $40 = \u2212$10 on the feed", "$30 \u2212 $25 = +$5 on the long site"],
          flows: [fl(["h2", "o2"], 3, "sale", [0.3, 0.6])]
        },
        result: "Each feed sign-up loses $10 and each long-site sign-up gains $5. Move budget toward the better result, and change just one thing on the feed to learn what helps.",
        metrics: { views: "25,000", cpr: "$25" }
      },
      {
        text: "Keep both as they are: the blended $30.77 per sign-up is close to $30",
        verdict: "bad",
        state: {
          hl: "rev",
          calc: ["$800 \xF7 26 sign-ups = $30.77", "hides $40 vs $25"],
          flows: [fl(["h1", "o1"], 3, "view", [0.3, 0.8]), fl(["h2", "o2"], 3, "view", [0.2, 0.6])]
        },
        result: "The blended $800 \xF7 26 = $30.77 is correct, but it averages a $40 and a $25 result into one number. It is above your $30 value, and it hides which placement is the problem.",
        metrics: { views: "25,000", cpr: "$30.77" }
      },
      {
        text: "Stop the feed now and put everything on the long-video site",
        verdict: "ok",
        state: { hl: "long", callout: { node: "long", text: "Right direction, small data" }, flows: [fl(["h2", "o2"], 4, "sale", [0.3, 0.6])] },
        result: "The direction is right, but the feed has only 10 sign-ups, and it may serve a goal of being seen. Shift budget and test one change first, rather than switching it off.",
        metrics: { views: "5,000", cpr: "$25" }
      }
    ],
    takeaway: "Judge each placement by cost per result, spend \xF7 results, not by the cheapest view or by one blended number."
  }
];

// src/content/practiceB.ts
var prospectBase = { hl: "reach", counts: true, unit: 5, flows: [fl(["c", "d"], 3, "msg", [0.15, 0.8])] };
var consultBase = { hl: "gap", flows: [fl(["a", "b"], 1.5, "msg", [1, 0.9])] };
var followBase = { hl: "recap", flows: [fl(["a", "b"], 1.5, "msg", [0.9, 0.5])] };
var pitchBase = { hl: "demo", flows: [fl(["b", "c"], 2, "view", [0.5, 0.5])] };
var negBase = { hl: "zone", flows: [fl(["l1"], 1.2, "cash"), fl(["l2"], 1.2, "cash")] };
var keepBase = { hl: "check", flows: [fl(["c", "d"], 2, "cash", [0.9, 0.9])] };
var actorBase = { hl: "nerves", flows: [fl(["a"], 2, "view", [0.8])] };
var exportBase = { hl: "exp", flows: [fl(["c"], 1.5, "sale")] };
var conceptBase = { hl: "brief", flows: [fl(["l1"], 1.2, "msg"), fl(["l2"], 1.2, "msg"), fl(["l3"], 1.2, "msg")] };
var daysBase = { hl: "d1", flows: [fl(["a"], 1.5, "sale")] };
var castBase = { hl: "release", flows: [fl(["c"], 1.5, "msg")] };
var practiceB = [
  /* 1 */
  {
    id: "prospect-time-block",
    group: "Do the math",
    title: "What does a 6-hour block produce?",
    teaser: "Turn a weekly prospecting block into names, replies and real conversations.",
    lesson: "prospecting",
    lessonTitle: lessonBySlug("prospecting").title,
    minutes: 3,
    level: "Beginner",
    scene: lessonBySlug("prospecting").scene,
    metricLabels: { names: "Names", good: "Good conversations" },
    start: { state: prospectBase, metrics: { names: "?", good: "?" } },
    situation: "You protect a 6-hour prospecting block each week and spend 8 minutes of research per name. From past weeks, 15% of the names reply and 80% of the repliers are a real fit.",
    question: "About how many good conversations does one block produce?",
    options: [
      {
        text: "About 7",
        verdict: "bad",
        state: { ...prospectBase, calc: ["360 \xF7 8 = 45 names", "45 \xD7 15% = 6.75 replies"] },
        result: "6.75 is the number of replies, not good conversations. Only 80% of repliers are a real fit.",
        metrics: { names: "45", good: "7?" }
      },
      {
        text: "About 5",
        verdict: "best",
        state: { ...prospectBase, calc: ["6 h = 360 min; 360 \xF7 8 = 45 names", "45 \xD7 15% = 6.75 replies", "6.75 \xD7 80% = 5.4 good talks"] },
        result: "360 \xF7 8 = 45 names, \xD7 15% = 6.75 replies, \xD7 80% = 5.4. About 5 good conversations a week.",
        metrics: { names: "45", good: "5.4" }
      },
      {
        text: "About 36",
        verdict: "bad",
        state: { ...prospectBase, calc: ["45 \xD7 80% = 36", "but no reply rate applied"] },
        result: "That applies the 80% fit rate to every name, as if all 45 replied. The 15% reply rate comes first.",
        metrics: { names: "45", good: "36?" }
      },
      {
        text: "About 4",
        verdict: "bad",
        state: { ...prospectBase, calc: ["240 \xF7 8 = 30 names", "30 \xD7 15% \xD7 80% = 3.6"] },
        result: "That is the answer for a 4-hour block. Your block is 6 hours: 360 minutes, so 45 names, not 30.",
        metrics: { names: "30", good: "3.6" }
      }
    ],
    takeaway: "Minutes \xF7 minutes per name gives names; then multiply by the reply rate and the fit rate, in that order."
  },
  /* 2 */
  {
    id: "consult-not-worth-it",
    group: "Quick check",
    title: "When the gap is smaller than the price",
    teaser: "The buyer's own numbers say the tool does not pay. What does a real adviser say?",
    lesson: "consultative-selling",
    lessonTitle: lessonBySlug("consultative-selling").title,
    minutes: 2,
    level: "Intermediate",
    scene: lessonBySlug("consultative-selling").scene,
    metricLabels: { value: "Value a year", payback: "Payback" },
    start: { state: consultBase, metrics: { value: "?", payback: "?" } },
    situation: "A buyer tells you the team loses 4 hours a month to manual reports, at about $40 an hour. Your tool would remove all of that and costs $3,000 a year.",
    question: "What do you say?",
    options: [
      {
        text: "Raise the hours to 12 in the model so it clearly pays back",
        verdict: "bad",
        state: { ...consultBase, calc: ["12 h \xD7 $40 = $480 a month", "$480 \xD7 12 = $5,760 a year"] },
        result: "Those are not the buyer's numbers. A gap you invented falls apart the first time someone checks it, and so does your credibility.",
        metrics: { value: "$5,760?", payback: "not real" }
      },
      {
        text: "Show the numbers and say it is not worth it yet; offer to look again if volume grows",
        verdict: "best",
        state: {
          ...consultBase,
          hl: "rec",
          callout: { node: "rec", text: "Only what fits" },
          calc: ["4 h \xD7 $40 = $160 a month", "$160 \xD7 12 = $1,920 a year", "$1,920 is less than $3,000: not yet"]
        },
        result: "4 \xD7 $40 = $160 a month, $1,920 a year, below the $3,000 price (payback about 19 months). Saying so earns trust that pays back through a later need or a referral.",
        metrics: { value: "$1,920", payback: "19 months" }
      },
      {
        text: "Say it is not worth it and end the call",
        verdict: "ok",
        state: { ...consultBase, hl: "rec", calc: ["$1,920 a year vs $3,000 cost"] },
        result: "The honesty is right, but you gave up the relationship. Agree what would change the answer, such as more report volume, and a date to check back.",
        metrics: { value: "$1,920", payback: "19 months" }
      },
      {
        text: "Discount to $1,800 so the price fits under the gap",
        verdict: "bad",
        state: { ...consultBase, hl: "rec", calc: ["$1,920 \u2212 $1,800 = $120 gain a year"] },
        result: "You would earn little and start the relationship by cutting price at the first doubt. The adviser move is to state the numbers, not to bend the price around them.",
        metrics: { value: "$1,920", payback: "11 months" }
      }
    ],
    takeaway: "If the buyer's own numbers show a gap smaller than your price, say so and agree when to look again."
  },
  /* 3 */
  {
    id: "follow-up-new-reason",
    group: "Fix the campaign",
    title: "Four days of silence",
    teaser: 'You have a draft that says "just checking in". Fix it.',
    lesson: "follow-up",
    lessonTitle: lessonBySlug("follow-up").title,
    minutes: 2,
    level: "Beginner",
    scene: lessonBySlug("follow-up").scene,
    metricLabels: { reason: "New reason to reply", next: "Next step" },
    start: { state: followBase, metrics: { reason: "?", next: "?" } },
    situation: 'You demoed to Sam, who said the board needs month-end numbers by the 14th. You sent a recap, and four days later there is no reply. Your draft says "Hi Sam, just checking in to see if you had a chance to look at my proposal."',
    question: "What do you send instead?",
    options: [
      {
        text: "Send the draft as written: short and polite",
        verdict: "bad",
        state: { ...followBase, hl: "value", callout: { node: "value", text: "Nothing new" } },
        result: '"Just checking in" asks Sam to do work and gives nothing back, so it is easy to ignore.',
        metrics: { reason: "none", next: "none" }
      },
      {
        text: "Send the sample report you promised, in the board format, and propose Thursday at 10:00 to go through it",
        verdict: "best",
        state: {
          hl: "value",
          callout: { node: "value", text: "New reason + dated next step" },
          flows: [fl(["b", "c"], 1.5, "msg", [0.9, 0.9])]
        },
        result: "It brings something Sam can use without replying, ties to the 14th, and offers a dated next step. Each touch in a sequence needs its own reason.",
        metrics: { reason: "sample report", next: "Thu 10:00" }
      },
      {
        text: "Resend the same message every day until Sam answers",
        verdict: "bad",
        state: { ...followBase, hl: "nudge", flows: [fl(["b", "c", "d"], 3, "msg", [0.7, 0.6, 0.5])], callout: { node: "nudge", text: "Nagging" } },
        result: "The same message louder is nagging. Plan a sequence, for example days 1, 4, 9 and 16, where each message adds something.",
        metrics: { reason: "none", next: "none" }
      },
      {
        text: "Send a break-up message now, closing the file",
        verdict: "ok",
        state: { ...followBase, hl: "brk", flows: [fl(["d", "e"], 2, "msg", [0.8, 0.7])] },
        result: "Break-up messages can bring replies, but they come at the end of the sequence, around day 16. At day 4 you have not yet given Sam a single new reason to answer.",
        metrics: { reason: "weak", next: "none" }
      }
    ],
    takeaway: 'Replace "just checking in" with something useful and a dated next step.'
  },
  /* 4 */
  {
    id: "pitch-demo-off-topic",
    group: "Spot the weak point",
    title: "The 12-feature demo plan",
    teaser: "A 45-minute demo is planned. Find the weak point before the call.",
    lesson: "the-pitch-and-demo",
    lessonTitle: lessonBySlug("the-pitch-and-demo").title,
    minutes: 3,
    level: "Intermediate",
    scene: lessonBySlug("the-pitch-and-demo").scene,
    metricLabels: { feat: "Features shown", off: "Off topic" },
    start: { state: pitchBase, metrics: { feat: "12", off: "?" } },
    situation: "Your plan for a 45-minute demo shows 12 features at 3 minutes each, which leaves 9 minutes for questions and the next step. The buyer named 3 problems on the discovery call, and 3 of the 12 features address them.",
    question: "What is the biggest weak point in the plan?",
    options: [
      {
        text: "Only 9 minutes are left for questions and the next step",
        verdict: "bad",
        state: { ...pitchBase, calc: ["9 \xF7 45 = 20%"] },
        result: "20% is close to the fifth of the slot that a good demo keeps for questions and the next step. That part is fine.",
        metrics: { feat: "12", off: "?" }
      },
      {
        text: "9 of the 12 features are off topic: 75% of the demo does not answer the buyer's problems",
        verdict: "best",
        state: { ...pitchBase, calc: ["12 \xD7 3 min = 36 min", "3 of 12 match the buyer", "9 \xF7 12 = 75% off topic"] },
        result: "Three of twelve features fit, so 9 \xF7 12 = 75% of the features are noise. Rebuild the demo as three moments, one per problem, using their data.",
        metrics: { feat: "12", off: "75%" }
      },
      {
        text: "There is no backup recording in case the login breaks",
        verdict: "ok",
        state: { ...pitchBase, hl: "next", callout: { node: "next", text: "Keep a backup" } },
        result: "A real risk and worth fixing, but a smooth demo of the wrong things still loses the room. Fix the content first.",
        metrics: { feat: "12", off: "?" }
      },
      {
        text: "The plan does not open with a history of your company",
        verdict: "bad",
        state: { ...pitchBase, hl: "goal" },
        result: "Opening with your own story pushes the buyer further back. Open with the problems they named and say what you will show for each.",
        metrics: { feat: "12", off: "75%" }
      }
    ],
    takeaway: "Count how many planned features answer the buyer's own problems, and cut the rest."
  },
  /* 5 */
  {
    id: "negotiate-trade-not-discount",
    group: "Do the math",
    title: "Which reply protects the margin?",
    teaser: "The buyer asks for 20% off. Compare a discount, a split and a trade.",
    lesson: "negotiation",
    lessonTitle: lessonBySlug("negotiation").title,
    minutes: 3,
    level: "Intermediate",
    scene: lessonBySlug("negotiation").scene,
    metricLabels: { price: "Price a year", margin: "Margin a year" },
    start: { state: negBase, metrics: { price: "$12,000", margin: "$8,000" } },
    situation: 'List price is $12,000 a year and it costs you $4,000 a year to serve, so margin is $8,000. The buyer says: "We love it, but we need 20% off."',
    question: "Which reply keeps the most margin per year?",
    options: [
      {
        text: "Give the 20% to close quickly",
        verdict: "bad",
        state: { ...negBase, hl: "deal", calc: ["$12,000 \xD7 80% = $9,600", "$9,600 \u2212 $4,000 = $5,600 margin"] },
        result: "Margin falls from $8,000 to $5,600, a 30% cut, and you got nothing in return.",
        metrics: { price: "$9,600", margin: "$5,600" }
      },
      {
        text: "Meet in the middle at $10,800",
        verdict: "bad",
        state: { ...negBase, hl: "deal", calc: ["($12,000 + $9,600) \xF7 2 = $10,800", "$10,800 \u2212 $4,000 = $6,800"] },
        result: "Splitting the difference rewards the buyer's anchor. You still give $1,200 for nothing and margin drops to $6,800.",
        metrics: { price: "$10,800", margin: "$6,800" }
      },
      {
        text: '"If you sign for two years and pay each year upfront, I can take 5% off"',
        verdict: "best",
        state: {
          ...negBase,
          hl: "deal",
          calc: ["$12,000 \xD7 95% = $11,400", "$11,400 \u2212 $4,000 = $7,400 a year", "2 years \xD7 $7,400 = $14,800"],
          flows: [fl(["l3", "l4"], 2, "cash", [0.9, 0.9])]
        },
        result: "A small conditional concession: margin is $7,400 a year, $1,200 more than the 20% discount, and you lock in a second year.",
        metrics: { price: "$11,400", margin: "$7,400" }
      },
      {
        text: '"If you sign for two years, I can take 10% off"',
        verdict: "ok",
        state: { ...negBase, hl: "deal", calc: ["$12,000 \xD7 90% = $10,800", "$10,800 \u2212 $4,000 = $6,800 a year"] },
        result: "Conditional is the right shape, and you gain a second year. But you give $1,200 where 5% ($600) might have been enough, and you did not ask for upfront payment as well.",
        metrics: { price: "$10,800", margin: "$6,800" }
      }
    ],
    takeaway: "Trade a small, conditional concession for something valuable; compare options by margin, not by percentage."
  },
  /* 6 */
  {
    id: "upsell-churn-vs-addon",
    group: "Do the math",
    title: "Fewer cancellations or more add-ons?",
    teaser: "One quarter of work, two possible projects. Which is worth more next year?",
    lesson: "upsell-and-retention",
    lessonTitle: lessonBySlug("upsell-and-retention").title,
    minutes: 3,
    level: "Intermediate",
    scene: lessonBySlug("upsell-and-retention").scene,
    metricLabels: { kept: "Customers kept", rev: "Yearly revenue" },
    start: { state: keepBase, metrics: { kept: "80", rev: "$86,400" } },
    situation: "You have 100 customers at $1,000 a year. Today 20% churn and 20% of the kept ones buy a $400 add-on: next year is 80 \xD7 $1,000 + 16 \xD7 $400 = $86,400. Project 1 cuts churn to 15%. Project 2 lifts the add-on rate to 35% (churn stays at 20%).",
    question: "Which project adds more revenue next year?",
    options: [
      {
        text: "Project 1, the churn cut: $91,800",
        verdict: "best",
        state: {
          ...keepBase,
          calc: ["85 kept \xD7 $1,000 = $85,000", "85 \xD7 20% = 17 \xD7 $400 = $6,800", "$85,000 + $6,800 = $91,800 (+$5,400)"]
        },
        result: "Churn at 15% keeps 85 customers, who also buy add-ons: $91,800, which is $5,400 more than today. Keeping customers lifts both parts of revenue.",
        metrics: { kept: "85", rev: "$91,800" }
      },
      {
        text: "Project 2, the add-on lift: $91,200",
        verdict: "ok",
        state: {
          ...keepBase,
          hl: "exp",
          calc: ["80 \xD7 $1,000 = $80,000", "80 \xD7 35% = 28 \xD7 $400 = $11,200", "$91,200 (+$4,800)"]
        },
        result: "A strong result, but $600 less than the churn cut. It can still be the right project if customers are already very sticky and the add-on is easy to sell.",
        metrics: { kept: "80", rev: "$91,200" }
      },
      {
        text: "Project 2: add-on buyers rise 75%, while churn improves only 25%",
        verdict: "bad",
        state: { ...keepBase, hl: "exp", calc: ["16 \u2192 28 buyers = +75%", "but each is only $400"] },
        result: "Percent jumps hide the size of the base. In dollars, 12 more add-on buyers are worth $4,800, and 5 more kept customers are worth $5,400.",
        metrics: { kept: "80", rev: "$91,200" }
      },
      {
        text: "They are equal: each gives about 5% more",
        verdict: "bad",
        state: { ...keepBase, calc: ["$5,400 \xF7 $86,400 = 6.3%", "$4,800 \xF7 $86,400 = 5.6%"] },
        result: "Close, but not equal: +$5,400 against +$4,800. When two levers are near each other, work out the dollars before choosing.",
        metrics: { kept: "85 / 80", rev: "$91,800 / $91,200" }
      }
    ],
    takeaway: "Compare retention and upsell projects in dollars; a kept customer also keeps buying add-ons."
  },
  /* 7 */
  {
    id: "non-actors-stiff-take",
    group: "Fix the campaign",
    title: "She sounds like an announcer",
    teaser: "Take one is stiff, the plan has no spare time. What do you change?",
    lesson: "directing-non-actors",
    lessonTitle: lessonBySlug("directing-non-actors").title,
    minutes: 3,
    level: "Beginner",
    scene: lessonBySlug("directing-non-actors").scene,
    metricLabels: { takes: "Takes planned", mins: "Minutes" },
    start: { state: actorBase, metrics: { takes: "30", mins: "60" } },
    situation: "You are filming a shop owner in a 60-minute session. The plan is 10 lines \xD7 3 takes \xD7 2 minutes each = 60 minutes, with no spare time. On take one she recites her line from memory in a flat announcer voice.",
    question: "What do you do next?",
    options: [
      {
        text: "Chat for five minutes, ask the line as a question, give one note per take, and cut to 8 lines",
        verdict: "best",
        state: {
          hl: "task",
          calc: ["8 lines \xD7 3 takes = 24 takes", "24 \xD7 2 min = 48 min", "60 \u2212 48 = 12 min spare (5 for the chat)"],
          flows: [fl(["b"], 2, "msg"), fl(["c"], 1.5, "lead")]
        },
        result: "A question makes her think, and thinking looks natural. Cutting to 8 lines frees 12 spare minutes, enough for the chat and for the unexpected.",
        metrics: { takes: "24", mins: "48" }
      },
      {
        text: "Keep rolling line one until it sounds perfect, even if it takes six takes",
        verdict: "bad",
        state: { ...actorBase, hl: "takes", calc: ["line 1: 6 takes", "9 lines \xD7 3 = 27 takes", "33 \xD7 2 min = 66 min, over 60"] },
        result: "Repeating a recited line rarely makes it more natural, and the plan now runs 6 minutes over the session.",
        metrics: { takes: "33", mins: "66" }
      },
      {
        text: "Give her four notes at once: slower, look up, smile, a bit louder",
        verdict: "bad",
        state: { ...actorBase, hl: "takes", callout: { node: "takes", text: "Too many notes" } },
        result: "Stacked notes make a nervous person think about everything and do nothing naturally. Give one note per take, and say what was good first.",
        metrics: { takes: "30", mins: "60" }
      },
      {
        text: "Hand her a cue card with the exact words so she stops forgetting them",
        verdict: "ok",
        state: { ...actorBase, hl: "task" },
        result: "It removes the memory worry, but she will still be reading a line, so the voice stays flat. Asking a question gets the same words in her own voice.",
        metrics: { takes: "30", mins: "60" }
      }
    ],
    takeaway: "Direct the task, give one note per take, and plan spare time so a nervous person can relax."
  },
  /* 8 */
  {
    id: "captions-bitrate-limit",
    group: "Do the math",
    title: "Fit the file under the upload limit",
    teaser: "A 90-second film must be under 80 MB. Which bitrate is safe?",
    lesson: "captions-thumbnails-export",
    lessonTitle: lessonBySlug("captions-thumbnails-export").title,
    minutes: 3,
    level: "Intermediate",
    scene: lessonBySlug("captions-thumbnails-export").scene,
    metricLabels: { rate: "Video bitrate", size: "Size with audio" },
    start: { state: exportBase, metrics: { rate: "?", size: "?" } },
    situation: "A platform rejects files over 80 MB. Your film is 90 seconds long, and the audio track adds about 1.5 MB. File size in megabytes = bitrate (Mbit/s) \xD7 seconds \xF7 8.",
    question: "Which video bitrate do you choose?",
    options: [
      {
        text: "10 Mbit/s",
        verdict: "bad",
        state: { ...exportBase, calc: ["10 \xD7 90 = 900 Mbit", "900 \xF7 8 = 112.5 MB", "+ 1.5 audio = 114 MB"] },
        result: "114 MB is far over the 80 MB limit. The upload would be rejected.",
        metrics: { rate: "10 Mbit/s", size: "114 MB" }
      },
      {
        text: "7 Mbit/s, the highest that seems to fit",
        verdict: "bad",
        state: { ...exportBase, calc: ["7 \xD7 90 \xF7 8 = 78.75 MB", "+ 1.5 audio = 80.25 MB", "over the 80 MB limit"] },
        result: "The video alone is 78.75 MB, but with audio the file is 80.25 MB, just over the limit. Leave room for the audio and some margin.",
        metrics: { rate: "7 Mbit/s", size: "80.25 MB" }
      },
      {
        text: "6 Mbit/s",
        verdict: "best",
        state: { ...exportBase, calc: ["6 \xD7 90 = 540 Mbit", "540 \xF7 8 = 67.5 MB", "+ 1.5 audio = 69 MB, under 80"] },
        result: "6 \xD7 90 \xF7 8 = 67.5 MB, about 69 MB with audio. It fits with a safe margin and keeps the quality high.",
        metrics: { rate: "6 Mbit/s", size: "69 MB" }
      },
      {
        text: "5 Mbit/s",
        verdict: "ok",
        state: { ...exportBase, calc: ["5 \xD7 90 \xF7 8 = 56.25 MB", "+ 1.5 audio = 57.75 MB"] },
        result: "It uploads without trouble, but at 57.75 MB you give up quality for room you do not need. 6 Mbit/s fits too.",
        metrics: { rate: "5 Mbit/s", size: "57.75 MB" }
      }
    ],
    takeaway: "Size = bitrate \xD7 seconds \xF7 8. Add the audio and keep a margin under the limit."
  },
  /* 9 */
  {
    id: "brief-weighted-score",
    group: "Quick check",
    title: "Score the three concepts",
    teaser: "The brief says budget matters most. Which concept wins on a weighted score?",
    lesson: "brief-and-creative-concept",
    lessonTitle: lessonBySlug("brief-and-creative-concept").title,
    minutes: 3,
    level: "Intermediate",
    scene: lessonBySlug("brief-and-creative-concept").scene,
    metricLabels: { a: "Concept A", b: "Concept B", c: "Concept C" },
    start: { state: conceptBase, metrics: { a: "?", b: "?", c: "?" } },
    situation: "The brief has a fixed $5,000 budget, so you weight budget fit 50%, audience fit 30% and originality 20%. Scores out of 5, as audience, budget, originality: A (3, 5, 3), B (4, 4, 3), C (3, 1, 5).",
    question: "Which concept do you take forward?",
    options: [
      {
        text: 'Concept A, "Behind the counter"',
        verdict: "best",
        state: {
          hl: "ca",
          calc: ["A: 0.9 + 2.5 + 0.6 = 4.0", "B: 1.2 + 2.0 + 0.6 = 3.8", "C: 0.9 + 0.5 + 1.0 = 2.4"],
          labels: { ca: "score 4.0", cb: "score 3.8", cc: "score 2.4" },
          meters: { ca: 0.8, cb: 0.76, cc: 0.48 }
        },
        result: "With budget at 50%, A scores 4.0 against 3.8 for B and 2.4 for C. The weights come from the brief, so the choice comes from the brief too.",
        metrics: { a: "4.0", b: "3.8", c: "2.4" }
      },
      {
        text: 'Concept B, "One bike, one day"',
        verdict: "ok",
        state: {
          hl: "cb",
          calc: ["B: 1.2 + 2.0 + 0.6 = 3.8", "A: 0.9 + 2.5 + 0.6 = 4.0"],
          labels: { ca: "score 4.0", cb: "score 3.8", cc: "score 2.4" },
          meters: { ca: 0.8, cb: 0.76, cc: 0.48 }
        },
        result: "B has the best audience fit and is a close second, 3.8 against 4.0. It would win if audience fit mattered more than budget, but this brief says the opposite.",
        metrics: { a: "4.0", b: "3.8", c: "2.4" }
      },
      {
        text: 'Concept C, "The bike chase": it is the most original',
        verdict: "bad",
        state: {
          hl: "cc",
          calc: ["C: 0.9 + 0.5 + 1.0 = 2.4"],
          labels: { ca: "score 4.0", cb: "score 3.8", cc: "score 2.4" },
          meters: { ca: 0.8, cb: 0.76, cc: 0.48 }
        },
        result: "Originality is only 20% of the score, and C scores 1 out of 5 on budget, which is the heaviest weight. It fails the brief.",
        metrics: { a: "4.0", b: "3.8", c: "2.4" }
      },
      {
        text: "A and B tie on a simple average (3.67 each), so choose by gut feeling",
        verdict: "bad",
        state: {
          hl: "brief",
          calc: ["A: (3 + 5 + 3) \xF7 3 = 3.67", "B: (4 + 4 + 3) \xF7 3 = 3.67", "weights break the tie"],
          flows: conceptBase.flows
        },
        result: "An unweighted average ignores what the brief says matters. Applying the weights breaks the tie: A 4.0, B 3.8.",
        metrics: { a: "3.67", b: "3.67", c: "3.0" }
      }
    ],
    takeaway: "Weight the criteria from the brief, then multiply and add: an unweighted average can hide the winner."
  },
  /* 10 */
  {
    id: "schedule-days-needed",
    group: "Do the math",
    title: "How many days for 18 setups?",
    teaser: "Count capacity per day, including the company move, before you promise a number.",
    lesson: "scheduling-a-multi-day-shoot",
    lessonTitle: lessonBySlug("scheduling-a-multi-day-shoot").title,
    minutes: 3,
    level: "Intermediate",
    scene: lessonBySlug("scheduling-a-multi-day-shoot").scene,
    metricLabels: { cap: "Capacity (3 days)", days: "Days to book" },
    start: { state: daysBase, metrics: { cap: "?", days: "?" } },
    situation: "The shot list has 18 setups and the client wants all of them. A day runs from call 8:00 to wrap 18:00, minus 30 minutes arrival, 60 minutes for the meal and 30 minutes for wrap. A setup averages 80 minutes. Day 1 is the studio, day 2 includes a 60-minute company move, day 3 is the location.",
    question: "How many days do you book?",
    options: [
      {
        text: "3 days: 18 setups \xF7 6 per day = 3",
        verdict: "bad",
        state: { ...daysBase, calc: ["480 \xF7 80 = 6 per day", "18 \xF7 6 = 3 days", "ignores the move"] },
        result: "That treats every day as a full day. Day 2 loses an hour to the company move, so it holds fewer setups.",
        metrics: { cap: "18?", days: "3" }
      },
      {
        text: "3 days: the move day still fits 5.25, which rounds up to 6",
        verdict: "bad",
        state: { ...daysBase, hl: "move", calc: ["420 \xF7 80 = 5.25", "round DOWN to 5, not up to 6"] },
        result: "Always round down. A fifth of a setup is not a setup, so the move day holds 5 and three days hold only 17.",
        metrics: { cap: "17", days: "3" }
      },
      {
        text: "4 days: three days hold 17 setups, which is one short",
        verdict: "best",
        state: {
          hl: "d2",
          calc: ["Days 1 and 3: 480 \xF7 80 = 6 each", "Move day: 420 \xF7 80 = 5.25, so 5", "6 + 5 + 6 = 17, less than 18", "Book a 4th day"],
          flows: [fl(["a"], 1.5, "cash"), fl(["b"], 1.5, "cash")]
        },
        result: "Normal days fit 480 \xF7 80 = 6, and the move day fits 420 \xF7 80 = 5.25, so 5. 6 + 5 + 6 = 17 setups, one short of 18, so the plan needs a fourth day (it can be a short one).",
        metrics: { cap: "17", days: "4" }
      },
      {
        text: "3 days, and cut one setup from the list",
        verdict: "ok",
        state: { ...daysBase, hl: "d3", calc: ["6 + 5 + 6 = 17 setups", "17 planned = 17 capacity", "no spare setup left"] },
        result: "It works on paper if the client agrees to lose a shot, but you would have zero buffer. Fine as a cost-saving option, not as the plan for all 18.",
        metrics: { cap: "17", days: "3" }
      }
    ],
    takeaway: "Setups per day = usable minutes \xF7 minutes per setup, rounded down, with fewer setups on a move day."
  },
  /* 11 */
  {
    id: "casting-missing-releases",
    group: "Spot the weak point",
    title: "Three of five releases signed",
    teaser: "Find the gap in the paperwork the night before the shoot.",
    lesson: "casting-and-releases",
    lessonTitle: lessonBySlug("casting-and-releases").title,
    minutes: 3,
    level: "Intermediate",
    scene: lessonBySlug("casting-and-releases").scene,
    metricLabels: { signed: "Releases signed" },
    start: { state: castBase, metrics: { signed: "3 of 5" } },
    situation: `Five recognisable people appear in tomorrow's shoot: the lead, three customers and a 15-year-old apprentice. Signed releases exist for the lead and two customers. The third customer and the apprentice have only said "sure, no problem" in a chat.`,
    question: "What is the weak point, and what do you do?",
    options: [
      {
        text: "3 of 5 is 60% and the main people are signed, so go ahead",
        verdict: "bad",
        state: { ...castBase, callout: { node: "release", text: "2 missing" } },
        result: "Every recognisable person needs consent, not most of them. A chat message does not record usage terms, and one of the two is a minor.",
        metrics: { signed: "3 of 5" }
      },
      {
        text: "Two releases are missing. Before filming, send the customer a release with usage terms, and get a parent or guardian to sign for the apprentice (rules differ by country, so check local law)",
        verdict: "best",
        state: { hl: "release", callout: { node: "release", text: "Guardian signs for minors" }, flows: [fl(["c"], 1.5, "msg"), fl(["d"], 1.5, "sale")], calc: ["3 signed + 2 to get = 5 of 5"] },
        result: "Written consent with clear terms before filming, and a guardian for the minor, closes both gaps. Keep a release log and check it is 5 of 5 before the first take.",
        metrics: { signed: "5 of 5" }
      },
      {
        text: "Frame the two unsigned people out of tomorrow's shots",
        verdict: "ok",
        state: { ...castBase, calc: ["5 people \u2212 2 unsigned = 3 in shot"] },
        result: "A fair fallback if they cannot be reached in time, but you lose the scenes they were meant to be in. Getting the signatures is the better fix.",
        metrics: { signed: "3 of 3 in shot" }
      },
      {
        text: "Ask for a longer text from the customer, and let the 15-year-old sign for himself",
        verdict: "bad",
        state: { ...castBase, callout: { node: "release", text: "Not valid" } },
        result: "A longer text is still not a release with usage terms, and a minor generally cannot give consent alone. Rules differ by country, so check local law.",
        metrics: { signed: "3 of 5" }
      }
    ],
    takeaway: "Count signed releases against everyone recognisable on screen, and get a guardian signature for minors before filming."
  }
];

// src/content/practiceC.ts
var contentBase = { counts: true, unit: 20, flows: [fl(["a", "b", "c", "d"], 5, "visit", [1, 0.8, 0.04, 0.1])] };
var retBase = { counts: true, unit: 5, flows: [fl(["l1", "l2", "l3", "l4"], 4, "visit", [0.7, 0.5, 0.1, 0.5])] };
var localBase = { hl: "rev", flows: [fl(["l4", "l5"], 2, "msg", [1, 0.5])] };
var creatorBase = { counts: true, unit: 10, flows: [fl(["l2", "l3", "l4"], 5, "visit", [1, 0.02, 0.05])] };
var comBase = { counts: true, unit: 5, flows: [fl(["h1", "o1"], 2, "msg", [0.3, 0.5]), fl(["h2", "o2"], 2, "msg", [0.2, 0.5])] };
var promoBase = { hl: "bud", flows: [fl(["b1"], 1.5, "cash"), fl(["b2"], 1.5, "cash"), fl(["b3"], 1.5, "cash")] };
var prBase = { hl: "pitch", flows: [fl(["b", "c"], 2, "msg", [1, 0.5])] };
var giveBase = { counts: true, unit: 10, flows: [fl(["l1", "l2", "l3"], 5, "lead", [1, 0.8, 1])] };
var practiceC = [
  {
    id: "content-payback",
    group: "Do the math",
    title: "Did the article pay for itself?",
    teaser: "One guide, one year. Add up the chain and compare it with the cost.",
    lesson: "content-marketing",
    lessonTitle: lessonBySlug("content-marketing").title,
    minutes: 3,
    level: "Beginner",
    scene: lessonBySlug("content-marketing").scene,
    metricLabels: { subs: "Signups", buyers: "Orders", net: "Net after cost" },
    start: { state: contentBase, metrics: { subs: "?", buyers: "?", net: "?" } },
    situation: "A small shop writes a care guide in 6 hours, valued at $30 an hour. The guide gets 200 visits a month. 3% of visitors join the email list, 10% of subscribers buy once, and each order earns $30 profit. These are made-up numbers.",
    question: "After one year, what is the net result of the guide?",
    options: [
      {
        text: "It loses $162",
        verdict: "bad",
        state: { ...contentBase, calc: ["200 \xD7 3% = 6 signups", "6 \xD7 10% = 0.6 orders", "0.6 \xD7 $30 = $18", "$18 \u2212 $180 = \u2212$162"] },
        result: "That is one month of results against the full cost. A guide keeps bringing visits, so count all 12 months: 200 \xD7 12 = 2,400 visits.",
        metrics: { subs: "6", buyers: "0.6", net: "-$162" }
      },
      {
        text: "It earns $36 after its cost",
        verdict: "best",
        state: { ...contentBase, hl: "sub", calc: ["2,400 \xD7 3% = 72 signups", "72 \xD7 10% = 7.2 orders", "7.2 \xD7 $30 = $216", "$216 \u2212 (6 \xD7 $30 = $180) = $36"] },
        result: "2,400 visits give 72 signups and 7.2 orders, which is $216 of profit. The guide cost 6 \xD7 $30 = $180, so the net is $36, and the page is still live for year two.",
        metrics: { subs: "72", buyers: "7.2", net: "$36" }
      },
      {
        text: "It earns $1,980, because every signup buys",
        verdict: "bad",
        state: { ...contentBase, calc: ["72 \xD7 $30 = $2,160", "$2,160 \u2212 $180 = $1,980"] },
        result: "Not every subscriber buys: only 10% do. That is 72 \xD7 10% = 7.2 orders, not 72.",
        metrics: { subs: "72", buyers: "72", net: "$1,980" }
      },
      {
        text: "It earns $216",
        verdict: "ok",
        state: { ...contentBase, calc: ["7.2 \xD7 $30 = $216 profit", "Cost: 6 \xD7 $30 = $180"] },
        result: "$216 is the right profit from orders, but it ignores the $180 you spent writing. The net is $216 \u2212 $180 = $36.",
        metrics: { subs: "72", buyers: "7.2", net: "$216 gross" }
      }
    ],
    takeaway: "Follow visits, signups and orders for the whole year, then subtract what the piece cost to make."
  },
  {
    id: "retargeting-extra-sales",
    group: "Fix the campaign",
    title: "The report says it pays. Does it?",
    teaser: "A reminder ad claims 7 orders, but half would have come back anyway.",
    lesson: "retargeting",
    lessonTitle: lessonBySlug("retargeting").title,
    minutes: 3,
    level: "Intermediate",
    scene: lessonBySlug("retargeting").scene,
    metricLabels: { orders: "Extra orders", net: "Net profit" },
    start: { state: retBase, metrics: { orders: "7 claimed", net: "+$25 claimed" } },
    situation: "Of 2,000 visitors, 200 added to the cart and 60 bought, so 140 left. Half of them can be reached by a reminder ad: 70 people. 10% of those return and buy: 7 orders at $25 profit each, with $150 of ad spend. The platform report shows 7 orders, so +$25 net. A small group held back from the ads bought at about the same rate as the group that saw them, about half.",
    question: "What should you do next?",
    options: [
      {
        text: "Double the spend: the report shows +$25",
        verdict: "bad",
        state: { ...retBase, hl: "ad", calc: ["7 \xD7 $25 = $175", "$175 \u2212 $150 = +$25"] },
        result: "The +$25 counts every order after an ad view. If half would have bought anyway, doubling the spend doubles a loss.",
        metrics: { orders: "7 claimed", net: "+$25 claimed" }
      },
      {
        text: "Count only extra orders and cap the cost under $87.50",
        verdict: "best",
        state: {
          ...retBase,
          hl: "buy",
          calc: ["7 \xD7 50% = 3.5 extra orders", "3.5 \xD7 $25 = $87.50", "$87.50 \u2212 $150 = \u2212$62.50", "Spend must stay under $87.50"]
        },
        result: "Only 3.5 orders are really extra, worth $87.50. At $150 of spend you lose $62.50, so cap how often people see the ad and shorten the window until the cost fits, then measure again.",
        metrics: { orders: "3.5", net: "-$62.50" }
      },
      {
        text: "Aim the ads at all visitors, not only people who left a cart",
        verdict: "bad",
        state: { ...retBase, hl: "visit" },
        result: "Cart abandoners have the strongest intent. Wider audiences have lower intent, so the cost per extra order would usually rise, not fall.",
        metrics: { orders: "?", net: "worse" }
      },
      {
        text: "Switch it off for good",
        verdict: "ok",
        state: { ...retBase, hl: "ad", flows: [] },
        result: "At $150 it does lose money, so stopping is better than scaling. But a lower spend or a tighter audience could turn it positive, so test that first.",
        metrics: { orders: "0", net: "$0" }
      }
    ],
    takeaway: "Judge retargeting by extra orders, not by every order that follows an ad view."
  },
  {
    id: "local-average-rating",
    group: "Do the math",
    title: "What is the new average rating?",
    teaser: "40 old reviews, 20 new real ones. The average is not a simple mean.",
    lesson: "local-seo-and-reviews",
    lessonTitle: lessonBySlug("local-seo-and-reviews").title,
    minutes: 2,
    level: "Beginner",
    scene: lessonBySlug("local-seo-and-reviews").scene,
    metricLabels: { rev: "Reviews", rate: "Average rating" },
    start: { state: localBase, metrics: { rev: "40", rate: "4.2" } },
    situation: "A cafe has 40 reviews averaging 4.2 stars. After it starts politely asking every customer, 20 new real reviews arrive averaging 4.8 stars. These are made-up numbers.",
    question: "What is the new average across all 60 reviews?",
    options: [
      {
        text: "4.5",
        verdict: "bad",
        state: { ...localBase, calc: ["(4.2 + 4.8) \xF7 2 = 4.5"] },
        result: "That treats the two averages as equal. There are twice as many old reviews, so the old average weighs more.",
        metrics: { rev: "60", rate: "4.5?" }
      },
      {
        text: "4.4",
        verdict: "best",
        state: { ...localBase, calc: ["40 \xD7 4.2 = 168 stars", "20 \xD7 4.8 = 96 stars", "168 + 96 = 264 stars", "264 \xF7 60 = 4.4"] },
        result: "Add the stars: 168 + 96 = 264, then divide by 60 reviews to get 4.4. The average moves toward the new reviews, but only by how many there are.",
        metrics: { rev: "60", rate: "4.4" }
      },
      {
        text: "4.8, because new reviews replace old ones",
        verdict: "bad",
        state: { ...localBase, calc: ["Old reviews still count"] },
        result: "Old reviews stay in the total. The average covers all 60 reviews, not only the latest 20.",
        metrics: { rev: "60", rate: "4.8?" }
      },
      {
        text: "4.2, because only the old reviews are trusted",
        verdict: "bad",
        state: { ...localBase, calc: ["All real reviews count"] },
        result: "Every real review counts. Platforms and customers see the whole average, and the new honest ones are part of it.",
        metrics: { rev: "60", rate: "4.2?" }
      }
    ],
    takeaway: "Average rating = total stars \xF7 number of reviews, so weigh each group by its size."
  },
  {
    id: "influencers-fee-or-commission",
    group: "Do the math",
    title: "Flat fee or commission?",
    teaser: "Same post, same 8 orders. Which deal leaves you better off?",
    lesson: "influencers-and-affiliates",
    lessonTitle: lessonBySlug("influencers-and-affiliates").title,
    minutes: 3,
    level: "Intermediate",
    scene: lessonBySlug("influencers-and-affiliates").scene,
    metricLabels: { orders: "Orders", profit: "Your profit" },
    start: { state: creatorBase, metrics: { orders: "?", profit: "?" } },
    situation: "A creator expects 8,000 views on a labelled sponsored post. 2% click and 5% of clickers buy a $45 product that earns you $18 profit before any payout. They offer a flat fee of $200, or 20% commission on each order.",
    question: "Which deal leaves you better off on this result?",
    options: [
      {
        text: "Flat fee: a fixed cost is easier to plan",
        verdict: "bad",
        state: { ...creatorBase, hl: "pay", calc: ["8,000 \xD7 2% = 160 clicks", "160 \xD7 5% = 8 orders", "8 \xD7 $18 = $144", "$144 \u2212 $200 = \u2212$56"] },
        result: "It is simple, but you pay $200 for $144 of profit and lose $56. If the post underperforms, you still pay all of it.",
        metrics: { orders: "8", profit: "-$56" }
      },
      {
        text: "Commission: you keep $72 and pay only on sales",
        verdict: "best",
        state: { ...creatorBase, hl: "pay", calc: ["20% \xD7 $45 = $9 per order", "8 \xD7 $9 = $72 paid", "$144 \u2212 $72 = $72 profit"] },
        result: "Each order pays $9 commission, so 8 orders cost $72 and you keep $144 \u2212 $72 = $72. With no sales you pay nothing.",
        metrics: { orders: "8", profit: "+$72" }
      },
      {
        text: "Flat fee: the creator earns more, so the post will be better",
        verdict: "ok",
        state: { ...creatorBase, hl: "creator", calc: ["Creator: $200 vs $72"] },
        result: "The creator does earn more ($200 against $72), and a fair mix such as a small fee plus commission can be worth offering. But money alone does not make a post sell, and here you lose $56.",
        metrics: { orders: "8", profit: "-$56" }
      },
      {
        text: "Neither: both lose money on 8 orders",
        verdict: "bad",
        state: { ...creatorBase, hl: "sale", calc: ["Commission: $144 \u2212 $72 = +$72"] },
        result: "Only the flat fee loses. The commission is paid out of each sale, so you still keep $72 after paying it.",
        metrics: { orders: "8", profit: "+$72" }
      }
    ],
    takeaway: "Test a fee against break-even: orders \xD7 profit per order. Commission only costs you when a sale happens."
  },
  {
    id: "community-all-offers",
    group: "Spot the weak point",
    title: "Why is the group so quiet?",
    teaser: "800 members, 12 posts, and most of them were offers.",
    lesson: "community",
    lessonTitle: lessonBySlug("community").title,
    minutes: 2,
    level: "Beginner",
    scene: lessonBySlug("community").scene,
    metricLabels: { mem: "Members", post: "Member posts" },
    start: { state: comBase, metrics: { mem: "800", post: "2" } },
    situation: "A bike shop runs a group with 800 members. Last week there were 12 posts: 10 were the shop's own discount offers, and 2 were member questions that nobody answered. New members get a welcome message that lists the rules.",
    question: "What is the weak point to fix first?",
    options: [
      {
        text: "Too few members: run ads to double the group",
        verdict: "bad",
        state: { ...comBase, hl: "mem" },
        result: "More people would join the same silent room. A bigger headcount is a weak measure when nobody talks to each other.",
        metrics: { mem: "1,600", post: "2" }
      },
      {
        text: "Too many offers: post daily deals so people look",
        verdict: "bad",
        state: { ...comBase, hl: "fb", callout: { node: "fb", text: "Members leave" } },
        result: "If every message is a sale, members tune out or leave. Offers are the reason the room is quiet, not the cure.",
        metrics: { mem: "800", post: "1" }
      },
      {
        text: "The room serves the shop, not the members: answer the 2 questions, add a weekly ritual and a one-question welcome",
        verdict: "best",
        state: { ...comBase, hl: "ans", callout: { node: "ans", text: "Members help members" }, flows: [fl(["h1", "o1"], 3, "msg", [1, 0.8]), fl(["h2", "o2"], 3, "msg", [0.6, 0.8])] },
        result: "Questions left unanswered tell members nobody is home. Answer them, host one repeating thread such as a Friday ride photo, and welcome newcomers with a question they can answer in one line.",
        metrics: { mem: "800", post: "rising" }
      },
      {
        text: "Close the group and go back to posting on the shop page",
        verdict: "ok",
        state: { ...comBase, hl: "mem", flows: [] },
        result: "Closing is honest if you cannot show up every week, because a neglected room does harm. But the interest is already there, so a small weekly routine is worth trying first.",
        metrics: { mem: "0", post: "0" }
      }
    ],
    takeaway: "A community runs on members talking to each other, so host it instead of broadcasting offers."
  },
  {
    id: "promo-test-slice",
    group: "Do the math",
    title: "How big is the test slice?",
    teaser: "Cash is tight, so pick the lower pot, then split it 70/20/10.",
    lesson: "promo-budgeting",
    lessonTitle: lessonBySlug("promo-budgeting").title,
    minutes: 3,
    level: "Intermediate",
    scene: lessonBySlug("promo-budgeting").scene,
    metricLabels: { budget: "Pot", test: "Test slice" },
    start: { state: promoBase, metrics: { budget: "?", test: "?" } },
    situation: "Last month a shop made $24,000. A revenue rule says to set aside 8%. A goal rule says to win 50 customers at no more than $30 each. Cash is tight, so you choose the lower pot and split it 70% proven, 20% tests, 10% flex.",
    question: "How many dollars go to tests?",
    options: [
      {
        text: "$384",
        verdict: "ok",
        state: { ...promoBase, hl: "test", calc: ["$24,000 \xD7 8% = $1,920", "20% \xD7 $1,920 = $384"] },
        result: "That is 20% of the revenue-based pot of $1,920. It is a fair choice when cash is easy, but the goal rule gives only $1,500 and cash is tight.",
        metrics: { budget: "$1,920", test: "$384" }
      },
      {
        text: "$300",
        verdict: "best",
        state: { ...promoBase, hl: "test", calc: ["Revenue: $24,000 \xD7 8% = $1,920", "Goal: 50 \xD7 $30 = $1,500", "Lower pot: $1,500", "20% \xD7 $1,500 = $300"] },
        result: "The lower pot is $1,500, so tests get 20% \xD7 $1,500 = $300. The split is $1,050 proven, $300 tests and $150 flex, which adds back to $1,500.",
        metrics: { budget: "$1,500", test: "$300" }
      },
      {
        text: "$150",
        verdict: "bad",
        state: { ...promoBase, hl: "flex", calc: ["10% \xD7 $1,500 = $150"] },
        result: "$150 is the flex reserve, 10% of the pot. Tests are 20%.",
        metrics: { budget: "$1,500", test: "$150" }
      },
      {
        text: "$1,050",
        verdict: "bad",
        state: { ...promoBase, hl: "core", calc: ["70% \xD7 $1,500 = $1,050"] },
        result: "$1,050 is the proven-channels slice, 70% of the pot. Tests get a much smaller share, 20%.",
        metrics: { budget: "$1,500", test: "$1,050" }
      }
    ],
    takeaway: "Pick the pot first (the lower one if cash is tight), then take 70%, 20% and 10% of that number."
  },
  {
    id: "pr-best-pitch",
    group: "Quick check",
    title: "Which pitch would a writer answer?",
    teaser: "Four emails to the same writer. Pick the one with a story and proof.",
    lesson: "pr-and-press-kits",
    lessonTitle: lessonBySlug("pr-and-press-kits").title,
    minutes: 2,
    level: "Beginner",
    scene: lessonBySlug("pr-and-press-kits").scene,
    metricLabels: { reply: "Chance of a reply" },
    start: { state: prBase, metrics: { reply: "?" } },
    situation: "Two nurses built boots for 12-hour night shifts, and 60 colleagues have tried them. You want a local health writer, Maya, who covered night-shift health last month, to cover the story.",
    question: "Which email is the strongest pitch?",
    options: [
      {
        text: '"Hi all, we are thrilled to announce our new boots! See attached."',
        verdict: "bad",
        state: { ...prBase, flows: [fl(["b", "c"], 2, "msg", [1, 0.05])] },
        result: "It is a mass message with no angle and nothing for the reader. Writers delete these.",
        metrics: { reply: "Low" }
      },
      {
        text: '"Hi Maya, you wrote about night-shift health. Two nurses built boots for 12-hour shifts and 60 colleagues have trialled them. Facts and photos: [link]. I can arrange an interview this week."',
        verdict: "best",
        state: { ...prBase, callout: { node: "pitch", text: "One writer, one angle" }, flows: [fl(["a", "b", "c"], 2, "msg", [1, 1, 0.5])] },
        result: "It is aimed at one person, leads with the angle, gives proof they can check, and links the press kit. It is short and easy to say yes to.",
        metrics: { reply: "Good" }
      },
      {
        text: '"Hi Maya, we make the best and first night-shift boots in the country."',
        verdict: "bad",
        state: { ...prBase, callout: { node: "pitch", text: "Unproven claim" }, flows: [fl(["b", "c"], 2, "msg", [1, 0.1])] },
        result: 'Claims like "the best" and "the first" need a source. Without proof they can sink a story and your credibility.',
        metrics: { reply: "Low" }
      },
      {
        text: '"Hi Maya, I love your work. We sell boots, would you like to cover us?"',
        verdict: "ok",
        state: { ...prBase, flows: [fl(["b", "c"], 2, "msg", [1, 0.2])] },
        result: "It is personal, which is a good start, but there is no story, no proof and no kit. The writer has to do all the work to see why readers would care.",
        metrics: { reply: "Fair" }
      }
    ],
    takeaway: "Pitch one writer with a clear angle, proof they can check and a link to your press kit."
  },
  {
    id: "giveaways-wrong-prize",
    group: "Spot the weak point",
    title: "Why did the giveaway cost so much per lead?",
    teaser: "1,500 entries sounds great until you count the ones who fit.",
    lesson: "giveaways-and-contests",
    lessonTitle: lessonBySlug("giveaways-and-contests").title,
    minutes: 3,
    level: "Beginner",
    scene: lessonBySlug("giveaways-and-contests").scene,
    metricLabels: { ent: "Entries", fit: "Relevant leads", cpl: "Cost per relevant lead" },
    start: { state: giveBase, metrics: { ent: "1,500", fit: "60", cpl: "$8.33" } },
    situation: "A bottle shop gave away a $400 tablet and spent $100 on ads. 1,500 people entered, but only 4% are people who might buy a bottle: 60 leads. After the draw, only the winner was emailed. The total cost was $500, so each relevant lead cost $500 \xF7 60 = $8.33.",
    question: "What is the biggest weak point to fix first?",
    options: [
      {
        text: 'Not enough entries: add a "tag ten friends" step',
        verdict: "bad",
        state: { ...giveBase, hl: "ent", callout: { node: "ent", text: "More of the wrong people" } },
        result: "More entries from prize hunters would not raise the share who fit. Tag mechanics also spam other people, so avoid them.",
        metrics: { ent: "3,000", fit: "120", cpl: "$4.17" }
      },
      {
        text: "The prize attracts anyone: switch to a bottle bundle",
        verdict: "best",
        state: {
          ...giveBase,
          hl: "prize",
          calc: ["$90 prize + $100 ads = $190", "500 entries \xD7 30% = 150 fit", "$190 \xF7 150 = $1.27"],
          flows: [fl(["l1", "l2"], 3, "lead", [1, 0.8])]
        },
        result: "A tablet attracts everybody. If a bundle of your own products costs $90 and brings 500 entries with 30% fitting, that is 150 relevant leads at $190 \xF7 150 = $1.27 each.",
        metrics: { ent: "500", fit: "150", cpl: "$1.27" }
      },
      {
        text: "The follow-up: email every entrant after the draw",
        verdict: "ok",
        state: { ...giveBase, hl: "follow", flows: [fl(["l4"], 2, "sale", [0.08])] },
        result: "Good fix, since most entrants never hear from you. But it is the second step: with the wrong prize, you would be following up mostly people who will never buy.",
        metrics: { ent: "1,500", fit: "60", cpl: "$8.33" }
      },
      {
        text: "Buy extra entries so the numbers look bigger",
        verdict: "bad",
        state: { ...giveBase, callout: { node: "ent", text: "Fake entries" } },
        result: "Fake entries add cost and no customers, and they break platform rules. The number to improve is relevant leads, not headcount.",
        metrics: { ent: "2,000", fit: "60", cpl: "$8.33+" }
      }
    ],
    takeaway: "Pick a prize only your buyer wants, then judge the giveaway by cost per relevant lead."
  }
];

// src/content/practiceD.ts
var videoBase = { counts: true, unit: 10, flows: [fl(["v1", "o1"], 4, "sale", [0.6, 0.35])] };
var founderBase = { hl: "customer", flows: [fl(["c", "d", "e"], 1.5, "msg", [1, 1, 0.8])] };
var lengthBase = { counts: true, unit: 10, flows: [fl(["a", "c"], 5, "visit", [0.3, 0.3])] };
var demoBase = { hl: "show", flows: [fl(["b", "c"], 2, "view", [0.9, 0.5])] };
var reviewBase = { hl: "read", flows: [fl(["d"], 2, "msg")] };
var gearBase = { hl: "kit", flows: [fl(["d"], 2, "cash")] };
var soundBase = { hl: "rec", meters: { rec: 0.9 }, labels: { rec: "peaks around -4 dB" }, flows: [fl(["c"], 3, "msg")] };
var practiceD = [
  {
    id: "video-sells-lift",
    group: "Quick check",
    title: "Did the video win the test?",
    teaser: "26 sales against 20. Is that proof the video works?",
    lesson: "why-video-sells",
    lessonTitle: lessonBySlug("why-video-sells").title,
    minutes: 2,
    level: "Beginner",
    scene: lessonBySlug("why-video-sells").scene,
    metricLabels: { a: "Page A (no video)", b: "Page B (video)" },
    start: { state: videoBase, metrics: { a: "?", b: "?" } },
    situation: 'You tested a product page for a week. Page A had no video: 1,000 visitors and 20 sales. Page B had a video: 1,000 visitors and 26 sales. A teammate says "the video adds 30% more sales, roll it out".',
    question: "What is the sensible conclusion?",
    options: [
      {
        text: "The video wins: 30% more sales, so roll it out and promise the lift",
        verdict: "bad",
        state: { ...videoBase, calc: ["A: 20 \xF7 1,000 = 2.0%", "B: 26 \xF7 1,000 = 2.6%", "6 extra sales only"] },
        result: "The arithmetic is right (0.6 \xF7 2.0 = 30%), but it rests on 6 extra sales. That gap can easily be luck, and you should never promise a lift you have not confirmed.",
        metrics: { a: "2.0%", b: "2.6%" }
      },
      {
        text: "Too early to say: keep both pages running until each has a few hundred sales",
        verdict: "best",
        state: {
          hl: "act",
          callout: { node: "act", text: "test it, do not assume" },
          calc: ["A: 20 \xF7 1,000 = 2.0%", "B: 26 \xF7 1,000 = 2.6%", "Gap: 6 sales, may be luck"]
        },
        result: "Correct. A few dozen sales cannot separate a real lift from luck. Keep the test running over like-for-like time until you have a few hundred sales each, then compare.",
        metrics: { a: "2.0%", b: "2.6%" }
      },
      {
        text: "The video failed: 0.6 points is too small to matter",
        verdict: "bad",
        state: { hl: "act", calc: ["2.6% \u2212 2.0% = 0.6 points"] },
        result: "Small is not the same as zero. On many visitors, 0.6 points can be worth real money. The problem is that you do not yet know if the gap is real, not that it is small.",
        metrics: { a: "2.0%", b: "2.6%" }
      },
      {
        text: "Keep the video up since it is not worse, but make no promises about a lift",
        verdict: "ok",
        state: { hl: "show", calc: ["B is at least level with A so far"] },
        result: "Not a bad holding position, and the caution is right. But you gain more by letting the test finish, so you can decide with evidence instead of a guess.",
        metrics: { a: "2.0%", b: "2.6%" }
      }
    ],
    takeaway: "Compare video and no video over enough visitors, and never promise a lift from a few dozen sales."
  },
  {
    id: "founder-story-consent",
    group: "Spot the weak point",
    title: "What is risky in this clip plan?",
    teaser: "Three customer clips are ready. One has a problem that could cost you later.",
    lesson: "founder-story-and-testimonials",
    lessonTitle: lessonBySlug("founder-story-and-testimonials").title,
    minutes: 3,
    level: "Beginner",
    scene: lessonBySlug("founder-story-and-testimonials").scene,
    metricLabels: { risk: "Risk" },
    start: { state: founderBase, metrics: { risk: "?" } },
    situation: 'A small flask company plans a site video with a 29-second founder story and three real customer clips. Two customers signed a form that names the website and ads. The third said "sure, go ahead" in a chat, and her clip is the strongest. Her quote was trimmed for length without changing what she meant.',
    question: "Which is the weak point to fix before publishing?",
    options: [
      {
        text: "The third customer has no written consent that says where the clip will be used",
        verdict: "best",
        state: { hl: "consent", callout: { node: "consent", text: "no consent, no clip" }, flows: [fl(["d", "e"], 1.5, "msg", [1, 0.5])] },
        result: "A chat promise is easy to dispute and does not say where or for how long. Get a short written consent that names the use, then publish. Rules differ by country, so check local law.",
        metrics: { risk: "Consent gap" }
      },
      {
        text: "The quote was trimmed, so it must be removed",
        verdict: "bad",
        state: { hl: "customer", flows: [fl(["c"], 2, "msg")] },
        result: "Trimming for length is fine as long as the meaning does not change and no words are added. The trim is not the problem here.",
        metrics: { risk: "Fine" }
      },
      {
        text: "The founder story is only 29 seconds, so it needs padding",
        verdict: "bad",
        state: { hl: "story", calc: ["72 words \xF7 2.5 = 28.8 s"], flows: [fl(["a", "b"], 2, "msg")] },
        result: "A short, true story is a strength. Padding makes it weaker, and it does nothing for the real risk in the plan.",
        metrics: { risk: "Fine" }
      },
      {
        text: "Customer clips should be replaced with actors who say the same lines",
        verdict: "bad",
        state: { hl: "customer", callout: { node: "customer", text: "must be real" }, flows: [fl(["c"], 1.5, "msg", [0.3])] },
        result: "Actors presented as customers is dishonest and can break advertising rules in many places. Keep real customers and fix the paperwork instead.",
        metrics: { risk: "Worse" }
      }
    ],
    takeaway: "Every person on camera needs written consent that says where the clip will be used."
  },
  {
    id: "short-form-cold-clip",
    group: "Quick check",
    title: "What do strangers get to see?",
    teaser: "A 90-second script, a cold audience and 30 seconds of patience.",
    lesson: "short-form-vs-long-form",
    lessonTitle: lessonBySlug("short-form-vs-long-form").title,
    minutes: 2,
    level: "Intermediate",
    scene: lessonBySlug("short-form-vs-long-form").scene,
    metricLabels: { words: "Words", secs: "Seconds" },
    start: { state: lengthBase, metrics: { words: "225", secs: "90" } },
    situation: "You have a 90-second script of 225 words about a flask that keeps soup warm. You want to reach people who have never heard of you, scrolling on a short-video feed.",
    question: "What do you post for those cold viewers?",
    options: [
      {
        text: "The full 90 seconds: 225 words has the most detail",
        verdict: "ok",
        state: { hl: "long", calc: ["225 \xF7 2.5 = 90 s"], flows: [fl(["b", "d"], 2, "lead", [0.6, 0.5])] },
        result: "Detail is right for warm viewers who already want to know more. Strangers will not give 90 seconds, so keep it as the long version for people who click through.",
        metrics: { words: "225", secs: "90" }
      },
      {
        text: "One clip with one idea and a hook in the first 3 seconds, about 75 words",
        verdict: "best",
        state: { hl: "short", calc: ["75 \xF7 2.5 = 30 s", "Hook 8 + call to action 8 + 59 content"], flows: [fl(["a", "c"], 4, "view", [0.5, 0.4])] },
        result: "Cold viewers need one idea fast. 75 words \xF7 2.5 = 30 seconds, with its own hook and its own call to action.",
        metrics: { words: "75", secs: "30" }
      },
      {
        text: "The same 225 words, with the voice sped up to fit 30 seconds",
        verdict: "bad",
        state: { hl: "short", calc: ["225 \xF7 30 s = 7.5 words a second", "Normal speech: about 2.5"], flows: [fl(["a", "c"], 4, "view", [0.2, 0.2])] },
        result: "7.5 words a second is three times a normal pace and nobody can follow it. Cut words, not speed.",
        metrics: { words: "225", secs: "30" }
      },
      {
        text: "A 30-second slice cut from the middle, with no hook and no call to action",
        verdict: "bad",
        state: { hl: "short", callout: { node: "short", text: "no hook, no action" }, flows: [fl(["a", "c"], 4, "view", [0.2, 0.3])] },
        result: "The length is right but the clip has no reason to stop scrolling and no next step. Each clip is its own video and needs its own hook and call to action.",
        metrics: { words: "75", secs: "30" }
      }
    ],
    takeaway: "For cold viewers, post short clips with one idea and a hook. Seconds = words \xF7 2.5."
  },
  {
    id: "product-demo-tour",
    group: "Spot the weak point",
    title: "Why does this demo lose people?",
    teaser: "A 45-second demo with four features and no ending. Find the real problem.",
    lesson: "product-demo-scripts",
    lessonTitle: lessonBySlug("product-demo-scripts").title,
    minutes: 3,
    level: "Intermediate",
    scene: lessonBySlug("product-demo-scripts").scene,
    metricLabels: { secs: "Seconds", words: "Words" },
    start: { state: demoBase, metrics: { secs: "45", words: "90" } },
    situation: 'A demo script for a made-up invoicing app runs 45 seconds and 90 words. It visits the clients tab, the filters menu, the sort options and the template editor. The voice says things like "now I click the blue button". It never shows a finished result, and viewers drop off after 10 seconds.',
    question: "What is the main weak point?",
    options: [
      {
        text: "It is a feature tour: no single job and no result. Rewrite it as one task from problem to outcome",
        verdict: "best",
        state: { hl: "skip", callout: { node: "skip", text: "cut what is not the job" }, flows: [fl(["c"], 2, "view"), fl(["d"], 1, "msg", [0.2])] },
        result: "Four features and no outcome means the viewer never sees their problem solved. Pick one pain (a late invoice), show 3 to 5 actions and the result.",
        metrics: { secs: "45", words: "90" }
      },
      {
        text: "Too many words: 90 words cannot fit in 45 seconds",
        verdict: "bad",
        state: { ...demoBase, calc: ["90 \xF7 2.5 = 36 s of speech", "45 \u2212 36 = 9 s of quiet"] },
        result: "90 \xF7 2.5 = 36 seconds of speech, which leaves 9 seconds of quiet for screen actions. The word count fits, so the length is not the problem.",
        metrics: { secs: "45", words: "90" }
      },
      {
        text: "The narration names buttons instead of benefits",
        verdict: "ok",
        state: { hl: "show", callout: { node: "show", text: "benefit, not button" }, flows: [fl(["b", "c"], 2, "view", [0.9, 0.7])] },
        result: 'A real flaw: "reminder sent" beats "I click the blue button". But it is a symptom of the tour. Fix the structure first, then the narration.',
        metrics: { secs: "45", words: "90" }
      },
      {
        text: "It is too short: add more features to fill the time",
        verdict: "bad",
        state: { hl: "skip", flows: [fl(["d"], 3, "msg", [0.9])] },
        result: "More features makes the tour longer and the viewer more lost. The fix is fewer things shown, tied to one job.",
        metrics: { secs: "45", words: "90" }
      }
    ],
    takeaway: "Demo one job from problem to result, and leave out everything that does not serve it."
  },
  {
    id: "script-review-cut",
    group: "Fix the campaign",
    title: "Cut the script to 30 seconds",
    teaser: "A 96-word draft, a 30-second slot. How many words go, and from where?",
    lesson: "script-review-checklist",
    lessonTitle: lessonBySlug("script-review-checklist").title,
    minutes: 3,
    level: "Beginner",
    scene: lessonBySlug("script-review-checklist").scene,
    metricLabels: { words: "Words", secs: "Seconds" },
    start: { state: reviewBase, metrics: { words: "96", secs: "38.4" } },
    situation: "Your draft has 96 words and must fit a 30-second slot. At 2.5 words a second, 96 words run 38.4 seconds, which is 8.4 seconds over. The draft has a hook, a long introduction, two examples, a proof line and a call to action.",
    question: "What do you do?",
    options: [
      {
        text: "Cut 21 words from the introduction and the second example",
        verdict: "best",
        state: {
          hl: "read",
          calc: ["96 \xF7 2.5 = 38.4 s", "8.4 s \xD7 2.5 = 21 words", "96 \u2212 21 = 75 = 30 s"],
          flows: [fl(["d"], 2, "msg")]
        },
        result: "8.4 seconds over \xD7 2.5 = 21 words. 96 \u2212 21 = 75 words, which is exactly 30 seconds, and the hook, proof and action stay.",
        metrics: { words: "75", secs: "30" }
      },
      {
        text: "Cut 21 words, taking them from the hook and the call to action",
        verdict: "ok",
        state: { hl: "hook", callout: { node: "hook", text: "do not cut the hook" }, calc: ["96 \u2212 21 = 75 = 30 s"], flows: [fl(["a", "b"], 2, "msg", [0.5, 0.6])] },
        result: "The count is right, so it fits. But the hook and the action do the most work, so cut the introduction and the second example first.",
        metrics: { words: "75", secs: "30" }
      },
      {
        text: "Keep all 96 words and ask the speaker to talk faster",
        verdict: "bad",
        state: { hl: "read", calc: ["96 \xF7 30 s = 3.2 words a second", "Comfortable pace: 2.5"], flows: [fl(["d"], 3, "msg", [0.5])] },
        result: "96 words in 30 seconds is 3.2 words a second, about 28% faster than a clear pace. Speed hurts clarity, so cut words instead.",
        metrics: { words: "96", secs: "30" }
      },
      {
        text: "Cut 8 words, one for each second over",
        verdict: "bad",
        state: { hl: "read", calc: ["96 \u2212 8 = 88 words", "88 \xF7 2.5 = 35.2 s"], flows: [fl(["d"], 2, "msg", [0.7])] },
        result: "You mixed up seconds and words. 8 words only saves 3.2 seconds, so you are still at 35.2 seconds. Multiply the seconds over by 2.5.",
        metrics: { words: "88", secs: "35.2" }
      }
    ],
    takeaway: "Seconds over \xD7 2.5 = words to cut. Cut the slack, keep the hook, proof and action."
  },
  {
    id: "gear-rent-or-buy",
    group: "Do the math",
    title: "Rent the light kit or buy it?",
    teaser: "A $210 kit, $35 a day to rent, and 4 shoot days this year.",
    lesson: "gear-on-a-budget",
    lessonTitle: lessonBySlug("gear-on-a-budget").title,
    minutes: 3,
    level: "Beginner",
    scene: lessonBySlug("gear-on-a-budget").scene,
    metricLabels: { days: "Break-even days", cost: "Cost this year" },
    start: { state: gearBase, metrics: { days: "?", cost: "?" } },
    situation: "A lighting kit costs $210 to buy or $35 a day to rent. You expect to shoot on 4 days this year. Prices are made-up examples, and a real rental may add a deposit or fees.",
    question: "What is the cheaper choice for this year, and why?",
    options: [
      {
        text: "Rent: break-even is 6 days and you need only 4",
        verdict: "best",
        state: { hl: "kit", calc: ["$210 \xF7 $35 = 6 days", "4 \xD7 $35 = $140", "$140 < $210"], flows: [fl(["d"], 2, "cash")] },
        result: "$210 \xF7 $35 = 6 days break-even. At 4 days, renting costs 4 \xD7 $35 = $140, which is $70 less than buying.",
        metrics: { days: "6", cost: "$140" }
      },
      {
        text: "Buy: break-even is 6 days, 6 is more than 4, so buying wins",
        verdict: "bad",
        state: { hl: "kit", calc: ["Buy: $210", "Rent 4 days: $140"], flows: [fl(["d"], 2, "cash")] },
        result: "The break-even is right but the conclusion is backwards. Below 6 days, renting is cheaper. You would only buy above 6 days.",
        metrics: { days: "6", cost: "$210" }
      },
      {
        text: "Buy it, because next year you may shoot more",
        verdict: "ok",
        state: { hl: "kit", calc: ["Buy: $210", "Break-even: 6 days"], flows: [fl(["d"], 2, "cash")] },
        result: "Reasonable if you really expect more than 6 days, and a kit may keep some resale value. For this year, though, renting is $70 cheaper, and a guess about next year is not a plan.",
        metrics: { days: "6", cost: "$210" }
      },
      {
        text: "Rent: break-even is $210 \u2212 $35 = 175 days",
        verdict: "bad",
        state: { hl: "kit", calc: ["$210 \xF7 $35 = 6 days", "Not $210 \u2212 $35"], flows: [fl(["d"], 2, "cash")] },
        result: "The choice is right but the maths is wrong: break-even divides the price by the daily rent, 210 \xF7 35 = 6 days, it does not subtract them.",
        metrics: { days: "175?", cost: "$140" }
      }
    ],
    takeaway: "Break-even days = price to buy \xF7 rent per day. Rent below it, buy above it."
  },
  {
    id: "sound-hot-levels",
    group: "Fix the campaign",
    title: "Fix the recording level",
    teaser: "The test peak looks fine, but she gets louder on the real take.",
    lesson: "sound-basics",
    lessonTitle: lessonBySlug("sound-basics").title,
    minutes: 3,
    level: "Beginner",
    scene: lessonBySlug("sound-basics").scene,
    metricLabels: { test: "Test peak", take: "Loud moment" },
    start: { state: soundBase, metrics: { test: "-4 dB", take: "?" } },
    situation: "On a digital meter, 0 dB is the top. Your test recording peaks at -4 dB. The speaker usually gets about 6 dB louder when she is excited on the real take.",
    question: "What do you do before recording?",
    options: [
      {
        text: "Leave it: -4 dB is under the top, so it is safe",
        verdict: "bad",
        state: { ...soundBase, meters: { rec: 1 }, calc: ["-4 + 6 = +2 dB", "Over 0 dB: clipped"] },
        result: "The test is quieter than the real take. -4 + 6 = +2 dB, which is over the top, so her loudest moments will clip and distortion cannot be repaired.",
        metrics: { test: "-4 dB", take: "+2 dB" }
      },
      {
        text: "Lower the input gain about 6 dB so the test peaks near -10 dB",
        verdict: "best",
        state: {
          hl: "rec",
          meters: { rec: 0.6 },
          labels: { rec: "peaks around -10 dB" },
          calc: ["-4 \u2212 6 = -10 dB test peak", "-10 + 6 = -4 dB loud moment", "Clean, 4 dB headroom"],
          flows: [fl(["c"], 3, "msg")]
        },
        result: "With a -10 dB test, a 6 dB jump reaches -4 dB, still under the top and inside a healthy range. Then record again and listen on headphones.",
        metrics: { test: "-10 dB", take: "-4 dB" }
      },
      {
        text: "Record very low, around -30 dB, and boost it in the edit",
        verdict: "bad",
        state: { hl: "rec", meters: { rec: 0.15 }, labels: { rec: "peaks around -30 dB" }, calc: ["-30 + 6 = -24 dB", "Needs about +20 dB later"], flows: [fl(["c"], 3, "msg", [0.6])] },
        result: "It will not clip, but boosting by about 20 dB later boosts the room noise too, so the voice sounds thin and hissy. Aim for strong peaks with headroom, not for the floor.",
        metrics: { test: "-30 dB", take: "-24 dB" }
      },
      {
        text: "Move the mic twice as far from her mouth to make it quieter",
        verdict: "ok",
        state: { hl: "mic", meters: { rec: 0.6 }, calc: ["Double distance: about -6 dB", "Room noise stays the same"], flows: [fl(["a", "c"], 3, "msg", [0.7, 0.9]), fl(["b"], 2, "lead", [0.8])] },
        result: "Doubling the distance lowers the level by about 6 dB, so it avoids clipping. But the voice gets weaker against the room noise. Keep the mic close and turn the gain down instead.",
        metrics: { test: "-10 dB", take: "-4 dB" }
      }
    ],
    takeaway: "Test at your loudest, and leave headroom: lower the gain, not the distance."
  }
];

// src/content/practiceE.ts
var typesBase = { hl: "goal", flows: [fl(["g2", "o2"], 2, "sale", [0.5, 0.3])] };
var pipeBase2 = {
  hl: "sql",
  counts: true,
  unit: 10,
  calc: ["400 \xD7 30% = 120 MQL", "120 \xD7 25% = 30 SQL", "30 \xD7 60% \xD7 50% = 9 deals"],
  flows: [fl(["a", "b", "c", "d"], 3, "sale", [0.3, 0.25, 0.6, 0.5])]
};
var repeatBase = {
  hl: "again",
  counts: true,
  unit: 10,
  calc: ["60 first + 12 repeat = 72 orders", "72 \xD7 $40 = $2,880"],
  flows: [fl(["b", "c"], 3, "view", [0.4, 0.2])]
};
var personaBase = { hl: "pers", flows: [fl(["c"], 2, "view", [0.9])] };
var practiceE = [
  {
    id: "types-clinic-mix",
    group: "Fix the campaign",
    title: "Pick the mix for a local clinic",
    teaser: "$1,500 a month, 5 hours a week and a goal of 20 new patients.",
    lesson: "types-of-marketing",
    lessonTitle: lessonBySlug("types-of-marketing").title,
    minutes: 3,
    level: "Beginner",
    scene: lessonBySlug("types-of-marketing").scene,
    metricLabels: { budget: "Monthly budget", picked: "Types chosen", pat: "Expected patients" },
    start: { state: typesBase, metrics: { budget: "$1,500", picked: "0", pat: "?" } },
    situation: 'A dental clinic wants 20 new patients a month within 3 months. Its audience is people within 5 km who search "dentist near me" and read reviews. The budget is $1,500 a month and about 5 hours a week of staff time. In similar clinics, local search ads cost about $60 per new patient.',
    question: "Which plan fits the goal, the audience and the budget?",
    options: [
      {
        text: "Local search ads at $900 a month, plus $600 on recall emails, a review request and a referral card",
        verdict: "best",
        state: {
          hl: "paid",
          calc: ["$1,500 \xD7 60% = $900 ads", "$900 \xF7 $60 = 15 patients", "$1,500 \xD7 40% = $600 owned and earned", "15 + 5 target = 20"],
          labels: { paid: "60% of budget", owned: "40% of budget" },
          meters: { paid: 0.6, owned: 0.4 },
          flows: [fl(["g2", "o2"], 2, "sale", [0.9, 0.5]), fl(["g1", "o1"], 1.5, "sale", [0.8, 0.4])]
        },
        result: "Paid search puts the clinic in front of people who are already looking, and $900 \xF7 $60 = 15 patients. The other $600 builds owned and earned media (emails, reviews, referrals) that aim at the last 5 and keep working after the ads stop.",
        metrics: { budget: "$1,500", picked: "2", pat: "20" }
      },
      {
        text: "Spread it over five types at $300 each: ads, blog, influencer, podcast and flyers",
        verdict: "bad",
        state: {
          hl: "goal",
          calc: ["$1,500 \xF7 5 = $300 each", "$300 \xF7 $60 = 5 patients from ads", "Four other types untested"],
          flows: [fl(["g1"], 1, "msg", [0.4]), fl(["g2"], 1, "msg", [0.4]), fl(["g3"], 1, "msg", [0.4])]
        },
        result: "$300 of ads buys only 5 patients, and the other four types are too thin to give a result. You also cannot tell which one worked. Run one or two types for a full cycle first.",
        metrics: { budget: "$1,500", picked: "5", pat: "~5" }
      },
      {
        text: "Put the whole $1,500 into a regional TV spot to build awareness",
        verdict: "bad",
        state: { hl: "paid", callout: { node: "paid", text: "wrong reach" }, flows: [fl(["g2", "o2"], 2, "sale", [0.4, 0.05])] },
        result: "TV reaches a whole region, but only a small share lives within 5 km, and the goal is bookings, not awareness. $1,500 is also too small for a meaningful run. Match the type to where the buyers already look.",
        metrics: { budget: "$1,500", picked: "1", pat: "Few" }
      },
      {
        text: "Spend nothing: write blog posts and wait for search traffic and press",
        verdict: "ok",
        state: { hl: "owned", callout: { node: "owned", text: "slow to build" }, flows: [fl(["g1", "o1"], 1.5, "sale", [0.7, 0.2])] },
        result: "Owned and earned media are cheap and lasting, but they take months to rank and build trust. Your goal is 20 patients inside 3 months, and $1,500 a month is available. Use it to buy speed while the slow channels grow.",
        metrics: { budget: "$0", picked: "2", pat: "Slow" }
      }
    ],
    takeaway: "Start from goal, audience and budget, then fund one or two types that fit all three."
  },
  {
    id: "b2b-weak-stage",
    group: "Spot the weak point",
    title: "Find the weak stage in the pipeline",
    teaser: "9 deals last quarter, 12 needed. Where is the cheapest fix?",
    lesson: "b2b-marketing",
    lessonTitle: lessonBySlug("b2b-marketing").title,
    minutes: 3,
    level: "Intermediate",
    scene: lessonBySlug("b2b-marketing").scene,
    metricLabels: { deals: "Deals won", rev: "Revenue", cpd: "Cost per deal" },
    start: { state: pipeBase2, metrics: { deals: "9", rev: "$72,000", cpd: "$2,000" } },
    situation: 'Last quarter: 400 leads, 30% became MQLs (120), 25% of those became SQLs (30), 60% of SQLs got a proposal (18) and 50% of proposals were won: 9 deals at $8,000 each. Marketing spent $18,000. Sales says most MQLs are "the wrong role or no budget". The target is 12 deals next quarter.',
    question: "What is the best move?",
    options: [
      {
        text: "Write the MQL rules with sales (role, company size, budget) so that 1 in 3 MQLs is accepted",
        verdict: "best",
        state: {
          hl: "sql",
          callout: { node: "sql", text: "one shared definition" },
          counts: true,
          unit: 10,
          calc: ["120 \xD7 1/3 = 40 SQL", "40 \xD7 60% = 24 proposals", "24 \xD7 50% = 12 deals", "$18,000 \xF7 12 = $1,500"],
          flows: [fl(["a", "b", "c", "d"], 3, "sale", [0.3, 0.33, 0.6, 0.5])]
        },
        result: "MQL to SQL is the lowest rate and the stage where marketing and sales disagree. Moving it from 25% to 1 in 3 gives 40 SQLs, 24 proposals and 12 deals, which is $96,000 on the same $18,000. Cost per deal falls from $2,000 to $1,500.",
        metrics: { deals: "12", rev: "$96,000", cpd: "$1,500" }
      },
      {
        text: "Double the spend to $36,000 to get 800 leads",
        verdict: "ok",
        state: {
          hl: "lead",
          counts: true,
          unit: 10,
          calc: ["800 \xD7 30% = 240 MQL", "240 \xD7 25% = 60 SQL", "60 \xD7 60% \xD7 50% = 18 deals", "$36,000 \xF7 18 = $2,000"],
          flows: [fl(["a", "b", "c", "d"], 6, "sale", [0.3, 0.25, 0.6, 0.5])]
        },
        result: "It works: 18 deals and $144,000. But cost per deal stays at $2,000 and you pay twice as much, and the leak between MQL and SQL is still there. Fix the weak stage first, then scale spend.",
        metrics: { deals: "18", rev: "$144,000", cpd: "$2,000" }
      },
      {
        text: "Ask sales to accept every MQL as an SQL",
        verdict: "bad",
        state: {
          hl: "sql",
          callout: { node: "sql", text: "poor fit wastes time" },
          counts: true,
          unit: 10,
          calc: ["120 SQL \xD7 15% = 18 proposals", "18 \xD7 50% = 9 deals", "Same 9 deals, more sales time"],
          flows: [fl(["a", "b", "c", "d"], 3, "sale", [0.3, 1, 0.15, 0.5])]
        },
        result: "The SQL count jumps to 120, but most are poor fits, so only 15% reach a proposal: 120 \xD7 15% = 18, the same as before. Deals stay at 9 and sales wastes hours on leads that cannot buy.",
        metrics: { deals: "9", rev: "$72,000", cpd: "$2,000" }
      },
      {
        text: "Reward marketing for the number of leads, so volume goes up",
        verdict: "bad",
        state: {
          hl: "lead",
          callout: { node: "lead", text: "volume is not quality" },
          counts: true,
          unit: 10,
          calc: ["Leads up, fit down", "MQL to SQL falls below 25%", "Deals can fall below 9"],
          flows: [fl(["a", "b", "c", "d"], 5, "sale", [0.3, 0.15, 0.6, 0.5])]
        },
        result: "Counting leads without counting deals rewards volume over quality. More poor-fit leads push the MQL to SQL rate down, which deepens the disagreement with sales. Measure deals and cost per deal instead.",
        metrics: { deals: "9", rev: "$72,000", cpd: "$2,000" }
      }
    ],
    takeaway: "Multiply each stage rate, find the weakest handoff, and fix it before buying more leads."
  },
  {
    id: "b2c-repeat-boxes",
    group: "Do the math",
    title: "Win the second order, not just the first",
    teaser: "A 4-week coffee supply and only 20% come back. Which fix pays most?",
    lesson: "b2c-marketing",
    lessonTitle: lessonBySlug("b2c-marketing").title,
    minutes: 3,
    level: "Beginner",
    scene: lessonBySlug("b2c-marketing").scene,
    metricLabels: { orders: "Orders", rev: "Revenue", rep: "Repeat rate" },
    start: { state: repeatBase, metrics: { orders: "72", rev: "$2,880", rep: "20%" } },
    situation: "A coffee shop sells a bag that lasts about 4 weeks for $40. Each month 3,000 visitors arrive and 2% buy: 60 first orders. Only 20% of buyers order again (12 orders), so total revenue is 72 \xD7 $40 = $2,880. The owner wants more revenue without more ad spend.",
    question: "Which fix gives the most revenue?",
    options: [
      {
        text: "Send a reorder reminder at week 3 and a thank-you note, lifting repeat to 35%",
        verdict: "best",
        state: {
          hl: "again",
          callout: { node: "again", text: "remind at the right time" },
          counts: true,
          unit: 10,
          calc: ["60 \xD7 35% = 21 repeat", "60 + 21 = 81 orders", "81 \xD7 $40 = $3,240"],
          flows: [fl(["b", "c"], 3, "view", [0.4, 0.35])]
        },
        result: "60 \xD7 35% = 21 repeat orders, so 81 orders in total and $3,240 at full price. That is $360 more than now, with no new ads and no discount.",
        metrics: { orders: "81", rev: "$3,240", rep: "35%" }
      },
      {
        text: "Give 15% off every order, lifting conversion to 2.5%",
        verdict: "bad",
        state: {
          hl: "buy",
          counts: true,
          unit: 10,
          calc: ["3,000 \xD7 2.5% = 75 first", "75 \xD7 20% = 15 repeat", "90 \xD7 $34 = $3,060"],
          flows: [fl(["b", "c"], 3, "view", [0.5, 0.2])]
        },
        result: "You win more orders (90), but at $40 \xD7 85% = $34 each, revenue is $3,060, less than the reminder plan, and margin shrinks on every bag. People also learn to wait for the discount.",
        metrics: { orders: "90", rev: "$3,060", rep: "20%" }
      },
      {
        text: "Email past buyers a 25% code every month, lifting repeat to 40%",
        verdict: "ok",
        state: {
          hl: "again",
          counts: true,
          unit: 10,
          calc: ["60 \xD7 40% = 24 repeat", "24 \xD7 $30 = $720", "60 \xD7 $40 = $2,400", "$2,400 + $720 = $3,120"],
          flows: [fl(["b", "c"], 3, "view", [0.4, 0.4])]
        },
        result: "Revenue rises to $3,120 and repeat is strong, but you give up $10 on each of 24 orders and train buyers to wait for the code. A timely reminder with no discount earns $120 more.",
        metrics: { orders: "84", rev: "$3,120", rep: "40%" }
      },
      {
        text: "Do nothing on repeat orders and trust that happy buyers will return",
        verdict: "bad",
        state: { hl: "again", calc: ["Repeat stays at 20%", "Revenue stays at $2,880"], flows: [fl(["b", "c"], 3, "view", [0.4, 0.2])] },
        result: "Happy buyers still forget. When a bag lasts 4 weeks, the reorder moment is predictable, so ignoring it leaves the 80% who never come back untouched. Revenue stays at $2,880.",
        metrics: { orders: "72", rev: "$2,880", rep: "20%" }
      }
    ],
    takeaway: "Repeat orders are free revenue: remind buyers when they run out, before reaching for discounts."
  },
  {
    id: "persona-no-evidence",
    group: "Spot the weak point",
    title: "What is wrong with this persona?",
    teaser: '"Sara, 34, loves yoga and lattes." Where did that come from?',
    lesson: "buyer-personas",
    lessonTitle: lessonBySlug("buyer-personas").title,
    minutes: 3,
    level: "Beginner",
    scene: lessonBySlug("buyer-personas").scene,
    metricLabels: { src: "Evidence sources", quotes: "Customer quotes" },
    start: { state: personaBase, metrics: { src: "0", quotes: "0" } },
    situation: 'A meal-kit startup wrote a persona in a team meeting: "Sara, 34, lives in the city, loves yoga and lattes, wants healthy food". No customer was asked, and no tickets or reviews were read. The team will use it to choose ad channels next week.',
    question: "What is the real weak point, and the fix?",
    options: [
      {
        text: "It rests on no evidence. Interview 6 recent buyers and read 30 tickets and 24 reviews, then keep only repeating patterns",
        verdict: "best",
        state: {
          hl: "evid",
          callout: { node: "evid", text: "evidence first" },
          calc: ["6 interviews + 30 tickets + 24 reviews", "= 60 pieces from 3 sources", "Keep what repeats 3+ times"],
          flows: [fl(["a", "b"], 2, "msg", [0.9, 0.6])]
        },
        result: "A persona is a summary of patterns in real customers. 6 + 30 + 24 = 60 pieces of evidence from 3 sources gives you quotes, triggers and objections to write from. Mark everything else as a guess and test it.",
        metrics: { src: "3", quotes: "60" }
      },
      {
        text: "Sara is too young: change her age to 42",
        verdict: "bad",
        state: { hl: "pers", calc: ["Age 34 to 42", "Evidence: still 0"], flows: [fl(["c"], 2, "view", [0.5])] },
        result: "Changing one guess for another guess fixes nothing. Age rarely explains a purchase, and you still have no customer quote behind any line.",
        metrics: { src: "0", quotes: "0" }
      },
      {
        text: "Add more detail: a photo, her favourite shows, and her weekend plans",
        verdict: "bad",
        state: { hl: "pers", callout: { node: "pers", text: "detail is not evidence" }, flows: [fl(["c"], 2, "view", [0.4])] },
        result: "More invented detail makes the persona feel real while staying false. Cut detail that does not change a decision about words, offers or channels.",
        metrics: { src: "0", quotes: "0" }
      },
      {
        text: "Run a 200-person survey asking only age, gender and city",
        verdict: "ok",
        state: { hl: "evid", calc: ["200 answers, 0 quotes", "No goals, triggers or objections"], flows: [fl(["a"], 2, "msg", [0.7])] },
        result: "It is real data from a real sample, which beats a guess. But demographics alone say nothing about why people buy. You need goals, triggers and objections, and interviews and tickets give those.",
        metrics: { src: "1", quotes: "0" }
      }
    ],
    takeaway: "Build personas from what customers said and did, and label every line Evidence or Guess."
  }
];

// src/content/practiceF.ts
var pickBase = { hl: "size", flows: [fl(["c", "d"], 2, "sale", [0.6, 0.5])] };
var tinyBase = { hl: "split", flows: [fl(["a", "b"], 2, "view", [0.9, 0.6])] };
var eventsBase = { hl: "events", flows: [fl(["c", "d"], 2, "visit", [0.8, 0.8])] };
var adSetBase = { hl: "opt", flows: [fl(["d"], 2, "cash", [0.8])] };
var practiceF = [
  {
    id: "segment-size-pick",
    group: "Do the math",
    title: "Which segment is worth targeting?",
    teaser: "Three segments, three sets of numbers. The biggest one is not the winner.",
    lesson: "segmentation-models",
    lessonTitle: lessonBySlug("segmentation-models").title,
    minutes: 3,
    level: "Intermediate",
    scene: lessonBySlug("segmentation-models").scene,
    metricLabels: { won: "Customers won", rev: "Yearly revenue" },
    start: { state: pickBase, metrics: { won: "?", rev: "?" } },
    situation: "A meal-kit start-up sizes three segments with: people in the segment \xD7 share you can reach \xD7 share you win \xD7 yearly value per customer. A: 6,000 people, 50% reachable, 4% won, $80 a year. B: 2,000 people, 80% reachable, 10% won, $150 a year. C: 20,000 people, 20% reachable, 2% won, $60 a year. All numbers are made up.",
    question: "Which segment do you target first?",
    options: [
      {
        text: "Segment B: the smallest, but the best fit and the easiest to reach",
        verdict: "best",
        state: { hl: "pick", calc: ["B: 2,000 \xD7 80% = 1,600 reachable", "1,600 \xD7 10% = 160 customers", "160 \xD7 $150 = $24,000 a year"], flows: [fl(["c", "d"], 2, "sale", [0.9, 0.8])] },
        result: "B yields 160 customers and $24,000 a year. A yields $9,600 and C only $4,800. Sizing multiplies every step, so a small segment with strong reach and win rates can beat a large one.",
        metrics: { won: "160", rev: "$24,000" }
      },
      {
        text: "Segment C: 20,000 people is the biggest market",
        verdict: "bad",
        state: { ...pickBase, calc: ["C: 20,000 \xD7 20% = 4,000 reachable", "4,000 \xD7 2% = 80 customers", "80 \xD7 $60 = $4,800 a year"] },
        result: "Raw size misleads. Only 20% can be reached and 2% are won, so C gives 80 customers and $4,800 a year, the lowest of the three.",
        metrics: { won: "80", rev: "$4,800" }
      },
      {
        text: "Segment A: a middle size with a decent price",
        verdict: "ok",
        state: { ...pickBase, calc: ["A: 6,000 \xD7 50% = 3,000 reachable", "3,000 \xD7 4% = 120 customers", "120 \xD7 $80 = $9,600 a year"] },
        result: "A is a real option at $9,600 a year, and it is better than C. But B earns $14,400 more a year from fewer people, so start with B and keep A for later.",
        metrics: { won: "120", rev: "$9,600" }
      },
      {
        text: "Split the budget equally across all three",
        verdict: "bad",
        state: { ...pickBase, calc: ["Yearly revenue: A $9,600, B $24,000, C $4,800", "Two thirds of the money goes to weaker segments"] },
        result: "Spreading evenly funds the weak segments as much as the strong one. Start with the best segment, learn from it and add the next one when it works.",
        metrics: { won: "?", rev: "Diluted" }
      }
    ],
    takeaway: "Size = people \xD7 share reachable \xD7 share won \xD7 value. Multiply it out before you choose."
  },
  {
    id: "segment-too-many-tiny",
    group: "Spot the weak point",
    title: "Why is this segmentation not useful?",
    teaser: "48 segments for 1,200 customers. Find the real problem.",
    lesson: "segmentation-models",
    lessonTitle: lessonBySlug("segmentation-models").title,
    minutes: 3,
    level: "Intermediate",
    scene: lessonBySlug("segmentation-models").scene,
    metricLabels: { segs: "Segments", avg: "Customers each" },
    start: { state: tinyBase, metrics: { segs: "48", avg: "25" } },
    situation: "A cafe has 1,200 loyalty customers. It splits them by 4 age bands \xD7 4 districts \xD7 3 favourite drinks = 48 segments, with an average of 25 customers each. The monthly marketing budget is $600 and every segment gets its own message.",
    question: "What is the main weak point?",
    options: [
      {
        text: "Too many tiny segments: merge them into about 4 groups by behaviour",
        verdict: "best",
        state: { hl: "test", callout: { node: "test", text: "big enough?" }, calc: ["1,200 \xF7 48 = 25 each", "$600 \xF7 48 = $12.50 each", "1,200 \xF7 4 = 300 each, $600 \xF7 4 = $150 each"], flows: [fl(["b", "c"], 2, "view", [0.9, 0.8])] },
        result: "At 25 customers and $12.50 each, no segment is big enough to pay for its own message. Four behavioural groups of about 300 customers and $150 each are usable and easier to measure.",
        metrics: { segs: "4", avg: "300" }
      },
      {
        text: "Add more variables such as job and income for more precision",
        verdict: "bad",
        state: { ...tinyBase, calc: ["48 \xD7 2 = 96 segments", "1,200 \xF7 96 = 12.5 each"] },
        result: "Doubling the splits gives 96 segments of about 12 customers. More precision makes the tiny segment trap worse, not better.",
        metrics: { segs: "96", avg: "12.5" }
      },
      {
        text: "Keep all 48 and write a message for each one",
        verdict: "bad",
        state: { ...tinyBase, calc: ["$600 \xF7 48 = $12.50 a segment"] },
        result: "You would spend most of the effort writing and checking messages, and $12.50 a segment buys almost nothing. Tiny segments cost more to run than they earn.",
        metrics: { segs: "48", avg: "25" }
      },
      {
        text: "Keep only the 8 largest segments and ignore the rest",
        verdict: "ok",
        state: { hl: "test", calc: ["8 segments of about 25 to 40 customers", "Most customers are left out"] },
        result: "Fewer segments is the right direction, but 8 segments are still small and you would drop most customers. Merging similar groups keeps everyone.",
        metrics: { segs: "8", avg: "~40" }
      }
    ],
    takeaway: "Start with a few segments that are big enough to act on. Many tiny ones cost more than they earn."
  },
  {
    id: "meta-double-counted-events",
    group: "Spot the weak point",
    title: "Why does Meta show too many purchases?",
    teaser: "60 real orders, 97 reported. The set-up has a flaw.",
    lesson: "meta-business-basics",
    lessonTitle: lessonBySlug("meta-business-basics").title,
    minutes: 3,
    level: "Intermediate",
    scene: lessonBySlug("meta-business-basics").scene,
    metricLabels: { seen: "Purchases seen", cpa: "Reported CPA" },
    start: { state: eventsBase, metrics: { seen: "97", cpa: "$15.46" } },
    situation: "A shop had 60 real orders last week and spent $1,500 on ads. The Pixel recorded 42 purchases. Then someone added server events through the Conversions API, which sent 55, but with no event ID. Events Manager now shows 42 + 55 = 97 purchases, so Ads Manager reports a CPA of $1,500 \xF7 97 = $15.46.",
    question: "What do you do?",
    options: [
      {
        text: "Send the same event ID from the Pixel and the server so duplicates merge",
        verdict: "best",
        state: { hl: "events", callout: { node: "events", text: "same ID, counted once" }, calc: ["Real orders: 60", "Merged count: about 55", "$1,500 \xF7 55 = $27.27 CPA"], flows: [fl(["c", "d"], 2, "visit", [0.9, 0.9])] },
        result: "With a shared event ID, each order is counted once, and the count falls to about 55 of 60. The true CPA is near $27.27, not $15.46, so you can judge the ads on honest numbers.",
        metrics: { seen: "55", cpa: "$27.27" }
      },
      {
        text: "Keep it as it is: more purchases and a lower CPA is good news",
        verdict: "bad",
        state: { ...eventsBase, calc: ["97 reported vs 60 real orders", "$1,500 \xF7 60 = $25.00 real CPA"] },
        result: "You cannot sell 97 products when there were 60 orders. The CPA of $15.46 is flattering, and the real one is $25.00 or worse. Decisions made on it would overspend.",
        metrics: { seen: "97", cpa: "$15.46" }
      },
      {
        text: "Switch off the server events and use the Pixel alone",
        verdict: "ok",
        state: { hl: "events", calc: ["Pixel alone: 42 of 60", "$1,500 \xF7 42 = $35.71 reported CPA"] },
        result: "It removes the double count, but the Pixel misses 18 orders, so the CPA looks worse than it is and Meta learns from less data. Fixing the event ID keeps both signals.",
        metrics: { seen: "42", cpa: "$35.71" }
      },
      {
        text: "Cut the budget until the reported numbers match the orders",
        verdict: "bad",
        state: { ...eventsBase, calc: ["The count is wrong, spending less does not fix it"] },
        result: "A budget cut treats the symptom. The tracking will still double count, and now you also learn more slowly. Fix the tracking first.",
        metrics: { seen: "97", cpa: "$15.46" }
      }
    ],
    takeaway: "Use the Pixel and the Conversions API together, and deduplicate with a shared event ID."
  },
  {
    id: "meta-adset-kill-scale",
    group: "Do the math",
    title: "Scale, wait or kill this ad set?",
    teaser: "$300 spent, 6 purchases, a 35% margin. Is it profitable?",
    lesson: "perfect-meta-campaign",
    lessonTitle: lessonBySlug("perfect-meta-campaign").title,
    minutes: 3,
    level: "Intermediate",
    scene: lessonBySlug("perfect-meta-campaign").scene,
    metricLabels: { cpa: "CPA", roas: "ROAS" },
    start: { state: adSetBase, metrics: { cpa: "?", roas: "?" } },
    situation: "An ad set spent $300 over 5 days at a CPM of $12 and a CTR of 1.2%. That is 25,000 impressions and 300 clicks, so CPC is $1.00. 2% of clicks bought: 6 purchases at $60 each. The product margin is 35%.",
    question: "What do you do with this ad set?",
    options: [
      {
        text: "Pause it and test a new creative or offer: it loses money at this CPA",
        verdict: "best",
        state: { hl: "opt", callout: { node: "opt", text: "below break-even" }, calc: ["CPA: $300 \xF7 6 = $50", "Profit per sale: $60 \xD7 35% = $21", "ROAS: 6 \xD7 $60 = $360 \xF7 $300 = 1.2", "Break-even ROAS: 1 \xF7 0.35 = 2.86"], flows: [fl(["d"], 2, "cash", [0.3])] },
        result: "You pay $50 to win a sale that earns $21, so each sale loses $29. ROAS of 1.2 is far below the break-even of 2.86. After 300 clicks the gap is too wide to hope for luck, so stop the spend and test something new.",
        metrics: { cpa: "$50", roas: "1.2" }
      },
      {
        text: "Scale it to $100 a day because 1.2% CTR is decent",
        verdict: "bad",
        state: { hl: "opt", calc: ["6 \xD7 $21 = $126 profit before ads", "$126 \u2212 $300 = \u2212$174 so far", "At $100 a day the loss grows faster"] },
        result: "A good click rate does not pay the bills. The ad set has lost $174 so far, and more spend only loses faster. Scale an ad set only when ROAS is above break-even.",
        metrics: { cpa: "$50", roas: "1.2" }
      },
      {
        text: "Wait another 5 days at the same budget to reach more conversions",
        verdict: "ok",
        state: { hl: "opt", calc: ["Another $300 at the same rates: about 6 more sales", "Expected loss: another $174"] },
        result: "Waiting is sensible when data is thin, and 6 purchases is thin. But the CPA is $29 above what you can afford, so the odds of a turnaround are poor. Change the creative and keep the learning cost low.",
        metrics: { cpa: "$50", roas: "1.2" }
      },
      {
        text: "Keep it, because it is only $29 over the target CPA",
        verdict: "bad",
        state: { hl: "opt", calc: ["Break-even CPA: $21", "Actual CPA: $50, about 2.4 times too high"] },
        result: "Being $29 over means paying more than twice what you can afford, $50 against $21. It is not a small gap. Every sale at this rate loses $29.",
        metrics: { cpa: "$50", roas: "1.2" }
      }
    ],
    takeaway: "Break-even ROAS = 1 \xF7 margin. Compare your CPA with profit per sale before you scale, wait or kill."
  }
];

// src/content/practiceG.ts
var stuntBase = { hl: "capture", flows: [fl(["a", "b", "c"], 2, "view", [0.9, 0.8, 0.7])] };
var creatorBase2 = { hl: "deal", flows: [fl(["c", "d"], 2, "view", [0.8, 0.4])] };
var briefBase = { hl: "brief", flows: [fl(["a", "b"], 1.5, "msg")] };
var practiceG = [
  {
    id: "stunt-no-capture",
    group: "Spot the weak point",
    title: "A flash stunt nobody can follow up",
    teaser: "3,000 people watched the clip. How many can you count as customers?",
    lesson: "guerrilla-marketing",
    lessonTitle: lessonBySlug("guerrilla-marketing").title,
    minutes: 3,
    level: "Intermediate",
    scene: lessonBySlug("guerrilla-marketing").scene,
    metricLabels: { cost: "Total cost", results: "Sign-ups" },
    start: { state: stuntBase, metrics: { cost: "$320", results: "0" } },
    situation: 'A bike shop plans a Friday flash stunt on a cycle path: a "free tyre check" pop-up that is easy to film. The permit is booked and costs $60, props cost $140, and two helpers work 4 hours each at $15 an hour. The plan has no code, link or sign-up card, and the clip is expected to reach about 3,000 views.',
    question: "What is the best fix before the day?",
    options: [
      {
        text: "Keep the stunt and add a code card with a sign-up link, 200 cards for $40",
        verdict: "best",
        state: {
          hl: "capture",
          callout: { node: "capture", text: "a next step to count" },
          calc: ["60 + 140 + (2 \xD7 4 \xD7 15 = 120) = $320", "320 + 40 = $360", "If 45 sign: 360 \xF7 45 = $8 each"],
          flows: [fl(["c", "d"], 2, "lead", [0.8, 0.7])]
        },
        result: "A cheap capture step turns a fun moment into something you can count and follow up. Total cost is $320 + $40 = $360, so if 45 people sign up (a made-up figure) each costs $360 \xF7 45 = $8.",
        metrics: { cost: "$360", results: "~45" }
      },
      {
        text: "Run the same stunt again next week to double the reach",
        verdict: "bad",
        state: { ...stuntBase, calc: ["2 \xD7 $320 = $640", "0 sign-ups \xF7 $640: nothing to measure"] },
        result: "Doubling the cost to $640 gives you more views but the same hole: there is still no way to capture anyone. Fix the missing next step before you repeat anything.",
        metrics: { cost: "$640", results: "0" }
      },
      {
        text: "Post a sign-up link in the caption of the clip afterwards, at no extra cost",
        verdict: "ok",
        state: { hl: "capture", calc: ["Cost stays $320", "Only online viewers see the caption"], flows: [fl(["c", "d"], 2, "lead", [0.5, 0.3])] },
        result: "It costs nothing and is better than no next step. But it misses the people standing in front of you who never watch the clip, and a card in the hand converts far more easily.",
        metrics: { cost: "$320", results: "few" }
      },
      {
        text: "Skip the $60 permit to save money; it is only a small stand",
        verdict: "bad",
        state: { hl: "place", callout: { node: "place", text: "ask before you start" }, calc: ["320 \u2212 60 = $260", "Risk: fine, shut down, bad story"], flows: [fl(["a", "b"], 2, "view", [0.6, 0.2])] },
        result: "Saving $60 (down to $260) risks a fine or a shutdown on the day, and then the story is the mistake, not your idea. Rules differ by place, so check with the local authority and never skip permission.",
        metrics: { cost: "$260", results: "0" }
      }
    ],
    takeaway: "Every stunt needs a code, link or sign-up so you can count results: cost per result = total cost \xF7 results."
  },
  {
    id: "creator-a-or-b",
    group: "Do the math",
    title: "Two creators, one budget",
    teaser: "One has 8,000 views and a $400 fee. The other has 60,000 and asks $1,500.",
    lesson: "influencer-campaigns",
    lessonTitle: lessonBySlug("influencer-campaigns").title,
    minutes: 3,
    level: "Intermediate",
    scene: lessonBySlug("influencer-campaigns").scene,
    metricLabels: { cps: "Cost per sale", roas: "ROAS" },
    start: { state: creatorBase2, metrics: { cps: "?", roas: "?" } },
    situation: "You can afford one creator, and each sale is worth $30. Creator A (micro): fee $400, 8,000 views, 2.5% click, 10% of clickers buy. Creator B (macro): fee $1,500, 60,000 views, 0.5% click, 5% of clickers buy.",
    question: "Which creator do you choose?",
    options: [
      {
        text: "Creator A: $20 per sale and ROAS 1.5",
        verdict: "best",
        state: {
          hl: "deal",
          callout: { node: "deal", text: "judge by cost per sale" },
          calc: ["A: 8,000 \xD7 2.5% = 200 clicks; 200 \xD7 10% = 20 sales", "$400 \xF7 20 = $20 per sale", "20 \xD7 $30 = $600; ROAS 600 \xF7 400 = 1.5"],
          flows: [fl(["c", "d"], 2, "sale", [0.8, 0.6])]
        },
        result: "A brings 20 sales for $400, so $20 each and $600 back, ROAS 1.5. B brings 60,000 \xD7 0.5% = 300 clicks and 300 \xD7 5% = 15 sales for $1,500: $100 per sale and only $450 back, ROAS 0.3.",
        metrics: { cps: "$20", roas: "1.5" }
      },
      {
        text: "Creator B: reach is cheaper, $25 per 1,000 views against $50",
        verdict: "bad",
        state: { hl: "deal", calc: ["B CPM: 1,500 \xF7 60 = $25", "B sales: 300 \xD7 5% = 15", "$1,500 \xF7 15 = $100 per sale", "ROAS 450 \xF7 1,500 = 0.3"], flows: [fl(["c", "d"], 2, "view", [0.9, 0.2])] },
        result: "The CPM is right (A is 400 \xF7 8 = $50) but views are not sales. B earns $15 \xD7 $30 = $450 on a $1,500 fee, a loss of $1,050 before product costs. Judge by cost per sale.",
        metrics: { cps: "$100", roas: "0.3" }
      },
      {
        text: "Creator B: it has more clicks, 300 against 200",
        verdict: "bad",
        state: { hl: "deal", calc: ["A: $400 \xF7 200 = $2 a click", "B: $1,500 \xF7 300 = $5 a click"], flows: [fl(["c", "d"], 2, "view", [0.7, 0.3])] },
        result: "B does get 100 more clicks, but each costs $5 against $2 for A, and fewer of them buy (5% against 10%). More clicks at a higher price and a lower conversion is not a win.",
        metrics: { cps: "$100", roas: "0.3" }
      },
      {
        text: "Creator A, but test it at this size and ask for a lower fee next time",
        verdict: "ok",
        state: { hl: "deal", calc: ["A: $400 \xF7 20 = $20 per sale", "ROAS 1.5"], flows: [fl(["c", "d"], 2, "sale", [0.8, 0.5])] },
        result: "Choosing A is right, and wanting a better price is sensible. But you do not need to wait: A already pays back $600 on $400. Repeat it, track it, then negotiate on proof.",
        metrics: { cps: "$20", roas: "1.5" }
      }
    ],
    takeaway: "Cost per sale = fee \xF7 sales and ROAS = revenue \xF7 cost. Cheap reach is not the same as cheap sales."
  },
  {
    id: "brief-rights-gap",
    group: "Spot the weak point",
    title: "What does this creator deal leave out?",
    teaser: "The brief looks complete, but you plan to reuse the video in ads.",
    lesson: "influencer-campaigns",
    lessonTitle: lessonBySlug("influencer-campaigns").title,
    minutes: 3,
    level: "Beginner",
    scene: lessonBySlug("influencer-campaigns").scene,
    metricLabels: { gap: "Gap" },
    start: { state: briefBase, metrics: { gap: "?" } },
    situation: 'A shop agrees a $500 deal with a creator: 1 video and 2 stories, a code ANA10 with a tagged link, a clear "ad" label, and a post date. Next month the shop plans to run the same video as a paid ad on its own account. The agreement says nothing else about the video after the post goes live.',
    question: "What is the most important thing missing?",
    options: [
      {
        text: "Usage rights in writing: where the video can be reused, for how long, and at what extra fee",
        verdict: "best",
        state: { hl: "deal", callout: { node: "deal", text: "rights in writing" }, flows: [fl(["b", "c"], 1.5, "msg", [1, 0.8])] },
        result: "A creator owns their content unless the deal says otherwise, so reusing it in ads without permission can end in a dispute. Agree the use, the length of time and any fee in writing, and have a professional check the contract.",
        metrics: { gap: "Usage rights" }
      },
      {
        text: "A tracking code and link, so sales can be tied to the creator",
        verdict: "bad",
        state: { hl: "post", calc: ["ANA10 and the tagged link are already in the deal"], flows: [fl(["c", "d"], 1.5, "sale", [0.9, 0.5])] },
        result: "Tracking is vital, but this deal already has it: code ANA10 and a tagged link. The gap is elsewhere, and the plan to reuse the video is what exposes it.",
        metrics: { gap: "Already covered" }
      },
      {
        text: "An approval round so the shop can check the draft before it goes live",
        verdict: "ok",
        state: { hl: "brief", calc: ["Draft by the 5th, post on the 12th"], flows: [fl(["a", "b", "c"], 1.5, "msg", [1, 0.9, 0.8])] },
        result: "A good habit, since it catches mistakes before posting, and one round is usually enough. But it does not solve the reuse plan, which is the bigger risk in this deal.",
        metrics: { gap: "Useful, not first" }
      },
      {
        text: "A script that the creator must read word for word",
        verdict: "bad",
        state: { hl: "brief", callout: { node: "brief", text: "leave them their voice" }, flows: [fl(["a", "b"], 1.5, "msg", [0.6, 0.5])] },
        result: "A rigid script usually makes the post sound like an ad and lowers trust in the creator. A brief gives one message and the must-haves, then leaves their own voice. It also does nothing for the rights gap.",
        metrics: { gap: "Wrong fix" }
      }
    ],
    takeaway: "Put usage rights in writing before you reuse a creator's content, alongside the code, the label and the dates."
  }
];

// src/content/practice.ts
var funnelBase = {
  show: ["visit", "engaged", "signup", "buy"],
  counts: true,
  unit: 10,
  flows: [fl(["l1", "l2", "l3"], 6, "visit", [0.4, 0.25, 0.3])]
};
var baseExercises = [
  {
    id: "leaky-page",
    group: "Fix the campaign",
    title: "The leaky sign-up page",
    teaser: "1,000 visitors a week, only 30 customers. You have one week to improve it.",
    lesson: "the-funnel",
    lessonTitle: "The Marketing Funnel",
    minutes: 3,
    level: "Beginner",
    scene: funnelScene,
    metricLabels: { cust: "Customers / wk", spend: "Ad spend", cac: "CAC" },
    start: { state: funnelBase, metrics: { cust: "30", spend: "$900", cac: "$30.00" } },
    situation: "Your ads send 1,000 visitors a week. 40% engage, 25% of those sign up, 30% of sign-ups buy: 30 customers. The sign-up page has six form fields and a vague headline. Ads cost $900 a week.",
    question: "What do you do first?",
    options: [
      {
        text: "Double the ad budget",
        verdict: "ok",
        state: { ...funnelBase, flows: [fl(["l1", "l2", "l3"], 12, "visit", [0.4, 0.25, 0.3])] },
        result: "You get about 60 customers, but you also pay twice: $1,800 \xF7 60 = $30 each. More customers, same cost each, and the leak is still there. Fine if CAC is already healthy, but not the first move.",
        metrics: { cust: "60", spend: "$1,800", cac: "$30.00" }
      },
      {
        text: "Cut the form to 2 fields and write a clear headline",
        verdict: "best",
        state: { ...funnelBase, hl: "signup", flows: [fl(["l1", "l2", "l3"], 6, "visit", [0.4, 0.35, 0.3])] },
        result: "Sign-ups rise from 25% to 35%: 400 \xD7 35% \xD7 30% = 42 customers on the same $900. CAC falls to $21.43. You fixed the weakest step instead of paying for more traffic.",
        metrics: { cust: "42", spend: "$900", cac: "$21.43" }
      },
      {
        text: "Add 5 more links to the navigation so people can explore",
        verdict: "bad",
        state: { ...funnelBase, flows: [fl(["l1", "l2", "l3"], 6, "visit", [0.4, 0.15, 0.3])] },
        result: "More exits mean fewer people finish the one action you want. Sign-ups fall to about 15%: 400 \xD7 15% \xD7 30% = 18 customers, and CAC jumps to $50.",
        metrics: { cust: "18", spend: "$900", cac: "$50.00" }
      },
      {
        text: "Run a permanent 50% sitewide discount",
        verdict: "bad",
        state: { ...funnelBase, flows: [fl(["l1", "l2", "l3"], 6, "visit", [0.4, 0.25, 0.4])] },
        result: "Sales rise, but you gave away half the margin on every order, and customers learn to wait for discounts. A one-off offer can work; a permanent one erodes profit.",
        metrics: { cust: "40", spend: "$900", cac: "$22.50" }
      }
    ],
    takeaway: "Find the weakest step in the funnel and fix it before you pay for more traffic."
  },
  {
    id: "pick-the-hook",
    group: "Quick check",
    title: "Pick the strongest hook",
    teaser: "Four openings for a 30-second bottle ad. Which one earns the next 27 seconds?",
    lesson: "write-a-30-second-script",
    lessonTitle: "Write a 30-Second Video Script",
    minutes: 2,
    level: "Beginner",
    scene: scriptScene,
    metricLabels: { hold: "Reach the end" },
    start: {
      state: {
        counts: true,
        unit: 10,
        flows: [fl(["a", "b", "c", "d"], 6, "view", [0.6, 0.85, 0.9, 0.8])]
      },
      metrics: { hold: "\u2248 37%" }
    },
    situation: "You are writing the first line of a 30-second ad for a steel bottle that keeps drinks hot.",
    question: "Which hook do you use?",
    options: [
      {
        text: '"Hi everyone, welcome back to the channel!"',
        verdict: "bad",
        state: { counts: true, unit: 10, flows: [fl(["a", "b", "c", "d"], 6, "view", [0.45, 0.85, 0.9, 0.8])] },
        result: "It says nothing about the viewer or the benefit. Many scroll away in the first second.",
        metrics: { hold: "\u2248 27%" }
      },
      {
        text: '"Our bottle has double-wall vacuum insulation."',
        verdict: "ok",
        state: { counts: true, unit: 10, flows: [fl(["a", "b", "c", "d"], 6, "view", [0.6, 0.85, 0.9, 0.8])] },
        result: "True and clear, but it is a feature, not a result. It holds some viewers but gives no reason to care yet.",
        metrics: { hold: "\u2248 37%" }
      },
      {
        text: '"This bottle kept my coffee hot for 11 hours. Here is the test."',
        verdict: "best",
        state: { hl: "hook", counts: true, unit: 10, flows: [fl(["a", "b", "c", "d"], 6, "view", [0.78, 0.85, 0.9, 0.8])] },
        result: "A concrete result plus a promise of proof. It creates a question the viewer wants answered, and you can show it on screen.",
        metrics: { hold: "\u2248 48%" }
      },
      {
        text: '"BUY NOW! 20% OFF TODAY ONLY!"',
        verdict: "bad",
        state: { counts: true, unit: 10, flows: [fl(["a", "b", "c", "d"], 6, "view", [0.5, 0.8, 0.9, 0.8])] },
        result: "Asking for the sale before giving a reason feels like an ad. Offers belong in the call to action.",
        metrics: { hold: "\u2248 29%" }
      }
    ],
    takeaway: "Lead with a concrete result or a curiosity gap, and show the proof on screen."
  },
  {
    id: "cac-vs-profit",
    group: "Do the math",
    title: "Is it worth scaling?",
    teaser: "$1,200 of ads brought 40 customers. Each is worth $45 profit. Scale or not?",
    lesson: "the-funnel",
    lessonTitle: "The Marketing Funnel",
    minutes: 3,
    level: "Beginner",
    scene: funnelScene,
    metricLabels: { cac: "CAC", profit: "Profit / customer", net: "Net / customer" },
    start: { state: funnelBase, metrics: { cac: "?", profit: "$45", net: "?" } },
    situation: "You spent $1,200 on ads last month and won 40 customers. On average, each customer gives you $45 of profit in their first year (after product costs).",
    question: "What is the right conclusion?",
    options: [
      {
        text: "Stop: ads are losing money",
        verdict: "bad",
        state: funnelBase,
        result: "CAC = $1,200 \xF7 40 = $30. Each customer returns $45 profit, so you earn $15 on each. It is profitable, though the margin is thin.",
        metrics: { cac: "$30", profit: "$45", net: "+$15" }
      },
      {
        text: "It works at $30 CAC against $45 profit, so scale slowly and watch CAC",
        verdict: "best",
        state: { ...funnelBase, hl: "buy", calc: ["$1,200 \xF7 40 = $30 CAC", "$45 \u2212 $30 = $15 net each", "Ratio 1.5 : 1, thin but positive"] },
        result: "Correct: $15 net on each customer. A ratio of 1.5 is thin, so improve the funnel while you raise budget, and keep watching CAC as spend grows (it often rises).",
        metrics: { cac: "$30", profit: "$45", net: "+$15" }
      },
      {
        text: "Triple the budget immediately",
        verdict: "ok",
        state: { ...funnelBase, flows: [fl(["l1", "l2", "l3"], 18, "visit", [0.4, 0.25, 0.3])] },
        result: "Profitable on paper, but ad costs usually rise as you reach colder audiences. With only a $15 cushion, a CAC of $46 would put you at a loss. Scale in steps.",
        metrics: { cac: "$30", profit: "$45", net: "+$15" }
      },
      {
        text: "Cannot tell without revenue",
        verdict: "bad",
        state: funnelBase,
        result: "Revenue is not the right test. What matters is profit per customer compared with what it cost to win them.",
        metrics: { cac: "$30", profit: "$45", net: "+$15" }
      }
    ],
    takeaway: "Compare CAC with profit per customer, not with revenue. Then scale in steps."
  },
  {
    id: "fake-timer",
    group: "Spot the weak point",
    title: "The timer that always resets",
    teaser: 'A landing page uses a "10:00 left" timer. What is wrong, and what is the fix?',
    lesson: "social-proof-and-scarcity",
    lessonTitle: "Social Proof, Scarcity & Anchoring",
    minutes: 3,
    level: "Beginner",
    scene: pageScene,
    metricLabels: { conv: "Conversion (illustrative)", trust: "Trust" },
    start: {
      state: {
        show: ["see", "doubt", "decide", "buy"],
        counts: true,
        unit: 10,
        flows: [fl(["a", "c", "e"], 6, "visit", [1, 0.7, 0.1])]
      },
      metrics: { conv: "\u2248 3%", trust: "ok" }
    },
    situation: 'A shop shows a countdown "Offer ends in 10:00". It restarts every time you reload. Sales go up a little at first; refund requests and negative reviews follow.',
    question: "What should the shop do?",
    options: [
      {
        text: "Keep it: it increases sales",
        verdict: "bad",
        state: { callout: { node: "decide", text: "Fake timer, trust drops" }, counts: true, unit: 10, flows: [fl(["a", "c", "e"], 6, "visit", [1, 0.6, 0.08])] },
        result: "Short-term lift, long-term damage: people notice, tell others, and stop believing your other claims.",
        metrics: { conv: "\u2248 2%", trust: "falling" }
      },
      {
        text: "Replace it with a real deadline or real stock limit, and say why",
        verdict: "best",
        state: { hl: "decide", show: ["see", "doubt", "proof", "decide", "buy"], callout: { node: "decide", text: "40 seats, doors close Friday" }, counts: true, unit: 10, flows: [fl(["b", "d", "e"], 6, "visit", [1, 0.95, 0.22])] },
        result: 'A real limit is a fact, not a trick. "40 seats because the venue holds 40" gives people a true reason to act now.',
        metrics: { conv: "\u2248 4%", trust: "kept" }
      },
      {
        text: "Make the timer longer, 60 minutes",
        verdict: "bad",
        state: { counts: true, unit: 10, flows: [fl(["a", "c", "e"], 6, "visit", [1, 0.65, 0.07])] },
        result: "Still fake. A longer fake timer is only a slower way to lose trust.",
        metrics: { conv: "\u2248 2.5%", trust: "low" }
      },
      {
        text: "Remove all urgency and all proof",
        verdict: "ok",
        state: { show: ["see", "doubt", "decide", "buy"], counts: true, unit: 10, flows: [fl(["a", "c", "e"], 6, "visit", [1, 0.7, 0.06])] },
        result: "Honest, but you lose useful signals. Add real social proof and a true deadline instead.",
        metrics: { conv: "\u2248 2%", trust: "kept" }
      }
    ],
    takeaway: "Use only urgency that is real, and explain the reason for it."
  }
];
var exercises = [...baseExercises, ...moreExercises, ...moreExercises2, ...practiceA, ...practiceB, ...practiceC, ...practiceD, ...practiceE, ...practiceF, ...practiceG];

// src/content/tracks.ts
var tracks = [
  {
    id: "fundamentals",
    code: "MKT 101",
    name: "Marketing Fundamentals",
    blurb: "Customers, positioning, offers and the 4Ps.",
    color: "#2d4fd6",
    lessons: [
      { title: "What Marketing Really Is", slug: "what-is-marketing" },
      { title: "The 4Ps and 7Ps", slug: "the-4ps" },
      { title: "Segmentation & Targeting", slug: "segmentation-and-targeting" },
      { title: "Positioning & Value Proposition", slug: "positioning" },
      { title: "The Customer Journey", slug: "customer-journey" },
      { title: "Pricing Basics", slug: "pricing-basics" },
      { title: "Brand", slug: "brand-basics" },
      { title: "Market Research & Surveys", slug: "market-research" },
      { title: "Competitor Analysis (SWOT)", slug: "swot-and-competitors" },
      { title: "Marketing Plan, Budget & KPIs", slug: "marketing-plan-kpis" },
      { title: "Ethics & Legal Basics", slug: "ethics-and-legal-basics" },
      { title: "Types of Marketing", slug: "types-of-marketing" },
      { title: "B2B Marketing", slug: "b2b-marketing" },
      { title: "B2C Marketing", slug: "b2c-marketing" },
      { title: "Buyer Personas", slug: "buyer-personas" },
      { title: "Segmentation Models", slug: "segmentation-models" }
    ]
  },
  {
    id: "selling",
    code: "SAL 120",
    name: "Selling",
    blurb: "From first message to a signed yes.",
    color: "#c8431f",
    lessons: [
      { title: "Prospecting", slug: "prospecting" },
      { title: "Discovery Questions", slug: "discovery-questions" },
      { title: "Handling Objections", slug: "handling-objections" },
      { title: "SPIN & Consultative Selling", slug: "consultative-selling" },
      { title: "Closing", slug: "closing" },
      { title: "Follow-up", slug: "follow-up" },
      { title: "Pipeline Math", slug: "pipeline-math" },
      { title: "Cold Outreach", slug: "cold-outreach" },
      { title: "The Pitch & Demo", slug: "the-pitch-and-demo" },
      { title: "Negotiation", slug: "negotiation" },
      { title: "Upsell & Retention", slug: "upsell-and-retention" }
    ]
  },
  {
    id: "online",
    code: "DIG 210",
    name: "Online Marketing",
    blurb: "Funnels, search, email, ads and analytics.",
    color: "#6b4bc2",
    lessons: [
      { title: "The Marketing Funnel (AARRR)", slug: "the-funnel" },
      { title: "SEO Basics", slug: "seo-basics" },
      { title: "Content Marketing", slug: "content-marketing" },
      { title: "Email & Lists", slug: "email-and-lists" },
      { title: "Paid Ads: Auction, CPC, ROAS", slug: "paid-ads-and-roas" },
      { title: "Landing Pages & Conversion", slug: "landing-pages" },
      { title: "Analytics & Attribution", slug: "analytics-attribution" },
      { title: "Retargeting", slug: "retargeting" },
      { title: "A/B Testing", slug: "ab-testing" },
      { title: "Local SEO & Reviews", slug: "local-seo-and-reviews" },
      { title: "Meta Business Suite & Pixel", slug: "meta-business-basics" },
      { title: "Build the Perfect Meta Campaign", slug: "perfect-meta-campaign" }
    ]
  },
  {
    id: "persuasion",
    code: "PER 230",
    name: "Art of Persuasion",
    blurb: "Why people say yes, and how to stay honest.",
    color: "#a8760a",
    lessons: [
      { title: "Social Proof, Scarcity & Anchoring", slug: "social-proof-and-scarcity" },
      { title: "Reciprocity, Commitment & Liking", slug: "reciprocity-commitment-liking" },
      { title: "Authority & Unity", slug: "authority-and-unity" },
      { title: "Framing", slug: "framing" },
      { title: "Storytelling", slug: "storytelling" },
      { title: "Copywriting: AIDA & PAS", slug: "copywriting-aida-pas" },
      { title: "Loss Aversion & Nudges", slug: "loss-aversion-and-nudges" },
      { title: "Persuasion vs Manipulation", slug: "persuasion-vs-manipulation" }
    ]
  },
  {
    id: "promotion",
    code: "PRM 240",
    name: "Online Promotion",
    blurb: "Channels, creators, launches and loops.",
    color: "#1c8a62",
    lessons: [
      { title: "Choosing Social Channels", slug: "choosing-channels" },
      { title: "Influencers & Affiliates", slug: "influencers-and-affiliates" },
      { title: "Planning a Launch", slug: "planning-a-launch" },
      { title: "Viral Loops & Referrals", slug: "referral-loops" },
      { title: "Community", slug: "community" },
      { title: "Promo Budgeting", slug: "promo-budgeting" },
      { title: "PR & Press Kits", slug: "pr-and-press-kits" },
      { title: "Giveaways & Contests", slug: "giveaways-and-contests" },
      { title: "Guerrilla Marketing", slug: "guerrilla-marketing" },
      { title: "Influencer Campaigns", slug: "influencer-campaigns" }
    ]
  },
  {
    id: "script",
    code: "VID 301",
    name: "Video Scriptwriting",
    blurb: "Hooks, structure and scripts that sell.",
    color: "#c2630f",
    lessons: [
      { title: "Why Video Sells", slug: "why-video-sells" },
      { title: "Write a 30-Second Video Script", slug: "write-a-30-second-script" },
      { title: "Script Formats: Ads, Explainers, UGC", slug: "script-formats" },
      { title: "Founder Story & Testimonials", slug: "founder-story-and-testimonials" },
      { title: "Short-form vs Long-form", slug: "short-form-vs-long-form" },
      { title: "Product Demo Scripts", slug: "product-demo-scripts" },
      { title: "Script Review Checklist", slug: "script-review-checklist" }
    ]
  },
  {
    id: "production",
    code: "PRD 310",
    name: "Shooting & Production",
    blurb: "Gear, light, sound, shots and editing.",
    color: "#12809a",
    lessons: [
      { title: "Plan a Shoot Day", slug: "plan-a-shoot-day" },
      { title: "Gear on a Budget", slug: "gear-on-a-budget" },
      { title: "Framing & Shot Types", slug: "framing-and-shot-types" },
      { title: "Lighting", slug: "lighting-basics" },
      { title: "Sound", slug: "sound-basics" },
      { title: "Directing Non-actors", slug: "directing-non-actors" },
      { title: "Editing & Pacing", slug: "editing-and-pacing" },
      { title: "Captions, Thumbnails & Export", slug: "captions-thumbnails-export" }
    ]
  },
  {
    id: "big",
    code: "CAM 401",
    name: "Big Projects & Campaigns",
    blurb: "Crew, budgets, scene prep and approvals.",
    color: "#b83266",
    lessons: [
      { title: "Brief & Creative Concept", slug: "brief-and-creative-concept" },
      { title: "The Production Budget", slug: "production-budget" },
      { title: "Crew Roles", slug: "crew-roles" },
      { title: "Scheduling a Multi-day Shoot", slug: "scheduling-a-multi-day-shoot" },
      { title: "Preparing Scenes: Breakdowns & Lists", slug: "preparing-scenes" },
      { title: "Casting & Releases", slug: "casting-and-releases" },
      { title: "Risk & Insurance", slug: "risk-and-insurance" },
      { title: "Approvals & Feedback Rounds", slug: "approvals-and-feedback" },
      { title: "Launch & Measure a Video Campaign", slug: "launch-and-measure-a-video-campaign" }
    ]
  }
];

// src/i18n/map.ts
var mapObj = (p, o, f2) => o ? Object.fromEntries(Object.entries(o).map(([k, v]) => [k, f2(`${p}.${k}`, v)])) : o;
function mapState(p, st, f2) {
  return {
    ...st,
    ...st.callout ? { callout: { ...st.callout, text: f2(`${p}.callout`, st.callout.text) } } : {},
    ...st.calc ? { calc: st.calc.map((c, i) => f2(`${p}.calc.${i}`, c)) } : {},
    ...st.labels ? { labels: mapObj(`${p}.labels`, st.labels, f2) } : {}
  };
}
function mapScene(scene, f2) {
  return {
    ...scene,
    nodes: scene.nodes.map((n) => ({
      ...n,
      label: f2(`sc.${scene.id}.${n.id}.label`, n.label),
      ...n.sub !== void 0 ? { sub: f2(`sc.${scene.id}.${n.id}.sub`, n.sub) } : {}
    }))
  };
}
function mapLesson(l, f2) {
  const p = `l.${l.slug}`;
  return {
    ...l,
    title: f2(`${p}.title`, l.title),
    hook: f2(`${p}.hook`, l.hook),
    learn: l.learn.map((x, i) => ({ ...x, text: f2(`${p}.learn.${i}`, x.text) })),
    metrics: l.metrics.map((m) => ({ ...m, label: f2(`${p}.metric.${m.id}`, m.label) })),
    scene: mapScene(l.scene, f2),
    cheat: l.cheat.map((c, i) => f2(`${p}.cheat.${i}`, c)),
    steps: l.steps.map((s, i) => {
      const q = `${p}.s${i}`;
      return {
        ...s,
        title: f2(`${q}.title`, s.title),
        body: f2(`${q}.body`, s.body),
        ...s.example ? { example: { label: f2(`${q}.ex.label`, s.example.label), text: f2(`${q}.ex.text`, s.example.text) } } : {},
        ...s.note ? { note: { label: f2(`${q}.note.label`, s.note.label), text: f2(`${q}.note.text`, s.note.text) } } : {},
        state: mapState(q, s.state, f2),
        ...s.metrics ? { metrics: mapObj(`${q}.m`, s.metrics, f2) } : {}
      };
    })
  };
}
function mapExercise(e, f2, titleOf) {
  const p = `x.${e.id}`;
  return {
    ...e,
    title: f2(`${p}.title`, e.title),
    teaser: f2(`${p}.teaser`, e.teaser),
    lessonTitle: titleOf?.(e.lesson) ?? e.lessonTitle,
    situation: f2(`${p}.situation`, e.situation),
    question: f2(`${p}.question`, e.question),
    takeaway: f2(`${p}.takeaway`, e.takeaway),
    scene: mapScene(e.scene, f2),
    metricLabels: mapObj(`${p}.ml`, e.metricLabels, f2),
    start: { state: mapState(`${p}.start`, e.start.state, f2), metrics: mapObj(`${p}.start.m`, e.start.metrics, f2) },
    options: e.options.map((o, i) => ({
      ...o,
      text: f2(`${p}.o${i}.text`, o.text),
      result: f2(`${p}.o${i}.result`, o.result),
      state: mapState(`${p}.o${i}`, o.state, f2),
      metrics: mapObj(`${p}.o${i}.m`, o.metrics, f2)
    }))
  };
}
function mapBlueprint(b, f2) {
  const p = `b.${b.id}`;
  return {
    ...b,
    title: f2(`${p}.title`, b.title),
    desc: f2(`${p}.desc`, b.desc),
    range: f2(`${p}.range`, b.range),
    tags: b.tags.map((t, i) => f2(`${p}.tag.${i}`, t)),
    metricLabels: mapObj(`${p}.ml`, b.metricLabels, f2),
    scene: mapScene(b.scene, f2),
    stages: b.stages.map((s, i) => {
      const q = `${p}.st${i}`;
      return {
        ...s,
        label: f2(`${q}.label`, s.label),
        title: f2(`${q}.title`, s.title),
        body: f2(`${q}.body`, s.body),
        items: s.items.map((it, j) => ({ name: f2(`${q}.item.${j}.name`, it.name), text: f2(`${q}.item.${j}.text`, it.text) })),
        state: mapState(q, s.state, f2),
        metrics: mapObj(`${q}.m`, s.metrics, f2)
      };
    })
  };
}
function mapTrack(t, f2, titleOf) {
  const p = `t.${t.id}`;
  return {
    ...t,
    name: f2(`${p}.name`, t.name),
    blurb: f2(`${p}.blurb`, t.blurb),
    lessons: t.lessons.map((l, i) => ({ ...l, title: l.slug && titleOf?.(l.slug) || f2(`${p}.l${i}`, l.title) }))
  };
}

// src/i18n/ui.en.ts
var UI_EN = {
  // navigation and chrome
  "nav.lessons": "Lessons",
  "nav.practice": "Practice",
  "nav.blueprints": "Blueprints",
  "nav.cheatsheets": "Cheatsheets",
  "nav.progress": "Progress",
  "menu.open": "Open lesson menu",
  "menu.close": "Close menu",
  "menu.aria": "Course menu",
  "menu.title": "All topics",
  "menu.counts": "{ready} ready, {planned} planned",
  "menu.soon": "soon",
  "menu.progress": "Progress {done} / {total} lessons",
  "search.aria": "Search",
  "search.button": "Search lessons, topics\u2026",
  "search.placeholder": "Search lessons, pages, topics\u2026",
  "search.none": "Nothing found",
  "search.keys": "\u2191\u2193 move \xB7 \u21B5 open \xB7 esc close",
  "search.count": "{lessons} lessons \xB7 {steps} steps",
  "kind.lesson": "Lesson",
  "kind.page": "Page",
  "kind.topic": "Topic",
  "kind.practice": "Practice",
  "kind.planned": "Planned",
  "theme.toggle": "Toggle dark mode",
  "stars.title": "Gold stars earned",
  "stars.aria": "{n} gold stars",
  "lang.label": "Language",
  "tick.1": "Free lessons",
  "tick.2": "Watch marketing move",
  "tick.3": "Hooks that stop the scroll",
  "tick.4": "Funnels that leak less",
  "tick.5": "Scripts, shots and call sheets",
  "tick.6": "Practice rounds that mark you",
  "tick.7": "Gold stars for the brave",
  "seo.desc": "Learn marketing, selling, persuasion, online promotion and video production with short interactive lessons, animated 3D diagrams, practice rounds and cheatsheets. Free, in English, French and Arabic.",
  "foot": "Bloko \xB7 an independent learning project. Example numbers are illustrative.",
  "doc.home": "Bloko \xB7 Watch marketing move",
  // home
  "home.h1.1": "Watch",
  "home.h1.2": "marketing",
  "home.h1.3": "move!",
  "home.lead": "Marketing, selling, persuasion and video production in short lessons. Every page has a moving board, a real example and a number you can check.",
  "home.start": "Start",
  "home.continue": "Keep going",
  "home.cta": "{verb}: lesson {n}, {title}",
  "home.try": "Try a practice round",
  "home.new": "New!",
  "home.free1": "100%",
  "home.free2": "free",
  "home.caption": "A shop gets 1,000 visitors a week. Most leave at the sign-up page. Lesson 1 of Online Marketing fixes that.",
  "home.live": "Live",
  "home.pick": "Pick a topic",
  "home.ready": "{n} of {total} lessons ready",
  "home.soon": "Coming soon",
  "home.ways": "Four ways to play",
  "way.lessons.text": "Pages with a moving board, a worked example and a big key idea.",
  "way.practice.text": "Pick an answer, watch the board react, and win a gold star.",
  "way.blueprints.text": "Whole campaigns at four budgets. Slide it and the board grows.",
  "way.cheatsheets.text": "The rules and formulas of every lesson on one page.",
  "cheat.title": "Cheatsheets",
  "cheat.lead": "The rules, formulas and templates of every lesson, one page each.",
  "cheat.lesson": "Lesson {n}: {title}",
  "cheat.again": "Watch it move again",
  // lesson page
  "lesson.home": "Home",
  "lesson.notfound": "Lesson not found",
  "lesson.backtopics": "Back to the topics",
  "lesson.pagesAria": "Pages of this lesson",
  "lesson.pages": "Pages",
  "lesson.learn": "You will learn",
  "lesson.topic": "{track}, lesson {n}",
  "lesson.progress": "Page {a} of {b}, about {m} minutes",
  "lesson.progressAria": "Pages read",
  "lesson.replayHint": "Press R to replay the board, Space to pause it.",
  "lesson.scoreboard": "Scoreboard",
  "lesson.back": "Back",
  "lesson.next": "Next: {title}",
  "lesson.practise": "Now practise it",
  "lesson.keys": "Keys:",
  "lesson.keys.change": "change page",
  "lesson.keys.replay": "replay",
  "lesson.keys.pause": "pause",
  "tag.problem": "Problem",
  "tag.technique": "Technique",
  "tag.example": "Example",
  "tag.beforeafter": "Before/after",
  "tag.pitfall": "Pitfall",
  "tag.case": "Case",
  // the board
  "stage.aria": "Animated diagram for the current step",
  "stage.replay": "Replay",
  "stage.replayTitle": "Replay (R)",
  "stage.pause": "Pause",
  "stage.play": "Play",
  "stage.pauseTitle": "Pause (Space)",
  "leg.visit": "visitor",
  "leg.lead": "lead",
  "leg.sale": "customer",
  "leg.view": "viewer",
  "leg.msg": "message",
  "leg.cash": "money",
  "leg.leaves": "leaves",
  // practice
  "practice.title": "Practice",
  "practice.lead": "Quick rounds on the same boards as the lessons. Pick an answer, watch what it does, and see if you win a star.",
  "practice.done": "{done} of {total} done; results stay in this browser.",
  "practice.col.round": "Round",
  "practice.col.lesson": "Lesson",
  "practice.col.time": "Time",
  "practice.col.status": "Status",
  "practice.min": "{n} min",
  "practice.won": "Star won",
  "practice.tried": "Tried",
  "practice.open": "Open",
  "practice.notfound": "Exercise not found",
  "practice.backto": "Back to practice",
  "practice.score": "Score: {s} / 1",
  "practice.challenge": "The challenge",
  "practice.hint": "Pick one and watch the diagram. You can try them all.",
  "practice.best": "Nailed it!",
  "practice.ok": "Almost!",
  "practice.bad": "Nope!",
  "practice.remember": "Remember this",
  "practice.backlesson": "Back to the lesson",
  "practice.undo": "Undo",
  "practice.next": "Next round",
  "level.Beginner": "Beginner",
  "level.Intermediate": "Intermediate",
  "group.Fix the campaign": "Fix the campaign",
  "group.Spot the weak point": "Spot the weak point",
  "group.Do the math": "Do the math",
  "group.Quick check": "Quick check",
  // blueprints
  "bp.title": "Blueprints",
  "bp.lead": "Plan a whole campaign at four budgets. Move the slider and the board grows: what to add, why, and what can wait. Numbers are illustrative.",
  "bp.stages": "{n} stages",
  "bp.notfound": "Blueprint not found",
  "bp.back": "Back",
  "bp.budget": "Budget",
  "bp.stage": "Stage {n} of {total}, {label}",
  "bp.inuse": "What's in use",
  "bp.smaller": "Smaller",
  "bp.grow": "Grow to {label}",
  "bp.max": "max",
  // progress page
  "rep.title": "Your progress",
  "rep.summary": "Lessons finished: {lessons}. Gold stars: {stars}. Scores are worked out from what you have done in this browser.",
  "rep.col.topic": "Topic",
  "rep.col.lessons": "Lessons finished",
  "rep.col.stars": "Stars",
  "rep.col.level": "Level",
  "rep.col.note": "Coach's note",
  "rep.of": "{a} of {b}",
  "rep.coming": "Coming soon.",
  "rep.notstarted": "Not started. Begin with lesson 1.",
  "rep.g.A": "Excellent work. Move on to the next lesson.",
  "rep.g.B": "Good progress. Replay the boards you found tricky.",
  "rep.g.C": "Getting there. Re-read the examples, then retry the practice rounds.",
  "rep.g.D": "A start. Finish the lessons and try the practice rounds for a star.",
  "rep.g.E": "Just begun. Read a lesson to the last page."
};

// tools/extract.ts
var out = {};
var conflicts = [];
var rec = (key, s) => {
  if (key in out && out[key] !== s) conflicts.push(key);
  out[key] = out[key] ?? s;
  return s;
};
for (const [k, v] of Object.entries(UI_EN)) out["ui." + k] = v;
lessons.forEach((l) => mapLesson(l, rec));
exercises.forEach((e) => mapExercise(e, rec));
blueprints.forEach((b) => mapBlueprint(b, rec));
tracks.forEach((t) => mapTrack(t, rec, (slug) => lessons.find((l) => l.slug === slug)?.title));
(0, import_node_fs.mkdirSync)("i18n-work", { recursive: true });
(0, import_node_fs.writeFileSync)("i18n-work/en.json", JSON.stringify(out, null, 1));
console.log("keys:", Object.keys(out).length, "conflicts:", conflicts.length, conflicts.slice(0, 5));
var words = Object.values(out).join(" ").split(/\s+/).length;
console.log("about", words, "words");
