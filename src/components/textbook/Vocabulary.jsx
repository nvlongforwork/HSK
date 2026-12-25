import { useState } from "react";
import { pick } from "../../utils/textbookLesson";
import { posLabels } from "./labels";
import { ClipButton, RateToggle, Toggle, Zh } from "./shared";
import { usePersistentFlag, useTextbook } from "./useTextbook";

function WordCard({ word, lesson, showExample }) {
  const { language } = useTextbook();
  const pos = word.pos ? (posLabels[language] || posLabels.en)[word.pos] || word.pos : "";
  return (
    <li className="tb-word">
      <span className="tb-word-number">{word.n}</span>
      <div className="tb-word-main">
        <span className="tb-word-hanzi" lang="zh-CN">{word.zh}</span>
        <span className="tb-word-pinyin">{word.pinyin}</span>
      </div>
      <div className="tb-word-meaning">
        {pos && <span className="tb-pos">{pos}</span>}
        <span>{pick(word, language)}</span>
      </div>
      <ClipButton clip={word.audio} lessonNum={lesson.lesson} />
      {showExample && word.example && (
        <div className="tb-word-example">
          <Zh zh={word.example.zh} pinyin={word.example.pinyin} />
          <span className="tb-translation">{pick(word.example, language)}</span>
        </div>
      )}
    </li>
  );
}

function Flashcards({ lesson }) {
  const { language, L } = useTextbook();
  const [deck, setDeck] = useState(() => lesson.words.map((_, index) => index));
  const [position, setPosition] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [again, setAgain] = useState([]);
  const done = deck.length === 0;
  const word = lesson.words[deck[position]];

  function answer(known) {
    const nextAgain = known ? again : [...again, deck[position]];
    setFlipped(false);
    if (position + 1 < deck.length) {
      setAgain(nextAgain);
      setPosition(position + 1);
    } else {
      setDeck(nextAgain);
      setAgain([]);
      setPosition(0);
    }
  }

  function restart() {
    setDeck(lesson.words.map((_, index) => index));
    setPosition(0);
    setAgain([]);
    setFlipped(false);
  }

  if (done) {
    return (
      <div className="tb-panel tb-result">
        <p className="tb-result-score">{L.allKnown}</p>
        <button type="button" className="tb-button" onClick={restart}>{L.restart}</button>
      </div>
    );
  }

  return (
    <div className="tb-panel tb-flashcards">
      <p className="tb-hint">{L.cardsLeft}: {deck.length - position}</p>
      <button type="button" className={`tb-flashcard${flipped ? " is-flipped" : ""}`} onClick={() => setFlipped(!flipped)}>
        <span className="tb-flashcard-hanzi" lang="zh-CN">{word.zh}</span>
        {flipped ? (
          <span className="tb-flashcard-back">
            <span className="tb-word-pinyin">{word.pinyin}</span>
            <span>{pick(word, language)}</span>
          </span>
        ) : <small>{L.tapToFlip}</small>}
      </button>
      <div className="tb-actions">
        <ClipButton clip={word.audio} lessonNum={lesson.lesson} label={L.listen} />
        {flipped && (
          <>
            <button type="button" className="tb-button secondary" onClick={() => answer(false)}>{L.again}</button>
            <button type="button" className="tb-button" onClick={() => answer(true)}>{L.known}</button>
          </>
        )}
      </div>
    </div>
  );
}

export default function Vocabulary({ lesson }) {
  const { language, L } = useTextbook();
  const [mode, setMode] = useState("list");
  const [showExample, setShowExample] = usePersistentFlag("hsk-textbook-vocab-example", true);
  const byNumber = Object.fromEntries(lesson.words.map((word) => [word.n, word]));

  return (
    <div className="tb-stack">
      <div className="tb-toolbar">
        <div className="tb-segmented" role="group">
          <button type="button" aria-pressed={mode === "list"} onClick={() => setMode("list")}>{L.list}</button>
          <button type="button" aria-pressed={mode === "cards"} onClick={() => setMode("cards")}>{L.cards}</button>
        </div>
        {mode === "list" && <Toggle checked={showExample} onChange={setShowExample}>{L.example}</Toggle>}
        <RateToggle />
      </div>
      {mode === "cards" ? <Flashcards lesson={lesson} /> : lesson.texts.map((text) => (
        <section key={text.id} className="tb-panel">
          <header className="tb-text-header">
            <h2><span lang="zh-CN">课文 {text.id} · 生词</span> <span>{L.text} {text.id} · {L.newWords}</span></h2>
            {text.wordsAudio && <ClipButton clip={{ file: text.wordsAudio }} lessonNum={lesson.lesson} label={L.playWords} />}
          </header>
          <ol className="tb-words">
            {text.words.map((n) => <WordCard key={n} word={byNumber[n]} lesson={lesson} showExample={showExample} />)}
          </ol>
          {text.properNouns?.map((name) => {
            const noun = lesson.properNouns.find((item) => item.zh === name);
            return noun && (
              <div key={name} className="tb-proper">
                <span className="tb-pos">{L.properNoun}</span>
                <span lang="zh-CN" className="tb-word-hanzi small">{noun.zh}</span>
                <span className="tb-word-pinyin">{noun.pinyin}</span>
                <span>{pick(noun, language)}</span>
                <ClipButton clip={noun.audio} lessonNum={lesson.lesson} />
              </div>
            );
          })}
        </section>
      ))}
    </div>
  );
}
