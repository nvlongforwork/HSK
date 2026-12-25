import { pinyin } from "pinyin-pro";
import hsk1Pinyin from "../data/hsk1WorksheetPinyin.js";
import { getAnalysisBlocks } from "./hanziAnalysis.js";

export const PAGE_WIDTH_MM = 210;
export const PAGE_HEIGHT_MM = 297;
export const MAX_CHARACTERS_PER_PAGE = 3;
export const WORKSHEET_HEADER_FIELDS = Object.freeze([
  { label: "Name", x: 14, lineStart: 26, lineEnd: 101 },
  { label: "Date", x: 111, lineStart: 122, lineEnd: 150 },
  { label: "Score", x: 158, lineStart: 171, lineEnd: 196 },
]);
export const WORKSHEET_ROW = Object.freeze({
  top: 38, pitch: 80.5, headerBaseline: 5, headerFont: 5.5, pinyinFont: 3.8,
  sentenceHeaderHeight: 9, strokesTop: 8, strokesMaxSize: 6.5, gridTop: 16.5, gridSize: 30.5,
  gridCount: 5, modelCount: 2, gridRows: 2, gridRowGap: 2,
});

export function getWorksheetLayout({ gridRows = WORKSHEET_ROW.gridRows } = {}) {
  const rows = Number.isInteger(Number(gridRows)) ? Math.max(1, Math.min(4, Number(gridRows))) : WORKSHEET_ROW.gridRows;
  const gridHeight = WORKSHEET_ROW.gridTop + rows * WORKSHEET_ROW.gridSize + (rows - 1) * WORKSHEET_ROW.gridRowGap;
  const pitch = gridHeight + 1;
  const availableHeight = PAGE_HEIGHT_MM - 9 - WORKSHEET_ROW.top - WORKSHEET_ROW.sentenceHeaderHeight;
  return {
    ...WORKSHEET_ROW,
    gridRows: rows,
    pitch,
    maxCharactersPerPage: Math.max(1, Math.floor((availableHeight - gridHeight) / pitch) + 1),
  };
}

export function getWorksheetMeaningColumns(meaning) {
  const en = meaning?.en?.trim() || "";
  const vi = meaning?.vi?.trim() || "";
  const hasMeaning = Boolean(en || vi);
  return {
    en, vi,
    wordWidth: hasMeaning ? 58 : 90,
    pinyinX: hasMeaning ? 85 : 117,
    pinyinWidth: hasMeaning ? 34 : 78,
    enX: 122,
    enWidth: vi ? 36 : 73,
    viX: en ? 160 : 122,
    viWidth: en ? 35 : 73,
  };
}

export function getWorksheetPinyin(word) {
  return hsk1Pinyin[word] || pinyin(word, { toneType: "symbol" });
}

export function paginateWritingWords(words, { layout = WORKSHEET_ROW } = {}) {
  const pages = [];
  let page = [];
  let usedHeight = 0;
  const maxRows = layout.maxCharactersPerPage || MAX_CHARACTERS_PER_PAGE;
  // Reserve room for one sentence heading without reducing the number of characters.
  const pageHeight = maxRows * layout.pitch + layout.sentenceHeaderHeight;

  words.forEach((entry, wordIndex) => {
    const word = typeof entry === "string" ? entry : entry.text;
    const sentenceLength = typeof entry !== "string" && entry.sentence ? [...word].length : 0;
    if (page.length && sentenceLength && sentenceLength <= maxRows
      && (page.length + sentenceLength > maxRows
        || usedHeight + sentenceLength * layout.pitch + layout.sentenceHeaderHeight > pageHeight)) {
      pages.push(page);
      page = [];
      usedHeight = 0;
    }
    [...word].forEach((char, charIndex) => {
      const sentence = typeof entry !== "string" && entry.sentence;
      const header = sentence && charIndex === 0;
      const required = layout.pitch + (header ? layout.sentenceHeaderHeight : 0);
      if (page.length && (page.length >= maxRows || usedHeight + required > pageHeight)) {
        pages.push(page);
        page = [];
        usedHeight = 0;
      }
      const row = { word, wordIndex, char, charIndex };
      if (sentence) {
        row.sentence = entry.display;
        row.sentencePinyin = entry.pinyin;
        row.reading = entry.readings[charIndex];
      }
      page.push(row);
      usedHeight += required;
    });
  });
  if (page.length) pages.push(page);
  return pages;
}

export function getOverflowNoteEntries(words, analysis, layout = getWorksheetLayout()) {
  const byChar = new Map(analysis.map((entry) => [entry.char, entry]));
  const seen = new Set();
  return paginateWritingWords(words, { layout }).filter((rows) => !canFitInlineNotes(rows, layout))
    .flatMap((rows) => rows.map((row) => row.char))
    .filter((char) => byChar.has(char) && !seen.has(char) && seen.add(char))
    .map((char) => byChar.get(char));
}

export function canFitInlineNotes(rows, layout = getWorksheetLayout()) {
  if (!rows.length || rows.length > 2) return false;
  const lastRow = layoutWorksheetRows(rows, { layout }).at(-1);
  return lastRow.y + layout.pitch - 2 <= 210;
}

export function layoutWorksheetRows(rows, { layout = WORKSHEET_ROW } = {}) {
  let offset = 0;
  return rows.map((row) => {
    const showSentence = Boolean(row.sentence && row.charIndex === 0);
    const sentenceY = showSentence ? layout.top + offset : null;
    if (showSentence) offset += layout.sentenceHeaderHeight;
    const y = layout.top + offset;
    offset += layout.pitch;
    return { ...row, y, sentenceY };
  });
}

export function parseWritingWords(input, { sentenceMode = false } = {}) {
  const entries = input.split(/\r?\n/).flatMap((line) => {
    const hanzi = [...line.matchAll(/\p{Script=Han}/gu)].map(([char]) => char).join("");
    const hasWordSeparators = /[,，、;；]/u.test(line);
    const isSentence = hanzi.length > 1 && (sentenceMode || /[。！？!?]/u.test(line)
      || (!hasWordSeparators && hanzi.length >= 5)
      || (!hasWordSeparators && hanzi.length >= 3 && /^[我你他她它]/u.test(hanzi))
      || (!hasWordSeparators && hanzi.length >= 3 && /[吗呢吧]$/u.test(hanzi)));
    if (isSentence && hanzi) {
      const display = line.replace(/[^\p{Script=Han}\s，。！？!?；;、]/gu, "").trim().replace(/\s+/g, " ");
      const syllables = pinyin(display, { type: "array", toneType: "symbol" });
      const readings = [...display].flatMap((char, index) => /\p{Script=Han}/u.test(char) ? [syllables[index]] : []);
      return [{ text: hanzi, display, sentence: true, pinyin: readings.join(" "), readings }];
    }
    return line.split(/[,，、;；]+/).map((part) => [...part.matchAll(/\p{Script=Han}/gu)].map(([char]) => char).join(""))
      .filter(Boolean);
  });
  const words = entries.map((entry) => typeof entry === "string" ? entry : entry.text);
  const characters = words.reduce((total, word) => total + [...word].length, 0);
  return { words, entries, characters, valid: characters > 0 };
}

const strokeCache = new Map();

async function fetchStrokes(char) {
  const filename = `${encodeURIComponent(char)}.json`;
  const base = import.meta.env?.BASE_URL || "/";
  for (const url of [`${base}strokes/${filename}`, `https://cdn.jsdelivr.net/npm/hanzi-writer-data@2.0.1/${filename}`]) {
    try {
      const response = await fetch(url, { signal: AbortSignal.timeout(6500) });
      if (!response.ok) continue;
      const data = await response.json();
      if (Array.isArray(data.strokes) && data.strokes.length) return data.strokes;
    } catch {
      // Try the next source, including when the current one times out.
    }
  }
  return null;
}

export async function loadStrokeData(characters) {
  const unique = [...new Set(characters)];
  const entries = new Array(unique.length);
  let next = 0;
  await Promise.all(Array.from({ length: Math.min(12, unique.length) }, async () => {
    while (next < unique.length) {
      const index = next++;
      const char = unique[index];
      if (!strokeCache.has(char)) strokeCache.set(char, fetchStrokes(char));
      const strokes = await strokeCache.get(char);
      if (!strokes) strokeCache.delete(char);
      entries[index] = [char, strokes];
    }
  }));
  return Object.fromEntries(entries);
}

function line(ctx, x1, y1, x2, y2) {
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();
}

function drawGrid(ctx, x, y, size) {
  ctx.strokeStyle = "#c9c9c9";
  ctx.lineWidth = 0.22;
  ctx.setLineDash([]);
  ctx.strokeRect(x, y, size, size);
  ctx.strokeStyle = "#dedede";
  ctx.lineWidth = 0.14;
  line(ctx, x, y, x + size, y + size);
  line(ctx, x + size, y, x, y + size);
  line(ctx, x + size / 2, y, x + size / 2, y + size);
  line(ctx, x, y + size / 2, x + size, y + size / 2);
}

function drawStrokeStep(ctx, strokes, step, x, y, size) {
  ctx.save();
  // Hanzi Writer paths have a Y-up 1024-unit coordinate system and a 900-unit baseline.
  ctx.translate(x, y + size * 0.879);
  ctx.scale(size / 1024, -size / 1024);
  for (let i = 0; i <= step; i++) {
    ctx.fillStyle = i === step ? "#ae655b" : "#555052";
    ctx.fill(new Path2D(strokes[i]));
  }
  ctx.restore();
}

function drawGridModel(ctx, strokes, x, y, size, fill) {
  ctx.save();
  const glyphSize = size * 0.97;
  ctx.translate(x + (size - glyphSize) / 2, y + 0.7 + glyphSize * 900 / 1024);
  ctx.scale(glyphSize / 1024, -glyphSize / 1024);
  ctx.fillStyle = fill;
  strokes.forEach((stroke) => ctx.fill(new Path2D(stroke)));
  ctx.restore();
}

function drawCharacterRow(ctx, char, y, strokes, layout) {
  const startX = 14;
  const size = layout.gridSize;
  const gridX = startX + (182 - layout.gridCount * size) / 2;

  if (strokes?.length) {
    const stepSize = Math.min(layout.strokesMaxSize, 174 / strokes.length - 0.7);
    for (let i = 0; i < strokes.length; i++) {
      drawStrokeStep(ctx, strokes, i, startX + i * (stepSize + 0.7), y + layout.strokesTop, stepSize);
    }
  } else {
    ctx.fillStyle = "#979797";
    ctx.font = '3.2px "Noto Serif SC", "SimSun", serif';
    ctx.textAlign = "left";
    ctx.fillText("笔顺暂不可用 / Stroke guide unavailable", startX, y + layout.strokesTop + 5);
  }

  for (let gridRow = 0; gridRow < layout.gridRows; gridRow++) {
    const gridY = y + layout.gridTop + gridRow * (size + layout.gridRowGap);
    for (let i = 0; i < layout.gridCount; i++) {
      const x = gridX + i * size;
      drawGrid(ctx, x, gridY, size);
      if (gridRow === 0 && i < layout.modelCount) {
        const fill = i === 0 ? "#343236" : "#d2d2d2";
        if (strokes?.length) {
          drawGridModel(ctx, strokes, x, gridY, size, fill);
        } else {
          ctx.fillStyle = fill;
          ctx.font = `${size * 12.3 / 16.5}px "Worksheet Brush", "KaiTi", "Noto Serif SC", serif`;
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.fillText(char, x + size / 2, gridY + size / 2 + 0.4, size - 1);
        }
      }
    }
  }
  ctx.textBaseline = "alphabetic";
}

function makePage(dpi, pageNumber, title) {
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(PAGE_WIDTH_MM * dpi / 25.4);
  canvas.height = Math.round(PAGE_HEIGHT_MM * dpi / 25.4);
  const ctx = canvas.getContext("2d", { alpha: false });
  ctx.scale(canvas.width / PAGE_WIDTH_MM, canvas.height / PAGE_HEIGHT_MM);
  ctx.fillStyle = "#fff";
  ctx.fillRect(0, 0, PAGE_WIDTH_MM, PAGE_HEIGHT_MM);
  ctx.fillStyle = "#24212a";
  ctx.textAlign = "left";
  ctx.font = '6px "Worksheet Brush", "KaiTi", serif';
  ctx.fillText(title || "汉字书写练习", 14, 20, 135);
  ctx.font = '3.1px "Worksheet Pinyin", Georgia, serif';
  ctx.fillStyle = "#777";
  WORKSHEET_HEADER_FIELDS.forEach(({ label, x, lineStart, lineEnd }) => {
    ctx.fillText(`${label}:`, x, 27);
    ctx.strokeStyle = "#999";
    ctx.lineWidth = 0.18;
    line(ctx, lineStart, 27.6, lineEnd, 27.6);
  });
  ctx.strokeStyle = "#e5e5e5";
  ctx.lineWidth = 0.24;
  line(ctx, 14, 31, 196, 31);
  ctx.textAlign = "right";
  ctx.font = "3px Arial, sans-serif";
  ctx.fillText(String(pageNumber), 196, 288);
  return { canvas, ctx };
}

function drawInlineNotes(ctx, rows, analysis, options, startY) {
  const { language } = options;
  const lookup = new Map(analysis.map((entry) => [entry.char, entry]));
  let y = startY + 6;
  ctx.fillStyle = "#252329";
  ctx.font = "5px Arial, sans-serif";
  ctx.fillText(language === "vi" ? "Ghi chú chữ Hán" : "Character notes", 14, y);
  y += 4;
  ctx.strokeStyle = "#dddddd";
  line(ctx, 14, y, 196, y);
  const entries = [...new Set(rows.map((row) => row.char))].map((char) => lookup.get(char)).filter(Boolean);
  const columnWidth = entries.length > 1 ? 84 : 176;
  for (const [index, entry] of entries.entries()) {
    const x = 14 + index * 93;
    let noteY = y + 7;
    ctx.fillStyle = "#252329";
    ctx.font = '5px "Worksheet Brush", serif';
    ctx.fillText(entry.char, x + 1, noteY);
    ctx.font = '3.8px "Worksheet Pinyin", Arial, sans-serif';
    ctx.fillText(entry.pinyin, x + 11, noteY);
    noteY += 5;
    ctx.font = "3.2px Arial, sans-serif";
    for (const block of getAnalysisBlocks(entry, options)) {
      let text = "";
      for (const symbol of block) {
        if (text && ctx.measureText(text + symbol).width > columnWidth) {
          ctx.fillText(text, x + 3, noteY);
          noteY += 4.3;
          text = "";
        }
        text += symbol;
      }
      if (text) { ctx.fillText(text, x + 3, noteY); noteY += 4.3; }
    }
  }
  ctx.fillStyle = "#888";
  ctx.font = "2.5px Arial, sans-serif";
  ctx.fillText("Make Me a Hanzi · LGPL-3.0+", 14, 288);
}

export function renderWorksheetPages(words, strokesByCharacter, { dpi = 110, title = "", meanings = {}, showMeanings = false, analysis = [], showRadical = false, showStory = false, notePlacement = "separate", language = "en", gridRows = 2, pageLimit = Infinity } = {}) {
  const inlineNotes = notePlacement === "inline" && (showRadical || showStory);
  const layout = getWorksheetLayout({ gridRows });
  return paginateWritingWords(words, { layout }).slice(0, pageLimit).map((rows, pageIndex) => {
    const { canvas, ctx } = makePage(dpi, pageIndex + 1, title);
    const positioned = layoutWorksheetRows(rows, { layout });
    positioned.forEach(({ word, wordIndex, char, charIndex, sentence, sentencePinyin, reading, y, sentenceY }, rowIndex) => {
      if (sentenceY !== null) {
        ctx.textAlign = "left";
        ctx.fillStyle = "#666";
        ctx.font = "4.2px Arial, sans-serif";
        ctx.fillText(`${wordIndex + 1}.`, 14, sentenceY + layout.headerBaseline);
        ctx.fillStyle = "#252329";
        ctx.font = `${layout.headerFont}px "Worksheet Brush", "KaiTi", serif`;
        ctx.fillText(sentence, 23, sentenceY + layout.headerBaseline, 90);
        ctx.fillStyle = "#74747c";
        ctx.font = `${layout.pinyinFont}px "Worksheet Pinyin", "Noto Sans", sans-serif`;
        ctx.fillText(sentencePinyin, 117, sentenceY + layout.headerBaseline, 78);
      }
      const firstOnPage = rowIndex === 0 || charIndex === 0;
      const columns = getWorksheetMeaningColumns(showMeanings && (sentence ? charIndex === 0 || rowIndex === 0 : firstOnPage) ? meanings[word] : null);
      ctx.textAlign = "left";
      ctx.fillStyle = "#666";
      ctx.font = "4.2px Arial, sans-serif";
      ctx.fillText(sentence ? "–" : firstOnPage ? `${wordIndex + 1}.` : "–", 14, y + layout.headerBaseline);
      ctx.fillStyle = "#252329";
      ctx.font = `${layout.headerFont}px "Worksheet Brush", "KaiTi", serif`;
      ctx.fillText(sentence ? char : firstOnPage ? word : char, 23, y + layout.headerBaseline, columns.wordWidth);
      if (sentence || firstOnPage) {
        ctx.fillStyle = "#74747c";
        ctx.font = `${layout.pinyinFont}px "Worksheet Pinyin", "Noto Sans", sans-serif`;
        ctx.fillText(sentence ? reading : getWorksheetPinyin(word), columns.pinyinX, y + layout.headerBaseline, columns.pinyinWidth);
      }
      if (columns.en || columns.vi) {
        ctx.fillStyle = "#74747c";
        ctx.font = `${layout.pinyinFont}px "Worksheet Pinyin", "Worksheet Fallback", sans-serif`;
        if (columns.en) ctx.fillText(`EN: ${columns.en}`, columns.enX, y + layout.headerBaseline, columns.enWidth);
        if (columns.vi) ctx.fillText(`VI: ${columns.vi}`, columns.viX, y + layout.headerBaseline, columns.viWidth);
      }
      drawCharacterRow(ctx, char, y, strokesByCharacter[char], layout);
    });
    if (inlineNotes && canFitInlineNotes(rows, layout)) drawInlineNotes(ctx, rows, analysis, { showRadical, showStory, language }, positioned.at(-1).y + layout.pitch - 2);
    return canvas;
  });
}
