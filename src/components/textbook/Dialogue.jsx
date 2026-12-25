import { useState } from "react";
import { pick } from "../../utils/textbookLesson";
import { ClipButton, RateToggle, RecordCompare, Toggle, Zh } from "./shared";
import { usePersistentFlag, useTextbook } from "./useTextbook";

function TextBlock({ text, lesson, showPinyin, showTranslation }) {
  const { language, L } = useTextbook();
  const [role, setRole] = useState("");
  const [revealed, setRevealed] = useState(() => new Set());
  const speakerIds = [...new Set(text.lines.map((line) => line.speaker))];
  const full = { file: text.audio };

  function chooseRole(next) {
    setRole(next);
    setRevealed(new Set());
  }

  return (
    <article className="tb-panel tb-text">
      <header className="tb-text-header">
        <h2><span lang="zh-CN">课文 {text.id}</span> <span>{L.text} {text.id}</span></h2>
        <ClipButton clip={full} lessonNum={lesson.lesson} label={L.playAll} />
      </header>
      <p className="tb-scene">
        <span lang="zh-CN">{text.scene.zh}</span>
        {language !== "zh" && <span className="tb-scene-translation">{pick(text.scene, language)}</span>}
      </p>
      {text.tip && (
        <aside className="tb-tip">
          <strong>{L.tip}</strong>
          <span lang="zh-CN">{text.tip.zh}</span>
          <span>{pick(text.tip, language)}</span>
        </aside>
      )}
      <div className="tb-roleplay" role="group" aria-label={L.rolePlayAs}>
        <span>{L.rolePlay}:</span>
        <button type="button" className={`tb-chip${role === "" ? " is-active" : ""}`} onClick={() => chooseRole("")}>{L.rolePlayOff}</button>
        {speakerIds.map((id) => (
          <button key={id} type="button" className={`tb-chip${role === id ? " is-active" : ""}`} onClick={() => chooseRole(id)}>
            <span lang="zh-CN">{lesson.speakers[id].zh}</span>
          </button>
        ))}
      </div>
      {role && <p className="tb-hint">{L.rolePlayHint}</p>}
      <ol className="tb-lines">
        {text.lines.map((line, index) => {
          const speaker = lesson.speakers[line.speaker];
          const clip = { file: text.audio, start: line.start, end: line.end };
          const hidden = role === line.speaker && !revealed.has(index);
          return (
            <li key={index} className={`tb-line${role === line.speaker ? " is-mine" : ""}`}>
              <div className="tb-speaker">
                <span lang="zh-CN">{speaker.zh}</span>
                <small>{speaker.pinyin}</small>
              </div>
              {hidden ? (
                <button type="button" className="tb-bubble tb-bubble-hidden" onClick={() => setRevealed(new Set(revealed).add(index))}>
                  <span className="tb-hidden-cue">{pick(line, language)}</span>
                  <small>{L.yourTurn}</small>
                </button>
              ) : (
                <div className="tb-bubble">
                  <Zh zh={line.zh} pinyin={line.pinyin} showPinyin={showPinyin} />
                  {showTranslation && <span className="tb-translation">{pick(line, language)}</span>}
                </div>
              )}
              <div className="tb-line-actions">
                <ClipButton clip={clip} lessonNum={lesson.lesson} />
                {role === line.speaker && !hidden && <RecordCompare clip={clip} lessonNum={lesson.lesson} />}
              </div>
            </li>
          );
        })}
      </ol>
      {text.tasks?.length > 0 && (
        <div className="tb-tasks">
          <strong>{L.tasks}</strong>
          <ul>{text.tasks.map((task, index) => <li key={index}>{pick(task, language)}</li>)}</ul>
        </div>
      )}
    </article>
  );
}

export default function Dialogue({ lesson }) {
  const { L } = useTextbook();
  const [showPinyin, setShowPinyin] = usePersistentFlag("hsk-textbook-dialogue-pinyin", true);
  const [showTranslation, setShowTranslation] = usePersistentFlag("hsk-textbook-dialogue-translation", true);
  return (
    <div className="tb-stack">
      <div className="tb-toolbar">
        <Toggle checked={showPinyin} onChange={setShowPinyin}>{L.showPinyin}</Toggle>
        <Toggle checked={showTranslation} onChange={setShowTranslation}>{L.showTranslation}</Toggle>
        <RateToggle />
      </div>
      {lesson.texts.map((text) => (
        <TextBlock key={text.id} text={text} lesson={lesson} showPinyin={showPinyin} showTranslation={showTranslation} />
      ))}
    </div>
  );
}
