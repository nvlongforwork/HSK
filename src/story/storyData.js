const levelPath = /^hsk([1-3]|4[ab]|[5-6])\/([a-z0-9-]+)\.json$/;

export const storyShelves = ["1", "2", "3", "4a", "4b", "5", "6"];

export function storyShelfFromParam(param) {
  if (param === "4") return "4a";
  return storyShelves.includes(param) ? param : "1";
}

export function storiesForShelf(catalog, shelf) {
  return catalog.filter((item) => item.level === Number(shelf[0]) && (item.level !== 4 || item.part === shelf[1]));
}

export function storyVocabularyLevelLabel(level, shelf, prefix = "HSK") {
  const section = shelf.startsWith("4") && (level === 4 || level === 5)
    ? `4${level === 4 ? "上" : "下"}` : level;
  return `${prefix} ${section}`;
}

export function displayStoryWord(word) {
  return word.replace(/#$/, "");
}

export function validateCatalog(value) {
  if (!Array.isArray(value)) throw new Error("Story index must be an array.");
  const ids = new Set();
  return value.map((item) => {
    if (!item || typeof item !== "object" || !Number.isInteger(item.level) || item.level < 1 || item.level > 6
      || typeof item.id !== "string" || !/^[a-z0-9-]+$/.test(item.id)
      || !item.title || typeof item.title !== "string"
      || typeof item.file !== "string" || !levelPath.test(item.file)
      || (item.level === 4 ? !["a", "b"].includes(item.part) : item.part !== undefined)
      || !item.file.startsWith(`hsk${item.level}${item.part || ""}/`)
      || (item.dictionary !== undefined && (typeof item.dictionary !== "string"
        || !levelPath.test(item.dictionary) || !item.dictionary.startsWith(`hsk${item.level}${item.part || ""}/`)))) {
      throw new Error("Invalid story entry in index.");
    }
    const key = `${item.level}${item.part || ""}/${item.id}`;
    if (ids.has(key)) throw new Error("Duplicate story in index.");
    ids.add(key);
    return item;
  });
}

export function validateStory(value, dictionary = {}) {
  if (!value || typeof value !== "object" || !Array.isArray(value.paragraphs) || !value.paragraphs.length) {
    throw new Error("A story needs at least one paragraph.");
  }
  const paragraphs = value.paragraphs.map((paragraph) => {
    if (!Array.isArray(paragraph) || !paragraph.length) throw new Error("Story paragraphs cannot be empty.");
    return paragraph.map((token) => {
      if (typeof token === "string" && token.length) {
        if (!dictionary[token]) return token;
        token = { text: token, ...dictionary[token] };
      }
      if (Array.isArray(token) && token.length === 3 && dictionary[token[0]]) {
        token = { text: token[0], pinyin: token[1], meaning: { ...dictionary[token[0]].meaning, vi: token[2] } };
      }
      if (!token || typeof token !== "object" || typeof token.text !== "string" || !token.text
        || typeof token.pinyin !== "string" || !token.pinyin
        || !token.meaning || typeof token.meaning.vi !== "string" || !token.meaning.vi
        || typeof token.meaning.en !== "string" || !token.meaning.en) {
        throw new Error("Each annotated word needs text, pinyin, Vietnamese and English meanings.");
      }
      return token;
    });
  });
  const resolveWords = (words, label) => {
    if (!Array.isArray(words)) throw new Error(`${label} must be an array.`);
    const resolved = words.map((word) => {
      const data = dictionary[word];
      if (typeof word !== "string" || !data?.pinyin || !data.meaning?.vi || !data.meaning?.en
        || !paragraphs.some((paragraph) => paragraph.some((token) => typeof token !== "string" && token.text === word))) {
        throw new Error(`${label} entries must be annotated words used in the story.`);
      }
      return { text: word, ...data };
    });
    if (new Set(resolved.map(({ text }) => text)).size !== resolved.length) throw new Error(`Duplicate ${label} entry.`);
    return resolved;
  };
  const wordlist = resolveWords(value.wordlist || [], "Wordlist");
  const vocabulary = resolveWords(value.vocabulary || [], "Vocabulary");
  if (value.translations?.vi && (!Array.isArray(value.translations.vi)
    || value.translations.vi.length !== paragraphs.length || value.translations.vi.some((line) => typeof line !== "string"))) {
    throw new Error("Translations must match the story paragraphs.");
  }
  return { paragraphs, wordlist, vocabulary, translations: value.translations || {}, title: value.title };
}

export function storySpeechText(paragraph) {
  return paragraph.map((token) => typeof token === "string" ? token : displayStoryWord(token.text)).join("");
}

// Short utterances keep speech synthesis reliable for longer stories.
export function storySpeechSegments(paragraph) {
  const text = storySpeechText(paragraph);
  const sentences = text.match(/[^。！？!?；;]+[。！？!?；;]*|[。！？!?；;]+/gu) || [];
  const chunks = [];
  for (const sentence of sentences) {
    for (let start = 0; start < sentence.length; start += 160) chunks.push(sentence.slice(start, start + 160));
  }
  return chunks.filter((chunk) => chunk.trim());
}
