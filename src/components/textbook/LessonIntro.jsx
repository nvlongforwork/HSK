import { useState } from "react";
import { pick } from "../../utils/textbookLesson";
import { useTextbook } from "./useTextbook";

const storageKey = (lesson) => `hsk-textbook-selfcheck-${lesson.level}-${lesson.lesson}`;

export default function LessonIntro({ lesson }) {
  const { language, L } = useTextbook();
  const [done, setDone] = useState(() => {
    try { return new Set(JSON.parse(localStorage.getItem(storageKey(lesson)) || "[]")); } catch { return new Set(); }
  });

  function toggle(index) {
    const next = new Set(done);
    if (next.has(index)) next.delete(index);
    else next.add(index);
    setDone(next);
    try { localStorage.setItem(storageKey(lesson), JSON.stringify([...next])); } catch { /* Storage may be disabled. */ }
  }

  return (
    <section className="tb-intro-card fade-in-up">
      <p className="tb-lesson-badge">{L.lesson} {lesson.lesson}</p>
      <p className="tb-title-pinyin">{lesson.title.pinyin}</p>
      <h1 lang="zh-CN">{lesson.title.zh}</h1>
      <p className="tb-title-translation">{pick(lesson.title, language)}</p>
      <div className="tb-objectives">
        <h2><span lang="zh-CN">目标</span> {L.objectives}</h2>
        <ul>
          {lesson.objectives.map((objective, index) => (
            <li key={index}><span lang="zh-CN">{objective.zh}</span><span>{pick(objective, language)}</span></li>
          ))}
        </ul>
      </div>
      <p className="tb-hint">{L.studyPath}</p>
      {lesson.selfCheck?.length > 0 && (
        <div className="tb-selfcheck">
          <h2>{L.selfCheck}</h2>
          {lesson.selfCheck.map((item, index) => (
            <label key={index} className="tb-selfcheck-item">
              <input type="checkbox" checked={done.has(index)} onChange={() => toggle(index)} />
              <span>{pick(item, language)}</span>
            </label>
          ))}
        </div>
      )}
    </section>
  );
}
