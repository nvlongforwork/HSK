import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { pick } from "../../utils/textbookLesson";
import { loadStrokeData } from "../../utils/writingWorksheet";
import { useTextbook } from "./useTextbook";

function StrokeOrder({ char }) {
  const { L } = useTextbook();
  const [strokes, setStrokes] = useState(null);
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    let alive = true;
    loadStrokeData([char]).then((data) => {
      if (!alive) return;
      setStrokes(data[char] || []);
      setStep(0);
      setPlaying(true);
    });
    return () => { alive = false; };
  }, [char]);

  useEffect(() => {
    if (!playing || !strokes?.length || step >= strokes.length) return undefined;
    const timer = setTimeout(() => setStep((value) => value + 1), step === 0 ? 300 : 650);
    return () => clearTimeout(timer);
  }, [playing, step, strokes]);

  if (strokes === null) return <div className="tb-stroke-box is-loading" />;
  if (!strokes.length) return <div className="tb-stroke-box tb-stroke-fallback" lang="zh-CN">{char}</div>;

  return (
    <div className="tb-stroke">
      <svg className="tb-stroke-box" viewBox="0 0 1024 1024" role="img" aria-label={`${L.strokeOrder}: ${char}`}>
        <line x1="0" y1="512" x2="1024" y2="512" className="tb-grid" />
        <line x1="512" y1="0" x2="512" y2="1024" className="tb-grid" />
        <line x1="0" y1="0" x2="1024" y2="1024" className="tb-grid" />
        <line x1="1024" y1="0" x2="0" y2="1024" className="tb-grid" />
        <g transform="scale(1, -1) translate(0, -900)">
          {strokes.map((path, index) => (
            <path key={index} d={path} className={index < step - 1 || step >= strokes.length ? "is-done" : index === step - 1 ? "is-current" : "is-todo"} />
          ))}
        </g>
      </svg>
      <div className="tb-actions">
        <button type="button" className="tb-chip" onClick={() => { setStep(0); setPlaying(true); }}>↻ {L.replay}</button>
        <button type="button" className="tb-chip" disabled={step >= strokes.length} onClick={() => { setPlaying(false); setStep((value) => Math.min(value + 1, strokes.length)); }}>
          {L.nextStroke} ({Math.min(step, strokes.length)}/{strokes.length})
        </button>
      </div>
    </div>
  );
}

export default function Hanzi({ lesson }) {
  const { language, L } = useTextbook();
  const [selected, setSelected] = useState(lesson.hanzi[0]?.char);
  const current = lesson.hanzi.find((item) => item.char === selected) || lesson.hanzi[0];
  const worksheetText = lesson.words.map((word) => word.zh).join("\n");

  return (
    <div className="tb-stack">
      <p className="tb-note">{L.writingNote}</p>
      <section className="tb-panel">
        <h2 className="tb-section-title"><span lang="zh-CN">汉字</span><span>{L.characters}</span></h2>
        <div className="tb-hanzi-grid" role="listbox" aria-label={L.characters}>
          {lesson.hanzi.map((item) => (
            <button key={item.char} type="button" role="option" aria-selected={item.char === current.char}
              className={`tb-hanzi-tile${item.char === current.char ? " is-active" : ""}`} onClick={() => setSelected(item.char)}>
              <span lang="zh-CN">{item.char}</span>
              <small>{item.pinyin}</small>
            </button>
          ))}
        </div>
      </section>
      {current && (
        <section className="tb-panel tb-hanzi-detail">
          <StrokeOrder key={current.char} char={current.char} />
          <div className="tb-hanzi-info">
            <p className="tb-hanzi-big"><span lang="zh-CN">{current.char}</span> <span className="tb-word-pinyin">{current.pinyin}</span></p>
            <p>{pick(current, language)}</p>
            <p className="tb-hint">{current.strokes} {L.strokes}</p>
            {current.note && <p className="tb-tip-inline">💡 {pick(current.note, language)}</p>}
            <p><strong>{L.wordsWith}:</strong> <span lang="zh-CN">{current.words.join("、")}</span></p>
          </div>
        </section>
      )}
      <Link className="tb-button tb-link-button" to={`/writing-worksheet?text=${encodeURIComponent(worksheetText)}`}>✍️ {L.worksheet}</Link>
    </div>
  );
}
