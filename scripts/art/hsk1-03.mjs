// Illustrations for HSK 1 Lesson 3 «我是中国人». Run: node scripts/art/hsk1-03.mjs
import { writeFileSync, mkdirSync } from "node:fs";
import { liwen, baijiayue, annie, chentianzhong, wangyixue, wangyifei, boy, boy2, girl, girl2, girl3 } from "./cast.mjs";
import { svg, place, person, portrait, outdoor, classroom, office, plain, sparkle, heart, waveLines, desk, openBook, W, H } from "./kit.mjs";

const out = new URL("../../lessons/hsk1-03/img/", import.meta.url).pathname;
mkdirSync(out, { recursive: true });

// Chen Tianzhong's girlfriend from Thailand (only in this lesson).
const thaiGirl = (o = {}) => person({ kind: "adult", hair: "long", hairColor: "#1B1412", shirt: "#FFC53D", skirt: "#E5484D", shoes: "#5B3A29", ...o });

/* ---------- Local props ---------- */

function flag(country, x, y, w = 120, pole = true) {
  const h = w * 2 / 3;
  let body = "";
  if (country === "cn") {
    const star = (cx, cy, r, rot = 0) => {
      const pts = Array.from({ length: 10 }, (_, i) => { const a = (Math.PI / 5) * i - Math.PI / 2 + rot; const rr = i % 2 ? r * 0.4 : r; return `${(cx + rr * Math.cos(a)).toFixed(1)},${(cy + rr * Math.sin(a)).toFixed(1)}`; }).join(" ");
      return `<polygon points="${pts}" fill="#FFDE00"/>`;
    };
    body = `<rect width="${w}" height="${h}" fill="#DE2910"/>` + star(w * 0.17, h * 0.25, w * 0.1) +
      [[0.33, 0.1], [0.4, 0.2], [0.4, 0.35], [0.33, 0.45]].map(([sx, sy]) => star(w * sx, h * sy, w * 0.035, 0.4)).join("");
  } else if (country === "fr") {
    body = `<rect width="${w / 3}" height="${h}" fill="#0055A4"/><rect x="${w / 3}" width="${w / 3}" height="${h}" fill="#FFFFFF"/><rect x="${2 * w / 3}" width="${w / 3}" height="${h}" fill="#EF4135"/>`;
  } else if (country === "th") {
    const s = h / 6;
    body = `<rect width="${w}" height="${h}" fill="#A51931"/><rect y="${s}" width="${w}" height="${4 * s}" fill="#F4F5F8"/><rect y="${2 * s}" width="${w}" height="${2 * s}" fill="#2D2A4A"/>`;
  }
  const wave = `<g transform="translate(${x} ${y})"><g>${body}</g><rect width="${w}" height="${h}" fill="none" stroke="#00000022" stroke-width="2"/></g>`;
  return (pole ? `<rect x="${x - 6}" y="${y - 6}" width="6" height="${h + 120}" rx="3" fill="#8B5A2B"/><circle cx="${x - 3}" cy="${y - 8}" r="5" fill="#FFC53D"/>` : "") + wave;
}

function globe(cx, cy, r) {
  return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#4FB3F0"/>
  <path d="M${cx - r * 0.6} ${cy - r * 0.5} q${r * 0.3} -${r * 0.25} ${r * 0.55} 0 q${r * 0.1} ${r * 0.35} -${r * 0.2} ${r * 0.55} q-${r * 0.3} ${r * 0.1} -${r * 0.35} -${r * 0.55}Z" fill="#6CC46B"/>
  <path d="M${cx + r * 0.1} ${cy - r * 0.75} q${r * 0.5} 0 ${r * 0.6} ${r * 0.35} q-${r * 0.1} ${r * 0.45} -${r * 0.45} ${r * 0.4} q-${r * 0.25} -${r * 0.35} -${r * 0.15} -${r * 0.75}Z" fill="#6CC46B"/>
  <path d="M${cx - r * 0.2} ${cy + r * 0.25} q${r * 0.45} -${r * 0.05} ${r * 0.5} ${r * 0.3} q-${r * 0.1} ${r * 0.3} -${r * 0.35} ${r * 0.25} q-${r * 0.2} -${r * 0.25} -${r * 0.15} -${r * 0.55}Z" fill="#6CC46B"/>
  <ellipse cx="${cx}" cy="${cy}" rx="${r * 0.45}" ry="${r}" fill="none" stroke="#ffffff88" stroke-width="2"/>
  <line x1="${cx - r}" y1="${cy}" x2="${cx + r}" y2="${cy}" stroke="#ffffff88" stroke-width="2"/>
  <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#2B7BB9" stroke-width="3"/>`;
}

const phone = (x, y, s = 1, screen = "") =>
  `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-13" y="-22" width="26" height="44" rx="5" fill="#2D3142"/><rect x="-10.5" y="-18" width="21" height="34" rx="2" fill="#BDE6FF"/>${screen}<circle cx="0" cy="18.5" r="1.8" fill="#6B7280"/></g>`;

const bubble = (x, y, text, w = 56, h = 46, color = "#FFFFFF", tail = "left") => {
  const tx = tail === "left" ? x - w / 2 + 10 : x + w / 2 - 10;
  return `<g><rect x="${x - w / 2}" y="${y - h / 2}" width="${w}" height="${h}" rx="16" fill="${color}" stroke="#E7D8C2" stroke-width="2"/><path d="M${tx - 6} ${y + h / 2 - 2} L${tx} ${y + h / 2 + 12} L${tx + 8} ${y + h / 2 - 2}Z" fill="${color}"/>` +
    `<text x="${x}" y="${y + 12}" text-anchor="middle" font-family="Arial, sans-serif" font-size="34" font-weight="900" fill="#E5484D">${text}</text></g>`;
};

const thought = (x, y, inner, r = 46) =>
  `<g><circle cx="${x - r * 0.9}" cy="${y + r * 1.05}" r="6" fill="#fff" stroke="#E7D8C2" stroke-width="2"/><circle cx="${x - r * 0.65}" cy="${y + r * 0.75}" r="9" fill="#fff" stroke="#E7D8C2" stroke-width="2"/>` +
  `<ellipse cx="${x}" cy="${y}" rx="${r * 1.25}" ry="${r}" fill="#fff" stroke="#E7D8C2" stroke-width="2"/>${inner}</g>`;

const papers = (x, y, n = 6) => Array.from({ length: n }, (_, i) =>
  `<rect x="${x + (i % 3) * 16 - 24}" y="${y - Math.floor(i / 3) * 4 - i * 3}" width="30" height="20" rx="2" fill="#fff" stroke="#C9B79C" stroke-width="1.5" transform="rotate(${(i * 23) % 40 - 20} ${x} ${y})"/>`).join("");

const sweat = (x, y) => `<path d="M${x} ${y} q-5 8 0 11 q5 -3 0 -11Z" fill="#7CC8F2"/>`;

function cafe() {
  return `<rect width="${W}" height="${H}" fill="#FFFFFF"/>
  ${[0, 1, 2, 3, 4, 5, 6, 7].map((i) => `<rect x="${i * 54}" y="0" width="26" height="170" fill="#2F2F3A" opacity=".85"/>`).join("")}
  <rect y="170" width="${W}" height="${H - 170}" fill="#E9E2D6"/>
  ${Array.from({ length: 10 }, (_, i) => `<path d="M${i * 44} 170 l22 70 M${i * 44 + 44} 170 l-22 70" stroke="#D3C8B6" stroke-width="2"/>`).join("")}`;
}
const cafeTable = (x, y) => `<g><ellipse cx="${x}" cy="${y}" rx="62" ry="12" fill="#6F5845"/><rect x="${x - 4}" y="${y}" width="8" height="52" fill="#4A3B2F"/><path d="M${x - 30} ${y + 52} L${x + 30} ${y + 52}" stroke="#4A3B2F" stroke-width="5" stroke-linecap="round"/>
  <g fill="#4FA36B"><path d="M${x - 30} ${y - 4} h16 v-8 q-8 -6 -16 0Z"/><path d="M${x + 16} ${y - 4} h16 v-8 q-8 -6 -16 0Z"/></g>
  <rect x="${x - 6}" y="${y - 30}" width="12" height="26" rx="5" fill="#fff" stroke="#ddd"/><circle cx="${x - 4}" cy="${y - 36}" r="6" fill="#fff"/><circle cx="${x + 5}" cy="${y - 34}" r="5" fill="#fff"/></g>`;

const plainCard = (inner, color = "#FFF6E8") => svg(plain(color) + inner);

/* ---------- Scenes ---------- */

const scenes = {
  // Proper nouns: flags and the Chinese language
  zhongguo: svg(outdoor({ building: false, tree: false }) + flag("cn", 150, 40, 150) + sparkle(330, 70, 1.2)),
  faguo: svg(outdoor({ building: false, tree: false }) + flag("fr", 150, 40, 150) +
    `<path d="M330 186 L346 70 L362 186 M336 150 h20 M340 118 h12" stroke="#7A6E62" stroke-width="5" fill="none" stroke-linejoin="round"/>`),
  taiguo: svg(outdoor({ building: false, tree: false }) + flag("th", 150, 40, 150) +
    `<g transform="translate(332 170)"><ellipse cx="0" cy="0" rx="34" ry="24" fill="#9AA3B0"/><circle cx="-30" cy="-12" r="18" fill="#9AA3B0"/><path d="M-44 -6 q-10 20 4 28" stroke="#9AA3B0" stroke-width="8" fill="none" stroke-linecap="round"/><rect x="-24" y="14" width="10" height="20" fill="#9AA3B0"/><rect x="14" y="14" width="10" height="20" fill="#9AA3B0"/><circle cx="-34" cy="-16" r="2.5" fill="#333"/><ellipse cx="-22" cy="-12" rx="7" ry="10" fill="#B7BEC8"/></g>`),
  zhongwen: svg(classroom({ board: "你好！" }) + place(300, 236, 0.92, wangyifei({ left: "point", props: [["pointer", -1]], mouth: "open" }))),

  // Text 1 words
  ren: svg(outdoor({ building: false }) + place(140, 226, 1, boy({ right: "wave", mouth: "open" })) + place(200, 232, 0.86, wangyixue({ mouth: "open" })) + place(262, 226, 1, girl3({ left: "wave", eyes: "happy" }))),
  de: svg(classroom() + place(180, 226, 1.05, girl({ left: "hold", right: "hold", props: [["books", 1]], bookColor: "#E5484D", eyes: "happy", mouth: "open" })) +
    `<path d="M228 92 q40 -30 70 10" stroke="#F2781F" stroke-width="4" fill="none" stroke-dasharray="6 6" stroke-linecap="round"/><path d="M292 96 l10 8 l-12 4Z" fill="#F2781F"/>` +
    place(320, 226, 0.9, boy2({ left: "point", mouth: "open" })) + heart(180, 62, 0.9)),

  // Text 2 words
  zhe: svg(classroom() + place(200, 228, 1.1, boy({ right: "point", left: "down", mouth: "open" })) + `<g transform="translate(276 126)"><rect x="-26" y="-20" width="52" height="40" rx="4" fill="#fff" stroke="#C98B5A" stroke-width="4"/><circle cx="0" cy="-2" r="9" fill="#FFDCC4"/><rect x="-10" y="7" width="20" height="10" rx="4" fill="#FF8FB1"/></g>` + sparkle(310, 92, 0.8)),
  shei: svg(plain("#EAF4FF") + `<g transform="translate(200 132)"><circle cx="0" cy="-40" r="34" fill="#5B6478"/><path d="M-50 70 q0 -64 50 -64 q50 0 50 64Z" fill="#5B6478"/></g>` + bubble(300, 64, "?", 62, 56) + bubble(108, 78, "?", 52, 48, "#FFF4D1", "right")),
  nvpengyou: svg(outdoor() + place(162, 232, 0.86, chentianzhong({ right: "front", eyes: "happy", mouth: "open" })) + place(236, 232, 0.86, thaiGirl({ left: "front", eyes: "happy", mouth: "open" })) + heart(200, 46, 1.4) + heart(226, 70, 0.7, "#FF8FB1")),
  na: svg(plain("#FFF6E8") + flag("cn", 40, 70, 90, false) + flag("fr", 155, 70, 90, false) + flag("th", 270, 70, 90, false) + bubble(200, 176, "?", 60, 52)),
  guo: svg(plain("#EAF4FF") + globe(200, 118, 82) + sparkle(320, 54, 1) + sparkle(84, 74, 0.7, "#FF8FB1")),
  ta: svg(outdoor({ building: false }) + place(130, 226, 0.9, boy2({})) + place(216, 232, 0.9, annie({ right: "wave", mouth: "open", eyes: "happy" })) +
    `<path d="M300 70 l-34 34" stroke="#E5484D" stroke-width="6" stroke-linecap="round"/><path d="M262 92 l2 16 l14 -4Z" fill="#E5484D"/>` + place(312, 226, 0.9, boy({}))),

  // Text 3 words
  wei: svg(office() + place(200, 238, 0.95, wangyixue({ right: "up", mouth: "open" }) + phone(30, -168, 1.1)) + waveLines(240, 62, 1, "#2FA4E7")),
  jiejie: svg(outdoor() + place(170, 230, 0.95, liuGirl({ right: "front" })) + place(244, 224, 0.82, girl2({ left: "up", eyes: "happy", mouth: "open" })) + heart(206, 70, 0.8)),
  gongzuo: svg(office() + place(220, 238, 0.95, wangyixue({ left: "front", right: "front", mouth: "smile" }))),
  hai: svg(office().replace('fill="#EAF4FF"', 'fill="#3B4A6B"') + `<circle cx="340" cy="44" r="18" fill="#FFE27A"/><circle cx="348" cy="38" r="16" fill="#3B4A6B"/>` +
    `<g fill="#FFF"><circle cx="300" cy="30" r="2"/><circle cx="380" cy="80" r="2"/><circle cx="260" cy="60" r="1.6"/></g>` + place(220, 238, 0.95, wangyifei({ left: "front", right: "front", eyes: "open" })) + sweat(250, 84)),
  mang: svg(office() + papers(120, 150, 6) + place(220, 238, 0.95, liwen({ left: "up", right: "up", mouth: "open" })) + sweat(250, 70) + sweat(186, 78) + papers(310, 140, 6)),
  ma: svg(plain("#FFF6E8") + place(150, 222, 1.05, girl3({ right: "palm", mouth: "open" })) + bubble(276, 84, "?", 90, 78)),
  dui: svg(outdoor({ building: false }) + place(140, 226, 1.05, boy({ right: "thumb", eyes: "happy", mouth: "open" })) +
    `<circle cx="290" cy="110" r="58" fill="#22A565"/><path d="M262 112 l20 22 l38 -44" stroke="#fff" stroke-width="14" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`),
  tai: svg(outdoor({ building: false }) + place(200, 226, 1, boy2({ left: "up", right: "up", mouth: "open" }) +
    Array.from({ length: 5 }, (_, i) => `<rect x="${-30 + (i % 2) * 6}" y="${-160 - i * 13}" width="60" height="13" rx="3" fill="${["#E5484D", "#2FA4E7", "#FFC53D", "#22A565"][i % 4]}"/>`).join("")) + sweat(232, 132) + sweat(170, 140)),
  women: svg(outdoor() + [[130, girl], [200, boy], [270, girl2]].map(([x, f]) => place(x, 226, 0.95, f({ left: "front", right: "front", eyes: "happy", mouth: "open" }))).join("") + sparkle(200, 60, 1)),
  xiang: svg(classroom() + place(130, 228, 1, girl({ left: "hold", right: "hold", eyes: "open" })) +
    thought(290, 80, place(270, 120, 0.42, wangyixue({ mouth: "open" })) + place(314, 120, 0.42, wangyifei({ mouth: "open" })) + heart(292, 56, 0.6), 50)),

  // Dialogue scenes and the intro picture
  "scene-cafe": svg(cafe() + cafeTable(200, 176) + place(120, 236, 0.86, baijiayue({ right: "palm", mouth: "open" })) + place(286, 236, 0.86, liwen({ left: "wave", eyes: "happy", mouth: "open" }))),
  "scene-photo": svg(classroom() + place(150, 236, 0.86, annie({ right: "point", mouth: "open" })) + place(262, 236, 0.86, chentianzhong({ left: "hold", right: "hold", eyes: "happy", mouth: "open" }) +
    phone(0, -100, 1, `<circle cx="0" cy="-4" r="5" fill="#FFDCC4"/><rect x="-6" y="2" width="12" height="7" rx="3" fill="#FF8FB1"/>`))),
  "scene-call": svg(plain("#FCE9D9") + `<rect x="0" y="0" width="${W}" height="${H}" fill="#F7D6B9" opacity=".5"/>` +
    place(118, 236, 0.92, wangyixue({ right: "up", mouth: "open" }) + phone(31, -165, 1.15, "")) +
    `<g transform="translate(290 112)"><rect x="-58" y="-86" width="116" height="172" rx="16" fill="#2D3142"/><rect x="-50" y="-76" width="100" height="148" rx="8" fill="#DCEFFF"/></g>` +
    `<clipPath id="scr"><rect x="240" y="36" width="100" height="148" rx="8"/></clipPath><g clip-path="url(#scr)">${place(290, 218, 0.78, wangyifei({ right: "wave", eyes: "happy", mouth: "open" }))}</g>` + waveLines(170, 66, 1, "#2FA4E7")),

  // Speaking pictures from the book's exercise and classroom activity
  "speak-chen": svg(outdoor({ building: false }) + `<g fill="#3F9B5A"><circle cx="300" cy="80" r="40"/><circle cx="350" cy="96" r="30"/><rect x="316" y="100" width="10" height="80" fill="#8B5A2B"/></g>` + place(190, 236, 0.95, chentianzhong({ left: "front", right: "front", mouth: "smile" }))),
  "speak-wang": svg(office() + desk(220, 168, 150) + openBook(240, 162, 1.2) + place(220, 214, 0.86, wangyifei({ left: "front", right: "front", mouth: "smile" }))),
  "speak-group": svg(classroom() + [[90, baijiayue, "wave"], [170, chentianzhong, "down"], [250, annie, "down"], [330, liwen, "down"]].map(([x, f, pose]) => place(x, 236, 0.72, f({ right: pose, mouth: pose === "wave" ? "open" : "smile", eyes: pose === "wave" ? "open" : "happy" }))).join("")),
};

function liuGirl(o) { return person({ kind: "adult", hair: "bob", hairColor: "#2B1E18", shirt: "#7C5CFF", skirt: "#2D3142", shoes: "#2D3142", eyes: "happy", mouth: "open", ...o }); }

// Full-body cards for the sorting game (one person on a soft background).
const card = (f, color, opts = {}) => svg(plain(color) + place(200, 236, 0.92, f({ mouth: "open", ...opts })));
const cards = {
  "card-liwen": card(liwen, "#FFF1EE", { right: "wave" }),
  "card-baijiayue": card(baijiayue, "#EEF3FF", { right: "wave" }),
  "card-chentianzhong": card(chentianzhong, "#FFF6E0", { right: "wave" }),
  "card-thaigirl": card(thaiGirl, "#FFF6E0", { left: "wave", eyes: "happy" }),
  "card-wangyifei": card(wangyifei, "#FFF1EE", { right: "wave", eyes: "happy" }),
  "card-wangyixue": card(wangyixue, "#FFF1EE", { left: "wave" }),
};

const portraits = {
  "avatar-liwen": portrait(liwen({ mouth: "open" }), { bg: "#DDF0FF", scale: 1.2, y: 288 }),
  "avatar-baijiayue": portrait(baijiayue({ mouth: "open" }), { bg: "#ECE6FF", scale: 1.2, y: 288 }),
  "avatar-annie": portrait(annie({ mouth: "open" }), { bg: "#DFF5E6", scale: 1.2, y: 288 }),
  "avatar-chentianzhong": portrait(chentianzhong({ mouth: "open" }), { bg: "#FFE9D6", scale: 1.2, y: 288 }),
  "avatar-wangyixue": portrait(wangyixue({ mouth: "open" }), { bg: "#FFE3E0", scale: 1.2, y: 288 }),
  "avatar-wangyifei": portrait(wangyifei({ eyes: "happy", mouth: "open" }), { bg: "#FFE3E0", scale: 1.2, y: 288 }),
};

for (const [name, content] of Object.entries({ ...scenes, ...cards, ...portraits })) writeFileSync(`${out}${name}.svg`, content);
console.log(`Wrote ${Object.keys(scenes).length + Object.keys(cards).length + Object.keys(portraits).length} illustrations to lessons/hsk1-03/img/`);
