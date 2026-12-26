// Writes a labelled placeholder picture for every entry in lessons/<id>/images.json whose
// artwork has not been delivered yet, so a lesson can be built and tried before the art exists.
// Usage: node scripts/placeholder-art.mjs hsk2-01 [hsk2-02 ...]
// images.json: [{ "file": "scene-airport.svg", "ratio": "5:3" | "1:1", "subject_vi": "...", ... }]
// A delivered picture (any file that is not one of these placeholders) is never overwritten.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MARK = "data-placeholder=\"1\"";
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;" })[c]);

export function wrap(text, max) {
  const words = String(text).split(/\s+/);
  const lines = [];
  let line = "";
  for (const w of words) {
    if ((line + " " + w).trim().length > max && line) { lines.push(line); line = w; } else line = (line + " " + w).trim();
  }
  if (line) lines.push(line);
  return lines;
}

// The label shows only the picture's number in images.json (the same number as in the Word
// picture list), never its subject: a picture quiz must not print its own answer.
export function placeholderSvg({ ratio = "5:3" }, number) {
  const square = ratio === "1:1";
  const [w, h] = square ? [300, 300] : [500, 300];
  const lines = [`Ảnh số ${number}`];
  const top = h / 2 - 6 - (lines.length - 1) * 11;
  const text = lines.map((l, i) => `<text x="${w / 2}" y="${top + i * 22}" font-size="17" font-weight="700" fill="#7a5c3e" text-anchor="middle">${esc(l)}</text>`).join("");
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" ${MARK}>`
    + `<rect width="${w}" height="${h}" fill="#fbf4e6"/>`
    + `<rect x="8" y="8" width="${w - 16}" height="${h - 16}" rx="16" fill="none" stroke="#d9c3a3" stroke-width="3" stroke-dasharray="10 8"/>`
    + `<g transform="translate(${w / 2 - 22} ${top - 64})" fill="none" stroke="#c9a77c" stroke-width="3"><rect width="44" height="34" rx="5"/><circle cx="13" cy="11" r="4"/><path d="M3 30l12-12 9 9 7-6 10 9"/></g>`
    + text
    + `<text x="${w / 2}" y="${h - 22}" font-size="12" fill="#a8896a" text-anchor="middle">Ảnh tạm – chờ tranh vẽ</text>`
    + `</svg>`;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  for (const id of process.argv.slice(2)) {
    const dir = join("lessons", id);
    const list = JSON.parse(readFileSync(join(dir, "images.json"), "utf8"));
    mkdirSync(join(dir, "img"), { recursive: true });
    let made = 0;
    for (const [i, item] of list.entries()) {
      const path = join(dir, "img", item.file);
      if (existsSync(path) && !readFileSync(path, "utf8").includes(MARK)) continue;
      writeFileSync(path, placeholderSvg(item, i + 1));
      made++;
    }
    console.log(`${id}: ${made} placeholder pictures (${list.length} listed)`);
  }
}
