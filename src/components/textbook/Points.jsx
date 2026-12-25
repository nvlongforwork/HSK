import { pick } from "../../utils/textbookLesson";
import AudioButton from "../AudioButton";
import useMandarinVoice from "../../hooks/useMandarinVoice";
import { ChoiceQuestion } from "./questions";
import { Zh } from "./shared";
import { useTextbook } from "./useTextbook";

export default function Points({ lesson }) {
  const { language, L } = useTextbook();
  const voice = useMandarinVoice();
  return (
    <div className="tb-stack">
      {lesson.points.map((point, index) => (
        <article key={point.id} className="tb-panel tb-point">
          <h2>
            <span className="tb-point-number">{index + 1}</span>
            <span lang="zh-CN">{point.title.zh}</span>
            <span className="tb-point-title">{pick(point.title, language)}</span>
          </h2>
          {point.pattern && <p className="tb-pattern"><small>{L.pattern}</small><span lang="zh-CN">{point.pattern}</span></p>}
          <p className="tb-explain">{pick(point.explain, language)}</p>
          <h3>{L.examples}</h3>
          <ul className="tb-examples">
            {point.examples.map((example, i) => (
              <li key={i}>
                <Zh zh={example.zh} pinyin={example.pinyin} />
                <span className="tb-translation">{pick(example, language)}</span>
                {voice && <AudioButton text={example.zh.replace(/[→—]/g, "，")} voice={voice} size="26px" />}
              </li>
            ))}
          </ul>
          {point.check && (
            <div className="tb-check">
              <h3>{L.quickCheck}</h3>
              <ChoiceQuestion item={point.check} lesson={lesson} showPinyin />
            </div>
          )}
        </article>
      ))}
    </div>
  );
}
