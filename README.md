# HSK 1 — Interactive lessons (新HSK教程 1)

Slide-style interactive lessons for teaching and self-study, one per textbook lesson.
Each lesson builds into **one self-contained HTML file** (styles, scripts, pictures and the
textbook audio inlined), so it opens offline in Chrome or Edge by double-clicking.

- Ready to use: [`releases/hsk1-01.html`](releases/hsk1-01.html) — Lesson 1 «AI小语，你好！»
- Hosted site: `npm run build` writes `dist/` (home page + lessons) for Vercel.

## Features (every lesson)

20 activities / 60 minutes · Back / Next and arrow keys · progress bar · countdown timer per
activity · full screen · EN / VI switch that keeps answers and timers · textbook recordings for
dialogues, words and tones · Audio Settings (volume, sound effects, slow audio, zh-CN voice for
extra phrases, with a warning instead of a non-Chinese fallback) · right/wrong effects ·
Teacher Guide in Vietnamese with timing, steps, model classroom phrases and answers.

## Layout

```
engine/            lesson engine shared by all lessons (template, CSS, JS)
lessons/hsk1-01/   lesson.js (content), img/, audio/ (clips), source-audio/ (textbook tracks),
                   audio-clips.json (where each clip is cut from)
assets/illustrations/  picture library for later lessons
scripts/build.mjs  builds releases/ and dist/; fails if a lesson names a missing file
scripts/cut-audio.mjs  cuts clips: npm run audio -- hsk1-01
tests/             content checks (timing, answers, assets, EN/VI)
```

## Commands

```bash
npm run audio -- hsk1-01   # re-cut clips after editing audio-clips.json (needs ffmpeg)
npm run build              # build releases/ and dist/
npm test                   # check lesson content
```
