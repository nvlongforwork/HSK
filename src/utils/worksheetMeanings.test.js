import test from "node:test";
import assert from "node:assert/strict";
import { getWorksheetCharacterReadings, getWorksheetMeaning } from "./worksheetMeanings.js";
import { parseWritingWords } from "./writingWorksheet.js";

test("uses bilingual meanings for whole HSK words and allows corrections", () => {
  assert.deepEqual(getWorksheetMeaning("我们"), { en: "we, us", vi: "chúng tôi, chúng ta" });
  assert.deepEqual(getWorksheetMeaning("你好"), { en: "Hello!", vi: "Xin chào!" });
  assert.deepEqual(getWorksheetMeaning("𠮷"), { en: "", vi: "" });
  assert.deepEqual(getWorksheetMeaning("我们", { 我们: { vi: "chúng ta" } }), { en: "we, us", vi: "chúng ta" });
  assert.deepEqual(getWorksheetMeaning(parseWritingWords("你叫什么名字？").entries[0]), { en: "What's your name?", vi: "Bạn tên là gì?" });
});

test("notes use a contextual pinyin syllable for each character", () => {
  assert.equal(getWorksheetCharacterReadings(parseWritingWords("银行行李。").entries).行, "háng");
  assert.equal(getWorksheetCharacterReadings(["了"]).了, "le");
});
