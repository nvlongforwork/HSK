import { useState } from "react";
import { isOrderCorrect, pick, resolveClip, shuffle } from "../../utils/textbookLesson";
import { ClipButton, Zh } from "./shared";
import { useTextbook } from "./useTextbook";

const hanOnly = /^[\p{Script=Han}，。！？、]+$/u;

function OptionLabel({ option, language, showPinyin }) {
  if (option.zh) return <Zh zh={option.zh} pinyin={option.pinyin} showPinyin={showPinyin} />;
  if (option.text) return <span className="tb-option-pinyin">{option.text}</span>;
  return <span>{pick(option, language)}</span>;
}

function optionText(option, language) {
  if (option.zh) return `${option.zh}${option.pinyin ? ` (${option.pinyin})` : ""}`;
  return option.text || pick(option, language);
}

function Prompt({ text }) {
  return <p className={`tb-prompt${hanOnly.test(text) ? " is-zh" : ""}`} lang={hanOnly.test(text) ? "zh-CN" : undefined}>{text}</p>;
}

function Feedback({ correct, explain, answerText }) {
  const { L } = useTextbook();
  return (
    <div className={`tb-feedback ${correct ? "is-correct" : "is-incorrect"}`} role="status">
      <strong>{correct ? `✓ ${L.correct}` : `✗ ${L.incorrect}`}</strong>
      {!correct && answerText && <span> {L.answer}: <span lang="zh-CN">{answerText}</span></span>}
      {explain && <p>{explain}</p>}
    </div>
  );
}

export function ChoiceQuestion({ item, lesson, showPinyin, onResult }) {
  const { language } = useTextbook();
  const [order] = useState(() => shuffle(item.options.map((_, index) => index)));
  const [selected, setSelected] = useState(null);
  const clip = resolveClip(item.audio, lesson);
  const answered = selected !== null;

  function choose(index) {
    if (answered) return;
    setSelected(index);
    onResult?.(index === item.answer);
  }

  return (
    <div className="tb-question">
      {item.context && (
        <div className="tb-context">
          {item.context.map((line, index) => (
            <p key={index}>
              <span className="tb-context-speaker" lang="zh-CN">{line.speaker}：</span>
              {line.zh === "___"
                ? <span className="tb-blank">{answered ? <Zh zh={item.options[item.answer].zh} pinyin={item.options[item.answer].pinyin} showPinyin={showPinyin} /> : "？"}</span>
                : <Zh zh={line.zh} pinyin={line.pinyin} showPinyin={showPinyin} />}
            </p>
          ))}
        </div>
      )}
      <div className="tb-prompt-row">
        {clip && <ClipButton clip={clip} lessonNum={lesson.lesson} size={44} />}
        <Prompt text={pick(item.prompt, language)} />
      </div>
      <div className="tb-options">
        {order.map((index) => {
          const state = !answered ? "" : index === item.answer ? " is-correct" : index === selected ? " is-incorrect" : " is-muted";
          return (
            <button key={index} type="button" className={`tb-option${state}`} onClick={() => choose(index)} disabled={answered && index !== selected && index !== item.answer}>
              <OptionLabel option={item.options[index]} language={language} showPinyin={showPinyin} />
            </button>
          );
        })}
      </div>
      {answered && (
        <Feedback correct={selected === item.answer} explain={pick(item.explain, language)}
          answerText={optionText(item.options[item.answer], language)} />
      )}
    </div>
  );
}

export function MatchQuestion({ item, showPinyin, onResult }) {
  const { language, L } = useTextbook();
  const [left] = useState(() => shuffle(item.pairs.map((_, index) => index)));
  const [right] = useState(() => shuffle(item.pairs.map((_, index) => index)));
  const [active, setActive] = useState(null);
  const [matched, setMatched] = useState(() => new Set());
  const [wrong, setWrong] = useState(null);
  const [mistakes, setMistakes] = useState(0);
  const done = matched.size === item.pairs.length;

  function chooseRight(index) {
    if (active === null || matched.has(index)) return;
    if (index === active) {
      const next = new Set(matched).add(index);
      setMatched(next);
      setActive(null);
      if (next.size === item.pairs.length) onResult?.(mistakes === 0);
    } else {
      setMistakes((count) => count + 1);
      setWrong(index);
      setTimeout(() => setWrong(null), 600);
    }
  }

  return (
    <div className="tb-question">
      {item.prompt && <Prompt text={pick(item.prompt, language)} />}
      <div className="tb-match">
        <div className="tb-match-column">
          {left.map((index) => (
            <button key={index} type="button" disabled={matched.has(index)}
              className={`tb-option${matched.has(index) ? " is-correct" : active === index ? " is-active" : ""}`}
              onClick={() => setActive(index)}>
              <Zh zh={item.pairs[index].zh} pinyin={item.pairs[index].pinyin} showPinyin={showPinyin} />
            </button>
          ))}
        </div>
        <div className="tb-match-column">
          {right.map((index) => (
            <button key={index} type="button" disabled={matched.has(index)}
              className={`tb-option tb-option-meaning${matched.has(index) ? " is-correct" : wrong === index ? " is-incorrect" : ""}`}
              onClick={() => chooseRight(index)}>
              {pick(item.pairs[index].meaning, language)}
            </button>
          ))}
        </div>
      </div>
      {done && (
        <div className={`tb-feedback ${mistakes === 0 ? "is-correct" : "is-incorrect"}`} role="status">
          <strong>✓ {L.matchDone}</strong>{mistakes > 0 && <span> ({mistakes} {L.mistakes})</span>}
        </div>
      )}
    </div>
  );
}

export function OrderQuestion({ item, onResult }) {
  const { language, L } = useTextbook();
  const [pool] = useState(() => {
    let order = shuffle(item.tokens.map((_, index) => index));
    if (order.every((value, index) => value === index) && order.length > 1) order = [...order.slice(1), order[0]];
    return order;
  });
  const [picked, setPicked] = useState([]);
  const [result, setResult] = useState(null);
  const [reported, setReported] = useState(false);
  const tokens = picked.map((index) => item.tokens[index]);

  function check() {
    const correct = isOrderCorrect(tokens, item.answers);
    setResult(correct);
    if (!reported) {
      setReported(true);
      onResult?.(correct);
    }
  }

  function reset() {
    setPicked([]);
    setResult(null);
  }

  return (
    <div className="tb-question">
      <Prompt text={pick(item.prompt, language)} />
      <div className="tb-order-answer" aria-live="polite">
        {picked.length === 0 ? <span className="tb-order-placeholder">…</span> : picked.map((index) => (
          <button key={index} type="button" className="tb-token is-picked" lang="zh-CN" disabled={result !== null}
            onClick={() => setPicked(picked.filter((value) => value !== index))}>{item.tokens[index]}</button>
        ))}
      </div>
      <div className="tb-order-pool">
        {pool.map((index) => (
          <button key={index} type="button" className="tb-token" lang="zh-CN" disabled={picked.includes(index) || result !== null}
            onClick={() => setPicked([...picked, index])}>{item.tokens[index]}</button>
        ))}
      </div>
      <div className="tb-actions">
        {result === null ? (
          <>
            <button type="button" className="tb-button secondary" onClick={reset} disabled={!picked.length}>{L.undo}</button>
            <button type="button" className="tb-button" onClick={check} disabled={picked.length !== item.tokens.length}>{L.check}</button>
          </>
        ) : !result && <button type="button" className="tb-button secondary" onClick={reset}>{L.tryAgain}</button>}
      </div>
      {result !== null && (
        <div className={`tb-feedback ${result ? "is-correct" : "is-incorrect"}`} role="status">
          <strong>{result ? `✓ ${L.correct}` : `✗ ${L.incorrect}`}</strong>
          <p><span lang="zh-CN">{item.answers[0]}</span> · {item.pinyin}</p>
        </div>
      )}
    </div>
  );
}

export function Question(props) {
  if (props.item.type === "match") return <MatchQuestion {...props} />;
  if (props.item.type === "order") return <OrderQuestion {...props} />;
  return <ChoiceQuestion {...props} />;
}
