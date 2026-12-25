// Illustrations for HSK 1 Lesson 9 «我明天上午在学校学习». Run: node scripts/art/hsk1-09.mjs
import { writeFileSync, mkdirSync } from "node:fs";
import { liwen, baijiayue, chentianzhong, wangyixue, yangtongle, liuxiaoxue, liuxiaoming, boy, boy2, girl, girl2, girl3 } from "./cast.mjs";
import { W, H, svg, place, portrait, outdoor, classroom, office, plain, sparkle, heart, note, waveLines, arrow, desk, openBook } from "./kit.mjs";

const out = new URL("../../lessons/hsk1-09/img/", import.meta.url).pathname;
mkdirSync(out, { recursive: true });

/* ---------- Local props and backgrounds ---------- */
const g = (x, y, s, inner) => `<g transform="translate(${x} ${y}) scale(${s})">${inner}</g>`;

const home = () => `<rect width="${W}" height="${H}" fill="#FFF3E6"/><rect y="176" width="${W}" height="${H - 176}" fill="#E9C9A3"/>
  <rect x="300" y="40" width="74" height="70" rx="5" fill="#fff"/><rect x="306" y="46" width="62" height="58" rx="3" fill="#BFE6FF"/><line x1="337" y1="46" x2="337" y2="104" stroke="#fff" stroke-width="4"/>
  <g transform="translate(40 120)"><rect x="0" y="22" width="16" height="40" rx="3" fill="#C98B5A"/><circle cx="8" cy="14" r="16" fill="#3FAE6A"/><circle cx="-4" cy="22" r="10" fill="#3FAE6A"/></g>`;

const chair = (x, y, s = 1, color = "#C98B5A") => g(x, y, s,
  `<rect x="-26" y="-92" width="8" height="92" rx="3" fill="${color}"/><rect x="18" y="-92" width="8" height="92" rx="3" fill="${color}"/>` +
  `<rect x="-26" y="-96" width="52" height="10" rx="4" fill="${color}"/><rect x="-26" y="-74" width="52" height="7" rx="3" fill="${color}"/>` +
  `<rect x="-32" y="-46" width="64" height="12" rx="4" fill="#3B4252"/><rect x="-30" y="-34" width="7" height="34" rx="3" fill="${color}"/><rect x="23" y="-34" width="7" height="34" rx="3" fill="${color}"/>`);

const book = (x, y, s = 1, color = "#2FA4E7") => g(x, y, s,
  `<rect x="-18" y="-13" width="36" height="26" rx="3" fill="${color}"/><rect x="-18" y="-13" width="6" height="26" fill="#000" opacity=".15"/><rect x="-7" y="-6" width="19" height="4" rx="2" fill="#fff" opacity=".85"/><rect x="-7" y="2" width="13" height="3" rx="1.5" fill="#fff" opacity=".6"/>`);

const bookStack = (x, y, s = 1) => g(x, y, s,
  [["#E5484D", 0], ["#2FA4E7", -14], ["#FFC53D", -28], ["#22A565", -42], ["#7C5CFF", -56]].map(([c, dy], i) =>
    `<rect x="${-34 + (i % 2) * 6}" y="${dy - 12}" width="68" height="13" rx="3" fill="${c}"/><rect x="${-30 + (i % 2) * 6}" y="${dy - 9}" width="60" height="2" fill="#fff" opacity=".6"/>`).join(""));

const tv = (x, y, s = 1) => g(x, y, s,
  `<rect x="-52" y="-10" width="104" height="12" rx="3" fill="#C98B5A"/><rect x="-44" y="2" width="8" height="20" fill="#A86B3F"/><rect x="36" y="2" width="8" height="20" fill="#A86B3F"/>` +
  `<rect x="-62" y="-86" width="124" height="72" rx="6" fill="#2D3142"/><rect x="-56" y="-80" width="112" height="60" rx="3" fill="#9FDCFF"/>` +
  `<path d="M-56 -36 L-30 -56 L-8 -40 L18 -62 L56 -30 V-20 H-56 Z" fill="#3FAE6A"/><circle cx="34" cy="-66" r="7" fill="#FFE27A"/><rect x="-6" y="-14" width="12" height="4" fill="#2D3142"/>`);

const dog = (x, y, s = 1, color = "#F5D7A1", patch = "#B97A4A") => g(x, y, s,
  `<ellipse cx="0" cy="-26" rx="34" ry="20" fill="${color}"/>` +
  [-22, -8, 10, 24].map((lx) => `<rect x="${lx - 5}" y="-16" width="10" height="18" rx="5" fill="${color}"/>`).join("") +
  `<path d="M32 -32 q16 -14 12 -30" stroke="${color}" stroke-width="7" fill="none" stroke-linecap="round"/>` +
  `<circle cx="-30" cy="-50" r="20" fill="${color}"/><ellipse cx="-46" cy="-50" rx="8" ry="15" fill="${patch}" transform="rotate(18 -46 -50)"/><ellipse cx="-14" cy="-52" rx="8" ry="15" fill="${patch}" transform="rotate(-18 -14 -52)"/>` +
  `<ellipse cx="-36" cy="-42" rx="9" ry="7" fill="#FFF3DF"/><circle cx="-36" cy="-45" r="3.5" fill="#2A1C16"/><circle cx="-37" cy="-54" r="2.6" fill="#2A1C16"/><circle cx="-24" cy="-54" r="2.6" fill="#2A1C16"/>` +
  `<path d="M-40 -38 q4 5 8 0" stroke="#2A1C16" stroke-width="1.8" fill="none" stroke-linecap="round"/><ellipse cx="-8" cy="-30" rx="10" ry="8" fill="${patch}" opacity=".6"/>`);

const cat = (x, y, s = 1) => g(x, y, s,
  `<ellipse cx="0" cy="-18" rx="22" ry="14" fill="#9AA4B2"/><circle cx="-18" cy="-34" r="14" fill="#9AA4B2"/><path d="M-30 -42 L-28 -56 L-20 -46 Z M-14 -46 L-6 -56 L-6 -42 Z" fill="#9AA4B2"/>` +
  `<circle cx="-23" cy="-35" r="2.3" fill="#2A1C16"/><circle cx="-13" cy="-35" r="2.3" fill="#2A1C16"/><path d="M20 -22 q18 -6 14 -24" stroke="#9AA4B2" stroke-width="5" fill="none" stroke-linecap="round"/>`);

const cinema = (x, y, s = 1) => g(x, y, s,
  `<rect x="-70" y="-110" width="140" height="110" fill="#7C5CFF"/><rect x="-80" y="-124" width="160" height="18" rx="4" fill="#5B3FD9"/>` +
  `<rect x="-56" y="-100" width="112" height="34" rx="5" fill="#FFF1A8"/>` +
  [-38, -14, 10, 34].map((cx) => `<circle cx="${cx}" cy="-83" r="9" fill="#2D3142"/><circle cx="${cx}" cy="-83" r="3" fill="#FFF1A8"/>`).join("") +
  `<rect x="-24" y="-52" width="48" height="52" rx="4" fill="#E5484D"/><line x1="0" y1="-52" x2="0" y2="0" stroke="#B4232C" stroke-width="3"/>` +
  `<rect x="-62" y="-50" width="28" height="36" rx="3" fill="#FFC53D"/><rect x="34" y="-50" width="28" height="36" rx="3" fill="#FFC53D"/>` +
  `<path d="M-56 -44 h16 v24 h-16z M40 -44 h16 v24 h-16z" fill="#fff" opacity=".5"/>`);

const shopFront = (x, y, s = 1, awning = "#22A565") => g(x, y, s,
  `<rect x="-60" y="-90" width="120" height="90" fill="#FFF8EC"/><path d="M-68 -96 H68 L60 -74 H-60 Z" fill="${awning}"/>` +
  [-48, -24, 0, 24].map((ax) => `<path d="M${ax} -74 q12 12 24 0" fill="#fff" opacity=".85"/>`).join("") +
  `<rect x="-48" y="-62" width="44" height="36" rx="3" fill="#BFE6FF"/><rect x="10" y="-62" width="30" height="62" rx="3" fill="#B97A4A"/>` +
  `<g>${["#E5484D", "#FFC53D", "#2FA4E7"].map((c, i) => `<rect x="${-44 + i * 13}" y="-44" width="9" height="14" rx="2" fill="${c}"/>`).join("")}</g>`);

const mic = (x, y, s = 1) => g(x, y, s, `<rect x="-3" y="0" width="6" height="22" rx="3" fill="#2D3142"/><ellipse cx="0" cy="-4" rx="8" ry="9" fill="#9AA4B2"/><path d="M-6 -8 h12 M-7 -3 h14" stroke="#6B7280" stroke-width="1.2"/>`);

const clock = (x, y, s = 1, h = 7, m = 0) => {
  const ha = ((h % 12) + m / 60) * 30 - 90, ma = m * 6 - 90;
  const p = (a, r) => `${(Math.cos((a * Math.PI) / 180) * r).toFixed(1)},${(Math.sin((a * Math.PI) / 180) * r).toFixed(1)}`;
  return g(x, y, s, `<circle r="40" fill="#fff" stroke="#E5484D" stroke-width="6"/>` +
    Array.from({ length: 12 }, (_, i) => `<circle cx="${p(i * 30, 31).split(",")[0]}" cy="${p(i * 30, 31).split(",")[1]}" r="${i % 3 ? 1.8 : 3}" fill="#3A2A22"/>`).join("") +
    `<line x1="0" y1="0" x2="${p(ha, 19).split(",")[0]}" y2="${p(ha, 19).split(",")[1]}" stroke="#3A2A22" stroke-width="5" stroke-linecap="round"/>` +
    `<line x1="0" y1="0" x2="${p(ma, 28).split(",")[0]}" y2="${p(ma, 28).split(",")[1]}" stroke="#3A2A22" stroke-width="3" stroke-linecap="round"/><circle r="4" fill="#E5484D"/>`);
};

const calendar = (x, y, s = 1) => g(x, y, s,
  `<rect x="-42" y="-40" width="84" height="84" rx="10" fill="#fff" stroke="#D9C7AE" stroke-width="3"/><rect x="-42" y="-40" width="84" height="22" rx="10" fill="#E5484D"/><rect x="-42" y="-26" width="84" height="8" fill="#E5484D"/>` +
  `<circle cx="-22" cy="-42" r="4" fill="#3A2A22"/><circle cx="22" cy="-42" r="4" fill="#3A2A22"/>` +
  Array.from({ length: 12 }, (_, i) => `<rect x="${-34 + (i % 4) * 18}" y="${-12 + Math.floor(i / 4) * 17}" width="12" height="11" rx="2" fill="${i === 6 ? "#FFC53D" : "#EFE6D8"}"/>`).join("") +
  `<path d="M-14 4 l6 6 l10 -12" stroke="#E5484D" stroke-width="3" fill="none" stroke-linecap="round" transform="translate(9 0)"/>`);

const sunrise = (x, y, s = 1) => g(x, y, s,
  `<rect x="-50" y="-50" width="100" height="100" rx="12" fill="#FFE7C2"/><circle cx="0" cy="12" r="24" fill="#FFB25C"/><rect x="-50" y="12" width="100" height="38" rx="0" fill="#A6D88A"/>` +
  [-60, -30, 0, 30, 60].map((a) => `<line x1="${(Math.sin((a * Math.PI) / 180) * 30).toFixed(1)}" y1="${(12 - Math.cos((a * Math.PI) / 180) * 30).toFixed(1)}" x2="${(Math.sin((a * Math.PI) / 180) * 42).toFixed(1)}" y2="${(12 - Math.cos((a * Math.PI) / 180) * 42).toFixed(1)}" stroke="#FFB25C" stroke-width="4" stroke-linecap="round"/>`).join("") +
  `<rect x="-50" y="38" width="100" height="12" rx="0" fill="#8CCB6E"/>`);

const night = (x, y, s = 1) => g(x, y, s,
  `<rect x="-50" y="-50" width="100" height="100" rx="12" fill="#2E3A6B"/><path d="M8 -26 a26 26 0 1 0 18 40 a20 20 0 1 1 -18 -40Z" fill="#FFE27A"/>` +
  [[-30, -30], [-18, 20], [30, -32], [-34, 4]].map(([a, b]) => sparkle(a, b, 0.45, "#FFF7C2")).join(""));

const house = (x, y, s = 1) => g(x, y, s,
  `<rect x="-46" y="-56" width="92" height="56" fill="#FFF1DC"/><path d="M-56 -52 L0 -96 L56 -52 Z" fill="#E5484D"/><rect x="-12" y="-34" width="24" height="34" rx="3" fill="#B97A4A"/><rect x="-38" y="-44" width="18" height="16" rx="2" fill="#9FD3F5"/><rect x="20" y="-44" width="18" height="16" rx="2" fill="#9FD3F5"/>`);

const schoolBuilding = (x, y, s = 1) => g(x, y, s,
  `<rect x="-62" y="-70" width="124" height="70" fill="#FFF1DC"/><path d="M-70 -66 L0 -100 L70 -66 Z" fill="#E5484D"/><rect x="-3" y="-118" width="3" height="24" fill="#6B4E3D"/><path d="M0 -118 h18 l-4 6 l4 6 h-18z" fill="#E5484D"/>` +
  [-50, -26, 12, 36].map((wx) => `<rect x="${wx}" y="-56" width="14" height="14" rx="2" fill="#9FD3F5"/>`).join("") + `<rect x="-10" y="-34" width="20" height="34" rx="2" fill="#B97A4A"/>`);

const cart = (x, y, s = 1) => g(x, y, s, `<path d="M-30 -30 h10 l8 30 h36 l8 -22 h-48" stroke="#2D3142" stroke-width="5" fill="none" stroke-linejoin="round"/><circle cx="-6" cy="8" r="5" fill="#2D3142"/><circle cx="22" cy="8" r="5" fill="#2D3142"/><rect x="-8" y="-16" width="10" height="10" fill="#E5484D"/><rect x="5" y="-18" width="10" height="12" fill="#FFC53D"/>`);

const podium = (x, y, s = 1) => g(x, y, s,
  `<rect x="-30" y="-60" width="60" height="60" fill="#FFC53D"/><rect x="-90" y="-40" width="60" height="40" fill="#C9D1DB"/><rect x="30" y="-28" width="60" height="28" fill="#E8A877"/>` +
  `<text x="0" y="-22" text-anchor="middle" font-family="Arial, sans-serif" font-weight="900" font-size="30" fill="#fff">1</text>` +
  `<text x="-60" y="-12" text-anchor="middle" font-family="Arial, sans-serif" font-weight="900" font-size="24" fill="#fff">2</text>` +
  `<text x="60" y="-6" text-anchor="middle" font-family="Arial, sans-serif" font-weight="900" font-size="20" fill="#fff">3</text>`);

const ball = (x, y, s = 1) => g(x, y, s, `<circle r="14" fill="#E5484D"/><path d="M-14 0 h28 M0 -14 q8 14 0 28" stroke="#fff" stroke-width="3" fill="none"/>`);
const blocks = (x, y, s = 1) => g(x, y, s, `<rect x="-26" y="-18" width="18" height="18" fill="#2FA4E7"/><rect x="-6" y="-18" width="18" height="18" fill="#FFC53D"/><rect x="-16" y="-36" width="18" height="18" fill="#22A565"/><rect x="14" y="-18" width="18" height="18" fill="#E5484D"/>`);
const pan = (x, y, s = 1) => g(x, y, s, `<ellipse cx="0" cy="0" rx="26" ry="9" fill="#3B4252"/><rect x="24" y="-3" width="30" height="6" rx="3" fill="#8B5A2B"/><ellipse cx="0" cy="-3" rx="20" ry="5" fill="#FFC53D"/><g stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" opacity=".9"><path d="M-10 -12 q-5 -7 0 -14 q5 -7 0 -14"/><path d="M8 -12 q-5 -7 0 -14 q5 -7 0 -14"/></g>`);
const cup = (x, y, s = 1) => g(x, y, s, `<rect x="-10" y="-14" width="20" height="18" rx="4" fill="#fff" stroke="#D9C7AE" stroke-width="2"/><path d="M10 -9 q8 0 8 6 q0 6 -8 6" stroke="#D9C7AE" stroke-width="2.5" fill="none"/><ellipse cx="0" cy="5" rx="16" ry="3.5" fill="#fff" stroke="#D9C7AE" stroke-width="2"/>`);
const ear = (x, y, s = 1) => g(x, y, s, `<path d="M0 -40 C30 -40 34 -6 18 8 C8 18 12 34 -4 36 C-18 38 -22 24 -12 20" stroke="#E9B596" stroke-width="5" fill="#FFDCC4"/><path d="M4 -24 C18 -24 18 -6 8 0" stroke="#E9B596" stroke-width="4" fill="none"/>`);
const staff = (x, y, s = 1) => g(x, y, s,
  `<rect x="-90" y="-50" width="180" height="96" rx="10" fill="#fff" stroke="#D9C7AE" stroke-width="2"/>` +
  [-30, -18, -6, 6, 18].map((ly) => `<line x1="-78" y1="${ly}" x2="78" y2="${ly}" stroke="#9AA4B2" stroke-width="1.5"/>`).join("") +
  [[-56, 0], [-30, -12], [-4, -6], [22, -18], [48, 6]].map(([nx, ny]) => `<ellipse cx="${nx}" cy="${ny}" rx="7" ry="5" fill="#2D3142" transform="rotate(-20 ${nx} ${ny})"/><rect x="${nx + 5}" y="${ny - 30}" width="2.5" height="30" fill="#2D3142"/>`).join(""));
const pointArrow = (x1, y1, x2, y2, color = "#E5484D") =>
  `<path d="M${x1} ${y1} L${x2} ${y2}" stroke="${color}" stroke-width="5" stroke-linecap="round" stroke-dasharray="2 10"/><circle cx="${x2}" cy="${y2}" r="7" fill="${color}"/>`;
const tag = (x, y, text, color = "#E5484D") => `<g transform="translate(${x} ${y})"><circle r="15" fill="${color}"/><text y="6" text-anchor="middle" font-family="Arial, sans-serif" font-weight="900" font-size="17" fill="#fff">${text}</text></g>`;
const iconCard = (inner, bg = "#FFF6E8") => svg(`<rect width="${W}" height="${H}" fill="${bg}"/>${inner}`);

/* ---------- Scenes ---------- */
const scenes = {
  // Vocabulary
  qianbian: svg(outdoor({ building: false, tree: false }) + house(200, 150, 1.25) + place(200, 226, 0.78, girl3({ right: "wave", mouth: "open" })) + pointArrow(300, 80, 222, 152) + sparkle(318, 70, 0.9)),
  bian: svg(outdoor({ building: false }) + `<path d="M240 158 Q300 150 400 162 V${H} H260 Q230 200 240 158Z" fill="#7CC8F2"/><path d="M252 166 Q300 158 400 168" stroke="#fff" stroke-width="3" fill="none" opacity=".7"/>` + place(205, 226, 0.95, boy({ right: "point", mouth: "open" })) + pointArrow(300, 92, 246, 172) ),
  jia: svg(outdoor({ building: false }) + cinema(210, 214, 1.05) + tag(300, 76, "1") + sparkle(120, 80, 0.8)),
  nage: svg(outdoor({ building: false }) + cinema(320, 206, 0.6) + place(120, 226, 1.0, liuxiaoxue({ right: "point", mouth: "open" })) + pointArrow(170, 120, 268, 140)),
  waibian: svg(outdoor({ building: false, tree: false }) + house(120, 186, 1.4) + place(290, 226, 0.95, boy2({ left: "wave", mouth: "open" })) + pointArrow(185, 150, 255, 170, "#22A565")),
  yizi: svg(plain() + chair(200, 214, 1.5) + sparkle(270, 70, 0.8)),
  shang: svg(plain() + chair(200, 214, 1.4) + book(200, 160, 1.4, "#E5484D") + `<path d="M200 70 V118" stroke="#22A565" stroke-width="6" stroke-linecap="round"/><path d="M188 108 L200 124 L212 108" stroke="#22A565" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`),
  ben: svg(plain("#EEF7FF") + book(200, 128, 3.2, "#2FA4E7") + tag(300, 64, "1")),
  shu: svg(plain() + bookStack(200, 196, 1.6) + openBook(300, 190, 1.5)),
  na: svg(classroom() + desk(320, 182, 90) + book(320, 172, 1, "#E5484D") + place(120, 226, 1.0, boy({ right: "point", mouth: "open" })) + pointArrow(170, 120, 300, 156)),
  di: svg(outdoor({ building: false }) + podium(200, 226, 1.25) + place(200, 152, 0.55, girl2({ left: "up", right: "up", eyes: "happy", mouth: "open" })) + place(125, 176, 0.5, boy({ right: "wave", mouth: "open" })) + place(275, 190, 0.48, girl3({ left: "wave", mouth: "open" }))),
  xuexi: svg(classroom() + place(200, 214, 1.0, chentianzhong({ left: "front", right: "front" })) + desk(200, 160, 150) + openBook(185, 156, 1.3) + book(240, 150, 0.9, "#22A565")),
  zuo: svg(home() + `<rect x="230" y="160" width="130" height="66" rx="6" fill="#DADFE6"/><rect x="230" y="152" width="130" height="12" rx="4" fill="#9AA4B2"/><circle cx="268" cy="158" r="9" fill="#3B4252"/><circle cx="322" cy="158" r="9" fill="#3B4252"/>` + pan(268, 144, 1.2) + place(150, 226, 1.0, girl2({ right: "point", left: "hip", eyes: "happy", mouth: "open" })) + sparkle(330, 90, 0.8)),
  baitian: svg(outdoor({ building: false }) + `<circle cx="300" cy="62" r="36" fill="#FFD43B"/>` + [0, 45, 90, 135, 180, 225, 270, 315].map((a) => `<line x1="${300 + Math.cos(a * Math.PI / 180) * 46}" y1="${62 + Math.sin(a * Math.PI / 180) * 46}" x2="${300 + Math.cos(a * Math.PI / 180) * 60}" y2="${62 + Math.sin(a * Math.PI / 180) * 60}" stroke="#FFC53D" stroke-width="5" stroke-linecap="round"/>`).join("") + place(160, 226, 0.95, girl({ left: "up", right: "wave", eyes: "happy", mouth: "open" }))),
  dushu: svg(home() + place(200, 230, 1.12, yangtongle({ left: "front", right: "front", eyes: "happy" })) + `<g transform="translate(200 128)"><path d="M-34 -18 Q-17 -26 0 -18 Q17 -26 34 -18 V18 Q17 10 0 18 Q-17 10 -34 18Z" fill="#fff" stroke="#2FA4E7" stroke-width="3"/><line x1="0" y1="-18" x2="0" y2="18" stroke="#2FA4E7" stroke-width="2"/></g>`),
  he: svg(outdoor() + place(165, 226, 1.0, liuxiaoming({ right: "front" })) + place(240, 226, 1.0, liuxiaoxue({ left: "front", eyes: "happy", mouth: "open" })) + heart(202, 68, 1)),
  pengyou: svg(outdoor({ building: false }) + place(170, 226, 1.0, boy({ right: "up", mouth: "open", eyes: "happy" })) + place(236, 226, 1.0, girl3({ left: "up", eyes: "happy", mouth: "open" })) + heart(203, 60, 1.2) + heart(230, 80, 0.7, "#FF8FB1")),
  chang: svg(classroom() + place(200, 236, 1.05, yangtongle({ right: "front", left: "wave", mouth: "open" })) + mic(196, 98, 1.3) + note(262, 70, 1.3) + note(290, 104, 1, "#2FA4E7") + note(130, 84, 1.1, "#E5484D")),
  ge: svg(plain("#F3EEFF") + staff(200, 118, 1.3) + note(330, 60, 1.4) + note(70, 70, 1.2, "#E5484D")),
  haoting: svg(plain("#FFF4F7") + place(270, 226, 1.0, girl({ eyes: "happy", mouth: "smile", left: "down", right: "down" })) + note(110, 80, 1.4) + note(160, 110, 1.1, "#2FA4E7") + note(80, 140, 1.2, "#E5484D") + heart(200, 70, 1.2) + heart(222, 98, 0.8, "#FF8FB1") + waveLines(190, 100, 1, "#7C5CFF")),
  dianshi: svg(home() + tv(200, 186, 1.35)),
  gou: svg(outdoor({ building: false }) + dog(220, 214, 1.7)),
  wan: svg(home() + place(150, 226, 0.92, liuxiaoming({ left: "up", right: "hold", eyes: "happy", mouth: "open" })) + place(260, 226, 0.92, liuxiaoxue({ left: "hold", right: "up", eyes: "happy", mouth: "open" })) + ball(206, 168, 1.2) + blocks(320, 220, 1)),
  xiaogou: svg(home() + dog(200, 214, 1.4, "#FFFFFF", "#2D3142")),

  // Texts and intro
  "scene-cinema": svg(outdoor({ building: false }) + schoolBuilding(320, 170, 0.8) + cinema(120, 186, 0.75) + place(210, 230, 0.78, liwen({ right: "point", mouth: "open" })) + place(275, 230, 0.78, baijiayue({ left: "wave", eyes: "happy", mouth: "open" }))),
  "scene-chair": svg(classroom() + chair(230, 226, 1.1, "#2FA4E7") + book(230, 182, 0.9, "#E5484D") + place(110, 236, 0.8, baijiayue({ right: "point", mouth: "open" })) + place(330, 236, 0.8, chentianzhong({ left: "wave", eyes: "happy", mouth: "open" }))),
  "scene-office": svg(office() + place(110, 238, 0.82, wangyixue({ right: "wave", mouth: "open" })) + place(330, 238, 0.82, yangtongle({ left: "front", eyes: "happy", mouth: "open" })) + cup(220, 146, 1) + note(330, 50, 1)),
  "scene-weekend": svg(home() + tv(320, 190, 0.8) + place(140, 230, 0.8, wangyixue({ right: "hold", eyes: "happy", mouth: "open" })) + place(210, 226, 0.7, liuxiaoxue({ left: "up", eyes: "happy", mouth: "open" })) + place(262, 226, 0.62, liuxiaoming({ right: "up", mouth: "open" })) + dog(70, 226, 0.7)),
  intro: svg(classroom() + `<circle cx="318" cy="72" r="16" fill="#FFB25C" opacity=".9"/>` + place(200, 214, 1.0, chentianzhong({ right: "wave", mouth: "open" })) + desk(200, 160, 160) + openBook(170, 156, 1.3) + book(238, 150, 0.9, "#2FA4E7") + sparkle(280, 110, 0.7)),

  // Book's describe-the-pictures and other exercises
  "desk-book": svg(home() + `<rect x="80" y="150" width="240" height="14" rx="4" fill="#C98B5A"/><rect x="96" y="164" width="12" height="60" fill="#A86B3F"/><rect x="292" y="164" width="12" height="60" fill="#A86B3F"/>` + openBook(170, 140, 2.2) + cup(260, 144, 1.4)),
  "kids-tv": svg(home() + tv(320, 196, 0.85) + place(150, 230, 0.72, liuxiaoxue({ eyes: "happy", mouth: "open" })) + place(210, 230, 0.62, liuxiaoming({ mouth: "open" })) + place(80, 230, 0.72, girl3({ eyes: "open" }))),
  "two-dogs": svg(plain("#FFF6E8") + dog(150, 214, 1.4) + dog(290, 214, 1.4, "#FFFFFF", "#2D3142") + tag(140, 70, "1") + tag(282, 70, "2")),
  shop: svg(outdoor({ building: false }) + schoolBuilding(100, 182, 0.7) + shopFront(270, 214, 1.1) + place(200, 230, 0.72, boy2({ right: "point", mouth: "open" }))),
  "cat-table": svg(home() + `<rect x="100" y="150" width="200" height="14" rx="4" fill="#C98B5A"/><rect x="114" y="164" width="12" height="60" fill="#A86B3F"/><rect x="274" y="164" width="12" height="60" fill="#A86B3F"/>` + cat(220, 150, 1.4)),
  supermarket: svg(outdoor({ building: false }) + cinema(120, 200, 0.7) + shopFront(290, 210, 1.05, "#2FA4E7") + cart(290, 226, 0.8)),

  // Sorting: time and place cards
  "icon-mingtian": iconCard(calendar(200, 124, 1.5)),
  "icon-shangwu": iconCard(sunrise(200, 120, 1.5)),
  "icon-wanshang": iconCard(night(200, 120, 1.5)),
  "icon-school": iconCard(schoolBuilding(200, 196, 1.3), "#E9F6FF"),
  "icon-home": iconCard(house(200, 196, 1.5), "#E9F6FF"),
  "icon-cinema": iconCard(cinema(200, 210, 1.1), "#E9F6FF"),
};

const portraits = {
  "avatar-liwen": portrait(liwen({ mouth: "open" }), { bg: "#DDF0FF", scale: 1.2, y: 288 }),
  "avatar-baijiayue": portrait(baijiayue({ eyes: "happy", mouth: "open" }), { bg: "#ECE6FF", scale: 1.2, y: 288 }),
  "avatar-chentianzhong": portrait(chentianzhong({ mouth: "open" }), { bg: "#FFE9D6", scale: 1.2, y: 288 }),
  "avatar-wangyixue": portrait(wangyixue({ mouth: "open" }), { bg: "#FFE3E0", scale: 1.2, y: 288 }),
  "avatar-yangtongle": portrait(yangtongle({ mouth: "open" }), { bg: "#DDF7F2", scale: 1.2, y: 288 }),
};

for (const [name, content] of Object.entries({ ...scenes, ...portraits })) writeFileSync(`${out}${name}.svg`, content);
console.log(`Wrote ${Object.keys(scenes).length + Object.keys(portraits).length} illustrations to lessons/hsk1-09/img/`);
