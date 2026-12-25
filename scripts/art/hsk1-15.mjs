// Illustrations for HSK 1 Lesson 15. Run: node scripts/art/hsk1-15.mjs
import { writeFileSync, mkdirSync } from "node:fs";
import { wangyifei, xiaoyu, baijiayue, annie, chentianzhong, liwen, boy, boy2, girl, girl2, girl3, elder } from "./cast.mjs";
import { svg, place, portrait, outdoor, classroom, plain, sparkle, heart, waveLines, arrow, W, H } from "./kit.mjs";

const out = new URL("../../lessons/hsk1-15/img/", import.meta.url).pathname;
mkdirSync(out, { recursive: true });

/* ---------- Local props ---------- */
const sky = (top = "#A9DEFF", bottom = "#E6F6FF") => `<defs><linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${top}"/><stop offset="1" stop-color="${bottom}"/></linearGradient></defs><rect width="${W}" height="${H}" fill="url(#sk)"/>`;
const clouds = `<g fill="#fff" opacity=".9"><ellipse cx="70" cy="44" rx="30" ry="11"/><ellipse cx="92" cy="36" rx="20" ry="11"/><ellipse cx="300" cy="34" rx="26" ry="9"/><ellipse cx="320" cy="28" rx="16" ry="9"/></g>`;
const plane = (x, y, s = 1, rot = -8) => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})">
  <path d="M-70 0 Q-70 -12 -54 -12 L56 -12 Q78 -10 84 0 Q78 10 56 12 L-54 12 Q-70 12 -70 0Z" fill="#FFFFFF" stroke="#C9D6E3" stroke-width="2"/>
  <path d="M-8 -10 L-34 -52 L-18 -52 L22 -10Z" fill="#2FA4E7"/><path d="M-8 10 L-34 52 L-18 52 L22 10Z" fill="#2481C2"/>
  <path d="M-62 -10 L-74 -36 L-62 -36 L-46 -10Z" fill="#E5484D"/>
  <g fill="#8FD3FF">${[-40, -26, -12, 2, 16, 30, 44].map((cx) => `<circle cx="${cx}" cy="-2" r="3.2"/>`).join("")}</g>
  <path d="M70 -6 Q78 -4 80 0 L70 0Z" fill="#3B4252"/></g>`;
const bowl = (x, y, s, food) => place(x, y, s, `<ellipse cx="0" cy="-8" rx="30" ry="9" fill="${food}"/><path d="M-30 -8 Q-28 16 0 18 Q28 16 30 -8Z" fill="#FFFFFF" stroke="#D9E2EC" stroke-width="2"/><path d="M-30 -2 Q0 8 30 -2" stroke="#2FA4E7" stroke-width="2.5" fill="none"/>`);
const dishes = (x, y, s = 1) => place(x, y, s, `<ellipse cx="0" cy="10" rx="150" ry="26" fill="#C98B5A"/>` + bowl(-90, 4, 1, "#F2F2EE") + bowl(-30, -6, 1, "#E86A3E") + bowl(34, -6, 1, "#4FAE5A") + bowl(94, 4, 1, "#8B5A2B") + bowl(0, 18, 1, "#FFD45C"));
const table = (x, y, w = 220) => `<rect x="${x - w / 2}" y="${y}" width="${w}" height="12" rx="4" fill="#C98B5A"/><rect x="${x - w / 2 + 12}" y="${y + 12}" width="10" height="44" fill="#A86B3F"/><rect x="${x + w / 2 - 22}" y="${y + 12}" width="10" height="44" fill="#A86B3F"/>`;
const room = (wall = "#FFF1E0") => `<rect width="${W}" height="${H}" fill="${wall}"/><rect y="186" width="${W}" height="${H - 186}" fill="#E9C9A3"/><rect x="290" y="34" width="80" height="64" rx="4" fill="#fff"/><rect x="295" y="39" width="70" height="54" rx="2" fill="#BFE6FF"/><line x1="330" y1="39" x2="330" y2="93" stroke="#fff" stroke-width="4"/>`;
const calendar = (x, y, s = 1, { mark = false, top = "#E5484D" } = {}) => place(x, y, s, `<rect x="-50" y="-60" width="100" height="104" rx="10" fill="#fff" stroke="#D0D7E0" stroke-width="3"/><rect x="-50" y="-60" width="100" height="28" rx="10" fill="${top}"/><rect x="-50" y="-44" width="100" height="12" fill="${top}"/>
  <circle cx="-26" cy="-60" r="5" fill="#3B4252"/><circle cx="26" cy="-60" r="5" fill="#3B4252"/>
  <g fill="#E8EDF3">${[0, 1, 2, 3].map((r) => [0, 1, 2, 3, 4].map((c) => `<rect x="${-42 + c * 17}" y="${-24 + r * 16}" width="13" height="11" rx="2"/>`).join("")).join("")}</g>
  ${mark ? `<rect x="${-42 + 2 * 17}" y="${-24 + 16}" width="13" height="11" rx="2" fill="#FFC53D"/>` : ""}`);
const clock = (x, y, r = 30, h = 3, m = 0) => {
  const ha = ((h % 12) + m / 60) * 30 - 90, ma = m * 6 - 90, rad = (a) => (a * Math.PI) / 180;
  return `<g><circle cx="${x}" cy="${y}" r="${r}" fill="#fff" stroke="#2FA4E7" stroke-width="5"/>${[0, 90, 180, 270].map((a) => `<circle cx="${(x + Math.cos(rad(a)) * r * 0.78).toFixed(1)}" cy="${(y + Math.sin(rad(a)) * r * 0.78).toFixed(1)}" r="2.5" fill="#3B4252"/>`).join("")}
  <line x1="${x}" y1="${y}" x2="${(x + Math.cos(rad(ha)) * r * 0.5).toFixed(1)}" y2="${(y + Math.sin(rad(ha)) * r * 0.5).toFixed(1)}" stroke="#3B4252" stroke-width="5" stroke-linecap="round"/>
  <line x1="${x}" y1="${y}" x2="${(x + Math.cos(rad(ma)) * r * 0.74).toFixed(1)}" y2="${(y + Math.sin(rad(ma)) * r * 0.74).toFixed(1)}" stroke="#E5484D" stroke-width="3.5" stroke-linecap="round"/><circle cx="${x}" cy="${y}" r="4" fill="#3B4252"/></g>`;
};
const pagoda = (x, y, s = 1) => place(x, y, s, [0, 1, 2, 3, 4, 5, 6].map((i) => { const w = 70 - i * 8, yy = -i * 22; return `<rect x="${-w / 2}" y="${yy - 22}" width="${w}" height="22" fill="${i % 2 ? "#C9955F" : "#B9844F"}"/><rect x="${-w / 2 - 5}" y="${yy - 24}" width="${w + 10}" height="5" rx="2" fill="#8B5A2B"/>`; }).join("") + `<path d="M-6 -176 L0 -196 L6 -176Z" fill="#8B5A2B"/><rect x="-9" y="-20" width="18" height="20" rx="8" fill="#5B3A29"/>`);
const temple = (x, y, s = 1) => place(x, y, s, `<rect x="-90" y="-14" width="180" height="14" fill="#F2F2EE"/><rect x="-80" y="-24" width="160" height="10" fill="#E3E3DD"/>
  ${[0, 1, 2].map((i) => { const w = 120 - i * 30, yy = -24 - i * 40; return `<rect x="${-w / 2 + 8}" y="${yy - 26}" width="${w - 16}" height="26" fill="#C0392B"/><path d="M${-w / 2 - 10} ${yy - 24} Q0 ${yy - 46} ${w / 2 + 10} ${yy - 24} Z" fill="#2B4C8C"/>`; }).join("")}
  <path d="M-8 -150 L0 -172 L8 -150Z" fill="#E2B13C"/><circle cx="0" cy="-174" r="5" fill="#E2B13C"/>`);
const starAirport = (x, y, s = 1) => place(x, y, s, `<g fill="#E9A06A" stroke="#C9733D" stroke-width="2">${[0, 72, 144, 216, 288].map((a) => `<path transform="rotate(${a})" d="M-14 -10 Q-20 -70 0 -92 Q20 -70 14 -10Z"/>`).join("")}</g><circle cx="0" cy="0" r="28" fill="#F2C29A" stroke="#C9733D" stroke-width="2"/><circle cx="0" cy="0" r="10" fill="#fff" opacity=".7"/>`);
const tower = (x, y, s = 1) => place(x, y, s, `<rect x="-6" y="-80" width="12" height="80" fill="#D0D7E0"/><rect x="-18" y="-100" width="36" height="22" rx="6" fill="#8FD3FF" stroke="#7A8BA0" stroke-width="2"/><rect x="-22" y="-104" width="44" height="6" rx="3" fill="#7A8BA0"/>`);
const terminal = (x, y, s = 1) => place(x, y, s, `<path d="M-120 0 L-120 -46 Q0 -92 120 -46 L120 0Z" fill="#DCEBFA" stroke="#9BB7D4" stroke-width="3"/><g fill="#8FD3FF">${[-90, -60, -30, 0, 30, 60, 90].map((cx) => `<rect x="${cx - 10}" y="-40" width="20" height="30" rx="3"/>`).join("")}</g>`);
const suitcase = (x, y, s = 1, c = "#7C5CFF") => place(x, y, s, `<rect x="-20" y="-46" width="40" height="46" rx="6" fill="${c}"/><rect x="-8" y="-58" width="16" height="14" rx="4" fill="none" stroke="#3B4252" stroke-width="3.5"/><line x1="-8" y1="-40" x2="-8" y2="-6" stroke="#fff" stroke-width="2.5" opacity=".6"/><line x1="8" y1="-40" x2="8" y2="-6" stroke="#fff" stroke-width="2.5" opacity=".6"/><circle cx="-12" cy="3" r="4" fill="#3B4252"/><circle cx="12" cy="3" r="4" fill="#3B4252"/>`);
const house = (x, y, s = 1) => place(x, y, s, `<rect x="-50" y="-66" width="100" height="66" fill="#FFF1DC" stroke="#E8CFAE" stroke-width="2"/><path d="M-62 -62 L0 -110 L62 -62Z" fill="#E5484D"/><rect x="-14" y="-38" width="28" height="38" rx="3" fill="#B97A4A"/><rect x="22" y="-54" width="20" height="18" rx="2" fill="#9FD3F5"/><rect x="-42" y="-54" width="20" height="18" rx="2" fill="#9FD3F5"/>`);
const slide = (x, y, s = 1) => place(x, y, s, `<rect x="-60" y="-110" width="10" height="110" fill="#2FA4E7"/><rect x="-20" y="-110" width="10" height="110" fill="#2FA4E7"/><rect x="-64" y="-112" width="58" height="10" rx="4" fill="#1F7FBF"/>${[0, 1, 2, 3].map((i) => `<rect x="-52" y="${-90 + i * 22}" width="34" height="5" fill="#1F7FBF"/>`).join("")}<path d="M-10 -108 Q30 -100 50 -40 Q60 -10 90 -4 L90 8 Q50 6 36 -30 Q20 -84 -10 -94Z" fill="#FFC53D"/>`);
const swing = (x, y, s = 1) => place(x, y, s, `<path d="M-50 0 L-30 -110 L30 -110 L50 0" stroke="#E5484D" stroke-width="7" fill="none"/><line x1="-12" y1="-108" x2="-12" y2="-40" stroke="#5B3A29" stroke-width="2.5"/><line x1="12" y1="-108" x2="12" y2="-40" stroke="#5B3A29" stroke-width="2.5"/><rect x="-18" y="-42" width="36" height="7" rx="3" fill="#8B5A2B"/>`);
const sunrise = (x, y, r = 34) => `<g><circle cx="${x}" cy="${y}" r="${r}" fill="#FFB84D"/><g stroke="#FFB84D" stroke-width="5" stroke-linecap="round">${[-150, -120, -90, -60, -30].map((a) => { const rad = (a * Math.PI) / 180; return `<line x1="${(x + Math.cos(rad) * (r + 8)).toFixed(1)}" y1="${(y + Math.sin(rad) * (r + 8)).toFixed(1)}" x2="${(x + Math.cos(rad) * (r + 22)).toFixed(1)}" y2="${(y + Math.sin(rad) * (r + 22)).toFixed(1)}"/>`; }).join("")}</g></g>`;
const alarm = (x, y, s = 1) => place(x, y, s, `<circle cx="-22" cy="-46" r="11" fill="#E5484D"/><circle cx="22" cy="-46" r="11" fill="#E5484D"/>` + clock(0, -20, 30, 6, 0).replace("#2FA4E7", "#E5484D") + `<line x1="-18" y1="6" x2="-24" y2="14" stroke="#3B4252" stroke-width="4" stroke-linecap="round"/><line x1="18" y1="6" x2="24" y2="14" stroke="#3B4252" stroke-width="4" stroke-linecap="round"/>`);
const bun = (x, y, s = 1) => place(x, y, s, `<path d="M-26 0 Q-30 -30 0 -32 Q30 -30 26 0Z" fill="#FFF8EC" stroke="#E8D9C0" stroke-width="2"/><path d="M-8 -26 Q0 -34 8 -26" stroke="#E8D9C0" stroke-width="2" fill="none"/>`);
const steamer = (x, y, s = 1) => place(x, y, s, `<ellipse cx="0" cy="0" rx="80" ry="18" fill="#D9B27A"/><path d="M-80 0 L-76 -34 L76 -34 L80 0Z" fill="#E6C48E"/><ellipse cx="0" cy="-34" rx="76" ry="16" fill="#C9A06A"/>` + bun(-36, -30, 1.1) + bun(10, -32, 1.15) + bun(48, -28, 1));
const breakfast = (x, y, s = 1) => place(x, y, s, `<ellipse cx="0" cy="8" rx="130" ry="20" fill="#E9D7C0"/>` + bun(-60, 4, 1) + bun(-24, 4, 0.9) + `<rect x="18" y="-44" width="26" height="48" rx="5" fill="#fff" stroke="#D9E2EC" stroke-width="2"/><rect x="21" y="-26" width="20" height="28" rx="3" fill="#F4F1E8"/><circle cx="74" cy="-4" r="13" fill="#E5484D"/><path d="M74 -17 q4 -6 8 -4" stroke="#3FAE6A" stroke-width="3" fill="none"/><ellipse cx="104" cy="0" rx="11" ry="9" fill="#FFF3D1" stroke="#E9D9B8" stroke-width="1.5"/>`);
const greatWall = () => `${sky("#F7C9A0", "#FFE9D0")}<path d="M0 150 L60 96 L120 132 L190 78 L260 120 L330 70 L400 110 V${H} H0Z" fill="#7FA36B"/><path d="M0 170 L70 128 L140 156 L210 108 L280 144 L350 100 L400 126 V${H} H0Z" fill="#5E8A52"/>
  <path d="M0 172 L70 130 L140 158 L210 110 L280 146 L350 102 L400 128" stroke="#C9B48A" stroke-width="12" fill="none" stroke-linejoin="round"/>
  ${[[70, 130], [210, 110], [350, 102]].map(([tx, ty]) => `<rect x="${tx - 12}" y="${ty - 30}" width="24" height="26" fill="#BFA97E"/><rect x="${tx - 15}" y="${ty - 34}" width="30" height="6" fill="#A8916A"/>`).join("")}`;
const pin = (x, y, s = 1, c = "#E5484D") => place(x, y, s, `<path d="M0 0 C-14 -18 -16 -26 -16 -32 A16 16 0 0 1 16 -32 C16 -26 14 -18 0 0Z" fill="${c}"/><circle cx="0" cy="-32" r="6" fill="#fff"/>`);
const bubble = (x, y, w, h, inner) => `<g><rect x="${x - w / 2}" y="${y - h / 2}" width="${w}" height="${h}" rx="16" fill="#fff" stroke="#D9E2EC" stroke-width="2"/><circle cx="${x - w / 2 + 18}" cy="${y + h / 2 + 10}" r="7" fill="#fff" stroke="#D9E2EC" stroke-width="2"/><circle cx="${x - w / 2 + 8}" cy="${y + h / 2 + 22}" r="4" fill="#fff" stroke="#D9E2EC" stroke-width="2"/>${inner}</g>`;
const qmark = (x, y, s = 1, c = "#7C5CFF") => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Arial, sans-serif" font-weight="900" font-size="${40 * s}" fill="${c}">?</text>`;
const sign = (x, y, s = 1) => place(x, y, s, `<rect x="-30" y="-22" width="60" height="34" rx="4" fill="#fff" stroke="#E5484D" stroke-width="3"/>${heart(0, -5, 0.9)}<line x1="0" y1="12" x2="0" y2="34" stroke="#8B5A2B" stroke-width="4"/>`);
const chopsticks = (x, y) => `<line x1="${x}" y1="${y}" x2="${x + 40}" y2="${y - 34}" stroke="#8B5A2B" stroke-width="3.5" stroke-linecap="round"/><line x1="${x + 6}" y1="${y + 2}" x2="${x + 46}" y2="${y - 30}" stroke="#8B5A2B" stroke-width="3.5" stroke-linecap="round"/>`;

const outdoorPlain = (o = {}) => outdoor({ building: false, ...o });

/* ---------- Scenes ---------- */
const scenes = {
  // Vocabulary
  ai: svg(room() + table(200, 168, 240) + bowl(150, 166, 1.1, "#E86A3E") + bowl(250, 166, 1.1, "#4FAE5A") +
    place(200, 214, 0.85, girl3({ left: "front", right: "front", eyes: "happy", mouth: "open" })) + heart(160, 56, 1.4) + heart(240, 46, 1) + heart(282, 76, 0.8, "#FF8FB1")),
  nage: svg(room() + table(200, 160, 260) + bowl(130, 158, 1.15, "#E86A3E") + bowl(270, 158, 1.15, "#4FAE5A") +
    place(200, 232, 0.8, boy2({ right: "point", left: "hip" })) + bubble(296, 62, 80, 56, qmark(296, 78, 1)) + `<path d="M162 120 Q200 100 238 120" stroke="#7C5CFF" stroke-width="3" fill="none" stroke-dasharray="6 6"/>`),
  qunian: svg(plain("#EEF7FF") + calendar(130, 140, 1.1, { top: "#8E9AAF" }) + calendar(280, 140, 1.1, { top: "#E5484D", mark: true }) +
    `<path d="M240 62 Q205 38 170 62" stroke="#7C5CFF" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M164 50 L168 68 L184 60Z" fill="#7C5CFF"/>`),
  nanpengyou: svg(outdoorPlain() + place(160, 226, 0.95, annie({ right: "hold", eyes: "happy", mouth: "open" })) + place(250, 226, 0.95, chentianzhong({ left: "hold", eyes: "happy", mouth: "open" })) + heart(205, 60, 1.4) + heart(230, 40, 0.8, "#FF8FB1")),
  ji: svg(plain("#FFF6E8") + bubble(300, 64, 76, 56, qmark(300, 80, 1)) + [[90, "#E5484D"], [140, "#FFC53D"], [190, "#22A565"], [240, "#2FA4E7"]].map(([x, c]) => place(x, 196, 0.9, `<circle cx="0" cy="-26" r="24" fill="${c}"/><path d="M0 -50 q6 -10 12 -8" stroke="#3FAE6A" stroke-width="4" fill="none"/>`)).join("") +
    place(330, 226, 0.7, girl({ left: "point", eyes: "open" }))),
  nian: svg(plain("#EEF7FF") + [0, 1, 2, 3].map((i) => calendar(80 + i * 80, 150, 0.62, { top: ["#22A565", "#FFC53D", "#F2781F", "#2FA4E7"][i] })).join("") +
    `<rect x="40" y="196" width="320" height="10" rx="5" fill="#E5484D"/>`),
  haowanr: svg(outdoorPlain() + slide(210, 206, 1) + swing(320, 206, 0.9) + place(150, 224, 0.8, girl2({ right: "up", left: "up", eyes: "happy", mouth: "open" })) + sparkle(110, 70, 0.9) + sparkle(270, 60, 0.8, "#FF8FB1")),
  feiji: svg(sky() + clouds + plane(200, 120, 1.35, -10) + `<g fill="#fff" opacity=".7"><ellipse cx="70" cy="190" rx="40" ry="12"/><ellipse cx="340" cy="200" rx="34" ry="10"/></g>`),
  yao: svg(sky() + clouds + plane(120, 100, 0.8, -10) + `<path d="M190 104 L270 104" stroke="#7C5CFF" stroke-width="5" stroke-dasharray="10 8"/>` + pin(300, 128, 1.3) + clock(300, 186, 34, 9, 0) + qmark(352, 196, 0.9)),
  xiaoshi: svg(plain("#FFF6E8") + clock(110, 130, 52, 1, 0) + arrow(178, 130, 60) + clock(300, 130, 52, 2, 0) + `<path d="M300 130 m0 -36 a36 36 0 0 1 31 18" stroke="#FFC53D" stroke-width="10" fill="none" opacity=".7"/>`),
  jiaren: svg(room("#FFF4E6") + place(90, 228, 0.82, wangyifei({ right: "wave", eyes: "happy" })) + place(160, 214, 0.68, boy({ eyes: "happy", mouth: "open" })) + place(226, 228, 0.82, elder({ left: "down", mouth: "open" })) + place(300, 214, 0.68, girl({ eyes: "happy" })) + place(360, 228, 0.78, liwen({ left: "wave", mouth: "open" })) + heart(200, 48, 1.2)),
  shijian: svg(plain("#EEF7FF") + clock(130, 120, 56, 10, 10) + calendar(290, 150, 1, { mark: true }) + sparkle(210, 70, 0.9)),
  jichang: svg(sky() + clouds + `<rect y="176" width="${W}" height="${H - 176}" fill="#B8C4D2"/><rect y="200" width="${W}" height="6" fill="#fff" opacity=".7"/>` + terminal(200, 178, 1.1) + tower(352, 178, 0.9) + plane(110, 70, 0.6, -14)),
  jie: svg(`<rect width="${W}" height="${H}" fill="#EAF4FF"/><rect y="180" width="${W}" height="${H - 180}" fill="#CFDDEA"/>` + `<rect x="0" y="40" width="${W}" height="10" fill="#9BB7D4"/>` +
    place(110, 232, 0.9, wangyifei({ right: "up", left: "down", eyes: "happy", mouth: "open" })) + sign(150, 40, 0.85) +
    place(290, 232, 0.86, baijiayue({ left: "wave", mouth: "open" })) + suitcase(340, 230, 1) + waveLines(262, 92, -1)),
  zhu: svg(outdoorPlain() + house(250, 196, 1.3) + place(130, 224, 0.9, annie({ right: "point", mouth: "open" })) + suitcase(80, 222, 0.9, "#F2781F") + heart(250, 40, 0.9)),
  zao: svg(sky("#FFD7A8", "#FFF2DF") + sunrise(200, 170, 40) + `<path d="M0 170 Q100 158 200 166 T400 162 V${H} H0Z" fill="#BFE3A1"/>` + alarm(320, 214, 1.1) + place(100, 228, 0.85, boy2({ right: "up", left: "up", eyes: "happy", mouth: "open" }))),
  na: svg(plain("#FFF6E8") + place(80, 214, 0.75, liwen({ right: "palm", mouth: "open" })) + bubble(150, 48, 70, 46, `<text x="150" y="60" text-anchor="middle" font-family="Arial" font-size="26" fill="#22A565" font-weight="900">OK</text>`) +
    arrow(150, 130, 70) + place(300, 222, 0.75, baijiayue({ left: "wave", eyes: "happy", mouth: "open" })) + plane(300, 52, 0.45, -10)),
  xian: svg(sky("#BFD9EE", "#EEF5FB") + `<path d="M0 180 Q200 168 400 180 V${H} H0Z" fill="#CBB89A"/>` + `<g fill="#B5C4D3">${[40, 90, 320, 360].map((x, i) => `<rect x="${x}" y="${130 - i * 6}" width="30" height="${56 + i * 6}"/>`).join("")}</g>` + pagoda(200, 196, 0.85)),
  beijing: svg(sky() + clouds + `<path d="M0 196 Q200 184 400 196 V${H} H0Z" fill="#D8D2C4"/>` + temple(200, 196, 0.95)),
  daxing: svg(`<rect width="${W}" height="${H}" fill="#C9D3C1"/>` + `<g stroke="#E7EBE3" stroke-width="10">${[30, 90, 150, 210].map((y) => `<line x1="0" y1="${y}" x2="${W}" y2="${y + 20}"/>`).join("")}</g>` + starAirport(200, 124, 1.15) + plane(330, 50, 0.45, 20)),
  // Warm-up extras and describe-the-picture items
  zaofan: svg(room("#FFF7EC") + breakfast(200, 180, 1.2) + `<rect x="276" y="150" width="4" height="0"/>` + chopsticks(60, 196)),
  buns: svg(plain("#FFF4E6") + steamer(200, 190, 1.25) + chopsticks(300, 210)),
  greatwall: svg(greatWall()),
  airportwave: svg(`<rect width="${W}" height="${H}" fill="#EAF4FF"/><rect y="180" width="${W}" height="${H - 180}" fill="#CFDDEA"/><rect x="0" y="34" width="${W}" height="70" fill="#BFE6FF" opacity=".6"/>` + plane(300, 70, 0.55, -6) + place(170, 236, 1, wangyifei({ right: "up", left: "down", tag: "", eyes: "happy", mouth: "open" })) + waveLines(196, 78, 1)),
  teacher: svg(classroom() + place(200, 240, 1.0, wangyifei({ right: "wave", eyes: "happy", mouth: "open" })) + sparkle(260, 60, 0.8)),
  // Dialogue scenes
  "scene-dinner": svg(room("#FFF2E2") + place(80, 222, 0.82, liwen({ right: "palm", mouth: "open" })) + place(320, 222, 0.82, chentianzhong({ left: "point", eyes: "happy" })) + place(220, 216, 0.74, baijiayue({ eyes: "happy", mouth: "open" })) + dishes(200, 200, 0.85)),
  "scene-plans": svg(room("#FFF2E2") + place(80, 222, 0.82, liwen({ right: "point", mouth: "open" })) + place(200, 216, 0.76, annie({ eyes: "happy", mouth: "open" })) + place(320, 222, 0.82, baijiayue({ left: "wave", eyes: "happy" })) + dishes(200, 200, 0.85) +
    bubble(190, 46, 100, 56, place(170, 66, 0.12, pagoda(0, 0, 1)) + place(212, 66, 0.12, temple(0, 0, 1)))),
  "scene-airport-talk": svg(outdoor() + place(90, 226, 0.86, wangyifei({ right: "point", mouth: "open" })) + place(220, 226, 0.84, baijiayue({ eyes: "happy" })) + place(320, 226, 0.84, annie({ left: "wave", mouth: "open" })) + bubble(150, 46, 96, 52, plane(150, 46, 0.4, -10))),
  // Sort / memory helpers: one plan picture per city
  goxian: svg(outdoorPlain() + place(120, 226, 0.9, annie({ right: "point", mouth: "open" })) + pagoda(280, 200, 0.6) + suitcase(190, 222, 0.8)),
  gobeijing: svg(outdoorPlain() + place(120, 226, 0.9, baijiayue({ right: "point", mouth: "open" })) + temple(280, 200, 0.6) + suitcase(190, 222, 0.8, "#E5484D")),
};

const portraits = {
  "avatar-liwen": portrait(liwen({ mouth: "open" }), { bg: "#DDF0FF", scale: 1.2, y: 288 }),
  "avatar-chentianzhong": portrait(chentianzhong({ eyes: "happy", mouth: "open" }), { bg: "#FFE7D2", scale: 1.2, y: 288 }),
  "avatar-baijiayue": portrait(baijiayue({ mouth: "open" }), { bg: "#ECE6FF", scale: 1.2, y: 288 }),
  "avatar-annie": portrait(annie({ eyes: "happy", mouth: "open" }), { bg: "#E1F6E8", scale: 1.2, y: 288 }),
  "avatar-teacher": portrait(wangyifei({ eyes: "happy", mouth: "open" }), { bg: "#FFE3E0", scale: 1.2, y: 288 }),
  "avatar-xiaoyu": portrait(xiaoyu({ mouth: "open" }), { bg: "#DDF4FF", scale: 1.2, y: 288 }),
};

for (const [name, content] of Object.entries({ ...scenes, ...portraits })) writeFileSync(`${out}${name}.svg`, content);
console.log(`Wrote ${Object.keys(scenes).length + Object.keys(portraits).length} illustrations to lessons/hsk1-15/img/`);
