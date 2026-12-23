# Bloko

Learn marketing, selling, persuasion and video production by watching animated 3D diagrams move.
Available in **English, French and Arabic** (Arabic switches the whole layout to right-to-left).

An independent project: the format is inspired by interactive step-by-step explainers; all code, copy, art and palette are original.

## What is inside

- **72 lessons** in 8 courses: Marketing fundamentals, Selling, Online marketing, Persuasion, Promotion, Video scriptwriting, Production and shooting, and Big-project production.
- **54 practice rounds**: pick an answer, watch the board react, win a gold star.
- **2 blueprints**: whole campaigns at four budgets, with a slider.
- **Cheatsheets** and a **Progress** page.
- Progress, stars, theme and language are stored in `localStorage` (`mdt:*`). There is no backend.

## Run

```
npm install
npm run dev      # http://127.0.0.1:5173
npm run build    # type-check + production build into dist/
```

## Structure

- `src/engine/stage.ts`: the SVG scene engine. One animation loop, 3D-looking blocks sized to their text, pipes, packets that hop along them, camera framing of the visible blocks.
- `src/content/`: all course content as data (English). `scenes.ts` (diagrams), `lessons*.ts` (steps, examples, metrics), `tracks.ts` (curriculum), `practice*.ts`, `blueprints.ts`.
- `src/pages/` and `src/components/`: Home, Lesson, Practice, Blueprints, Report, top bar, menu drawer, search palette.
- `src/i18n/`: the translation layer.
  - `ui.en.ts`: every fixed piece of interface text.
  - `map.ts`: walks the course content and passes every string through a function, so extraction and translation use the same keys.
  - `fr.json`, `ar.json`: flat key-to-text dictionaries, loaded only when that language is chosen.
  - `lang.ts`, `content.ts`: the language store and cached localised copies of the content.
- `i18n-work/`: `en.json` (all 5,982 source strings) and `glossary.md` (term choices).
- `tools/`: `extract` (rebuild `en.json`), `chunk.cjs`, `check-chunk.cjs` (validates a translated chunk: keys, numbers, markup, placeholders) and `merge.cjs` (builds `fr.json` and `ar.json`).

## Add a lesson

1. Add a scene to `scenes.ts`, or reuse one.
2. Add a `Lesson` to a `lessons*.ts` file (each step: tag, title, body, example, note, `state`, optional `metrics`) and register it in `lessons.ts`.
3. Put its `slug` on the matching entry in `tracks.ts`.
4. Add practice rounds in a `practice*.ts` file if you like.
5. Translate it (see below).

## Translations

New or changed English text needs new entries in `fr.json` and `ar.json`; missing keys fall back to English.

1. Regenerate the source strings with the extract tool (`tools/extract.ts`, bundled to `tools/extract.cjs`).
2. Split with `node tools/chunk.cjs`, translate each chunk into `i18n-work/out/cNN.fr.json` and `cNN.ar.json` following `i18n-work/glossary.md`.
3. Validate with `node tools/check-chunk.cjs cNN both`, then merge with `node tools/merge.cjs`.

The French and Arabic text has not been reviewed by native speakers yet.

## Design

Maximalist pop-art in four colours: sky blue `#56b8ff`, butter `#ffe27a`, black and white. Fonts: Bowlby One, Shrikhand and Epilogue (Cairo and Lalezar for Arabic).
