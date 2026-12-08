# React + Vite

## HSK exercise development

Run `npm ci`, then `npm run dev`. Use `npm run build`, `npm test`, and
`npm run lint` to check changes.

HSK 1 exercise pages read `exercises.md` from the existing HSK-MEDIA repository:

- `### Multiple Choice`: numbered prompts and lettered options; exactly one `✓`
  or `✔` marks the correct answer. Answer markers stay hidden until submission.
- `### Fill in the Blanks`: numbered prompts followed by `→ answer`.
  Answers use Chinese characters; surrounding whitespace, punctuation, and
  full-width forms are normalized. Open responses (`[...]`) and answers carrying
  `reorder:` editorial notes require teacher review and do not count in the score.
- `### Flashcards`: a `Front | Back` table. Learners can flip, navigate, mark
  learned, undo, and restart. Learned marks last for the current practice session;
  they are not saved across page reloads or exercise changes.

Quizzes require every question to be answered before checking. Answers lock after
submission and can be cleared with Try again. Changing lesson or exercise starts
a fresh session. Fetch failures display a Retry button.

Listen & Fill remains unavailable until real lesson recordings and listening
content are provided. This change does not add audio, authentication, HSK 2–6
content, or persistent learner progress.

## Language and layout

The Writing Worksheet serves Hanzi Writer stroke data from the app's own
`/strokes/` assets, with the jsDelivr copy as a network fallback. The build
copies the JSON files from `hanzi-writer-data` and its `ARPHICPL.TXT` license
into `dist/strokes/`. A failed request can be retried on the next preview.

Writing Worksheet's two optional character-note buttons load the unmodified
`public/hanzi-dictionary/dictionary.txt.gz` (the losslessly compressed original
dictionary) from [Make Me a Hanzi](https://github.com/skishore/makemeahanzi)
only when selected. Its `COPYING` and `LGPL` notices are distributed alongside
the dataset (LGPL-3.0-or-later). Notes identify each distinct character's
dictionary radical, visible IDS components, and the source's formation
classification when available. Missing etymology is shown as missing; the
notes must not be mistaken for a verified chronology of ancient glyphs.
Enabled notes appear as separate A4 pages in both the preview and the PDF,
with the same four distinct characters per notes page.
The worksheet offers English and Vietnamese meaning suggestions for 173 HSK 1
words from the existing HSK-MEDIA vocabulary and app translations. Suggestions
stay in input placeholders; only meanings actually entered by the user appear
beside the pinyin in the A4 preview and PDF. Empty fields print nothing and
three characters with two rows each fit per A4 page. Each row has five 30.5 mm grids:
the first row has one model, one tracing guide, and three blank grids; the
additional rows have five blank grids. Users may choose one to four rows per
character; A4 pagination adjusts automatically, and the default remains two.
The editing controls stay visible beside the scrolling preview on desktop.
The input has no character cap. For longer worksheets, the preview reveals six
A4 pages at a time, while the downloaded PDF always contains every page.
Character notes can instead be placed below the writing practice on the
same sheet (up to two notes in columns below the writing), in which case they appear there in both
preview and PDF. A full three-character practice page puts its notes on the next A4 page.
Notes have a separate English/Vietnamese explanation choice
and show pinyin for each character and its dictionary radical. The meaning
labels use the pinyin typeface, with glyph fallback for unsupported Vietnamese
letters. In inline-note mode the first three characters of a sentence remain
together even when the sentence heading takes extra space.

The header offers English–Chinese (default) and Vietnamese–Chinese. Click the
language buttons or press **Alt + L** to switch. The choice is saved locally in
`hsk-language`; if browser storage is blocked, switching still works for the
current session. The shortcut is ignored while typing in a form field.

Interface labels, lesson metadata, and the existing English explanations use
Vietnamese display translations in `src/i18n/vi.js` and `vi-content.js`. Chinese
examples, pinyin, source Markdown, and answer keys stay intact. When adding new
English media phrases, add their Vietnamese translations there as well.

Changing language preserves the active route and exercise answers. Page headings
use smaller shared font sizes. Exercise type cards grow to fit their labels,
with four columns on desktop and two on narrow screens.

Practice Tests is a placeholder for teacher-provided tests. It intentionally does
not fetch or display the Exercises material.

## Unit 1 vocabulary pilot

Only `/hsk/1/lesson-1/vocabulary` adds Word list / Flashcards study tabs. The
existing media table remains the source of words, pinyin, English meanings, and
Chinese example sentences. The image column is reserved for teacher-provided
images; the previous illustrations and assets have been removed.

The front of each card shows only the Chinese word. A 650 ms 3D rotation reveals
the current language's meaning, pinyin, and the example sentence on the reverse.
The inactive face is hidden from assistive technology. Reduced-motion settings
disable the rotation. A language switch keeps the current card and face.
Next/Previous return directly to the Chinese face of the next card; Enter/Space
flip the focused card, and Left/Right navigate it.

Other lessons continue to use the existing Markdown renderer. Unit 1 example
sentence translations are in `src/data/unit1ExampleMeanings.js`.

## Grammar topic cards

Grammar pages pass `groupTopics` to the Markdown renderer. Each `###` heading
starts a separate card containing its explanation, structures, examples, lists,
and tables. `####` subheadings remain inside their current topic; `#` and `##`
headings remain outside the cards. Vocabulary pages keep their existing layout.

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and Oxlint's TypeScript related rules in your project.
