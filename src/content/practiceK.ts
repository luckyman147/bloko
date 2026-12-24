import type { Exercise } from './practice'
import type { StageState } from '../types'
import { fl } from './scenes'
import { lessonBySlug } from './lessons'

/** Practice problems for framing, lighting, crew and scene preparation. All numbers and rates are made-up examples. */

const shotBase: StageState = { hl: 'wide', flows: [fl(['a', 'b', 'c', 'd'], 1.4, 'view')] }
const lightBase: StageState = { hl: 'subj', flows: [fl(['a'], 1.4, 'lead'), fl(['d'], 1, 'view')] }
const crewBase: StageState = { hl: 'prod', flows: [fl(['a', 'b'], 1.2, 'cash')] }
const prepBase: StageState = { hl: 'lists', flows: [fl(['a', 'b', 'c'], 1.2, 'msg', [1, 1, 1])] }

export const practiceK: Exercise[] = [
  {
    id: 'shot-count-schedule',
    group: 'Do the math',
    title: 'How long will the shot list take?',
    teaser: '4 scenes, 4 shot types each, about 25 minutes a setup. Is it a half day?',
    lesson: 'framing-and-shot-types',
    lessonTitle: lessonBySlug('framing-and-shot-types')!.title,
    minutes: 3,
    level: 'Beginner',
    scene: lessonBySlug('framing-and-shot-types')!.scene,
    metricLabels: { shots: 'Shots planned', time: 'Shooting time' },
    start: { state: shotBase, metrics: { shots: '?', time: '?' } },
    situation:
      'A small product film has 4 scenes. You plan to cover each scene with a wide, a medium, a close-up and an insert. Each setup takes about 25 minutes. A teammate says "that is a half day, 4 hours, easy".',
    question: 'How many shots is that, and how long will shooting take?',
    options: [
      {
        text: '16 shots, 400 minutes: about 6 hours 40 minutes of shooting',
        verdict: 'best',
        state: { hl: 'ins', calc: ['4 × 4 = 16 shots', '16 × 25 min = 400 min', '400 ÷ 60 = 6 h 40 min'], flows: [fl(['a', 'b', 'c', 'd'], 1.6, 'view')] },
        result: 'Each scene has 4 shots, so 4 × 4 = 16. Each shot is a setup of 25 minutes, so 16 × 25 = 400 minutes, which is 6 hours 40 minutes. That is a full day, not a half day, so trim the list or book more time.',
        metrics: { shots: '16', time: '6 h 40 min' },
      },
      {
        text: '12 shots, 300 minutes: skip the inserts, they are extra',
        verdict: 'ok',
        state: { hl: 'close', calc: ['4 × 3 = 12 shots', '12 × 25 min = 300 min = 5 h'], flows: [fl(['a', 'b', 'c'], 1.4, 'view', [1, 1, 0.8])] },
        result: 'The arithmetic is right for 12 shots (300 minutes, 5 hours). But inserts are cheap and they turn a claim into proof, so dropping all of them first is a poor trade. Decide what to cut on purpose, not by miscounting.',
        metrics: { shots: '12', time: '5 h' },
      },
      {
        text: '16 shots, 400 minutes: about 4 hours, so it fits the half day',
        verdict: 'bad',
        state: { hl: 'wide', calc: ['400 min ÷ 60 = 6.7 h', 'Not 4 h'] },
        result: 'The shot count is right but the unit conversion is not. 400 minutes ÷ 60 is about 6.7 hours, not 4. Planning for 4 hours leaves you with two and a half hours of shots undone at the end of the day.',
        metrics: { shots: '16', time: '4 h' },
      },
      {
        text: '4 shots, 100 minutes: one setup per scene',
        verdict: 'bad',
        state: { hl: 'cam', calc: ['4 scenes × 25 min = 100 min', 'But each scene has 4 setups'] },
        result: 'A setup is one camera position and size, not one scene. Each scene needs 4 setups, so you have to count shots, not scenes. 4 × 25 = 100 minutes covers only a quarter of the plan.',
        metrics: { shots: '4', time: '1 h 40 min' },
      },
    ],
    takeaway: 'Count shots, not scenes: shots × minutes per setup = shooting time.',
  },
  {
    id: 'light-window-behind',
    group: 'Spot the weak point',
    title: 'Why does her face look dark and orange?',
    teaser: 'An interview in front of a bright window, with the room lights on. Find the problem.',
    lesson: 'lighting-basics',
    lessonTitle: lessonBySlug('lighting-basics')!.title,
    minutes: 3,
    level: 'Beginner',
    scene: lessonBySlug('lighting-basics')!.scene,
    metricLabels: { ratio: 'Key to fill' },
    start: { state: lightBase, metrics: { ratio: '?' } },
    situation:
      'You film an interview at 2 pm. The speaker sits with her back to a large window, and the ceiling bulbs (about 2700 K) are on while the window gives daylight (about 5600 K). On camera she is a dark shape with a bright background, and the little light on her face looks orange.',
    question: 'What is the main fix?',
    options: [
      {
        text: 'Turn her to face the window so it is the key, switch off the bulbs, and use a white card on the other side as fill',
        verdict: 'best',
        state: {
          show: ['key', 'fill', 'subj', 'cam'],
          hl: 'key',
          callout: { node: 'subj', text: 'face the window' },
          calc: ['Window = key', 'Card = fill, about half the key', 'Key : fill = 2 : 1'],
          flows: [fl(['a'], 1.4, 'lead'), fl(['b'], 0.8, 'msg'), fl(['d'], 1, 'view')],
        },
        result: 'A window behind her makes the camera expose for the window, so her face goes dark. Facing the window makes it a soft, large key. Turning off the bulbs ends the mix of 2700 K and 5600 K, and a white card gives a gentle 2:1 fill.',
        metrics: { ratio: '2:1' },
      },
      {
        text: 'Keep her position and add a bright lamp pointed at her face',
        verdict: 'ok',
        state: { hl: 'key', calc: ['Lamp 3200 K vs window 5600 K', 'Mixed colours, hard shadows'], flows: [fl(['a'], 1.4, 'lead', [0.6]), fl(['d'], 1, 'view', [0.7])] },
        result: 'More light on her face does help with the dark shape. But a small lamp is a hard source, and its warm colour still fights the cool daylight. Moving her to face the window solves both problems for free.',
        metrics: { ratio: '?' },
      },
      {
        text: 'Brighten the picture in editing',
        verdict: 'bad',
        state: { hl: 'subj', calc: ['Underexposed face has little detail', 'Lifting it adds noise'], flows: [fl(['d'], 1, 'view', [0.4])] },
        result: 'A face recorded as a silhouette has almost no detail to recover, and lifting it brings up noise and still leaves the colour clash. Fix the light on set, where it costs minutes.',
        metrics: { ratio: '?' },
      },
      {
        text: 'Close the curtains and film in the dark with only the ceiling bulbs',
        verdict: 'bad',
        state: { hl: 'key', calc: ['Overhead bulbs only', 'Shadows under eyes, flat and warm'], flows: [fl(['a'], 1, 'lead', [0.5]), fl(['d'], 1, 'view', [0.6])] },
        result: 'Light straight from above puts dark shadows in the eye sockets and gives no shape from the side. A large soft window is the best free key light you have, so use it instead of hiding it.',
        metrics: { ratio: '?' },
      },
    ],
    takeaway: 'Face the subject toward the window, match the colour of your lights, and use a card to set the fill.',
  },
  {
    id: 'crew-day-cost',
    group: 'Do the math',
    title: 'Add up the crew bill',
    teaser: 'Five shoot-day roles and 2 editing days. What is the total?',
    lesson: 'crew-roles',
    lessonTitle: lessonBySlug('crew-roles')!.title,
    minutes: 3,
    level: 'Intermediate',
    scene: lessonBySlug('crew-roles')!.scene,
    metricLabels: { crew: 'People', cost: 'Crew cost' },
    start: { state: crewBase, metrics: { crew: '6', cost: '?' } },
    situation:
      'For a one-day shoot you hire a producer at $500, a director at $700, a DP at $650, a gaffer at $350 and a sound mixer at $400, all day rates. The editor works 2 days at $300 a day. These rates are made-up examples.',
    question: 'What is the total crew cost?',
    options: [
      {
        text: '$3,200: $2,600 for the shoot day plus $600 for editing',
        verdict: 'best',
        state: { hl: 'prod', calc: ['500 + 700 + 650 + 350 + 400 = $2,600', '2 editing days × $300 = $600', '$2,600 + $600 = $3,200'], flows: [fl(['a', 'b'], 1.2, 'cash'), fl(['d'], 1, 'cash')] },
        result: 'Shoot day: 500 + 700 + 650 + 350 + 400 = 2,600. Editing: 2 × 300 = 600. Total 2,600 + 600 = 3,200. Remember the editor, because editing days are crew cost too.',
        metrics: { crew: '6', cost: '$3,200' },
      },
      {
        text: '$2,600: the shoot day is the crew cost',
        verdict: 'bad',
        state: { hl: 'ed', calc: ['Shoot day only: $2,600', 'Editor missing: $600'], flows: [fl(['d'], 1, 'cash', [0.4])] },
        result: 'You left out the editor. The editor assembles the story and often changes it more than anyone expects, and 2 days at $300 is another $600. The real total is $3,200.',
        metrics: { crew: '5', cost: '$2,600' },
      },
      {
        text: '$2,900: the editor is counted for 1 day only',
        verdict: 'bad',
        state: { hl: 'ed', calc: ['$2,600 + 1 × $300 = $2,900', 'Should be 2 × $300'], flows: [fl(['d'], 1, 'cash')] },
        result: 'The editor works 2 days, so the editing line is 2 × 300 = 600, not 300. The total is 2,600 + 600 = 3,200, so this bill is $300 short.',
        metrics: { crew: '6', cost: '$2,900' },
      },
      {
        text: '$3,200, and save $400 by having the director record the sound',
        verdict: 'ok',
        state: { hl: 'snd', callout: { node: 'snd', text: 'protect sound' }, calc: ['$3,200 − $400 = $2,800'], flows: [fl(['c'], 1.1, 'msg', [0.5])] },
        result: 'The total is right, and $2,800 would be the new bill. But directing and recording sound at once is the first thing to go wrong, and viewers forgive soft picture more than bad audio. Cut elsewhere first.',
        metrics: { crew: '5', cost: '$2,800' },
      },
    ],
    takeaway: 'Add the shoot-day rates, then multiply the editing days by the editor rate, and add both.',
  },
  {
    id: 'prep-pack-count',
    group: 'Quick check',
    title: 'How many items go in the box?',
    teaser: '17 props, 5 that cannot be missing. What do you pack?',
    lesson: 'preparing-scenes',
    lessonTitle: lessonBySlug('preparing-scenes')!.title,
    minutes: 2,
    level: 'Intermediate',
    scene: lessonBySlug('preparing-scenes')!.scene,
    metricLabels: { items: 'Items to pack' },
    start: { state: prepBase, metrics: { items: '?' } },
    situation:
      'Your scene breakdowns for 4 scenes list 17 props in total. Five of them are critical, meaning a scene cannot work without them: the bottle, the thermometer, the mug, the lid and the cloth.',
    question: 'How many items do you pack?',
    options: [
      {
        text: '22 items: the 17 props plus 1 spare of each of the 5 critical ones',
        verdict: 'best',
        state: { hl: 'shoot', calc: ['17 props + 5 spares = 22 items'], flows: [fl(['a', 'b', 'c', 'd'], 1.4, 'sale')] },
        result: 'Add the props, then one spare for every item the scene cannot work without: 17 + 5 = 22. A missing critical prop on set means a full crew waiting while you look for it.',
        metrics: { items: '22' },
      },
      {
        text: '17 items: the list is the list',
        verdict: 'bad',
        state: { hl: 'lists', calc: ['17 props, 0 spares', 'One broken lid stops the shoot'], flows: [fl(['a', 'b', 'c'], 1.2, 'msg', [1, 1, 0.5])] },
        result: 'The list shows what the scenes need, not what could break or get lost. With no spares, one cracked lid or a lost thermometer holds up the whole crew.',
        metrics: { items: '17' },
      },
      {
        text: '34 items: pack two of everything to be safe',
        verdict: 'bad',
        state: { hl: 'lists', calc: ['17 × 2 = 34 items', '12 of those spares are not critical'], flows: [fl(['a', 'b', 'c'], 1.2, 'msg', [1, 0.8, 0.8])] },
        result: 'Doubling everything covers the risk but costs space, carrying and sorting time, and most of the extra items cannot stop a scene. Spares belong only on the critical ones.',
        metrics: { items: '34' },
      },
      {
        text: '21 items: the 17 props plus 1 spare per scene',
        verdict: 'ok',
        state: { hl: 'shoot', calc: ['17 + 4 scenes = 21 items', 'Spares may not match the critical items'], flows: [fl(['a', 'b', 'c', 'd'], 1.4, 'sale', [1, 1, 1, 0.8])] },
        result: 'Close in count and the instinct is good. But a spare per scene is chosen by scene, not by what would stop the shoot. Choose the spares by asking which items the scene cannot work without, which gives 5 here.',
        metrics: { items: '21' },
      },
    ],
    takeaway: 'Pack the full list plus one spare of every item the scene cannot work without.',
  },
]
