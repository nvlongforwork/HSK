import { pick } from "../../utils/textbookLesson";
import { ChoiceQuestion } from "./questions";
import { ClipButton, RateToggle, RecordCompare, SectionTitle, Zh } from "./shared";
import { useTextbook } from "./useTextbook";

const contourPoints = (contour) => {
  const levels = contour.split("").map(Number);
  const step = 60 / Math.max(levels.length - 1, 1);
  return levels.map((level, index) => `${10 + index * step},${58 - (level - 1) * 12}`).join(" ");
};

function ToneContour({ contour, tone }) {
  return (
    <svg className={`tb-contour tone-${tone}`} viewBox="0 0 80 66" aria-hidden="true">
      {[1, 2, 3, 4, 5].map((level) => <line key={level} x1="6" x2="74" y1={58 - (level - 1) * 12} y2={58 - (level - 1) * 12} />)}
      <polyline points={contourPoints(contour)} />
    </svg>
  );
}

export default function Pronunciation({ lesson }) {
  const { language, L } = useTextbook();
  const data = lesson.pronunciation;
  const twister = data.twister;
  return (
    <div className="tb-stack">
      <section className="tb-panel">
        <SectionTitle zh="汉语拼音">Pinyin</SectionTitle>
        <p className="tb-explain">{pick(data.intro, language)}</p>
        <h3>{L.syllables}</h3>
        <div className="tb-table-wrap">
          <table className="tb-table">
            <thead><tr><th /><th>Pinyin</th><th>{L.initial}</th><th>{L.final}</th><th>{L.tone}</th></tr></thead>
            <tbody>
              {data.syllables.map((syllable) => (
                <tr key={syllable.zh}>
                  <td lang="zh-CN" className="tb-table-hanzi">{syllable.zh}</td>
                  <td className={`tone-text-${syllable.tone}`}>{syllable.pinyin}</td>
                  <td>{syllable.initial}</td>
                  <td>{syllable.final}</td>
                  <td>{syllable.tone}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="tb-panel">
        <SectionTitle zh="四声">{L.tones}</SectionTitle>
        <div className="tb-tones">
          {data.tones.map((tone) => (
            <div key={tone.tone} className={`tb-tone tone-${tone.tone}`}>
              <ToneContour contour={tone.contour} tone={tone.tone} />
              <span className="tb-tone-mark">{tone.mark}</span>
              <Zh zh={tone.zh} pinyin={tone.pinyin} />
              <span className="tb-translation">{pick(tone, language)}</span>
              <small>{pick(tone.describe, language)}</small>
            </div>
          ))}
        </div>
      </section>

      {data.rules.map((rule) => (
        <section key={rule.id} className="tb-panel">
          <SectionTitle zh={rule.title.zh}>{pick(rule.title, language)}</SectionTitle>
          <p className="tb-explain">{pick(rule.explain, language)}</p>
          <ul className="tb-rule-examples">
            {rule.examples.map((example) => {
              const word = lesson.words.find((item) => item.zh === example.zh);
              return (
                <li key={example.zh}>
                  <Zh zh={example.zh} pinyin={example.pinyin} />
                  {example.say && example.say !== example.pinyin && <span className="tb-say">{L.spoken} <b>{example.say}</b></span>}
                  {word && <ClipButton clip={word.audio} lessonNum={lesson.lesson} size={26} />}
                </li>
              );
            })}
          </ul>
        </section>
      ))}

      <section className="tb-panel">
        <header className="tb-text-header">
          <SectionTitle zh="跟读绕口令">{L.twister}</SectionTitle>
          <ClipButton clip={{ file: twister.audio }} lessonNum={lesson.lesson} label={L.playTrack} />
        </header>
        <p className="tb-hint">{L.twisterHint}</p>
        <RateToggle />
        <ol className="tb-lines">
          {twister.lines.map((line, index) => {
            const clip = { file: twister.audio, start: line.start, end: line.end };
            return (
              <li key={index} className="tb-line tb-twister-line">
                <div className="tb-bubble">
                  <Zh zh={line.zh} pinyin={line.pinyin} />
                  <span className="tb-translation">{pick(line, language)}</span>
                </div>
                <div className="tb-line-actions">
                  <ClipButton clip={clip} lessonNum={lesson.lesson} />
                  <RecordCompare clip={clip} lessonNum={lesson.lesson} />
                </div>
              </li>
            );
          })}
        </ol>
      </section>

      {data.drill?.length > 0 && (
        <section className="tb-panel">
          <SectionTitle zh="听音辨调">{L.drill}</SectionTitle>
          {data.drill.map((item, index) => (
            <div key={index} className="tb-drill-item">
              <ChoiceQuestion item={item} lesson={lesson} showPinyin={false} />
            </div>
          ))}
        </section>
      )}
    </div>
  );
}
