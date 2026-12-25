import { PDFDocument, StandardFonts, rgb } from "pdf-lib";
import fontkit from "@pdf-lib/fontkit";
import svgpath from "svgpath";
import { canFitInlineNotes, getOverflowNoteEntries, getWorksheetLayout, getWorksheetMeaningColumns, getWorksheetPinyin, layoutWorksheetRows, PAGE_HEIGHT_MM, PAGE_WIDTH_MM, paginateWritingWords, WORKSHEET_HEADER_FIELDS } from "./writingWorksheet.js";
import { getAnalysisBlocks, paginateAnalysisEntries } from "./hanziAnalysis.js";

const pt = (mm) => mm * 72 / 25.4;
const color = (hex) => rgb(...[1, 3, 5].map((offset) => parseInt(hex.slice(offset, offset + 2), 16) / 255));
const INK = color("#343236");
const TRACE = color("#d2d2d2");
const GRID = color("#c9c9c9");
const GUIDE = color("#dedede");
const SOFT_INK = color("#555052");
const STROKE_ACCENT = color("#ae655b");
const pageY = (y) => pt(PAGE_HEIGHT_MM - y);

function rule(page, x1, y1, x2, y2, strokeColor, width) {
  page.drawLine({ start: { x: pt(x1), y: pageY(y1) }, end: { x: pt(x2), y: pageY(y2) }, color: strokeColor, thickness: pt(width) });
}

function label(page, value, x, baselineY, size, font, ink, maxWidth) {
  const text = String(value);
  let fontSize = pt(size);
  if (maxWidth) fontSize = Math.min(fontSize, fontSize * pt(maxWidth) / font.widthOfTextAtSize(text, fontSize));
  page.drawText(text, { x: pt(x), y: pageY(baselineY), size: fontSize, font, color: ink });
}

// Keep the worksheet's meaning text in the pinyin face, using Noto Sans only
// for Vietnamese letters that Cohaerentia does not contain.
function pinyinStyleLabel(page, value, x, baselineY, size, pinyinFont, fallbackFont, fontFile, ink, maxWidth) {
  const runs = [];
  for (const char of value) {
    const font = fontFile.hasGlyphForCodePoint(char.codePointAt(0)) ? pinyinFont : fallbackFont;
    if (runs.at(-1)?.font === font) runs.at(-1).text += char;
    else runs.push({ font, text: char });
  }
  const fullWidth = runs.reduce((sum, run) => sum + run.font.widthOfTextAtSize(run.text, pt(size)), 0);
  const fontSize = maxWidth && fullWidth > pt(maxWidth) ? pt(size) * pt(maxWidth) / fullWidth : pt(size);
  let cursor = pt(x);
  for (const run of runs) {
    page.drawText(run.text, { x: cursor, y: pageY(baselineY), size: fontSize, font: run.font, color: ink });
    cursor += run.font.widthOfTextAtSize(run.text, fontSize);
  }
}

function grid(page, x, y, size) {
  page.drawRectangle({ x: pt(x), y: pageY(y + size), width: pt(size), height: pt(size), borderColor: GRID, borderWidth: pt(0.22) });
  rule(page, x, y, x + size, y + size, GUIDE, 0.14);
  rule(page, x + size, y, x, y + size, GUIDE, 0.14);
  rule(page, x + size / 2, y, x + size / 2, y + size, GUIDE, 0.14);
  rule(page, x, y + size / 2, x + size, y + size / 2, GUIDE, 0.14);
}

const pathCache = new Map();
function strokePath(stroke) {
  if (!pathCache.has(stroke)) {
    // Hanzi Writer coordinates run upward. PDF SVG coordinates run downward.
    pathCache.set(stroke, svgpath(stroke).scale(1, -1).translate(0, 900).toString());
  }
  return pathCache.get(stroke);
}

function strokeGuide(page, strokes, x, y, size, step) {
  for (let i = 0; i <= step; i++) {
    page.drawSvgPath(strokePath(strokes[i]), {
      x: pt(x), y: pageY(y), scale: pt(size) / 1024,
      color: i === step ? STROKE_ACCENT : SOFT_INK,
    });
  }
}

function gridModel(page, strokes, x, y, size, ink) {
  const glyphSize = size * 0.97;
  const glyphX = x + (size - glyphSize) / 2;
  const glyphY = y + 0.7;
  strokes.forEach((stroke) => page.drawSvgPath(strokePath(stroke), {
    x: pt(glyphX), y: pageY(glyphY), scale: pt(glyphSize) / 1024, color: ink,
  }));
}

function characterRow(page, row, y, strokes, brushFont, latinFont, layout) {
  const { char } = row;
  if (strokes?.length) {
    const stepSize = Math.min(layout.strokesMaxSize, 174 / strokes.length - 0.7);
    strokes.forEach((_, i) => strokeGuide(page, strokes, 14 + i * (stepSize + 0.7), y + layout.strokesTop, stepSize, i));
  } else {
    label(page, "Stroke guide unavailable", 14, y + layout.strokesTop + 5, 3.2, latinFont, color("#979797"));
  }
  const gridX = 14 + (182 - layout.gridCount * layout.gridSize) / 2;
  for (let gridRow = 0; gridRow < layout.gridRows; gridRow++) {
    const gridY = y + layout.gridTop + gridRow * (layout.gridSize + layout.gridRowGap);
    for (let i = 0; i < layout.gridCount; i++) {
      const x = gridX + i * layout.gridSize;
      grid(page, x, gridY, layout.gridSize);
      if (gridRow === 0 && i < layout.modelCount) {
        if (strokes?.length) {
          gridModel(page, strokes, x, gridY, layout.gridSize, i === 0 ? INK : TRACE);
        } else {
          const fontSize = pt(layout.gridSize * 12.3 / 16.5);
          const glyphWidth = brushFont.widthOfTextAtSize(char, fontSize);
          page.drawText(char, {
            x: pt(x + layout.gridSize / 2) - glyphWidth / 2,
            y: pageY(gridY + layout.gridSize * 12.7 / 16.5),
            size: fontSize, font: brushFont, color: i === 0 ? INK : TRACE,
          });
        }
      }
    }
  }
}

function addInlineNotes(page, entries, options, fonts, startY) {
  const { brushFont, fallbackFont, pinyinFont } = fonts;
  const fontFor = (char) => /\p{Script=Han}/u.test(char) ? brushFont : fallbackFont;
  const printable = (value) => String(value).replaceAll("⺍", options.language === "vi" ? "ba nét nhỏ" : "three dots")
    .replaceAll("⺼", "肉").replaceAll("⺌", "小").replaceAll("⻊", "足").replace(/[⿰-⿻]/gu, "");
  const draw = (value, x, y, size, ink) => {
    let currentX = x;
    for (const char of printable(value)) {
      const font = fontFor(char);
      page.drawText(char, { x: pt(currentX), y: pageY(y), size: pt(size), font, color: ink });
      currentX += font.widthOfTextAtSize(char, pt(size)) / pt(1);
    }
  };
  const wrap = (value, width, size) => {
    const lines = [""];
    let currentWidth = 0;
    for (const char of printable(value)) {
      const charWidth = fontFor(char).widthOfTextAtSize(char, pt(size)) / pt(1);
      if (currentWidth + charWidth > width && lines.at(-1)) { lines.push(""); currentWidth = 0; }
      lines[lines.length - 1] += char;
      currentWidth += charWidth;
    }
    return lines;
  };
  let y = startY + 7;
  draw(options.language === "vi" ? "Ghi chú chữ Hán" : "Character notes", 14, y, 5, INK);
  y += 4;
  rule(page, 14, y, 196, y, GUIDE, 0.24);
  const columnWidth = entries.length > 1 ? 84 : 176;
  for (const [index, entry] of entries.entries()) {
    const x = 14 + index * 93;
    let noteY = y + 7;
    draw(`${entry.char}  ${entry.pinyin}`, x + 1, noteY, 4.4, INK);
    noteY += 5;
    for (const block of getAnalysisBlocks(entry, options)) {
      for (const row of wrap(block, columnWidth, 3.2)) {
        draw(row, x + 3, noteY, 3.2, SOFT_INK);
        noteY += 4.3;
      }
    }
  }
  label(page, "Make Me a Hanzi · LGPL-3.0+", 14, 288, 2.5, pinyinFont, color("#777777"));
}

function addAnalysisPages(doc, entries, options, fonts) {
  const { showRadical, showStory, language } = options;
  if ((!showRadical && !showStory) || !entries?.length) return;
  const { brushFont, fallbackFont, pinyinFont } = fonts;
  // The writing font does not include a few Unicode component and IDS symbols.
  const printable = (value) => String(value).replaceAll("⺍", language === "vi" ? "ba nét nhỏ" : "three dots")
    .replaceAll("⺼", "肉").replaceAll("⺌", "小").replaceAll("⻊", "足")
    .replace(/[⿰-⿻]/gu, "");
  const isHan = (char) => /\p{Script=Han}/u.test(char);
  const chooseFont = (char) => isHan(char) ? brushFont : fallbackFont;
  const glyphWidth = (char, size) => chooseFont(char).widthOfTextAtSize(char, pt(size)) / pt(1);
  const linesFor = (text, maxWidth, size) => {
    const lines = [""];
    let width = 0;
    for (const char of text) {
      if (char === "\n") { lines.push(""); width = 0; continue; }
      const nextWidth = glyphWidth(char, size);
      if (width + nextWidth > maxWidth && lines.at(-1)) { lines.push(""); width = 0; }
      lines[lines.length - 1] += char;
      width += nextWidth;
    }
    return lines;
  };
  const drawMixed = (page, text, x, baseline, size, ink) => {
    let cursor = x;
    let run = "";
    let currentFont = null;
    const flush = () => {
      if (!run) return;
      page.drawText(run, { x: pt(cursor), y: pageY(baseline), size: pt(size), font: currentFont, color: ink });
      cursor += currentFont.widthOfTextAtSize(run, pt(size)) / pt(1);
      run = "";
    };
    for (const char of text) {
      const font = chooseFont(char);
      if (font !== currentFont) { flush(); currentFont = font; }
      run += char;
    }
    flush();
  };
  let page;
  let y;
  let number = 0;
  const newPage = () => {
    page = doc.addPage([pt(PAGE_WIDTH_MM), pt(PAGE_HEIGHT_MM)]);
    number++;
    y = 32;
    drawMixed(page, language === "vi" ? "Tìm hiểu cấu tạo chữ Hán" : "Character notes", 14, 20, 6, INK);
    rule(page, 14, 24, 196, 24, GUIDE, 0.3);
    label(page, `Make Me a Hanzi · github.com/skishore/makemeahanzi · LGPL-3.0+ · ${number}`, 14, 288, 2.8, pinyinFont, color("#666666"), 182);
  };
  newPage();
  paginateAnalysisEntries(entries).forEach((group, groupIndex) => {
    if (groupIndex) newPage();
    group.forEach((entry) => {
    const blocks = getAnalysisBlocks(entry, { showRadical, showStory, language });
    const wrapped = blocks.map((block) => linesFor(printable(block), 167, 3.7));
    const height = 11 + wrapped.flat().length * 5.1 + 4;
    if (y + height > 278) newPage();
    drawMixed(page, printable(`${entry.char}  ${entry.pinyin}`), 16, y + 5, 5.5, INK);
    let textY = y + 11;
    wrapped.forEach((lines) => lines.forEach((lineText) => {
      drawMixed(page, lineText, 18, textY, 3.7, SOFT_INK);
      textY += 5.1;
    }));
    y += height;
    rule(page, 14, y - 2, 196, y - 2, GUIDE, 0.18);
    });
  });
}

/** Return a genuine vector A4 PDF: outlines/text/grid paths, no JPEG page images. */
export async function createWritingWorksheetPdf(words, strokesByCharacter, { title = "", fontBytes, fontUrl, pinyinFontBytes, pinyinFontUrl, fallbackPinyinFontBytes, fallbackPinyinFontUrl, meanings = {}, showMeanings = false, analysis = [], showRadical = false, showStory = false, notePlacement = "separate", language = "en", gridRows = 2 } = {}) {
  if (!words?.length) throw new Error("Enter at least one Chinese word");
  const fetchFont = async (url) => {
    const response = await fetch(url);
    if (!response.ok) throw new Error("Writing font unavailable");
    return response.arrayBuffer();
  };
  const [bytes, latinBytes] = await Promise.all([
    fontBytes || fetchFont(fontUrl), pinyinFontBytes || fetchFont(pinyinFontUrl),
  ]);
  const doc = await PDFDocument.create();
  doc.registerFontkit(fontkit);
  // fontkit's TrueType subset drops CJK and accented pinyin outlines in PDF viewers.
  const brushFont = await doc.embedFont(bytes);
  const pinyinFont = await doc.embedFont(latinBytes);
  const latinFont = await doc.embedFont(StandardFonts.Helvetica);
  const fontFile = fontkit.create(new Uint8Array(latinBytes));
  const needsFallback = (value) => [...value].some((char) => !fontFile.hasGlyphForCodePoint(char.codePointAt(0)));
  const inlineNotes = notePlacement === "inline" && (showRadical || showStory);
  const layout = getWorksheetLayout({ gridRows });
  const pages = paginateWritingWords(words, { layout });
  const hasMeanings = showMeanings && Object.values(meanings).some((meaning) => meaning?.en?.trim() || meaning?.vi?.trim());
  const fallbackFont = hasMeanings || (showRadical || showStory) || pages.some((rows) => rows.some(({ word, sentencePinyin, reading }) =>
    needsFallback(sentencePinyin || getWorksheetPinyin(word)) || (reading && needsFallback(reading))))
    ? await doc.embedFont(fallbackPinyinFontBytes || await fetchFont(fallbackPinyinFontUrl))
    : null;

  pages.forEach((rows, pageIndex) => {
    const page = doc.addPage([pt(PAGE_WIDTH_MM), pt(PAGE_HEIGHT_MM)]);
    label(page, title || "汉字书写练习", 14, 20, 6, /\p{Script=Han}/u.test(title || "汉字书写练习") ? brushFont : pinyinFont, color("#24212a"), 135);
    WORKSHEET_HEADER_FIELDS.forEach(({ label: field, x, lineStart, lineEnd }) => {
      label(page, `${field}:`, x, 27, 3.1, pinyinFont, color("#777777"));
      rule(page, lineStart, 27.6, lineEnd, 27.6, color("#999999"), 0.18);
    });
    rule(page, 14, 31, 196, 31, color("#e5e5e5"), 0.24);
    label(page, String(pageIndex + 1), 195, 288, 3, latinFont, color("#777777"));

    const positioned = layoutWorksheetRows(rows, { layout });
    positioned.forEach((row, rowIndex) => {
      const { word, wordIndex, char, charIndex, sentence, sentencePinyin, reading, y, sentenceY } = row;
      if (sentenceY !== null) {
        label(page, `${wordIndex + 1}.`, 14, sentenceY + layout.headerBaseline, 4.2, latinFont, color("#666666"));
        label(page, sentence, 23, sentenceY + layout.headerBaseline, layout.headerFont, brushFont, color("#252329"), 90);
        label(page, sentencePinyin, 117, sentenceY + layout.headerBaseline, layout.pinyinFont,
          needsFallback(sentencePinyin) ? fallbackFont : pinyinFont, color("#74747c"), 78);
      }
      const firstOnPage = rowIndex === 0 || charIndex === 0;
      const columns = getWorksheetMeaningColumns(showMeanings && (sentence ? charIndex === 0 || rowIndex === 0 : firstOnPage) ? meanings[word] : null);
      label(page, sentence ? "-" : firstOnPage ? `${wordIndex + 1}.` : "-", 14, y + layout.headerBaseline, 4.2, latinFont, color("#666666"));
      label(page, sentence ? char : firstOnPage ? word : char, 23, y + layout.headerBaseline, layout.headerFont, brushFont, color("#252329"), columns.wordWidth);
      if (sentence || firstOnPage) {
        const rowReading = sentence ? reading : getWorksheetPinyin(word);
        label(page, rowReading, columns.pinyinX, y + layout.headerBaseline, layout.pinyinFont,
          needsFallback(rowReading) ? fallbackFont : pinyinFont, color("#74747c"), columns.pinyinWidth);
      }
      if (columns.en) pinyinStyleLabel(page, `EN: ${columns.en}`, columns.enX, y + layout.headerBaseline, layout.pinyinFont, pinyinFont, fallbackFont, fontFile, color("#74747c"), columns.enWidth);
      if (columns.vi) pinyinStyleLabel(page, `VI: ${columns.vi}`, columns.viX, y + layout.headerBaseline, layout.pinyinFont, pinyinFont, fallbackFont, fontFile, color("#74747c"), columns.viWidth);
      characterRow(page, row, y, strokesByCharacter[char], brushFont, latinFont, layout);
    });
    if (inlineNotes && canFitInlineNotes(rows, layout)) {
      const byChar = new Map(analysis.map((entry) => [entry.char, entry]));
      const notes = [...new Set(rows.map((row) => row.char))].map((char) => byChar.get(char)).filter(Boolean);
      addInlineNotes(page, notes, { showRadical, showStory, language }, { brushFont, fallbackFont, pinyinFont }, positioned.at(-1).y + layout.pitch - 2);
    }
  });
  const separateNotes = inlineNotes ? getOverflowNoteEntries(words, analysis, layout) : analysis;
  addAnalysisPages(doc, separateNotes, { showRadical, showStory, language }, { brushFont, pinyinFont, fallbackFont });
  return doc.save({ useObjectStreams: false });
}
