import { useState } from "react";
import { useLanguage } from "../../i18n/useLanguage";
import labels from "./labels";

export function useTextbook() {
  const { language } = useLanguage();
  return { language, L: labels[language] || labels.en };
}

export function clipKey(clip) {
  return clip ? `${clip.file}@${clip.start ?? 0}-${clip.end ?? "end"}` : "";
}

export function usePersistentFlag(name, initial) {
  const [value, setValue] = useState(() => {
    try {
      const saved = localStorage.getItem(name);
      return saved === null ? initial : saved === "1";
    } catch {
      return initial;
    }
  });
  const update = (next) => {
    setValue(next);
    try { localStorage.setItem(name, next ? "1" : "0"); } catch { /* Storage may be disabled. */ }
  };
  return [value, update];
}
