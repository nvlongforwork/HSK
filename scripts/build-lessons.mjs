// Builds each ready lesson into one self-contained HTML file (CSS, JS, images and audio inlined)
// in public/lessons/, so the app can embed it and learners can download it for offline use.
import { mkdirSync, readFileSync, readdirSync, existsSync, writeFileSync } from "node:fs";
import { join, extname } from "node:path";
import vm from "node:vm";
import hsk1Lessons from "../src/data/hsk1.js";
import hsk2Lessons from "../src/data/hsk2.js";
import hsk3Lessons from "../src/data/hsk3.js";

const root = new URL("..", import.meta.url).pathname;
const read = (path) => readFileSync(join(root, path), "utf8");
const MIME = { ".webp": "image/webp", ".png": "image/png", ".jpg": "image/jpeg", ".svg": "image/svg+xml", ".mp3": "audio/mpeg" };

export const COURSE = [...hsk1Lessons, ...hsk2Lessons, ...hsk3Lessons].map((l) => ({ id: l.file.replace(/\.html$/, ""), file: l.file, ready: Boolean(l.ready) }));

export function loadLesson(id) {
  const sandbox = { window: {} };
  vm.runInNewContext(read(`lessons/${id}/lesson.js`), sandbox);
  return sandbox.window.LESSON;
}

export function collectAssets(id) {
  const assets = {};
  for (const folder of ["img", "audio"]) {
    const dir = join(root, "lessons", id, folder);
    if (!existsSync(dir)) continue;
    for (const file of readdirSync(dir)) {
      const type = MIME[extname(file)];
      if (!type) continue;
      assets[`${folder}/${file}`] = `data:${type};base64,${readFileSync(join(dir, file)).toString("base64")}`;
    }
  }
  return assets;
}

// Fails the build when the lesson names a clip or picture that is not in its folders.
export function checkReferences(lesson, assets) {
  const missing = [];
  const walk = (value) => {
    if (Array.isArray(value)) return value.forEach(walk);
    if (!value || typeof value !== "object") return;
    for (const [key, v] of Object.entries(value)) {
      if (key === "audio" && typeof v === "string" && !assets[`audio/${v}.mp3`]) missing.push(`audio/${v}.mp3`);
      if (["img", "image", "avatar"].includes(key) && typeof v === "string" && !assets[v]) missing.push(v);
      if (key === "imgs") v.forEach((p) => { if (!assets[p]) missing.push(p); });
      walk(v);
    }
  };
  walk(lesson);
  return [...new Set(missing)];
}

// Stroke-order data for characters used by "strokes" activities, so they animate offline.
export function strokeAssets(lesson) {
  const out = {};
  for (const a of lesson.activities.filter((x) => x.type === "strokes")) {
    for (const { char } of a.chars) {
      const file = join(root, "node_modules", "hanzi-writer-data", `${char}.json`);
      if (!existsSync(file)) throw new Error(`${lesson.id}: no stroke data for ${char}`);
      out[`strokes/${char}`] = JSON.stringify(JSON.parse(readFileSync(file, "utf8")).strokes);
    }
  }
  return out;
}

// Review questions may reuse an earlier lesson's files: "hsk1-02/img/x.svg" or audio "hsk1-02/w-word"
// (HSK 2 lessons may also reuse HSK 1 files).
export function crossAssets(lesson) {
  const out = {};
  const other = /^(hsk\d-\d\d)\/(.+)$/;
  const add = (key, file) => {
    if (!existsSync(file)) return;
    out[key] = `data:${MIME[extname(file)]};base64,${readFileSync(file).toString("base64")}`;
  };
  const walk = (value) => {
    if (Array.isArray(value)) return value.forEach(walk);
    if (!value || typeof value !== "object") return;
    for (const [key, v] of Object.entries(value)) {
      const m = typeof v === "string" && v.match(other);
      if (m && key === "audio") add(`audio/${v}.mp3`, join(root, "lessons", m[1], "audio", `${m[2]}.mp3`));
      if (m && ["img", "image", "avatar"].includes(key)) add(v, join(root, "lessons", m[1], m[2]));
      walk(v);
    }
  };
  walk(lesson);
  return out;
}

// Word pictures for the 300 New HSK 1 words live in the HSK-MEDIA repo; the engine shows them
// on vocabulary cards and falls back to the lesson's own drawing when offline.
const PHOTO_BASE = "https://raw.githubusercontent.com/nvlongforwork/hsk-media/main/images/hsk1/vocabulary/";
const PHOTOS = new Map(JSON.parse(read("src/data/hsk1VocabularyPictures.json")).map((w) => [w.hanzi, PHOTO_BASE + w.image]));
export function photoAssets(lesson) {
  const out = {};
  if (!String(lesson.id || "").startsWith("hsk1-")) return out;
  for (const w of lesson.words || []) if (PHOTOS.has(w.zh)) out[`photo:${w.zh}`] = PHOTOS.get(w.zh);
  return out;
}

function buildLesson(id) {
  const lesson = loadLesson(id);
  const assets = { ...collectAssets(id), ...strokeAssets(lesson), ...crossAssets(lesson), ...photoAssets(lesson) };
  const missing = checkReferences(lesson, assets);
  if (missing.length) throw new Error(`${id}: missing assets: ${missing.join(", ")}`);
  const safe = (text) => text.replace(/<\/script/gi, "<\\/script");
  return read("engine/template.html")
    .replace("{{TITLE}}", `${lesson.level} · ${lesson.title.zh}`)
    .replace("{{LEVEL}}", lesson.level)
    .replace("{{CSS}}", () => read("engine/lesson.css"))
    .replace("{{ASSETS}}", () => JSON.stringify(assets))
    .replace("{{DATA}}", () => safe(read(`lessons/${id}/lesson.js`)))
    .replace("{{ENGINE}}", () => safe(read("engine/lesson.js")));
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const out = join(root, "public", "lessons");
  mkdirSync(out, { recursive: true });
  // `node scripts/build-lessons.mjs hsk1-04` builds that lesson even before it is marked ready.
  const only = process.argv.slice(2);
  for (const { id, file, ready } of COURSE) {
    if (only.length ? !only.includes(id) : !ready) continue;
    const html = buildLesson(id);
    writeFileSync(join(out, file), html);
    console.log(`Built public/lessons/${file} (${(html.length / 1024 / 1024).toFixed(1)} MB)`);
  }
}
