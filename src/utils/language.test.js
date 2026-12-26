import test from "node:test";
import assert from "node:assert/strict";
import { translateText } from "../i18n/translate.js";

test("English is the default and leaves source text unchanged", () => {
  assert.equal(translateText("Lessons"), "Lessons");
  assert.equal(translateText("Lessons", "en"), "Lessons");
});

test("Vietnamese translates interface phrases and keeps Chinese intact", () => {
  assert.equal(translateText("Lessons", "vi"), "Bài học");
  assert.equal(translateText("课程列表 Lessons", "vi"), "课程列表 Bài học");
  assert.equal(translateText(" Coming Soon", "vi"), " Sắp ra mắt");
});
