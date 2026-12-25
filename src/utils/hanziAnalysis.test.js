import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { gunzipSync } from "node:zlib";
import { analyzeCharacters, getAnalysisBlocks, paginateAnalysisEntries, splitDecomposition } from "./hanziAnalysis.js";

const data = new Map(gunzipSync(readFileSync(new URL("../../public/hanzi-dictionary/dictionary.txt.gz", import.meta.url))).toString("utf8")
  .trim().split("\n").map((line) => { const entry = JSON.parse(line); return [entry.character, entry]; }));

test("analyzes distinct characters using sourced radicals and keeps incomplete origins explicit", () => {
  const notes = analyzeCharacters("你好好习想", data, "vi");
  assert.equal(notes.length, 4);
  assert.equal(notes[0].radical, "亻");
  assert.equal(notes[0].radicalPinyin, "rén");
  assert.match(getAnalysisBlocks(notes[0], { showRadical: true, language: "vi" })[0], /亻 \(rén · người\)/);
  assert.deepEqual(notes[1].parts, ["女", "子"]);
  assert.equal(analyzeCharacters("学", data, "vi")[0].radicalPinyin, "zǐ");
  assert.deepEqual(analyzeCharacters("学", data, "vi")[0].parts, ["⺍", "冖", "子"]);
  assert.match(notes[2].story, /Chưa có thông tin/);
  assert.match(notes[3].story, /gợi âm/);
  assert.equal(analyzeCharacters("想", data, "en")[0].story.includes("sound component"), true);
  assert.equal(analyzeCharacters("想", data, "vi", { readings: { 想: "xiǎng" } })[0].pinyin, "xiǎng");
  assert.doesNotMatch(analyzeCharacters("大", data, "vi")[0].story, /Ghi chú.*EN/);
});

test("parses nested IDS without inventing unknown components", () => {
  assert.deepEqual(splitDecomposition("⿱⿱⺍冖子"), ["⿱⺍冖", "子"]);
  assert.deepEqual(splitDecomposition("⿱亻？"), ["亻"]);
  assert.deepEqual(splitDecomposition("？"), []);
});

test("groups the same four notes per preview and PDF page", () => {
  const notes = analyzeCharacters("我们想学习", data, "vi");
  assert.deepEqual(paginateAnalysisEntries(notes).map((page) => page.map((entry) => entry.char).join("")), ["我们想学", "习"]);
  assert.deepEqual(paginateAnalysisEntries([]), []);
});
