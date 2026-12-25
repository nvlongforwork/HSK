// Illustrations for HSK 1 Lesson 1. Run: node scripts/art/hsk1-01.mjs
import { writeFileSync, mkdirSync } from "node:fs";
import { svg, place, person, portrait, outdoor, classroom, office, plain, sparkle, heart, note, waveLines, arrow, desk, openBook, glow } from "./kit.mjs";

const out = new URL("../../lessons/hsk1-01/img/", import.meta.url).pathname;
mkdirSync(out, { recursive: true });

const teacher = (o = {}) => person({ kind: "adult", hair: "long", hairColor: "#2E1F18", shirt: "#F28C8C", skirt: "#3D4B7A", shoes: "#3D4B7A", ...o });
const elder = (o = {}) => person({ kind: "adult", hair: "elder", glasses: true, beard: true, brows: "#E6E6E6", shirt: "#8E6FBF", pants: "#4A4752", ...o });
const xiaoyu = (o = {}) => person({ kind: "adult", hair: "xiaoyu", hairColor: "#5A3828", shirt: "#FFFFFF", collar: "#DCEBFF", text: "HSK", pants: "#2D3142", shoes: "#2D3142", ...o });
const boy = (o = {}) => person({ hair: "short", shirt: "#2FA4E7", pants: "#3D4B7A", ...o });
const boy2 = (o = {}) => person({ hair: "short", hairColor: "#5A3B2A", shirt: "#F2781F", pants: "#4A5568", ...o });
const girl = (o = {}) => person({ hair: "pigtails", shirt: "#FF8FB1", skirt: "#7C5CFF", ...o });
const girl2 = (o = {}) => person({ hair: "bun", shirt: "#FFC53D", skirt: "#E5484D", ...o });
const girl3 = (o = {}) => person({ hair: "bob", shirt: "#22A565", skirt: "#3D4B7A", ...o });

const scenes = {
  nihao: svg(outdoor() +
    place(145, 222, 1, girl({ right: "wave", left: "down", eyes: "happy", mouth: "open" })) +
    place(262, 222, 1, boy({ left: "wave", right: "down", mouth: "open" })) +
    waveLines(166, 82, 1) + waveLines(240, 82, -1) + sparkle(204, 70, 1) + sparkle(190, 98, 0.6, "#FF8FB1")),

  dajia: svg(classroom() +
    [[70, girl], [135, boy2], [200, girl2], [265, boy], [330, girl3]].map(([x, f], i) =>
      place(x, 226, 0.78, f({ left: i % 2 ? "up" : "wave", right: i % 2 ? "wave" : "up", eyes: i % 2 ? "open" : "happy", mouth: "open" }))).join("") +
    sparkle(102, 70, 0.8) + sparkle(298, 66, 0.8, "#FF8FB1")),

  hao: svg(outdoor({ building: false }) +
    place(205, 226, 1.18, girl2({ right: "thumb", left: "hip", eyes: "happy", mouth: "open" })) +
    sparkle(250, 72, 1.4) + sparkle(276, 100, 0.8, "#2FA4E7") + sparkle(150, 64, 0.7, "#FF8FB1")),

  xuesheng: svg(outdoor() +
    place(190, 226, 1.15, boy({ left: "book", right: "book", backpack: "#E5484D", props: [["books", 1]], bookColor: "#22A565" })) +
    sparkle(250, 70, 0.8)),

  men: svg(plain("#FFF6E8") +
    `<circle cx="88" cy="150" r="70" fill="#FFE3B3" opacity=".7"/><ellipse cx="290" cy="150" rx="105" ry="72" fill="#D7F0FF" opacity=".8"/>` +
    place(88, 214, 0.82, boy({ right: "wave" })) + arrow(160, 150, 58) +
    place(240, 214, 0.7, girl({ right: "wave", eyes: "happy" })) + place(292, 214, 0.7, boy2({ left: "wave", right: "wave", mouth: "open" })) + place(344, 214, 0.7, girl3({ left: "wave", eyes: "happy" }))),

  laoshi: svg(classroom({ board: "ā á ǎ à" }) +
    place(290, 236, 0.95, teacher({ left: "point", right: "book", props: [["pointer", -1], ["book", 1]], bookColor: "#2FA4E7", mouth: "open" }))),

  wanglaoshi: svg(classroom() +
    place(200, 240, 1.0, teacher({ right: "wave", left: "down", tag: "王", eyes: "happy", mouth: "open" })) + waveLines(226, 64, 1)),

  nin: svg(outdoor({ building: false }) +
    place(130, 224, 1, girl({ left: "front", right: "front", bow: 14, eyes: "happy" })) +
    place(285, 230, 0.92, elder({ right: "down", left: "hip", props: [["cane", 1]], mouth: "open" })) +
    heart(196, 70, 1) + sparkle(220, 96, 0.6)),

  nimen: svg(outdoor() +
    place(108, 222, 1, girl3({ right: "wave", mouth: "open" })) + waveLines(130, 82, 1) +
    place(250, 222, 0.92, boy({ left: "wave", eyes: "happy", mouth: "open" })) +
    place(320, 222, 0.92, girl({ left: "wave", mouth: "open" }))),

  xiexie: svg(outdoor({ building: false }) +
    place(150, 224, 1, girl({ left: "hold", right: "hold", props: [["gift", 1]], bow: 10, eyes: "happy", mouth: "open" })) +
    place(268, 224, 1, boy({ left: "down", right: "down" })) +
    heart(150, 52, 1.2) + heart(176, 68, 0.7, "#FF8FB1")),

  bukeqi: svg(outdoor({ building: false }) +
    place(170, 224, 1.08, boy({ right: "palm", left: "down", eyes: "happy", mouth: "open" })) +
    place(300, 224, 0.86, girl({ left: "hold", right: "hold", props: [["gift", 1]], eyes: "happy" })) +
    note(222, 66, 1.1) + note(240, 92, 0.8, "#2FA4E7") + sparkle(118, 72, 0.8)),

  tongxue: svg(classroom() +
    place(150, 214, 0.95, boy2({ right: "front", left: "front", mouth: "open" })) +
    place(250, 214, 0.95, girl3({ left: "front", right: "front", eyes: "happy" })) +
    desk(150, 174, 108) + desk(250, 174, 108) + openBook(150, 170, 1) + openBook(250, 170, 1) + heart(200, 62, 0.8, "#FFC53D")),

  zaijian: svg(outdoor({ evening: true }) +
    place(128, 224, 0.98, girl2({ right: "wave", mouth: "open" })) + waveLines(150, 86, 1) +
    place(282, 224, 0.92, boy({ left: "wave", backpack: "#E5484D", eyes: "happy", mouth: "open" })) + waveLines(260, 92, -1)),

  kid: svg(outdoor({ building: false }) + place(200, 226, 1.12, boy2({ right: "wave", mouth: "open" })) + waveLines(222, 74, 1)),

  elder: svg(outdoor({ building: false }) + place(200, 232, 1, elder({ right: "wave", left: "down", props: [["cane", -1]], mouth: "open" }))),

  two: svg(outdoor() + place(160, 224, 1, girl3({ right: "wave", eyes: "happy", mouth: "open" })) + place(250, 224, 1, boy({ left: "wave", mouth: "open" }))),

  three: svg(outdoor() + [[120, girl], [200, boy2], [280, girl2]].map(([x, f], i) => place(x, 224, 0.9, f({ left: "wave", right: i === 1 ? "up" : "down", mouth: "open", eyes: i === 1 ? "happy" : "open" }))).join("")),

  xiaoyu: svg(office() + glow(200, 150, 90, 110) + place(200, 238, 0.98, xiaoyu({ right: "wave", eyes: "open", mouth: "open" })) + sparkle(272, 70, 0.9, "#2FA4E7") + sparkle(132, 92, 0.6, "#2FA4E7")),

  "scene-office": svg(office() +
    place(120, 238, 0.86, teacher({ right: "wave", mouth: "open" })) +
    glow(290, 150, 72, 92) + place(290, 238, 0.86, xiaoyu({ left: "wave", mouth: "open" })) + waveLines(266, 76, -1, "#2FA4E7")),

  "scene-class-hello": svg(classroom({ board: "你好！" }) +
    [[64, girl], [134, boy], [204, girl3]].map(([x, f]) => place(x, 222, 0.72, f({ left: "wave", mouth: "open", eyes: "happy" }))).join("") +
    desk(64, 190, 64) + desk(134, 190, 64) + desk(204, 190, 64) +
    place(292, 236, 0.82, teacher({ right: "wave", mouth: "open" })) +
    glow(360, 160, 46, 70) + place(360, 236, 0.7, xiaoyu({ right: "wave", eyes: "happy", mouth: "open" }))),

  "scene-class-bye": svg(classroom({ board: "再见！" }) +
    [[64, boy2], [134, girl2], [204, boy]].map(([x, f]) => place(x, 222, 0.72, f({ right: "wave", mouth: "open" }))).join("") +
    desk(64, 190, 64) + desk(134, 190, 64) + desk(204, 190, 64) +
    place(290, 236, 0.82, teacher({ left: "wave", eyes: "happy", mouth: "open" })) +
    glow(356, 160, 46, 70) + place(356, 236, 0.7, xiaoyu({ left: "wave", mouth: "open" }))),
};

const portraits = {
  "avatar-teacher": portrait(teacher({ eyes: "happy", mouth: "open" }), { bg: "#FFE3E0", scale: 1.2, y: 288 }),
  "avatar-xiaoyu": portrait(xiaoyu({ mouth: "open" }), { bg: "#DDF4FF", scale: 1.2, y: 288 }),
  "avatar-students": svg(`<clipPath id="c"><circle cx="80" cy="80" r="80"/></clipPath><g clip-path="url(#c)"><rect width="160" height="160" fill="#FFF1C9"/>${place(50, 222, 1.05, girl({ eyes: "happy", mouth: "open" }))}${place(112, 222, 1.05, boy({ mouth: "open" }))}</g>`, { w: 160, h: 160 }),
};

for (const [name, content] of Object.entries({ ...scenes, ...portraits })) writeFileSync(`${out}${name}.svg`, content);
console.log(`Wrote ${Object.keys(scenes).length + Object.keys(portraits).length} illustrations to lessons/hsk1-01/img/`);
