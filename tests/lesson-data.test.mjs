import test from "node:test";
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { COURSE, checkReferences, collectAssets, loadLesson } from "../scripts/build-lessons.mjs";

const lessons = COURSE.filter(({ id, ready }) => ready && existsSync(new URL(`../lessons/${id}/lesson.js`, import.meta.url))).map(({ id }) => [id, loadLesson(id)]);
const norm = (s) => s.replace(/[，。！？、,.!?\s]/g, "");

for (const [id, L] of lessons) {
  test(`${id}: 20 activities lasting 60 minutes in total`, () => {
    assert.equal(L.activities.length, 20);
    assert.equal(L.activities.reduce((sum, a) => sum + a.minutes, 0), 60);
  });

  test(`${id}: every picture and recording the lesson names exists`, () => {
    assert.deepEqual(checkReferences(L, collectAssets(id)), []);
  });

  test(`${id}: every activity has EN and VI text and a teacher guide`, () => {
    for (const [i, a] of L.activities.entries()) {
      for (const key of ["title", "kind", "instruction"]) assert.ok(a[key]?.en && a[key]?.vi, `activity ${i + 1} ${key}`);
      assert.ok(a.title.zh, `activity ${i + 1} Chinese title`);
      assert.ok(a.guide?.goal && a.guide?.steps?.length && a.guide?.answers, `activity ${i + 1} guide`);
    }
  });

  test(`${id}: quiz answers point at a real option`, () => {
    for (const a of L.activities.filter((x) => x.type === "quiz")) {
      for (const q of a.questions) {
        assert.ok(Number.isInteger(q.answer) && q.answer >= 0 && q.answer < q.options.length, a.title.en);
        assert.ok(q.prompt?.en && q.prompt?.vi || q.promptZh, `${a.title.en}: prompt`);
      }
    }
  });

  test(`${id}: builder answers are among their choices`, () => {
    for (const a of L.activities.filter((x) => x.type === "builder")) {
      for (const it of a.items) for (const part of ["initial", "final", "tone"]) assert.ok(it.choices[part].includes(it[part]), `${it.zh} ${part}`);
    }
  });

  test(`${id}: sentence-building tokens spell every accepted answer`, () => {
    for (const a of L.activities.filter((x) => x.type === "order")) {
      for (const it of a.items) {
        const letters = norm(it.tokens.join("")).split("").sort().join("");
        for (const ans of it.answers) assert.equal(norm(ans).split("").sort().join(""), letters, ans);
      }
    }
  });

  test(`${id}: sorting cards go to existing boxes and the lab has a correct conclusion`, () => {
    for (const a of L.activities.filter((x) => x.type === "sort")) {
      const bins = new Set(a.bins.map((b) => b.id));
      for (const c of a.cards) assert.ok(bins.has(c.bin), c.id);
    }
    for (const a of L.activities.filter((x) => x.type === "lab")) {
      assert.ok(a.conclude.answer < a.conclude.options.length);
      assert.ok(a.predict.expected < a.predict.options.length);
    }
  });

  test(`${id}: flashcards only use defined words, each with meaning in EN and VI`, () => {
    const ids = new Set(L.words.map((w) => w.id));
    for (const a of L.activities.filter((x) => x.type === "flashcards")) for (const w of a.words) assert.ok(ids.has(w), w);
    for (const w of L.words) assert.ok(w.meaning.en && w.meaning.vi && w.pinyin && w.audio, w.zh);
  });
}
