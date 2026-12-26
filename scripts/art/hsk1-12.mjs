// Illustrations for HSK 1 Lesson 12 «昨天下雪了». Run: node scripts/art/hsk1-12.mjs
import { writeFileSync, mkdirSync } from "node:fs";
import { wangyifei, wangyixue, yangtongle, liuxiaoxue, liuxiaoming, boy, girl, girl2, girl3, doctorCoat } from "./cast.mjs";
import { svg, place, person, portrait, outdoor, office, plain, sparkle, heart, arrow, waveLines, W, H } from "./kit.mjs";

const out = new URL("../../lessons/hsk1-12/img/", import.meta.url).pathname;
mkdirSync(out, { recursive: true });

const SKIN = "#FFDCC4";
const huyisheng = (o = {}) => person({ kind: "adult", hair: "short", hairColor: "#1F1A17", ...doctorCoat, pants: "#3D4B7A", tag: "胡", ...o });
const steth = `<g fill="none" stroke="#4A5568" stroke-width="2.6" stroke-linecap="round"><path d="M-11 -125 Q-15 -102 -5 -94 M11 -125 Q15 -102 5 -94 M-5 -94 Q0 -90 5 -94"/></g><circle cx="0" cy="-86" r="4.5" fill="#94A3B8" stroke="#4A5568" stroke-width="2"/>`;
// Face masks and a frown, in each body's own coordinates (adult head at y −158, kid at y −108).
const maskAdult = `<rect x="-17" y="-153" width="34" height="19" rx="6" fill="#CFEAFB" stroke="#9FC9E6" stroke-width="1.5"/><path d="M-17 -149 L-29 -156 M17 -149 L29 -156" stroke="#9FC9E6" stroke-width="1.5"/>`;
const frownKid = `<ellipse cx="0" cy="-90" rx="9" ry="6" fill="${SKIN}"/><path d="M-6 -86 Q0 -92 6 -86" stroke="#3A2A22" stroke-width="2.4" fill="none" stroke-linecap="round"/>`;
const phoneAdult = (side = 1) => `<rect x="${side * 30 - 5}" y="-152" width="10" height="20" rx="2.5" fill="#2D3142"/><rect x="${side * 30 - 3.5}" y="-149" width="7" height="13" rx="1" fill="#8FD3FF"/>`;

/* ---------- Weather layers ---------- */

let seed = 7;
const rnd = () => { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; };
const grey = (o = 0.35) => `<rect width="${W}" height="${H}" fill="#6B7A8F" opacity="${o}"/>`;
function rain(n = 70, color = "#5C8FC7") {
  seed = 11;
  return `<g stroke="${color}" stroke-width="2.2" stroke-linecap="round" opacity=".85">${Array.from({ length: n }, () => {
    const x = rnd() * (W + 40) - 20, y = rnd() * H;
    return `<line x1="${x.toFixed(1)}" y1="${y.toFixed(1)}" x2="${(x - 6).toFixed(1)}" y2="${(y + 16).toFixed(1)}"/>`;
  }).join("")}</g>`;
}
function snow(n = 60) {
  seed = 23;
  return `<g fill="#FFFFFF">${Array.from({ length: n }, () => `<circle cx="${(rnd() * W).toFixed(1)}" cy="${(rnd() * H).toFixed(1)}" r="${(1.8 + rnd() * 2.6).toFixed(1)}"/>`).join("")}</g>`;
}
const snowGround = `<path d="M0 176 Q100 160 200 172 T400 166 V${H} H0 Z" fill="#F4F8FC"/><path d="M0 196 Q130 186 240 196 T400 192 V${H} H0 Z" fill="#E3ECF6"/>`;
const cloud = (x, y, s = 1, c = "#C9D3DF") => place(x, y, s, `<g fill="${c}"><ellipse cx="0" cy="0" rx="34" ry="18"/><ellipse cx="-22" cy="6" rx="22" ry="14"/><ellipse cx="24" cy="6" rx="22" ry="14"/><ellipse cx="6" cy="-12" rx="20" ry="16"/></g>`);
const sun = (x, y, r = 22) => `<g><circle cx="${x}" cy="${y}" r="${r}" fill="#FFC53D"/><g stroke="#FFC53D" stroke-width="4" stroke-linecap="round">${Array.from({ length: 8 }, (_, i) => { const a = (i * Math.PI) / 4; return `<line x1="${(x + Math.cos(a) * (r + 6)).toFixed(1)}" y1="${(y + Math.sin(a) * (r + 6)).toFixed(1)}" x2="${(x + Math.cos(a) * (r + 15)).toFixed(1)}" y2="${(y + Math.sin(a) * (r + 15)).toFixed(1)}"/>`; }).join("")}</g></g>`;
const drop = (x, y, s = 1, c = "#4A90D9") => `<path transform="translate(${x} ${y}) scale(${s})" d="M0 -12 C6 -3 9 2 9 6 A9 9 0 0 1 -9 6 C-9 2 -6 -3 0 -12Z" fill="${c}"/>`;
const flake = (x, y, s = 1, c = "#7FB3E6") => `<g transform="translate(${x} ${y}) scale(${s})" stroke="${c}" stroke-width="3" stroke-linecap="round">${[0, 60, 120].map((a) => `<line x1="0" y1="-12" x2="0" y2="12" transform="rotate(${a})"/>`).join("")}</g>`;
const umbrella = (x, y, s = 1, c = "#E5484D") => place(x, y, s, `<path d="M-44 0 Q0 -52 44 0 Q33 -8 22 0 Q11 -8 0 0 Q-11 -8 -22 0 Q-33 -8 -44 0Z" fill="${c}"/><path d="M0 -2 V44 Q0 52 -8 50" stroke="#5B3A29" stroke-width="3.5" fill="none" stroke-linecap="round"/>`);
const snowman = (x, y, s = 1) => place(x, y, s, `<circle cx="0" cy="-22" r="24" fill="#fff" stroke="#D6E2EE" stroke-width="2"/><circle cx="0" cy="-60" r="17" fill="#fff" stroke="#D6E2EE" stroke-width="2"/>
  <circle cx="-6" cy="-63" r="2.2" fill="#2A1C16"/><circle cx="6" cy="-63" r="2.2" fill="#2A1C16"/><path d="M0 -58 L12 -55 L0 -53Z" fill="#F2781F"/>
  <rect x="-13" y="-84" width="26" height="8" rx="2" fill="#2D3142"/><rect x="-9" y="-98" width="18" height="16" rx="2" fill="#2D3142"/><path d="M-16 -46 Q0 -40 16 -46" stroke="#E5484D" stroke-width="6" fill="none" stroke-linecap="round"/>`);

/* ---------- Props ---------- */

const glass = (x, y, s = 1, level = 0.75) => place(x, y, s, `<path d="M-20 -60 L20 -60 L15 0 L-15 0Z" fill="#EAF6FF" stroke="#9FC9E6" stroke-width="3"/><path d="M${(-20 + 5 * (1 - level)).toFixed(1)} ${(-60 + 60 * (1 - level)).toFixed(1)} L${(20 - 5 * (1 - level)).toFixed(1)} ${(-60 + 60 * (1 - level)).toFixed(1)} L15 0 L-15 0Z" fill="#7EC8F2" opacity=".75"/><path d="M-12 -50 L-9 -10" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".8"/>`);
const mug = (x, y, s = 1, color = "#E5484D", steam = true) => place(x, y, s, `<rect x="-22" y="-44" width="44" height="44" rx="8" fill="${color}"/><path d="M22 -34 Q38 -32 36 -18 Q34 -8 22 -10" stroke="${color}" stroke-width="6" fill="none"/>
  ${steam ? `<g stroke="#B0B8C4" stroke-width="3.5" fill="none" stroke-linecap="round"><path d="M-10 -52 q-8 -10 0 -20 q8 -10 0 -20"/><path d="M4 -52 q-8 -10 0 -20 q8 -10 0 -20"/><path d="M18 -52 q-8 -10 0 -20"/></g>` : ""}`);
const bottle = (x, y, s = 1) => place(x, y, s, `<rect x="-20" y="-58" width="40" height="58" rx="7" fill="#F2A65A"/><rect x="-14" y="-72" width="28" height="16" rx="3" fill="#fff" stroke="#D0D7E0" stroke-width="2"/>
  <rect x="-16" y="-42" width="32" height="24" rx="3" fill="#fff"/><rect x="-3" y="-38" width="6" height="16" fill="#E5484D"/><rect x="-8" y="-33" width="16" height="6" fill="#E5484D"/>`);
const pills = (x, y, s = 1) => place(x, y, s, `<rect x="-34" y="-20" width="68" height="40" rx="6" fill="#DDE6F0" stroke="#B8C4D2" stroke-width="2"/>${[-20, 0, 20].map((px) => [-8, 8].map((py) => `<ellipse cx="${px}" cy="${py}" rx="7" ry="5.5" fill="#fff" stroke="#9AA8B8" stroke-width="1.5"/>`).join("")).join("")}
  <g transform="translate(46 4) rotate(-30)"><rect x="-14" y="-6" width="28" height="12" rx="6" fill="#E5484D"/><rect x="0" y="-6" width="14" height="12" rx="6" fill="#fff"/><rect x="0" y="-6" width="6" height="12" fill="#fff"/></g>`);
const thermometer = (x, y, s = 1, level = 0.85) => place(x, y, s, `<rect x="-7" y="-70" width="14" height="70" rx="7" fill="#fff" stroke="#9AA8B8" stroke-width="2.5"/><circle cx="0" cy="4" r="12" fill="#E5484D" stroke="#9AA8B8" stroke-width="2.5"/>
  <rect x="-3.5" y="${(-66 + 66 * (1 - level)).toFixed(1)}" width="7" height="${(66 * level).toFixed(1)}" fill="#E5484D"/>`);
const house = (x, y, s = 1) => place(x, y, s, `<rect x="-40" y="-56" width="80" height="56" fill="#FFF1DC"/><path d="M-52 -52 L0 -92 L52 -52Z" fill="#E5484D"/><rect x="-12" y="-32" width="24" height="32" rx="3" fill="#B97A4A"/><rect x="18" y="-46" width="16" height="14" rx="2" fill="#9FD3F5"/>`);
const office2 = (x, y, s = 1) => place(x, y, s, `<rect x="-58" y="-170" width="116" height="170" fill="#7FA6C9"/><rect x="-58" y="-176" width="116" height="10" fill="#5E86AA"/>
  ${[-150, -122, -94, -66, -38].map((wy) => [-42, -14, 14].map((wx) => `<rect x="${wx}" y="${wy}" width="22" height="18" rx="2" fill="#D9EEFF"/>`).join("")).join("")}
  <rect x="-16" y="-28" width="32" height="28" fill="#3D5A80"/><line x1="0" y1="-28" x2="0" y2="0" stroke="#9FC9E6" stroke-width="2"/>
  <g transform="translate(0 -188)"><rect x="-18" y="-12" width="36" height="24" rx="4" fill="#2D3142"/><rect x="-7" y="-18" width="14" height="7" rx="2" fill="none" stroke="#2D3142" stroke-width="3"/></g>`);
const calendar = (x, y, s = 1) => place(x, y, s, `<rect x="-50" y="-60" width="100" height="104" rx="10" fill="#fff" stroke="#D0D7E0" stroke-width="3"/><rect x="-50" y="-60" width="100" height="26" rx="10" fill="#E5484D"/><rect x="-50" y="-44" width="100" height="10" fill="#E5484D"/>
  <circle cx="-26" cy="-64" r="5" fill="#2D3142"/><circle cx="26" cy="-64" r="5" fill="#2D3142"/>`);
function sickInBed(x, y, s = 1, { hair = "bob", hairColor = "#2B1E18", blanket = "#9FD3F5" } = {}) {
  const r = 26;
  const hairPath = hair === "short"
    ? `<path d="M${-r * 1.05} ${r * 0.1} C${-r * 1.15} ${-r * 1.25} ${r * 1.15} ${-r * 1.25} ${r * 1.05} ${r * 0.1} L${r * 0.85} ${-r * 0.25} L${r * 0.4} ${-r * 0.4} L0 ${-r * 0.25} L${-r * 0.4} ${-r * 0.42} L${-r * 0.85} ${-r * 0.22}Z" fill="${hairColor}"/>`
    : `<path d="M${-r * 1.15} ${r * 0.6} C${-r * 1.3} ${-r * 1.3} ${r * 1.3} ${-r * 1.3} ${r * 1.15} ${r * 0.6} Q${r * 0.6} ${-r * 0.35} 0 ${-r * 0.4} Q${-r * 0.6} ${-r * 0.35} ${-r * 1.15} ${r * 0.6}Z" fill="${hairColor}"/>`;
  return place(x, y, s, `
    <rect x="-80" y="-6" width="190" height="30" rx="8" fill="#B0BEC5"/><rect x="-92" y="-60" width="12" height="96" rx="5" fill="#90A4AE"/><rect x="106" y="-30" width="12" height="66" rx="5" fill="#90A4AE"/>
    <ellipse cx="-38" cy="-12" rx="38" ry="16" fill="#fff"/>
    <g transform="translate(-36 -28)"><circle cx="0" cy="0" r="${r}" fill="${SKIN}"/>${hairPath}
      <rect x="-18" y="-20" width="36" height="10" rx="4" fill="#fff" stroke="#D6E2EE" stroke-width="1.5"/>
      <path d="M-15 4 Q-9 0 -3 4 M3 4 Q9 0 15 4" stroke="#3A2A22" stroke-width="2.4" fill="none" stroke-linecap="round"/>
      <ellipse cx="-14" cy="12" rx="6" ry="3.5" fill="#FF6B6B" opacity=".7"/><ellipse cx="14" cy="12" rx="6" ry="3.5" fill="#FF6B6B" opacity=".7"/>
      <path d="M-5 17 Q0 13 5 17" stroke="#3A2A22" stroke-width="2.2" fill="none" stroke-linecap="round"/>
      <line x1="4" y1="16" x2="22" y2="26" stroke="#9AA8B8" stroke-width="3.5" stroke-linecap="round"/><circle cx="22" cy="26" r="3" fill="#E5484D"/></g>
    <path d="M-12 -24 Q30 -40 104 -24 L104 10 L-12 10Z" fill="${blanket}"/><path d="M-12 -24 Q30 -40 104 -24" stroke="#fff" stroke-width="5" fill="none" opacity=".7"/>`);
}
function elevator() {
  return `<rect width="${W}" height="${H}" fill="#D5DCE3"/><rect x="0" y="196" width="${W}" height="${H - 196}" fill="#AEB8C2"/>
  <g stroke="#BFC9D2" stroke-width="2">${[60, 120, 280, 340].map((x) => `<line x1="${x}" y1="0" x2="${x}" y2="196"/>`).join("")}</g>
  <rect x="150" y="20" width="100" height="176" fill="#B9C3CC" stroke="#9AA6B2" stroke-width="3"/><line x1="200" y1="20" x2="200" y2="196" stroke="#9AA6B2" stroke-width="3"/>
  <rect x="268" y="80" width="18" height="44" rx="4" fill="#8E9AA6"/><circle cx="277" cy="92" r="4" fill="#FFC53D"/><circle cx="277" cy="110" r="4" fill="#E3ECF6"/>
  <rect x="176" y="6" width="48" height="12" rx="3" fill="#2D3142"/><path d="M190 15 L194 9 L198 15Z M206 9 L210 15 L214 9Z" fill="#FF6B6B"/>`;
}
function hospital() {
  return `<rect width="${W}" height="${H}" fill="#EAF7F4"/><rect y="182" width="${W}" height="${H - 182}" fill="#CFE3DE"/>
  <g><rect x="182" y="26" width="38" height="38" rx="6" fill="#fff" stroke="#E5484D" stroke-width="3"/><rect x="196" y="32" width="10" height="26" fill="#E5484D"/><rect x="188" y="40" width="26" height="10" fill="#E5484D"/></g>
  <rect x="24" y="40" width="88" height="70" rx="5" fill="#fff"/><rect x="30" y="46" width="76" height="58" rx="3" fill="#BFE6FF"/>`;
}
const room = (wall = "#FFF1E0") => `<rect width="${W}" height="${H}" fill="${wall}"/><rect y="186" width="${W}" height="${H - 186}" fill="#E9C9A3"/>`;
const windowRain = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="#fff"/><rect x="${x + 6}" y="${y + 6}" width="${w - 12}" height="${h - 12}" fill="#8C9DB2"/>
  <g stroke="#DCE8F5" stroke-width="2" stroke-linecap="round">${Array.from({ length: 16 }, (_, i) => { const px = x + 12 + ((i * 37) % (w - 24)), py = y + 14 + ((i * 23) % (h - 34)); return `<line x1="${px}" y1="${py}" x2="${px - 3}" y2="${py + 10}"/>`; }).join("")}</g>
  <line x1="${x + w / 2}" y1="${y + 6}" x2="${x + w / 2}" y2="${y + h - 6}" stroke="#fff" stroke-width="4"/>`;

/* ---------- Scenes ---------- */

const rainyDay = () => outdoor({ building: false }) + grey(0.42) + cloud(90, 40, 1.4, "#9AA7B6") + cloud(300, 34, 1.6, "#A9B5C3");
const snowyDay = () => outdoor({ building: false, tree: false }) + grey(0.25) + snowGround;

const scenes = {
  tianqi: svg(plain("#EEF6FF") + [[20, "#FFF7D6"], [113, "#E6EEF6"], [206, "#DCE6F0"], [299, "#EEF4FA"]].map(([x, bg]) => `<rect x="${x}" y="38" width="81" height="150" rx="14" fill="${bg}" stroke="#C9D6E3" stroke-width="2"/>`).join("") +
    sun(60, 100, 20) + cloud(153, 98, 0.9) + cloud(246, 86, 0.9, "#9AA7B6") + drop(232, 124, 0.8) + drop(254, 132, 0.8) + drop(244, 150, 0.8) + cloud(339, 86, 0.9, "#BFC9D4") + flake(326, 128, 0.9) + flake(352, 146, 0.9)),

  zheli: svg(outdoor({ tree: false }) + place(150, 228, 1, girl3({ right: "point", mouth: "open" })) +
    place(252, 214, 1, `<path d="M0 0 C-24 -30 -26 -48 -26 -58 A26 26 0 0 1 26 -58 C26 -48 24 -30 0 0Z" fill="#E5484D"/><circle cx="0" cy="-58" r="10" fill="#fff"/>`) + `<ellipse cx="252" cy="216" rx="30" ry="7" fill="#000" opacity=".15"/>`),

  tian: svg(outdoor({ building: false }) + grey(0.22) + cloud(110, 50, 1.5, "#B7C2CF") + cloud(290, 60, 1.8, "#AAB6C4") + cloud(210, 34, 1.1, "#C7D0DA") + place(200, 226, 0.95, girl({ left: "down", right: "down" })) + `<path d="M196 104 q4 -14 12 -18" stroke="#3A2A22" stroke-width="0" fill="none"/>`),

  xiayu: svg(rainyDay() + rain(80) + umbrella(196, 98, 1.25) + place(196, 228, 0.95, girl2({ right: "front", left: "down", mouth: "smile" }))),

  le: svg(plain("#FFF6E8") + `<rect x="26" y="40" width="140" height="150" rx="14" fill="#DDF1FF" stroke="#BFD9EE" stroke-width="2"/><rect x="234" y="40" width="140" height="150" rx="14" fill="#9DAABB" stroke="#7F8FA3" stroke-width="2"/>` +
    sun(96, 98, 24) + cloud(304, 88, 1.1, "#E3E8EE") + `<g stroke="#E6F0FA" stroke-width="2.5" stroke-linecap="round">${[[270, 120], [292, 140], [318, 122], [338, 146], [284, 162], [328, 168]].map(([x, y]) => `<line x1="${x}" y1="${y}" x2="${x - 4}" y2="${y + 12}"/>`).join("")}</g>` + arrow(176, 115, 52)),

  yu: svg(`<rect width="${W}" height="${H}" fill="#C9D5E3"/>` + cloud(200, 46, 2.2, "#8E9CAE") +
    [[120, 110], [170, 132], [230, 104], [280, 136], [200, 158], [150, 168], [262, 172]].map(([x, y]) => drop(x, y, 1.3, "#4A90D9")).join("") +
    `<ellipse cx="200" cy="212" rx="120" ry="16" fill="#8FB8E0"/><ellipse cx="200" cy="212" rx="50" ry="7" fill="none" stroke="#DCEBF8" stroke-width="3"/><ellipse cx="200" cy="212" rx="86" ry="11" fill="none" stroke="#DCEBF8" stroke-width="2"/>`),

  youdianr: svg(plain("#F2F6FB") + cloud(120, 78, 1.3, "#AAB6C4") + drop(108, 118, 0.9) + drop(134, 128, 0.9) +
    `<g transform="translate(258 52)"><rect x="0" y="0" width="34" height="130" rx="10" fill="#fff" stroke="#C9D6E3" stroke-width="3"/><rect x="5" y="100" width="24" height="25" rx="5" fill="#2FA4E7"/>${[26, 52, 78].map((y) => `<line x1="6" y1="${y}" x2="28" y2="${y}" stroke="#D6E2EE" stroke-width="2"/>`).join("")}</g>` +
    place(322, 230, 0.78, girl3({ left: "palm", eyes: "happy" })) + `<path d="M226 160 l-16 12 l16 12" stroke="#2FA4E7" stroke-width="4" fill="none" stroke-linecap="round"/>`),

  juede: svg(plain("#EEF4FF") + place(150, 228, 1.02, girl({ left: "front", right: "palm" })) +
    `<g><circle cx="226" cy="98" r="5" fill="#fff" stroke="#C9D6E3" stroke-width="2"/><circle cx="244" cy="80" r="8" fill="#fff" stroke="#C9D6E3" stroke-width="2"/><ellipse cx="310" cy="64" rx="64" ry="44" fill="#fff" stroke="#C9D6E3" stroke-width="2"/></g>` +
    thermometer(290, 92, 0.55, 0.2) + flake(326, 60, 1.3) + flake(346, 84, 0.9)),

  leng: svg(snowyDay() + snow(55) + place(200, 230, 1.05, liuxiaoxue({ shirt: "#3D5A80", skirt: "#2D3142", left: "front", right: "front", eyes: "happy" }) + frownKid +
    `<path d="M-24 -76 Q0 -66 24 -76 L22 -66 Q0 -58 -22 -66Z" fill="#E5484D"/>`) +
    `<g stroke="#7FB3E6" stroke-width="3" fill="none" stroke-linecap="round"><path d="M140 120 q-6 6 0 12 q6 6 0 12"/><path d="M128 116 q-6 6 0 12 q6 6 0 12"/><path d="M260 120 q6 6 0 12 q-6 6 0 12"/><path d="M272 116 q6 6 0 12 q-6 6 0 12"/></g>`),

  xia: svg(`<rect width="${W}" height="${H}" fill="#DCE6F0"/>` + cloud(140, 54, 1.6, "#9AA7B6") + cloud(272, 50, 1.4, "#A9B5C3") +
    drop(110, 120, 1) + drop(150, 140, 1) + drop(180, 112, 1) + flake(250, 118, 1.1) + flake(290, 142, 1.1) + flake(320, 112, 1.1) +
    `<g transform="translate(206 160)"><rect x="-9" y="-40" width="18" height="40" rx="4" fill="#E5484D"/><path d="M-24 -4 L0 26 L24 -4Z" fill="#E5484D"/></g>`),

  xue: svg(snowyDay() + snow(70) + snowman(150, 214, 1.1) + place(270, 226, 0.9, liuxiaoming({ left: "up", right: "wave", mouth: "open", eyes: "happy" })) + flake(330, 70, 1.2, "#fff")),

  lai: svg(outdoor() + place(300, 226, 0.95, girl2({ left: "palm", mouth: "open" })) + place(108, 226, 0.92, boy({ right: "down", left: "down", eyes: "happy" })) + arrow(160, 150, 90, "#22A565") + waveLines(266, 90, -1)),

  gongsi: svg(outdoor({ building: false, tree: false }) + office2(200, 214, 1) + place(318, 226, 0.78, wangyixue({ right: "wave", mouth: "open" })) + place(90, 226, 0.78, yangtongle({ left: "down", right: "down" }))),

  shengbing: svg(room("#FFF1E8") + sickInBed(180, 176, 1.15, { hair: "bob" }) + thermometer(352, 120, 0.7, 0.9) + `<g fill="#7EC8F2">${drop(70, 74, 0.7, "#7EC8F2")}</g>`),

  kanbing: svg(hospital() + `<rect x="150" y="150" width="140" height="10" rx="3" fill="#C98B5A"/><rect x="160" y="160" width="10" height="40" fill="#A86B3F"/><rect x="270" y="160" width="10" height="40" fill="#A86B3F"/>` +
    place(120, 238, 0.86, yangtongle({ shirt: "#2D3142", left: "front", right: "front" }) + maskAdult) +
    place(300, 238, 0.86, huyisheng({ left: "point", mouth: "open", tag: "" }) + steth)),

  bing: svg(room("#FFF4EE") + place(180, 232, 0.92, yangtongle({ shirt: "#2D3142", left: "palm", right: "front" }) + maskAdult) +
    thermometer(290, 150, 0.85, 0.92) + `<g fill="#7EC8F2">${drop(222, 66, 0.8, "#7EC8F2")}${drop(236, 84, 0.6, "#7EC8F2")}</g>`),

  yidianr: svg(plain("#FFF7EC") + glass(140, 200, 1.5, 0.85) + glass(270, 200, 1.5, 0.15) +
    `<path d="M310 184 h14 v-12" stroke="#E5484D" stroke-width="4" fill="none" stroke-linecap="round"/>` + sparkle(318, 150, 0.9, "#E5484D") + `<ellipse cx="140" cy="206" rx="34" ry="6" fill="#000" opacity=".1"/><ellipse cx="270" cy="206" rx="34" ry="6" fill="#000" opacity=".1"/>`),

  yao: svg(plain("#F1F8F6") + bottle(140, 196, 1.5) + pills(270, 158, 1.4)),

  tian2: svg(plain("#FFF6E8") + calendar(200, 142, 1.35) + sun(200, 140, 26)),

  hui: svg(outdoor({ building: false }) + house(316, 214, 1.15) + place(140, 226, 0.95, yangtongle({ right: "point", mouth: "open" })) +
    `<path d="M168 118 Q232 70 268 118" stroke="#22A565" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M256 106 L272 124 L248 126Z" fill="#22A565"/>`),

  zai: svg(plain("#FFF6E8") + `<rect x="22" y="36" width="150" height="160" rx="16" fill="#fff" stroke="#E7D8C2" stroke-width="2"/><rect x="228" y="36" width="150" height="160" rx="16" fill="#fff" stroke="#E7D8C2" stroke-width="2"/>` +
    `<circle cx="44" cy="58" r="15" fill="#2FA4E7"/><text x="44" y="64" text-anchor="middle" font-family="Arial" font-weight="800" font-size="17" fill="#fff">1</text><circle cx="250" cy="58" r="15" fill="#E5484D"/><text x="250" y="64" text-anchor="middle" font-family="Arial" font-weight="800" font-size="17" fill="#fff">2</text>` +
    house(97, 176, 0.95) + mug(303, 172, 1.4) + arrow(178, 116, 44, "#F2781F")),

  he: svg(plain("#EEF6FF") + place(200, 230, 1.12, girl({ left: "hold", right: "hold", eyes: "happy" }) + `<g transform="translate(0 -88)"><path d="M-13 -16 L13 -16 L10 14 L-10 14Z" fill="#EAF6FF" stroke="#9FC9E6" stroke-width="2.5"/><path d="M-11 -6 L11 -6 L10 14 L-10 14Z" fill="#7EC8F2" opacity=".8"/></g>`) + drop(268, 92, 0.8, "#7EC8F2")),

  re: svg(`<rect width="${W}" height="${H}" fill="#FFF0E2"/>` + sun(330, 56, 26) + mug(170, 200, 1.9, "#E5484D") + thermometer(292, 196, 1, 0.95) +
    `<g stroke="#F2781F" stroke-width="3" fill="none" stroke-linecap="round" opacity=".7"><path d="M60 80 q8 -10 0 -20 q-8 -10 0 -20"/><path d="M76 92 q8 -10 0 -20 q-8 -10 0 -20"/></g>`),

  shui: svg(plain("#EAF6FF") + glass(200, 208, 2.4, 0.78) + drop(286, 96, 1.4, "#4A90D9") + sparkle(124, 76, 0.9, "#7EC8F2")),

  intro: svg(snowyDay() + snow(70) + snowman(200, 212, 1) + place(108, 226, 0.92, liuxiaoxue({ right: "wave", mouth: "open", eyes: "happy" })) + place(300, 226, 0.88, liuxiaoming({ left: "up", mouth: "open" }))),

  "scene-phone": svg(room("#FFF1E0") + `<rect x="200" y="0" width="200" height="${H}" fill="#EAF0F6"/><rect x="200" y="186" width="200" height="${H - 186}" fill="#CFD8E2"/>` +
    windowRain(250, 24, 120, 120) + `<rect x="34" y="40" width="80" height="60" rx="4" fill="#fff"/><rect x="40" y="46" width="68" height="48" rx="3" fill="#BFE6FF"/>` +
    place(110, 238, 0.86, wangyixue({ right: "palm", mouth: "open" }) + phoneAdult(1)) +
    place(310, 238, 0.86, wangyifei({ left: "palm", right: "front", shirt: "#F4F4F4", collar: "#E3ECF6" }) + phoneAdult(-1)) +
    `<line x1="200" y1="0" x2="200" y2="${H}" stroke="#fff" stroke-width="6"/>`),

  "scene-lift": svg(elevator() + place(118, 238, 0.86, wangyixue({ shirt: "#C98B5A", left: "down", right: "palm", mouth: "open" })) +
    place(296, 238, 0.86, yangtongle({ shirt: "#2D3142", left: "front", right: "palm" }) + maskAdult)),

  "scene-hospital": svg(hospital() + `<rect x="150" y="150" width="140" height="10" rx="3" fill="#C98B5A"/><rect x="160" y="160" width="10" height="40" fill="#A86B3F"/><rect x="270" y="160" width="10" height="40" fill="#A86B3F"/>` +
    place(110, 238, 0.86, yangtongle({ shirt: "#2D3142", left: "front", right: "front" }) + maskAdult) + mug(220, 148, 0.6, "#fff", true) +
    place(310, 238, 0.86, huyisheng({ left: "palm", mouth: "open", tag: "" }) + steth)),

  "sp-rain": svg(rainyDay() + rain(90) + `<g fill="#3F8A4F">${[[80, 150], [200, 140], [320, 152]].map(([x, y]) => `<rect x="${x - 6}" y="${y}" width="12" height="40" fill="#8A5A3C"/><ellipse cx="${x}" cy="${y - 8}" rx="40" ry="36"/>`).join("")}</g>` + rain(40, "#7FA7D6")),

  "sp-sun": svg(`<defs><linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5BB6F0"/><stop offset="1" stop-color="#CBEBFF"/></linearGradient></defs><rect width="${W}" height="${H}" fill="url(#sk)"/>` +
    sun(200, 104, 40) + cloud(70, 60, 1.3, "#fff") + cloud(330, 170, 1.6, "#fff") + cloud(80, 190, 1.2, "#fff")),

  "sp-sick": svg(room("#F6F0FF") + sickInBed(180, 176, 1.15, { hair: "short", hairColor: "#3B2A22", blanket: "#9DB4A6" }) + mug(356, 176, 0.7, "#2FA4E7", false)),
};

const portraits = {
  "avatar-wangyixue": portrait(wangyixue({ mouth: "open" }), { bg: "#FFE3E0", scale: 1.2, y: 288 }),
  "avatar-wangyifei": portrait(wangyifei({ eyes: "happy", mouth: "open" }), { bg: "#FFE9D6", scale: 1.2, y: 288 }),
  "avatar-yangtongle": portrait(yangtongle({ mouth: "open" }), { bg: "#DDF6F2", scale: 1.2, y: 288 }),
  "avatar-hu": portrait(huyisheng({ mouth: "open", tag: "" }) + steth, { bg: "#E3F8EC", scale: 1.2, y: 288 }),
};

for (const [name, content] of Object.entries({ ...scenes, ...portraits })) writeFileSync(`${out}${name}.svg`, content);
console.log(`Wrote ${Object.keys(scenes).length + Object.keys(portraits).length} illustrations to lessons/hsk1-12/img/`);
void heart;
