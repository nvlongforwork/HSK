// Illustrations for HSK 1 Lesson 14 «我看了一个电影». Run: node scripts/art/hsk1-14.mjs
import { writeFileSync, mkdirSync } from "node:fs";
import { wangyifei, baijiayue, chentianzhong, liuming, wangyixue, liuxiaoxue, liuxiaoming, annie, boy, boy2, girl, girl2, girl3 } from "./cast.mjs";
import { svg, place, portrait, outdoor, classroom, plain, sparkle, heart, note, waveLines, arrow, desk, openBook, W, H } from "./kit.mjs";

const out = new URL("../../lessons/hsk1-14/img/", import.meta.url).pathname;
mkdirSync(out, { recursive: true });

const INK = "#3A2A22";
const FONT = "'PingFang SC','Microsoft YaHei','Noto Sans CJK SC',sans-serif";

/* ---------- Local props and backgrounds ---------- */

function trainSide(x, y, s = 1, moving = false) {
  return place(x, y, s, `${moving ? `<g stroke="#94A3B8" stroke-width="5" stroke-linecap="round">${[-40, -62, -84].map((ly, i) => `<line x1="${132 + i * 8}" y1="${ly}" x2="${180 + i * 14}" y2="${ly}"/>`).join("")}</g>` : ""}
    <path d="M-150 -4 L-150 -92 Q-150 -104 -138 -104 L96 -104 Q150 -100 160 -40 L162 -4 Z" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="3"/>
    <path d="M-150 -40 L160 -40 L162 -26 L-150 -26 Z" fill="#E5484D"/>
    <path d="M110 -98 Q146 -92 154 -54 L110 -54 Z" fill="#7DD3FC"/>
    <g fill="#7DD3FC">${[-132, -92, -52, -12, 28, 68].map((wx) => `<rect x="${wx}" y="-90" width="30" height="30" rx="5"/>`).join("")}</g>
    <rect x="-150" y="-4" width="312" height="8" fill="#475569"/>
    <g fill="#334155">${[-120, -70, 40, 100].map((cx) => `<circle cx="${cx}" cy="6" r="10"/>`).join("")}</g>`);
}

const rails = () => `<rect y="214" width="${W}" height="8" fill="#94A3B8"/><g fill="#A16207">${Array.from({ length: 14 }, (_, i) => `<rect x="${i * 30}" y="222" width="18" height="6" rx="2"/>`).join("")}</g>`;

function trainInside() {
  return `<rect width="${W}" height="${H}" fill="#E7EEF7"/>
  ${[30, 160, 290].map((x) => `<rect x="${x}" y="30" width="96" height="70" rx="12" fill="#BFE6FF" stroke="#94A3B8" stroke-width="4"/><path d="M${x + 4} 88 Q${x + 40} 62 ${x + 92} 80 L${x + 92} 96 L${x + 4} 96Z" fill="#A6D88A"/>`).join("")}
  <rect y="182" width="${W}" height="${H - 182}" fill="#CBD5E1"/>`;
}
// Seat backs drawn in front of seated passengers hide their legs.
const seatRow = (y = 190) => `<g>${[60, 145, 255, 340].map((x) => `<rect x="${x - 40}" y="${y}" width="80" height="62" rx="12" fill="#2F80ED"/><rect x="${x - 34}" y="${y + 6}" width="68" height="10" rx="5" fill="#5BA0F2"/>`).join("")}</g>`;

const zzz = (x, y, s = 1) => `<g fill="#7C5CFF" font-family="Arial, sans-serif" font-weight="800"><text x="${x}" y="${y}" font-size="${18 * s}">Z</text><text x="${x + 13 * s}" y="${y - 13 * s}" font-size="${14 * s}">z</text><text x="${x + 24 * s}" y="${y - 24 * s}" font-size="${11 * s}">z</text></g>`;

const clock = (x, y, r = 24, h = 12, m = 0, face = "#fff") => {
  const ha = ((h % 12) + m / 60) * 30 - 90, ma = m * 6 - 90, rad = Math.PI / 180;
  return `<g><circle cx="${x}" cy="${y}" r="${r}" fill="${face}" stroke="${INK}" stroke-width="3"/>${[0, 90, 180, 270].map((a) => `<circle cx="${x + Math.cos(a * rad) * r * 0.78}" cy="${y + Math.sin(a * rad) * r * 0.78}" r="2" fill="${INK}"/>`).join("")}
    <line x1="${x}" y1="${y}" x2="${x + Math.cos(ha * rad) * r * 0.5}" y2="${y + Math.sin(ha * rad) * r * 0.5}" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>
    <line x1="${x}" y1="${y}" x2="${x + Math.cos(ma * rad) * r * 0.75}" y2="${y + Math.sin(ma * rad) * r * 0.75}" stroke="#E5484D" stroke-width="3" stroke-linecap="round"/></g>`;
};

const bubble = (x, y, w, h, inner = "", tail = -1) => `<g><path d="M${x + tail * w * 0.2} ${y + h / 2 - 2} l${tail * 14} 16 l${-tail * 4} -18Z" fill="#fff" stroke="#E2E8F0" stroke-width="2"/><rect x="${x - w / 2}" y="${y - h / 2}" width="${w}" height="${h}" rx="${h / 2.2}" fill="#fff" stroke="#E2E8F0" stroke-width="2"/>${inner}</g>`;
const squiggles = (x, y, n = 3, w = 40) => `<g stroke="#94A3B8" stroke-width="3" stroke-linecap="round" fill="none">${Array.from({ length: n }, (_, i) => `<path d="M${x - w / 2} ${y - 8 + i * 9} q${w / 4} -5 ${w / 2} 0 t${w / 2} 0"/>`).join("")}</g>`;
const think = (x, y, r, inner) => `<g><circle cx="${x - r * 0.9}" cy="${y + r * 1.05}" r="${r * 0.12}" fill="#fff" stroke="#E2E8F0" stroke-width="2"/><circle cx="${x - r * 0.65}" cy="${y + r * 0.8}" r="${r * 0.2}" fill="#fff" stroke="#E2E8F0" stroke-width="2"/><ellipse cx="${x}" cy="${y}" rx="${r * 1.2}" ry="${r}" fill="#fff" stroke="#E2E8F0" stroke-width="2"/>${inner}</g>`;
const qmark = (x, y, size = 30, color = "#E5484D") => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Arial, sans-serif" font-weight="900" font-size="${size}" fill="${color}">?</text>`;
const check = (x, y, s = 1, color = "#22A565") => `<g transform="translate(${x} ${y}) scale(${s})"><circle r="16" fill="${color}"/><path d="M-8 0 L-2 6 L9 -6" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`;
const bookProp = (x, y, color = "#2FA4E7", s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-14" y="-11" width="28" height="22" rx="2" fill="${color}"/><rect x="-14" y="-11" width="5" height="22" fill="#000" opacity=".15"/><rect x="-5" y="-6" width="14" height="3" rx="1" fill="#fff" opacity=".8"/></g>`;
const soundWaves = (x, y, dir = 1, color = "#2FA4E7") => `<g fill="none" stroke="${color}" stroke-width="3.5" stroke-linecap="round">${[10, 20, 30].map((r) => `<path d="M${x + dir * r * 0.5} ${y - r} q${dir * r} ${r} 0 ${r * 2}"/>`).join("")}</g>`;
// Headphones over a kid's head (feet at x, y; scale s).
const headphones = (x, y, s = 1, color = "#E5484D") => place(x, y, s, `<path d="M-40 -110 Q-40 -160 0 -160 Q40 -160 40 -110" stroke="${color}" stroke-width="7" fill="none"/><rect x="-48" y="-122" width="14" height="26" rx="6" fill="${color}"/><rect x="34" y="-122" width="14" height="26" rx="6" fill="${color}"/>`);
const pencil = (x, y, s = 1) => `<g transform="translate(${x} ${y}) rotate(-35) scale(${s})"><rect x="-4" y="-30" width="8" height="40" fill="#FFC53D"/><path d="M-4 10 L0 20 L4 10Z" fill="#F4C3A3"/><rect x="-4" y="-34" width="8" height="5" fill="#FF8FB1"/></g>`;
const paperGrid = (x, y, w, ch, color = "#B4232C") => `<g><rect x="${x - w / 2}" y="${y - w / 2}" width="${w}" height="${w}" fill="#FFFDF5" stroke="#E5484D" stroke-width="3"/><path d="M${x - w / 2} ${y} H${x + w / 2} M${x} ${y - w / 2} V${y + w / 2}" stroke="#F5B5B8" stroke-width="2" stroke-dasharray="6 5"/><text x="${x}" y="${y + w * 0.3}" text-anchor="middle" font-family="${FONT}" font-size="${w * 0.78}" font-weight="700" fill="${color}">${ch}</text></g>`;
function calendar(x, y, label, color = "#E5484D", s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-44" y="-50" width="88" height="96" rx="8" fill="#fff" stroke="#E2E8F0" stroke-width="3"/><rect x="-44" y="-50" width="88" height="26" rx="8" fill="${color}"/><rect x="-44" y="-32" width="88" height="8" fill="${color}"/>
    <text x="0" y="-31" text-anchor="middle" font-family="Arial, sans-serif" font-weight="800" font-size="16" fill="#fff">${label}</text>
    <g fill="#CBD5E1">${Array.from({ length: 12 }, (_, i) => `<rect x="${-34 + (i % 4) * 18}" y="${-14 + Math.floor(i / 4) * 18}" width="12" height="12" rx="2"/>`).join("")}</g></g>`;
}
function school(x, y, s = 1, { tall = false, color = "#FFF1DC", roof = "#E5484D" } = {}) {
  const h = tall ? 130 : 90;
  return place(x, y, s, `<rect x="-90" y="${-h}" width="180" height="${h}" fill="${color}"/><rect x="-96" y="${-h - 10}" width="192" height="14" rx="3" fill="${roof}"/>
    <g fill="#9FD3F5">${Array.from({ length: tall ? 12 : 8 }, (_, i) => `<rect x="${-76 + (i % 4) * 40}" y="${-h + 14 + Math.floor(i / 4) * 34}" width="26" height="20" rx="3"/>`).join("")}</g>
    <rect x="-16" y="-44" width="32" height="44" rx="3" fill="#B97A4A"/>
    <g transform="translate(70 ${-h - 46})"><rect width="3" height="40" fill="#8B5A2B"/><path d="M3 2 L32 9 L3 16 Z" fill="#E5484D"/></g>`);
}
const nightRoom = () => `<rect width="${W}" height="${H}" fill="#2C3E63"/><rect x="40" y="30" width="96" height="70" rx="6" fill="#1B2742" stroke="#475569" stroke-width="4"/><circle cx="104" cy="58" r="14" fill="#FFF1C9"/><circle cx="97" cy="53" r="13" fill="#1B2742"/>${[[56, 44], [72, 82], [120, 86]].map(([sx, sy]) => sparkle(sx, sy, 0.35, "#FFF1C9")).join("")}<rect y="188" width="${W}" height="${H - 188}" fill="#3B4A6B"/>`;
const sofa = (x, y, w = 220) => `<g><rect x="${x - w / 2}" y="${y - 70}" width="${w}" height="50" rx="16" fill="#A78BFA"/><rect x="${x - w / 2 - 12}" y="${y - 50}" width="24" height="56" rx="10" fill="#8B5CF6"/><rect x="${x + w / 2 - 12}" y="${y - 50}" width="24" height="56" rx="10" fill="#8B5CF6"/><rect x="${x - w / 2}" y="${y - 24}" width="${w}" height="30" rx="8" fill="#8B5CF6"/></g>`;
const frame = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-34" y="-28" width="68" height="56" rx="4" fill="#8B5A2B"/><rect x="-27" y="-21" width="54" height="42" fill="#FFF1DC"/><circle cx="-10" cy="-2" r="8" fill="#FFDCC4"/><circle cx="12" cy="2" r="6" fill="#FFDCC4"/><rect x="-18" y="6" width="16" height="12" rx="3" fill="#FF8FB1"/><rect x="6" y="8" width="12" height="10" rx="3" fill="#FFC53D"/></g>`;
const cat = (x, y, s = 1, color = "#F2A65A") => `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="-16" rx="24" ry="16" fill="${color}"/><circle cx="18" cy="-34" r="14" fill="${color}"/><path d="M8 -44 L10 -56 L18 -46 M22 -46 L30 -56 L30 -42" fill="${color}"/><circle cx="14" cy="-36" r="2" fill="${INK}"/><circle cx="23" cy="-36" r="2" fill="${INK}"/><path d="M-22 -18 Q-40 -30 -34 -44" stroke="${color}" stroke-width="6" fill="none" stroke-linecap="round"/></g>`;
const dog = (x, y, s = 1, color = "#C08A5B") => `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="-18" rx="26" ry="16" fill="${color}"/><circle cx="22" cy="-34" r="14" fill="${color}"/><ellipse cx="14" cy="-38" rx="6" ry="12" fill="#8B5A2B"/><circle cx="26" cy="-36" r="2" fill="${INK}"/><circle cx="35" cy="-30" r="3" fill="${INK}"/><rect x="-20" y="-6" width="7" height="12" fill="${color}"/><rect x="12" y="-6" width="7" height="12" fill="${color}"/></g>`;
const noTalking = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><circle r="30" fill="#fff" stroke="#E5484D" stroke-width="6"/>${bubble(0, -2, 34, 24, squiggles(0, -2, 2, 18))}<line x1="-21" y1="21" x2="21" y2="-21" stroke="#E5484D" stroke-width="6" stroke-linecap="round"/></g>`;
const brush = (x, y, s = 1) => `<g transform="translate(${x} ${y}) rotate(25) scale(${s})"><rect x="-4" y="-48" width="8" height="48" rx="3" fill="#8B5A2B"/><path d="M-6 0 Q0 22 6 0Z" fill="#1F1A17"/></g>`;
const plate = (x, y, s = 1, empty = false) => `<g transform="translate(${x} ${y}) scale(${s})"><ellipse rx="62" ry="22" fill="#fff" stroke="#CBD5E1" stroke-width="3"/>${empty ? `<ellipse cx="-14" cy="-2" rx="8" ry="3" fill="#E7B57A" opacity=".6"/><ellipse cx="18" cy="4" rx="5" ry="2" fill="#FFC53D" opacity=".6"/>` : `<rect x="-40" y="-16" width="44" height="24" rx="6" fill="#E7B57A"/><ellipse cx="22" cy="-4" rx="24" ry="13" fill="#fff"/><circle cx="22" cy="-6" r="8" fill="#FFB020"/>`}</g>`;

/* ---------- Cast helpers ---------- */
const kids5 = (y, s, opts = []) => [[60, girl], [130, boy2], [200, girl2], [270, boy], [340, girl3]].map(([x, f], i) => place(x, y, s, f(opts[i] || {}))).join("");

const scenes = {
  // New words, Text 1
  shang: svg(outdoor({ building: false, tree: false }) + rails() + trainSide(250, 212, 0.95) +
    `<rect x="203" y="124" width="30" height="88" fill="#475569"/>` +
    place(140, 222, 0.9, girl({ right: "point", left: "down", backpack: "#7C5CFF", mouth: "open" })) + arrow(110, 50, 70, "#22A565")),
  huoche: svg(outdoor({ building: false }) + rails() + trainSide(210, 212, 1.05) + sparkle(330, 70, 0.8)),
  zhongwu: svg(outdoor({ building: false }) + clock(300, 110, 34, 12, 0) + place(150, 224, 1, boy({ left: "front", right: "front", mouth: "open" })) + `<ellipse cx="150" cy="190" rx="30" ry="9" fill="#fff" stroke="#CBD5E1" stroke-width="2"/><circle cx="150" cy="184" r="9" fill="#FFF1C9"/>`),
  kai: svg(outdoor({ building: false, tree: false }) + rails() + trainSide(180, 212, 0.95, true) + place(372, 224, 0.68, girl3({ left: "wave", mouth: "open" })) + waveLines(354, 120, -1)),
  youxie: svg(trainInside() + `<ellipse cx="102" cy="124" rx="94" ry="70" fill="#FFE27A" opacity=".45"/>` + [[60, boy, "book"], [145, girl2, "book"], [255, boy2, "sleep"], [340, girl3, "sleep"]].map(([x, f, d], i) =>
      place(x, 214, 0.78, f(d === "book" ? { left: "book", right: "book", props: [["books", 1]], bookColor: i ? "#22A565" : "#E5484D" } : { eyes: "happy", left: "down", right: "down" }))).join("") + seatRow() +
    zzz(262, 108, 0.8) + zzz(346, 108, 0.8)),
  youde: svg(trainInside() + `<ellipse cx="298" cy="124" rx="94" ry="70" fill="#FFE27A" opacity=".45"/>` + [[60, boy, "book"], [145, girl2, "book"], [255, boy2, "sleep"], [340, girl3, "sleep"]].map(([x, f, d], i) =>
      place(x, 214, 0.78, f(d === "book" ? { left: "book", right: "book", props: [["books", 1]], bookColor: i ? "#22A565" : "#E5484D" } : { eyes: "happy", left: "down", right: "down" }))).join("") + seatRow() +
    zzz(262, 108, 0.8) + zzz(346, 108, 0.8)),
  le: svg(plain("#FFF6E8") + `<rect x="70" y="40" width="150" height="160" rx="12" fill="#fff" stroke="#E2E8F0" stroke-width="3"/>` +
    [70, 112, 154].map((cy) => `<rect x="90" y="${cy}" width="22" height="22" rx="4" fill="#fff" stroke="#22A565" stroke-width="3"/><path d="M94 ${cy + 11} l6 6 l10 -12" stroke="#22A565" stroke-width="4" fill="none" stroke-linecap="round"/><rect x="124" y="${cy + 7}" width="78" height="8" rx="4" fill="#CBD5E1"/>`).join("") +
    place(300, 224, 1, boy({ right: "thumb", left: "hip", eyes: "happy", mouth: "open" })) + sparkle(344, 70, 0.9)),

  // New words, Text 2
  xie: svg(classroom() + place(200, 214, 1.05, girl({ left: "front", right: "front", mouth: "smile" })) + desk(200, 172, 150) +
    `<rect x="150" y="160" width="70" height="14" rx="2" fill="#fff" stroke="#E2E8F0" stroke-width="2"/>` + pencil(214, 156, 0.9) + squiggles(178, 166, 1, 36)),
  dou: svg(classroom() + [[100, boy2], [200, girl], [300, boy]].map(([x, f]) => place(x, 226, 0.88, f({ left: "up", right: "down", mouth: "open", eyes: "happy" }))).join("") +
    [100, 200, 300].map((x) => check(x - 26, 56, 0.8)).join("")),
  tingjian: svg(classroom() + place(130, 226, 1, boy({ right: "up", left: "down", mouth: "open" })) +
    `<g transform="translate(300 128)"><rect x="-26" y="-34" width="52" height="68" rx="8" fill="#475569"/><circle cx="0" cy="-8" r="16" fill="#1F2937"/><circle cx="0" cy="-8" r="7" fill="#94A3B8"/><circle cx="0" cy="22" r="6" fill="#1F2937"/></g>` +
    soundWaves(262, 120, -1) + check(196, 48, 0.9)),
  buyao: svg(classroom() + place(300, 236, 0.9, wangyifei({ left: "palm", right: "down" })) + noTalking(120, 90, 1.25) +
    place(90, 226, 0.6, boy2({ mouth: "open" })) + place(160, 226, 0.6, girl2({ mouth: "open" }))),
  shuohua: svg(outdoor({ building: false }) + place(140, 224, 1, girl3({ right: "palm", mouth: "open" })) + place(270, 224, 1, boy({ left: "palm", mouth: "open" })) +
    bubble(120, 52, 74, 40, squiggles(120, 52, 2, 40), 1) + bubble(290, 70, 74, 40, squiggles(290, 70, 2, 40), -1)),
  ting: svg(outdoor({ building: false }) + place(200, 226, 1.1, girl2({ eyes: "happy", left: "down", right: "down" })) + headphones(200, 226, 1.1) +
    note(268, 70, 1.1) + note(130, 90, 0.9, "#2FA4E7") + note(286, 112, 0.7, "#E5484D")),
  naxie: svg(classroom() + place(110, 226, 1, girl({ right: "point", left: "hip" })) + think(128, 52, 26, qmark(128, 64, 32)) +
    `<rect x="190" y="150" width="190" height="10" rx="3" fill="#C98B5A"/>` + [["#E5484D", 214], ["#2FA4E7", 254], ["#22A565", 294], ["#FFC53D", 334]].map(([c, bx]) => `<rect x="${bx}" y="${104}" width="28" height="46" rx="3" fill="${c}"/><rect x="${bx + 6}" y="112" width="16" height="4" fill="#fff" opacity=".8"/>`).join("") +
    qmark(268, 96, 22) + qmark(348, 96, 22)),
  zi: svg(plain("#FFF6E8") + paperGrid(130, 118, 110, "大") + paperGrid(270, 118, 110, "人", "#2D3142") + sparkle(340, 50, 0.8)),
  hanyu: svg(outdoor({ building: false }) + place(140, 224, 1, annie({ right: "palm", mouth: "open" })) + place(280, 224, 1, chentianzhong({ left: "wave", mouth: "open" })) +
    bubble(160, 44, 92, 44, `<text x="160" y="54" text-anchor="middle" font-family="${FONT}" font-size="24" font-weight="700" fill="#E5484D">你好！</text>`, -1) +
    `<g transform="translate(330 40)"><rect x="-22" y="-14" width="44" height="30" fill="#E5484D"/><path d="M-14 -6 l2 5 h5 l-4 3 l2 5 l-5 -3 l-5 3 l2 -5 l-4 -3 h5z" fill="#FFDE00"/></g>`),
  hanzi: svg(plain("#FFF6E8") + `<rect x="70" y="40" width="190" height="160" fill="#E5484D" transform="rotate(-6 165 120)"/>` +
    `<text x="165" y="160" text-anchor="middle" font-family="${FONT}" font-size="110" font-weight="700" fill="#1F1A17" transform="rotate(-6 165 120)">春</text>` + brush(310, 150, 1.4) + `<ellipse cx="320" cy="206" rx="30" ry="9" fill="#1F1A17" opacity=".8"/>`),
  kanjian: svg(outdoor({ building: false }) + place(170, 226, 1.05, boy({ right: "front", left: "down", mouth: "open" })) +
    `<g transform="translate(210 112)"><circle r="20" fill="#C9F3FF" fill-opacity=".7" stroke="#475569" stroke-width="6"/><line x1="14" y1="14" x2="36" y2="36" stroke="#8B5A2B" stroke-width="8" stroke-linecap="round"/></g>` +
    `<g transform="translate(300 196)"><ellipse rx="10" ry="6" fill="#E5484D"/><circle cx="-4" cy="-2" r="1.5" fill="#1F1A17"/><circle cx="4" cy="-2" r="1.5" fill="#1F1A17"/></g>`),

  // New words, Text 3
  mingnian: svg(plain("#FFF6E8") + calendar(110, 120, "2026", "#94A3B8") + arrow(170, 120, 60, "#22A565") + calendar(290, 120, "2027", "#E5484D", 1.15) + sparkle(350, 46, 0.9)),
  shang2: svg(outdoor() + clock(330, 60, 22, 8, 0) + place(180, 224, 1, girl2({ left: "wave", backpack: "#E5484D", mouth: "open" })) + `<g transform="translate(250 96)"><path d="M-14 10 Q-14 -14 0 -14 Q14 -14 14 10 Z" fill="#FFC53D"/><circle cx="0" cy="13" r="4" fill="#B97A4A"/></g>` + waveLines(262, 92, 1, "#FFC53D")),
  zhongxue: svg(outdoor({ building: false, tree: false }) + school(220, 196, 1, { tall: true, color: "#E0F2FE", roof: "#2F80ED" }) + place(90, 226, 0.95, person14teen()) ),
  xiaoxue: svg(outdoor({ building: false, tree: false }) + school(220, 196, 1, { color: "#FFF1DC" }) + place(80, 226, 0.75, liuxiaoming({ left: "wave", backpack: "#22A565", scarf: true, mouth: "open" })) + place(130, 226, 0.75, girl({ right: "wave", backpack: "#E5484D", scarf: true }))),
  zhongxuesheng: svg(outdoor() + place(190, 230, 1.05, person14teen({ left: "wave", mouth: "open" }))),
  xiaoxuesheng: svg(outdoor() + place(190, 226, 0.95, liuxiaoming({ right: "wave", backpack: "#22A565", scarf: true, mouth: "open", eyes: "happy" }))),
  shangxue: svg(outdoor() + place(120, 226, 0.95, girl3({ right: "wave", backpack: "#7C5CFF", mouth: "open" })) + place(200, 226, 0.95, boy({ left: "down", right: "down", backpack: "#E5484D" })) + arrow(232, 150, 50, "#22A565")),
  tamen: svg(outdoor({ building: false }) + place(120, 224, 0.95, boy({ right: "wave" })) + place(200, 224, 0.95, girl({ left: "wave", eyes: "happy" })) + place(280, 224, 0.95, boy2({ left: "wave", mouth: "open" }))),
  "tamen-f": svg(outdoor({ building: false }) + place(120, 224, 0.95, girl3({ right: "wave" })) + place(200, 224, 0.95, girl({ left: "wave", eyes: "happy" })) + place(280, 224, 0.95, girl2({ left: "wave", mouth: "open" }))),
  "tamen-t": svg(outdoor({ building: false, tree: false }) + cat(90, 214, 1.3) + cat(200, 214, 1.1, "#9CA3AF") + dog(310, 214, 1.3)),
  wan: svg(nightRoom() + clock(300, 72, 30, 11, 30, "#FFF1C9") + place(200, 228, 1.05, girl3({ shirt: "#93C5FD", skirt: "#60A5FA", eyes: "happy", mouth: "open", left: "front", right: "down" })) + zzz(232, 70, 0.9)),

  // Dialogue scenes and speaking
  "scene-train-talk": svg(classroom() + place(130, 216, 0.85, baijiayue({ right: "palm", mouth: "open" })) + place(280, 216, 0.85, chentianzhong({ left: "palm", mouth: "open" })) + desk(205, 176, 230) + openBook(205, 172, 1)),
  "scene-class": svg(classroom({ board: "汉字" }) + place(320, 236, 0.82, wangyifei({ left: "palm", mouth: "open" })) +
    [[60, baijiayue], [140, annie], [220, chentianzhong]].map(([x, f], i) => place(x, 228, 0.66, f({ right: i === 2 ? "up" : "down", mouth: i === 2 ? "open" : "smile" }))).join("") + desk(60, 186, 66) + desk(140, 186, 66) + desk(220, 186, 66)),
  "scene-home": svg(nightRoom() + sofa(200, 220, 240) + place(140, 214, 0.82, liuming({ right: "hold", left: "hold" })) + place(262, 214, 0.82, wangyixue({ left: "hold", right: "down", eyes: "happy" })) + frame(200, 140, 0.9)),
  "sp-school": svg(outdoor() + place(150, 230, 0.95, liuxiaoxue({ right: "front", backpack: "#7C5CFF", mouth: "open" })) + place(210, 226, 0.72, liuxiaoming({ left: "front", backpack: "#22A565", eyes: "happy" })) + arrow(248, 150, 50, "#22A565")),
  "sp-class": svg(classroom() + [[60, girl], [140, boy2], [220, girl3], [300, boy]].map(([x, f]) => place(x, 222, 0.7, f({ left: "front", right: "front", mouth: "open", eyes: "happy" }))).join("") + [60, 140, 220, 300].map((x) => desk(x, 190, 70)).join("") + sparkle(350, 40, 0.8)),
  "sp-breakfast": svg(plain("#FFF6E8") + plate(130, 150, 1.2) + arrow(198, 150, 50, "#94A3B8") + plate(310, 150, 1.0, true) + check(350, 92, 1.1)),
  "sp-quiet": svg(classroom() + place(320, 236, 0.82, wangyifei({ left: "palm", right: "down" })) + noTalking(330, 46, 0.8) +
    [[60, boy2], [140, girl2], [220, boy]].map(([x, f]) => place(x, 222, 0.7, f({ mouth: "open" }))).join("") + [60, 140, 220].map((x) => desk(x, 190, 70)).join("") +
    bubble(60, 70, 50, 30, squiggles(60, 70, 2, 26)) + bubble(150, 60, 50, 30, squiggles(150, 60, 2, 26))),
};

// Middle-school student: a taller kid with a backpack.
function person14teen(o = {}) {
  return liuxiaoxue({ shirt: "#2F80ED", skirt: "#1E3A8A", backpack: "#F2781F", ...o });
}

const portraits = {
  "avatar-baijiayue": portrait(baijiayue({ mouth: "open" }), { bg: "#EDE9FE", scale: 1.2, y: 288 }),
  "avatar-chentianzhong": portrait(chentianzhong({ mouth: "open" }), { bg: "#FFEDD5", scale: 1.2, y: 288 }),
  "avatar-wangyifei": portrait(wangyifei({ eyes: "happy", mouth: "open" }), { bg: "#FFE3E0", scale: 1.2, y: 288 }),
  "avatar-liuming": portrait(liuming({ mouth: "open" }), { bg: "#E0E7FF", scale: 1.2, y: 288 }),
  "avatar-wangyixue": portrait(wangyixue({ mouth: "open" }), { bg: "#FFE4E6", scale: 1.2, y: 288 }),
};

const sortCards = {
  "c-boys": svg(outdoor({ building: false }) + place(150, 224, 1, boy({ right: "wave" })) + place(250, 224, 1, boy2({ left: "wave", mouth: "open" }))),
  "c-mixed": svg(outdoor({ building: false }) + place(150, 224, 1, girl({ right: "wave", eyes: "happy" })) + place(250, 224, 1, boy({ left: "wave" }))),
  "c-girls": svg(outdoor({ building: false }) + place(150, 224, 1, girl3({ right: "wave" })) + place(250, 224, 1, girl2({ left: "wave", mouth: "open" }))),
  "c-cats": svg(plain("#FFF6E8") + cat(140, 200, 1.5) + cat(270, 200, 1.4, "#9CA3AF")),
  "c-books": svg(plain("#FFF6E8") + bookProp(130, 140, "#E5484D", 2.6) + bookProp(270, 140, "#22A565", 2.6)),
  "c-dogs": svg(outdoor({ building: false, tree: false }) + dog(140, 210, 1.5) + dog(280, 210, 1.4, "#8B5A2B")),
};

for (const [name, content] of Object.entries({ ...scenes, ...portraits, ...sortCards })) writeFileSync(`${out}${name}.svg`, content);
console.log(`Wrote ${Object.keys(scenes).length + Object.keys(portraits).length + Object.keys(sortCards).length} illustrations to lessons/hsk1-14/img/`);
