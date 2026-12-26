// Illustrations for HSK 1 Lesson 5 «今天我休息». Run: node scripts/art/hsk1-05.mjs
import { writeFileSync, mkdirSync } from "node:fs";
import { wangyixue, liuming, yangtongle, boy, girl, girl2, girl3 } from "./cast.mjs";
import { svg, place, portrait, outdoor, office, plain, sparkle, heart, note, waveLines, arrow, desk, W, H } from "./kit.mjs";

const out = new URL("../../lessons/hsk1-05/img/", import.meta.url).pathname;
mkdirSync(out, { recursive: true });

const FONT = "'PingFang SC','Microsoft YaHei','Noto Sans CJK SC',sans-serif";
const NUM = "Arial, sans-serif";

/* ---------- Local props ---------- */

function home({ calendar = true } = {}) {
  return `<rect width="${W}" height="${H}" fill="#FFF1E0"/>
  <rect y="176" width="${W}" height="${H - 176}" fill="#E9C9A3"/>
  <rect x="270" y="30" width="100" height="84" rx="6" fill="#fff"/><rect x="277" y="37" width="86" height="70" rx="3" fill="#BFE6FF"/>
  <line x1="320" y1="37" x2="320" y2="107" stroke="#fff" stroke-width="4"/>
  <path d="M265 28 H375" stroke="#E5484D" stroke-width="5" stroke-linecap="round"/>
  ${calendar ? wallCalendar(60, 34, 70, 64, { top: "9", big: "8" }) : ""}
  <g><rect x="380" y="150" width="14" height="28" rx="3" fill="#C98B5A"/><circle cx="387" cy="138" r="16" fill="#3FAE6A"/></g>`;
}

function wallCalendar(x, y, w, h, { top = "", big = "", color = "#E5484D" } = {}) {
  return `<g><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="#fff" stroke="#E7D3BC" stroke-width="2"/>
  <rect x="${x}" y="${y}" width="${w}" height="${h * 0.28}" rx="6" fill="${color}"/>
  <circle cx="${x + w * 0.3}" cy="${y}" r="3" fill="#8A8CA6"/><circle cx="${x + w * 0.7}" cy="${y}" r="3" fill="#8A8CA6"/>
  ${top ? `<text x="${x + w / 2}" y="${y + h * 0.22}" text-anchor="middle" font-family="${NUM}" font-weight="700" font-size="${h * 0.18}" fill="#fff">${top}</text>` : ""}
  ${big ? `<text x="${x + w / 2}" y="${y + h * 0.82}" text-anchor="middle" font-family="${NUM}" font-weight="800" font-size="${h * 0.45}" fill="#3A2A22">${big}</text>` : ""}</g>`;
}

// A month grid: header label, weekday row, numbered days, optional circled day.
function monthGrid(x, y, w, h, { label = "", start = 0, days = 30, circle = 0, rows = 5, heads = true } = {}) {
  const cw = w / 7, top = 30, rh = (h - top - (heads ? 18 : 4)) / rows;
  let s = `<g><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="#fff" stroke="#E7D3BC" stroke-width="2"/>
  <rect x="${x}" y="${y}" width="${w}" height="${top - 4}" rx="10" fill="#E5484D"/><rect x="${x}" y="${y + 14}" width="${w}" height="${top - 18}" fill="#E5484D"/>`;
  if (label) s += `<text x="${x + 14}" y="${y + 19}" font-family="${NUM}" font-weight="800" font-size="15" fill="#fff">${label}</text>`;
  if (heads) "日一二三四五六".split("").forEach((d, i) => { s += `<text x="${x + cw * i + cw / 2}" y="${y + top + 12}" text-anchor="middle" font-family="${FONT}" font-size="11" font-weight="700" fill="${i === 0 ? "#E5484D" : "#8A8CA6"}">${d}</text>`; });
  const y0 = y + top + (heads ? 18 : 4);
  for (let d = 1; d <= days; d++) {
    const cell = start + d - 1, col = cell % 7, row = Math.floor(cell / 7);
    if (row >= rows) break;
    const cx = x + cw * col + cw / 2, cy = y0 + rh * row + rh / 2 + 4;
    if (d === circle) s += `<circle cx="${cx}" cy="${cy - 4}" r="${Math.min(cw, rh) * 0.48}" fill="none" stroke="#E5484D" stroke-width="3"/>`;
    s += `<text x="${cx}" y="${cy}" text-anchor="middle" font-family="${NUM}" font-size="${Math.min(13, rh * 0.6)}" font-weight="${d === circle ? 800 : 500}" fill="${col === 0 ? "#E5484D" : "#3A2A22"}">${d}</text>`;
  }
  return s + "</g>";
}

function tearOff(x, y, num, { s = 1, color = "#2FA4E7" } = {}) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
  <rect x="-48" y="-8" width="96" height="104" rx="8" fill="#F1E6D6"/><rect x="-52" y="-14" width="104" height="104" rx="8" fill="#fff" stroke="#E7D3BC" stroke-width="2"/>
  <rect x="-52" y="-14" width="104" height="24" rx="8" fill="${color}"/><rect x="-52" y="-2" width="104" height="12" fill="${color}"/>
  ${[-30, -10, 10, 30].map((cx) => `<circle cx="${cx}" cy="-2" r="3" fill="#fff"/>`).join("")}
  <text x="0" y="70" text-anchor="middle" font-family="${NUM}" font-weight="800" font-size="56" fill="#3A2A22">${num}</text></g>`;
}

function weekStrip(x, y, { hi = -1, color = "#E5484D", sun = false, bag = false, w = 300 } = {}) {
  const bw = w / 7 - 6;
  let s = "";
  for (let i = 0; i < 7; i++) {
    const bx = x + i * (bw + 6), on = i === hi;
    s += `<rect x="${bx}" y="${y}" width="${bw}" height="${bw * 1.15}" rx="8" fill="${on ? color : "#fff"}" stroke="${on ? color : "#E7D3BC"}" stroke-width="2.5"/>`;
    s += `<circle cx="${bx + bw / 2}" cy="${y + bw * 0.6}" r="${bw * 0.14}" fill="${on ? "#fff" : "#E7D3BC"}"/>`;
  }
  if (sun && hi >= 0) s += sunIcon(x + hi * (bw + 6) + bw / 2, y - 26, 18);
  if (bag && hi >= 0) s += `<g transform="translate(${x + hi * (bw + 6) + bw / 2} ${y - 24})"><rect x="-16" y="-10" width="32" height="22" rx="4" fill="#8B5A2B"/><path d="M-7 -10 v-5 h14 v5" stroke="#8B5A2B" stroke-width="3" fill="none"/></g>`;
  return s;
}

const sunIcon = (x, y, r) => `<g transform="translate(${x} ${y})"><circle r="${r}" fill="#FFC53D"/>${Array.from({ length: 8 }, (_, i) => { const a = (i * Math.PI) / 4; return `<line x1="${Math.cos(a) * (r + 4)}" y1="${Math.sin(a) * (r + 4)}" x2="${Math.cos(a) * (r + 11)}" y2="${Math.sin(a) * (r + 11)}" stroke="#FFC53D" stroke-width="3.5" stroke-linecap="round"/>`; }).join("")}</g>`;

const bracket = (x1, x2, y) => `<path d="M${x1} ${y + 10} Q${x1} ${y} ${x1 + 12} ${y} H${(x1 + x2) / 2 - 8} L${(x1 + x2) / 2} ${y - 9} L${(x1 + x2) / 2 + 8} ${y} H${x2 - 12} Q${x2} ${y} ${x2} ${y + 10}" stroke="#7C5CFF" stroke-width="4" fill="none" stroke-linecap="round"/>`;

function sofa(x, y, w = 190, color = "#7C9CD6") {
  return `<g><rect x="${x - w / 2}" y="${y - 40}" width="${w}" height="50" rx="16" fill="${color}"/>
  <rect x="${x - w / 2 - 14}" y="${y - 22}" width="28" height="54" rx="12" fill="${color}"/><rect x="${x + w / 2 - 14}" y="${y - 22}" width="28" height="54" rx="12" fill="${color}"/>
  <rect x="${x - w / 2 + 8}" y="${y}" width="${w - 16}" height="34" rx="10" fill="#9BB5E3"/>
  <rect x="${x - w / 2 + 4}" y="${y + 32}" width="8" height="12" fill="#6B5B4B"/><rect x="${x + w / 2 - 12}" y="${y + 32}" width="8" height="12" fill="#6B5B4B"/></g>`;
}

function stove(x, y) {
  return `<g><rect x="${x - 60}" y="${y}" width="120" height="70" rx="6" fill="#D9DEE6"/><rect x="${x - 60}" y="${y - 8}" width="120" height="12" rx="4" fill="#B8C0CC"/>
  <circle cx="${x - 30}" cy="${y + 30}" r="6" fill="#8A8CA6"/><circle cx="${x + 30}" cy="${y + 30}" r="6" fill="#8A8CA6"/>
  <path d="M${x - 44} ${y - 8} q0 -30 44 -30 q44 0 44 30 Z" fill="#5B6473"/><rect x="${x - 54}" y="${y - 12}" width="108" height="6" rx="3" fill="#3B4252"/>
  ${steam(x - 14, y - 46)}${steam(x + 12, y - 50)}</g>`;
}
const steam = (x, y) => `<path d="M${x} ${y} q-8 -10 0 -20 q8 -10 0 -20" stroke="#C8D3E0" stroke-width="4" fill="none" stroke-linecap="round"/>`;

function noodleBowl(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">${steam(-12, -40)}${steam(12, -44)}
  <path d="M-58 -10 H58 Q54 36 0 40 Q-54 36 -58 -10Z" fill="#E5484D"/><path d="M-50 2 H50" stroke="#fff" stroke-width="3" opacity=".7"/>
  <ellipse cx="0" cy="-10" rx="58" ry="14" fill="#F6E3B4"/>
  ${[-36, -18, 0, 18, 36].map((dx) => `<path d="M${dx - 8} -14 q4 -6 8 0 t8 0" stroke="#E8B44A" stroke-width="3" fill="none"/>`).join("")}
  <ellipse cx="22" cy="-14" rx="10" ry="5" fill="#3FAE6A"/><circle cx="-20" cy="-13" r="6" fill="#FFF3C4"/><circle cx="-20" cy="-13" r="3" fill="#FFB020"/>
  <line x1="20" y1="-60" x2="60" y2="-8" stroke="#8B5A2B" stroke-width="4" stroke-linecap="round"/><line x1="32" y1="-64" x2="66" y2="-12" stroke="#8B5A2B" stroke-width="4" stroke-linecap="round"/></g>`;
}

function dumplingPlate(x, y, s = 1, count = 6) {
  const pos = [[-34, -6], [0, -10], [34, -6], [-18, 8], [18, 8], [0, -24], [-48, 8], [48, 8]].slice(0, count);
  return `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="4" rx="78" ry="26" fill="#fff" stroke="#E0D6C8" stroke-width="3"/>
  ${pos.map(([dx, dy]) => dumpling(dx, dy)).join("")}
  <g transform="translate(78 -22)"><path d="M-12 -4 H12 L10 12 H-10Z" fill="#fff" stroke="#E0D6C8" stroke-width="2"/><ellipse cx="0" cy="-4" rx="12" ry="4" fill="#5A3020"/></g></g>`;
}
const dumpling = (x, y) => `<path transform="translate(${x} ${y})" d="M-16 4 Q-16 -12 0 -12 Q16 -12 16 4 Q0 10 -16 4Z" fill="#FFF1D6" stroke="#E8CFA0" stroke-width="2"/><path transform="translate(${x} ${y})" d="M-8 -10 q2 4 0 8 M0 -12 q2 4 0 8 M8 -10 q2 4 0 8" stroke="#E8CFA0" stroke-width="1.5" fill="none"/>`;

function dish(x, y, s = 1, kind = "veg") {
  const food = kind === "veg"
    ? [["#3FAE6A", -20, -8], ["#F2781F", 0, -12], ["#3FAE6A", 18, -6], ["#F2781F", -6, 0], ["#9BD36A", 12, 2]].map(([c, dx, dy]) => `<rect x="${dx - 10}" y="${dy - 3}" width="22" height="6" rx="3" fill="${c}" transform="rotate(${dx} ${dx} ${dy})"/>`).join("")
    : [[-18, -6], [4, -10], [20, -2], [-4, 2], [10, 6]].map(([dx, dy]) => `<ellipse cx="${dx}" cy="${dy}" rx="11" ry="8" fill="#C56A2E"/><ellipse cx="${dx - 3}" cy="${dy - 3}" rx="4" ry="2" fill="#E89A5C"/>`).join("");
  return `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="4" rx="48" ry="18" fill="#fff" stroke="#E0D6C8" stroke-width="3"/><ellipse cx="0" cy="0" rx="36" ry="12" fill="${kind === "veg" ? "#EAF6DF" : "#F7E2C8"}"/>${food}</g>`;
}

function monitor(x, y, s = 1, { shiny = false, screen = "#8FD3FF" } = {}) {
  return `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-62" y="-80" width="124" height="80" rx="7" fill="#3B4252"/><rect x="-55" y="-73" width="110" height="64" rx="3" fill="${screen}"/>
  <path d="M-55 -30 L-25 -55 L0 -35 L25 -60 L55 -28 V-9 H-55Z" fill="#5FB878" opacity=".8"/><circle cx="32" cy="-58" r="8" fill="#FFE27A"/>
  <rect x="-10" y="0" width="20" height="16" fill="#3B4252"/><rect x="-34" y="14" width="68" height="7" rx="3" fill="#3B4252"/>
  <rect x="-70" y="26" width="140" height="12" rx="4" fill="#D9DEE6"/>${shiny ? sparkle(-72, -84, 1.1) + sparkle(76, -70, 0.9, "#2FA4E7") + sparkle(70, 10, 0.7) : ""}</g>`;
}

function flowerPot(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-22 0 H22 L16 34 H-16Z" fill="#E38B5A"/><path d="M0 0 V-40" stroke="#3FAE6A" stroke-width="5"/>
  <path d="M0 -20 q-20 -6 -22 -20 q18 2 22 20" fill="#3FAE6A"/>${[0, 72, 144, 216, 288].map((a) => `<ellipse cx="0" cy="-58" rx="9" ry="16" fill="#FF8FB1" transform="rotate(${a} 0 -46)"/>`).join("")}<circle cx="0" cy="-46" r="9" fill="#FFC53D"/></g>`;
}

function cat(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="0" rx="34" ry="24" fill="#F2A65A"/><path d="M28 -6 q24 -10 18 -34" stroke="#F2A65A" stroke-width="9" fill="none" stroke-linecap="round"/>
  <circle cx="-26" cy="-26" r="22" fill="#F2A65A"/><path d="M-44 -38 L-40 -60 L-28 -44Z M-8 -40 L-12 -62 L-24 -46Z" fill="#F2A65A"/>
  <circle cx="-33" cy="-28" r="3" fill="#2A1C16"/><circle cx="-19" cy="-28" r="3" fill="#2A1C16"/><path d="M-30 -19 q4 4 8 0" stroke="#2A1C16" stroke-width="2" fill="none"/>
  <ellipse cx="-12" cy="20" rx="8" ry="5" fill="#E8914A"/><ellipse cx="14" cy="20" rx="8" ry="5" fill="#E8914A"/></g>`;
}

const pointer = (x, y, dir = 1) => `<g transform="translate(${x} ${y}) scale(${dir} 1)"><path d="M0 0 H34" stroke="#E5484D" stroke-width="6" stroke-linecap="round"/><path d="M26 -10 L42 0 L26 10Z" fill="#E5484D"/></g>`;
const check = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><circle r="20" fill="#22A565"/><path d="M-9 0 l6 7 l12 -13" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`;
const bang = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})" fill="#E5484D"><rect x="-4" y="-26" width="8" height="22" rx="4"/><circle cx="0" cy="6" r="4.5"/></g>`;
const zz = (x, y) => `<g font-family="${NUM}" font-weight="800" fill="#7C5CFF"><text x="${x}" y="${y}" font-size="20">z</text><text x="${x + 14}" y="${y - 14}" font-size="16">z</text><text x="${x + 26}" y="${y - 26}" font-size="12">z</text></g>`;
const table = (x, y, w = 220) => `<g><rect x="${x - w / 2}" y="${y}" width="${w}" height="12" rx="4" fill="#C98B5A"/><rect x="${x - w / 2 + 10}" y="${y + 12}" width="10" height="50" fill="#A86B3F"/><rect x="${x + w / 2 - 20}" y="${y + 12}" width="10" height="50" fill="#A86B3F"/></g>`;
const bubble = (x, y, w, h) => `<g><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="18" fill="#fff" stroke="#E7D3BC" stroke-width="2"/><path d="M${x + w * 0.62} ${y + h - 1} L${x + w * 0.72} ${y + h + 18} L${x + w * 0.8} ${y + h - 1}Z" fill="#fff"/></g>`;
const apron = (o = {}) => ({ shirt: "#C98F8F", collar: "#F5E1E1", ...o });

/* ---------- Scenes ---------- */

const scenes = {
  // Vocabulary
  jintian: svg(plain("#FFF6E8") + monthGrid(110, 30, 180, 160, { label: "2025 / 09", start: 1, days: 30, circle: 8 }) + sunIcon(330, 60, 18) + sparkle(84, 60, 0.8) + sparkle(318, 150, 0.7, "#2FA4E7")),
  hao: svg(plain("#FFF6E8") + tearOff(200, 70, "8", { s: 1.15 }) + sparkle(280, 70, 0.9) + sparkle(120, 96, 0.6, "#2FA4E7")),
  yue: svg(plain("#FFF6E8") + monthGrid(105, 26, 190, 170, { label: "09", start: 1, days: 30 }) + bracket(105, 295, 16)),
  ri: svg(plain("#FFF6E8") + tearOff(200, 70, "16", { s: 1.15, color: "#E5484D" }) + sunIcon(310, 66, 14)),
  xingqi: svg(plain("#FFF6E8") + weekStrip(56, 104, { w: 290 }) + bracket(56, 346, 84) + sparkle(200, 52, 0.8)),
  xingqiri: svg(plain("#FFF6E8") + weekStrip(56, 110, { hi: 6, sun: true, w: 290 })),
  xingqitian: svg(outdoor({ building: false }) + weekStrip(80, 40, { hi: 6, w: 240, color: "#F2781F" }) + place(150, 224, 0.86, girl({ left: "up", right: "up", eyes: "happy", mouth: "open" })) + place(250, 224, 0.86, boy({ left: "wave", right: "up", mouth: "open" })) + sparkle(200, 120, 0.7)),
  xiuxi: svg(home({ calendar: false }) + place(200, 232, 0.92, liuming({ left: "up", right: "up", eyes: "happy", mouth: "smile", glasses: false })) + sofa(200, 196, 220) + zz(250, 70) + note(132, 72, 0.9)),
  hui: svg(office() + place(150, 232, 0.92, yangtongle(apron({ right: "thumb", left: "hip", mouth: "open" }))) + check(260, 80, 1.4) + stove(300, 170)),
  zuofan: svg(`<rect width="${W}" height="${H}" fill="#F3F7FB"/><rect y="186" width="${W}" height="${H - 186}" fill="#D9E2EC"/><rect x="0" y="40" width="${W}" height="18" fill="#C9D5E2"/>` +
    place(150, 232, 0.94, yangtongle(apron({ right: "point", left: "hip", mouth: "open", eyes: "happy" }))) + stove(262, 156)),
  zuo: svg(`<rect width="${W}" height="${H}" fill="#FFF4E2"/><rect y="186" width="${W}" height="${H - 186}" fill="#E7BE91"/>` +
    place(200, 226, 1.0, girl2({ left: "front", right: "front", eyes: "happy", mouth: "open" })) + table(200, 168, 240) +
    `<ellipse cx="200" cy="164" rx="34" ry="10" fill="#FFF1D6" stroke="#E8CFA0" stroke-width="2"/><rect x="150" y="150" width="100" height="9" rx="4.5" fill="#C98B5A"/>` + dumpling(110, 160) + dumpling(290, 160) + sparkle(320, 110, 0.6, "#fff")),
  miantiaor: svg(plain("#FFF6E8") + noodleBowl(200, 150, 1.25)),
  jiaozi: svg(plain("#FFF6E8") + dumplingPlate(190, 150, 1.45)),
  yixie: svg(plain("#FFF6E8") + table(200, 160, 300) + dumpling(110, 150) + dumpling(150, 148) +
    `<circle cx="210" cy="140" r="14" fill="#E5484D"/><path d="M210 126 q4 -8 10 -8" stroke="#3FAE6A" stroke-width="3" fill="none"/><circle cx="244" cy="142" r="12" fill="#FFC53D"/><circle cx="282" cy="140" r="14" fill="#E5484D"/>` +
    bracket(90, 300, 104)),
  cai: svg(plain("#FFF6E8") + dish(130, 150, 1.5, "veg") + dish(275, 150, 1.5, "meat") + steam(130, 100) + steam(275, 100)),
  xiaban: svg(outdoor({ evening: true }) + place(230, 224, 0.92, yangtongle({ left: "wave", right: "down", mouth: "open" })) +
    `<g transform="translate(262 150)"><rect x="-4" y="-4" width="34" height="26" rx="4" fill="#5B3A29"/><path d="M6 -4 v-6 h14 v6" stroke="#5B3A29" stroke-width="3" fill="none"/></g>` +
    `<g transform="translate(110 70)"><circle r="26" fill="#fff" stroke="#5B6473" stroke-width="4"/><path d="M0 0 V-18" stroke="#3A2A22" stroke-width="3" stroke-linecap="round"/><path d="M0 0 V12" stroke="#E5484D" stroke-width="5" stroke-linecap="round"/><circle r="3" fill="#3A2A22"/></g>` + waveLines(206, 82, -1)),
  xin: svg(plain("#FFF6E8") + monitor(200, 168, 1.15, { shiny: true }) + `<g transform="translate(296 92) rotate(18)"><rect x="-20" y="-12" width="40" height="24" rx="5" fill="#FFC53D"/><circle cx="-12" cy="0" r="3" fill="#fff"/></g>`),
  diannao: svg(office() + monitor(220, 146, 1.0)),
  zhen: svg(outdoor({ building: false }) + place(160, 224, 1.02, girl3({ left: "palm", right: "palm", mouth: "open" })) + bang(220, 70, 1.3) + bang(244, 62, 1.0) + sparkle(270, 110, 1.1) + sparkle(300, 76, 0.7, "#FF8FB1")),
  haokan: svg(home({ calendar: false }) + place(150, 232, 0.92, wangyixue({ right: "point", left: "down", eyes: "happy", mouth: "open" })) + flowerPot(300, 150, 1.2) + heart(240, 70, 1) + sparkle(330, 70, 0.8)),
  xihuan: svg(outdoor({ building: false }) + place(200, 224, 1.05, girl({ left: "front", right: "front", eyes: "happy", mouth: "open" })) + heart(200, 148, 2.2, "#E5484D") + heart(150, 64, 1) + heart(258, 58, 0.8, "#FF8FB1")),
  ta: svg(plain("#FFF6E8") + monitor(120, 170, 0.85) + cat(300, 178, 1.15) + pointer(176, 84, -1) + pointer(232, 84, 1) + `<circle cx="204" cy="84" r="16" fill="#7C5CFF"/><text x="204" y="91" text-anchor="middle" font-family="${NUM}" font-size="20" font-weight="800" fill="#fff">?</text>`),

  // Warm-up and exercises
  "cal-may": svg(plain("#FFF6E8") + monthGrid(110, 26, 180, 170, { label: "2025 / 05", start: 4, days: 31 })),
  monday: svg(plain("#FFF6E8") + weekStrip(56, 110, { hi: 0, bag: true, w: 290, color: "#2FA4E7" })),
  "cal-sep7": svg(plain("#FFF6E8") + monthGrid(100, 26, 200, 170, { label: "2025 / 09", start: 1, days: 30, circle: 7 })),
  "cal-may1": svg(plain("#FFF6E8") + monthGrid(100, 26, 200, 170, { label: "2025 / 05", start: 4, days: 31, circle: 1 })),

  // Dialogue scenes
  "scene-home": svg(home() + place(130, 236, 0.86, wangyixue({ right: "front", left: "down", mouth: "open" })) + place(270, 236, 0.86, liuming({ left: "up", right: "up", eyes: "happy" })) + sofa(270, 200, 150) + zz(310, 74)),
  "scene-break": svg(office() + place(110, 238, 0.86, wangyixue({ right: "front", mouth: "open" })) + place(300, 238, 0.86, yangtongle(apron({ left: "thumb", mouth: "open" }))) + bubble(176, 10, 130, 62) + noodleBowl(210, 48, 0.28) + dumplingPlate(268, 44, 0.3, 5)),
  "scene-newpc": svg(office() + place(120, 238, 0.86, wangyixue({ right: "point", eyes: "happy", mouth: "open" })) + place(290, 214, 0.82, yangtongle({ left: "front", right: "front", mouth: "open" })) + desk(290, 172, 150) + monitor(280, 168, 0.55, { shiny: true }) + heart(330, 70, 0.8)),
};

const portraits = {
  "avatar-wangyixue": portrait(wangyixue({ mouth: "open" }), { bg: "#FFE3E0", scale: 1.2, y: 288 }),
  "avatar-liuming": portrait(liuming({ mouth: "smile" }), { bg: "#E3ECFF", scale: 1.2, y: 288 }),
  "avatar-yangtongle": portrait(yangtongle({ mouth: "open" }), { bg: "#DDF7F2", scale: 1.2, y: 288 }),
};

for (const [name, content] of Object.entries({ ...scenes, ...portraits })) writeFileSync(`${out}${name}.svg`, content);
console.log(`Wrote ${Object.keys(scenes).length + Object.keys(portraits).length} illustrations to lessons/hsk1-05/img/`);
