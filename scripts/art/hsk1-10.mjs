// Illustrations for HSK 1 Lesson 10 «这儿的苹果真便宜！». Run: node scripts/art/hsk1-10.mjs
import { writeFileSync, mkdirSync } from "node:fs";
import { svg, place, person, portrait, plain, outdoor, sparkle, heart, waveLines, arrow, W, H } from "./kit.mjs";
import { wangyixue, liuming, liuxiaoxue, liuxiaoming, boy, girl2, girl3 } from "./cast.mjs";

const out = new URL("../../lessons/hsk1-10/img/", import.meta.url).pathname;
mkdirSync(out, { recursive: true });

const NUM = "Arial, Helvetica, sans-serif";
const text = (x, y, t, size = 20, color = "#3A2A22", weight = 900) =>
  `<text x="${x}" y="${y}" text-anchor="middle" font-family="${NUM}" font-weight="${weight}" font-size="${size}" fill="${color}">${t}</text>`;

/* ---------- Characters made for this lesson ---------- */
const clerk = (o = {}) => person({ kind: "adult", hair: "bun", hairColor: "#2B1E18", shirt: "#F9A8C4", skirt: "#5B4B8A", shoes: "#5B4B8A", ...o }); // shop assistant, Text 1
const vendor = (o = {}) => person({ kind: "adult", hair: "short", hairColor: "#2B211C", shirt: "#F2781F", pants: "#4A4752", ...o }); // fruit vendor, Text 2
// An apron drawn over an adult figure placed with the same x, y, s.
const apron = (x, y, s, color = "#22A565") => place(x, y, s,
  `<path d="M-17 -116 H17 V-60 Q0 -54 -17 -60Z" fill="${color}"/><rect x="-9" y="-100" width="18" height="10" rx="3" fill="#fff" opacity=".85"/><path d="M-17 -116 L-12 -126 M17 -116 L12 -126" stroke="${color}" stroke-width="4"/>`);

/* ---------- Props ---------- */
const mug = (x, y, s = 1, c = "#2FA4E7", dots = false) => `<g transform="translate(${x} ${y}) scale(${s})">
  <path d="M15 -18 q16 0 16 14 q0 14 -16 14" stroke="${c}" stroke-width="6" fill="none"/>
  <path d="M-18 -26 H18 V12 Q18 22 8 22 H-8 Q-18 22 -18 12Z" fill="${c}"/><ellipse cx="0" cy="-26" rx="18" ry="5" fill="#fff" opacity=".7"/>
  ${dots ? '<g fill="#fff" opacity=".7"><circle cx="-8" cy="-6" r="3"/><circle cx="4" cy="2" r="3"/><circle cx="-4" cy="12" r="2.5"/></g>' : '<rect x="-12" y="-14" width="6" height="22" rx="3" fill="#fff" opacity=".35"/>'}</g>`;
const steam = (x, y) => `<g fill="none" stroke="#C9D6E3" stroke-width="3" stroke-linecap="round"><path d="M${x - 6} ${y} q-6 -10 0 -18 q6 -8 0 -16"/><path d="M${x + 6} ${y - 2} q-6 -10 0 -18 q6 -8 0 -16"/></g>`;
const apple = (x, y, s = 1, c = "#E5484D") => `<g transform="translate(${x} ${y}) scale(${s})"><circle cx="-6" cy="0" r="14" fill="${c}"/><circle cx="6" cy="0" r="14" fill="${c}"/><circle cx="-8" cy="-5" r="4" fill="#fff" opacity=".35"/><rect x="-1.5" y="-20" width="3" height="10" rx="1.5" fill="#7A4A2A"/><path d="M2 -16 q10 -8 14 -2 q-8 6 -14 2Z" fill="#3FAE6A"/></g>`;
const orange = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><circle r="15" fill="#FF9F1C"/><circle cx="-5" cy="-5" r="4" fill="#fff" opacity=".3"/><path d="M0 -15 q6 -6 10 -2" stroke="#3FAE6A" stroke-width="3" fill="none"/></g>`;
const banana = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-26 -6 Q0 26 28 -10 Q26 -2 22 2 Q0 16 -22 2Z" fill="#FFD43B" stroke="#E0B21B" stroke-width="2"/><path d="M-20 4 Q0 22 24 -2 Q20 8 16 10 Q0 22 -18 10Z" fill="#FFE066" stroke="#E0B21B" stroke-width="2"/></g>`;
const grapes = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})" fill="#8E5BD9">${[[0, -14], [-9, -6], [9, -6], [-14, 3], [0, 3], [14, 3], [-7, 12], [7, 12], [0, 20]].map(([a, b]) => `<circle cx="${a}" cy="${b}" r="7"/>`).join("")}<path d="M0 -21 q4 -8 12 -8" stroke="#3FAE6A" stroke-width="3" fill="none"/></g>`;
const watermelon = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-26 -4 A26 26 0 0 0 26 -4Z" fill="#3FAE6A"/><path d="M-22 -4 A22 22 0 0 0 22 -4Z" fill="#FF6B6B"/><g fill="#2A1C16"><ellipse cx="-8" cy="4" rx="1.6" ry="3"/><ellipse cx="2" cy="8" rx="1.6" ry="3"/><ellipse cx="10" cy="3" rx="1.6" ry="3"/></g></g>`;
const fruitPile = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">${watermelon(-48, 6)}${grapes(48, -4, 0.9)}${banana(0, -22, 0.9)}${apple(-24, 0)}${orange(18, 4)}${apple(0, 10, 0.9, "#F25C54")}${orange(-42, -18, 0.8)}${apple(34, 14, 0.85, "#9BD24A")}</g>`;
const crate = (x, y, w = 90, fill = "") => `<g><rect x="${x - w / 2}" y="${y}" width="${w}" height="34" rx="4" fill="#C98B5A"/><rect x="${x - w / 2}" y="${y + 14}" width="${w}" height="5" fill="#A86B3F"/>${fill}</g>`;
const coin = (x, y, r = 16, label = "1") => `<g><circle cx="${x}" cy="${y}" r="${r}" fill="#F5C542" stroke="#D4A017" stroke-width="3"/><circle cx="${x}" cy="${y}" r="${r * 0.72}" fill="none" stroke="#E8B22A" stroke-width="2"/>${text(x, y + r * 0.36, label, r, "#8A5A00")}</g>`;
const note100 = (x, y, s = 1, c = "#E5484D", label = "100") => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-44" y="-22" width="88" height="44" rx="5" fill="${c}"/><rect x="-38" y="-16" width="76" height="32" rx="3" fill="none" stroke="#fff" stroke-width="2" opacity=".6"/><circle cx="16" cy="0" r="11" fill="#fff" opacity=".35"/>${text(-14, 7, label, 18, "#fff")}</g>`;
const priceTag = (x, y, label, s = 1, c = "#FFC53D") => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-30 -18 H24 L36 0 L24 18 H-30Z" fill="${c}" stroke="#D4A017" stroke-width="2"/><circle cx="24" cy="0" r="4" fill="#fff"/>${text(-4, 7, label, 18, "#3A2A22")}</g>`;
const shirt = (x, y, s = 1, c = "#2FA4E7") => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-14 -32 L-34 -22 L-42 -2 L-28 4 L-24 -6 L-24 34 H24 V-6 L28 4 L42 -2 L34 -22 L14 -32 Q0 -22 -14 -32Z" fill="${c}"/><path d="M-14 -32 Q0 -18 14 -32" fill="none" stroke="#fff" stroke-width="3" opacity=".6"/></g>`;
const dress = (x, y, s = 1, c = "#FF8FB1") => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-12 -32 H12 L16 -6 L34 34 H-34 L-16 -6Z" fill="${c}"/><rect x="-16" y="-8" width="32" height="5" fill="#fff" opacity=".6"/></g>`;
const hanger = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})" fill="none" stroke="#8B8FA3" stroke-width="3" stroke-linecap="round"><path d="M0 -44 q0 -8 6 -8 q6 0 6 6"/><path d="M0 -44 L-30 -30 H30 Z"/></g>`;
const hung = (x, y, item, s = 1) => `${hanger(x, y + 2 * s, s)}${item}`;
const rack = (x, y, w = 200) => `<g><rect x="${x - w / 2}" y="${y - 52}" width="${w}" height="6" rx="3" fill="#8B8FA3"/><rect x="${x - w / 2}" y="${y - 52}" width="6" height="${120}" fill="#8B8FA3"/><rect x="${x + w / 2 - 6}" y="${y - 52}" width="6" height="${120}" fill="#8B8FA3"/></g>`;
const scale = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-34" y="-6" width="68" height="40" rx="8" fill="#E5E9F0" stroke="#AEB6C2" stroke-width="2"/><circle cx="0" cy="14" r="13" fill="#fff" stroke="#AEB6C2" stroke-width="2"/><line x1="0" y1="14" x2="7" y2="6" stroke="#E5484D" stroke-width="3" stroke-linecap="round"/><path d="M-40 -14 H40 L32 -6 H-32Z" fill="#AEB6C2"/></g>`;
const bubble = (x, y, w, h, inner, tail = "left") => `<g><rect x="${x - w / 2}" y="${y - h / 2}" width="${w}" height="${h}" rx="14" fill="#fff" stroke="#E2D6C2" stroke-width="2"/><path d="${tail === "left" ? `M${x - w / 4} ${y + h / 2 - 1} l-12 16 l22 -16` : `M${x + w / 4} ${y + h / 2 - 1} l12 16 l-22 -16`}" fill="#fff" stroke="#E2D6C2" stroke-width="2"/><rect x="${x - w / 4 - 12}" y="${y + h / 2 - 3}" width="${w / 2 + 24}" height="5" fill="#fff"/>${inner}</g>`;
const qmark = (x, y, size = 30, c = "#E5484D") => text(x, y, "?", size, c);
const dashed = (x1, y1, x2, y2, c = "#E5484D") => `<path d="M${x1} ${y1} L${x2} ${y2}" stroke="${c}" stroke-width="3" stroke-dasharray="7 7" stroke-linecap="round"/>`;
const ring = (x, y, rx, ry, c = "#E5484D") => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="none" stroke="${c}" stroke-width="3" stroke-dasharray="8 6"/>`;
const symbol = (x, y, kind) => kind === "f"
  ? `<g stroke="#E5484D" stroke-width="7" fill="none" stroke-linecap="round"><circle cx="${x}" cy="${y - 10}" r="18"/><path d="M${x} ${y + 8} V${y + 36} M${x - 12} ${y + 24} H${x + 12}"/></g>`
  : `<g stroke="#2F80ED" stroke-width="7" fill="none" stroke-linecap="round"><circle cx="${x - 6}" cy="${y + 8}" r="18"/><path d="M${x + 7} ${y - 5} L${x + 24} ${y - 22} M${x + 10} ${y - 22} H${x + 24} V${y - 8}"/></g>`;

/* ---------- Backgrounds ---------- */
function shop() {
  return `<rect width="${W}" height="${H}" fill="#FFF1E4"/><rect y="176" width="${W}" height="${H - 176}" fill="#E8C9A8"/>
  <rect x="200" y="40" width="186" height="112" rx="4" fill="#C98B5A"/>${[72, 108, 144].map((y) => `<rect x="204" y="${y - 6}" width="178" height="6" fill="#A86B3F"/>`).join("")}
  ${[["#E5484D", 222], ["#2FA4E7", 256], ["#FFC53D", 290], ["#22A565", 324], ["#7C5CFF", 358]].map(([c, x]) => mug(x, 56, 0.55, c)).join("")}
  ${[["#F2781F", 222], ["#FF8FB1", 256], ["#14B8A6", 290], ["#E5484D", 324], ["#2FA4E7", 358]].map(([c, x], i) => mug(x, 92, 0.55, c, i % 2 === 0)).join("")}
  ${[["#FFC53D", 239], ["#7C5CFF", 273], ["#22A565", 307], ["#F2781F", 341]].map(([c, x]) => mug(x, 128, 0.55, c)).join("")}`;
}
function market() {
  return outdoor({ building: false, tree: false }) +
    `<rect x="120" y="58" width="270" height="20" fill="#E5484D"/>${[0, 1, 2, 3, 4, 5].map((i) => `<path d="M${120 + i * 45} 78 h45 v10 q-22 12 -45 0Z" fill="${i % 2 ? "#fff" : "#E5484D"}"/>`).join("")}
    <rect x="128" y="78" width="6" height="110" fill="#8B5A2B"/><rect x="378" y="78" width="6" height="110" fill="#8B5A2B"/>
    <rect x="140" y="150" width="236" height="42" rx="4" fill="#C98B5A"/>
    ${crate(178, 150, 70, `${apple(166, 152, 0.7)}${apple(186, 150, 0.7, "#F25C54")}${apple(176, 140, 0.7)}`)}${crate(256, 150, 70, `${orange(244, 150, 0.7)}${orange(266, 150, 0.7)}${orange(256, 140, 0.7)}`)}${crate(334, 150, 70, `${banana(334, 146, 0.7)}${grapes(352, 146, 0.5)}`)}`;
}
function mall() {
  return `<rect width="${W}" height="${H}" fill="#F3ECFF"/><rect y="184" width="${W}" height="${H - 184}" fill="#DCCFF0"/>
  <rect x="0" y="20" width="${W}" height="8" fill="#C7B8E6"/>
  ${rack(250, 120, 220)}${hung(170, 84, dress(170, 106, 0.8, "#FF8FB1"))}${hung(222, 84, shirt(222, 106, 0.8, "#2FA4E7"))}${hung(274, 84, dress(274, 106, 0.8, "#FFC53D"))}${hung(326, 84, shirt(326, 106, 0.8, "#22A565"))}`;
}
function storefront() {
  return outdoor({ building: false, tree: true }) +
    `<rect x="110" y="70" width="240" height="118" fill="#FFF1DC"/><rect x="100" y="58" width="260" height="24" rx="4" fill="#E5484D"/>${[0, 1, 2, 3, 4, 5, 6, 7].map((i) => `<path d="M${100 + i * 32.5} 82 h32.5 v8 q-16 10 -32.5 0Z" fill="${i % 2 ? "#fff" : "#E5484D"}"/>`).join("")}
    <rect x="126" y="102" width="86" height="60" rx="4" fill="#BFE6FF"/>${shirt(150, 132, 0.45, "#22A565")}${mug(186, 140, 0.45, "#FFC53D")}
    <rect x="236" y="100" width="44" height="88" rx="4" fill="#B97A4A"/><circle cx="270" cy="146" r="3" fill="#FFE27A"/>
    <rect x="292" y="102" width="44" height="60" rx="4" fill="#BFE6FF"/>${apple(314, 136, 0.6)}`;
}

/* ---------- Pictures ---------- */
const scenes = {
  // New words, Text 1
  beizi: svg(plain("#EAF6FF") + mug(200, 150, 2.6, "#2FA4E7", true) + steam(200, 72) + sparkle(290, 70, 1)),
  shouhuoyuan: svg(shop() + `<rect x="40" y="168" width="200" height="60" rx="6" fill="#B57A4C"/><rect x="40" y="162" width="200" height="12" rx="4" fill="#C98B5A"/>` +
    place(140, 236, 0.88, clerk({ right: "wave", mouth: "open", eyes: "happy" })) + apron(140, 236, 0.88) + `<rect x="40" y="172" width="200" height="56" rx="6" fill="#B57A4C"/>` + mug(90, 158, 0.5, "#E5484D") + waveLines(160, 82, 1)),
  zhebian: svg(shop() + place(130, 236, 0.9, clerk({ right: "point", mouth: "open" })) + apron(130, 236, 0.9) + ring(292, 92, 100, 70) + arrow(182, 128, 40)),
  qian: svg(plain("#FFF6E0") + note100(150, 112, 1.5, "#E5484D") + note100(176, 136, 1.5, "#22A565", "50") + coin(270, 150, 24) + coin(312, 132, 20) + coin(300, 172, 18) + sparkle(250, 76, 1)),
  zhexie: svg(plain("#FFF4E2") + place(110, 226, 1.0, girl3({ right: "point", mouth: "open" })) +
    `<rect x="160" y="168" width="200" height="12" rx="4" fill="#C98B5A"/>` + mug(190, 148, 0.8, "#E5484D") + mug(232, 148, 0.8, "#FFC53D") + mug(274, 148, 0.8, "#22A565") + mug(316, 148, 0.8, "#7C5CFF") + ring(254, 140, 96, 40)),
  kuai: svg(plain("#FFF6E0") + coin(150, 130, 46) + coin(270, 130, 46) + sparkle(210, 70, 1.2)),
  naxie: svg(outdoor({ building: false, tree: false }) + place(90, 226, 1.0, girl3({ right: "point", mouth: "open" })) +
    `<rect x="296" y="86" width="84" height="8" rx="3" fill="#C98B5A"/>` + mug(306, 76, 0.32, "#E5484D") + mug(324, 76, 0.32, "#FFC53D") + mug(342, 76, 0.32, "#22A565") + mug(360, 76, 0.32, "#7C5CFF") +
    dashed(160, 140, 290, 92) + ring(334, 72, 48, 20)),
  // New words, Text 2
  zher: svg(outdoor({ building: false }) + place(170, 222, 1.05, boy({ right: "point", mouth: "open" })) + `<g transform="translate(250 214)"><ellipse rx="40" ry="11" fill="#E5484D" opacity=".25"/><path d="M0 -40 V-8 M-10 -18 L0 -6 L10 -18" stroke="#E5484D" stroke-width="5" fill="none" stroke-linecap="round"/></g>` + sparkle(250, 168, 0.9)),
  shuiguo: svg(plain("#FFF4E2") + fruitPile(200, 150, 2.0)),
  shao: svg(plain("#FFF4E2") + `<path d="M110 120 H290 L270 200 H130Z" fill="#D9A672"/><path d="M110 120 H290" stroke="#B57A4C" stroke-width="8" stroke-linecap="round"/>` + apple(200, 112, 1.1) + place(330, 224, 0.8, girl2({ left: "hip", eyes: "open" })) + qmark(330, 70, 34, "#2FA4E7")),
  jin: svg(plain("#FFF6E0") + scale(200, 160, 2.0) + apple(176, 118, 0.9) + apple(204, 112, 0.9, "#F25C54") + apple(226, 120, 0.9)),
  pingguo: svg(plain("#FFF0F0") + apple(200, 140, 3.6) + sparkle(290, 66, 1)),
  pianyi: svg(plain("#EAFBF0") + apple(140, 140, 2.2) + priceTag(150, 205, "¥1", 1.1) + place(300, 226, 0.95, girl2({ right: "thumb", left: "hip", eyes: "happy", mouth: "open" })) + sparkle(348, 70, 1)),
  // New words, Text 3
  shangdian: svg(storefront()),
  yifu: svg(plain("#F3ECFF") + rack(200, 140, 260) + hung(110, 104, shirt(110, 128, 0.9, "#2FA4E7")) + hung(170, 104, dress(170, 128, 0.9, "#FF8FB1")) + hung(230, 104, shirt(230, 128, 0.9, "#22A565")) + hung(290, 104, dress(290, 128, 0.9, "#FFC53D"))),
  jian: svg(plain("#F3ECFF") + hung(190, 104, shirt(190, 140, 1.6, "#2FA4E7"), 1.6) + `<circle cx="300" cy="80" r="30" fill="#E5484D"/>` + text(300, 92, "1", 34, "#fff")),
  yuan: svg(plain("#FFF6E0") + note100(170, 126, 2.0, "#E5484D") + `<circle cx="300" cy="124" r="40" fill="#F5C542" stroke="#D4A017" stroke-width="4"/>` + text(300, 140, "¥", 46, "#8A5A00")),
  zenmeyang: svg(mall() + place(120, 236, 0.86, wangyixue({ left: "hold", right: "hold", mouth: "open" })) + dress(120, 158, 0.75, "#FFC53D") +
    bubble(70, 52, 54, 46, qmark(70, 64, 32)) + place(300, 236, 0.86, liuming({ right: "thumb", eyes: "happy", mouth: "open" }))),
  gui: svg(plain("#FFF0F0") + hung(140, 104, shirt(140, 140, 1.4, "#7C5CFF"), 1.4) + priceTag(150, 206, "¥9999", 1.25, "#FF8C8C") +
    place(300, 226, 0.95, boy({ left: "palm", right: "palm", mouth: "open" })) + `<g fill="#E5484D">${text(344, 74, "!", 40, "#E5484D")}</g>`),
  chuan: svg(plain("#EAF6FF") + place(200, 226, 1.15, liuxiaoming({ left: "front", right: "front", mouth: "open", eyes: "happy" })) +
    `<path d="M172 142 Q200 134 228 142 L236 196 H208 V150 H192 V196 H164Z" fill="#E5484D"/><path d="M172 142 L150 176 L162 182 L176 158Z" fill="#E5484D"/><path d="M228 142 L250 176 L238 182 L224 158Z" fill="#E5484D"/>` +
    `<path d="M262 120 q22 26 0 56" stroke="#2FA4E7" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M254 170 l8 8 l6 -10" stroke="#2FA4E7" stroke-width="4" fill="none" stroke-linecap="round"/>` + sparkle(120, 80, 0.9) + sparkle(290, 90, 0.7, "#2FA4E7")),
  nv: svg(plain("#FFF0F6") + place(150, 226, 1.15, liuxiaoxue({ right: "wave", eyes: "happy", mouth: "open" })) + symbol(290, 110, "f")),
  nan: svg(plain("#EAF4FF") + place(150, 226, 1.15, boy({ left: "wave", mouth: "open" })) + symbol(290, 110, "m")),
  nar: svg(outdoor({ building: true, tree: false }) + place(90, 226, 1.0, boy({ right: "point", mouth: "open" })) + dashed(150, 136, 300, 128) + `<path d="M300 118 L316 128 L300 138Z" fill="#E5484D"/>`),

  // Texts
  "scene-shop": svg(shop() + place(90, 236, 0.84, wangyixue({ right: "point", mouth: "open" })) + place(170, 236, 0.84, clerk({ right: "point", eyes: "happy" })) + apron(170, 236, 0.84)),
  "scene-market": svg(market() + place(66, 236, 0.84, wangyixue({ right: "point", mouth: "open" })) + place(256, 236, 0.8, vendor({ left: "wave", mouth: "open" })) + apron(256, 236, 0.8, "#3FAE6A") +
    `<rect x="140" y="160" width="236" height="40" rx="4" fill="#C98B5A"/>` + crate(178, 160, 70, `${apple(166, 162, 0.7)}${apple(186, 160, 0.7, "#F25C54")}${apple(176, 150, 0.7)}`) + crate(256, 160, 70, `${orange(244, 160, 0.7)}${orange(266, 160, 0.7)}${orange(256, 150, 0.7)}`) + crate(334, 160, 70, `${banana(334, 156, 0.7)}${grapes(352, 156, 0.5)}`)),
  "scene-mall": svg(mall() + place(110, 236, 0.86, wangyixue({ left: "hold", right: "hold", mouth: "open" })) + dress(110, 158, 0.75, "#FF8FB1") + place(320, 236, 0.86, liuming({ right: "thumb", eyes: "happy", mouth: "open" }))),

  // Describe the pictures (the book's four photos)
  "talk-apples": svg(plain("#FFF0F0") + [[110, 150], [160, 140], [210, 152], [260, 142], [310, 150], [135, 110], [185, 104], [235, 108], [285, 112], [160, 74], [210, 70], [260, 76]].map(([x, y], i) => apple(x, y, 1.3, i % 3 === 1 ? "#F25C54" : "#E5484D")).join("") + priceTag(330, 206, "¥3.5", 1)),
  "talk-movie": svg(`<rect width="${W}" height="${H}" fill="#2D2440"/><rect x="60" y="26" width="280" height="140" rx="6" fill="#4A6FA5"/><path d="M60 140 L140 90 L200 130 L260 80 L340 140 V166 H60Z" fill="#6B5B4B"/>` +
    `<g transform="translate(200 108)"><circle r="16" fill="#fff"/><rect x="-14" y="10" width="28" height="30" rx="8" fill="#fff"/><rect x="-9" y="-6" width="18" height="10" rx="4" fill="#9FD3F5"/></g>` +
    [80, 140, 200, 260, 320].map((x) => `<rect x="${x - 22}" y="190" width="44" height="34" rx="8" fill="#E5484D"/>`).join("") + sparkle(300, 50, 0.8, "#FFE27A") + sparkle(90, 60, 0.6, "#FFE27A")),
  "talk-cups": svg(plain("#FFF0F8") + mug(150, 150, 1.4, "#7C5CFF") + mug(210, 130, 1.4, "#F2781F") + mug(250, 160, 1.4, "#22A565") + mug(190, 176, 1.2, "#2FA4E7") + priceTag(330, 70, "¥5", 1)),
  "talk-jacket": svg(plain("#FFEFF3") + hung(190, 104, shirt(190, 142, 1.7, "#F9A8C4"), 1.7) + priceTag(300, 176, "¥80", 1.1)),
};

const portraits = {
  "avatar-wangyixue": portrait(wangyixue({ mouth: "open", eyes: "happy" }), { bg: "#FFE3E0", scale: 1.05, y: 268 }),
  "avatar-liuming": portrait(liuming({ mouth: "open" }), { bg: "#E3EEFF", scale: 1.05, y: 268 }),
  "avatar-clerk": portrait(clerk({ mouth: "open", eyes: "happy" }) + apron(0, 0, 1), { bg: "#FFE8F1", scale: 1.05, y: 268 }),
  "avatar-vendor": portrait(vendor({ mouth: "open" }) + apron(0, 0, 1, "#3FAE6A"), { bg: "#FFF0DC", scale: 1.05, y: 268 }),
};

for (const [name, content] of Object.entries({ ...scenes, ...portraits })) writeFileSync(`${out}${name}.svg`, content);
console.log(`Wrote ${Object.keys(scenes).length + Object.keys(portraits).length} illustrations to lessons/hsk1-10/img/`);
