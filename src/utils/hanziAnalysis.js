// Make Me a Hanzi dictionary.txt (LGPL-3.0-or-later) is served losslessly compressed from
// public/hanzi-dictionary/. Keep its COPYING and LGPL notices with the data.
const SOURCE = "https://github.com/skishore/makemeahanzi";
let dictionaryPromise;
export const ANALYSIS_ENTRIES_PER_PAGE = 4;

export function paginateAnalysisEntries(entries) {
  const pages = [];
  for (let i = 0; i < entries.length; i += ANALYSIS_ENTRIES_PER_PAGE) {
    pages.push(entries.slice(i, i + ANALYSIS_ENTRIES_PER_PAGE));
  }
  return pages;
}

export function getAnalysisBlocks(entry, { showRadical = false, showStory = false, language = "en" } = {}) {
  const blocks = [];
  if (showRadical) blocks.push(language === "vi"
    ? `Bộ thủ: ${entry.radical || "Chưa có dữ liệu"}${entry.radicalPinyin || entry.radicalMeaning ? ` (${[entry.radicalPinyin, entry.radicalMeaning].filter(Boolean).join(" · ")})` : ""}. ${entry.parts.length ? `Thành phần: ${entry.parts.join(" + ")}.` : ""}`
    : `Radical: ${entry.radical || "Unavailable"}${entry.radicalPinyin || entry.radicalMeaning ? ` (${[entry.radicalPinyin, entry.radicalMeaning].filter(Boolean).join(" · ")})` : ""}. ${entry.parts.length ? `Parts: ${entry.parts.join(" + ")}.` : ""}`);
  if (showStory) blocks.push(`${language === "vi" ? "Hình thành chữ" : "Formation note"}: ${entry.story}`);
  return blocks;
}

export async function loadHanziDictionary() {
  if (!dictionaryPromise) {
    const base = import.meta.env?.BASE_URL || "/";
    dictionaryPromise = fetch(`${base}hanzi-dictionary/dictionary.txt.gz`).then(async (response) => {
      if (!response.ok) throw new Error("Character dictionary unavailable");
      return new Response(response.body.pipeThrough(new DecompressionStream("gzip"))).text();
    }).then((text) => new Map(text.split("\n").filter(Boolean).map((line) => {
      const entry = JSON.parse(line);
      return [entry.character, entry];
    }))).catch((error) => { dictionaryPromise = null; throw error; });
  }
  return dictionaryPromise;
}

// IDS operators describe the layout, not a historical sequence of formation.
const IDS_ARITY = { "⿰": 2, "⿱": 2, "⿲": 3, "⿳": 3, "⿴": 2, "⿵": 2, "⿶": 2, "⿷": 2, "⿸": 2, "⿹": 2, "⿺": 2, "⿻": 2 };

export function splitDecomposition(value) {
  if (!value || value[0] === "？") return [];
  const symbols = [...value];
  let position = 0;
  function read() {
    const start = position;
    const symbol = symbols[position++];
    if (!symbol) return "";
    const arity = IDS_ARITY[symbol] || 0;
    for (let i = 0; i < arity; i++) read();
    return symbols.slice(start, position).join("");
  }
  const operator = symbols[0];
  if (!IDS_ARITY[operator]) return [];
  position = 1;
  return Array.from({ length: IDS_ARITY[operator] }, () => read()).filter((part) => part && !part.includes("？"));
}

const radicalForms = { "亻": "人", "氵": "水", "扌": "手", "忄": "心", "艹": "艸", "讠": "言", "钅": "金", "饣": "食", "纟": "糸", "辶": "辵", "礻": "示", "衤": "衣", "犭": "犬", "刂": "刀", "灬": "火", "阝": "阜", "⻊": "足", "⺼": "肉", "⺌": "小" };
const radicalReadings = { "子": "zǐ", "阝": "fù / yì" };
const viRadicalMeanings = {
  "⺼": "thịt", "一": "một", "丨": "nét dọc", "丷": "hai nét", "丿": "nét phẩy", "乙": "nét gấp", "亅": "nét móc", "二": "hai", "亠": "đầu", "人": "người", "亻": "người", "儿": "chân người", "八": "tám", "冂": "vùng bao", "冖": "mái che", "冫": "băng", "几": "bàn nhỏ", "凵": "vật chứa", "刀": "dao", "刂": "dao", "匕": "thìa", "匸": "che giấu", "十": "mười", "厶": "riêng tư", "又": "bàn tay", "口": "miệng", "囗": "vây quanh", "土": "đất", "夕": "chiều tối", "大": "lớn", "女": "phụ nữ", "子": "đứa trẻ", "宀": "mái nhà", "寸": "tấc", "小": "nhỏ", "山": "núi", "工": "công việc", "巾": "khăn", "干": "cái khiên", "广": "mái nhà", "廾": "hai tay", "彡": "nét lông", "彳": "bước đi", "心": "tim, tâm trí", "戈": "binh khí", "扌": "bàn tay", "日": "mặt trời", "曰": "nói", "月": "mặt trăng", "木": "cây", "欠": "ngáp", "气": "khí", "水": "nước", "氵": "nước", "火": "lửa", "灬": "lửa", "爫": "móng vuốt", "父": "cha", "犭": "thú vật", "王": "vua", "生": "sinh ra", "白": "trắng", "目": "mắt", "禾": "lúa", "立": "đứng", "米": "gạo", "糸": "tơ", "老": "già", "艹": "cỏ", "衣": "áo", "西": "phía tây", "见": "nhìn thấy", "讠": "lời nói", "走": "đi, chạy", "车": "xe", "辶": "di chuyển", "里": "bên trong", "钅": "kim loại", "门": "cửa", "阝": "gò đất hoặc làng", "雨": "mưa", "面": "mặt", "飞": "bay", "饣": "đồ ăn", "高": "cao",
};

// Teacher-friendly translations only for entries that have been reviewed.
const viHints = {
  "你": "Bộ phận 亻 gợi người; chữ 尔 ở bên phải được dùng trong cấu tạo chữ 你.",
  "好": "Chữ 女 và 子 được ghép trong dạng chữ 好. Đây là cách giải thích cấu tạo truyền thống, không phải một sự kiện lịch sử đã được chứng minh.",
  "字": "Chữ 子 đặt dưới mái nhà 宀; đây là cách gợi hình để nhớ cấu tạo chữ 字.",
  "学": "Hình thức chữ gồm phần giống mái che và chữ 子 (đứa trẻ); gợi việc trẻ em học tập.",
  "想": "Chữ 心 gợi ý nghĩa liên quan đến suy nghĩ; 相 là phần gợi âm.",
  "们": "Chữ 亻 gợi người; 门 là phần gợi âm của chữ 们.",
  "我": "Nguồn mô tả hình thức chữ như bàn tay cầm một binh khí; hình dạng hiện đại đã thay đổi theo thời gian.",
  "汉": "Đây là dạng giản thể của 漢; 氵 là phần gợi nghĩa liên quan đến nước. Không thể suy ra nguồn gốc lịch sử chỉ từ chữ 又 hiện nay.",
  "人": "Dạng chữ cổ được xem như hình người đang đứng hoặc đi.",
  "日": "Dạng chữ cổ mô phỏng mặt trời; chữ viết ngày nay đã trở nên vuông hơn.",
  "月": "Dạng chữ cổ mô phỏng mặt trăng; hình thức chữ ngày nay đã thay đổi.",
  "木": "Dạng chữ cổ mô phỏng một cái cây với thân, cành và rễ.",
  "山": "Dạng chữ cổ mô phỏng các đỉnh núi.",
  "水": "Dạng chữ cổ mô phỏng dòng nước chảy.",
  "一": "Một nét ngang biểu thị số một.",
};

export function analyzeCharacters(characters, dictionary, language = "en", { readings = {} } = {}) {
  return [...new Set(characters)].map((char) => {
    const entry = dictionary.get(char);
    const radical = entry?.radical || null;
    const radicalEntry = dictionary.get(radical) || dictionary.get(radicalForms[radical]);
    const canonicalRadical = dictionary.get(radicalForms[radical]);
    const radicalPinyin = radicalReadings[radical] || radicalEntry?.pinyin?.[0] || canonicalRadical?.pinyin?.[0] || "";
    const parts = splitDecomposition(entry?.decomposition)
      .flatMap((part) => [...part].filter((symbol) => !IDS_ARITY[symbol]));
    const etymology = entry?.etymology;
    let story;
    if (!etymology) {
      story = language === "vi" ? "Chưa có thông tin đáng tin cậy về cách hình thành chữ này trong nguồn dữ liệu." : "No formation note is available in the source data for this character.";
    } else if (language === "vi" && viHints[char]) {
      story = viHints[char];
    } else if (etymology.type === "pictophonetic" && etymology.semantic && etymology.phonetic) {
      story = language === "vi"
        ? `Chữ hình thanh: ${etymology.semantic} là phần gợi nghĩa${viRadicalMeanings[etymology.semantic] ? ` (${viRadicalMeanings[etymology.semantic]})` : ""}; ${etymology.phonetic} là phần gợi âm. Âm đọc có thể đã thay đổi theo thời gian.`
        : `Meaning component: ${etymology.semantic}${etymology.hint ? ` (${etymology.hint})` : ""}; sound component: ${etymology.phonetic}. Pronunciation may have changed over time.`;
    } else if (language === "en" && etymology.hint) {
      story = etymology.hint.replaceAll("\u00a0", " ");
    } else {
      story = language === "vi"
        ? `Nguồn phân loại chữ này là ${etymology.type === "pictographic" ? "chữ tượng hình" : etymology.type === "ideographic" ? "chữ biểu ý" : "chữ hình thanh"}. ${parts.length ? `Cấu tạo hiện nay gồm ${parts.join(" và ")}.` : "Dạng chữ hiện nay đã thay đổi."}`
        : `The source classifies this as ${etymology.type}. ${parts.length ? `Its present-day components include ${parts.join(" and ")}.` : "Its present-day form has changed."}`;
    }
    return {
      char,
      pinyin: readings[char] || entry?.pinyin?.[0] || "",
      radical,
      radicalPinyin,
      radicalMeaning: language === "vi" ? viRadicalMeanings[radical] || "" : radicalEntry?.definition?.split(";")[0] || "",
      parts,
      story,
      source: SOURCE,
    };
  });
}
