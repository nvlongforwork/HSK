export function pick(value, language) {
  if (value == null || typeof value !== "object") return value ?? "";
  return value[language] ?? value.en ?? "";
}

export function parseTextbookLesson(text) {
  if (!text) return null;
  try {
    const data = JSON.parse(text);
    return data?.format === "textbook-v1" ? data : null;
  } catch {
    return null;
  }
}

// Clips may name a lesson word instead of a time range, so a word's recording is defined once.
export function resolveClip(audio, lesson) {
  if (!audio) return null;
  if (audio.word) {
    const entry = [...(lesson.words || []), ...(lesson.properNouns || [])].find((word) => word.zh === audio.word);
    return entry?.audio ? { ...entry.audio } : null;
  }
  return audio.file ? { ...audio } : null;
}

export function shuffle(list, random = Math.random) {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

const punctuation = /[\s，。！？、,.!?“”"'—-]/g;

export function normalizeSentence(text) {
  return text.replace(punctuation, "");
}

export function isOrderCorrect(tokens, answers) {
  const attempt = normalizeSentence(tokens.join(""));
  return answers.some((answer) => normalizeSentence(answer) === attempt);
}

export function scoreLabel(correct, total) {
  return `${correct}/${total}`;
}
