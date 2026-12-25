// Illustrations for HSK 1 Lesson 2. Run: node scripts/art/hsk1-02.mjs
import { writeFileSync, mkdirSync } from "node:fs";
import { wangyifei, chentianzhong, baijiayue, annie, liwen, boy, boy2, girl, girl2, girl3 } from "./cast.mjs";
import { svg, place, portrait, outdoor, classroom, plain, sparkle, heart, note, waveLines, arrow, desk } from "./kit.mjs";

const out = new URL("../../lessons/hsk1-02/img/", import.meta.url).pathname;
mkdirSync(out, { recursive: true });

/* Local props for this lesson */
const bubble = (x, y, inner, w = 54, h = 44, tail = -1) =>
  `<g><rect x="${x - w / 2}" y="${y - h / 2}" width="${w}" height="${h}" rx="14" fill="#fff" stroke="#E0CDB4" stroke-width="2"/>` +
  `<path d="M${x + tail * 6} ${y + h / 2 - 2} L${x + tail * 18} ${y + h / 2 + 14} L${x + tail * 18 - tail * -4} ${y + h / 2 - 2}Z" fill="#fff" stroke="#E0CDB4" stroke-width="2" stroke-linejoin="round"/>` +
  `<rect x="${x + tail * 6 - 6}" y="${y + h / 2 - 4}" width="16" height="5" fill="#fff"/>${inner}</g>`;
const qmark = (x, y, s = 1, color = "#2FA4E7") =>
  `<text x="${x}" y="${y}" text-anchor="middle" font-family="Arial, sans-serif" font-weight="900" font-size="${34 * s}" fill="${color}">?</text>`;
const nameTag = (x, y, s = 1) =>
  `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-34" y="-22" width="68" height="44" rx="8" fill="#fff" stroke="#E5484D" stroke-width="3"/><rect x="-34" y="-22" width="68" height="13" rx="6" fill="#E5484D"/>` +
  `<rect x="-24" y="-1" width="48" height="5" rx="2.5" fill="#9AA4B2"/><rect x="-18" y="9" width="36" height="5" rx="2.5" fill="#C9D1DB"/></g>`;
const check = (x, y, s = 1) =>
  `<g transform="translate(${x} ${y}) scale(${s})"><circle r="22" fill="#22A565"/><path d="M-10 0 L-3 8 L11 -8" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`;
const cross = (x, y, s = 1) =>
  `<g transform="translate(${x} ${y}) scale(${s})"><circle r="22" fill="#E5484D"/><path d="M-9 -9 L9 9 M9 -9 L-9 9" stroke="#fff" stroke-width="5" stroke-linecap="round"/></g>`;
const sweat = (x, y) => `<path d="M${x} ${y} q-7 10 0 14 q7 -4 0 -14Z" fill="#8FD3FF" stroke="#4BA3D9" stroke-width="1.2"/>`;
const handRing = (x, y) => `<circle cx="${x}" cy="${y}" r="16" fill="none" stroke="#FFC53D" stroke-width="3" stroke-dasharray="5 4"/>`;

const scenes = {
  // Vocabulary
  qingwen: svg(classroom() +
    place(110, 236, 0.86, wangyifei({ right: "down", left: "hip", mouth: "smile" })) +
    place(285, 226, 1, girl({ right: "up", mouth: "open" })) +
    bubble(240, 70, qmark(240, 82, 0.9), 50, 40, 1)),

  ni: svg(outdoor({ building: false }) +
    place(130, 224, 1, girl3({ right: "point", mouth: "open" })) +
    place(285, 224, 1, boy({ mouth: "smile" })) +
    `<ellipse cx="285" cy="150" rx="62" ry="84" fill="none" stroke="#FFC53D" stroke-width="4" stroke-dasharray="10 7"/>`),

  jiao: svg(outdoor() +
    place(170, 226, 1.08, boy2({ left: "front", right: "wave", mouth: "open" })) +
    nameTag(285, 82, 1.1) + waveLines(196, 72, 1)),

  shenme: svg(outdoor({ building: false }) +
    place(200, 226, 1.1, girl2({ left: "palm", right: "palm", mouth: "open" })) +
    bubble(290, 66, qmark(290, 80, 1), 56, 46, -1) + qmark(118, 92, 0.8, "#FF8FB1")),

  mingzi: svg(plain("#FFF4E2") +
    place(130, 222, 1, girl({ left: "hold", right: "hold", eyes: "happy", mouth: "open" })) +
    nameTag(130, 158, 0.9) + nameTag(290, 110, 1.6) + sparkle(352, 66, 0.9)),

  wo: svg(outdoor() +
    place(200, 226, 1.1, boy({ left: "front", right: "down", mouth: "open" })) +
    handRing(191, 185) + sparkle(258, 80, 0.9)),

  bu: svg(outdoor({ building: false }) +
    place(170, 226, 1.05, girl3({ right: "palm", left: "down", mouth: "smile" })) +
    cross(290, 96, 1.4)),

  shi: svg(outdoor({ building: false }) +
    place(170, 226, 1.05, boy2({ right: "thumb", left: "hip", eyes: "happy", mouth: "open" })) +
    check(290, 96, 1.4)),

  duibuqi: svg(outdoor({ building: false }) +
    place(140, 224, 1, boy({ left: "front", right: "front", bow: 16, eyes: "happy" })) + sweat(104, 82) +
    place(285, 224, 1, girl2({ mouth: "smile" }))),

  meiguanxi: svg(outdoor({ building: false }) +
    place(130, 224, 0.92, boy({ left: "front", right: "front", bow: 10, eyes: "happy" })) +
    place(275, 224, 1.06, girl2({ left: "palm", eyes: "happy", mouth: "open" })) + sparkle(222, 78, 0.9)),

  meishi: svg(outdoor({ building: false }) +
    place(200, 226, 1.12, girl({ right: "thumb", left: "palm", eyes: "happy", mouth: "grin" })) +
    sparkle(262, 76, 1.1) + sparkle(130, 70, 0.7, "#2FA4E7")),

  hen: svg(plain("#FFF6E8") +
    heart(80, 156, 1.1) + heart(160, 146, 2) + heart(270, 128, 3.6) + arrow(40, 206, 300, "#F2781F")),

  gaoxing: svg(outdoor({ building: false }) +
    place(200, 220, 1.1, boy2({ left: "up", right: "up", eyes: "happy", mouth: "open" })) +
    sparkle(120, 72, 1.1) + sparkle(282, 64, 1.2, "#FF8FB1") + sparkle(300, 120, 0.8, "#2FA4E7") + note(110, 120)),

  renshi: svg(outdoor() +
    place(148, 224, 1, girl3({ right: "point", mouth: "open" })) +
    place(258, 224, 1, boy({ left: "point", mouth: "open" })) +
    heart(203, 70, 1.1) + sparkle(178, 96, 0.6) + sparkle(230, 96, 0.6)),

  ye: svg(outdoor({ building: false }) +
    place(130, 224, 1, girl2({ right: "thumb", eyes: "happy", mouth: "open" })) +
    place(270, 224, 1, boy2({ right: "thumb", eyes: "happy", mouth: "open" })) +
    `<g stroke="#F2781F" stroke-width="7" stroke-linecap="round"><line x1="185" y1="140" x2="215" y2="140"/><line x1="200" y1="125" x2="200" y2="155"/></g>`),

  // Dialogue scenes
  "scene-class": svg(classroom() +
    [[60, annie], [140, chentianzhong]].map(([x, f], i) => place(x, 226, 0.7, f({ right: i ? "front" : "down", mouth: i ? "open" : "smile" }))).join("") +
    desk(60, 192, 70) + desk(140, 192, 70) +
    place(300, 238, 0.86, wangyifei({ left: "point", mouth: "open" }))),

  "scene-campus": svg(outdoor() +
    place(130, 238, 0.88, chentianzhong({ right: "wave", mouth: "open" })) + waveLines(154, 92, 1) +
    place(280, 238, 0.88, baijiayue({ left: "palm", mouth: "open" }))),

  "scene-meet": svg(outdoor({ evening: false }) +
    place(140, 238, 0.88, liwen({ right: "wave", eyes: "happy", mouth: "open" })) +
    place(270, 238, 0.88, baijiayue({ left: "wave", mouth: "open" })) + heart(205, 70, 0.9)),

  hello: svg(outdoor() +
    place(130, 238, 0.88, liwen({ left: "front", right: "wave", mouth: "open" })) + nameTag(205, 76, 0.9) +
    place(285, 238, 0.88, baijiayue({ left: "wave", eyes: "happy", mouth: "open" }))),

};

const portraits = {
  "avatar-teacher": portrait(wangyifei({ eyes: "happy", mouth: "open" }), { bg: "#FFE3E0", scale: 1.2, y: 288 }),
  "avatar-chen": portrait(chentianzhong({ mouth: "open" }), { bg: "#FFE9D6", scale: 1.2, y: 288 }),
  "avatar-bai": portrait(baijiayue({ mouth: "open" }), { bg: "#ECE6FF", scale: 1.2, y: 288 }),
  "avatar-li": portrait(liwen({ eyes: "happy", mouth: "open" }), { bg: "#DDF4FF", scale: 1.2, y: 288 }),
  "avatar-annie": portrait(annie({ mouth: "smile" }), { bg: "#E3F8EC", scale: 1.2, y: 288 }),
};

for (const [name, content] of Object.entries({ ...scenes, ...portraits })) writeFileSync(`${out}${name}.svg`, content);
console.log(`Wrote ${Object.keys(scenes).length + Object.keys(portraits).length} illustrations to lessons/hsk1-02/img/`);
