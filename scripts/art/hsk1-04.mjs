// Illustrations for HSK 1 Lesson 4 «我有两个孩子». Run: node scripts/art/hsk1-04.mjs
import { writeFileSync, mkdirSync } from "node:fs";
import { wangyifei, wangyixue, liuming, liuxiaoxue, liuxiaoming, yangtongle, liwen, annie, elder, boy, boy2, girl, girl2, girl3 } from "./cast.mjs";
import { svg, place, person, portrait, outdoor, classroom, office, plain, sparkle, heart, waveLines, arrow, desk, W, H } from "./kit.mjs";

const out = new URL("../../lessons/hsk1-04/img/", import.meta.url).pathname;
mkdirSync(out, { recursive: true });

const ZH = "'PingFang SC','Microsoft YaHei','Noto Sans CJK SC',sans-serif";

/* ---------- Local backgrounds and props ---------- */

function livingRoom() {
  return `<rect width="${W}" height="${H}" fill="#FFF1E0"/>
  <rect y="172" width="${W}" height="${H - 172}" fill="#E9C9A3"/>
  <rect x="296" y="34" width="78" height="66" rx="5" fill="#fff"/><rect x="302" y="40" width="66" height="54" rx="3" fill="#BFE6FF"/>
  <line x1="335" y1="40" x2="335" y2="94" stroke="#fff" stroke-width="4"/>
  <rect x="40" y="44" width="56" height="42" rx="4" fill="#C98B5A"/><rect x="45" y="49" width="46" height="32" rx="2" fill="#FFE3B3"/>
  <circle cx="60" cy="62" r="6" fill="#FF8FB1"/><circle cx="74" cy="64" r="6" fill="#2FA4E7"/>
  <g><rect x="372" y="150" width="20" height="24" rx="4" fill="#E38B5A"/><path d="M382 150 C368 128 362 112 374 104 C380 122 384 132 382 150 C383 126 390 112 398 108 C400 126 392 138 382 150Z" fill="#3FAE6A"/></g>`;
}
const sofa = (x, y, w = 200) =>
  `<g><rect x="${x}" y="${y}" width="${w}" height="52" rx="18" fill="#7FB3D5"/><rect x="${x + 10}" y="${y - 36}" width="${w - 20}" height="44" rx="16" fill="#9CC7E4"/>
  <rect x="${x - 8}" y="${y - 10}" width="26" height="62" rx="12" fill="#6AA0C4"/><rect x="${x + w - 18}" y="${y - 10}" width="26" height="62" rx="12" fill="#6AA0C4"/></g>`;
const cup = (x, y, color = "#fff") =>
  `<g transform="translate(${x} ${y})"><rect x="-7" y="-9" width="14" height="16" rx="3" fill="${color}" stroke="#C9A27E" stroke-width="1.5"/><path d="M7 -5 q6 0 6 5 q0 5 -6 5" stroke="#C9A27E" stroke-width="2" fill="none"/><path d="M-2 -13 q2 -4 0 -7 M3 -13 q2 -4 0 -7" stroke="#C9C9C9" stroke-width="1.5" fill="none"/></g>`;
function bubble(x, y, w, h, inner, tail = "left") {
  const tx = tail === "left" ? x + 16 : x + w - 16;
  const dx = tail === "left" ? -10 : 10;
  return `<g><path d="M${tx - 8} ${y + h - 2} L${tx + dx} ${y + h + 14} L${tx + 8} ${y + h - 2}Z" fill="#fff" stroke="#E2D3BF" stroke-width="2"/>
    <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="14" fill="#fff" stroke="#E2D3BF" stroke-width="2"/><path d="M${tx - 7} ${y + h - 1} L${tx + 7} ${y + h - 1}" stroke="#fff" stroke-width="4"/>${inner}</g>`;
}
const qmark = (x, y, size = 30, color = "#E5484D") => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Arial, sans-serif" font-weight="900" font-size="${size}" fill="${color}">?</text>`;
const label = (x, y, text, size = 22, color = "#3A2A22") => `<text x="${x}" y="${y}" text-anchor="middle" font-family="${ZH}" font-weight="800" font-size="${size}" fill="${color}">${text}</text>`;
const badge = (x, y, text, color = "#E5484D", r = 14) => `<g><circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/><text x="${x}" y="${y + r * 0.36}" text-anchor="middle" font-family="Arial, sans-serif" font-weight="800" font-size="${r * 1.05}" fill="#fff">${text}</text></g>`;
function cake(x, y, candles = 5, s = 1) {
  const c = Array.from({ length: candles }, (_, i) => {
    const cx = -26 + (52 / Math.max(candles - 1, 1)) * i;
    return `<rect x="${cx - 2.5}" y="-46" width="5" height="16" rx="2" fill="${["#2FA4E7", "#FF8FB1", "#22A565", "#FFC53D", "#7C5CFF"][i % 5]}"/><path d="M${cx} -56 q4 5 0 9 q-4 -4 0 -9Z" fill="#FFB020"/>`;
  }).join("");
  return `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="2" rx="46" ry="7" fill="#000" opacity=".1"/><rect x="-40" y="-30" width="80" height="30" rx="6" fill="#FFB3C7"/><rect x="-40" y="-30" width="80" height="9" rx="4" fill="#fff"/>
    <g fill="#fff">${[-28, -14, 0, 14, 28].map((dx) => `<circle cx="${dx}" cy="-21" r="4"/>`).join("")}</g>${c}</g>`;
}
const baby = (x, y) => `<g transform="translate(${x} ${y})"><ellipse cx="0" cy="6" rx="20" ry="13" fill="#FFF3C4" stroke="#F1D58A" stroke-width="2"/><circle cx="-9" cy="-4" r="11" fill="#FFDCC4"/>
  <path d="M-13 -5 q2 -2 4 0 M-7 -5 q2 -2 4 0" stroke="#3A2A22" stroke-width="1.6" fill="none" stroke-linecap="round"/><ellipse cx="-15" cy="0" rx="2.5" ry="1.5" fill="#FF9AA6"/><path d="M-12 -14 q3 -4 6 0" stroke="#3B2A22" stroke-width="2" fill="none"/></g>`;
function bigHand(x, y, fingers = 3, s = 1) {
  const fx = [-22, -8, 6, 20];
  const f = fx.map((dx, i) => (i < fingers
    ? `<rect x="${dx - 6}" y="-78" width="13" height="48" rx="6.5" fill="#FFDCC4" stroke="#E9B596" stroke-width="2"/>`
    : `<rect x="${dx - 6}" y="-44" width="13" height="18" rx="6.5" fill="#FFDCC4" stroke="#E9B596" stroke-width="2"/>`)).join("");
  return `<g transform="translate(${x} ${y}) scale(${s})">${f}<rect x="-30" y="-40" width="58" height="52" rx="18" fill="#FFDCC4" stroke="#E9B596" stroke-width="2"/>
    <path d="M-30 -14 q-16 -14 -10 -26 q8 -4 14 10" fill="#FFDCC4" stroke="#E9B596" stroke-width="2"/><rect x="-24" y="10" width="46" height="24" rx="6" fill="#2FA4E7"/></g>`;
}
function calendar(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-70" y="-60" width="140" height="120" rx="12" fill="#fff" stroke="#E2D3BF" stroke-width="3"/>
    <rect x="-70" y="-60" width="140" height="34" rx="12" fill="#E5484D"/><rect x="-70" y="-40" width="140" height="14" fill="#E5484D"/>
    <text x="0" y="-36" text-anchor="middle" font-family="Arial, sans-serif" font-weight="800" font-size="20" fill="#fff">2026</text>
    <g fill="#F1E4D1">${Array.from({ length: 12 }, (_, i) => `<rect x="${-58 + (i % 4) * 30}" y="${-16 + Math.floor(i / 4) * 24}" width="24" height="18" rx="4"/>`).join("")}</g>
    <circle cx="0" cy="-37" r="34" fill="none" stroke="#FFC53D" stroke-width="4" stroke-dasharray="6 4"/>
    <rect x="-90" y="-68" width="22" height="22" rx="6" fill="#3A2A22"/><rect x="68" y="-68" width="22" height="22" rx="6" fill="#3A2A22"/></g>`;
}
const numberCard = (x, y, n, s = 1) =>
  `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-55" y="-70" width="110" height="140" rx="20" fill="#fff" stroke="#2FA4E7" stroke-width="5"/><text x="0" y="40" text-anchor="middle" font-family="Arial, sans-serif" font-weight="900" font-size="110" fill="#2F80ED">${n}</text></g>`;
const ball = (x, y, r = 16, c = "#E5484D") => `<g><circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/><path d="M${x - r} ${y} Q${x} ${y - r * 0.5} ${x + r} ${y}" stroke="#fff" stroke-width="3" fill="none"/></g>`;
const apple = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><circle cx="-6" cy="0" r="14" fill="#E5484D"/><circle cx="6" cy="0" r="14" fill="#E5484D"/><rect x="-1.5" y="-20" width="3" height="10" rx="1.5" fill="#7A4A2A"/><path d="M2 -16 q10 -8 14 -2 q-8 6 -14 2Z" fill="#3FAE6A"/></g>`;
const houseIcon = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-60" y="-50" width="120" height="80" rx="6" fill="#FFF1DC"/><path d="M-76 -46 L0 -100 L76 -46Z" fill="#E5484D"/><rect x="-14" y="-6" width="28" height="36" rx="3" fill="#B97A4A"/><rect x="-48" y="-36" width="24" height="20" rx="3" fill="#9FD3F5"/><rect x="24" y="-36" width="24" height="20" rx="3" fill="#9FD3F5"/></g>`;
const plus = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-18" y="-6" width="36" height="12" rx="6" fill="#FFC53D"/><rect x="-6" y="-18" width="12" height="36" rx="6" fill="#FFC53D"/></g>`;
const ageTag = (x, y, n) => `<g><rect x="${x - 26}" y="${y - 18}" width="52" height="34" rx="12" fill="#FFC53D"/><text x="${x}" y="${y + 7}" text-anchor="middle" font-family="Arial, sans-serif" font-weight="900" font-size="22" fill="#3A2A22">${n}</text></g>`;

/* ---------- People shortcuts ---------- */
const mother = (o = {}) => wangyixue(o);
const father = (o = {}) => liuming(o);
const son = (o = {}) => liuxiaoming(o);
const daughter = (o = {}) => liuxiaoxue(o);

const scenes = {
  /* Vocabulary */
  you: svg(outdoor({ building: false }) + place(190, 226, 1.1, boy({ left: "hold", right: "hold", mouth: "open", eyes: "happy" })) + ball(190, 182, 17) + sparkle(244, 92, 1) + sparkle(136, 104, 0.7, "#FF8FB1")),
  duoshao: svg(plain("#FFF6E8") + `<path d="M110 200 Q200 230 290 200 L270 140 L130 140Z" fill="#C98B5A"/><ellipse cx="200" cy="142" rx="72" ry="14" fill="#A86B3F"/>` +
    [[150, 126], [178, 118], [206, 122], [234, 120], [258, 128], [164, 104], [194, 98], [222, 102], [248, 108], [180, 82], [210, 80]].map(([x, y], i) => apple(x, y, 0.9)).join("") +
    bubble(286, 30, 70, 64, qmark(321, 76, 44)) + place(64, 226, 0.75, girl3({ right: "point", mouth: "open" }))),
  ge: svg(plain("#FFF6E8") + apple(90, 120, 1.6) + ball(200, 120, 26, "#2FA4E7") + `<g transform="translate(310 124) scale(2.4)">${cup(0, 0, "#FFE3B3")}</g>` + [90, 200, 310].map((x) => badge(x, 172, "1", "#22A565")).join("")),
  gege: svg(outdoor({ building: false }) + place(225, 226, 1.12, boy2({ left: "down", right: "hip", mouth: "open" })) + place(150, 226, 0.78, girl({ right: "up", eyes: "happy", mouth: "open" })) + heart(190, 60, 1)),
  ne: svg(plain("#FFF6E8") + place(110, 224, 1, girl3({ right: "front", mouth: "open" })) + place(290, 224, 1, boy({ left: "point", eyes: "open" })) +
    bubble(40, 28, 100, 52, `<g transform="translate(66 54)">${[0, 26].map((dx) => `<circle cx="${dx}" cy="-6" r="8" fill="#5A3B2A"/><rect x="${dx - 8}" y="2" width="16" height="12" rx="4" fill="#2FA4E7"/>`).join("")}</g>`) +
    bubble(226, 28, 120, 52, `<text x="286" y="64" text-anchor="middle" font-family="Arial, sans-serif" font-weight="900" font-size="30" fill="#E5484D">…?</text>`, "right")),
  meiyou: svg(plain("#FFF6E8") + place(150, 226, 1.1, boy2({ left: "palm", right: "palm", eyes: "open", mouth: "smile" })) +
    `<g transform="translate(290 170)"><path d="M-46 -20 L46 -20 L40 34 L-40 34Z" fill="#E7C49B" stroke="#C99A66" stroke-width="3"/><path d="M-46 -20 L-60 -40 L0 -40 L46 -20" fill="#F2D6B1"/></g>` +
    `<g stroke="#E5484D" stroke-width="9" stroke-linecap="round"><line x1="262" y1="110" x2="318" y2="160"/><line x1="318" y1="110" x2="262" y2="160"/></g>`),
  jia: svg(outdoor({ building: false, tree: true }) + houseIcon(270, 150, 1.1) + place(110, 228, 0.62, father({ right: "wave" })) + place(160, 228, 0.6, mother({ left: "wave" })) + place(200, 228, 0.5, daughter({})) + place(232, 228, 0.44, son({ right: "up" })) + heart(150, 44, 0.9)),
  ji: svg(plain("#FFF6E8") + bigHand(170, 200, 3, 1.6) + bubble(262, 34, 92, 82, qmark(308, 96, 60))),
  kou: svg(livingRoom() + [[70, father], [150, mother], [230, daughter], [310, son]].map(([x, f], i) => place(x, 226, i < 2 ? 0.7 : i === 2 ? 0.66 : 0.6, f({ mouth: "open", eyes: i % 2 ? "happy" : "open" })) + badge(x, 30, String(i + 1), "#E5484D", 15)).join("")),
  baba: svg(livingRoom() + place(190, 234, 0.98, father({ right: "wave", mouth: "open" })) + place(286, 226, 0.58, son({ left: "up", eyes: "happy", mouth: "open" })) + waveLines(214, 70, 1)),
  mama: svg(livingRoom() + place(200, 236, 1, mother({ left: "hold", right: "hold", eyes: "happy", mouth: "smile" }) + baby(2, -104)) + heart(258, 50, 1)),
  meimei: svg(outdoor({ building: false }) + place(150, 226, 1.05, boy({ right: "point", mouth: "open" })) + place(262, 226, 0.78, girl2({ left: "wave", eyes: "happy", mouth: "open" })) + sparkle(262, 64, 0.9, "#FF8FB1")),
  he: svg(plain("#FFF6E8") + place(110, 224, 0.95, boy({ right: "wave", mouth: "open" })) + plus(200, 130, 1.4) + place(290, 224, 0.95, girl({ left: "wave", eyes: "happy", mouth: "open" }))),
  erzi: svg(outdoor({ building: false }) + place(170, 236, 0.96, mother({ right: "down", left: "down", eyes: "happy", mouth: "open" })) + place(250, 226, 0.66, son({ left: "up", mouth: "open" })) + heart(214, 64, 0.9)),
  haizi: svg(outdoor() + [[110, son], [190, girl2], [270, boy2]].map(([x, f], i) => place(x, 226, i === 0 ? 0.66 : 0.74, f({ left: "up", right: "wave", eyes: "happy", mouth: "open" }))).join("") + ball(330, 210, 14, "#FFC53D")),
  nver: svg(livingRoom() + place(150, 236, 0.96, father({ right: "down", eyes: "happy", mouth: "open" })) + place(240, 226, 0.84, daughter({ left: "up", eyes: "happy", mouth: "open" })) + heart(196, 56, 1)),
  sui: svg(plain("#FFF1F4") + cake(200, 196, 5, 1.5) + sparkle(110, 70, 1) + sparkle(296, 64, 0.9, "#2FA4E7") + `<g fill="#FF8FB1"><circle cx="76" cy="140" r="6"/><circle cx="330" cy="130" r="6"/></g>`),
  ta: svg(plain("#FFF6E8") + place(100, 224, 0.82, girl3({})) + place(300, 224, 0.82, girl({ eyes: "happy" })) +
    `<ellipse cx="200" cy="222" rx="54" ry="9" fill="#FFC53D" opacity=".6"/><path d="M160 20 L240 20 L262 222 L138 222Z" fill="#FFF3B0" opacity=".55"/>` + place(200, 224, 0.92, boy2({ right: "wave", mouth: "open" })) + arrow(70, 60, 60)),
  jinnian: svg(plain("#FFF6E8") + calendar(200, 128, 1.25) + sparkle(84, 64, 0.9) + sparkle(318, 196, 0.8, "#2FA4E7")),
  duo: svg(plain("#FFF6E8") + [[60, 0.5, son], [130, 0.66, girl2], [205, 0.8, liwen], [285, 0.86, wangyifei], [355, 0.86, elder]].map(([x, s, f]) => place(x, 226, s, f({}))).join("") +
    `<path d="M40 236 Q200 214 376 150" stroke="#2FA4E7" stroke-width="4" fill="none" stroke-dasharray="8 6"/>` + bubble(160, 18, 80, 56, qmark(200, 60, 40))),
  da: svg(outdoor({ building: false }) + place(150, 232, 0.98, elder({ right: "wave", props: [["cane", -1]], mouth: "open" })) + place(250, 226, 0.6, son({ left: "up", mouth: "open" })) +
    `<g stroke="#E5484D" stroke-width="5" stroke-linecap="round" fill="none"><path d="M200 60 V200 M190 72 L200 60 L210 72"/></g>`),

  /* Warm-up */
  wu: svg(plain("#EAF4FF") + numberCard(200, 120, 5, 1.2)),
  liushisui: svg(outdoor({ building: false }) + place(200, 232, 1, elder({ left: "hip", right: "down", mouth: "open", eyes: "happy" })) + ageTag(286, 70, "60")),
  students: svg(classroom() + [[90, girl], [170, boy], [250, girl3], [330, boy2]].map(([x, f], i) => place(x, 222, 0.74, f({ right: "up", mouth: "open", eyes: i % 2 ? "open" : "happy" }))).join("") + desk(90, 190, 64) + desk(170, 190, 64) + desk(250, 190, 64) + desk(330, 190, 64)),
  teacher: svg(classroom({ board: "1 2 3" }) + place(292, 236, 0.92, wangyifei({ left: "point", right: "book", props: [["pointer", -1], ["book", 1]], mouth: "open" }))),

  /* Hero and dialogue scenes */
  family: svg(livingRoom() + sofa(110, 168, 190) + place(150, 232, 0.86, father({ right: "wave", mouth: "open" })) + place(250, 232, 0.86, mother({ left: "wave", eyes: "happy", mouth: "open" })) +
    place(200, 236, 0.62, daughter({ left: "up", eyes: "happy", mouth: "open" })) + place(318, 236, 0.5, son({ right: "up", mouth: "open" })) + heart(200, 40, 1)),
  "scene-home": svg(livingRoom() + sofa(96, 170, 210) + place(150, 230, 0.86, father({ right: "palm", mouth: "open", props: [["book", -1]], left: "book" })) + place(256, 230, 0.86, mother({ left: "front", eyes: "happy", mouth: "smile" }))),
  "scene-office": svg(office() + place(130, 236, 0.86, wangyixue({ right: "hold", left: "down", mouth: "open" })) + cup(148, 116) + place(270, 236, 0.86, yangtongle({ left: "hold", right: "down", eyes: "happy" })) + cup(252, 116)),
  "scene-street": svg(outdoor() + place(150, 236, 0.86, wangyixue({ right: "down", mouth: "open" })) + place(212, 230, 0.56, son({ left: "up", mouth: "open" })) + place(300, 236, 0.86, yangtongle({ left: "wave", mouth: "open" })) + waveLines(276, 76, -1)),

  /* Sorting: ages */
  "age-3": svg(outdoor({ building: false }) + place(200, 226, 0.66, girl2({ right: "up", eyes: "happy", mouth: "open" })) + ageTag(280, 70, "3")),
  "age-5": svg(livingRoom() + place(170, 226, 0.7, son({ right: "up", mouth: "open" })) + cake(286, 214, 5, 0.9)),
  "age-8": svg(outdoor() + place(190, 226, 0.84, boy2({ right: "wave", mouth: "open" })) + ageTag(290, 70, "8")),
  "age-12": svg(classroom() + place(190, 226, 0.92, daughter({ right: "wave", eyes: "happy", mouth: "open" })) + ageTag(296, 150, "12")),
  "age-20": svg(classroom() + place(200, 236, 0.86, annie({ right: "wave", mouth: "open" })) + ageTag(296, 150, "20")),
  "age-60": svg(outdoor({ building: false }) + place(200, 232, 0.94, elder({ right: "wave", props: [["cane", -1]], mouth: "open" })) + ageTag(290, 70, "60")),

  /* Describe the pictures */
  family6: svg(outdoor() + [[60, elder, 0.72], [120, wangyixue, 0.78], [180, liuming, 0.8], [240, girl2, 0.6], [290, boy, 0.6], [340, liuxiaoming, 0.5]].map(([x, f, s], i) => place(x, 230, s, f({ mouth: "open", eyes: i % 2 ? "happy" : "open" }))).join("") + heart(200, 36, 0.9)),
  parents: svg(livingRoom() + sofa(110, 168, 190) + place(160, 232, 0.88, person({ kind: "adult", hair: "short", hairColor: "#9A9A9A", glasses: true, shirt: "#B4232C", pants: "#3D3A4B", mouth: "open", eyes: "happy" })) +
    place(244, 232, 0.88, person({ kind: "adult", hair: "bob", hairColor: "#7A6E66", shirt: "#E5484D", skirt: "#3D3A4B", mouth: "open", eyes: "happy" })) + heart(202, 50, 0.9)),
  boy5: svg(livingRoom() + place(150, 226, 0.78, son({ right: "up", eyes: "happy", mouth: "open" })) + cake(272, 214, 5, 1)),
  brothers: svg(outdoor({ building: false }) + place(170, 226, 0.84, boy({ left: "up", eyes: "happy", mouth: "open" })) + place(240, 226, 1.05, boy2({ left: "down", right: "hip", eyes: "happy", mouth: "open" }))),
};

const portraits = {
  "avatar-liuming": portrait(liuming({ mouth: "open" }), { bg: "#E3EEFF", scale: 1.05, y: 268 }),
  "avatar-wangyixue": portrait(wangyixue({ mouth: "open", eyes: "happy" }), { bg: "#FFE3E0", scale: 1.05, y: 268 }),
  "avatar-yangtongle": portrait(yangtongle({ mouth: "open" }), { bg: "#DDF7F2", scale: 1.05, y: 268 }),
};

for (const [name, content] of Object.entries({ ...scenes, ...portraits })) writeFileSync(`${out}${name}.svg`, content);
console.log(`Wrote ${Object.keys(scenes).length + Object.keys(portraits).length} illustrations to lessons/hsk1-04/img/`);
