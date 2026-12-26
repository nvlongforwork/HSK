// Illustrations for HSK 1 Lesson 8 «我爸爸也在医院工作». Run: node scripts/art/hsk1-08.mjs
import { writeFileSync, mkdirSync } from "node:fs";
import { baijiayue, chentianzhong, liwen, liuming, boy, boy2, girl, girl2, girl3, doctorCoat } from "./cast.mjs";
import { svg, place, person, portrait, outdoor, classroom, plain, sparkle, heart, waveLines, arrow, W, H } from "./kit.mjs";

const out = new URL("../../lessons/hsk1-08/img/", import.meta.url).pathname;
mkdirSync(out, { recursive: true });

const huyisheng = (o = {}) => person({ kind: "adult", hair: "short", hairColor: "#1F1A17", ...doctorCoat, pants: "#3D4B7A", tag: "胡", ...o });
const doctorLiu = (o = {}) => liuming({ ...doctorCoat, ...o });
// Adult stethoscope, drawn in the person's own coordinates.
const steth = `<g fill="none" stroke="#4A5568" stroke-width="2.6" stroke-linecap="round"><path d="M-11 -125 Q-15 -102 -5 -94 M11 -125 Q15 -102 5 -94 M-5 -94 Q0 -90 5 -94"/></g><circle cx="0" cy="-86" r="4.5" fill="#94A3B8" stroke="#4A5568" stroke-width="2"/>`;

/* ---------- Local props and backgrounds ---------- */

function cat(x, y, s = 1, { pose = "sit", color = "#F4A259", stripe = "#D9822B" } = {}) {
  let body;
  if (pose === "sleep") {
    body = `<ellipse cx="0" cy="-14" rx="40" ry="16" fill="${color}"/>
      <path d="M36 -10 Q58 -4 52 -22" stroke="${color}" stroke-width="9" fill="none" stroke-linecap="round"/>
      <circle cx="-30" cy="-22" r="18" fill="${color}"/>
      <path d="M-44 -34 L-40 -50 L-30 -38Z M-26 -38 L-18 -52 L-14 -34Z" fill="${color}"/>
      <path d="M-38 -22 q4 3 8 0 M-26 -22 q4 3 8 0" stroke="#3A2A22" stroke-width="2" fill="none" stroke-linecap="round"/>
      <path d="M-6 -26 q4 6 0 12 M8 -28 q4 7 0 14 M22 -26 q4 6 0 12" stroke="${stripe}" stroke-width="3" fill="none" stroke-linecap="round"/>`;
  } else {
    body = `<path d="M24 -10 Q46 -6 40 -34" stroke="${color}" stroke-width="8" fill="none" stroke-linecap="round"/>
      <ellipse cx="0" cy="-20" rx="24" ry="22" fill="${color}"/>
      <ellipse cx="-9" cy="-2" rx="7" ry="4" fill="${color}"/><ellipse cx="9" cy="-2" rx="7" ry="4" fill="${color}"/>
      <circle cx="0" cy="-52" r="21" fill="${color}"/>
      <path d="M-19 -60 L-16 -82 L-3 -68Z M19 -60 L16 -82 L3 -68Z" fill="${color}"/>
      <path d="M-15 -64 L-14 -76 L-7 -68Z M15 -64 L14 -76 L7 -68Z" fill="#FFB7C5"/>
      <ellipse cx="-8" cy="-53" rx="3.2" ry="4.2" fill="#2A1C16"/><ellipse cx="8" cy="-53" rx="3.2" ry="4.2" fill="#2A1C16"/>
      <circle cx="-9" cy="-55" r="1.2" fill="#fff"/><circle cx="7" cy="-55" r="1.2" fill="#fff"/>
      <path d="M-3 -46 L3 -46 L0 -43Z" fill="#E5788C"/><path d="M0 -43 q-3 4 -6 2 M0 -43 q3 4 6 2" stroke="#3A2A22" stroke-width="1.5" fill="none" stroke-linecap="round"/>
      <path d="M-12 -46 H-26 M-12 -43 L-25 -39 M12 -46 H26 M12 -43 L25 -39" stroke="#3A2A22" stroke-width="1.2" stroke-linecap="round"/>
      <path d="M-8 -66 q8 -5 16 0 M-6 -71 q6 -4 12 0" stroke="${stripe}" stroke-width="2.5" fill="none" stroke-linecap="round"/>
      <path d="M-18 -26 q6 2 8 -6 M18 -26 q-6 2 -8 -6" stroke="${stripe}" stroke-width="3" fill="none" stroke-linecap="round"/>`;
  }
  return place(x, y, s, body);
}

const table = (x, y, w = 150, h = 62, color = "#C98B5A") =>
  `<g><rect x="${x - w / 2}" y="${y}" width="${w}" height="11" rx="4" fill="${color}"/><rect x="${x - w / 2 + 10}" y="${y + 11}" width="9" height="${h}" fill="#A86B3F"/><rect x="${x + w / 2 - 19}" y="${y + 11}" width="9" height="${h}" fill="#A86B3F"/></g>`;

function room({ door = true, floorY = 176 } = {}) {
  return `<rect width="${W}" height="${H}" fill="#FFF1E0"/>
  <rect y="${floorY}" width="${W}" height="${H - floorY}" fill="#E9C9A3"/>
  <g stroke="#D9AE80" stroke-width="2" opacity=".6">${[40, 110, 180, 250, 320, 390].map((x) => `<line x1="${x}" y1="${floorY}" x2="${x - 18}" y2="${H}"/>`).join("")}</g>
  <rect x="40" y="34" width="96" height="78" rx="5" fill="#fff"/><rect x="46" y="40" width="84" height="66" rx="3" fill="#BFE6FF"/>
  <line x1="88" y1="40" x2="88" y2="106" stroke="#fff" stroke-width="4"/><line x1="46" y1="73" x2="130" y2="73" stroke="#fff" stroke-width="4"/>
  ${door ? `<rect x="318" y="62" width="58" height="114" rx="4" fill="#B97A4A"/><circle cx="366" cy="122" r="4" fill="#FFC53D"/>` : ""}
  <g><rect x="186" y="44" width="40" height="30" rx="3" fill="#FFE27A" stroke="#C98B5A" stroke-width="3"/><path d="M190 70 L200 58 L208 66 L214 60 L222 70Z" fill="#7BC67E"/></g>`;
}

function hospital() {
  return `<rect width="${W}" height="${H}" fill="#EAF7F4"/>
  <rect y="182" width="${W}" height="${H - 182}" fill="#CFE3DE"/>
  <g><rect x="182" y="26" width="38" height="38" rx="6" fill="#fff" stroke="#E5484D" stroke-width="3"/><rect x="196" y="32" width="10" height="26" fill="#E5484D"/><rect x="188" y="40" width="26" height="10" fill="#E5484D"/></g>
  <rect x="24" y="40" width="88" height="70" rx="5" fill="#fff"/><rect x="30" y="46" width="76" height="58" rx="3" fill="#BFE6FF"/>
  <path d="M300 20 V150" stroke="#9FD3F5" stroke-width="3"/><path d="M300 22 Q330 30 300 40 Q330 50 300 60 Q330 70 300 80 Q330 90 300 100 Q330 110 300 120 Q330 130 300 140" fill="#BFE6FF" opacity=".8"/>`;
}

function bed(x, y, w = 150) {
  return `<g><rect x="${x - w / 2}" y="${y}" width="${w}" height="26" rx="8" fill="#9FD3F5"/><rect x="${x - w / 2}" y="${y + 20}" width="${w}" height="14" rx="4" fill="#B0BEC5"/>
  <rect x="${x - w / 2 - 6}" y="${y - 34}" width="10" height="80" rx="4" fill="#90A4AE"/><rect x="${x + w / 2 - 4}" y="${y - 10}" width="10" height="56" rx="4" fill="#90A4AE"/>
  <rect x="${x - w / 2 + 6}" y="${y - 12}" width="40" height="18" rx="9" fill="#fff"/></g>`;
}

function bookstore(x, y, s = 1) {
  return place(x, y, s, `<rect x="-90" y="-130" width="180" height="130" fill="#FFF3DD"/>
    <rect x="-98" y="-150" width="196" height="26" rx="6" fill="#2FA4E7"/>
    <g transform="translate(0 -137)"><path d="M-14 -7 Q-7 -11 0 -7 Q7 -11 14 -7 V7 Q7 3 0 7 Q-7 3 -14 7Z" fill="#fff"/><line x1="0" y1="-7" x2="0" y2="7" stroke="#2FA4E7" stroke-width="1.6"/></g>
    <rect x="-80" y="-112" width="100" height="84" rx="4" fill="#BFE6FF"/>
    ${[-100, -78, -56].map((yy) => `<rect x="-76" y="${yy + 14}" width="92" height="4" fill="#A86B3F"/>`).join("")}
    ${[["#E5484D", -74], ["#22A565", -64], ["#FFC53D", -54], ["#7C5CFF", -42], ["#2FA4E7", -30], ["#F2781F", -18], ["#E5484D", -4]].map(([c, xx], i) => `<rect x="${xx}" y="${-108 + (i % 2) * 22}" width="8" height="18" fill="${c}"/><rect x="${xx + 2}" y="${-64}" width="8" height="18" fill="${c}"/>`).join("")}
    <rect x="34" y="-100" width="44" height="100" rx="3" fill="#B97A4A"/><circle cx="70" cy="-50" r="3" fill="#FFC53D"/>`);
}

function school(x, y, s = 1) {
  return place(x, y, s, `<rect x="-120" y="-110" width="240" height="110" fill="#FFF1DC"/><path d="M-132 -106 L0 -150 L132 -106Z" fill="#E5484D"/>
    ${[-100, -64, -28, 28, 64].map((xx) => `<rect x="${xx}" y="-92" width="22" height="20" rx="2" fill="#9FD3F5"/><rect x="${xx}" y="-56" width="22" height="20" rx="2" fill="#9FD3F5"/>`).join("")}
    <rect x="-14" y="-56" width="30" height="56" rx="3" fill="#B97A4A"/>
    <line x1="104" y1="-150" x2="104" y2="-110" stroke="#8A8CA6" stroke-width="3"/><path d="M105 -150 h22 v14 h-22Z" fill="#E5484D"/>`);
}

const phone = (x, y, s = 1) => place(x, y, s, `<rect x="-13" y="-24" width="26" height="46" rx="5" fill="#2D3142"/><rect x="-10" y="-19" width="20" height="34" rx="2" fill="#8FD3FF"/><circle cx="0" cy="18" r="2.2" fill="#8A8CA6"/>`);

const bowl = (x, y, s = 1) => place(x, y, s, `<path d="M-30 -6 Q-28 20 0 22 Q28 20 30 -6Z" fill="#E5484D"/><path d="M-30 -6 H30" stroke="#C0392B" stroke-width="3"/>
  <path d="M-26 -6 Q-22 -26 0 -26 Q22 -26 26 -6Z" fill="#fff"/><g fill="#F1F1F1">${[[-12, -14], [-2, -18], [9, -14], [16, -9], [-18, -9], [3, -9]].map(([a, b]) => `<ellipse cx="${a}" cy="${b}" rx="3" ry="2"/>`).join("")}</g>
  <path d="M14 -40 L40 -12 M20 -44 L44 -16" stroke="#8B5A2B" stroke-width="3" stroke-linecap="round"/>`);

function clock(x, y, r = 22, h = 12, m = 0) {
  const ang = (deg) => (deg - 90) * Math.PI / 180;
  const ha = ang((h % 12) * 30 + m / 2), ma = ang(m * 6);
  return `<g><circle cx="${x}" cy="${y}" r="${r}" fill="#fff" stroke="#E5484D" stroke-width="3"/>
  ${[0, 3, 6, 9].map((k) => `<circle cx="${x + Math.cos(ang(k * 30)) * r * 0.78}" cy="${y + Math.sin(ang(k * 30)) * r * 0.78}" r="1.8" fill="#3A2A22"/>`).join("")}
  <line x1="${x}" y1="${y}" x2="${x + Math.cos(ha) * r * 0.5}" y2="${y + Math.sin(ha) * r * 0.5}" stroke="#3A2A22" stroke-width="3" stroke-linecap="round"/>
  <line x1="${x}" y1="${y}" x2="${x + Math.cos(ma) * r * 0.75}" y2="${y + Math.sin(ma) * r * 0.75}" stroke="#3A2A22" stroke-width="2" stroke-linecap="round"/></g>`;
}

function stall(x, y) {
  return `<g><rect x="${x - 110}" y="${y}" width="220" height="60" rx="6" fill="#C98B5A"/>
  <path d="M${x - 120} ${y - 110} H${x + 120} L${x + 108} ${y - 86} H${x - 108}Z" fill="#22A565"/>
  ${[-90, -54, -18, 18, 54, 90].map((d, i) => `<path d="M${x + d - 18} ${y - 86} h36 v8 q-18 10 -36 0Z" fill="${i % 2 ? "#fff" : "#22A565"}"/>`).join("")}
  <line x1="${x - 112}" y1="${y - 86}" x2="${x - 112}" y2="${y}" stroke="#8B5A2B" stroke-width="5"/><line x1="${x + 112}" y1="${y - 86}" x2="${x + 112}" y2="${y}" stroke="#8B5A2B" stroke-width="5"/>
  ${[[-84, "#E5484D"], [-62, "#E5484D"], [-73, "#E5484D"], [-30, "#FFC53D"], [-12, "#FFC53D"], [-21, "#FFC53D"], [22, "#7BC67E"], [40, "#7BC67E"], [31, "#5FAE5F"], [74, "#F2781F"], [92, "#F2781F"], [83, "#F2781F"]].map(([d, c], i) => `<circle cx="${x + d}" cy="${y - (i % 3 === 2 ? 16 : 6)}" r="10" fill="${c}"/>`).join("")}</g>`;
}

const ring = (x, y, r = 34, color = "#E5484D") => `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${color}" stroke-width="4" stroke-dasharray="8 6"/>`;
const bigX = (x, y, s = 1) => `<path transform="translate(${x} ${y}) scale(${s})" d="M-14 -14 L14 14 M14 -14 L-14 14" stroke="#E5484D" stroke-width="7" stroke-linecap="round"/>`;
const check = (x, y, s = 1) => `<path transform="translate(${x} ${y}) scale(${s})" d="M-14 0 L-4 10 L16 -12" stroke="#22A565" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
const pin = (x, y, s = 1, color = "#E5484D") => place(x, y, s, `<path d="M0 0 C-14 -18 -18 -26 -18 -34 A18 18 0 0 1 18 -34 C18 -26 14 -18 0 0Z" fill="${color}"/><circle cx="0" cy="-34" r="7" fill="#fff"/>`);
const flag = (x, y) => `<g><line x1="${x}" y1="${y}" x2="${x}" y2="${y - 70}" stroke="#8A8CA6" stroke-width="4"/><path d="M${x + 2} ${y - 70} h36 l-8 12 l8 12 h-36Z" fill="#22A565"/></g>`;

/* ---------- Scenes ---------- */

const scenes = {
  // Hero and text scenes
  intro: svg(room() + table(200, 132, 170, 46) + cat(200, 188, 0.62, { pose: "sleep" }) + sparkle(270, 104, 0.8) + heart(132, 112, 0.7)),
  "scene-home": svg(room() + table(170, 130, 140, 48) + cat(170, 188, 0.55, { pose: "sleep" }) +
    place(60, 236, 0.82, baijiayue({ right: "point", mouth: "open" })) + place(320, 236, 0.82, chentianzhong({ left: "wave", eyes: "happy", mouth: "open" }))),
  "scene-phone": svg(classroom() + place(130, 236, 0.86, baijiayue({ right: "up", mouth: "open" })) + phone(160, 70, 0.7) +
    `<circle cx="318" cy="88" r="62" fill="#fff" stroke="#2FA4E7" stroke-width="4"/>` +
    `<clipPath id="inset"><circle cx="318" cy="88" r="58"/></clipPath><g clip-path="url(#inset)"><rect x="250" y="20" width="140" height="140" fill="#E3F4FF"/>${place(318, 250, 1.05, liwen({ left: "up", mouth: "open" }))}</g>` + phone(296, 70, 0.55)),
  "scene-hospital": svg(hospital() + place(110, 238, 0.86, doctorLiu({ right: "palm", mouth: "open" }) + steth) + place(250, 238, 0.86, huyisheng({ left: "down", mouth: "open" }) + steth) +
    `<rect x="300" y="150" width="70" height="40" rx="4" fill="#fff" stroke="#CFD8DC" stroke-width="2"/>`),

  // Warm-up & vocabulary
  fangjian: svg(room() + `<rect x="150" y="128" width="120" height="48" rx="8" fill="#7C5CFF"/><rect x="150" y="116" width="120" height="18" rx="8" fill="#9C84FF"/><rect x="140" y="128" width="18" height="40" rx="6" fill="#6A4BE0"/><rect x="262" y="128" width="18" height="40" rx="6" fill="#6A4BE0"/>` +
    `<rect x="40" y="130" width="64" height="46" rx="4" fill="#C98B5A"/><rect x="44" y="134" width="56" height="18" rx="2" fill="#E0A877"/>` + sparkle(300, 46, 0.8)),
  wai: svg(`<rect width="${W}" height="${H}" fill="#BFE6FF"/><path d="M0 178 H400 V240 H0Z" fill="#A6D88A"/>
    <rect x="20" y="40" width="200" height="140" fill="#FFF1E0"/><rect x="20" y="40" width="200" height="140" fill="none" stroke="#B97A4A" stroke-width="8"/>
    <rect x="20" y="150" width="200" height="30" fill="#E9C9A3"/><rect x="168" y="80" width="44" height="100" fill="#B97A4A"/><circle cx="204" cy="132" r="3" fill="#FFC53D"/>
    <rect x="44" y="60" width="60" height="50" fill="#BFE6FF" stroke="#fff" stroke-width="4"/>` + cat(300, 196, 0.85) + ring(300, 150, 52) + arrow(232, 150, 30)),
  zhi: svg(plain("#FFF6E8") + cat(110, 196, 0.85) + `<circle cx="200" cy="140" r="30" fill="#FFC53D"/><text x="200" y="152" text-anchor="middle" font-family="Arial, sans-serif" font-size="34" font-weight="800" fill="#fff">1</text>` +
    place(300, 196, 0.8, `<ellipse cx="0" cy="-30" rx="30" ry="24" fill="#fff" stroke="#E0D6C8" stroke-width="2"/><circle cx="20" cy="-62" r="18" fill="#fff" stroke="#E0D6C8" stroke-width="2"/><path d="M32 -64 l14 4 l-14 4Z" fill="#FFC53D"/><circle cx="24" cy="-66" r="3" fill="#2A1C16"/><path d="M-6 -6 v10 M8 -6 v10" stroke="#F2781F" stroke-width="3"/>`)),
  xiao: svg(plain("#FFF6E8") + cat(120, 200, 1.25, { color: "#B0A89E", stripe: "#8E857A" }) + cat(290, 200, 0.62) + ring(290, 160, 48) + sparkle(338, 104, 0.8)),
  mao: svg(room({ door: false }) + cat(200, 196, 1.15) + heart(262, 80, 0.9) + sparkle(140, 84, 0.8)),
  mei: svg(plain("#FFF6E8") + place(140, 222, 1, boy({ left: "palm", right: "down", mouth: "smile" })) + bigX(140, 60, 1.2) +
    `<ellipse cx="290" cy="180" rx="56" ry="14" fill="#fff" stroke="#E0D6C8" stroke-width="3"/><path d="M240 176 Q290 210 340 176" fill="#F5F0E8" stroke="#E0D6C8" stroke-width="3"/>` + bigX(290, 140, 1)),
  kanjian: svg(outdoor({ building: false }) + place(130, 224, 1.05, girl2({ right: "palm", mouth: "open" })) +
    `<path d="M168 92 L268 150" stroke="#FFC53D" stroke-width="3" stroke-dasharray="6 6"/>` + cat(300, 210, 0.8) + sparkle(258, 120, 0.7)),
  zhuozi: svg(room() + table(200, 120, 220, 56) + `<rect x="160" y="100" width="40" height="20" rx="3" fill="#2FA4E7"/><rect x="214" y="94" width="18" height="26" rx="3" fill="#fff" stroke="#E0D6C8" stroke-width="2"/>` + sparkle(320, 92, 0.8)),
  xia: svg(room() + table(200, 106, 190, 70) + cat(200, 188, 0.7) + `<path d="M200 40 V96" stroke="#E5484D" stroke-width="7" stroke-linecap="round"/><path d="M186 82 L200 98 L214 82" stroke="#E5484D" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`),
  piaoliang: svg(plain("#FFD6E4") + cat(200, 204, 1.2, { color: "#FFFFFF", stripe: "#E6E1DA" }) + `<path d="M178 136 l-12 -8 v16Z M222 136 l12 -8 v16Z" fill="#FF6B8B"/><circle cx="200" cy="136" r="6" fill="#FF6B8B"/>` +
    sparkle(120, 72, 1.2) + sparkle(286, 64, 1) + sparkle(296, 150, 0.7, "#FF8FB1") + heart(108, 140, 0.8)),
  zai: svg(outdoor({ building: false, tree: false }) + school(200, 176, 0.9) + place(320, 226, 0.8, girl({ right: "point", mouth: "open" })) + pin(200, 70, 1.1)),
  xuexiao: svg(outdoor({ building: false }) + school(220, 178, 1) + place(110, 226, 0.7, boy({ backpack: "#E5484D", right: "wave", mouth: "open" })) + place(350, 226, 0.7, girl3({ backpack: "#2FA4E7", left: "wave" }))),
  shudian: svg(outdoor({ building: false, tree: false }) + bookstore(200, 182, 1.05) + place(330, 228, 0.7, girl2({ left: "book", right: "book", props: [["books", 1]], bookColor: "#22A565" }))),
  qian: svg(outdoor({ building: false, tree: false }) + bookstore(150, 170, 0.85) + place(150, 230, 0.72, liwen({ right: "wave", mouth: "open" })) +
    `<path d="M240 200 H190" stroke="#E5484D" stroke-width="7" stroke-linecap="round"/><path d="M204 188 L188 200 L204 212" stroke="#E5484D" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/>` + ring(150, 160, 64, "#FFC53D")),
  neng: svg(outdoor({ building: false }) + place(170, 224, 1.05, boy2({ left: "up", right: "up", eyes: "happy", mouth: "open" })) +
    place(290, 210, 0.9, `<rect x="-40" y="-14" width="80" height="14" rx="3" fill="#8E6FBF"/><rect x="-40" y="-30" width="80" height="14" rx="3" fill="#22A565"/><rect x="-40" y="-46" width="80" height="14" rx="3" fill="#FFC53D"/>`) +
    `<circle cx="290" cy="110" r="26" fill="#E3F8EC"/>` + check(290, 110, 1.1)),
  dao: svg(outdoor({ building: false }) + `<path d="M40 214 Q150 190 300 206" stroke="#F6E2B8" stroke-width="20" fill="none" stroke-linecap="round"/>` + flag(310, 210) +
    place(250, 224, 0.95, chentianzhong({ right: "up", eyes: "happy", mouth: "open" })) + sparkle(336, 120, 0.9) + `<path d="M150 200 q20 -10 40 0" stroke="#fff" stroke-width="3" fill="none" stroke-dasharray="4 5"/>`),
  wufan: svg(plain("#FFF6E8") + bowl(170, 168, 1.6) + clock(310, 92, 34, 12, 0) + `<circle cx="310" cy="176" r="16" fill="#FFE27A"/>` + sparkle(100, 76, 0.8)),
  fan: svg(plain("#FFF6E8") + table(200, 150, 260, 50) + bowl(150, 140, 1.15) + bowl(250, 140, 1.15) + `<ellipse cx="200" cy="140" rx="26" ry="8" fill="#fff" stroke="#E0D6C8" stroke-width="2"/><path d="M184 136 q16 -14 32 0" fill="#7BC67E"/>`),
  da: svg(plain("#FFF6E8") + cat(130, 204, 0.62) + cat(270, 210, 1.3) + ring(270, 140, 72)),
  bingren: svg(hospital() + bed(170, 150, 190) + place(104, 160, 1.0, `<circle cx="0" cy="-12" r="22" fill="#FFDCC4"/><path d="M-22 -18 C-24 -40 24 -40 22 -18 Q8 -30 -22 -18Z" fill="#3B2A22"/><path d="M-8 -12 q3 -3 6 0 M4 -12 q3 -3 6 0" stroke="#3A2A22" stroke-width="2" fill="none"/><path d="M-6 0 q6 -3 12 0" stroke="#3A2A22" stroke-width="2" fill="none"/>`) +
    `<rect x="118" y="136" width="140" height="30" rx="10" fill="#FFFFFF" stroke="#CFD8DC" stroke-width="2"/>` + `<g><line x1="290" y1="70" x2="290" y2="180" stroke="#90A4AE" stroke-width="4"/><rect x="280" y="66" width="20" height="30" rx="5" fill="#E3F4FF" stroke="#90A4AE" stroke-width="2"/><path d="M290 96 Q280 130 230 140" stroke="#90A4AE" stroke-width="2" fill="none"/></g>`),
  duo: svg(plain("#FFF6E8") + [[60, 1], [130, 0], [200, 1], [270, 0], [340, 1]].map(([x, k], i) => cat(x, 186 + (i % 2) * 12, 0.5, { color: k ? "#F4A259" : "#B0A89E", stripe: k ? "#D9822B" : "#8E857A" })).join("") +
    [[95, 1], [165, 0], [235, 1], [305, 0]].map(([x, k]) => cat(x, 230, 0.48, { color: k ? "#FFFFFF" : "#F4A259", stripe: k ? "#E6E1DA" : "#D9822B" })).join("")),
  yisheng: svg(hospital() + place(200, 238, 0.95, doctorLiu({ right: "wave", eyes: "happy", mouth: "open" }) + steth)),
  gongzuo: svg(hospital() + `<rect x="150" y="150" width="190" height="12" rx="3" fill="#C98B5A"/><rect x="160" y="162" width="10" height="40" fill="#A86B3F"/><rect x="320" y="162" width="10" height="40" fill="#A86B3F"/>` +
    place(150, 232, 0.82, huyisheng({ right: "point", mouth: "smile", tag: "" }) + steth) + `<rect x="226" y="104" width="62" height="42" rx="4" fill="#3B4252"/><rect x="230" y="108" width="54" height="32" rx="2" fill="#8FD3FF"/><rect x="250" y="146" width="12" height="5" fill="#3B4252"/>` +
    `<rect x="296" y="128" width="30" height="22" rx="2" fill="#fff" stroke="#CFD8DC" stroke-width="2"/>`),
  huyisheng: svg(hospital() + place(200, 240, 0.98, huyisheng({ right: "wave", mouth: "open" }) + steth)),

  // Position pictures
  "pos-on": svg(room() + table(200, 138, 190, 40) + cat(200, 138, 0.7) + sparkle(270, 80, 0.7)),
  "pos-behind": svg(room() + cat(220, 150, 0.7) + table(200, 120, 200, 56) + `<rect x="100" y="131" width="200" height="45" fill="#E0A877" opacity=".0"/>` + `<rect x="104" y="131" width="192" height="40" rx="4" fill="#C98B5A"/>`),

  // Speaking pictures
  "sp-doctors": svg(hospital() + place(130, 238, 0.85, doctorLiu({ right: "point", mouth: "open" }) + steth) + place(260, 238, 0.85, huyisheng({ left: "book", right: "book", props: [["books", 1]], bookColor: "#2FA4E7", tag: "" }) + steth) +
    `<g fill="none" stroke="#F2781F" stroke-width="3" stroke-linecap="round"><path d="M80 60 q-6 -10 2 -16 M74 70 q-10 -6 -8 -16"/><path d="M318 56 q6 -10 -2 -16 M326 66 q10 -6 8 -16"/></g>`),
  "sp-market": svg(`<rect width="${W}" height="${H}" fill="#FFF6E8"/><rect y="200" width="${W}" height="40" fill="#E9C9A3"/>` + stall(150, 170) + place(320, 236, 0.86, baijiayue({ left: "point", mouth: "open" }))),
  "sp-phone": svg(room() + table(200, 140, 200, 40) + phone(170, 128, 1.1) + `<rect x="222" y="110" width="40" height="30" rx="3" fill="#2FA4E7"/>` + sparkle(150, 86, 0.7)),
};

const portraits = {
  "avatar-baijiayue": portrait(baijiayue({ mouth: "open" }), { bg: "#EDE7FF", scale: 1.2, y: 288 }),
  "avatar-chentianzhong": portrait(chentianzhong({ mouth: "open" }), { bg: "#FFE9D6", scale: 1.2, y: 288 }),
  "avatar-liwen": portrait(liwen({ mouth: "open" }), { bg: "#E3F4FF", scale: 1.2, y: 288 }),
  "avatar-liuming": portrait(doctorLiu({ mouth: "open" }) + steth, { bg: "#E3F4FF", scale: 1.2, y: 288 }),
  "avatar-hu": portrait(huyisheng({ mouth: "open", tag: "" }) + steth, { bg: "#E3F8EC", scale: 1.2, y: 288 }),
};

for (const [name, content] of Object.entries({ ...scenes, ...portraits })) writeFileSync(`${out}${name}.svg`, content);
console.log(`Wrote ${Object.keys(scenes).length + Object.keys(portraits).length} illustrations to lessons/hsk1-08/img/`);
// Unused cast members kept available for quick edits: girl, boy, waveLines.
void girl; void waveLines;
