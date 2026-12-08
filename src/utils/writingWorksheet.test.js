import test from "node:test";
import assert from "node:assert/strict";
import { getOverflowNoteEntries, getWorksheetLayout, getWorksheetMeaningColumns, getWorksheetPinyin, layoutWorksheetRows, loadStrokeData, MAX_CHARACTERS_PER_PAGE, paginateWritingWords, parseWritingWords, WORKSHEET_ROW } from "./writingWorksheet.js";

test("extracts Chinese words from lines and common separators", () => {
  assert.deepEqual(parseWritingWords("我们，想\n学习; hello 你好"), {
    words: ["我们", "想", "学习", "你好"], entries: ["我们", "想", "学习", "你好"], characters: 7, valid: true,
  });
  assert.equal(parseWritingWords("ABC 123").valid, false);
  const longInput = parseWritingWords("我\n".repeat(121));
  assert.equal(longInput.valid, true);
  assert.equal(longInput.characters, 121);
  assert.equal(paginateWritingWords(longInput.entries).length, 41);
});

test("a sentence gets a full reading and a contextual reading for every character", () => {
  const parsed = parseWritingWords("银行行李。\n学");
  assert.deepEqual(parsed.words, ["银行行李", "学"]);
  assert.equal(parsed.entries[0].display, "银行行李。");
  assert.deepEqual(parsed.entries[0].readings, ["yín", "háng", "xíng", "li"]);
  assert.equal(parsed.entries[0].pinyin, "yín háng xíng li");
  assert.equal(parsed.entries[1], "学");
  assert.deepEqual(parseWritingWords("我。").entries, ["我"]);
  assert.equal(parseWritingWords("我爱你").entries[0].sentence, true);
  assert.deepEqual(parseWritingWords("电话号码").entries, ["电话号码"]);
  assert.deepEqual(parseWritingWords("天气很好").entries, ["天气很好"]);
  const explicitSentence = parseWritingWords("天气很好\n好", { sentenceMode: true });
  assert.equal(explicitSentence.entries[0].sentence, true);
  assert.deepEqual(explicitSentence.entries[0].readings, ["tiān", "qì", "hěn", "hǎo"]);
  assert.equal(explicitSentence.entries[1], "好");
});

test("shows the sentence heading only once and keeps each character's two rows together", () => {
  const { entries } = parseWritingWords("我喜欢学习汉语。");
  const pages = paginateWritingWords(entries);
  assert.deepEqual(pages.map((page) => page.map(({ char }) => char).join("")), ["我喜欢", "学习汉", "语"]);
  assert.equal(layoutWorksheetRows(pages[0])[0].sentenceY, WORKSHEET_ROW.top);
  assert.equal(layoutWorksheetRows(pages[0])[0].y, WORKSHEET_ROW.top + WORKSHEET_ROW.sentenceHeaderHeight);
  assert.equal(layoutWorksheetRows(pages[0])[1].sentenceY, null);
  assert.equal(layoutWorksheetRows(pages[1])[0].sentenceY, null);
  assert.equal(layoutWorksheetRows(pages[1])[0].y, WORKSHEET_ROW.top);
  const mixed = paginateWritingWords([...entries, "好"]);
  assert.equal(mixed[2][1].char, "好");
  assert.equal(layoutWorksheetRows(mixed[2])[1].sentenceY, null);
  const longSentence = paginateWritingWords(parseWritingWords("我喜欢学习汉语我喜欢学习汉语。").entries);
  assert.deepEqual(longSentence.map((page) => page.length), [3, 3, 3, 3, 2]);
  assert.ok(longSentence.slice(1).every((page) => layoutWorksheetRows(page)[0].sentenceY === null));
});

test("gives each character two rows of 30.5 mm grids and fits three characters per A4 page", () => {
  assert.equal(MAX_CHARACTERS_PER_PAGE, 3);
  assert.equal(WORKSHEET_ROW.gridSize, 30.5);
  assert.equal(WORKSHEET_ROW.gridCount, 5);
  assert.equal(WORKSHEET_ROW.modelCount, 2);
  assert.equal(WORKSHEET_ROW.gridRows, 2);
  assert.ok(14 + (182 - WORKSHEET_ROW.gridCount * WORKSHEET_ROW.gridSize) / 2 >= 14);
  assert.ok(14 + (182 + WORKSHEET_ROW.gridCount * WORKSHEET_ROW.gridSize) / 2 <= 196);
  assert.deepEqual([1, 7, 8, 14, 15].map((n) => paginateWritingWords(["我".repeat(n)]).map((page) => page.length)), [
    [1], [3, 3, 1], [3, 3, 2], [3, 3, 3, 3, 2], [3, 3, 3, 3, 3],
  ]);
  const pages = paginateWritingWords(["我们", "想", "学习", "你好", "谢谢"]);
  assert.deepEqual(pages.map((page) => page.map(({ char }) => char).join("")), ["我们想", "学习你", "好谢谢"]);
  assert.deepEqual(pages[2][2], { word: "谢谢", wordIndex: 4, char: "谢", charIndex: 1 });
});

test("keeps three characters per page when meanings or inline notes are selected", () => {
  const bilingual = getWorksheetLayout({ showMeanings: true });
  const inline = getWorksheetLayout({ showMeanings: true, notePlacement: "inline", hasNotes: true });
  assert.deepEqual(paginateWritingWords(["我们想学习你"], { layout: bilingual }).map((page) => page.length), [3, 3]);
  assert.deepEqual(paginateWritingWords(["我们想学习你"], { layout: inline }).map((page) => page.length), [3, 3]);
  assert.equal(bilingual.pitch, WORKSHEET_ROW.pitch);
  assert.equal(getWorksheetMeaningColumns({ en: "", vi: "" }).pinyinX, 117);
  assert.equal(getWorksheetMeaningColumns({ en: "we", vi: "chúng ta" }).pinyinX, 85);
  assert.equal(getWorksheetMeaningColumns({ en: " ", vi: "" }).en, "");
  assert.ok(inline.gridTop + inline.gridRows * inline.gridSize + inline.gridRowGap < inline.pitch);
  assert.ok(inline.top + inline.sentenceHeaderHeight + 3 * inline.pitch < 290);
});

test("keeps heading, stroke guide and writing grid in separate vertical bands", () => {
  assert.ok(WORKSHEET_ROW.headerBaseline + WORKSHEET_ROW.headerFont * 0.25 < WORKSHEET_ROW.strokesTop);
  assert.ok(WORKSHEET_ROW.strokesTop + WORKSHEET_ROW.strokesMaxSize < WORKSHEET_ROW.gridTop);
  assert.ok(WORKSHEET_ROW.gridTop + WORKSHEET_ROW.gridRows * WORKSHEET_ROW.gridSize + WORKSHEET_ROW.gridRowGap < WORKSHEET_ROW.pitch);
  assert.ok(WORKSHEET_ROW.top + WORKSHEET_ROW.sentenceHeaderHeight + 2 * WORKSHEET_ROW.pitch + WORKSHEET_ROW.gridTop + WORKSHEET_ROW.gridRows * WORKSHEET_ROW.gridSize + WORKSHEET_ROW.gridRowGap < 288);
});

test("keeps three-character sentences together and moves full-page inline notes to another page", () => {
  const inline = getWorksheetLayout({ notePlacement: "inline", hasNotes: true });
  const pages = paginateWritingWords(parseWritingWords("我爱你", { sentenceMode: true }).entries, { layout: inline });
  assert.deepEqual(pages.map((rows) => rows.map((row) => row.char).join("")), ["我爱你"]);
  assert.equal(layoutWorksheetRows(pages[0], { layout: inline })[1].y, inline.top + inline.sentenceHeaderHeight + inline.pitch);
  const shifted = paginateWritingWords(parseWritingWords("学\n我爱你", { sentenceMode: true }).entries, { layout: inline });
  assert.deepEqual(shifted.map((rows) => rows.map((row) => row.char).join("")), ["学", "我爱你"]);
  assert.deepEqual(getOverflowNoteEntries(parseWritingWords("我爱你", { sentenceMode: true }).entries,
    [..."我爱你"].map((char) => ({ char })), inline).map(({ char }) => char), ["我", "爱", "你"]);
});

test("chooses one to four writing rows per character and paginates within A4", () => {
  const sentence = parseWritingWords("我爱你", { sentenceMode: true }).entries;
  const capacities = [5, 3, 2, 1];
  for (const [index, capacity] of capacities.entries()) {
    const layout = getWorksheetLayout({ gridRows: index + 1 });
    assert.equal(layout.gridRows, index + 1);
    assert.equal(layout.maxCharactersPerPage, capacity);
    assert.ok(layout.top + layout.sentenceHeaderHeight + (capacity - 1) * layout.pitch
      + layout.gridTop + layout.gridRows * layout.gridSize + (layout.gridRows - 1) * layout.gridRowGap <= 288);
    assert.deepEqual(paginateWritingWords(sentence, { layout }).map((page) => page.length),
      index < 2 ? [3] : index === 2 ? [2, 1] : [1, 1, 1]);
  }
  const notes = [..."我爱你"].map((char) => ({ char }));
  assert.deepEqual(getOverflowNoteEntries(sentence, notes, getWorksheetLayout({ gridRows: 3 })).map(({ char }) => char), ["我", "爱"]);
  assert.deepEqual(getOverflowNoteEntries(sentence, notes, getWorksheetLayout({ gridRows: 4 })), []);
  assert.equal(getWorksheetLayout({ gridRows: 99 }).gridRows, 4);
});

test("keeps HSK 1 tone marks, neutral tones, initials and textbook polyphonic readings", () => {
  for (const [word, expected] of Object.entries({
    我们: "wǒmen", 你们: "nǐmen", 想: "xiǎng", 学习: "xuéxí",
    谢谢: "xièxie", 不客气: "bú kèqi", 谁: "shéi", 喂: "wéi", 了: "le",
    认识: "rènshi", 衣服: "yīfu", 一点儿: "yìdiǎnr", 好: "hǎo", 你好: "nǐ hǎo",
  })) assert.equal(getWorksheetPinyin(word), expected, word);
});

test("loads local stroke data and retries after a failed request", async () => {
  const originalFetch = globalThis.fetch;
  const requests = [];
  let localAvailable = false;
  globalThis.fetch = async (url) => {
    requests.push(url);
    if (url.startsWith("/strokes/") && localAvailable) {
      return { ok: true, json: async () => ({ strokes: ["M 0 0"] }) };
    }
    throw new Error("Network unavailable");
  };
  try {
    assert.equal((await loadStrokeData(["𠮷"]))["𠮷"], null);
    localAvailable = true;
    assert.deepEqual((await loadStrokeData(["𠮷"]))["𠮷"], ["M 0 0"]);
    assert.deepEqual((await loadStrokeData(["𠮷"]))["𠮷"], ["M 0 0"]);
    assert.equal(requests.length, 3);
    assert.ok(requests[0].startsWith("/strokes/"));
    assert.ok(requests[1].startsWith("https://cdn.jsdelivr.net/"));
  } finally {
    globalThis.fetch = originalFetch;
  }
});
