// Illustrations for HSK 1 Lesson 7 «我晚上六点半下班». Run: node scripts/art/hsk1-07.mjs
import { writeFileSync, mkdirSync } from "node:fs";
import { wangyifei, baijiayue, annie, liwen, wangyixue, liuming, yangtongle, boy, boy2, girl, girl2, girl3 } from "./cast.mjs";
import { svg, place, portrait, outdoor, classroom, office, plain, sparkle, heart, waveLines, arrow, desk, openBook, W, H } from "./kit.mjs";

const out = new URL("../../lessons/hsk1-07/img/", import.meta.url).pathname;
mkdirSync(out, { recursive: true });
const INK = "#3A2A22";

/* ---------- Clocks ---------- */

function clock(cx, cy, r, h, m, { rim = "#E5484D", face = "#FFFFFF", numbers = true, body = true, hands = true } = {}) {
  const ha = ((h % 12) + m / 60) * 30, ma = m * 6;
  const hand = (a, len, w, color) => `<line x1="${cx}" y1="${cy}" x2="${(cx + Math.sin((a * Math.PI) / 180) * len).toFixed(1)}" y2="${(cy - Math.cos((a * Math.PI) / 180) * len).toFixed(1)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"/>`;
  const ticks = Array.from({ length: 60 }, (_, i) => {
    const a = (i * 6 * Math.PI) / 180, big = i % 5 === 0, r1 = r * (big ? 0.82 : 0.88), r2 = r * 0.93;
    return `<line x1="${(cx + Math.sin(a) * r1).toFixed(1)}" y1="${(cy - Math.cos(a) * r1).toFixed(1)}" x2="${(cx + Math.sin(a) * r2).toFixed(1)}" y2="${(cy - Math.cos(a) * r2).toFixed(1)}" stroke="${rim}" stroke-width="${big ? r * 0.035 : r * 0.015}"/>`;
  }).join("");
  const nums = numbers ? Array.from({ length: 12 }, (_, i) => {
    const k = i + 1, a = (k * 30 * Math.PI) / 180;
    return `<text x="${(cx + Math.sin(a) * r * 0.66).toFixed(1)}" y="${(cy - Math.cos(a) * r * 0.66 + r * 0.075).toFixed(1)}" text-anchor="middle" font-family="Arial, sans-serif" font-weight="700" font-size="${(r * 0.2).toFixed(1)}" fill="${INK}">${k}</text>`;
  }).join("") : "";
  const bodySvg = body ? `<circle cx="${cx}" cy="${cy + r * 0.05}" r="${r}" fill="#000" opacity=".08"/><circle cx="${cx}" cy="${cy}" r="${r}" fill="${rim}"/><circle cx="${cx}" cy="${cy}" r="${r * 0.92}" fill="${face}"/>${ticks}${nums}` : "";
  const handSvg = hands ? `${hand(ha, r * 0.45, r * 0.09, INK)}${hand(ma, r * 0.7, r * 0.055, INK)}<circle cx="${cx}" cy="${cy}" r="${r * 0.07}" fill="${INK}"/>` : "";
  return `<g>${bodySvg}${handSvg}</g>`;
}
function alarm(cx, cy, r, h, m) {
  return `<g><path d="M${cx - r * 0.7} ${cy + r * 0.75} l-${r * 0.25} ${r * 0.35} M${cx + r * 0.7} ${cy + r * 0.75} l${r * 0.25} ${r * 0.35}" stroke="#5B3A29" stroke-width="${r * 0.12}" stroke-linecap="round"/>
    <circle cx="${cx - r * 0.72}" cy="${cy - r * 0.78}" r="${r * 0.3}" fill="#E5484D"/><circle cx="${cx + r * 0.72}" cy="${cy - r * 0.78}" r="${r * 0.3}" fill="#E5484D"/>${clock(cx, cy, r, h, m, { rim: "#E5484D" })}</g>`;
}
function digital(cx, cy, text, { color = "#22A565" } = {}) {
  return `<g><rect x="${cx - 92}" y="${cy - 42}" width="184" height="84" rx="16" fill="#2D3142"/><rect x="${cx - 82}" y="${cy - 32}" width="164" height="64" rx="10" fill="#1B1E2B"/>
    <text x="${cx}" y="${cy + 18}" text-anchor="middle" font-family="'Courier New', monospace" font-weight="700" font-size="50" fill="${color}">${text}</text></g>`;
}
const sun = (x, y, r = 22, color = "#FFC53D") => `<g><circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>${Array.from({ length: 8 }, (_, i) => { const a = (i * 45 * Math.PI) / 180; return `<line x1="${(x + Math.cos(a) * r * 1.3).toFixed(1)}" y1="${(y + Math.sin(a) * r * 1.3).toFixed(1)}" x2="${(x + Math.cos(a) * r * 1.65).toFixed(1)}" y2="${(y + Math.sin(a) * r * 1.65).toFixed(1)}" stroke="${color}" stroke-width="${r * 0.18}" stroke-linecap="round"/>`; }).join("")}</g>`;
const moon = (x, y, r = 20) => `<path d="M${x} ${y - r} a${r} ${r} 0 1 0 ${r * 0.9} ${r * 1.5} a${r * 0.8} ${r * 0.8} 0 1 1 -${r * 0.9} -${r * 1.5}Z" fill="#FFE27A"/>`;
const star = (x, y, s = 1) => sparkle(x, y, s, "#FFF3B0");
// A small round badge (sun, sunset or moon) that tells morning, afternoon or evening.
function skyBadge(x, y, kind) {
  if (kind === "moon") return `<g><circle cx="${x}" cy="${y}" r="24" fill="#2D3A6B"/>${moon(x + 2, y - 2, 13)}${star(x - 12, y + 10, 0.35)}</g>`;
  if (kind === "sunset") return `<g><circle cx="${x}" cy="${y}" r="24" fill="#FFD8A8"/><circle cx="${x}" cy="${y + 6}" r="11" fill="#FF8A3D"/><rect x="${x - 20}" y="${y + 8}" width="40" height="10" fill="#FFD8A8"/></g>`;
  return `<g><circle cx="${x}" cy="${y}" r="24" fill="#CFEFFF"/>${sun(x, y, 9)}</g>`;
}
// Wide, short strip for matching rows: the engine shows these at full option width.
const clockStrip = (h, m, badge, bg) => svg(`<rect width="400" height="80" fill="${bg}"/>` + clock(150, 40, 34, h, m) + skyBadge(250, 40, badge), { w: 400, h: 80 });
const clockCard = (h, m, { badge, bg = "#FFF6E8" } = {}) => svg(plain(bg) + clock(200, 118, 92, h, m) + (badge ? skyBadge(318, 52, badge) : ""));

/* ---------- Props and places ---------- */

function phoneAt(x, y, color = "#2D3142") {
  return `<g transform="translate(${x} ${y}) rotate(12)"><rect x="-6" y="-13" width="12" height="24" rx="3" fill="${color}"/><rect x="-4.5" y="-10" width="9" height="16" rx="1.5" fill="#8FD3FF"/></g>`;
}
const callWaves = (x, y, dir = 1) => waveLines(x, y, dir, "#2FA4E7");
function house(x, y, s = 1, { lit = false, color = "#FFF1DC" } = {}) {
  return `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-60" y="-70" width="120" height="70" fill="${color}"/><path d="M-72 -66 L0 -120 L72 -66Z" fill="#E5484D"/>
    <rect x="-14" y="-40" width="28" height="40" rx="3" fill="#B97A4A"/><circle cx="8" cy="-20" r="2" fill="#FFE27A"/>
    <rect x="-48" y="-56" width="24" height="20" rx="2" fill="${lit ? "#FFE27A" : "#9FD3F5"}"/><rect x="24" y="-56" width="24" height="20" rx="2" fill="${lit ? "#FFE27A" : "#9FD3F5"}"/>
    <rect x="30" y="-112" width="12" height="26" fill="#9A6B47"/></g>`;
}
function hospital(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-90" y="-120" width="180" height="120" fill="#FFFFFF" stroke="#D7E3EE" stroke-width="3"/>
    <rect x="-34" y="-150" width="68" height="34" rx="6" fill="#FFFFFF" stroke="#D7E3EE" stroke-width="3"/><rect x="-7" y="-146" width="14" height="26" fill="#E5484D"/><rect x="-13" y="-140" width="26" height="14" fill="#E5484D"/>
    ${[-70, -40, 20, 50].map((wx) => `<rect x="${wx}" y="-100" width="20" height="18" rx="2" fill="#9FD3F5"/><rect x="${wx}" y="-70" width="20" height="18" rx="2" fill="#9FD3F5"/>`).join("")}
    <rect x="-18" y="-44" width="36" height="44" rx="3" fill="#8FD3FF" stroke="#5DA9DB" stroke-width="2"/><line x1="0" y1="-44" x2="0" y2="0" stroke="#5DA9DB" stroke-width="2"/></g>`;
}
function shop(x, y, s = 1) {
  const stripes = Array.from({ length: 8 }, (_, i) => `<path d="M${-80 + i * 20} -96 h20 v18 q-10 10 -20 0Z" fill="${i % 2 ? "#FFFFFF" : "#22A565"}"/>`).join("");
  return `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-80" y="-120" width="160" height="120" fill="#FFF1DC"/><rect x="-86" y="-128" width="172" height="34" rx="4" fill="#B97A4A"/>${stripes}
    <rect x="-66" y="-64" width="64" height="40" rx="3" fill="#BFE6FF"/><rect x="12" y="-70" width="44" height="70" rx="3" fill="#B97A4A"/><circle cx="48" cy="-34" r="3" fill="#FFE27A"/>
    <circle cx="-50" cy="-34" r="8" fill="#E5484D"/><circle cx="-32" cy="-32" r="8" fill="#FFC53D"/><circle cx="-16" cy="-34" r="8" fill="#22A565"/><rect x="-70" y="-26" width="72" height="6" fill="#A86B3F"/></g>`;
}
function cinema(x, y, s = 1) {
  const bulbs = Array.from({ length: 11 }, (_, i) => `<circle cx="${-75 + i * 15}" cy="-104" r="3.5" fill="#FFE27A"/>`).join("");
  return `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-95" y="-150" width="190" height="150" fill="#7C5CFF"/><rect x="-85" y="-125" width="170" height="40" rx="6" fill="#2D3142"/>${bulbs}
    <g transform="translate(0 -136)"><circle r="20" fill="#FFC53D"/>${[0, 72, 144, 216, 288].map((a) => `<circle cx="${(Math.sin((a * Math.PI) / 180) * 11).toFixed(1)}" cy="${(-Math.cos((a * Math.PI) / 180) * 11).toFixed(1)}" r="4.5" fill="#7C5CFF"/>`).join("")}<circle r="3" fill="#7C5CFF"/></g>
    <rect x="-30" y="-62" width="60" height="62" rx="4" fill="#FFD9E2"/><line x1="0" y1="-62" x2="0" y2="0" stroke="#E5484D" stroke-width="2"/>
    <rect x="-82" y="-74" width="40" height="56" rx="3" fill="#FFF"/><path d="M-78 -26 l10 -18 l8 10 l6 -8 l10 16Z" fill="#22A565"/><circle cx="-56" cy="-62" r="5" fill="#FFC53D"/>
    <rect x="42" y="-74" width="40" height="56" rx="3" fill="#FFF"/>${heart(62, -48, 0.9)}</g>`;
}
function screen(x, y, w = 220, h = 120) {
  return `<g><rect x="${x - w / 2 - 8}" y="${y - 8}" width="${w + 16}" height="${h + 16}" rx="6" fill="#2D3142"/><rect x="${x - w / 2}" y="${y}" width="${w}" height="${h}" fill="#BFE6FF"/>
    <path d="M${x - w / 2} ${y + h} L${x - w / 2 + 60} ${y + h - 56} L${x - 10} ${y + h - 16} L${x + 40} ${y + h - 70} L${x + w / 2} ${y + h - 10} V${y + h}Z" fill="#22A565"/>${sun(x + w / 2 - 34, y + 30, 14)}</g>`;
}
function popcorn(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-18 -30 L18 -30 L13 10 L-13 10Z" fill="#FFFFFF"/><path d="M-12 -30 L-9 10 M0 -30 L0 10 M12 -30 L9 10" stroke="#E5484D" stroke-width="5"/>
    ${[[-14, -34], [-4, -40], [8, -36], [16, -32], [2, -30], [-10, -28]].map(([px, py]) => `<circle cx="${px}" cy="${py}" r="7" fill="#FFF3C4" stroke="#F1D58A" stroke-width="1.5"/>`).join("")}</g>`;
}
function veg(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-70 -10 Q0 40 70 -10 L60 30 Q0 54 -60 30Z" fill="#C98B5A"/><path d="M-62 4 Q0 46 62 4" stroke="#A86B3F" stroke-width="3" fill="none"/>
    <ellipse cx="-30" cy="-26" rx="30" ry="26" fill="#8BD17C"/><path d="M-50 -26 Q-30 -40 -10 -26 M-46 -14 Q-30 -26 -14 -14" stroke="#5FAE55" stroke-width="3" fill="none"/>
    <path d="M10 -8 L50 -60 L58 -54 L18 -4Z" fill="#F2781F"/><path d="M50 -60 l-2 -16 M54 -57 l8 -12 M52 -58 l12 -4" stroke="#3FAE6A" stroke-width="4" stroke-linecap="round"/>
    <circle cx="18" cy="-24" r="16" fill="#E5484D"/><path d="M12 -38 l6 4 l6 -4" stroke="#3FAE6A" stroke-width="3" fill="none"/><circle cx="-60" cy="-10" r="12" fill="#7C5CFF"/></g>`;
}
function stopwatch(x, y, r = 70, minutes = 10) {
  const a = (minutes * 6 * Math.PI) / 180;
  return `<g><rect x="${x - 10}" y="${y - r - 20}" width="20" height="16" rx="4" fill="#5B3A29"/><circle cx="${x}" cy="${y}" r="${r}" fill="#2FA4E7"/><circle cx="${x}" cy="${y}" r="${r * 0.86}" fill="#FFFFFF"/>
    <path d="M${x} ${y} L${x} ${y - r * 0.8} A${r * 0.8} ${r * 0.8} 0 0 1 ${(x + Math.sin(a) * r * 0.8).toFixed(1)} ${(y - Math.cos(a) * r * 0.8).toFixed(1)}Z" fill="#FFC53D" opacity=".75"/>
    ${Array.from({ length: 12 }, (_, i) => { const t = (i * 30 * Math.PI) / 180; return `<line x1="${(x + Math.sin(t) * r * 0.72).toFixed(1)}" y1="${(y - Math.cos(t) * r * 0.72).toFixed(1)}" x2="${(x + Math.sin(t) * r * 0.82).toFixed(1)}" y2="${(y - Math.cos(t) * r * 0.82).toFixed(1)}" stroke="${INK}" stroke-width="3"/>`; }).join("")}
    <line x1="${x}" y1="${y}" x2="${(x + Math.sin(a) * r * 0.7).toFixed(1)}" y2="${(y - Math.cos(a) * r * 0.7).toFixed(1)}" stroke="#E5484D" stroke-width="5" stroke-linecap="round"/><circle cx="${x}" cy="${y}" r="6" fill="${INK}"/></g>`;
}
const briefcase = (x, y) => `<g transform="translate(${x} ${y})"><rect x="-16" y="-10" width="32" height="22" rx="4" fill="#8B5A2B"/><path d="M-6 -10 v-5 h12 v5" stroke="#5B3A29" stroke-width="3" fill="none"/><rect x="-16" y="-2" width="32" height="3" fill="#5B3A29"/></g>`;
const bell = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-16 8 Q-16 -18 0 -20 Q16 -18 16 8 L20 12 L-20 12Z" fill="#FFC53D"/><circle cy="15" r="5" fill="#E5A50A"/><path d="M-26 -10 q-6 8 0 16 M26 -10 q6 8 0 16" stroke="#F2781F" stroke-width="3" fill="none"/></g>`;
function bubble(x, y, w, h, inner, tail = "left") {
  const tx = tail === "left" ? x + 18 : x + w - 18, dx = tail === "left" ? -12 : 12;
  return `<g><path d="M${tx - 8} ${y + h - 2} L${tx + dx} ${y + h + 16} L${tx + 8} ${y + h - 2}Z" fill="#fff" stroke="#E2D3BF" stroke-width="2"/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="16" fill="#fff" stroke="#E2D3BF" stroke-width="2"/><path d="M${tx - 7} ${y + h - 1} L${tx + 7} ${y + h - 1}" stroke="#fff" stroke-width="4"/>${inner}</g>`;
}
const bulb = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><circle r="14" fill="#FFE27A"/><rect x="-7" y="12" width="14" height="10" rx="2" fill="#B0B7C3"/><path d="M-5 2 l5 -6 l5 6" stroke="#E5A50A" stroke-width="2.5" fill="none"/><path d="M-22 -14 l-6 -5 M22 -14 l6 -5 M0 -22 v-7" stroke="#FFC53D" stroke-width="3" stroke-linecap="round"/></g>`;
const thumb = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-10" y="-4" width="20" height="18" rx="5" fill="#FFDCC4" stroke="#E9B596"/><rect x="-6" y="-20" width="9" height="20" rx="4.5" fill="#FFDCC4" stroke="#E9B596"/></g>`;
function clipboard(x, y) {
  const row = (yy, done) => `<rect x="-22" y="${yy - 6}" width="12" height="12" rx="2" fill="#fff" stroke="#8B5A2B" stroke-width="2"/>${done ? `<path d="M-20 ${yy} l4 4 l7 -8" stroke="#22A565" stroke-width="3" fill="none"/>` : ""}<rect x="-4" y="${yy - 3}" width="30" height="6" rx="3" fill="#C9B8A6"/>`;
  return `<g transform="translate(${x} ${y})"><rect x="-32" y="-46" width="64" height="88" rx="6" fill="#C98B5A"/><rect x="-26" y="-38" width="52" height="74" rx="3" fill="#FFFDF8"/><rect x="-12" y="-52" width="24" height="12" rx="3" fill="#8B8F99"/>${row(-22, true)}${row(-2, true)}${row(18, false)}</g>`;
}
function textbook(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-46" y="-60" width="92" height="120" rx="6" fill="#E5484D"/><rect x="-46" y="-60" width="12" height="120" fill="#B4232C"/>
    <rect x="-24" y="-40" width="58" height="34" rx="5" fill="#FFFFFF"/><circle cx="-8" cy="-23" r="8" fill="#FFC53D"/><path d="M4 -16 l10 -14 l10 14Z" fill="#22A565"/>
    <rect x="-24" y="8" width="58" height="8" rx="4" fill="#FFD1D3"/><rect x="-24" y="24" width="40" height="8" rx="4" fill="#FFD1D3"/></g>`;
}
function splitBg(left, right) {
  return `<rect width="${W}" height="${H}" fill="${left}"/><path d="M220 0 H${W} V${H} H170Z" fill="${right}"/>`;
}
function nightSky() {
  return `<defs><linearGradient id="night" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1F2A5A"/><stop offset="1" stop-color="#4A5A9A"/></linearGradient></defs>
    <rect width="${W}" height="${H}" fill="url(#night)"/>${moon(330, 54, 24)}${[[60, 40], [120, 70], [200, 30], [250, 80], [380, 120], [30, 110]].map(([x, y]) => star(x, y, 0.5)).join("")}
    <path d="M0 196 Q200 182 400 196 V${H} H0 Z" fill="#3B6E4F"/>`;
}
function skyScene(kind) {
  if (kind === "dawn") return `<defs><linearGradient id="dawn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFB8C6"/><stop offset="1" stop-color="#FFE9C7"/></linearGradient></defs>
    <rect width="${W}" height="${H}" fill="url(#dawn)"/><circle cx="300" cy="178" r="34" fill="#FFB25C"/><path d="M0 172 Q120 150 230 170 T400 166 V${H} H0 Z" fill="#A6D88A"/>`;
  if (kind === "afternoon") return `<defs><linearGradient id="aft" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFD9A0"/><stop offset="1" stop-color="#FFF1D6"/></linearGradient></defs>
    <rect width="${W}" height="${H}" fill="url(#aft)"/>${sun(330, 92, 22, "#FF9F43")}<path d="M0 172 Q120 156 230 170 T400 166 V${H} H0 Z" fill="#B5D98A"/>`;
  return outdoor({ building: true, tree: false });
}

/* ---------- Scenes ---------- */

const T = (o) => ({ mouth: "open", ...o });

const scenes = {
  hero: svg(office() + `<rect x="300" y="26" width="84" height="66" rx="5" fill="#fff"/><rect x="306" y="32" width="72" height="54" rx="3" fill="#FFB38A"/><circle cx="342" cy="66" r="12" fill="#FF8A3D"/>` +
    clock(240, 60, 34, 6, 30) + place(150, 236, 0.92, wangyixue(T({ right: "wave", eyes: "happy" }))) + briefcase(186, 160) + waveLines(176, 82, 1)),

  "scene-t1": svg(splitBg("#ECE6FF", "#FFE9D6") + clock(200, 44, 26, 8, 40) +
    place(110, 236, 0.92, baijiayue(T({ right: "wave" })) + phoneAt(41, -151)) + callWaves(150, 92, 1) +
    place(300, 236, 0.92, annie({ left: "wave", mouth: "smile" }) + phoneAt(-41, -151, "#7C5CFF")) + callWaves(256, 92, -1)),

  "scene-t2": svg(outdoor({ tree: true }) + place(135, 230, 0.92, liwen(T({ right: "thumb" }))) + place(268, 230, 0.92, baijiayue({ left: "palm", mouth: "smile" }))),

  "scene-t3": svg(splitBg("#EAF4FF", "#FFF1E0") +
    `<rect x="20" y="150" width="120" height="10" rx="3" fill="#C98B5A"/><rect x="58" y="112" width="48" height="34" rx="4" fill="#3B4252"/><rect x="62" y="116" width="40" height="26" rx="2" fill="#8FD3FF"/>` +
    place(110, 236, 0.9, wangyixue(T({ right: "wave" })) + phoneAt(41, -151)) + callWaves(150, 96, 1) +
    house(330, 120, 0.42) + place(290, 236, 0.9, liuming({ left: "wave", mouth: "smile" }) + phoneAt(-41, -151)) + callWaves(250, 96, -1)),

  // Vocabulary
  xianzai: svg(plain("#FFF6E8") + clock(270, 104, 76, 3, 0) + place(110, 228, 1.0, girl2(T({ right: "point", eyes: "open" }))) +
    `<g fill="#E5484D"><path d="M190 38 l8 -16 l8 16Z"/><rect x="194" y="40" width="8" height="4"/></g>` + sparkle(355, 40, 0.9) + sparkle(190, 150, 0.6)),
  dian: svg(plain("#EAF7FF") + clock(200, 112, 92, 3, 0) + `<circle cx="200" cy="112" r="100" fill="none" stroke="#2FA4E7" stroke-width="4" stroke-dasharray="10 8"/>`),
  zaoshang: svg(skyScene("dawn") + house(90, 190, 0.7) + place(240, 226, 1.0, boy({ left: "up", right: "up", eyes: "happy", mouth: "open" })) + sparkle(296, 120, 0.7)),
  shangwu: svg(skyScene("day") + sun(70, 54, 20) + place(170, 226, 1.0, girl(T({ left: "book", right: "book", backpack: "#2FA4E7", props: [["books", 1]], bookColor: "#E5484D" })))),
  fen: svg(plain("#FFF6E8") + clock(200, 116, 92, 9, 20, { rim: "#2FA4E7", hands: false }) +
    `<path d="M200 116 L200 40 A76 76 0 0 1 ${(200 + Math.sin(Math.PI * 2 / 3) * 76).toFixed(1)} ${(116 - Math.cos(Math.PI * 2 / 3) * 76).toFixed(1)}Z" fill="#FFC53D" opacity=".45"/>` + clock(200, 116, 92, 9, 20, { body: false })),
  ke: svg(classroom() + textbook(140, 86, 0.6) + place(300, 236, 0.92, wangyifei(T({ left: "point", props: [["pointer", -1]] })))),
  xiawu: svg(skyScene("afternoon") + place(150, 226, 1.0, boy2(T({ right: "up", left: "wave", eyes: "happy" }))) + `<circle cx="210" cy="96" r="16" fill="#E5484D"/><path d="M196 92 q14 -6 28 0 M196 100 q14 6 28 0" stroke="#fff" stroke-width="2" fill="none"/>` + place(270, 226, 0.95, girl3(T({ left: "up", eyes: "happy" })))),
  jian: svg(outdoor({ tree: true }) + place(140, 230, 0.92, liwen(T({ right: "wave", eyes: "happy" }))) + place(262, 230, 0.92, baijiayue(T({ left: "wave", eyes: "happy" }))) + heart(200, 60, 1) + waveLines(166, 78, 1) + waveLines(236, 78, -1)),
  ba: svg(plain("#FFF6E8") + place(120, 228, 1.0, boy(T({ right: "palm" }))) + bubble(160, 30, 96, 66, bulb(208, 60, 1.1)) + place(300, 228, 1.0, girl3({ left: "down", right: "thumb", eyes: "happy", mouth: "open" }))),
  dianyingyuan: svg(outdoor({ building: false, tree: true }) + cinema(230, 196, 1.05) + popcorn(360, 210, 1)),
  kan: svg(plain("#EAF7FF") + place(200, 228, 1.1, girl(T({ left: "book", right: "book", props: [["books", 1]], bookColor: "#7C5CFF", eyes: "open", mouth: "smile" }))) + sparkle(270, 70, 0.8) + sparkle(130, 80, 0.6)),
  dianying: svg(`<rect width="${W}" height="${H}" fill="#2D2440"/>` + screen(200, 26, 260, 132) + popcorn(70, 218, 1.1) +
    `<g fill="#5A4A7A">${[110, 170, 230, 290, 350].map((x) => `<rect x="${x - 24}" y="186" width="48" height="54" rx="10"/>`).join("")}</g>`),
  shi: svg(office() + place(150, 236, 0.92, liwen({ left: "down", right: "hold", mouth: "smile" })) + clipboard(260, 120) + `<path d="M208 56 q-6 10 0 14 q6 -4 0 -14Z" fill="#7CC8F2"/>`),
  shangke: svg(classroom() + bell(370, 30, 0.8) + [[60, girl], [130, boy], [200, girl3]].map(([x, f]) => place(x, 222, 0.72, f({ right: "up", mouth: "open" }))).join("") +
    desk(60, 190, 64) + desk(130, 190, 64) + desk(200, 190, 64) + place(300, 236, 0.82, wangyifei(T({ left: "point", props: [["pointer", -1]] })))),
  ne: svg(plain("#FFF6E8") + place(140, 214, 1.0, girl3({ left: "front", right: "front", mouth: "smile" })) + desk(140, 172, 120) + openBook(140, 168, 1.1) +
    bubble(210, 26, 150, 70, `<circle cx="248" cy="61" r="7" fill="#E5484D"/><circle cx="285" cy="61" r="7" fill="#E5484D"/><circle cx="322" cy="61" r="7" fill="#E5484D"/>`) + clock(330, 170, 40, 2, 0)),
  ban: svg(plain("#FFF6E8") + clock(150, 116, 86, 4, 30, { hands: false }) +
    `<path d="M150 116 L150 38 A78 78 0 0 1 150 194Z" fill="#FFC53D" opacity=".45"/>` + clock(150, 116, 86, 4, 30, { body: false }) +
    `<g transform="translate(320 116)"><circle r="54" fill="#FFF" stroke="#E5484D" stroke-width="5"/><path d="M0 -54 A54 54 0 0 1 0 54Z" fill="#FFC53D"/><line x1="0" y1="-54" x2="0" y2="54" stroke="#E5484D" stroke-width="4"/></g>`),
  xiake: svg(classroom() + bell(370, 30, 0.8) + `<rect x="300" y="110" width="70" height="80" fill="#B97A4A"/><rect x="304" y="114" width="62" height="76" fill="#8FD3FF"/>` +
    place(140, 228, 0.95, boy2({ left: "up", right: "wave", eyes: "happy", mouth: "open", backpack: "#22A565" })) + place(250, 228, 0.95, girl2({ left: "wave", right: "up", eyes: "happy", mouth: "open" })) + sparkle(196, 70, 0.8)),
  zai: svg(outdoor({ building: false, tree: true }) + house(270, 196, 1) + place(140, 228, 1, boy(T({ right: "point" }))) +
    `<g transform="translate(270 40)"><path d="M0 34 C-24 6 -22 -16 0 -18 C22 -16 24 6 0 34Z" fill="#E5484D"/><circle cy="-2" r="8" fill="#fff"/></g>`),
  jia: svg(outdoor({ building: false, tree: true }) + house(220, 210, 1.25) + heart(220, 36, 1.2)),
  li: svg(plain("#FFF6E8") + `<g transform="translate(220 160)"><path d="M-80 -30 L0 -60 L80 -30 L80 50 L0 80 L-80 50Z" fill="#C98B5A"/><path d="M-80 -30 L0 0 L80 -30" stroke="#A86B3F" stroke-width="3" fill="none"/><path d="M0 0 V80" stroke="#A86B3F" stroke-width="3"/>
    <path d="M-80 -30 L-110 -60 L-30 -90 L0 -60Z" fill="#DDA572"/><path d="M80 -30 L110 -60 L30 -90 L0 -60Z" fill="#DDA572"/><circle cx="0" cy="-26" r="22" fill="#E5484D"/><path d="M-22 -26 Q0 -14 22 -26" stroke="#fff" stroke-width="3" fill="none"/></g>` +
    `<g><path d="M70 50 Q130 40 170 100" stroke="#2FA4E7" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M160 80 L176 108 L146 104Z" fill="#2FA4E7"/></g>`),
  wanshang: svg(nightSky() + house(130, 200, 0.9, { lit: true, color: "#FFE9C7" }) + place(290, 226, 0.95, liuxiaoxueNight())),
  yiyuan: svg(outdoor({ building: false, tree: true }) + hospital(230, 206, 1.1)),
  shangban: svg(outdoor({ building: true, tree: false }) + place(150, 228, 0.95, yangtongle(T({ right: "down", left: "wave" }))) + briefcase(176, 176) + arrow(220, 190, 70, "#2FA4E7")),
  dian4: svg(outdoor({ building: false, tree: true }) + shop(230, 204, 1.15)),
  cai: svg(plain("#EFFAEA") + veg(200, 150, 1.6)),
  fenzhong: svg(plain("#EAF7FF") + stopwatch(200, 128, 84, 10)),
  hou: svg(plain("#FFF6E8") + clock(90, 112, 62, 2, 0) + arrow(165, 112, 80, "#22A565") + clock(310, 112, 62, 2, 10) +
    `<path d="M310 112 L310 58 A54 54 0 0 1 ${(310 + Math.sin(Math.PI / 3) * 54).toFixed(1)} ${(112 - Math.cos(Math.PI / 3) * 54).toFixed(1)}Z" fill="#22A565" opacity=".35"/>` + sparkle(205, 66, 0.7, "#22A565")),

  // Clocks for the warm-up, the true/false game and describing pictures
  "clock-1010": clockCard(10, 10),
  "clock-1230": clockCard(12, 30),
  "clock-1345": clockCard(1, 45),
  "clock-1520": clockCard(3, 20),
  "clock-1800": clockCard(6, 0),
  "clock-0815": clockCard(8, 15),
  "clock-0840": clockCard(8, 40, { badge: "sun" }),
  "clock-0600": clockCard(6, 0, { badge: "moon" }),
  "clock-0430": clockCard(4, 30, { badge: "sunset" }),
  "tclock-0840": clockStrip(8, 40, "sun", "#EAF7FF"),
  "tclock-1010": clockStrip(10, 10, "sun", "#EAF7FF"),
  
  "tclock-0430": clockStrip(4, 30, "sunset", "#FFF1D6"),
  "tclock-0630": clockStrip(6, 30, "moon", "#E6E9FF"),
  "talk-0720": svg(plain("#FFF6E8") + `<rect x="0" y="170" width="${W}" height="70" fill="#E7BE91"/>` + alarm(200, 108, 70, 7, 20) + `<path d="M300 60 q10 -20 30 -10" stroke="#FFC53D" stroke-width="4" fill="none"/>` + sun(350, 44, 14)),
  "talk-1010": svg(plain("#EAF7FF") + clock(200, 116, 90, 10, 10) + skyBadge(330, 52, "sun")),
  "talk-0900": svg(nightSky() + alarm(200, 116, 64, 9, 0)),
  "talk-0200": svg(`<rect width="${W}" height="${H}" fill="#E9DFF7"/>` + clock(200, 116, 90, 2, 0, { rim: "#B9A3E3" }) + skyBadge(330, 52, "sunset")),

  // Digital clocks for sorting into 上午 / 下午 / 晚上
  "d-1010": svg(plain("#F2F4F8") + digital(200, 120, "10:10")),
  "d-1130": svg(plain("#F2F4F8") + digital(200, 120, "11:30")),
  "d-1430": svg(plain("#F2F4F8") + digital(200, 120, "14:30")),
  "d-1540": svg(plain("#F2F4F8") + digital(200, 120, "15:40")),
  "d-2000": svg(plain("#F2F4F8") + digital(200, 120, "20:00")),
  "d-2110": svg(plain("#F2F4F8") + digital(200, 120, "21:10")),
};

function liuxiaoxueNight() {
  return girl({ hair: "pigtails", shirt: "#7C5CFF", skirt: "#3D4B7A", eyes: "happy", mouth: "smile", left: "front", right: "front" });
}

const portraits = {
  "avatar-bai": portrait(baijiayue(T({})), { bg: "#ECE6FF", scale: 1.2, y: 288 }),
  "avatar-annie": portrait(annie({ mouth: "smile" }), { bg: "#E3F8EC", scale: 1.2, y: 288 }),
  "avatar-liwen": portrait(liwen(T({ eyes: "happy" })), { bg: "#DDF4FF", scale: 1.2, y: 288 }),
  "avatar-wangyixue": portrait(wangyixue(T({})), { bg: "#FFE3E0", scale: 1.2, y: 288 }),
  "avatar-liuming": portrait(liuming({ mouth: "smile" }), { bg: "#E6EEF8", scale: 1.2, y: 288 }),
};

for (const [name, content] of Object.entries({ ...scenes, ...portraits })) writeFileSync(`${out}${name}.svg`, content);
console.log(`Wrote ${Object.keys(scenes).length + Object.keys(portraits).length} illustrations to lessons/hsk1-07/img/`);
