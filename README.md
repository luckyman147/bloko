# Bloko

Learn marketing, selling, persuasion and video production by watching animated diagrams move.
An independent project: structure inspired by interactive step-by-step explainers; all code, copy, art and palette are original.

## Run
```
npm install
npm run dev      # http://127.0.0.1:5173
npm run build    # type-check + production build into dist/
```

## Structure
- `src/engine/stage.ts` – the SVG scene engine (one rAF loop, eased node state, packets that travel along link paths, per-link survival probability, burst effects).
- `src/content/` – all content as data: `scenes.ts` (diagrams), `lessons.ts` (steps, examples, metrics), `tracks.ts` (full curriculum outline), `practice.ts`, `blueprints.ts`.
- `src/pages/` – Learn (lesson), Practice, Blueprints, Home + Cheatsheets.
- Progress and theme are stored in `localStorage` (`mdt:*`); no backend.

## Add a lesson
1. Add a scene to `scenes.ts` (or reuse one).
2. Add a `Lesson` to `lessons.ts` (each step: tag, title, body, example, note, `state`, optional `metrics`).
3. Put its `slug` on the matching entry in `tracks.ts`.

Status: 6 lessons, 4 practice exercises, 2 blueprints built. The other ~66 lessons in `tracks.ts` are planned.
