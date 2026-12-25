import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import fontkit from "@pdf-lib/fontkit";
import hsk1Pinyin from "../data/hsk1WorksheetPinyin.js";
import { createWritingWorksheetPdf } from "./writingWorksheetPdf.js";

test("Cohaerentia contains every HSK 1 tone mark and worksheet header letter", () => {
  const font = fontkit.create(readFileSync(new URL("../assets/fonts/Cohaerentia-Regular.ttf", import.meta.url)));
  for (const char of [...new Set([...Object.values(hsk1Pinyin).join(""), ..."Name: Date: Score: "])]) {
    assert.ok(font.hasGlyphForCodePoint(char.codePointAt(0)), `Missing font glyph: ${char}`);
  }
});

test("exports enlarged vector character grids on A4 pages without raster images", async () => {
  const fontBytes = readFileSync(new URL("../../node_modules/@expo-google-fonts/ma-shan-zheng/400Regular/MaShanZheng_400Regular.ttf", import.meta.url));
  const pinyinFontBytes = readFileSync(new URL("../assets/fonts/Cohaerentia-Regular.ttf", import.meta.url));
  const pdf = await createWritingWorksheetPdf(["你".repeat(8)], {
    你: ["M 100 800 Q 400 600 700 800 L 750 700 Z"],
  }, { fontBytes, pinyinFontBytes });
  const content = Buffer.from(pdf).toString("latin1");
  assert.match(content, /^%PDF-1\./);
  assert.equal((content.match(/\/Type \/Page\b/g) || []).length, 3);
  assert.equal((content.match(/\/MediaBox \[ 0 0 595\.2755905511812 841\.8897637795276 \]/g) || []).length, 3);
  assert.doesNotMatch(content, /\/Subtype \/Image/);
});

test("uses a fallback for uncommon pinyin marks absent from Cohaerentia", async () => {
  const fontBytes = readFileSync(new URL("../../node_modules/@expo-google-fonts/ma-shan-zheng/400Regular/MaShanZheng_400Regular.ttf", import.meta.url));
  const pinyinFontBytes = readFileSync(new URL("../assets/fonts/Cohaerentia-Regular.ttf", import.meta.url));
  const fallbackPinyinFontBytes = readFileSync(new URL("../../node_modules/@expo-google-fonts/noto-sans/400Regular/NotoSans_400Regular.ttf", import.meta.url));
  const pdf = await createWritingWorksheetPdf(["嗯"], {}, { fontBytes, pinyinFontBytes, fallbackPinyinFontBytes });
  assert.match(Buffer.from(pdf).toString("latin1"), /^%PDF-1\./);
});

test("adds sourced note pages only for the selected options and preserves practice pages", async () => {
  const fontBytes = readFileSync(new URL("../../node_modules/@expo-google-fonts/ma-shan-zheng/400Regular/MaShanZheng_400Regular.ttf", import.meta.url));
  const pinyinFontBytes = readFileSync(new URL("../assets/fonts/Cohaerentia-Regular.ttf", import.meta.url));
  const fallbackPinyinFontBytes = readFileSync(new URL("../../node_modules/@expo-google-fonts/noto-sans/400Regular/NotoSans_400Regular.ttf", import.meta.url));
  const common = { fontBytes, pinyinFontBytes, fallbackPinyinFontBytes, analysis: [{ char: "想", pinyin: "xiǎng", radical: "心", radicalMeaning: "heart", parts: ["相", "心"], story: "Chữ 心 gợi nghĩa; 相 gợi âm." }], language: "vi" };
  const plain = await createWritingWorksheetPdf(["想"], {}, common);
  const annotated = await createWritingWorksheetPdf(["想"], {}, { ...common, showRadical: true, showStory: true });
  const pages = (pdf) => (Buffer.from(pdf).toString("latin1").match(/\/Type \/Page\b/g) || []).length;
  assert.equal(pages(plain), 1);
  assert.equal(pages(annotated), 2);
  assert.doesNotMatch(Buffer.from(annotated).toString("latin1"), /\/Subtype \/Image/);
  const fiveNotes = "我们想学习".split("").map((char) => ({ ...common.analysis[0], char }));
  const fourPages = await createWritingWorksheetPdf(["我们想学习"], {}, { ...common, analysis: fiveNotes, showRadical: true });
  assert.equal(pages(fourPages), 4);
  const sixCharacters = "我们想学习你";
  const sixNotes = [...sixCharacters].map((char) => ({ ...common.analysis[0], char }));
  const bilingual = Object.fromEntries([...sixCharacters].map((char) => [char, { en: "example", vi: "ví dụ" }]));
  const separate = await createWritingWorksheetPdf([sixCharacters], {}, { ...common, analysis: sixNotes, meanings: bilingual, showMeanings: true, showStory: true });
  const inline = await createWritingWorksheetPdf([sixCharacters], {}, { ...common, analysis: sixNotes, meanings: bilingual, showMeanings: true, showStory: true, notePlacement: "inline" });
  assert.equal(pages(separate), 4);
  assert.equal(pages(inline), 4);
  const threeCharacterSentence = [{ text: "我爱你", display: "我爱你", sentence: true, pinyin: "wǒ ài nǐ", readings: ["wǒ", "ài", "nǐ"] }];
  const sentenceNotes = [..."我爱你"].map((char) => ({ ...common.analysis[0], char }));
  const sentencePdf = await createWritingWorksheetPdf(threeCharacterSentence, {}, { ...common, analysis: sentenceNotes, showRadical: true, notePlacement: "inline" });
  assert.equal(pages(sentencePdf), 2);
  const threeRowsPdf = await createWritingWorksheetPdf(threeCharacterSentence, {}, { ...common, analysis: sentenceNotes, showRadical: true, notePlacement: "inline", gridRows: 3 });
  const fourRowsPdf = await createWritingWorksheetPdf(threeCharacterSentence, {}, { ...common, analysis: sentenceNotes, showRadical: true, notePlacement: "inline", gridRows: 4 });
  assert.equal(pages(threeRowsPdf), 3);
  assert.equal(pages(fourRowsPdf), 3);
});
