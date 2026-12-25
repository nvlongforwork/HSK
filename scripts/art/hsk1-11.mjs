// Illustrations for HSK 1 Lesson 11 «我读大学呢». Run: node scripts/art/hsk1-11.mjs
import { writeFileSync, mkdirSync } from "node:fs";
import { wangyifei, liwen, liuming, liuxiaoxue, liuxiaoming, wangyixue, boy, boy2, girl, girl2, girl3, annie } from "./cast.mjs";
import { svg, place, portrait, outdoor, classroom, office, plain, sparkle, heart, waveLines, arrow, desk, openBook, W, H } from "./kit.mjs";

const out = new URL("../../lessons/hsk1-11/img/", import.meta.url).pathname;
mkdirSync(out, { recursive: true });

const INK = "#3A2A22";
const FONT = "'PingFang SC','Microsoft YaHei','Noto Sans CJK SC',sans-serif";

/* ---------- Local props and backgrounds ---------- */

// A phone held at the ear: with the "up" pose the hand sits beside the head.
const phoneAtEar = (x, y, s, side = 1, kind = "adult") => {
  const [hx, hy] = kind === "adult" ? [side * 31, -163] : [side * 29, -111];
  return place(x, y, s, `<rect x="${hx - 5}" y="${hy - 14}" width="10" height="20" rx="3" fill="#2D3142" transform="rotate(${side * 12} ${hx} ${hy})"/><rect x="${hx - 3}" y="${hy - 11}" width="6" height="13" rx="1.5" fill="#8FD3FF" transform="rotate(${side * 12} ${hx} ${hy})"/>`);
};

function road() {
  return `<rect width="${W}" height="${H}" fill="#BFE6FF"/>
  <g fill="#fff" opacity=".9"><ellipse cx="80" cy="36" rx="30" ry="10"/><ellipse cx="300" cy="28" rx="26" ry="9"/></g>
  <g>${[[20, 70, 60, 110, "#FFE3B3"], [90, 50, 54, 130, "#D7E9F7"], [300, 60, 70, 120, "#FFD6D6"], [356, 82, 44, 98, "#E3F8EC"]].map(([x, y, w, h, c]) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}"/>${Array.from({ length: 6 }, (_, i) => `<rect x="${x + 8 + (i % 2) * (w / 2 - 4)}" y="${y + 12 + Math.floor(i / 2) * 26}" width="${w / 2 - 16}" height="14" fill="#9FD3F5"/>`).join("")}`).join("")}</g>
  <rect y="172" width="${W}" height="${H - 172}" fill="#6B7280"/>
  <g fill="#F5F5F5">${[20, 100, 180, 260, 340].map((x) => `<rect x="${x}" y="204" width="44" height="6" rx="3"/>`).join("")}</g>`;
}

// Side-view car; anything drawn before it shows only through the window.
function car(x, y, s = 1, color = "#E5484D", taxi = false) {
  const body = `<path fill-rule="evenodd" fill="${color}" d="M-110 -10 Q-112 -38 -86 -42 L-58 -44 Q-40 -84 0 -86 Q44 -86 62 -46 L96 -42 Q116 -38 114 -10 Z
    M-46 -48 Q-30 -76 -2 -78 L-2 -48 Z M6 -78 Q38 -76 52 -48 L6 -48 Z"/>`;
  return place(x, y, s, `${body}
    <rect x="-108" y="-26" width="16" height="8" rx="3" fill="#FFE27A"/><rect x="94" y="-26" width="18" height="8" rx="3" fill="#FFB3B3"/>
    ${taxi ? `<rect x="-14" y="-98" width="30" height="12" rx="3" fill="#FFC53D"/>` : ""}
    ${[-66, 66].map((wx) => `<circle cx="${wx}" cy="-6" r="19" fill="#2D3142"/><circle cx="${wx}" cy="-6" r="8" fill="#C9CED6"/>`).join("")}`);
}

function restaurant(x, y, s = 1) {
  return place(x, y, s, `<rect x="-90" y="-120" width="180" height="120" fill="#FFF1DC"/>
    <path d="M-104 -116 L0 -152 L104 -116 Z" fill="#E5484D"/>
    <rect x="-70" y="-108" width="140" height="26" rx="5" fill="#B4232C"/>
    <g transform="translate(-40 -95)"><path d="M-12 -2 H12 Q10 12 0 12 Q-10 12 -12 -2Z" fill="#fff"/><path d="M-4 -12 L2 -2 M4 -14 L8 -2" stroke="#fff" stroke-width="2.5" stroke-linecap="round"/></g>
    <g fill="#FFE27A">${[-6, 14, 34, 54].map((cx) => `<circle cx="${cx}" cy="-95" r="5"/>`).join("")}</g>
    <rect x="-70" y="-70" width="40" height="32" rx="3" fill="#9FD3F5"/><rect x="30" y="-70" width="40" height="32" rx="3" fill="#9FD3F5"/>
    <rect x="-18" y="-62" width="36" height="62" rx="3" fill="#B97A4A"/>
    <g fill="#E5484D">${[-82, 82].map((lx) => `<ellipse cx="${lx}" cy="-60" rx="9" ry="12"/><rect x="${lx - 2}" y="-74" width="4" height="4"/>`).join("")}</g>`);
}

function university(x, y, s = 1) {
  return place(x, y, s, `<rect x="-120" y="-96" width="240" height="96" fill="#F3EDE2"/>
    <path d="M-134 -94 L0 -138 L134 -94 Z" fill="#8E6FBF"/><circle cx="0" cy="-110" r="12" fill="#FFE27A" stroke="#C98B5A" stroke-width="3"/>
    ${[-96, -60, -24, 24, 60, 96].map((cx) => `<rect x="${cx - 7}" y="-90" width="14" height="80" fill="#fff" stroke="#D9CBB8" stroke-width="2"/>`).join("")}
    <rect x="-130" y="-12" width="260" height="12" fill="#D9CBB8"/>
    <rect x="-14" y="-60" width="28" height="50" rx="3" fill="#B97A4A"/>
    <g transform="translate(70 -160)"><rect x="0" y="0" width="3" height="40" fill="#8B5A2B"/><path d="M3 2 L34 9 L3 16 Z" fill="#E5484D"/></g>`);
}

function bedroom() {
  return `<rect width="${W}" height="${H}" fill="#EEF2FF"/>
  <rect y="182" width="${W}" height="${H - 182}" fill="#D6C2A8"/>
  <rect x="300" y="30" width="76" height="66" rx="5" fill="#fff"/><rect x="306" y="36" width="64" height="54" rx="3" fill="#FFE7A8"/>
  <circle cx="338" cy="60" r="12" fill="#FFC53D"/>`;
}

function bed(x, y, s = 1, color = "#7C9CD6") {
  return place(x, y, s, `<rect x="-120" y="-70" width="16" height="78" rx="5" fill="#B97A4A"/><rect x="104" y="-40" width="16" height="48" rx="5" fill="#B97A4A"/>
    <rect x="-110" y="-30" width="226" height="30" rx="6" fill="#fff"/>
    <ellipse cx="-74" cy="-38" rx="34" ry="14" fill="#fff" stroke="#E2E8F0" stroke-width="2"/>`);
}
const blanket = (x, y, s = 1, color = "#7C9CD6") => place(x, y, s, `<path d="M-50 -46 Q30 -64 116 -46 L116 -6 L-50 -6 Z" fill="${color}"/><path d="M-50 -46 Q30 -64 116 -46" stroke="#fff" stroke-width="5" fill="none" opacity=".6"/>`);

// A sleeping head on a pillow (eyes closed downwards, small open mouth).
function sleepHead(x, y, r = 26, hair = "#3B2A22", girlStyle = false) {
  return `<g transform="translate(${x} ${y})"><circle r="${r}" fill="#FFDCC4"/>
    <path d="M${-r * 1.05} ${r * 0.1} C${-r * 1.15} ${-r * 1.25} ${r * 1.15} ${-r * 1.25} ${r * 1.05} ${r * 0.1} L${r * 0.8} ${-r * 0.3} L${r * 0.4} ${-r * 0.45} L0 ${-r * 0.3} L${-r * 0.45} ${-r * 0.45} L${-r * 0.85} ${-r * 0.25}Z" fill="${hair}"/>
    ${girlStyle ? `<circle cx="${r * 1.05}" cy="${-r * 0.1}" r="${r * 0.38}" fill="${hair}"/>` : ""}
    ${[-1, 1].map((sd) => `<path d="M${sd * r * 0.36 - r * 0.13} ${r * 0.12} Q${sd * r * 0.36} ${r * 0.28} ${sd * r * 0.36 + r * 0.13} ${r * 0.12}" stroke="${INK}" stroke-width="2.2" fill="none" stroke-linecap="round"/>`).join("")}
    ${[-1, 1].map((sd) => `<ellipse cx="${sd * r * 0.58}" cy="${r * 0.4}" rx="${r * 0.14}" ry="${r * 0.08}" fill="#FF9AA6" opacity=".75"/>`).join("")}
    <ellipse cx="0" cy="${r * 0.52}" rx="${r * 0.09}" ry="${r * 0.11}" fill="#9C3434"/></g>`;
}
const zzz = (x, y, s = 1) => `<g fill="#7C5CFF" font-family="Arial, sans-serif" font-weight="800"><text x="${x}" y="${y}" font-size="${18 * s}">Z</text><text x="${x + 14 * s}" y="${y - 14 * s}" font-size="${14 * s}">z</text><text x="${x + 26 * s}" y="${y - 26 * s}" font-size="${11 * s}">z</text></g>`;

const clock = (x, y, r = 24, h = 2, m = 0) => {
  const ha = ((h % 12) + m / 60) * 30 - 90, ma = m * 6 - 90, rad = (a) => (a * Math.PI) / 180;
  return `<g><circle cx="${x}" cy="${y}" r="${r}" fill="#fff" stroke="#E5484D" stroke-width="${r / 7}"/>${[0, 90, 180, 270].map((a) => `<circle cx="${x + Math.cos(rad(a)) * r * 0.72}" cy="${y + Math.sin(rad(a)) * r * 0.72}" r="${r / 14}" fill="${INK}"/>`).join("")}
  <line x1="${x}" y1="${y}" x2="${x + Math.cos(rad(ha)) * r * 0.45}" y2="${y + Math.sin(rad(ha)) * r * 0.45}" stroke="${INK}" stroke-width="${r / 8}" stroke-linecap="round"/>
  <line x1="${x}" y1="${y}" x2="${x + Math.cos(rad(ma)) * r * 0.68}" y2="${y + Math.sin(rad(ma)) * r * 0.68}" stroke="${INK}" stroke-width="${r / 12}" stroke-linecap="round"/></g>`;
};
const alarm = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><circle cx="-14" cy="-24" r="8" fill="#E5484D"/><circle cx="14" cy="-24" r="8" fill="#E5484D"/>${clock(0, 0, 22, 7, 0)}<path d="M-14 20 L-18 28 M14 20 L18 28" stroke="${INK}" stroke-width="3" stroke-linecap="round"/></g>`;
const bubble = (x, y, w, h, inner, tail = "left") => `<g><rect x="${x - w / 2}" y="${y - h / 2}" width="${w}" height="${h}" rx="${Math.min(w, h) / 2.4}" fill="#fff" stroke="#E2E8F0" stroke-width="2"/>
  <path d="M${tail === "left" ? x - w / 4 : x + w / 4} ${y + h / 2 - 2} l${tail === "left" ? -12 : 12} 16 l${tail === "left" ? 4 : -4} -16Z" fill="#fff"/>${inner}</g>`;
const qmark = (x, y, size = 30, color = "#E5484D") => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Arial, sans-serif" font-weight="900" font-size="${size}" fill="${color}">?</text>`;
const think = (x, y, r, inner) => `<g><circle cx="${x - r * 0.9}" cy="${y + r * 1.05}" r="${r * 0.12}" fill="#fff" stroke="#E2E8F0" stroke-width="2"/><circle cx="${x - r * 0.65}" cy="${y + r * 0.8}" r="${r * 0.2}" fill="#fff" stroke="#E2E8F0" stroke-width="2"/><ellipse cx="${x}" cy="${y}" rx="${r * 1.2}" ry="${r}" fill="#fff" stroke="#E2E8F0" stroke-width="2"/>${inner}</g>`;
function bulb(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})"><g stroke="#FFC53D" stroke-width="3" stroke-linecap="round">${[-60, -30, 0, 30, 60].map((a) => `<line x1="${Math.sin((a * Math.PI) / 180) * 26}" y1="${-Math.cos((a * Math.PI) / 180) * 26 - 4}" x2="${Math.sin((a * Math.PI) / 180) * 36}" y2="${-Math.cos((a * Math.PI) / 180) * 36 - 4}"/>`).join("")}</g>
    <circle cx="0" cy="-4" r="17" fill="#FFE27A" stroke="#F2B705" stroke-width="2"/><rect x="-7" y="12" width="14" height="10" rx="2" fill="#94A3B8"/></g>`;
}
function magnifier(x, y, s = 1, angle = -35) {
  return `<g transform="translate(${x} ${y}) scale(${s}) rotate(${angle})"><circle r="18" fill="#DFF3FF" fill-opacity=".7" stroke="#2D3142" stroke-width="5"/><rect x="-4" y="18" width="8" height="26" rx="3" fill="#8B5A2B"/></g>`;
}
function microscope(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-34" y="-8" width="68" height="10" rx="4" fill="#475569"/><path d="M-6 -8 Q-24 -40 -4 -66" stroke="#475569" stroke-width="10" fill="none" stroke-linecap="round"/>
    <rect x="-6" y="-92" width="16" height="40" rx="4" fill="#64748B" transform="rotate(20 2 -72)"/><rect x="-22" y="-40" width="40" height="6" rx="2" fill="#94A3B8"/><circle cx="16" cy="-50" r="5" fill="#94A3B8"/></g>`;
}
const pillBottle = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-16" y="-44" width="32" height="44" rx="6" fill="#fff" stroke="#E2E8F0" stroke-width="2"/><rect x="-18" y="-54" width="36" height="12" rx="3" fill="#2FA4E7"/><rect x="-5" y="-34" width="10" height="24" fill="#E5484D"/><rect x="-12" y="-27" width="24" height="10" fill="#E5484D"/></g>`;
const redCross = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><circle r="26" fill="#fff" stroke="#E5484D" stroke-width="3"/><rect x="-6" y="-18" width="12" height="36" fill="#E5484D"/><rect x="-18" y="-6" width="36" height="12" fill="#E5484D"/></g>`;
function tv(x, y, s = 1, on = true) {
  return `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-50" y="-64" width="100" height="64" rx="6" fill="#2D3142"/><rect x="-44" y="-58" width="88" height="52" rx="3" fill="${on ? "#8FD3FF" : "#4B5563"}"/>
    ${on ? `<circle cx="-10" cy="-34" r="10" fill="#FFC53D"/><path d="M-44 -14 L-16 -30 L4 -18 L22 -32 L44 -14 V-6 H-44Z" fill="#7BC67E"/>` : ""}<rect x="-6" y="0" width="12" height="10" fill="#2D3142"/><rect x="-24" y="10" width="48" height="5" rx="2" fill="#2D3142"/></g>`;
}
const books = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">${[["#E5484D", 0], ["#2FA4E7", -12], ["#22A565", -24], ["#FFC53D", -36]].map(([c, dy], i) => `<rect x="${-28 + (i % 2) * 4}" y="${dy - 12}" width="56" height="12" rx="2" fill="${c}"/>`).join("")}</g>`;
const ball = (x, y, r = 14) => `<g><circle cx="${x}" cy="${y}" r="${r}" fill="#FFC53D"/><path d="M${x - r} ${y} Q${x} ${y - r * 0.6} ${x + r} ${y} M${x - r} ${y} Q${x} ${y + r * 0.6} ${x + r} ${y}" stroke="#E5484D" stroke-width="2.5" fill="none"/></g>`;
const iceCream = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-12 0 L0 34 L12 0Z" fill="#E7B57A"/><circle cx="0" cy="-6" r="13" fill="#FF9AB8"/><circle cx="-6" cy="-14" r="9" fill="#FFF1C9"/><circle cx="7" cy="-15" r="9" fill="#9FE0B5"/></g>`;
function calendarBack(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-70" y="-60" width="140" height="120" rx="8" fill="#fff" stroke="#E2E8F0" stroke-width="2"/><rect x="-70" y="-60" width="140" height="28" rx="8" fill="#E5484D"/>
    ${Array.from({ length: 14 }, (_, i) => `<rect x="${-60 + (i % 7) * 18}" y="${-22 + Math.floor(i / 7) * 34}" width="14" height="26" rx="3" fill="${i === 9 ? "#FFC53D" : i === 10 ? "#2FA4E7" : "#F1F5F9"}"/>`).join("")}
    <path d="M-14 46 Q-30 58 -44 48" stroke="#E5484D" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M-48 42 L-44 50 L-36 46" stroke="#E5484D" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`;
}
function shelf(x, y, w = 150) {
  const colors = ["#E5484D", "#FFC53D", "#2FA4E7", "#22A565", "#FF8FB1", "#7C5CFF", "#F2781F"];
  return `<g><rect x="${x}" y="${y}" width="${w}" height="140" fill="#E7D3B5"/>${[0, 1, 2, 3].map((r) => `<rect x="${x}" y="${y + 30 + r * 34}" width="${w}" height="5" fill="#B97A4A"/>${Array.from({ length: Math.floor(w / 18) }, (_, i) => `<rect x="${x + 4 + i * 18}" y="${y + 6 + r * 34}" width="14" height="24" rx="2" fill="${colors[(i + r * 3) % colors.length]}"/>`).join("")}`).join("")}</g>`;
}
function supermarket() {
  return `<rect width="${W}" height="${H}" fill="#F5F8FF"/><rect y="186" width="${W}" height="${H - 186}" fill="#DDE4EE"/>${shelf(10, 40, 130)}${shelf(260, 40, 130)}
  <rect x="150" y="18" width="100" height="22" rx="5" fill="#22A565"/><g fill="#fff">${[170, 190, 210, 230].map((cx) => `<circle cx="${cx}" cy="29" r="4"/>`).join("")}</g>`;
}
function cart(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-40 -50 L-30 -10 H30 L40 -50 Z" fill="none" stroke="#64748B" stroke-width="4"/><path d="M-40 -50 H-52" stroke="#64748B" stroke-width="4" stroke-linecap="round"/>
    <rect x="-24" y="-46" width="16" height="22" fill="#E5484D"/><rect x="-4" y="-50" width="14" height="26" fill="#FFC53D"/><circle cx="20" cy="-36" r="9" fill="#7BC67E"/><circle cx="-22" cy="0" r="6" fill="#2D3142"/><circle cx="22" cy="0" r="6" fill="#2D3142"/></g>`;
}
function playIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})"><circle r="16" fill="#22A565"/><path d="M-5 -8 L9 0 L-5 8Z" fill="#fff"/></g>`;
}
const progress = (x, y, w = 90, p = 0.6) => `<g><rect x="${x}" y="${y}" width="${w}" height="10" rx="5" fill="#E2E8F0"/><rect x="${x}" y="${y}" width="${w * p}" height="10" rx="5" fill="#22A565"/></g>`;
const lamp = (x, y) => `<g><path d="M${x} ${y} V${y - 50} L${x + 26} ${y - 70}" stroke="#475569" stroke-width="4" fill="none"/><path d="M${x + 14} ${y - 84} L${x + 46} ${y - 66} L${x + 30} ${y - 58} Z" fill="#FFC53D"/><ellipse cx="${x}" cy="${y}" rx="14" ry="4" fill="#475569"/></g>`;
const nightRoom = () => `<rect width="${W}" height="${H}" fill="#2C3E63"/><rect x="290" y="30" width="80" height="64" rx="5" fill="#1B2742"/><circle cx="345" cy="56" r="12" fill="#FFF1C9"/><circle cx="339" cy="52" r="11" fill="#1B2742"/>${[[306, 44], [322, 78], [356, 82]].map(([sx, sy]) => sparkle(sx, sy, 0.35, "#FFF1C9")).join("")}<rect y="188" width="${W}" height="${H - 188}" fill="#3B4A6B"/>`;
const shine = (x, y) => `<ellipse cx="${x}" cy="${y}" rx="120" ry="70" fill="#FFE7A8" opacity=".35"/>`;

/* ---------- Scenes ---------- */

const scenes = {
  // Words, Text 1
  shihou: svg(classroom() + place(150, 236, 0.9, liwen({ left: "hip", right: "up", mouth: "open" })) + clock(250, 110, 46, 3, 0) + qmark(312, 82, 40) + qmark(212, 60, 26, "#2FA4E7")),
  fandian: svg(outdoor({ building: false }) + restaurant(230, 190, 1.05) + place(90, 228, 0.85, girl3({ right: "point", mouth: "open" }))),
  zhidao: svg(office() + place(200, 236, 0.95, liwen({ right: "up", left: "hip", eyes: "happy", mouth: "open" })) + bulb(268, 70, 1.1)),
  zhengzai: svg(plain("#EAF7FF") + place(150, 222, 0.95, girl2({ left: "book", right: "book", props: [["books", 1]], bookColor: "#2FA4E7", eyes: "open" })) + playIcon(268, 92, 1.4) + progress(222, 128, 96, 0.55) + clock(268, 176, 22, 4, 0)),
  zhao: svg(outdoor({ building: false }) + place(200, 226, 1.05, boy({ right: "point", left: "hip", mouth: "open" })) + magnifier(254, 112, 1.3) + qmark(150, 66, 30, "#2FA4E7")),
  kaiche: svg(road() + `<clipPath id="seat"><rect width="400" height="200"/></clipPath><g clip-path="url(#seat)">` + place(192, 236, 0.6, wangyixue({ left: "front", right: "front", mouth: "open" })) + `</g>` + car(220, 214, 1.15, "#2FA4E7") + `<circle cx="174" cy="148" r="9" fill="none" stroke="#2D3142" stroke-width="3"/>`),
  che: svg(road() + car(200, 214, 1.3, "#E5484D") + sparkle(320, 92, 0.9)),
  // Words, Text 2
  zai: svg(plain("#FFF6E8") + tv(110, 150, 1) + place(250, 226, 0.95, boy2({ left: "front", right: "front", eyes: "open", mouth: "open" })) + playIcon(330, 70, 1.1)),
  du: svg(classroom({ board: "ā á ǎ à" }) + place(200, 214, 0.95, girl3({ left: "book", right: "book", mouth: "open", props: [["books", 1]], bookColor: "#E5484D" })) + desk(200, 176, 130) + openBook(200, 172, 1.1)),
  daxue: svg(outdoor({ building: false, tree: true }) + university(232, 188, 1.05)),
  daxuesheng: svg(outdoor({ building: false }) + university(282, 178, 0.7) + place(150, 234, 0.95, liwen({ left: "book", right: "wave", backpack: "#22A565", props: [["book", -1]], bookColor: "#7C5CFF", mouth: "open" }))),
  xue: svg(classroom({ board: "学" }) + place(110, 222, 0.8, wangyifei({ left: "point", props: [["pointer", -1]] })) + place(262, 222, 0.82, boy({ left: "up", right: "down", eyes: "happy", mouth: "open" })) + place(340, 222, 0.82, girl({ right: "front", left: "front" }))),
  yi: svg(plain("#EAF7F4") + microscope(130, 196, 1.4) + pillBottle(230, 196, 1.3) + redCross(310, 118, 1.3) + sparkle(200, 70, 0.9, "#2FA4E7")),
  // Words, Text 3
  didi: svg(plain("#FFF6E8") + place(140, 226, 1.05, liuxiaoxue({ right: "point", mouth: "open" })) + place(262, 226, 0.78, liuxiaoming({ left: "wave", eyes: "happy", mouth: "open" })) + heart(262, 64, 0.9)),
  qichuang: svg(bedroom() + bed(170, 214, 1) + place(150, 196, 0.78, boy({ left: "up", right: "up", eyes: "happy", mouth: "open" })) + blanket(170, 214, 1) + alarm(330, 160, 1) + sparkle(260, 80, 0.8)),
  shuijiao: svg(bedroom() + bed(200, 214, 1.05) + sleepHead(130, 160, 26, "#3B2A22") + blanket(200, 214, 1.05) + zzz(170, 120, 1.3)),
  shui: svg(plain("#EEF2FF") + `<rect x="80" y="150" width="240" height="56" rx="16" fill="#E38B5A"/><rect x="70" y="128" width="40" height="78" rx="14" fill="#C9734A"/><rect x="290" y="128" width="40" height="78" rx="14" fill="#C9734A"/>` + sleepHead(140, 132, 24, "#2B1E18", true) + `<path d="M162 148 Q240 120 300 150 L300 170 L162 170Z" fill="#FF8FB1"/>` + zzz(170, 98, 1.1)),
  nali: svg(outdoor({ building: false }) + restaurant(330, 180, 0.6) + place(120, 226, 1, girl({ right: "point", mouth: "open" })) + arrow(176, 120, 80, "#2FA4E7")),
  nali2: svg(outdoor() + place(170, 226, 1, boy2({ left: "hip", right: "hip", mouth: "open" })) + qmark(120, 72, 38) + qmark(222, 58, 30, "#2FA4E7") + qmark(250, 100, 24, "#22A565")),
  zuotian: svg(plain("#FFF6E8") + calendarBack(200, 126, 1.25)),
  wen: svg(classroom() + place(140, 230, 0.9, girl2({ right: "up", mouth: "open" })) + bubble(210, 64, 54, 46, qmark(210, 76, 32)) + place(290, 236, 0.86, wangyifei({ left: "palm", eyes: "happy" }))),
  dui: svg(plain("#FFF6E8") + place(110, 226, 0.95, girl3({ right: "point", mouth: "open" })) + arrow(160, 118, 90, "#E5484D") + place(300, 226, 0.95, boy({ left: "down", eyes: "open" }))),
  shuo: svg(outdoor({ building: false }) + place(160, 226, 1.05, liuxiaoxue({ right: "palm", mouth: "open" })) + bubble(262, 76, 104, 54, `<g fill="#94A3B8">${[0, 1, 2].map((i) => `<rect x="${226}" y="${62 + i * 12}" width="${72 - i * 14}" height="6" rx="3"/>`).join("")}</g>`)),
  yao: svg(outdoor({ building: false }) + place(140, 226, 1, liuxiaoming({ left: "point", right: "hip", mouth: "open" })) + think(270, 84, 46, iceCream(270, 80, 1.3)) + heart(186, 60, 0.7)),
  xiaopengyou: svg(outdoor() + place(110, 224, 0.8, girl({ right: "up", mouth: "open", eyes: "happy" })) + place(200, 224, 0.8, boy2({ left: "wave", right: "up", mouth: "open" })) + place(290, 224, 0.8, girl2({ left: "up", mouth: "open" })) + ball(246, 92, 15) + sparkle(160, 72, 0.7)),

  // Dialogue scenes
  "scene-t1": svg(road() + place(108, 216, 0.82, wangyifei({ right: "up", left: "hip", mouth: "open" })) + phoneAtEar(108, 216, 0.82, 1) + `<clipPath id="seat"><rect width="400" height="200"/></clipPath><g clip-path="url(#seat)">` + place(243, 238, 0.56, liwen({ left: "up", right: "front", mouth: "open" })) + phoneAtEar(243, 238, 0.56, -1) + `</g>` + car(268, 214, 1.05, "#FFC53D", true)),
  "scene-t2": svg(`<rect width="${W}" height="${H}" fill="#FFF1DC"/><rect y="184" width="${W}" height="${H - 184}" fill="#E7BE91"/><g fill="#E5484D">${[60, 200, 340].map((lx) => `<ellipse cx="${lx}" cy="40" rx="12" ry="16"/>`).join("")}</g>` +
    place(118, 222, 0.82, wangyifei({ right: "palm", mouth: "open" })) + place(282, 222, 0.82, liwen({ left: "front", right: "front", eyes: "happy", mouth: "open" })) +
    `<rect x="120" y="168" width="160" height="10" rx="4" fill="#C98B5A"/><rect x="134" y="178" width="10" height="44" fill="#A86B3F"/><rect x="256" y="178" width="10" height="44" fill="#A86B3F"/>` +
    `<g><ellipse cx="180" cy="164" rx="16" ry="5" fill="#fff"/><ellipse cx="222" cy="164" rx="16" ry="5" fill="#fff"/><rect x="194" y="150" width="12" height="14" rx="3" fill="#7BC67E"/></g>`),
  "scene-t3": svg(`<rect width="${W}" height="${H}" fill="#FFF1E0"/><rect y="182" width="${W}" height="${H - 182}" fill="#E9C9A3"/>` +
    think(300, 62, 46, `${sleepHead(286, 62, 16)}<path d="M296 62 Q320 52 340 62 L340 74 L296 74Z" fill="#7C9CD6"/>${zzz(312, 46, 0.6)}`) +
    place(110, 236, 0.86, liuming({ shirt: "#2D3142", left: "hold", right: "palm", mouth: "open", props: [["book", -1]], bookColor: "#5B3A29" })) + place(220, 228, 0.92, liuxiaoxue({ left: "front", right: "front", eyes: "open" }))),

  // Speaking pictures from the book's exercise
  "sp-shop": svg(supermarket() + place(150, 230, 0.86, wangyixue({ right: "point", mouth: "open" })) + place(236, 230, 0.72, liuxiaoxue({ left: "point", mouth: "open" })) + cart(320, 220, 1)),
  "sp-table": svg(plain("#F5F8FF") + `<rect x="80" y="110" width="240" height="16" rx="5" fill="#C98B5A"/><path d="M104 126 L120 210 M296 126 L280 210 M126 126 L104 210 M274 126 L296 210" stroke="#3D3A4B" stroke-width="9" stroke-linecap="round"/>` + qmark(200, 86, 44, "#2FA4E7")),
  "sp-study": svg(nightRoom() + lamp(286, 180) + place(190, 222, 0.92, boy2({ left: "book", right: "book", mouth: "smile" })) + desk(200, 180, 190) + openBook(184, 176, 1.1) + `<rect x="214" y="168" width="22" height="5" rx="2" fill="#E5484D" transform="rotate(-20 225 170)"/>`),
  "sp-read": svg(plain("#FFF6E8") + tv(330, 120, 0.7, false) + place(160, 222, 0.92, annie({ left: "book", right: "book", props: [["books", 1]], bookColor: "#22A565", eyes: "open" })) + desk(170, 178, 170) + openBook(160, 174, 1.1) + books(250, 174, 0.8)),
  intro: svg(classroom() + shine(200, 140) + place(160, 236, 0.92, liwen({ right: "book", left: "book", props: [["book", 1]], bookColor: "#2FA4E7", mouth: "open" })) + microscope(290, 192, 1.1) + sparkle(250, 70, 0.9)),
};

const portraits = {
  "avatar-wangyifei": portrait(wangyifei({ mouth: "open" }), { bg: "#FFE3E0", scale: 1.2, y: 288 }),
  "avatar-liwen": portrait(liwen({ mouth: "open" }), { bg: "#E3F4FF", scale: 1.2, y: 288 }),
  "avatar-liuming": portrait(liuming({ shirt: "#2D3142", mouth: "open" }), { bg: "#E3F8EC", scale: 1.2, y: 288 }),
  "avatar-liuxiaoxue": portrait(liuxiaoxue({ mouth: "open" }), { bg: "#FFE8F0", scale: 1.3, y: 236 }),
};

for (const [name, content] of Object.entries({ ...scenes, ...portraits })) writeFileSync(`${out}${name}.svg`, content);
console.log(`Wrote ${Object.keys(scenes).length + Object.keys(portraits).length} illustrations to lessons/hsk1-11/img/`);
