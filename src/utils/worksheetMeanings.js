import hsk1Meanings from "../data/hsk1WorksheetMeanings.js";
import { hsk1ExampleMeanings } from "../data/hsk1ExampleMeanings.js";
import { getWorksheetPinyin } from "./writingWorksheet.js";
import { pinyin } from "pinyin-pro";

export function getWorksheetMeaning(entry, overrides = {}) {
  const word = typeof entry === "string" ? entry : entry.text;
  const original = typeof entry === "string"
    ? hsk1Meanings[word] || hsk1ExampleMeanings[word] || hsk1ExampleMeanings[`${word}！`] || hsk1ExampleMeanings[`${word}。`] || hsk1ExampleMeanings[`${word}？`]
    : hsk1ExampleMeanings[entry.display];
  return { en: overrides[word]?.en ?? original?.en ?? "", vi: overrides[word]?.vi ?? original?.vi ?? "" };
}

export function getWorksheetCharacterReadings(entries) {
  const readings = {};
  for (const entry of entries) {
    const word = typeof entry === "string" ? entry : entry.text;
    // The sentence parser already supplies context-sensitive syllables.
    const syllables = typeof entry === "string" ? [...word].length === 1 ? [getWorksheetPinyin(word)] : pinyin(word, { type: "array", toneType: "symbol" }) : entry.readings;
    [...word].forEach((char, index) => { readings[char] ??= syllables[index]; });
  }
  return readings;
}
