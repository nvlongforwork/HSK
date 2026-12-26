import test from "node:test";
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { COURSE, checkReferences, collectAssets, crossAssets, loadLesson, strokeAssets } from "../scripts/build-lessons.mjs";

const lessons = COURSE.filter(({ id }) => existsSync(new URL(`../lessons/${id}/lesson.js`, import.meta.url))).map(({ id }) => [id, loadLesson(id)]);
const norm = (s) => s.replace(/[，。！？、,.!?\s]/g, "");
const bi = (o) => Boolean(o?.en && o?.vi);
const KNOWN = new Set(["intro", "people", "builder", "tones", "lab", "reveal", "flashcards", "dialogue", "quiz", "truefalse", "memory", "wordbank", "listenGrid", "strokes", "table", "grammar", "speak", "sort", "pattern", "match", "order", "shadow", "summary"]);

test("at least one lesson is built", () => assert.ok(lessons.length >= 1));

for (const [id, L] of lessons) {
  const of = (type) => L.activities.filter((a) => a.type === type);
  const wordIds = new Set(L.words.map((w) => w.id));
  const choiceOk = (q, where) => {
    assert.ok(Number.isInteger(q.answer) && q.answer >= 0 && q.answer < q.options.length, `${where}: answer index`);
    assert.ok(q.promptZh || bi(q.prompt) || q.context, `${where}: prompt`);
  };

  test(`${id}: timing, activity count and known types`, () => {
    const total = L.activities.reduce((sum, a) => sum + a.minutes, 0);
    if (L.flow === "v2") {
      assert.ok(total >= 60 && total <= 110, `${total} minutes`);
      assert.ok(L.activities.length >= 24 && L.activities.length <= 45, `${L.activities.length} activities`);
    } else {
      assert.equal(total, 60);
      assert.ok(L.activities.length >= 18 && L.activities.length <= 26, `${L.activities.length} activities`);
    }
    for (const a of L.activities) assert.ok(KNOWN.has(a.type), `unknown type ${a.type}`);
    for (const p of new Set(L.activities.map((a) => a.part))) assert.ok(bi(L.parts[p]) && L.parts[p].zh, `part ${p}`);
  });

  test(`${id}: every picture, recording and stroke file exists`, () => {
    assert.deepEqual(checkReferences(L, { ...collectAssets(id), ...strokeAssets(L), ...crossAssets(L) }), []);
  });

  test(`${id}: EN and VI text and a teacher guide for every activity`, () => {
    assert.ok(L.title.zh && L.title.pinyin && bi(L.title));
    for (const [i, a] of L.activities.entries()) {
      for (const key of ["title", "kind", "instruction"]) assert.ok(bi(a[key]), `activity ${i + 1} ${key}`);
      assert.ok(a.title.zh, `activity ${i + 1} Chinese title`);
      assert.ok(a.guide?.goal && a.guide?.steps?.length && a.guide?.answers, `activity ${i + 1} guide`);
    }
    for (const w of L.words) assert.ok(w.zh && w.pinyin && bi(w.meaning) && w.audio && (w.img || w.imgs), `word ${w.zh}`);
  });

  test(`${id}: every exercise has a valid answer`, () => {
    for (const a of of("quiz")) a.questions.forEach((q, i) => choiceOk(q, `${a.title.en} q${i + 1}`));
    for (const a of of("grammar")) (a.checks || []).forEach((q, i) => choiceOk(q, `${a.title.en} check ${i + 1}`));
    for (const a of of("truefalse")) a.items.forEach((it, i) => { assert.equal(typeof it.answer, "boolean", `${a.title.en} ${i + 1}`); assert.ok(it.image || it.zh || it.audio); });
    for (const a of of("builder")) for (const it of a.items) for (const part of ["initial", "final", "tone"]) assert.ok(it.choices[part].includes(it[part]), `${it.zh} ${part}`);
    for (const a of of("order")) for (const it of a.items) {
      const letters = norm(it.tokens.join("")).split("").sort().join("");
      for (const ans of it.answers) assert.equal(norm(ans).split("").sort().join(""), letters, ans);
    }
    for (const a of of("wordbank")) for (const it of a.items) assert.ok(a.bank.some((w) => w.zh === it.answer), `bank lacks ${it.answer}`);
    for (const a of of("sort")) { const bins = new Set(a.bins.map((b) => b.id)); for (const c of a.cards) assert.ok(bins.has(c.bin), c.id); }
    for (const a of of("lab")) { assert.ok(a.conclude.answer < a.conclude.options.length); assert.ok(a.predict.expected < a.predict.options.length); }
    for (const a of of("memory")) assert.ok(a.pairs.length >= 3 && a.pairs.length <= 8);
    for (const a of of("match")) assert.ok(a.pairs.length >= 2);
    for (const a of of("speak")) for (const it of a.items) assert.ok(it.image && it.answer?.zh, a.title.en);
  });

  test(`${id}: redesigned lessons end with a summary, exit ticket and review of earlier lessons`, () => {
    if (L.flow !== "v2") return;
    assert.ok(of("summary").length >= 1, "summary");
    const n = Number(id.slice(-2));
    const review = L.activities.filter((a) => a.review);
    if (n > 1) {
      assert.ok(review.length >= 1, "review of earlier lessons");
      const last = L.activities.slice(-review.length);
      assert.ok(last.every((a) => a.review), "review comes last");
      const refs = JSON.stringify(review);
      const level = id.slice(0, 4);
      assert.ok(new RegExp(`${level}-${String(n - 1).padStart(2, "0")}/`).test(refs), "review uses the previous lesson");
    } else if (!id.startsWith("hsk1-")) {
      assert.ok(review.length >= 1 && /hsk\d-\d\d\//.test(JSON.stringify(review)), "first lesson of a level reviews the level before");
    }
  });

  test(`${id}: word lists only name defined words`, () => {
    for (const a of [...of("flashcards"), ...of("listenGrid")]) for (const w of a.words) if (typeof w === "string") assert.ok(wordIds.has(w), `${a.title.en}: ${w}`);
  });
}
