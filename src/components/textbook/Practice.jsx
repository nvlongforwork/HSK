import { useState } from "react";
import { pick } from "../../utils/textbookLesson";
import { Question } from "./questions";
import { Toggle } from "./shared";
import { usePersistentFlag, useTextbook } from "./useTextbook";

const bestKey = (lesson, setId) => `hsk-textbook-best-${lesson.level}-${lesson.lesson}-${setId}`;

function readBest(lesson, setId) {
  try { return localStorage.getItem(bestKey(lesson, setId)); } catch { return null; }
}

function PracticeSet({ set, lesson, showPinyin, onNext, hasNext }) {
  const { language, L } = useTextbook();
  const [index, setIndex] = useState(0);
  const [results, setResults] = useState([]);
  const [finished, setFinished] = useState(false);
  const total = set.items.length;
  const answered = results[index] !== undefined;
  const score = results.filter(Boolean).length;

  function record(correct) {
    setResults((current) => {
      const next = [...current];
      if (next[index] === undefined) next[index] = correct;
      return next;
    });
  }

  function advance() {
    if (index + 1 < total) {
      setIndex(index + 1);
      return;
    }
    setFinished(true);
    try {
      const previous = Number((readBest(lesson, set.id) || "0/").split("/")[0]);
      if (score >= previous) localStorage.setItem(bestKey(lesson, set.id), `${score}/${total}`);
    } catch { /* Storage may be disabled. */ }
  }

  if (finished) {
    return (
      <div className="tb-panel tb-result">
        <p className="tb-result-score">{L.score}: {score}/{total}</p>
        <div className="tb-progress"><span style={{ width: `${(score / total) * 100}%` }} /></div>
        <div className="tb-actions">
          <button type="button" className="tb-button secondary" onClick={() => { setIndex(0); setResults([]); setFinished(false); }}>{L.retrySet}</button>
          {hasNext && <button type="button" className="tb-button" onClick={onNext}>{L.nextSet} →</button>}
        </div>
      </div>
    );
  }

  return (
    <div className="tb-panel">
      {set.intro && <p className="tb-intro">{pick(set.intro, language)}</p>}
      <div className="tb-progress-row">
        <span>{L.question} {index + 1}/{total}</span>
        <div className="tb-progress"><span style={{ width: `${(index / total) * 100}%` }} /></div>
      </div>
      <Question key={`${set.id}-${index}`} item={set.items[index]} lesson={lesson} showPinyin={showPinyin} onResult={record} />
      <div className="tb-actions">
        <button type="button" className="tb-button" disabled={!answered} onClick={advance}>
          {index + 1 < total ? `${L.next} →` : L.finish}
        </button>
      </div>
    </div>
  );
}

export default function Practice({ lesson }) {
  const { language, L } = useTextbook();
  const [active, setActive] = useState(0);
  const [attempt, setAttempt] = useState(0);
  const [showPinyin, setShowPinyin] = usePersistentFlag("hsk-textbook-practice-pinyin", true);
  const sets = lesson.practice || [];
  const current = sets[active];

  function open(index) {
    setActive(index);
    setAttempt((value) => value + 1);
  }

  return (
    <div className="tb-practice">
      <div className="tb-toolbar">
        <span className="tb-toolbar-label">{L.allSets}</span>
        <Toggle checked={showPinyin} onChange={setShowPinyin}>{L.showPinyin}</Toggle>
      </div>
      <nav className="tb-tabs" aria-label={L.allSets}>
        {sets.map((set, index) => {
          const best = readBest(lesson, set.id);
          return (
            <button key={set.id} type="button" aria-current={index === active ? "step" : undefined} onClick={() => open(index)}>
              <span className="tb-tab-head"><span className="tb-tab-number">{index + 1}</span><span lang="zh-CN">{set.title.zh}</span></span>
              <span className="tb-tab-sub">{pick(set.title, language)}</span>
              {best && <span className="tb-tab-best">{L.best} {best}</span>}
            </button>
          );
        })}
      </nav>
      {current && (
        <PracticeSet key={`${current.id}-${attempt}`} set={current} lesson={lesson} showPinyin={showPinyin}
          hasNext={active + 1 < sets.length} onNext={() => open(active + 1)} />
      )}
    </div>
  );
}
