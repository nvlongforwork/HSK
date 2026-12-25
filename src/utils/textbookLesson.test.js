import test from "node:test";
import assert from "node:assert/strict";
import { isOrderCorrect, parseTextbookLesson, pick, resolveClip, shuffle } from "./textbookLesson.js";

const lesson = {
  words: [{ zh: "谢谢", audio: { file: "01-6.mp3", start: 0, end: 1.05 } }],
  properNouns: [{ zh: "王老师", audio: { file: "01-2.mp3", start: 3.35, end: 4.65 } }],
};

test("pick falls back to English and passes plain strings through", () => {
  assert.equal(pick({ en: "hello", vi: "xin chào" }, "vi"), "xin chào");
  assert.equal(pick({ en: "hello" }, "vi"), "hello");
  assert.equal(pick("你好", "vi"), "你好");
  assert.equal(pick(undefined, "en"), "");
});

test("only textbook-format JSON is accepted", () => {
  assert.equal(parseTextbookLesson('{"format":"textbook-v1","lesson":1}').lesson, 1);
  assert.equal(parseTextbookLesson('{"lesson":1}'), null);
  assert.equal(parseTextbookLesson("# markdown"), null);
});

test("word clips resolve to the word's recording, including proper nouns", () => {
  assert.deepEqual(resolveClip({ word: "谢谢" }, lesson), { file: "01-6.mp3", start: 0, end: 1.05 });
  assert.deepEqual(resolveClip({ word: "王老师" }, lesson), { file: "01-2.mp3", start: 3.35, end: 4.65 });
  assert.equal(resolveClip({ word: "没有" }, lesson), null);
  assert.deepEqual(resolveClip({ file: "01-1.mp3", start: 1, end: 2 }, lesson), { file: "01-1.mp3", start: 1, end: 2 });
});

test("sentence order ignores punctuation and accepts alternative orders", () => {
  assert.ok(isOrderCorrect(["老师", "您", "好"], ["老师，您好！"]));
  assert.ok(isOrderCorrect(["你", "好", "王", "老师"], ["王老师，你好！", "你好，王老师！"]));
  assert.ok(!isOrderCorrect(["您", "老师", "好"], ["老师，您好！"]));
});

test("shuffle keeps every item", () => {
  const items = [1, 2, 3, 4, 5];
  assert.deepEqual(shuffle(items).sort(), items);
  assert.deepEqual(items, [1, 2, 3, 4, 5]);
});
