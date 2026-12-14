import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { displayStoryWord, storiesForShelf, storyShelfFromParam, storyVocabularyLevelLabel, validateCatalog, validateStory, storySpeechText, storySpeechSegments } from "../story/storyData.js";

test("story catalog only accepts matching level paths and distinct IDs", () => {
  const entry = { id: "first-story", level: 2, title: "小故事", file: "hsk2/first-story.json" };
  assert.deepEqual(validateCatalog([entry]), [entry]);
  assert.throws(() => validateCatalog([entry, entry]), /Duplicate/);
  assert.throws(() => validateCatalog([{ ...entry, file: "../private.json" }]), /Invalid/);
  assert.throws(() => validateCatalog([{ ...entry, file: "hsk1/first-story.json" }]), /Invalid/);
  const upper = { ...entry, level: 4, part: "a", file: "hsk4a/first-story.json" };
  const lower = { ...upper, part: "b", file: "hsk4b/first-story.json" };
  assert.deepEqual(validateCatalog([upper, lower]), [upper, lower]);
  assert.throws(() => validateCatalog([{ ...upper, part: "b" }]), /Invalid/);
  assert.throws(() => validateCatalog([{ ...upper, part: undefined }]), /Invalid/);
  assert.equal(storyShelfFromParam("4"), "4a");
  assert.equal(storyShelfFromParam("4b"), "4b");
  assert.deepEqual(storiesForShelf([entry, upper, lower], "4a"), [upper]);
  assert.deepEqual(storiesForShelf([entry, upper, lower], "4b"), [lower]);
  assert.equal(storyVocabularyLevelLabel(4, "4a"), "HSK 4上");
  assert.equal(storyVocabularyLevelLabel(5, "4b", "New HSK"), "New HSK 4下");
  assert.equal(storyVocabularyLevelLabel(3, "4b"), "HSK 3");
});

test("annotated words require both meanings and keep punctuation in speech", () => {
  const token = { text: "你好", pinyin: "nǐ hǎo", meaning: { vi: "xin chào", en: "hello" } };
  const story = validateStory({ paragraphs: [[token, "！"]] });
  assert.equal(storySpeechText(story.paragraphs[0]), "你好！");
  assert.deepEqual(storySpeechSegments([token, "！", token, "。"]), ["你好！", "你好。"]);
  assert.equal(storySpeechSegments([{ ...token, text: "我".repeat(330) }]).join("").length, 330);
  assert.equal(displayStoryWord("长#"), "长");
  assert.equal(storySpeechText([{ ...token, text: "长#" }, "了。"]), "长了。");
  assert.throws(() => validateStory({ paragraphs: [[{ ...token, meaning: { en: "hello" } }]] }), /meanings/);
  assert.throws(() => validateStory({ paragraphs: [[token]], vocabulary: ["你好", "你好"] }, { "你好": token }), /Duplicate Vocabulary/);
});

test("the supplied 20 HSK 1 stories have complete annotations, translations and key-word lists", () => {
  const read = (path) => JSON.parse(readFileSync(new URL(`../../public/story/${path}`, import.meta.url), "utf8"));
  const catalog = validateCatalog(read("index.json"));
  const entries = catalog.filter((entry) => entry.level === 1);
  const dictionary = read("hsk1/dictionary.json");
  const officialLevelOne = new Set(JSON.parse(readFileSync(new URL("../data/newHsk2025Level1Words.json", import.meta.url), "utf8")));
  assert.equal(entries.length, 20);
  assert.equal(Object.keys(dictionary).length, 312);
  assert.equal(officialLevelOne.size, 300);
  assert.ok(Object.entries(dictionary).every(([word, data]) => data.level === (officialLevelOne.has(word) ? 1 : null)));
  const allKeyWords = new Set(entries.flatMap((entry) => read(entry.file).wordlist));
  assert.deepEqual([...allKeyWords].filter((word) => dictionary[word].level === null).sort(), ["前边", "杯"]);
  for (const entry of entries) {
    assert.equal(entry.level, 1);
    const story = validateStory(read(entry.file), read(entry.dictionary));
    assert.ok(story.paragraphs.length >= 9, entry.title);
    assert.ok(story.wordlist.length >= 10, entry.title);
    assert.equal(story.translations.vi.length, story.paragraphs.length);
    assert.ok(story.paragraphs.every((paragraph) => storySpeechText(paragraph).length > 0));
    assert.ok(story.paragraphs.every((paragraph) => paragraph.every((token) => typeof token !== "string" || !/\p{Script=Han}/u.test(token))));
  }
});

test("the supplied 50 HSK 2 stories keep ordered paragraphs, translations and curated key words", () => {
  const read = (path) => JSON.parse(readFileSync(new URL(`../../public/story/${path}`, import.meta.url), "utf8"));
  const catalog = validateCatalog(read("index.json"));
  const entries = catalog.filter((entry) => entry.level === 2);
  const dictionary = read("hsk2/dictionary.json");
  assert.equal(catalog.length, 220);
  assert.equal(entries.length, 50);
  assert.equal(Object.keys(dictionary).length, 573);
  assert.ok(Object.values(dictionary).every((word) => [1, 2, null].includes(word.level)
    && word.pinyin && word.meaning.vi && word.meaning.en));
  for (const [index, entry] of entries.entries()) {
    assert.equal(entry.id, `story-${String(index + 1).padStart(2, "0")}`);
    assert.equal(entry.dictionary, "hsk2/dictionary.json");
    const story = validateStory(read(entry.file), dictionary);
    assert.equal(story.wordlist.length, 12, entry.id);
    assert.ok(story.vocabulary.length >= 130 && story.vocabulary.length <= 180, entry.id);
    assert.ok(story.vocabulary.every((word) => word.level === 1 || word.level === 2), entry.id);
    assert.ok(story.wordlist.every((word) => story.vocabulary.some((item) => item.text === word.text)), entry.id);
    assert.equal(story.translations.vi.length, story.paragraphs.length, entry.id);
    assert.ok(story.paragraphs.length > 0 && story.paragraphs.every((paragraph) => storySpeechText(paragraph).length > 0));
    assert.ok(story.paragraphs.every((paragraph) => paragraph.every((token) => typeof token !== "string" || !/\p{Script=Han}/u.test(token))));
  }
});

test("the 50 HSK 4上 episodes contain complete translations, key words and four-level vocabulary", () => {
  const read = (path) => JSON.parse(readFileSync(new URL(`../../public/story/${path}`, import.meta.url), "utf8"));
  const catalog = validateCatalog(read("index.json"));
  const entries = storiesForShelf(catalog, "4a");
  const dictionary = read("hsk4a/dictionary.json");
  assert.equal(entries.length, 50);
  assert.equal(storiesForShelf(catalog, "4b").length, 50);
  assert.equal(entries[0].id, "story-01");
  assert.equal(Object.keys(dictionary).length, 989);
  assert.ok(Object.values(dictionary).every((word) => [1, 2, 3, 4, null].includes(word.level)
    && word.pinyin && word.meaning.vi && word.meaning.en));
  for (const [index, entry] of entries.entries()) {
    assert.equal(entry.id, `story-${String(index + 1).padStart(2, "0")}`);
    assert.equal(entry.part, "a");
    assert.equal(entry.dictionary, "hsk4a/dictionary.json");
    const story = validateStory(read(entry.file), dictionary);
    assert.ok([4, 5].includes(story.wordlist.length), entry.id);
    assert.ok(story.vocabulary.length >= 160, entry.id);
    assert.ok(story.vocabulary.every((word) => [1, 2, 3, 4].includes(word.level)), entry.id);
    assert.ok(story.wordlist.every((word) => story.vocabulary.some((item) => item.text === word.text)), entry.id);
    assert.equal(story.translations.vi.length, story.paragraphs.length, entry.id);
    assert.ok(story.paragraphs.every((paragraph) => paragraph.every((token) => typeof token !== "string" || !/\p{Script=Han}/u.test(token))));
  }
});

test("the 50 HSK 4下 episodes preserve both upper and lower vocabulary labels", () => {
  const read = (path) => JSON.parse(readFileSync(new URL(`../../public/story/${path}`, import.meta.url), "utf8"));
  const catalog = validateCatalog(read("index.json"));
  const entries = storiesForShelf(catalog, "4b");
  const dictionary = read("hsk4b/dictionary.json");
  assert.equal(entries.length, 50);
  assert.equal(Object.keys(dictionary).length, 1056);
  assert.ok(Object.values(dictionary).every((word) => [1, 2, 3, 4, 5, null].includes(word.level)
    && word.pinyin && word.meaning.vi && word.meaning.en));
  for (const [index, entry] of entries.entries()) {
    assert.equal(entry.id, `story-${String(index + 1).padStart(2, "0")}`);
    assert.equal(entry.part, "b");
    assert.equal(entry.dictionary, "hsk4b/dictionary.json");
    const story = validateStory(read(entry.file), dictionary);
    assert.equal(story.wordlist.length, 5, entry.id);
    assert.ok(story.vocabulary.length >= 150, entry.id);
    assert.ok(story.vocabulary.every((word) => [1, 2, 3, 4, 5].includes(word.level)), entry.id);
    assert.ok(story.wordlist.every((word) => word.level === null || story.vocabulary.some((item) => item.text === word.text)), entry.id);
    assert.equal(story.translations.vi.length, story.paragraphs.length, entry.id);
    assert.ok(story.paragraphs.every((paragraph) => paragraph.every((token) => typeof token !== "string" || !/\p{Script=Han}/u.test(token))));
  }
});

test("the 50 HSK 3 episodes preserve the series, three-level vocabulary and alternate readings", () => {
  const read = (path) => JSON.parse(readFileSync(new URL(`../../public/story/${path}`, import.meta.url), "utf8"));
  const catalog = validateCatalog(read("index.json"));
  const entries = catalog.filter((entry) => entry.level === 3);
  const dictionary = read("hsk3/dictionary.json");
  assert.equal(entries.length, 50);
  assert.equal(Object.keys(dictionary).length, 773);
  assert.deepEqual(Object.keys(dictionary).filter((word) => word.endsWith("#")).sort(), ["了#", "点#", "过#", "还#", "长#"]);
  assert.ok(Object.values(dictionary).every((word) => [1, 2, 3, null].includes(word.level)
    && word.pinyin && word.meaning.vi && word.meaning.en));
  for (const [index, entry] of entries.entries()) {
    assert.equal(entry.id, `story-${String(index + 1).padStart(2, "0")}`);
    assert.equal(entry.dictionary, "hsk3/dictionary.json");
    const story = validateStory(read(entry.file), dictionary);
    assert.equal(story.wordlist.length, 5, entry.id);
    assert.ok(story.vocabulary.length >= 130 && story.vocabulary.length <= 180, entry.id);
    assert.ok(story.vocabulary.every((word) => [1, 2, 3].includes(word.level)), entry.id);
    assert.ok(story.wordlist.every((word) => story.vocabulary.some((item) => item.text === word.text)), entry.id);
    assert.equal(story.translations.vi.length, story.paragraphs.length, entry.id);
    assert.ok(story.paragraphs.every((paragraph) => paragraph.every((token) => typeof token !== "string" || !/\p{Script=Han}/u.test(token))));
  }
});
