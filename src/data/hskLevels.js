// New HSK (HSK 3.0, 2025 syllabus): three bands (初等 1–3, 中等 4–6, 高等 7–9) and nine levels.
// Word counts are cumulative, as in the syllabus: a level includes every word of the levels below.
const hskLevels = [
  { id: 1, titleZh: "HSK 一级", titleEn: "HSK Level 1", descZh: "初等 · 300词", descEn: "Elementary · 300 Words", color: "#FBB031", textColor: "#3D2A08", lessons: 15 },
  { id: 2, titleZh: "HSK 二级", titleEn: "HSK Level 2", descZh: "初等 · 500词", descEn: "Elementary · 500 Words", color: "#1A95A7", textColor: "#FFFFFF", lessons: 15 },
  { id: 3, titleZh: "HSK 三级", titleEn: "HSK Level 3", descZh: "初等 · 1000词", descEn: "Elementary · 1000 Words", color: "#F36F27", textColor: "#3B200E", lessons: 20 },
  { id: 4, titleZh: "HSK 四级", titleEn: "HSK Level 4", descZh: "中等 · 2000词", descEn: "Intermediate · 2000 Words", color: "#C12705", textColor: "#FFFFFF", lessons: 20 },
  { id: 5, titleZh: "HSK 五级", titleEn: "HSK Level 5", descZh: "中等 · 3600词", descEn: "Intermediate · 3600 Words", color: "#1A3F76", textColor: "#FFFFFF", lessons: 36 },
  { id: 6, titleZh: "HSK 六级", titleEn: "HSK Level 6", descZh: "中等 · 5400词", descEn: "Intermediate · 5400 Words", color: "#503258", textColor: "#FFFFFF", lessons: 40 },
  { id: 7, number: "7–9", titleZh: "HSK 七至九级", titleEn: "HSK Level 7–9", descZh: "高等 · 11000词", descEn: "Advanced · 11000 Words", color: "#2E2A26", textColor: "#FFFFFF", lessons: 0 },
];

export default hskLevels;
