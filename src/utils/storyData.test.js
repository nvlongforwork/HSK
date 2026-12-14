import test from "node:test";
import assert from "node:assert/strict";
import { validateCatalog, validateStory, storySpeechText, storySpeechSegments } from "../story/storyData.js";

test("story catalog only accepts matching level paths and distinct IDs", () => {
  const entry = { id: "first-story", level: 2, title: "小故事", file: "hsk2/first-story.json" };
  assert.deepEqual(validateCatalog([entry]), [entry]);
  assert.throws(() => validateCatalog([entry, entry]), /Duplicate/);
  assert.throws(() => validateCatalog([{ ...entry, file: "../private.json" }]), /Invalid/);
  assert.throws(() => validateCatalog([{ ...entry, file: "hsk1/first-story.json" }]), /Invalid/);
});

test("annotated words require both meanings and keep punctuation in speech", () => {
  const token = { text: "你好", pinyin: "nǐ hǎo", meaning: { vi: "xin chào", en: "hello" } };
  const story = validateStory({ paragraphs: [[token, "！"]] });
  assert.equal(storySpeechText(story.paragraphs[0]), "你好！");
  assert.deepEqual(storySpeechSegments([token, "！", token, "。"]), ["你好！", "你好。"]);
  assert.equal(storySpeechSegments([{ ...token, text: "我".repeat(330) }]).join("").length, 330);
  assert.throws(() => validateStory({ paragraphs: [[{ ...token, meaning: { en: "hello" } }]] }), /meanings/);
});
