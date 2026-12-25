// Builds each lesson into one self-contained HTML file (CSS, JS, images and audio inlined)
// so it opens offline by double-click, plus a home page that links the built lessons.
import { mkdirSync, readFileSync, readdirSync, existsSync, writeFileSync, copyFileSync } from "node:fs";
import { join, extname } from "node:path";
import vm from "node:vm";

const root = new URL("..", import.meta.url).pathname;
const read = (path) => readFileSync(join(root, path), "utf8");
const MIME = { ".webp": "image/webp", ".png": "image/png", ".jpg": "image/jpeg", ".svg": "image/svg+xml", ".mp3": "audio/mpeg" };

export const COURSE = [
  { id: "hsk1-01", zh: "AI小语，你好！", en: "Hello, AI Xiaoyu!", vi: "Chào AI Tiểu Ngữ!" },
  { id: "hsk1-02", zh: "我叫李文", en: "My name is Li Wen", vi: "Tôi tên là Lý Văn" },
  { id: "hsk1-03", zh: "我是中国人", en: "I'm Chinese", vi: "Tôi là người Trung Quốc" },
  { id: "hsk1-04", zh: "我有两个孩子", en: "I have two children", vi: "Tôi có hai đứa con" },
  { id: "hsk1-05", zh: "今天我休息", en: "I'm off today", vi: "Hôm nay tôi nghỉ" },
  { id: "hsk1-06", zh: "你的手机号是多少？", en: "What's your cell phone number?", vi: "Số điện thoại của bạn là bao nhiêu?" },
  { id: "hsk1-07", zh: "我晚上六点半下班", en: "I'll finish work at 6:30 in the evening", vi: "Tôi tan làm lúc sáu giờ rưỡi tối" },
  { id: "hsk1-08", zh: "我爸爸也在医院工作", en: "My father also works at a hospital", vi: "Bố tôi cũng làm việc ở bệnh viện" },
  { id: "hsk1-09", zh: "我明天上午在学校学习", en: "I'll be studying at school tomorrow morning", vi: "Sáng mai tôi học ở trường" },
  { id: "hsk1-10", zh: "这儿的苹果真便宜！", en: "The apples here are really affordable!", vi: "Táo ở đây rẻ thật!" },
  { id: "hsk1-11", zh: "我读大学呢", en: "I'm studying at university", vi: "Tôi đang học đại học" },
  { id: "hsk1-12", zh: "昨天下雪了", en: "It snowed yesterday", vi: "Hôm qua tuyết rơi" },
  { id: "hsk1-13", zh: "请给我一杯茶", en: "I'll have a cup of tea, please", vi: "Cho tôi một cốc trà" },
  { id: "hsk1-14", zh: "我看了一个电影", en: "I watched a movie", vi: "Tôi đã xem một bộ phim" },
  { id: "hsk1-15", zh: "大兴机场见！", en: "See you at Daxing Airport!", vi: "Hẹn gặp ở sân bay Đại Hưng!" },
];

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

function buildLesson(id) {
  const lesson = loadLesson(id);
  const assets = collectAssets(id);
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

function buildHome(built) {
  const cards = COURSE.map((c, i) => {
    const ready = built.includes(c.id);
    const inner = `<span class="n">${i + 1}</span><span class="zh" lang="zh-CN">${c.zh}</span><span class="tr" data-en="${c.en}" data-vi="${c.vi}">${c.en}</span>${ready ? "" : '<span class="soon" data-en="Coming soon" data-vi="Sắp ra mắt">Coming soon</span>'}`;
    return ready ? `<a class="lesson ready" href="lessons/${c.id}.html">${inner}</a>` : `<div class="lesson">${inner}</div>`;
  }).join("\n");
  return `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>HSK 1 · 新HSK教程 1</title>
<style>
:root{--red:#e5484d;--ink:#23233a;--ink2:#545775;--paper:#fff9f0;--line:#f0e2cc;--zh:"PingFang SC","Microsoft YaHei","Noto Sans CJK SC","Noto Sans SC",sans-serif}
*{box-sizing:border-box;margin:0}body{font-family:"Segoe UI",Arial,system-ui,sans-serif;background:var(--paper);color:var(--ink);padding:2rem 1rem}
main{max-width:64rem;margin:0 auto}header{display:flex;align-items:center;gap:1rem;flex-wrap:wrap;margin-bottom:1.5rem}
.badge{background:var(--red);color:#fff;font-weight:800;border-radius:.7rem;padding:.4rem .8rem}h1{font-family:var(--zh);font-size:2rem}
header p{color:var(--ink2);flex-basis:100%}.lang{margin-left:auto;border:2px solid var(--line);background:#fff;border-radius:.8rem;padding:.2rem;font:inherit;font-weight:700;cursor:pointer}
.lang span{display:inline-block;padding:.3rem .6rem;border-radius:.6rem}html[data-lang=en] .lang [data-l=en],html[data-lang=vi] .lang [data-l=vi]{background:var(--red);color:#fff}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(15rem,1fr));gap:1rem}
.lesson{display:flex;flex-direction:column;gap:.3rem;background:#fff;border-radius:1.1rem;padding:1rem 1.1rem;border:2px solid var(--line);color:inherit;text-decoration:none;opacity:.6}
.lesson.ready{opacity:1;border-color:var(--red);box-shadow:0 .4rem 1.2rem rgba(229,72,77,.15)}.lesson.ready:hover{transform:translateY(-2px)}
.n{width:2rem;height:2rem;border-radius:.6rem;background:var(--red);color:#fff;display:flex;align-items:center;justify-content:center;font-weight:800}
.zh{font-family:var(--zh);font-size:1.4rem;font-weight:800}.tr{color:var(--ink2)}.soon{font-size:.8rem;color:var(--ink2);font-weight:700}
</style></head>
<body><main>
<header><span class="badge">HSK 1</span><h1 lang="zh-CN">新HSK教程 1</h1>
<button class="lang" type="button" id="lang"><span data-l="en">EN</span><span data-l="vi">VI</span></button>
<p data-en="Interactive lessons for classroom and self-study. Each lesson works offline." data-vi="Bài giảng tương tác cho lớp học và tự học. Mỗi bài dùng được khi không có mạng.">Interactive lessons for classroom and self-study. Each lesson works offline.</p></header>
<div class="grid">
${cards}
</div></main>
<script>
let lang;try{lang=JSON.parse(localStorage.getItem("hsk-lesson:lang"))}catch{}lang=lang==="vi"?"vi":"en";
function apply(){document.documentElement.dataset.lang=lang;document.querySelectorAll("[data-en]").forEach(e=>{e.textContent=e.dataset[lang]})}
document.getElementById("lang").onclick=()=>{lang=lang==="en"?"vi":"en";try{localStorage.setItem("hsk-lesson:lang",JSON.stringify(lang))}catch{}apply()};apply();
</script></body></html>
`;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const out = join(root, "dist");
  mkdirSync(join(out, "lessons"), { recursive: true });
  mkdirSync(join(root, "releases"), { recursive: true });
  const built = [];
  for (const { id } of COURSE) {
    if (!existsSync(join(root, "lessons", id, "lesson.js"))) continue;
    const html = buildLesson(id);
    writeFileSync(join(out, "lessons", `${id}.html`), html);
    copyFileSync(join(out, "lessons", `${id}.html`), join(root, "releases", `${id}.html`));
    built.push(id);
    console.log(`Built ${id}.html (${(html.length / 1024 / 1024).toFixed(1)} MB)`);
  }
  writeFileSync(join(out, "index.html"), buildHome(built));
  console.log(`Home page lists ${built.length} ready lesson(s).`);
}
