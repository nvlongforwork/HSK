import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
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

test("the supplied 20 HSK 1 stories have complete annotations, translations and key-word lists", () => {
  const read = (path) => JSON.parse(readFileSync(new URL(`../../public/story/${path}`, import.meta.url), "utf8"));
  const catalog = validateCatalog(read("index.json"));
  const dictionary = read("hsk1/dictionary.json");
  const officialLevelOne = new Set(JSON.parse(readFileSync(new URL("../data/newHsk2025Level1Words.json", import.meta.url), "utf8")));
  assert.equal(catalog.length, 20);
  assert.equal(Object.keys(dictionary).length, 312);
  assert.equal(officialLevelOne.size, 300);
  assert.ok(Object.entries(dictionary).every(([word, data]) => data.level === (officialLevelOne.has(word) ? 1 : null)));
  const allKeyWords = new Set(catalog.flatMap((entry) => read(entry.file).wordlist));
  assert.deepEqual([...allKeyWords].filter((word) => dictionary[word].level === null).sort(), ["前边", "杯"]);
  for (const entry of catalog) {
    assert.equal(entry.level, 1);
    const story = validateStory(read(entry.file), read(entry.dictionary));
    assert.ok(story.paragraphs.length >= 9, entry.title);
    assert.ok(story.wordlist.length >= 10, entry.title);
    assert.equal(story.translations.vi.length, story.paragraphs.length);
    assert.ok(story.paragraphs.every((paragraph) => storySpeechText(paragraph).length > 0));
    assert.ok(story.paragraphs.every((paragraph) => paragraph.every((token) => typeof token !== "string" || !/\p{Script=Han}/u.test(token))));
  }
});
