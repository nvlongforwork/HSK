// A small vector drawing kit for lesson illustrations: chibi characters, props and backgrounds.
// Characters are drawn around their feet at (0, 0); `place` moves and scales them.

export const W = 400;
export const H = 240;

const SKIN = "#FFDCC4";
const SKIN_EDGE = "#E9B596";
const INK = "#3A2A22";
const BLUSH = "#FF9AA6";

const n = (v) => Math.round(v * 10) / 10;

export function svg(body, { w = W, h = H, defs = "" } = {}) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">` +
    `<defs>${defs}</defs>${body}</svg>\n`;
}

export const place = (x, y, s, inner, flip = false) =>
  `<g transform="translate(${n(x)} ${n(y)}) scale(${flip ? -s : s} ${s})">${inner}</g>`;

/* ---------- Backgrounds ---------- */

export function outdoor({ evening = false, building = true, tree = true } = {}) {
  const sky = evening ? ["#FFC98F", "#FFE7C7"] : ["#A9DEFF", "#E6F6FF"];
  return `<defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${sky[0]}"/><stop offset="1" stop-color="${sky[1]}"/></linearGradient></defs>
  <rect width="${W}" height="${H}" fill="url(#sky)"/>
  ${evening ? '<circle cx="330" cy="62" r="26" fill="#FFB25C" opacity=".85"/>' : '<circle cx="345" cy="40" r="18" fill="#FFE27A"/>'}
  <g fill="#fff" opacity=".9"><ellipse cx="70" cy="40" rx="30" ry="11"/><ellipse cx="92" cy="33" rx="20" ry="11"/><ellipse cx="250" cy="28" rx="24" ry="9"/><ellipse cx="268" cy="22" rx="15" ry="9"/></g>
  ${building ? `<g><rect x="250" y="92" width="150" height="80" fill="#FFF1DC"/><path d="M240 96 L325 62 L410 96 Z" fill="#E5484D"/>
    <g fill="#9FD3F5">${[268, 300, 350, 382].map((x) => `<rect x="${x}" y="110" width="18" height="16" rx="2"/><rect x="${x}" y="138" width="18" height="16" rx="2"/>`).join("")}</g>
    <rect x="322" y="132" width="22" height="40" rx="3" fill="#B97A4A"/></g>` : ""}
  <path d="M0 168 Q100 150 200 162 T400 158 V${H} H0 Z" fill="#BFE3A1"/>
  <path d="M0 186 Q120 176 230 186 T400 182 V${H} H0 Z" fill="#A6D88A"/>
  ${tree ? `<g><rect x="34" y="96" width="12" height="78" rx="5" fill="#9A6B47"/>
    <g fill="#FFC1D2"><circle cx="40" cy="86" r="30"/><circle cx="16" cy="104" r="20"/><circle cx="66" cy="102" r="22"/><circle cx="42" cy="62" r="20"/></g>
    <g fill="#FF8FB1">${[[24, 80], [54, 72], [60, 100], [30, 108], [44, 92], [12, 96]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3.5"/>`).join("")}</g></g>` : ""}`;
}

export function classroom({ board = "", boardPinyin = "" } = {}) {
  return `<rect width="${W}" height="${H}" fill="#FFF4E2"/>
  <rect y="150" width="${W}" height="40" fill="#F7DDB8"/>
  <rect y="186" width="${W}" height="${H - 186}" fill="#E7BE91"/>
  <g stroke="#D9A672" stroke-width="2" opacity=".6">${[30, 90, 150, 210, 270, 330, 390].map((x) => `<line x1="${x}" y1="186" x2="${x - 20}" y2="${H}"/>`).join("")}</g>
  <rect x="44" y="34" width="190" height="96" rx="6" fill="#A8743F"/>
  <rect x="51" y="41" width="176" height="82" rx="3" fill="#2F6B52"/>
  ${board ? `<text x="139" y="${boardPinyin ? 82 : 92}" text-anchor="middle" font-family="'PingFang SC','Microsoft YaHei','Noto Sans CJK SC',sans-serif" font-size="30" font-weight="700" fill="#F2F7EF">${board}</text>` : ""}
  ${boardPinyin ? `<text x="139" y="108" text-anchor="middle" font-family="Arial, sans-serif" font-size="16" fill="#CFE8D6">${boardPinyin}</text>` : ""}
  <rect x="270" y="38" width="96" height="78" rx="5" fill="#FFFFFF"/><rect x="276" y="44" width="84" height="66" rx="3" fill="#BFE6FF"/>
  <line x1="318" y1="44" x2="318" y2="110" stroke="#fff" stroke-width="4"/><line x1="276" y1="77" x2="360" y2="77" stroke="#fff" stroke-width="4"/>
  <circle cx="250" cy="22" r="11" fill="#fff" stroke="#E5484D" stroke-width="3"/><path d="M250 15 V22 H256" stroke="${INK}" stroke-width="2" fill="none" stroke-linecap="round"/>`;
}

export function office() {
  return `<rect width="${W}" height="${H}" fill="#EAF4FF"/>
  <rect y="178" width="${W}" height="${H - 178}" fill="#CFDDEA"/>
  <rect x="24" y="30" width="110" height="98" rx="4" fill="#C98B5A"/>
  ${[44, 76, 108].map((y) => `<rect x="30" y="${y - 10}" width="98" height="4" fill="#A86B3F"/>`).join("")}
  <g>${[["#E5484D", 34], ["#2FA4E7", 46], ["#FFC53D", 58], ["#22A565", 70], ["#7C5CFF", 84]].map(([c, x]) => `<rect x="${x}" y="40" width="10" height="24" rx="2" fill="${c}"/>`).join("")}
  ${[["#22A565", 36], ["#E5484D", 50], ["#2FA4E7", 66]].map(([c, x]) => `<rect x="${x}" y="72" width="12" height="24" rx="2" fill="${c}"/>`).join("")}</g>
  <rect x="150" y="150" width="140" height="10" rx="3" fill="#C98B5A"/><rect x="160" y="160" width="10" height="40" fill="#A86B3F"/><rect x="270" y="160" width="10" height="40" fill="#A86B3F"/>
  <rect x="190" y="104" width="62" height="42" rx="4" fill="#3B4252"/><rect x="194" y="108" width="54" height="32" rx="2" fill="#8FD3FF"/><rect x="216" y="146" width="10" height="5" fill="#3B4252"/>
  <g><rect x="342" y="140" width="26" height="22" rx="4" fill="#E38B5A"/><path d="M355 140 C340 118 334 104 346 96 C352 112 356 120 355 140 C356 116 362 104 372 98 C374 116 366 128 355 140Z" fill="#3FAE6A"/></g>`;
}

export function plain(color = "#FFF4E2") {
  return `<rect width="${W}" height="${H}" fill="${color}"/><path d="M0 190 Q200 176 400 190 V${H} H0 Z" fill="#F6DFC0"/>`;
}

/* ---------- Effects and props ---------- */

export const sparkle = (x, y, s = 1, color = "#FFC53D") =>
  `<path transform="translate(${x} ${y}) scale(${s})" d="M0 -10 C1.5 -2 2 -1.5 10 0 C2 1.5 1.5 2 0 10 C-1.5 2 -2 1.5 -10 0 C-2 -1.5 -1.5 -2 0 -10Z" fill="${color}"/>`;
export const heart = (x, y, s = 1, color = "#FF6B8B") =>
  `<path transform="translate(${x} ${y}) scale(${s})" d="M0 8 C-14 -2 -10 -14 0 -7 C10 -14 14 -2 0 8Z" fill="${color}"/>`;
export const note = (x, y, s = 1, color = "#7C5CFF") =>
  `<g transform="translate(${x} ${y}) scale(${s})" fill="${color}"><ellipse cx="0" cy="8" rx="5" ry="4"/><rect x="3.5" y="-10" width="2.5" height="18"/><path d="M6 -10 Q14 -6 12 2 Q10 -4 6 -4Z"/></g>`;
export const waveLines = (x, y, dir = 1, color = "#F2781F") =>
  `<g fill="none" stroke="${color}" stroke-width="2.5" stroke-linecap="round"><path d="M${x + dir * 10} ${y - 8} q${dir * 6} 8 0 16"/><path d="M${x + dir * 17} ${y - 12} q${dir * 9} 12 0 24"/></g>`;
export const arrow = (x, y, len = 50, color = "#E5484D") =>
  `<g><rect x="${x}" y="${y - 6}" width="${len - 16}" height="12" rx="6" fill="${color}"/><path d="M${x + len - 22} ${y - 16} L${x + len} ${y} L${x + len - 22} ${y + 16} Z" fill="${color}"/></g>`;
export const desk = (x, y, w = 110) =>
  `<g><rect x="${x - w / 2}" y="${y}" width="${w}" height="10" rx="3" fill="#C98B5A"/><rect x="${x - w / 2 + 6}" y="${y + 10}" width="${w - 12}" height="38" fill="#B57A4C"/></g>`;
export const openBook = (x, y, s = 1) =>
  `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-20 -4 Q-10 -9 0 -4 Q10 -9 20 -4 V6 Q10 1 0 6 Q-10 1 -20 6Z" fill="#fff" stroke="#D9C7AE" stroke-width="1.5"/><line x1="0" y1="-4" x2="0" y2="6" stroke="#D9C7AE" stroke-width="1.5"/></g>`;
export const glow = (x, y, rx, ry) =>
  `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#9EE7FF" opacity=".35"/><ellipse cx="${x}" cy="${y}" rx="${rx * 0.78}" ry="${ry * 0.82}" fill="#C9F3FF" opacity=".35"/>`;

function giftBox(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-14" y="-12" width="28" height="22" rx="3" fill="#E5484D"/><rect x="-16" y="-16" width="32" height="7" rx="2" fill="#F26B6F"/>
    <rect x="-3" y="-16" width="6" height="26" fill="#FFC53D"/><path d="M0 -16 C-10 -26 -16 -16 -4 -16 M0 -16 C10 -26 16 -16 4 -16" stroke="#FFC53D" stroke-width="3.5" fill="none" stroke-linecap="round"/></g>`;
}
function book(x, y, color = "#2FA4E7") {
  return `<g transform="translate(${x} ${y})"><rect x="-13" y="-10" width="26" height="20" rx="2" fill="${color}"/><rect x="-13" y="-10" width="5" height="20" fill="#000" opacity=".15"/><rect x="-5" y="-5" width="13" height="3" rx="1" fill="#fff" opacity=".8"/></g>`;
}

/* ---------- Characters ---------- */

const BODY = {
  kid: { r: 36, hy: -108, top: -74, bot: -30, w: 46, arm: 11, hand: 7 },
  adult: { r: 30, hy: -158, top: -126, bot: -62, w: 50, arm: 11, hand: 7 },
};

const POSES = {
  down: { e: [4, 18], h: [6, 36] },
  wave: { e: [17, -6], h: [21, -34] },
  up: { e: [9, -20], h: [11, -46] },
  thumb: { e: [17, 12], h: [22, -6] },
  front: { e: [5, 20], h: [-10, 28] },
  hold: { e: [9, 16], h: [-6, 22] },
  point: { e: [22, 2], h: [44, -4] },
  palm: { e: [18, 6], h: [27, -20] },
  hip: { e: [17, 14], h: [9, 26] },
  book: { e: [8, 18], h: [-4, 20] },
};

function face(r, hy, { eyes = "open", mouth = "smile", glasses = false, brows = null }) {
  const ex = r * 0.36, ey = hy + r * 0.12;
  let out = "";
  if (eyes === "happy") {
    out += [-1, 1].map((s) => `<path d="M${n(s * ex - r * 0.13)} ${n(ey + 2)} Q${n(s * ex)} ${n(ey - r * 0.16)} ${n(s * ex + r * 0.13)} ${n(ey + 2)}" stroke="${INK}" stroke-width="${n(r * 0.07)}" fill="none" stroke-linecap="round"/>`).join("");
  } else {
    out += [-1, 1].map((s) => `<ellipse cx="${n(s * ex)}" cy="${n(ey)}" rx="${n(r * 0.12)}" ry="${n(r * 0.16)}" fill="#2A1C16"/><circle cx="${n(s * ex - r * 0.035)}" cy="${n(ey - r * 0.06)}" r="${n(r * 0.05)}" fill="#fff"/><circle cx="${n(s * ex + r * 0.04)}" cy="${n(ey + r * 0.06)}" r="${n(r * 0.022)}" fill="#fff"/>`).join("");
  }
  if (brows) out += [-1, 1].map((s) => `<path d="M${n(s * ex - r * 0.16)} ${n(ey - r * 0.3)} Q${n(s * ex)} ${n(ey - r * 0.38)} ${n(s * ex + r * 0.16)} ${n(ey - r * 0.3)}" stroke="${brows}" stroke-width="${n(r * 0.09)}" fill="none" stroke-linecap="round"/>`).join("");
  if (glasses) out += [-1, 1].map((s) => `<circle cx="${n(s * ex)}" cy="${n(ey)}" r="${n(r * 0.22)}" fill="none" stroke="#6B4E3D" stroke-width="2"/>`).join("") + `<line x1="${n(-ex + r * 0.22)}" y1="${n(ey)}" x2="${n(ex - r * 0.22)}" y2="${n(ey)}" stroke="#6B4E3D" stroke-width="2"/>`;
  out += [-1, 1].map((s) => `<ellipse cx="${n(s * r * 0.58)}" cy="${n(hy + r * 0.4)}" rx="${n(r * 0.14)}" ry="${n(r * 0.08)}" fill="${BLUSH}" opacity=".75"/>`).join("");
  const my = hy + r * 0.47;
  if (mouth === "open") {
    out += `<path d="M${n(-r * 0.17)} ${n(my - 2)} Q0 ${n(my - 4)} ${n(r * 0.17)} ${n(my - 2)} Q${n(r * 0.14)} ${n(my + r * 0.24)} 0 ${n(my + r * 0.25)} Q${n(-r * 0.14)} ${n(my + r * 0.24)} ${n(-r * 0.17)} ${n(my - 2)}Z" fill="#9C3434"/><ellipse cx="0" cy="${n(my + r * 0.15)}" rx="${n(r * 0.09)}" ry="${n(r * 0.06)}" fill="#FF8C8C"/>`;
  } else if (mouth === "grin") {
    out += `<path d="M${n(-r * 0.2)} ${n(my - 1)} Q0 ${n(my + r * 0.22)} ${n(r * 0.2)} ${n(my - 1)}Z" fill="#9C3434"/>`;
  } else {
    out += `<path d="M${n(-r * 0.13)} ${n(my)} Q0 ${n(my + r * 0.14)} ${n(r * 0.13)} ${n(my)}" stroke="${INK}" stroke-width="${n(r * 0.065)}" fill="none" stroke-linecap="round"/>`;
  }
  return out;
}

function hairBack(style, r, hy, color) {
  switch (style) {
    case "bob": case "pigtails":
      return `<path d="M${n(-r * 1.12)} ${n(hy)} C${n(-r * 1.2)} ${n(hy - r * 1.25)} ${n(r * 1.2)} ${n(hy - r * 1.25)} ${n(r * 1.12)} ${n(hy)} L${n(r * 1.1)} ${n(hy + r * 0.72)} Q${n(r * 0.9)} ${n(hy + r * 0.86)} ${n(r * 0.7)} ${n(hy + r * 0.7)} L${n(-r * 0.7)} ${n(hy + r * 0.7)} Q${n(-r * 0.9)} ${n(hy + r * 0.86)} ${n(-r * 1.1)} ${n(hy + r * 0.72)}Z" fill="${color}"/>`;
    case "short":
      return `<path d="M${n(-r * 1.1)} ${n(hy + r * 0.28)} C${n(-r * 1.25)} ${n(hy - r * 1.25)} ${n(r * 1.25)} ${n(hy - r * 1.25)} ${n(r * 1.1)} ${n(hy + r * 0.28)} L${n(r * 0.95)} ${n(hy + r * 0.3)} L${n(-r * 0.95)} ${n(hy + r * 0.3)}Z" fill="${color}"/>`;
    case "bun":
      return `<circle cx="0" cy="${n(hy - r * 1.02)}" r="${n(r * 0.4)}" fill="${color}"/><path d="M${n(-r * 1.08)} ${n(hy + r * 0.1)} C${n(-r * 1.2)} ${n(hy - r * 1.2)} ${n(r * 1.2)} ${n(hy - r * 1.2)} ${n(r * 1.08)} ${n(hy + r * 0.1)} L${n(r * 1.0)} ${n(hy + r * 0.45)} L${n(-r * 1.0)} ${n(hy + r * 0.45)}Z" fill="${color}"/>`;
    case "long": case "xiaoyu":
      return `<path d="M${n(-r * 1.15)} ${n(hy - r * 0.1)} C${n(-r * 1.25)} ${n(hy - r * 1.3)} ${n(r * 1.25)} ${n(hy - r * 1.3)} ${n(r * 1.15)} ${n(hy - r * 0.1)} C${n(r * 1.3)} ${n(hy + r * 0.8)} ${n(r * 1.45)} ${n(hy + r * 1.6)} ${n(r * 1.05)} ${n(hy + r * 2.1)} Q${n(r * 0.4)} ${n(hy + r * 1.7)} 0 ${n(hy + r * 1.3)} Q${n(-r * 0.4)} ${n(hy + r * 1.7)} ${n(-r * 1.05)} ${n(hy + r * 2.1)} C${n(-r * 1.45)} ${n(hy + r * 1.6)} ${n(-r * 1.3)} ${n(hy + r * 0.8)} ${n(-r * 1.15)} ${n(hy - r * 0.1)}Z" fill="${color}"/>`;
    default:
      return "";
  }
}

function hairFront(style, r, hy, color) {
  const fringe = `M${n(-r * 1.06)} ${n(hy + r * 0.12)} C${n(-r * 1.15)} ${n(hy - r * 1.22)} ${n(r * 1.15)} ${n(hy - r * 1.22)} ${n(r * 1.06)} ${n(hy + r * 0.12)}`;
  switch (style) {
    case "short":
      return `<path d="${fringe} L${n(r * 0.9)} ${n(hy - r * 0.22)} L${n(r * 0.58)} ${n(hy - r * 0.4)} L${n(r * 0.32)} ${n(hy - r * 0.2)} L${n(r * 0.05)} ${n(hy - r * 0.42)} L${n(-r * 0.25)} ${n(hy - r * 0.22)} L${n(-r * 0.55)} ${n(hy - r * 0.42)} L${n(-r * 0.88)} ${n(hy - r * 0.2)}Z" fill="${color}"/>` +
        `<path d="M${n(r * 0.05)} ${n(hy - r * 1.0)} q${n(r * 0.1)} ${n(-r * 0.35)} ${n(r * 0.35)} ${n(-r * 0.3)}" stroke="${color}" stroke-width="${n(r * 0.12)}" fill="none" stroke-linecap="round"/>`;
    case "bob": case "bun": case "pigtails":
      return `<path d="${fringe} Q${n(r * 0.75)} ${n(hy - r * 0.15)} ${n(r * 0.45)} ${n(hy - r * 0.35)} Q${n(r * 0.2)} ${n(hy - r * 0.2)} 0 ${n(hy - r * 0.38)} Q${n(-r * 0.25)} ${n(hy - r * 0.2)} ${n(-r * 0.5)} ${n(hy - r * 0.35)} Q${n(-r * 0.8)} ${n(hy - r * 0.15)} ${n(-r * 1.06)} ${n(hy + r * 0.12)}Z" fill="${color}"/>` +
        (style === "pigtails" ? [-1, 1].map((s) => `<path d="M${n(s * r * 0.98)} ${n(hy - r * 0.2)} C${n(s * r * 1.7)} ${n(hy - r * 0.1)} ${n(s * r * 1.6)} ${n(hy + r * 0.9)} ${n(s * r * 1.2)} ${n(hy + r * 1.0)} C${n(s * r * 1.3)} ${n(hy + r * 0.5)} ${n(s * r * 1.05)} ${n(hy + r * 0.2)} ${n(s * r * 0.98)} ${n(hy - r * 0.2)}Z" fill="${color}"/><circle cx="${n(s * r * 1.02)}" cy="${n(hy - r * 0.22)}" r="${n(r * 0.14)}" fill="#E5484D"/>`).join("") : "") +
        (style === "bun" ? `<path d="M${n(-r * 0.22)} ${n(hy - r * 1.32)} l${n(r * 0.22)} ${n(r * 0.12)} l${n(r * 0.22)} ${n(-r * 0.12)} l0 ${n(r * 0.26)} l${n(-r * 0.22)} ${n(-r * 0.12)} l${n(-r * 0.22)} ${n(r * 0.12)}Z" fill="#E5484D"/>` : "");
    case "long":
      return `<path d="${fringe} Q${n(r * 0.6)} ${n(hy - r * 0.5)} ${n(-r * 0.2)} ${n(hy - r * 0.42)} Q${n(-r * 0.75)} ${n(hy - r * 0.3)} ${n(-r * 1.06)} ${n(hy + r * 0.3)}Z" fill="${color}"/>`;
    case "xiaoyu":
      return `<path d="${fringe} Q${n(r * 0.7)} ${n(hy - r * 0.25)} ${n(r * 0.35)} ${n(hy - r * 0.42)} Q${n(r * 0.1)} ${n(hy - r * 0.25)} ${n(-r * 0.15)} ${n(hy - r * 0.45)} Q${n(-r * 0.6)} ${n(hy - r * 0.2)} ${n(-r * 1.06)} ${n(hy + r * 0.12)}Z" fill="${color}"/>` +
        `<path d="M${n(-r * 1.02)} ${n(hy - r * 0.2)} Q0 ${n(hy - r * 1.45)} ${n(r * 1.02)} ${n(hy - r * 0.2)}" stroke="#2F80ED" stroke-width="${n(r * 0.11)}" fill="none"/>` +
        [-1, 1].map((s) => `<rect x="${n(s * r * 1.02 - r * 0.15)}" y="${n(hy - r * 0.15)}" width="${n(r * 0.3)}" height="${n(r * 0.5)}" rx="${n(r * 0.15)}" fill="#2F80ED"/>`).join("") +
        `<path d="M${n(r * 1.0)} ${n(hy + r * 0.32)} Q${n(r * 0.95)} ${n(hy + r * 0.72)} ${n(r * 0.42)} ${n(hy + r * 0.66)}" stroke="#2F80ED" stroke-width="${n(r * 0.07)}" fill="none" stroke-linecap="round"/><circle cx="${n(r * 0.4)}" cy="${n(hy + r * 0.66)}" r="${n(r * 0.08)}" fill="#2F80ED"/>`;
    case "elder":
      return [-1, 1].map((s) => `<ellipse cx="${n(s * r * 0.86)}" cy="${n(hy - r * 0.12)}" rx="${n(r * 0.3)}" ry="${n(r * 0.42)}" fill="#F1F1F1"/>`).join("") +
        `<path d="M${n(-r * 0.3)} ${n(hy - r * 0.96)} q${n(r * 0.3)} ${n(-r * 0.12)} ${n(r * 0.6)} 0" stroke="#F1F1F1" stroke-width="${n(r * 0.1)}" fill="none" stroke-linecap="round"/>`;
    default:
      return "";
  }
}

function arm(side, B, pose, sleeve) {
  const p = POSES[pose] || POSES.down;
  const sx = side * (B.w / 2 - 5), sy = B.top + 9;
  const ex = sx + side * p.e[0], ey = sy + p.e[1];
  const hx = sx + side * p.h[0], hy = sy + p.h[1];
  let out = `<path d="M${n(sx)} ${n(sy)} Q${n(ex)} ${n(ey)} ${n(hx)} ${n(hy)}" stroke="${sleeve}" stroke-width="${B.arm}" fill="none" stroke-linecap="round"/>`;
  if (pose === "palm") out += `<ellipse cx="${n(hx)}" cy="${n(hy - 3)}" rx="${B.hand}" ry="${B.hand + 3}" fill="${SKIN}" stroke="${SKIN_EDGE}" stroke-width="1"/>`;
  else out += `<circle cx="${n(hx)}" cy="${n(hy)}" r="${B.hand}" fill="${SKIN}" stroke="${SKIN_EDGE}" stroke-width="1"/>`;
  if (pose === "thumb") out += `<rect x="${n(hx - 3.5)}" y="${n(hy - B.hand - 11)}" width="7" height="14" rx="3.5" fill="${SKIN}" stroke="${SKIN_EDGE}" stroke-width="1"/>`;
  return { svg: out, hand: [hx, hy] };
}

export function person(o = {}) {
  const kind = o.kind === "kid" || !o.kind ? "kid" : "adult";
  const B = BODY[kind];
  const { r, hy, top, bot, w } = B;
  const hair = o.hairColor || "#3B2A22";
  const shirt = o.shirt || "#2FA4E7";
  const pants = o.pants || "#3D4B7A";
  const left = arm(-1, B, o.left || "down", shirt);
  const right = arm(1, B, o.right || "down", shirt);
  const legW = kind === "kid" ? 13 : 14;
  let lower;
  if (o.skirt) {
    lower = `<rect x="${-legW - 3}" y="${bot}" width="${legW}" height="${-bot}" rx="5" fill="${SKIN}"/><rect x="3" y="${bot}" width="${legW}" height="${-bot}" rx="5" fill="${SKIN}"/>` +
      `<path d="M${-w / 2 + 2} ${bot - 6} L${w / 2 - 2} ${bot - 6} L${w / 2 + 8} ${bot + (kind === "kid" ? 16 : 30)} L${-w / 2 - 8} ${bot + (kind === "kid" ? 16 : 30)}Z" fill="${o.skirt}"/>`;
  } else {
    lower = `<rect x="${-legW - 3}" y="${bot - 4}" width="${legW}" height="${-bot + 2}" rx="5" fill="${pants}"/><rect x="3" y="${bot - 4}" width="${legW}" height="${-bot + 2}" rx="5" fill="${pants}"/>`;
  }
  const shoes = `<ellipse cx="${-legW / 2 - 3}" cy="-2" rx="10" ry="5.5" fill="${o.shoes || "#5B3A29"}"/><ellipse cx="${legW / 2 + 3}" cy="-2" rx="10" ry="5.5" fill="${o.shoes || "#5B3A29"}"/>`;
  const torso = `<rect x="${-w / 2}" y="${top}" width="${w}" height="${bot - top}" rx="${kind === "kid" ? 15 : 14}" fill="${shirt}"/>` +
    `<path d="M-9 ${top} L0 ${top + 10} L9 ${top}Z" fill="${o.collar || "#FFFFFF"}"/>` +
    (o.text ? `<text x="0" y="${top + 30}" text-anchor="middle" font-family="Arial, sans-serif" font-weight="800" font-size="11" fill="${o.textColor || "#E5484D"}">${o.text}</text>` : "") +
    (o.tag ? `<rect x="-9" y="${top + 16}" width="18" height="16" rx="3" fill="#fff" stroke="#E5484D" stroke-width="1.5"/><text x="0" y="${top + 28.5}" text-anchor="middle" font-family="'PingFang SC','Microsoft YaHei','Noto Sans CJK SC',sans-serif" font-size="12" font-weight="700" fill="#E5484D">${o.tag}</text>` : "") +
    (o.scarf ? `<path d="M-12 ${top + 2} L12 ${top + 2} L4 ${top + 10} L9 ${top + 26} L0 ${top + 14} L-9 ${top + 26} L-4 ${top + 10}Z" fill="#E5484D"/>` : "");
  const backpack = o.backpack ? `<rect x="${-w / 2 - 7}" y="${top + 4}" width="${w + 14}" height="${bot - top - 4}" rx="12" fill="${o.backpack}"/>` : "";
  const straps = o.backpack ? `<path d="M${-w / 2 + 8} ${top} V${bot - 6} M${w / 2 - 8} ${top} V${bot - 6}" stroke="${o.backpack}" stroke-width="6" stroke-linecap="round"/>` : "";
  const neck = kind === "adult" ? `<rect x="-6" y="${hy + r - 4}" width="12" height="${top - (hy + r) + 8}" fill="${SKIN}"/>` : "";
  const head = `<circle cx="${n(-r * 0.97)}" cy="${n(hy + r * 0.12)}" r="${n(r * 0.2)}" fill="${SKIN}"/><circle cx="${n(r * 0.97)}" cy="${n(hy + r * 0.12)}" r="${n(r * 0.2)}" fill="${SKIN}"/>` +
    `<circle cx="0" cy="${hy}" r="${r}" fill="${SKIN}"/>`;
  const beard = o.beard ? `<path d="M${n(-r * 0.5)} ${n(hy + r * 0.55)} Q0 ${n(hy + r * 1.35)} ${n(r * 0.5)} ${n(hy + r * 0.55)} Q0 ${n(hy + r * 0.8)} ${n(-r * 0.5)} ${n(hy + r * 0.55)}Z" fill="#F1F1F1"/>` : "";
  const props = (o.props || []).map(([kindName, side]) => {
    const [px, py] = (side === 1 ? right : left).hand;
    if (kindName === "gift") return giftBox(n((left.hand[0] + right.hand[0]) / 2), n((left.hand[1] + right.hand[1]) / 2 - 6), 1);
    if (kindName === "book") return book(n(px), n(py - 6), o.bookColor);
    if (kindName === "books") return book(n((left.hand[0] + right.hand[0]) / 2), n(py - 8), o.bookColor);
    if (kindName === "pointer") return `<line x1="${n(px)}" y1="${n(py)}" x2="${n(px + side * 34)}" y2="${n(py - 22)}" stroke="#8B5A2B" stroke-width="3.5" stroke-linecap="round"/>`;
    if (kindName === "cane") return `<path d="M${n(px)} ${n(py)} V-2 M${n(px)} ${n(py)} q${side * 10} -8 ${side * 14} 2" stroke="#8B5A2B" stroke-width="4.5" fill="none" stroke-linecap="round"/>`;
    return "";
  }).join("");
  const upper = `${backpack}${torso}${straps}${left.svg}${right.svg}${hairBack(o.hair, r, hy, hair)}${neck}${head}${face(r, hy, o)}${beard}${hairFront(o.hair, r, hy, hair)}`;
  const tilt = o.bow ? `<g transform="rotate(${o.bow} 0 ${bot})">${upper}</g>` : upper;
  const shadow = `<ellipse cx="0" cy="0" rx="${w * 0.7}" ry="5" fill="#000" opacity=".12"/>`;
  return `${shadow}${lower}${shoes}${tilt}${props}`;
}

// Head-and-shoulders portrait inside a circle, for dialogue avatars.
export function portrait(p, { bg = "#FFE8C7", scale = 1.45, y = 230 } = {}) {
  return svg(`<clipPath id="c"><circle cx="80" cy="80" r="80"/></clipPath><g clip-path="url(#c)"><rect width="160" height="160" fill="${bg}"/>${place(80, y, scale, p)}</g>`, { w: 160, h: 160 });
}
