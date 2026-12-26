// Illustrations for HSK 1 Lesson 6 «你的手机号是多少？». Run: node scripts/art/hsk1-06.mjs
import { writeFileSync, mkdirSync } from "node:fs";
import { liwen, baijiayue, chentianzhong, wangyixue, liuming, liuxiaoxue, liuxiaoming, boy, boy2, girl, girl2, girl3 } from "./cast.mjs";
import { svg, place, portrait, outdoor, classroom, office, plain, sparkle, heart, waveLines, arrow, desk } from "./kit.mjs";

const out = new URL("../../lessons/hsk1-06/img/", import.meta.url).pathname;
mkdirSync(out, { recursive: true });

/* ---------- Local props and backgrounds ---------- */
const phone = (x, y, s = 1, screen = "#8FD3FF") =>
  `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-11" y="-19" width="22" height="38" rx="5" fill="#2D3142"/><rect x="-8.5" y="-15" width="17" height="28" rx="2" fill="${screen}"/><circle cx="0" cy="16" r="1.6" fill="#9AA4B2"/></g>`;
const bigPhone = (x, y, s = 1) =>
  `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-38" y="-66" width="76" height="132" rx="14" fill="#2D3142"/><rect x="-32" y="-56" width="64" height="104" rx="6" fill="#DFF3FF"/>` +
  [0, 1, 2].map((r) => [0, 1, 2].map((c) => `<circle cx="${-18 + c * 18}" cy="${-30 + r * 20}" r="7" fill="#fff" stroke="#9FC9E8" stroke-width="1.5"/>`).join("")).join("") +
  `<rect x="-18" y="32" width="36" height="10" rx="5" fill="#22A565"/><rect x="-10" y="-62" width="20" height="3" rx="1.5" fill="#555B6E"/></g>`;
const deskPhone = (x, y, s = 1) =>
  `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-40 20 L-30 -8 H30 L40 20 Z" fill="#E5484D"/><rect x="-40" y="18" width="80" height="10" rx="4" fill="#B4232C"/>` +
  `<path d="M-44 -14 Q-46 -30 -30 -30 H30 Q46 -30 44 -14 L34 -10 Q30 -20 20 -20 H-20 Q-30 -20 -34 -10 Z" fill="#B4232C"/>` +
  `<circle cx="0" cy="6" r="11" fill="#FFF1DC"/>${[0, 60, 120, 180, 240, 300].map((a) => `<circle cx="${(Math.cos((a * Math.PI) / 180) * 7).toFixed(1)}" cy="${(6 + Math.sin((a * Math.PI) / 180) * 7).toFixed(1)}" r="1.8" fill="#B4232C"/>`).join("")}</g>`;
const bottle = (x, y, s = 1) =>
  `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-9 -30 H9 V-22 Q16 -14 16 -2 V34 Q16 40 10 40 H-10 Q-16 40 -16 34 V-2 Q-16 -14 -9 -22 Z" fill="#FFFFFF" stroke="#BFD9EA" stroke-width="2"/><rect x="-10" y="-36" width="20" height="8" rx="2" fill="#2FA4E7"/><rect x="-16" y="6" width="32" height="16" fill="#2FA4E7" opacity=".85"/><path d="M-8 14 q8 -8 16 0" stroke="#fff" stroke-width="2" fill="none"/></g>`;
const glass = (x, y, s = 1) =>
  `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-12 -18 H12 L9 20 H-9 Z" fill="#F7FBFF" stroke="#BFD9EA" stroke-width="2"/><path d="M-11 -8 H11 L9 20 H-9 Z" fill="#FFFFFF"/></g>`;
const riceBowl = (x, y, s = 1) =>
  `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="-6" rx="30" ry="16" fill="#FFFFFF"/>${[[-14, -10], [-4, -16], [8, -12], [16, -6], [-20, -4], [2, -6]].map(([a, b]) => `<ellipse cx="${a}" cy="${b}" rx="4" ry="2.4" fill="#F1ECE2"/>`).join("")}<path d="M-32 -4 Q-30 22 0 24 Q30 22 32 -4 Z" fill="#2FA4E7"/><path d="M-28 6 Q0 14 28 6" stroke="#fff" stroke-width="2.5" fill="none"/><rect x="-10" y="22" width="20" height="5" rx="2" fill="#1F7DB8"/>` +
  `<line x1="18" y1="-30" x2="46" y2="10" stroke="#8B5A2B" stroke-width="3" stroke-linecap="round"/><line x1="24" y1="-32" x2="50" y2="6" stroke="#8B5A2B" stroke-width="3" stroke-linecap="round"/></g>`;
const bun = (x, y, s = 1) =>
  `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-22 8 Q-24 -16 0 -20 Q24 -16 22 8 Z" fill="#FFFDF7" stroke="#E7DCC9" stroke-width="1.6"/>${[-10, -4, 2, 8].map((a) => `<path d="M${a} -18 Q${a + 2} -8 ${a * 1.8} 4" stroke="#E7DCC9" stroke-width="1.4" fill="none"/>`).join("")}<circle cx="0" cy="-19" r="2.5" fill="#E7DCC9"/></g>`;
const steamer = (x, y, s = 1) =>
  `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="18" rx="62" ry="12" fill="#C98B5A"/><rect x="-62" y="2" width="124" height="16" fill="#D9A46F"/><ellipse cx="0" cy="2" rx="62" ry="12" fill="#E8C08F"/>${bun(-28, 4, 1)}${bun(24, 4, 1)}${bun(-2, -6, 1.05)}` +
  `<g stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" opacity=".9"><path d="M-30 -30 q-6 -8 0 -16 q6 -8 0 -16"/><path d="M0 -40 q-6 -8 0 -16 q6 -8 0 -16"/><path d="M28 -30 q-6 -8 0 -16 q6 -8 0 -16"/></g></g>`;
const taxi = (x, y, s = 1, driver = true) =>
  `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-70 4 Q-68 -12 -50 -14 L-34 -38 Q-28 -44 -18 -44 H22 Q32 -44 38 -38 L54 -14 Q70 -12 72 4 V18 H-70 Z" fill="#FFC53D"/>` +
  `<path d="M-28 -16 L-18 -36 H-2 V-16 Z" fill="#BFE6FF"/><path d="M4 -16 V-36 H20 Q26 -36 30 -30 L40 -16 Z" fill="#BFE6FF"/>${driver ? `<circle cx="-12" cy="-26" r="6" fill="#FFDCC4"/><path d="M-18 -28 q6 -9 12 0" fill="#2B211C"/>` : ""}` +
  `<rect x="-14" y="-56" width="30" height="12" rx="3" fill="#2D3142"/><rect x="-10" y="-53" width="22" height="6" rx="2" fill="#FFF1A8"/><rect x="-70" y="-2" width="142" height="6" fill="#2D3142" opacity=".85"/>` +
  `<circle cx="-40" cy="18" r="13" fill="#2D3142"/><circle cx="-40" cy="18" r="5" fill="#C9D1DB"/><circle cx="44" cy="18" r="13" fill="#2D3142"/><circle cx="44" cy="18" r="5" fill="#C9D1DB"/><rect x="62" y="-2" width="10" height="6" rx="2" fill="#FF8C8C"/><rect x="-72" y="-2" width="8" height="6" rx="2" fill="#FFF1A8"/></g>`;
const shelf = (x, y, w = 120) => {
  const colors = ["#E5484D", "#2FA4E7", "#FFC53D", "#22A565", "#7C5CFF", "#F2781F"];
  let items = "";
  for (let r = 0; r < 3; r++) for (let i = 0; i < Math.floor(w / 16); i++) items += `<rect x="${x + 4 + i * 16}" y="${y + 6 + r * 34}" width="12" height="${18 + ((i + r) % 3) * 4}" rx="2" fill="${colors[(i + r * 2) % colors.length]}"/>`;
  return `<g><rect x="${x}" y="${y}" width="${w}" height="104" fill="#E9EEF3"/>${[0, 1, 2, 3].map((r) => `<rect x="${x}" y="${y + 28 + r * 34 - 2}" width="${w}" height="5" fill="#B7C3CF"/>`).join("")}${items}</g>`;
};
const supermarketBg = () => `<rect width="400" height="240" fill="#F3F7FB"/><rect y="180" width="400" height="60" fill="#DDE5EC"/>${shelf(10, 70, 150)}${shelf(240, 70, 150)}<rect x="0" y="0" width="400" height="40" fill="#E5484D"/><g fill="#fff">${[40, 120, 200, 280, 360].map((x) => `<rect x="${x - 14}" y="14" width="28" height="12" rx="6"/>`).join("")}</g>`;
const cart = (x, y, s = 1) =>
  `<g transform="translate(${x} ${y}) scale(${s})" fill="none" stroke="#3B82F6" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><path d="M-50 -40 H-38 L-28 10 H34 L44 -26 H-34"/>` +
  `<path d="M-30 -14 H40 M-26 -2 H36"/><circle cx="-20" cy="22" r="6" fill="#2D3142" stroke="none"/><circle cx="28" cy="22" r="6" fill="#2D3142" stroke="none"/></g>`;
const homeBg = () => `<rect width="400" height="240" fill="#FFF3E4"/><rect y="176" width="400" height="64" fill="#E7BE91"/><rect x="250" y="34" width="110" height="84" rx="6" fill="#fff"/><rect x="256" y="40" width="98" height="72" rx="3" fill="#BFE6FF"/><line x1="305" y1="40" x2="305" y2="112" stroke="#fff" stroke-width="4"/>` +
  `<rect x="20" y="40" width="70" height="56" rx="4" fill="#F7DDB8" stroke="#E0BE8E" stroke-width="3"/><circle cx="55" cy="68" r="14" fill="#FFC1D2"/><rect x="20" y="130" width="150" height="50" rx="14" fill="#7C5CFF" opacity=".75"/><rect x="14" y="118" width="20" height="62" rx="8" fill="#6A4BE0" opacity=".8"/><rect x="156" y="118" width="20" height="62" rx="8" fill="#6A4BE0" opacity=".8"/>`;
const eveningRoom = () => `<rect width="400" height="240" fill="#FFE9D2"/><rect y="176" width="400" height="64" fill="#D9A672"/><rect x="40" y="28" width="96" height="74" rx="6" fill="#fff"/><rect x="46" y="34" width="84" height="62" rx="3" fill="#2F3A66"/><circle cx="104" cy="54" r="11" fill="#FFE27A"/><circle cx="99" cy="51" r="10" fill="#2F3A66"/>${[[62, 46], [72, 76], [118, 82]].map(([a, b]) => `<circle cx="${a}" cy="${b}" r="2" fill="#fff"/>`).join("")}<path d="M300 20 V40" stroke="#8B5A2B" stroke-width="2"/><path d="M280 60 Q300 30 320 60 Z" fill="#FFC53D"/><ellipse cx="300" cy="62" rx="26" ry="5" fill="#FFE27A" opacity=".7"/>`;
const table = (x, y, w = 220) => `<g><ellipse cx="${x}" cy="${y}" rx="${w / 2}" ry="22" fill="#B97A4A"/><ellipse cx="${x}" cy="${y - 4}" rx="${w / 2}" ry="20" fill="#D9A46F"/><rect x="${x - 8}" y="${y + 14}" width="16" height="44" fill="#9A6B47"/></g>`;
const restaurant = (x, y, s = 1) =>
  `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-90" y="-60" width="180" height="100" fill="#FFF1DC"/><path d="M-104 -56 L0 -100 L104 -56 Z" fill="#B4232C"/><path d="M-110 -56 H110" stroke="#8B1A22" stroke-width="6" stroke-linecap="round"/>` +
  `<rect x="-60" y="-50" width="120" height="22" rx="4" fill="#B4232C"/>${[-36, -12, 12, 36].map((cx) => `<circle cx="${cx}" cy="-39" r="6" fill="#FFC53D"/>`).join("")}` +
  `<rect x="-22" y="-6" width="44" height="46" rx="3" fill="#8B5A2B"/><rect x="-76" y="-10" width="38" height="28" rx="3" fill="#BFE6FF"/><rect x="38" y="-10" width="38" height="28" rx="3" fill="#BFE6FF"/>` +
  [-100, 100].map((lx) => `<g><line x1="${lx}" y1="-56" x2="${lx}" y2="-44" stroke="#8B1A22" stroke-width="2"/><ellipse cx="${lx}" cy="-34" rx="9" ry="12" fill="#E5484D"/><rect x="${lx - 4}" y="-48" width="8" height="4" fill="#FFC53D"/><rect x="${lx - 4}" y="-23" width="8" height="4" fill="#FFC53D"/></g>`).join("") + `</g>`;
const calendar = (x, y, s = 1, big = "", accent = "#E5484D") =>
  `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-34" y="-36" width="68" height="72" rx="8" fill="#fff" stroke="#E0CDB4" stroke-width="2"/><rect x="-34" y="-36" width="68" height="20" rx="8" fill="${accent}"/><rect x="-34" y="-24" width="68" height="8" fill="${accent}"/>` +
  `<circle cx="-18" cy="-36" r="4" fill="#9AA4B2"/><circle cx="18" cy="-36" r="4" fill="#9AA4B2"/>${big}</g>`;
const thought = (x, y, inner, r = 34) =>
  `<g><circle cx="${x - r * 0.9}" cy="${y + r * 1.25}" r="5" fill="#fff" stroke="#E0CDB4" stroke-width="2"/><circle cx="${x - r * 0.55}" cy="${y + r * 0.95}" r="8" fill="#fff" stroke="#E0CDB4" stroke-width="2"/><ellipse cx="${x}" cy="${y}" rx="${r * 1.25}" ry="${r}" fill="#fff" stroke="#E0CDB4" stroke-width="2"/>${inner}</g>`;
const qmark = (x, y, s = 1, color = "#2FA4E7") => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Arial, sans-serif" font-weight="900" font-size="${34 * s}" fill="${color}">?</text>`;
const pin = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 26 C-18 4 -18 -18 0 -18 C18 -18 18 4 0 26Z" fill="#E5484D"/><circle cx="0" cy="-4" r="7" fill="#fff"/></g>`;
const bag = (x, y, s = 1) =>
  `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-16 -22 Q-16 -38 0 -38 Q16 -38 16 -22" stroke="#B4232C" stroke-width="4" fill="none"/><path d="M-30 -24 H30 L26 34 H-26 Z" fill="#F28C8C"/>` +
  `${bottle(-10, -38, 0.45)}<rect x="2" y="-46" width="16" height="22" rx="3" fill="#FFC53D"/><circle cx="20" cy="-30" r="8" fill="#E5484D"/><path d="M20 -38 q3 -6 7 -6" stroke="#22A565" stroke-width="2" fill="none"/><path d="M-30 -24 H30 L26 34 H-26 Z" fill="#F28C8C"/><circle cx="0" cy="6" r="9" fill="#fff" opacity=".6"/></g>`;
const apple = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 -10 C-14 -18 -22 -4 -18 8 C-14 20 -4 20 0 16 C4 20 14 20 18 8 C22 -4 14 -18 0 -10Z" fill="#E5484D"/><path d="M0 -10 q1 -8 6 -12" stroke="#7A4A2A" stroke-width="2.5" fill="none"/><path d="M3 -16 q8 -6 12 0 q-8 4 -12 0Z" fill="#22A565"/></g>`;
const digits = (x, y, text, size = 22, color = "#2D3142") => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Arial, sans-serif" font-weight="800" font-size="${size}" fill="${color}">${text}</text>`;
const road = () => `<rect y="186" width="400" height="54" fill="#8E97A6"/>${[30, 110, 190, 270, 350].map((x) => `<rect x="${x}" y="210" width="40" height="6" rx="3" fill="#fff"/>`).join("")}`;

const scenes = {
  /* Vocabulary */
  shouji: svg(plain("#EAF6FF") + `<circle cx="200" cy="120" r="88" fill="#D7EEFF"/>` + bigPhone(200, 122, 1.1) + sparkle(270, 60, 1, "#2FA4E7") + sparkle(132, 76, 0.7)),
  dianhua: svg(office() + `<rect x="150" y="150" width="140" height="10" fill="#C98B5A"/>` + deskPhone(222, 134, 1) + place(110, 238, 0.86, liwen({ right: "palm", mouth: "open" })) + waveLines(252, 92, 1, "#E5484D") + waveLines(196, 92, -1, "#E5484D")),
  hao: svg(plain("#FFF6E8") + `<rect x="70" y="56" width="260" height="96" rx="18" fill="#fff" stroke="#E0CDB4" stroke-width="3"/>` + digits(214, 116, "135 5272 1160", 32, "#E5484D") + phone(46, 104, 1.3) + `<rect x="120" y="170" width="160" height="34" rx="17" fill="#22A565"/>` + digits(200, 194, "1 2 3", 20, "#fff")),
  mingtian: svg(plain("#FFF6E8") + calendar(130, 120, 1.35, digits(0, 22, "3", 34, "#9AA4B2")) + arrow(186, 120, 50, "#FFC53D") + calendar(290, 120, 1.55, digits(0, 22, "4", 38, "#E5484D")) + sparkle(338, 58, 0.9)),
  qu: svg(outdoor() + place(120, 224, 1, boy2({ left: "wave", right: "down", backpack: "#2FA4E7", mouth: "open" })) + arrow(170, 150, 90, "#E5484D") + pin(325, 92, 1.1)),
  nar: svg(outdoor({ building: false }) + place(200, 226, 1.1, girl3({ left: "hip", right: "palm" })) + qmark(262, 74, 1.2) + qmark(140, 84, 0.8, "#E5484D") + pin(320, 150, 0.8) + pin(90, 160, 0.6)),
  xiang: svg(outdoor({ building: false }) + place(140, 226, 1.05, girl({ left: "front", right: "front", eyes: "happy" })) + thought(285, 82, bottle(270, 84, 0.7) + bun(305, 92, 1.1), 40)),
  chaoshi: svg(supermarketBg() + cart(205, 186, 1.15) + bag(310, 188, 0.9)),
  mai: svg(supermarketBg() + `<rect x="220" y="140" width="150" height="46" rx="6" fill="#C98B5A"/><rect x="300" y="110" width="44" height="30" rx="4" fill="#3B4252"/><rect x="304" y="114" width="36" height="16" rx="2" fill="#8FD3FF"/>` + place(150, 232, 0.9, liwen({ left: "down", right: "point", mouth: "open" })) + bag(250, 130, 0.7) + `<rect x="196" y="120" width="26" height="16" rx="3" fill="#22A565"/>`),
  dongxi: svg(plain("#FFF6E8") + bag(200, 140, 1.7) + apple(310, 180, 1) + bottle(92, 168, 0.8)),
  xie: svg(plain("#FFF6E8") + `<rect x="40" y="60" width="130" height="130" rx="18" fill="#fff" stroke="#E0CDB4" stroke-width="2"/><rect x="230" y="60" width="130" height="130" rx="18" fill="#fff" stroke="#FFC53D" stroke-width="4"/>` + apple(105, 128, 1.3) + [[265, 110], [300, 98], [335, 112], [280, 148], [320, 150]].map(([a, b]) => apple(a, b, 1)).join("") + arrow(178, 125, 46, "#FFC53D")),
  niunai: svg(plain("#EAF6FF") + `<ellipse cx="200" cy="196" rx="150" ry="14" fill="#C8E3F5"/>` + bottle(160, 140, 1.6) + glass(260, 168, 1.6) + sparkle(300, 80, 0.9, "#2FA4E7")),
  chi: svg(homeBg() + table(200, 196, 240) + place(200, 214, 1.0, liuxiaoming({ left: "front", right: "front", eyes: "happy", mouth: "open" })) + riceBowl(200, 176, 0.9)),
  wanfan: svg(eveningRoom() + table(200, 200, 280) + place(120, 206, 0.62, liuming({ mouth: "open" })) + place(280, 206, 0.62, wangyixue({ eyes: "happy" })) + place(200, 212, 0.7, liuxiaoxue({ eyes: "happy", mouth: "open" })) + riceBowl(150, 186, 0.6) + riceBowl(250, 186, 0.6) + `<ellipse cx="200" cy="192" rx="26" ry="9" fill="#fff"/><ellipse cx="200" cy="188" rx="18" ry="6" fill="#F2781F"/>`),
  nabian: svg(outdoor({ building: false }) + place(110, 226, 1.05, girl2({ right: "point", mouth: "open" })) + restaurant(310, 160, 0.62) + `<path d="M170 110 Q230 70 268 100" stroke="#FFC53D" stroke-width="4" fill="none" stroke-dasharray="8 6"/>`),
  baozi: svg(plain("#FFF6E8") + steamer(200, 150, 1.6)),
  feichang: svg(outdoor({ building: false }) + place(200, 226, 1.12, boy({ left: "up", right: "up", eyes: "happy", mouth: "open" })) + sparkle(130, 66, 1.3) + sparkle(276, 62, 1.3, "#FF8FB1") + sparkle(300, 120, 0.9, "#2FA4E7") + sparkle(104, 128, 0.9, "#22A565") + `<g fill="#E5484D">${[[142, 108], [262, 104]].map(([a, b]) => `<rect x="${a - 3}" y="${b - 22}" width="6" height="18" rx="3"/><circle cx="${a}" cy="${b}" r="3"/>`).join("")}</g>`),
  haochi: svg(homeBg() + table(200, 200, 220) + place(200, 214, 1.05, girl({ left: "front", right: "thumb", eyes: "happy", mouth: "open" })) + bun(170, 184, 1) + bun(206, 186, 1) + heart(140, 70, 1.1) + heart(262, 66, 0.8)),
  mifan: svg(plain("#FFF6E8") + `<ellipse cx="200" cy="196" rx="120" ry="14" fill="#F0D9B8"/>` + riceBowl(196, 150, 2.1)),
  zenme: svg(outdoor() + road() + place(110, 214, 1, girl3({ left: "hip", right: "palm" })) + qmark(164, 70, 1.2) + taxi(290, 196, 0.75) + `<g transform="translate(200 64)"><rect x="-4" y="0" width="8" height="70" fill="#9AA4B2"/><path d="M4 6 H58 L68 16 L58 26 H4 Z" fill="#22A565"/><path d="M-4 30 H-58 L-68 40 L-58 50 H-4 Z" fill="#2FA4E7"/></g>`),
  zuo: svg(outdoor() + road() + taxi(200, 196, 1.3, false) + `<g transform="translate(219 162)"><circle cx="0" cy="-8" r="11" fill="#FFDCC4"/><path d="M-11 -10 q11 -14 22 0" fill="#2B211C"/><circle cx="-4" cy="-8" r="1.8" fill="#2A1C16"/><circle cx="4" cy="-8" r="1.8" fill="#2A1C16"/><path d="M-3 -2 q3 3 6 0" stroke="#3A2A22" stroke-width="1.5" fill="none"/></g>` + waveLines(340, 140, 1, "#9AA4B2")),
  chuzuche: svg(outdoor() + road() + taxi(200, 192, 1.6)),
  xian: svg(outdoor({ building: false }) + restaurant(200, 168, 1.05) + sparkle(320, 60, 0.9)),

  /* Scenes */
  "scene-campus": svg(outdoor() + `<ellipse cx="200" cy="200" rx="90" ry="10" fill="#9A6B47" opacity=".25"/>` +
    place(140, 236, 0.92, baijiayue({ left: "hold", right: "hold", eyes: "happy", mouth: "open" }) + phone(0, -100, 1)) +
    place(262, 236, 0.92, liwen({ left: "hold", right: "hold", mouth: "open" }) + phone(0, -100, 1, "#C9F3FF")) + waveLines(186, 92, 1, "#2FA4E7") + waveLines(216, 92, -1, "#2FA4E7")),
  "scene-classroom": svg(classroom() + place(130, 236, 0.88, chentianzhong({ right: "palm", mouth: "open" })) + place(270, 236, 0.88, baijiayue({ left: "point", eyes: "happy", mouth: "open" })) + thought(330, 64, bottle(330, 64, 0.5), 22)),
  "scene-home": svg(homeBg() + place(70, 236, 0.74, wangyixue({ right: "palm", mouth: "open" })) + place(150, 236, 0.74, liuming({ left: "hip" })) + place(240, 228, 0.78, liuxiaoxue({ eyes: "happy", mouth: "open" })) + place(318, 228, 0.62, liuxiaoming({ left: "up", mouth: "open" })) + thought(330, 60, bun(316, 64, 0.8) + riceBowl(346, 66, 0.4), 24)),
  "scene-taxi": svg(outdoor() + road() + taxi(258, 196, 1.05) + place(110, 236, 0.92, wangyixue({ right: "wave", mouth: "open" })) + waveLines(136, 96, 1)),
  "scene-phone": svg(plain("#EAF6FF") + place(200, 252, 1.05, girl3({ left: "hold", right: "hold", eyes: "open" }) + phone(0, -50, 1.1)) + qmark(272, 78, 1.1) + digits(320, 150, "1 3 5 …", 18, "#2FA4E7")),
  "scene-cart": svg(supermarketBg() + place(140, 236, 0.9, liwen({ right: "point", mouth: "open" })) + cart(260, 190, 1.05) + bottle(258, 160, 0.6)),
};

const portraits = {
  "avatar-liwen": portrait(liwen({ mouth: "open" }), { bg: "#DDF0FF", scale: 1.2, y: 288 }),
  "avatar-baijiayue": portrait(baijiayue({ eyes: "happy", mouth: "open" }), { bg: "#ECE6FF", scale: 1.2, y: 288 }),
  "avatar-chentianzhong": portrait(chentianzhong({ mouth: "open" }), { bg: "#FFE9D6", scale: 1.2, y: 288 }),
  "avatar-wangyixue": portrait(wangyixue({ mouth: "open" }), { bg: "#FFE3E0", scale: 1.2, y: 288 }),
  "avatar-liuming": portrait(liuming({ mouth: "open" }), { bg: "#E3ECF8", scale: 1.2, y: 288 }),
  "avatar-liuxiaoxue": portrait(liuxiaoxue({ eyes: "happy", mouth: "open" }), { bg: "#FFE6EF", scale: 1.5, y: 236 }),
  "avatar-liuxiaoming": portrait(liuxiaoming({ mouth: "open" }), { bg: "#FFF1C9", scale: 1.5, y: 236 }),
};

for (const [name, content] of Object.entries({ ...scenes, ...portraits })) writeFileSync(`${out}${name}.svg`, content);
console.log(`Wrote ${Object.keys(scenes).length + Object.keys(portraits).length} illustrations to lessons/hsk1-06/img/`);
