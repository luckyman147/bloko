import type { Lesson, SceneDef } from '../types'
import { chain5, fl } from './scenes'

/** Five production lessons. All example numbers are illustrative. */

/* ---------- scenes ---------- */

const nonActorScene: SceneDef = {
  id: 'non-actors',
  h: 350,
  nodes: [
    { id: 'nerves', x: 140, y: 95, label: 'Nervous person', sub: 'freezes on camera', icon: 'Frown', tone: 'coral', crowd: true },
    { id: 'ease', x: 400, y: 95, label: 'Put at ease', sub: 'talk first', icon: 'Heart', tone: 'mint' },
    { id: 'task', x: 660, y: 95, label: 'Real task', sub: 'not lines', icon: 'Target', tone: 'yellow' },
    { id: 'takes', x: 660, y: 245, label: 'Few takes', sub: 'one note each', icon: 'Repeat', tone: 'violet' },
    { id: 'keep', x: 400, y: 245, label: 'Keep it', sub: 'the true moment', icon: 'CircleCheck', tone: 'blue' },
  ],
  links: [
    { id: 'a', from: 'nerves', to: 'ease' },
    { id: 'b', from: 'ease', to: 'task' },
    { id: 'c', from: 'task', to: 'takes' },
    { id: 'd', from: 'takes', to: 'keep' },
  ],
}

const finishScene = chain5('finishing', [
  ['cut', 'Locked cut', 'picture done', 'Scissors'],
  ['cap', 'Captions', 'read in time', 'Type'],
  ['thumb', 'Thumbnail', 'small and clear', 'Eye'],
  ['exp', 'Export', 'right specs', 'Play'],
  ['check', 'Final check', 'watch it all', 'CircleCheck'],
])

const conceptScene: SceneDef = {
  id: 'concept',
  nodes: [
    { id: 'brief', x: 110, y: 220, label: 'Brief', sub: 'goal, audience, limits', icon: 'FileText', tone: 'yellow' },
    { id: 'ca', x: 400, y: 90, label: 'Concept A', sub: 'behind the counter', icon: 'Lightbulb', tone: 'blue' },
    { id: 'cb', x: 400, y: 220, label: 'Concept B', sub: 'one bike, one day', icon: 'Lightbulb', tone: 'violet' },
    { id: 'cc', x: 400, y: 350, label: 'Concept C', sub: 'the bike chase', icon: 'Lightbulb', tone: 'coral' },
    { id: 'pick', x: 690, y: 220, label: 'Chosen idea', sub: 'signed off', icon: 'CircleCheck', tone: 'mint' },
  ],
  links: [
    { id: 'l1', from: 'brief', to: 'ca' },
    { id: 'l2', from: 'brief', to: 'cb' },
    { id: 'l3', from: 'brief', to: 'cc' },
    { id: 'l4', from: 'ca', to: 'pick' },
    { id: 'l5', from: 'cb', to: 'pick' },
    { id: 'l6', from: 'cc', to: 'pick' },
  ],
}

const multiDayScene = chain5(
  'multi-day',
  [
    ['d1', 'Day 1', 'studio', 'Sun'],
    ['move', 'Company move', 'studio to location', 'Map'],
    ['d2', 'Day 2', 'the move day', 'Sun'],
    ['rest', 'Turnaround', 'rest between days', 'Moon'],
    ['d3', 'Day 3', 'location', 'Clock'],
  ],
  false,
)

const castScene: SceneDef = {
  id: 'casting',
  h: 350,
  nodes: [
    { id: 'role', x: 140, y: 95, label: 'Role profile', sub: 'who we need', icon: 'ClipboardList', tone: 'blue', crowd: true },
    { id: 'tape', x: 400, y: 95, label: 'Self-tapes', sub: 'short auditions', icon: 'Video', tone: 'violet' },
    { id: 'offer', x: 660, y: 95, label: 'Offer', sub: 'role, fee, terms', icon: 'Handshake', tone: 'yellow' },
    { id: 'release', x: 270, y: 245, label: 'Signed release', sub: 'before the shoot', icon: 'FileText', tone: 'coral' },
    { id: 'shoot', x: 530, y: 245, label: 'Shoot', sub: 'cleared on set', icon: 'Clapperboard', tone: 'mint' },
  ],
  links: [
    { id: 'a', from: 'role', to: 'tape' },
    { id: 'b', from: 'tape', to: 'offer' },
    { id: 'c', from: 'offer', to: 'release' },
    { id: 'd', from: 'release', to: 'shoot' },
  ],
}

/* ---------- 1. directing non-actors ---------- */

const nonActors: Lesson = {
  slug: 'directing-non-actors',
  track: 'production',
  title: 'Directing Non-actors',
  minutes: 9,
  level: 'Beginner',
  hook: 'Customers, staff and friends can look natural on camera if you direct the situation, not the performance.',
  learn: [
    { text: 'Why real people freeze on camera', step: 1 },
    { text: 'How to put someone at ease before you roll', step: 2 },
    { text: 'How to give tasks instead of lines', step: 3 },
    { text: 'How to plan takes and a session', step: 4 },
    { text: 'How to give notes without making it worse', step: 5 },
  ],
  metrics: [
    { id: 'lines', label: 'Lines', icon: 'ClipboardList' },
    { id: 'takes', label: 'Takes', icon: 'Repeat' },
    { id: 'mins', label: 'Minutes', icon: 'Clock' },
  ],
  scene: nonActorScene,
  cheat: [
    'Talk for ten minutes before you roll. Show the shot, explain the plan.',
    'Give a task or a question, not a line to recite.',
    'Plan the session: lines × takes × minutes per take, plus spare time.',
    'One note per take, and say what was good first.',
  ],
  steps: [
    {
      tag: 'PROBLEM',
      title: 'Non-actors are not bad actors, they are nervous',
      body: `A camera, a crew watching and a script to remember are a lot at once. Most people react by going stiff, speaking too fast, or reciting words in a voice they never use in real life.

Your job is not to teach acting. It is to **make the situation feel normal** so the person behaves the way they do on an ordinary day.`,
      example: {
        label: 'Example (illustrative)',
        text: `You film the owner of a bike shop for a 90-minute session. In the first take she reads her line from memory and sounds like an announcer. In the fourth take, after a chat about her favourite repair, she says almost the same thing in her own words, and it is the one you use.`,
      },
      note: { label: 'Key idea', text: 'Direct the situation and the task. The performance follows.' },
      state: { hl: 'nerves', counts: true, unit: 1, flows: [fl(['a'], 2, 'view', [0.8])] },
    },
    {
      tag: 'TECHNIQUE',
      title: 'Put them at ease before you roll',
      body: `Ten minutes of calm work before the first take pays back all day.

- Talk about something other than the shoot first: their work, their day.
- Show them the frame on the monitor so the camera is not a mystery.
- Tell them the plan: how many questions, how long, that you will do each one several times.
- Let **one person** give directions. Four voices make anyone tense.
- Keep the crew small and quiet, and tell them to look at the person, not at their phones.`,
      example: {
        label: 'What to say',
        text: `"There is no wrong answer. We will do each one a few times, and I will only use the best. If you stumble, just stop and start the sentence again, and we will carry on."`,
      },
      state: { hl: 'ease', flows: [fl(['a'], 2, 'msg'), fl(['b'], 1, 'msg')] },
    },
    {
      tag: 'BEFORE/AFTER',
      title: 'Give tasks and questions, not lines',
      body: `A memorised line has no thought behind it. A question makes the person think, and thinking looks natural. If you need an exact phrase, get it by asking, then edit or ask again.

Notes work the same way: replace a feeling ("be more natural") with something the person can actually do.`,
      example: {
        label: 'Before and after',
        text: `Before: "Say: Our workshop fixes any bike in 24 hours."\nAfter: "Tell me about the last bike that came in looking hopeless. What did you do?"\n\nBefore note: "Be more relaxed."\nAfter note: "Say it to Sam, as if you were telling a friend a secret."`,
      },
      note: { label: 'Try it', text: 'Rewrite two of your lines as questions, and keep the answers you like in the edit.' },
      state: { hl: 'task', flows: [fl(['b'], 2, 'msg'), fl(['c'], 1.2, 'lead')] },
    },
    {
      tag: 'EXAMPLE',
      title: 'Plan the session with simple arithmetic',
      body: `Non-actors improve over the first few takes, then often tire. Plan a small number of takes per line and leave spare time for resets, water breaks and the one moment you did not expect.`,
      example: {
        label: 'Worked example (illustrative)',
        text: `Session length: 90 minutes.\n12 lines × 3 takes = 36 takes.\nEach take with reset and a note about 2 minutes: 36 × 2 = 72 minutes.\n90 − 72 = 18 minutes spare.\n\nIf the person needs 4 takes per line, 12 × 4 × 2 = 96 minutes, which is over the session. Cut two lines or book longer.`,
      },
      state: {
        hl: 'takes',
        calc: ['12 lines × 3 takes = 36 takes', '36 × 2 min = 72 min', '90 − 72 = 18 min spare'],
        counts: true,
        unit: 1,
        flows: [fl(['c'], 3, 'view', [0.9]), fl(['d'], 1.5, 'sale')],
      },
      metrics: { lines: '12', takes: '36', mins: '72' },
    },
    {
      tag: 'PITFALL',
      title: 'Too many notes, too many takes',
      body: `The common mistake is to stack notes ("slower, look up, smile, and say it louder") until the person thinks about everything and does nothing naturally.

- Give **one note per take**, and say what was good first.
- Keep rolling after the line. The relieved smile or the laugh after "cut" is often the best moment.
- Record clean sound on every take, since the voice is half of the performance.
- Do not wait until the end to ask for permission: have the release signed before you start (see the casting and releases lesson).`,
      note: { label: 'Pitfall', text: 'If take six is worse than take three, stop, take a short break, and go back to the plan.' },
      state: { hl: 'keep', callout: { node: 'keep', text: 'Keep the true moment' }, flows: [fl(['d'], 2, 'sale')] },
    },
  ],
}

/* ---------- 2. captions, thumbnails, export ---------- */

const captions: Lesson = {
  slug: 'captions-thumbnails-export',
  track: 'production',
  title: 'Captions, Thumbnails & Export',
  minutes: 9,
  level: 'Beginner',
  hook: 'A good edit can still lose people at the last mile: unreadable captions, a weak thumbnail, or a file the platform rejects.',
  learn: [
    { text: 'Why captions and thumbnails matter', step: 1 },
    { text: 'How to time and break captions', step: 2 },
    { text: 'What makes a caption easy to read', step: 3 },
    { text: 'How to design a thumbnail that works small', step: 4 },
    { text: 'How to check delivery specs and file size', step: 5 },
  ],
  metrics: [
    { id: 'caps', label: 'Captions', icon: 'Type' },
    { id: 'secs', label: 'Seconds each', icon: 'Clock' },
    { id: 'size', label: 'File size', icon: 'FileText' },
  ],
  scene: finishScene,
  cheat: [
    'Captions: short chunks, two lines at most, break at natural phrases.',
    'Time check: characters ÷ seconds on screen should stay readable.',
    'Thumbnail: one subject, big contrast, few words, test it small.',
    'File size = bitrate × seconds ÷ 8. Read the platform guide before export.',
  ],
  steps: [
    {
      tag: 'PROBLEM',
      title: 'The last mile decides who understands and who clicks',
      body: `Many people watch with the sound off, in a public place or in a second language. Captions let them follow the video, and they also make it accessible to viewers who are deaf or hard of hearing. A thumbnail is the promise people see before they watch. An export is the file the platform will actually play.

Treat all three as part of the edit, not as chores after it. Do them from a **locked cut**: captions timed to a picture that still changes need to be redone.`,
      note: { label: 'Key idea', text: 'Lock the picture first, then captions, then thumbnail, then export.' },
      state: { hl: 'cut', flows: [fl(['a'], 2, 'view')] },
    },
    {
      tag: 'TECHNIQUE',
      title: 'Caption in short, timed chunks',
      body: `Start from the final script or a transcript, then fix mistakes by ear. Split the text into chunks a viewer can read at a glance, and give each one enough time on screen.

- Keep to two lines at most, and break at natural phrases, not in the middle of a name or a verb phrase.
- Aim for short chunks of about five words in fast speech.
- Use a caption file such as SRT when the platform supports it, or burned-in captions when it does not.
- Check the platform's own style guide for line length and reading speed.`,
      example: {
        label: 'Worked example (illustrative)',
        text: `A 30-second ad has about 70 spoken words.\n70 words ÷ 5 words per caption = 14 captions.\n30 s ÷ 14 = 2.1 seconds on screen for each caption on average.\n\nA caption of 5 words is about 29 characters: 29 ÷ 2.1 is roughly 14 characters per second, comfortable to read.`,
      },
      state: {
        hl: 'cap',
        calc: ['70 words ÷ 5 = 14 captions', '30 s ÷ 14 = 2.1 s each', '29 characters ÷ 2.1 s ≈ 14 per second'],
        flows: [fl(['a'], 2, 'msg'), fl(['b'], 1.5, 'msg')],
      },
      metrics: { caps: '14', secs: '2.1 s' },
    },
    {
      tag: 'BEFORE/AFTER',
      title: 'Break captions where people breathe',
      body: `Where you split a caption changes how fast it reads. Break at the pause in the sentence, keep the two lines balanced, and do not hold a caption after the speaker has moved on.`,
      example: {
        label: 'Before and after',
        text: `Before (one long line, 78 characters):\nSo what we actually wanted to do with this whole project was to make something\n\nAfter (two captions):\n"We wanted to make something" (27 characters)\n"that people could use on day one" (32 characters)\n\nEach new caption appears as the speaker says it.`,
      },
      note: { label: 'Try it', text: 'Mute your video and watch it once. If you cannot follow it, the captions are not ready.' },
      state: { hl: 'cap', callout: { node: 'cap', text: 'Break at the pause' }, flows: [fl(['b'], 2, 'msg')] },
    },
    {
      tag: 'TECHNIQUE',
      title: 'A thumbnail has to work very small',
      body: `Most thumbnails are seen at a tiny size next to many others. Design for that.

- One clear subject: a face, a hand, an object. Not a collage.
- Strong contrast between subject and background.
- Three or four words of text at most, large enough to read at a small size.
- Show something the video really delivers. A misleading thumbnail brings quick clicks and quick exits.
- Pick a sharp frame from the shoot, or plan one extra setup for it on the shoot day.`,
      example: {
        label: 'Before and after',
        text: `Before: a wide shot of the whole workshop with the title in small type.\nAfter: a close-up of the owner holding a repaired wheel, with the words "Fixed in 24 hours" in large letters.\n\nTest: shrink it to about the size of a postage stamp on your screen. If you cannot tell what it is, simplify.`,
      },
      state: { hl: 'thumb', flows: [fl(['b'], 1.5, 'view'), fl(['c'], 1.5, 'view')] },
    },
    {
      tag: 'EXAMPLE',
      title: 'Export: read the spec, then do the maths',
      body: `Every platform publishes current limits for length, resolution, frame rate, file size and caption format. Read them before you export, because they change. The shapes (9:16 vertical, 16:9 horizontal) were covered in the editing lesson. Here the job is the check.

A quick estimate of file size avoids a failed upload: **size = bitrate × duration ÷ 8**, since there are 8 bits in a byte.`,
      example: {
        label: 'Worked example (illustrative)',
        text: `A 60-second video at 8 megabits per second:\n8 Mbit/s × 60 s = 480 megabits.\n480 ÷ 8 = 60 megabytes.\n\nIf the limit were 50 MB, you would lower the bitrate: 50 × 8 ÷ 60 is about 6.7 Mbit/s at most, so choose 6 Mbit/s and add margin for the audio.`,
      },
      note: { label: 'Pitfall', text: 'Always play the exported file from start to end. Check sound, captions and the last frame, not just the first ten seconds.' },
      state: {
        hl: 'exp',
        calc: ['8 Mbit/s × 60 s = 480 Mbit', '480 ÷ 8 = 60 MB', '50 MB limit: 50 × 8 ÷ 60 ≈ 6.7 Mbit/s'],
        flows: [fl(['c'], 1.5, 'sale'), fl(['d'], 1.5, 'sale')],
      },
      metrics: { size: '60 MB' },
    },
  ],
}

/* ---------- 3. brief and creative concept ---------- */

const brief: Lesson = {
  slug: 'brief-and-creative-concept',
  track: 'big',
  title: 'Brief & Creative Concept',
  minutes: 10,
  level: 'Intermediate',
  hook: 'Big shoots go wrong early: a vague brief, then an idea nobody can afford. Fix both on paper first.',
  learn: [
    { text: 'Why a written brief saves money', step: 1 },
    { text: 'What a sharp brief contains', step: 2 },
    { text: 'How to state a concept in one sentence', step: 3 },
    { text: 'How to score ideas against the brief', step: 4 },
    { text: 'How to pitch and get sign-off', step: 5 },
  ],
  metrics: [
    { id: 'a', label: 'Concept A', icon: 'Target' },
    { id: 'b', label: 'Concept B', icon: 'Star' },
    { id: 'c', label: 'Concept C', icon: 'Scale' },
  ],
  scene: conceptScene,
  cheat: [
    'Brief: goal, audience, one message, tone, must-haves, budget, deadline.',
    'Concept in one sentence: for whom, what idea, what proof.',
    'Score ideas against weighted criteria taken from the brief.',
    'Get the chosen idea and budget approved in writing before you plan.',
  ],
  steps: [
    {
      tag: 'PROBLEM',
      title: 'Without a brief everyone is guessing',
      body: `On a small shoot one person holds the whole idea in their head. On a big shoot there are a client, a producer, a director, a crew and sometimes an agency. If the goal is not written down, each of them pictures a different video, and you find out on the shoot day, when changes cost the most.

A **brief** is a short document that says what the video must achieve and what limits it must respect. A **creative concept** is the idea that answers it.`,
      example: {
        label: 'Example (illustrative)',
        text: `A bike shop asks for "a cool video about us". The owner pictures a funny ad, the editor pictures a documentary, and the budget fits neither. One page of questions at the start would have shown the gap.`,
      },
      state: { hl: 'brief', flows: [fl(['l1'], 1.2, 'msg'), fl(['l2'], 1.2, 'msg'), fl(['l3'], 1.2, 'msg')] },
    },
    {
      tag: 'TECHNIQUE',
      title: 'Write a brief that can say no',
      body: `A useful brief is short, usually one page, and specific enough to reject ideas. Include:

- **Goal:** what should change after people watch (a booking, a sign-up, a recognised name).
- **Audience:** one clear group, described by situation, not only by age.
- **Key message:** one sentence, not three.
- **Tone and references:** two or three examples of videos you like and why.
- **Must-haves:** logo, legal lines, locations, people who must appear.
- **Budget and deadline:** real numbers, including what is fixed.
- **Deliverables:** lengths and formats, for example one 45-second film and two cut-downs.`,
      example: {
        label: 'Before and after',
        text: `Before: "Make a video that shows how great our shop is."\n\nAfter: "Get 20 new repair bookings a month from commuters aged 25 to 45. One message: repairs done in 24 hours. Warm, funny, real staff. Budget $5,000, delivery in six weeks. One 45-second film plus two 15-second cut-downs."`,
      },
      note: { label: 'Key idea', text: 'A brief that cannot reject any idea is not yet a brief.' },
      state: { hl: 'brief', flows: [fl(['l1'], 1.2, 'msg')] },
    },
    {
      tag: 'TECHNIQUE',
      title: 'State the concept in one sentence',
      body: `A concept is not a list of shots. It is one idea you can say in a breath. A useful pattern: **for [audience], [the idea], shown through [the proof or device]**.

Develop at least three different concepts at a different level of ambition, for example one safe, one middle, one bold. A single idea is not a choice, it is a decision made too early.`,
      example: {
        label: 'Three concepts (illustrative)',
        text: `A, "Behind the counter": for commuters, meet the people who fix bikes, shown through one real morning at the shop.\nB, "One bike, one day": for commuters, a bike arrives broken at 8:00 and leaves fixed, shown as a timed story.\nC, "The bike chase": a stunt chase through the city. Exciting, but it needs permits, extra crew and a stunt budget.`,
      },
      state: { hl: 'cb', flows: [fl(['l1'], 1.2, 'lead'), fl(['l2'], 1.2, 'lead'), fl(['l3'], 1.2, 'lead')] },
    },
    {
      tag: 'EXAMPLE',
      title: 'Score the ideas against the brief',
      body: `When opinions differ, score each concept against criteria taken from the brief, and weight the criteria by importance. The scores do not decide for you, but they make the discussion about reasons.`,
      example: {
        label: 'Worked example (illustrative)',
        text: `Weights: audience fit 40%, budget fit 30%, originality 30%. Scores out of 5.\n\nA: 4, 5, 2 → 0.4×4 + 0.3×5 + 0.3×2 = 1.6 + 1.5 + 0.6 = 3.7\nB: 5, 3, 4 → 2.0 + 0.9 + 1.2 = 4.1\nC: 3, 2, 5 → 1.2 + 0.6 + 1.5 = 3.3\n\nB wins on balance. C is the most original, but it fails on budget.`,
      },
      note: { label: 'Pitfall', text: 'Do not hide a strong gut feeling inside the numbers. If the result feels wrong, find out which weight or score you disagree with.' },
      state: {
        hl: 'cb',
        calc: ['A: 1.6 + 1.5 + 0.6 = 3.7', 'B: 2.0 + 0.9 + 1.2 = 4.1', 'C: 1.2 + 0.6 + 1.5 = 3.3'],
        labels: { ca: 'score 3.7', cb: 'score 4.1', cc: 'score 3.3' },
        meters: { ca: 0.74, cb: 0.82, cc: 0.66 },
      },
      metrics: { a: '3.7', b: '4.1', c: '3.3' },
    },
    {
      tag: 'PITFALL',
      title: 'Pitch it on one page and get sign-off',
      body: `Present the chosen concept as a short **treatment**: the idea in one sentence, the look and tone with two or three references, a rough shot outline, who appears, and a first cost estimate. Then ask for approval in writing: an email reply is enough for a small job, a signed document for a large one.

The usual pitfall is **scope creep**: new requests arriving after approval, each one small, together enough to double the shoot. Keep the approved brief and treatment as the reference, and price every change against them.`,
      note: { label: 'Try it', text: 'Write the one-sentence concept for your next project. Then list the first thing in the idea that the budget cannot pay for.' },
      state: { hl: 'pick', callout: { node: 'pick', text: 'Approved in writing' }, flows: [fl(['l5'], 1.5, 'sale')] },
    },
  ],
}

/* ---------- 4. scheduling a multi-day shoot ---------- */

const schedule: Lesson = {
  slug: 'scheduling-a-multi-day-shoot',
  track: 'big',
  title: 'Scheduling a Multi-day Shoot',
  minutes: 11,
  level: 'Intermediate',
  hook: 'A schedule is a plan for time and energy. Count setups, moves, meals and rest before you promise a number of days.',
  learn: [
    { text: 'Why a schedule is built from time per setup', step: 1 },
    { text: 'How to count setups in one day', step: 2 },
    { text: 'What a company move costs', step: 3 },
    { text: 'How to order scenes across days', step: 4 },
    { text: 'How meals and turnaround limit the plan', step: 5 },
  ],
  metrics: [
    { id: 'per', label: 'Setups per day', icon: 'Camera' },
    { id: 'tot', label: 'Setups planned', icon: 'ClipboardList' },
    { id: 'days', label: 'Days', icon: 'Clock' },
  ],
  scene: multiDayScene,
  cheat: [
    'Usable time = day length − arrival − meal − wrap.',
    'Setups per day = usable minutes ÷ average minutes per setup, rounded down.',
    'A company move can take an hour or more, so a move day holds fewer setups.',
    'Check meal timing and turnaround against local rules and agreements.',
  ],
  steps: [
    {
      tag: 'PROBLEM',
      title: 'Days are limited by setups, not by pages',
      body: `A page of script can take ten minutes or four hours. What fills the day is the number of **setups**: each new camera position, lens or lighting arrangement needs time to build, rehearse and shoot.

So a schedule starts from the shot list. Count the setups, estimate the time each needs, then fit them into days. The worst mistake is to promise a number of days before you have done this count.`,
      example: {
        label: 'Example (illustrative)',
        text: `A shot list has 16 setups: 8 in a studio and 8 at a location. How many days is that? You cannot answer until you know how many setups fit in one day, and what moving between places costs.`,
      },
      state: { hl: 'd1', counts: true, unit: 1, flows: [fl(['a'], 2, 'view', [0.9])] },
      metrics: { tot: '16' },
    },
    {
      tag: 'EXAMPLE',
      title: 'Count the setups in one day',
      body: `Take the length of the day and remove what is not shooting: arrival and camera prep, the meal break, and the wrap at the end. What is left, divided by the average time per setup, gives the number of setups. Round down, not up.`,
      example: {
        label: 'Worked example (illustrative)',
        text: `Call 8:00, wrap 18:00: a 10-hour day.\nMinus 30 min arrival and camera prep, 60 min meal, 30 min wrap.\n10 h − 0.5 − 1 − 0.5 = 8 hours = 480 minutes.\nAverage setup (light, rehearse, shoot): 80 minutes.\n480 ÷ 80 = 6 setups.`,
      },
      note: { label: 'Key idea', text: 'Use your own past average time per setup. A fast crew with a simple look may do 40 minutes, a complex lighting plan may take two hours.' },
      state: {
        hl: 'd1',
        calc: ['10 h − 0.5 − 1 − 0.5 = 8 h', '8 h = 480 min', '480 ÷ 80 = 6 setups'],
        flows: [fl(['a'], 2, 'sale')],
      },
      metrics: { per: '6', tot: '16' },
    },
    {
      tag: 'EXAMPLE',
      title: 'A company move eats a slice of the day',
      body: `A **company move** is when the whole crew and kit pack up, travel and set up somewhere else. Count the packing, the travel and the unpack as lost shooting time, usually at least an hour.

Fit it into the plan: put the move on the day where you lose the least, and give that day fewer setups.`,
      example: {
        label: 'Worked example (illustrative)',
        text: `Day 2 includes a 60-minute move.\n480 − 60 = 420 minutes.\n420 ÷ 80 = 5.25, so round down to 5 setups.\n\nPlan: Day 1 studio 6, Day 2 move day 5, Day 3 location 6.\n6 + 5 + 6 = 17 setups of capacity for 16 planned: one spare setup as a buffer.`,
      },
      state: {
        hl: 'move',
        calc: ['480 − 60 = 420 min', '420 ÷ 80 = 5.25 → 5 setups', '6 + 5 + 6 = 17 ≥ 16 planned'],
        flows: [fl(['a'], 1.5, 'cash'), fl(['b'], 1.5, 'cash')],
      },
      metrics: { per: '5', tot: '16', days: '3' },
    },
    {
      tag: 'TECHNIQUE',
      title: 'Order the scenes across the days',
      body: `Once you know the capacity, decide what goes where.

- Group by **location**, so the crew moves as little as possible.
- Group by **cast**, so people are not booked for days they barely use.
- Match **light**: scenes that need daylight go in the daytime hours; night scenes go together, late.
- Put the hardest and most important shots early in the day and early in the shoot, when everyone is fresh.
- Put flexible shots last, and keep a **cover set**, an indoor option for outdoor scenes if the weather changes.
- Leave the spare setup from the calculation unscheduled rather than filling it.`,
      state: { hl: 'd2', flows: [fl(['b'], 1.5, 'msg'), fl(['c'], 1.5, 'msg')] },
    },
    {
      tag: 'PITFALL',
      title: 'Meals and turnaround are hard limits',
      body: `Tired crews make mistakes and get hurt. Two limits shape any multi-day schedule: how long before a meal break, and how much rest before the next call. Rules and agreements differ by country, union and contract, so check the ones that apply to you. The numbers below are only an example.

Check each wrap time against the next day's call before you lock the plan.`,
      example: {
        label: 'Worked example (illustrative)',
        text: `Meal: with a call at 8:00 and a rule of a meal within 6 hours, lunch must start by 14:00. Plan it for 12:30 to leave room for a late scene.\n\nTurnaround: a night scene wraps at 22:00 and the next call is 7:00.\n22:00 to 7:00 = 9 hours of rest. With a 10-hour minimum, that breaks the rule.\nFix: move the call to 22:00 + 10 h = 8:00.`,
      },
      note: { label: 'Try it', text: 'Write the wrap time and the next call for each day of your plan, and subtract. Mark any gap under your rest limit.' },
      state: {
        hl: 'rest',
        calc: ['22:00 to 7:00 = 9 h rest', 'minimum 10 h: too short', '22:00 + 10 h = 8:00 new call'],
        callout: { node: 'rest', text: 'Check the rest gap' },
        flows: [fl(['c'], 1.5, 'msg'), fl(['d'], 1.5, 'msg')],
      },
      metrics: { per: '5', tot: '16', days: '3' },
    },
  ],
}

/* ---------- 5. casting and releases ---------- */

const casting: Lesson = {
  slug: 'casting-and-releases',
  track: 'big',
  title: 'Casting & Releases',
  minutes: 10,
  level: 'Intermediate',
  hook: 'Find the right people, then get their permission in writing before you film. Footage you cannot clear is footage you cannot use.',
  learn: [
    { text: 'Why a clear role profile saves time', step: 1 },
    { text: 'How to run casting with self-tapes', step: 2 },
    { text: 'What a release must say', step: 3 },
    { text: 'What changes for minors and public places', step: 4 },
    { text: 'How usage terms affect the fee', step: 5 },
  ],
  metrics: [
    { id: 'apps', label: 'Applicants', icon: 'Users' },
    { id: 'short', label: 'Shortlisted', icon: 'UserCheck' },
    { id: 'fee', label: 'Fees', icon: 'DollarSign' },
  ],
  scene: castScene,
  cheat: [
    'Write the role profile first: age range, look, skills, availability, fee.',
    'A release is written consent, signed before filming, with clear usage terms.',
    'Usage terms: where, for how long, in which media.',
    'Minors need a parent or guardian to consent. Rules differ by country, so check local law.',
  ],
  steps: [
    {
      tag: 'PROBLEM',
      title: 'Great footage you cannot clear is wasted',
      body: `Anyone recognisable in your video, paid or not, is giving you something: their face, voice and time. If you use it without agreement you can face complaints, takedowns or legal claims, and a finished video may have to be pulled or re-shot.

So casting has two jobs: **find the right person** and **record what they agreed to**. Do both before the shoot day.

This lesson is general guidance, not legal advice. Rules differ by country and by type of use. Check local law and use a template from a professional.`,
      example: {
        label: 'Example (illustrative)',
        text: `A shop shoots a customer testimonial with no paperwork, and the customer later asks for it to be removed. The shop has paid for the shoot and the edit, and has nothing in writing to say it can keep the video online.`,
      },
      state: { hl: 'role', counts: true, unit: 1, flows: [fl(['a'], 2, 'lead', [0.8])] },
    },
    {
      tag: 'TECHNIQUE',
      title: 'Cast from a profile, with self-tapes',
      body: `Write a **role profile** before you look at anyone: what the person does on screen, age range if it matters, skills (rides a bike, speaks to camera), availability on your dates, and the fee. Share it widely and ask for a short **self-tape**: a phone video of a simple task or a few lines.

Self-tapes let you review at your own pace and compare people fairly. Shortlist, then hold short callbacks for chemistry, for example with the other person in the scene.`,
      example: {
        label: 'Worked example (illustrative)',
        text: `24 applicants send self-tapes. Reviewing each takes about 4 minutes: 24 × 4 = 96 minutes.\nShortlist 25%: 24 × 25% = 6 people.\nCallbacks of 15 minutes: 6 × 15 = 90 minutes.\n\nAbout three hours of work, spread over two sessions.`,
      },
      note: { label: 'Try it', text: 'Ask every applicant to do the same short task in their self-tape, so you compare like with like.' },
      state: {
        hl: 'tape',
        calc: ['24 × 4 min = 96 min', '24 × 25% = 6 shortlisted', '6 × 15 min = 90 min'],
        flows: [fl(['a'], 2, 'lead', [0.5]), fl(['b'], 1.5, 'lead')],
      },
      metrics: { apps: '24', short: '6' },
    },
    {
      tag: 'BEFORE/AFTER',
      title: 'A release is written consent with clear terms',
      body: `A **release** is a signed document in which a person agrees to be filmed and says how the footage may be used. Get it signed before filming, keep a copy for them and one for you, and use a template from a professional adapted to your country.

A good release names the people involved, the project, the fee if any, and three usage terms: **where** the video will appear, **how long** it can be used, and **in which media** (online, broadcast, print, events).`,
      example: {
        label: 'Before and after',
        text: `Before: a text message saying "ok, you can use the video".\n\nAfter: a signed release that states the person's name and contact details, the project title, the fee of $200, and that the video may be used on the company website and social channels for 12 months from the first publication. It is signed, dated, and a copy is filed with the project.`,
      },
      note: { label: 'Pitfall', text: 'A vague message is not a release. If the terms are not written, you are relying on memory later, when it matters most.' },
      state: { hl: 'release', flows: [fl(['c'], 1.5, 'msg'), fl(['d'], 1.5, 'sale')] },
    },
    {
      tag: 'CASE',
      title: 'Minors, crowds and everything else in the frame',
      body: `Some situations need more care. Rules differ by country, so check local law and ask the relevant authority or a professional when unsure.

- **Minors:** a parent or legal guardian must give consent, and there are often extra rules on working hours, breaks, permits and supervision.
- **Crowds and public places:** a person who is clearly the subject usually needs a release. Many places expect notices where filming is under way. Check what applies where you shoot.
- **Background people:** collect releases from anyone who is recognisable and important to the shot.
- **Property, logos and music:** a private location needs the owner's permission, and branded items and music have their own rights.
- **Staff and friends:** being unpaid does not remove the need for written consent.`,
      example: {
        label: 'Worked example (illustrative)',
        text: `Five people appear: 1 lead and 4 customers in the background. 5 releases are needed. One customer is 15, so that release is signed by a parent or guardian, who also agrees to the shoot times.\n\nKeep a release log: name, role, date signed, usage term, expiry. Five rows, one check before wrap: 5 of 5 signed.`,
      },
      state: { hl: 'release', callout: { node: 'release', text: 'Guardian signs for minors' }, flows: [fl(['c'], 1.5, 'msg')] },
    },
    {
      tag: 'EXAMPLE',
      title: 'Usage terms change the fee',
      body: `The longer, wider and more media a video is used in, the more the person is usually paid, because you are using more of their image. Agree the terms in the offer, and price extensions up front. It is easier to buy 24 months now than to track people down later.`,
      example: {
        label: 'Worked example (illustrative fees)',
        text: `Offer: $200 per person, use online for 12 months.\n2 people × $200 = $400.\n\nLater you want 24 months. The agreed extension is +50%: $200 × 1.5 = $300 each.\n2 × $300 = $600 in total, an extra $200.\n\nPut a reminder in the calendar one month before the end of each term, so footage is taken down or renewed on time.`,
      },
      note: { label: 'Key idea', text: 'Rights have an end date. Track it like a deadline.' },
      state: {
        hl: 'offer',
        calc: ['2 × $200 = $400 (12 months)', '$200 × 150% = $300 each', '2 × $300 = $600 (24 months)'],
        flows: [fl(['b'], 1.5, 'cash'), fl(['c'], 1.5, 'cash')],
      },
      metrics: { fee: '$600' },
    },
  ],
}

export const lessonsE: Lesson[] = [nonActors, captions, brief, schedule, casting]
