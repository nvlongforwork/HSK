// Illustrations for HSK 1 Lesson 13 «请给我一杯茶». Run: node scripts/art/hsk1-13.mjs
import { writeFileSync, mkdirSync } from "node:fs";
import { wangyifei, baijiayue, wangyixue, liuming, boy, boy2, girl, girl3 } from "./cast.mjs";
import { svg, place, person, portrait, outdoor, classroom, plain, sparkle, heart, waveLines, arrow, W, H } from "./kit.mjs";

const out = new URL("../../lessons/hsk1-13/img/", import.meta.url).pathname;
mkdirSync(out, { recursive: true });

const INK = "#3A2A22";

/* ---------- Local characters ---------- */
// Café staff: dark uniform with a white collar; a bow tie is drawn on top.
const waitress = (o = {}) => person({ kind: "adult", hair: "bun", hairColor: "#2B1E18", shirt: "#2D3142", collar: "#FFFFFF", skirt: "#2D3142", shoes: "#2D3142", ...o });
const waiter = (o = {}) => person({ kind: "adult", hair: "short", hairColor: "#2B211C", shirt: "#2D3142", collar: "#FFFFFF", pants: "#2D3142", shoes: "#1F1A17", ...o });
const bowtie = (x, y, s) => place(x, y, s, `<path d="M-9 -128 L0 -123 L9 -128 L9 -118 L0 -123 L-9 -118 Z" fill="#E5484D"/>`);
const lady = (o = {}) => person({ kind: "adult", hair: "long", hairColor: "#3B2A22", shirt: "#C2185B", skirt: "#5B2140", shoes: "#5B2140", ...o });
const gentleman = (o = {}) => person({ kind: "adult", hair: "short", hairColor: "#2B211C", shirt: "#3D4B7A", collar: "#FFFFFF", pants: "#2D3142", shoes: "#1F1A17", ...o });
const tie = (x, y, s) => place(x, y, s, `<path d="M-3 -124 L3 -124 L5 -100 L0 -94 L-5 -100 Z" fill="#E5484D"/>`);

/* ---------- Local props ---------- */
const cupTea = (x, y, s = 1) => place(x, y, s, `
  <ellipse cx="0" cy="2" rx="26" ry="6" fill="#E9E2D6"/>
  <path d="M-18 -26 H18 L14 -2 Q0 4 -14 -2 Z" fill="#FFFFFF" stroke="#D9CBB8" stroke-width="2"/>
  <ellipse cx="0" cy="-26" rx="18" ry="5" fill="#B5C96A"/>
  <path d="M18 -20 Q30 -18 26 -8 Q22 -2 15 -6" fill="none" stroke="#D9CBB8" stroke-width="3"/>
  <path d="M-6 -36 q-6 -8 0 -14 q6 -6 0 -14 M6 -36 q-6 -8 0 -14 q6 -6 0 -14" fill="none" stroke="#C9CED6" stroke-width="2.5" stroke-linecap="round"/>
  <path d="M-30 -8 q6 -10 14 -6 q-4 8 -14 6Z" fill="#3FAE6A"/>`);
const glassMilk = (x, y, s = 1) => place(x, y, s, `
  <path d="M-13 -40 H13 L10 0 H-10 Z" fill="#EAF4FF" stroke="#BFD7EA" stroke-width="2"/>
  <path d="M-12 -30 H12 L10 0 H-10 Z" fill="#FFFFFF"/>`);
const glassWater = (x, y, s = 1) => place(x, y, s, `
  <path d="M-13 -40 H13 L10 0 H-10 Z" fill="#EAF4FF" stroke="#BFD7EA" stroke-width="2"/>
  <path d="M-12 -26 H12 L10 0 H-10 Z" fill="#9FD3F5" opacity=".7"/>`);
const plate = (x, y, s = 1, inner = "") => place(x, y, s, `<ellipse cx="0" cy="0" rx="34" ry="9" fill="#FFFFFF" stroke="#D9CBB8" stroke-width="2"/>${inner}`);
const bread = (x, y, s = 1) => place(x, y, s, `
  <path d="M-34 0 Q-36 -26 0 -30 Q36 -26 34 0 Z" fill="#D9984F"/>
  <path d="M-34 0 Q-36 -26 0 -30 Q36 -26 34 0 Z" fill="none" stroke="#B26E2E" stroke-width="2"/>
  <path d="M-16 -22 l8 8 M0 -25 l8 8 M16 -22 l6 7" stroke="#F2C27F" stroke-width="3" stroke-linecap="round"/>`);
const egg = (x, y, s = 1) => place(x, y, s, `<ellipse cx="0" cy="-12" rx="10" ry="13" fill="#FBEFDC" stroke="#E2CDAE" stroke-width="1.5"/>`);
const friedEgg = (x, y, s = 1) => place(x, y, s, `<path d="M-18 -2 Q-22 -12 -10 -14 Q-2 -22 8 -14 Q22 -12 18 -2 Q4 4 -18 -2Z" fill="#FFFFFF" stroke="#EEE" stroke-width="1"/><circle cx="0" cy="-8" r="6" fill="#FFC53D"/>`);
const dumplings = (x, y, s = 1) => place(x, y, s, `<ellipse cx="0" cy="0" rx="46" ry="12" fill="#FFFFFF" stroke="#D9CBB8" stroke-width="2"/>
  ${[[-24, -4], [0, -6], [24, -4], [-12, -14], [12, -14]].map(([dx, dy]) => `<path transform="translate(${dx} ${dy})" d="M-12 2 Q-12 -10 0 -11 Q12 -10 12 2 Q0 6 -12 2Z" fill="#FFF6E8" stroke="#E2CDAE" stroke-width="1.5"/><path transform="translate(${dx} ${dy})" d="M-6 -8 l2 -3 M0 -10 l0 -3 M6 -8 l-2 -3" stroke="#E2CDAE" stroke-width="1.2"/>`).join("")}`);
const halfApple = (x, y, s = 1) => place(x, y, s, `
  <path d="M-30 -20 Q-34 12 0 14 Q34 12 30 -20 Q16 -28 0 -22 Q-16 -28 -30 -20Z" fill="#E5484D"/>
  <path d="M-24 -18 Q-26 6 0 8 Q26 6 24 -18 Q12 -24 0 -19 Q-12 -24 -24 -18Z" fill="#FFF4D6"/>
  <ellipse cx="-5" cy="-8" rx="3" ry="5" fill="#6B3E1E"/><ellipse cx="5" cy="-8" rx="3" ry="5" fill="#6B3E1E"/>
  <path d="M0 -22 Q2 -32 6 -36" stroke="#6B3E1E" stroke-width="3" fill="none" stroke-linecap="round"/>
  <path d="M6 -34 Q18 -40 22 -30 Q12 -28 6 -34Z" fill="#3FAE6A"/>`);
const wholeApple = (x, y, s = 1) => place(x, y, s, `
  <path d="M0 -22 Q-34 -30 -30 0 Q-26 18 0 14 Q26 18 30 0 Q34 -30 0 -22Z" fill="#E5484D"/>
  <path d="M0 -22 Q2 -32 6 -36" stroke="#6B3E1E" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M6 -34 Q18 -40 22 -30 Q12 -28 6 -34Z" fill="#3FAE6A"/>`);
const menu = (x, y, s = 1) => place(x, y, s, `<rect x="-22" y="-30" width="44" height="58" rx="4" fill="#B4232C"/><rect x="-17" y="-24" width="34" height="46" rx="2" fill="#FFF8EC"/>
  ${[-16, -6, 4, 14].map((ly) => `<rect x="-12" y="${ly}" width="16" height="3" rx="1.5" fill="#C9B79C"/><circle cx="10" cy="${ly + 1.5}" r="2.5" fill="#E5484D"/>`).join("")}`);
const tray = (x, y, s = 1, inner = "") => place(x, y, s, `<ellipse cx="0" cy="0" rx="30" ry="6" fill="#C9CED6" stroke="#8D96A3" stroke-width="2"/>${inner}`);
const kettle = (x, y, s = 1) => place(x, y, s, `
  <path d="M-28 -4 Q-32 -46 0 -48 Q32 -46 28 -4 Z" fill="#B8C1CC" stroke="#8D96A3" stroke-width="2"/>
  <path d="M28 -28 L54 -48 L58 -42 L32 -16" fill="#B8C1CC" stroke="#8D96A3" stroke-width="2"/>
  <path d="M-18 -50 Q0 -72 18 -50" fill="none" stroke="#2D3142" stroke-width="5"/>`);
const phone = (x, y, s = 1) => place(x, y, s, `<rect x="-14" y="-26" width="28" height="50" rx="6" fill="#2D3142"/><rect x="-11" y="-20" width="22" height="36" rx="2" fill="#8FD3FF"/>`);
const coin = (x, y, s = 1) => place(x, y, s, `<circle r="9" fill="#FFC53D" stroke="#D48806" stroke-width="2"/><circle r="4" fill="none" stroke="#D48806" stroke-width="1.5"/>`);
const bubble = (x, y, s = 1, inner = "") => place(x, y, s, `<path d="M-30 -24 Q-30 -40 -14 -40 H14 Q30 -40 30 -24 V-8 Q30 8 14 8 H-2 L-14 20 L-10 8 H-14 Q-30 8 -30 -8 Z" fill="#FFFFFF" stroke="#D9CBB8" stroke-width="2"/>${inner}`);
const qmark = (x, y, s = 1, c = "#7C5CFF") => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Arial, sans-serif" font-weight="900" font-size="${34 * s}" fill="${c}">?</text>`;
const repeatArrow = (x, y, s = 1, c = "#22A565") => place(x, y, s, `<path d="M-22 4 A24 24 0 1 1 10 22" fill="none" stroke="${c}" stroke-width="8" stroke-linecap="round"/><path d="M2 12 L18 26 L-2 32 Z" fill="${c}"/>`);
const chair = (x, y, s = 1, c = "#C98B5A") => place(x, y, s, `<rect x="-22" y="-80" width="8" height="80" rx="3" fill="${c}"/><rect x="-22" y="-80" width="40" height="8" rx="3" fill="${c}"/><rect x="-22" y="-40" width="48" height="8" rx="3" fill="${c}"/><rect x="18" y="-40" width="8" height="40" rx="3" fill="${c}"/>`);
// Café table drawn in front of seated people so only their upper body shows.
const table = (x, y, w = 150, cloth = "#FFFFFF") => `<g><rect x="${x - w / 2}" y="${y}" width="${w}" height="12" rx="4" fill="${cloth}" stroke="#E2D6C3" stroke-width="2"/><path d="M${x - w / 2 + 6} ${y + 12} h${w - 12} l-8 30 h${-(w - 28)} z" fill="${cloth}" opacity=".96"/><rect x="${x - 5}" y="${y + 40}" width="10" height="${H - y - 40}" fill="#8B5A2B"/></g>`;
const stall = (x, y, s = 1) => place(x, y, s, `<rect x="-80" y="-60" width="160" height="60" fill="#C98B5A"/><rect x="-80" y="-66" width="160" height="10" rx="3" fill="#A86B3F"/>
  <path d="M-92 -150 H92 L80 -122 H-80 Z" fill="#E5484D"/><path d="M-92 -150 H92" stroke="#fff" stroke-width="0"/>
  ${[-60, -20, 20, 60].map((cx, i) => `<path d="M${cx - 20} -122 Q${cx} -108 ${cx + 20} -122" fill="${i % 2 ? "#fff" : "#E5484D"}"/>`).join("")}
  <rect x="-84" y="-122" width="6" height="62" fill="#A86B3F"/><rect x="78" y="-122" width="6" height="62" fill="#A86B3F"/>`);

/* ---------- Backgrounds ---------- */
function cafe() {
  return `<rect width="${W}" height="${H}" fill="#FFF1E0"/>
  <rect y="168" width="${W}" height="${H - 168}" fill="#D9B48A"/>
  <g stroke="#C79C6E" stroke-width="2" opacity=".6">${[40, 120, 200, 280, 360].map((x) => `<line x1="${x}" y1="168" x2="${x - 24}" y2="${H}"/>`).join("")}</g>
  <rect x="24" y="30" width="110" height="78" rx="6" fill="#3B2A22"/><rect x="30" y="36" width="98" height="66" rx="3" fill="#4E3A2E"/>
  <g fill="#FFE8C7">${[50, 66, 82].map((y) => `<rect x="40" y="${y - 4}" width="44" height="4" rx="2"/><circle cx="110" cy="${y - 2}" r="3"/>`).join("")}</g>
  <path d="M60 20 Q60 10 70 10" stroke="#3B2A22" stroke-width="2" fill="none"/>
  <rect x="270" y="30" width="100" height="84" rx="5" fill="#FFFFFF"/><rect x="276" y="36" width="88" height="72" rx="3" fill="#BFE6FF"/>
  <line x1="320" y1="36" x2="320" y2="108" stroke="#fff" stroke-width="4"/>
  ${[170, 210, 250].map((x) => `<line x1="${x}" y1="0" x2="${x}" y2="26" stroke="#8B5A2B" stroke-width="2"/><path d="M${x - 10} 36 Q${x} 18 ${x + 10} 36Z" fill="#FFC53D"/>`).join("")}
  <g transform="translate(372 150)"><rect x="-12" y="0" width="24" height="18" rx="4" fill="#E38B5A"/><path d="M0 0 C-14 -18 -16 -32 -6 -38 C0 -24 2 -16 0 0 C2 -20 8 -30 16 -34 C16 -18 10 -10 0 0Z" fill="#3FAE6A"/></g>`;
}
function restaurantBg() {
  return `<rect width="${W}" height="${H}" fill="#FDEBD8"/>
  <rect y="164" width="${W}" height="${H - 164}" fill="#C98B5A"/>
  <rect y="0" width="${W}" height="16" fill="#B4232C"/>
  ${[60, 200, 340].map((x) => `<line x1="${x}" y1="16" x2="${x}" y2="34" stroke="#8B5A2B" stroke-width="2"/><ellipse cx="${x}" cy="50" rx="13" ry="17" fill="#E5484D"/><rect x="${x - 4}" y="32" width="8" height="4" fill="#FFC53D"/><rect x="${x - 2}" y="66" width="4" height="10" fill="#FFC53D"/>`).join("")}
  <rect x="240" y="74" width="120" height="70" rx="4" fill="#FFF8EC" stroke="#B4232C" stroke-width="3"/>
  <g fill="#C9B79C">${[90, 104, 118, 132].map((y) => `<rect x="256" y="${y - 2}" width="60" height="4" rx="2"/><circle cx="338" cy="${y}" r="3" fill="#E5484D"/>`).join("")}</g>`;
}

/* ---------- Pictures ---------- */
const seated = (fig, x, y, s) => place(x, y, s, fig); // drawn before the table that hides the legs

const scenes = {
  // Word pictures
  keyi: svg(classroom() +
    place(120, 236, 0.86, wangyifei({ right: "down", left: "palm", eyes: "happy", mouth: "open" })) +
    place(280, 230, 0.86, baijiayue({ right: "up", mouth: "open" })) +
    `<g transform="translate(160 64)"><circle r="18" fill="#22A565"/><path d="M-8 0 L-2 7 L9 -6" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`),

  zai: svg(plain("#EEF7FF") +
    place(150, 226, 1.0, girl({ right: "up", mouth: "open" })) + repeatArrow(272, 110, 1.6) +
    `<g transform="translate(272 118)"><circle r="16" fill="#FFFFFF" stroke="#22A565" stroke-width="3"/><text y="7" text-anchor="middle" font-family="Arial, sans-serif" font-weight="900" font-size="20" fill="#22A565">+1</text></g>`),

  wenti: svg(plain("#F3EEFF") +
    place(170, 226, 1.05, boy2({ right: "palm", mouth: "open" })) + bubble(282, 92, 1.5, qmark(0, -6, 1.1)) + sparkle(330, 150, 0.7, "#7C5CFF")),

  mai: svg(plain("#FFF6E8") + stall(150, 214, 1.0) +
    place(150, 172, 0.62, waiter({ right: "hold", left: "down", shirt: "#E5484D", collar: "#FFFFFF", mouth: "open" })) +
    phone(126, 160, 0.8) + phone(176, 160, 0.8) +
    place(318, 226, 0.95, girl3({ left: "hold", mouth: "open" })) + coin(300, 148, 1.1) + coin(286, 136, 0.9) + arrow(210, 120, 56, "#22A565")),

  dadianhua: svg(plain("#EAF4FF") +
    place(200, 236, 1.0, baijiayue({ right: "up", left: "down", mouth: "open" })) +
    place(200, 236, 1.0, `<rect x="26" y="-180" width="12" height="24" rx="3" fill="#2D3142" transform="rotate(12 31 -163)"/>`) +
    waveLines(252, 66, 1, "#2FA4E7") + `<g fill="#2FA4E7">${[0, 1, 2].map((i) => `<circle cx="${290 + i * 14}" cy="60" r="4"/>`).join("")}</g>`),

  yixia: svg(cafe() +
    place(170, 236, 0.92, wangyixue({ left: "hold", right: "hold", mouth: "smile" })) + menu(165, 150, 1.1) +
    `<g transform="translate(286 92)"><circle r="30" fill="#FFFFFF" stroke="#2FA4E7" stroke-width="4"/><path d="M0 -20 V0 L12 8" stroke="#2D3142" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M-30 -36 A44 44 0 0 1 24 -40" fill="none" stroke="#FFC53D" stroke-width="5" stroke-linecap="round"/></g>`),

  fuwuyuan: svg(cafe() +
    place(170, 236, 0.95, waitress({ right: "palm", left: "down", mouth: "open" })) + bowtie(170, 236, 0.95) +
    tray(244, 104, 0.9, cupTea(-10, -2, 0.6) + glassMilk(14, -2, 0.6))),

  nushi: svg(plain("#FFEFF5") +
    place(200, 236, 1.0, lady({ left: "down", right: "hip", eyes: "happy", mouth: "smile" })) +
    place(200, 236, 1.0, `<circle cx="0" cy="-114" r="5" fill="#FFC53D"/><circle cx="-12" cy="-118" r="3" fill="#FFFFFF"/><circle cx="12" cy="-118" r="3" fill="#FFFFFF"/>`) + sparkle(262, 80, 0.9, "#FF8FB1")),

  qing: svg(cafe() +
    chair(300, 214, 1.0) +
    place(170, 236, 0.95, waiter({ right: "point", left: "down", eyes: "happy", mouth: "open" })) + bowtie(170, 236, 0.95) + sparkle(260, 100, 0.8)),

  zuo: svg(plain("#FFF4E2") +
    `<rect x="150" y="150" width="100" height="10" rx="4" fill="#C98B5A"/><rect x="156" y="160" width="8" height="56" fill="#A86B3F"/><rect x="236" y="160" width="8" height="56" fill="#A86B3F"/><rect x="232" y="70" width="12" height="90" rx="4" fill="#C98B5A"/>` +
    place(200, 196, 0.9, boy({ left: "front", right: "front", eyes: "happy", mouth: "open", pants: "#3D4B7A" })) +
    `<rect x="150" y="150" width="100" height="10" rx="4" fill="#C98B5A"/>` + sparkle(110, 80, 0.8)),

  gei: svg(plain("#FFF6E8") +
    place(120, 230, 1.0, girl3({ right: "point", mouth: "open" })) +
    place(290, 230, 1.0, boy({ left: "point", eyes: "happy", mouth: "open" })) +
    `<g transform="translate(205 140) rotate(-8)"><rect x="-22" y="-14" width="44" height="28" rx="3" fill="#2FA4E7"/><rect x="-22" y="-14" width="8" height="28" fill="#1F6FA8"/></g>` + arrow(178, 108, 52, "#22A565")),

  bei: svg(plain("#EEF7FF") +
    cupTea(130, 190, 1.6) + glassWater(220, 190, 1.6) + glassMilk(300, 190, 1.6)),

  yao: svg(restaurantBg() +
    seated(liuming({ right: "point", left: "front", mouth: "open" }), 150, 254, 0.9) + table(170, 186, 200) +
    menu(96, 196, 0.7) + place(300, 236, 0.86, waiter({ left: "hold", right: "down" })) + bowtie(300, 236, 0.86)),

  zaofan: svg(`<defs><linearGradient id="m" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFD9A0"/><stop offset="1" stroke-opacity="0" stop-color="#FFF5E6"/></linearGradient></defs><rect width="${W}" height="${H}" fill="url(#m)"/>` +
    `<circle cx="330" cy="70" r="30" fill="#FFB25C"/>${[0, 45, 90, 135, 180, 225, 270, 315].map((a) => `<line x1="${330 + Math.cos(a * Math.PI / 180) * 38}" y1="${70 + Math.sin(a * Math.PI / 180) * 38}" x2="${330 + Math.cos(a * Math.PI / 180) * 50}" y2="${70 + Math.sin(a * Math.PI / 180) * 50}" stroke="#FFB25C" stroke-width="5" stroke-linecap="round"/>`).join("")}` +
    `<rect y="176" width="${W}" height="${H - 176}" fill="#E9C9A0"/>` +
    plate(150, 186, 1.6, bread(-6, -2, 0.55) + friedEgg(12, -4, 0.7)) + glassMilk(250, 186, 1.5) + egg(300, 186, 1.2)),

  zhege: svg(plain("#FFF6E8") +
    place(150, 230, 1.0, girl({ right: "point", mouth: "open" })) +
    `<rect x="210" y="150" width="140" height="10" rx="4" fill="#C98B5A"/>` + wholeApple(226, 148, 0.8) + bread(310, 148, 0.8) +
    `<circle cx="226" cy="128" r="30" fill="none" stroke="#E5484D" stroke-width="4" stroke-dasharray="7 5"/>`),

  mianbao: svg(plain("#FFF4E2") + bread(200, 170, 2.6) + sparkle(110, 70, 0.9) + sparkle(300, 70, 0.7, "#FF8FB1")),

  jidan: svg(plain("#FFF8EC") +
    `<ellipse cx="200" cy="184" rx="100" ry="18" fill="#C98B5A"/><path d="M110 176 Q200 214 290 176" fill="#A86B3F"/>` +
    egg(150, 180, 2.0) + egg(200, 176, 2.1) + egg(250, 180, 2.0) + friedEgg(320, 110, 1.6)),

  xiansheng: svg(plain("#EEF2FF") +
    place(200, 236, 1.0, gentleman({ right: "wave", mouth: "open" })) + tie(200, 236, 1.0) + waveLines(240, 74, 1, "#2FA4E7")),

  yiban: svg(plain("#FFF6E8") + wholeApple(120, 150, 2.0) + arrow(178, 140, 56) + halfApple(300, 150, 2.0)),

  cha: svg(cafe() + `<rect x="120" y="170" width="160" height="10" rx="4" fill="#8B5A2B"/>` + cupTea(200, 170, 2.4)),

  // Extra pictures for exercises
  shuo: svg(plain("#FFF6E8") +
    place(120, 230, 1.0, girl3({ right: "palm", mouth: "open" })) + place(290, 230, 1.0, boy({ left: "palm", mouth: "open" })) +
    bubble(170, 86, 0.9, `<g fill="#2FA4E7">${[-12, 0, 12].map((x) => `<circle cx="${x}" cy="-16" r="4"/>`).join("")}</g>`) +
    bubble(250, 76, 0.9, `<g fill="#22A565">${[-12, 0, 12].map((x) => `<circle cx="${x}" cy="-16" r="4"/>`).join("")}</g>`)),
  shui: svg(plain("#EEF7FF") + glassWater(200, 200, 3.0) + sparkle(270, 80, 0.8, "#2FA4E7")),
  niunai: svg(plain("#EEF7FF") + glassMilk(200, 200, 3.0) + sparkle(270, 80, 0.8)),
  jiaozi: svg(restaurantBg() + `<rect x="80" y="170" width="240" height="12" rx="4" fill="#FFFFFF" stroke="#E2D6C3" stroke-width="2"/>` + dumplings(200, 168, 2.4)),
  reshui: svg(plain("#E7EEF5") + kettle(160, 120, 1.5) +
    `<path d="M244 68 Q252 110 252 150" stroke="#9FD3F5" stroke-width="6" fill="none" stroke-linecap="round"/>` +
    place(258, 200, 1.6, `<path d="M-18 -30 H18 L14 0 H-14 Z" fill="#FFFFFF" stroke="#D9CBB8" stroke-width="2"/><path d="M18 -22 Q28 -20 24 -10 Q20 -4 15 -8" fill="none" stroke="#D9CBB8" stroke-width="3"/>`) +
    `<path d="M248 120 q-6 -8 0 -14 M262 118 q-6 -8 0 -14" stroke="#C9CED6" stroke-width="3" fill="none"/>`),
  zuozher: svg(classroom() +
    seated(girl3({ left: "front", right: "front", eyes: "happy" }), 130, 230, 0.86) + `<rect x="70" y="170" width="120" height="12" rx="4" fill="#C98B5A"/><rect x="80" y="182" width="100" height="40" fill="#B57A4C"/>` +
    place(290, 230, 0.9, boy2({ left: "palm", mouth: "open" })) + qmark(250, 80, 1.1, "#2FA4E7")),

  // Scenes and intro
  intro: svg(cafe() +
    seated(wangyixue({ right: "hold", left: "front", eyes: "happy", mouth: "open" }), 130, 250, 0.88) + table(160, 178, 190) +
    cupTea(196, 178, 1.0) + glassMilk(232, 178, 0.9) +
    place(312, 236, 0.86, waitress({ left: "palm", mouth: "open" })) + bowtie(312, 236, 0.86)),
  "scene-t1": svg(classroom() +
    place(140, 236, 0.86, baijiayue({ right: "palm", mouth: "open" })) +
    place(270, 236, 0.86, wangyifei({ left: "book", right: "book", props: [["books", 1]], bookColor: "#22A565", eyes: "happy", mouth: "open" })) +
    bubble(200, 72, 0.9, qmark(0, -6, 0.9))),
  "scene-t2": svg(cafe() +
    seated(wangyixue({ left: "hold", right: "hold", mouth: "open" }), 140, 250, 0.88) + table(160, 178, 170) +
    menu(140, 196, 0.6) + glassMilk(200, 178, 0.8) + plate(98, 182, 0.7, bread(-4, -2, 0.45) + friedEgg(10, -3, 0.5)) +
    place(310, 236, 0.86, waitress({ left: "palm", mouth: "open" })) + bowtie(310, 236, 0.86)),
  "scene-t3": svg(restaurantBg() +
    seated(liuming({ right: "palm", left: "front", mouth: "open" }), 130, 250, 0.88) + table(150, 178, 190) +
    dumplings(160, 176, 0.9) + cupTea(218, 178, 0.7) +
    place(300, 236, 0.86, waiter({ left: "palm", mouth: "open" })) + bowtie(300, 236, 0.86)),
};

const portraits = {
  "avatar-baijiayue": portrait(baijiayue({ mouth: "open" }), { bg: "#EFE8FF", scale: 1.2, y: 288 }),
  "avatar-wangyifei": portrait(wangyifei({ mouth: "open" }), { bg: "#FFE3E0", scale: 1.2, y: 288 }),
  "avatar-wangyixue": portrait(wangyixue({ mouth: "open" }), { bg: "#FFE8E8", scale: 1.2, y: 288 }),
  "avatar-liuming": portrait(liuming({ mouth: "open" }), { bg: "#E3F8EC", scale: 1.2, y: 288 }),
  "avatar-waitress": portrait(waitress({ mouth: "open" }) + bowtie(0, 0, 1), { bg: "#FFF1C9", scale: 1.2, y: 288 }),
  "avatar-waiter": portrait(waiter({ mouth: "open" }) + bowtie(0, 0, 1), { bg: "#E3F4FF", scale: 1.2, y: 288 }),
};

for (const [name, content] of Object.entries({ ...scenes, ...portraits })) writeFileSync(`${out}${name}.svg`, content);
console.log(`Wrote ${Object.keys(scenes).length + Object.keys(portraits).length} illustrations to lessons/hsk1-13/img/`);
