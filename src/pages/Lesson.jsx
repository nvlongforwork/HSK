import { useEffect, useRef, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useLanguage } from "../i18n/useLanguage";
import hsk1Lessons from "../data/hsk1";
import hsk2Lessons from "../data/hsk2";
import hsk3Lessons from "../data/hsk3";

const LESSONS_BY_LEVEL = { 1: hsk1Lessons, 2: hsk2Lessons, 3: hsk3Lessons };
import PinyinText from "../components/PinyinText";
import "./lesson.css";

const copy = {
  en: { full: "Full screen", download: "Download (works offline)", back: "All lessons", soon: "This lesson is being prepared.", notFound: "This lesson does not exist." },
  vi: { full: "Toàn màn hình", download: "Tải về (dùng offline)", back: "Danh sách bài", soon: "Bài học này đang được chuẩn bị.", notFound: "Bài học này không tồn tại." },
};

export default function Lesson() {
  const { language } = useLanguage();
  const { level, lessonSlug } = useParams();
  const frame = useRef(null);
  // Only the first load takes the language from the URL; later switches are sent as messages.
  const [initialLanguage] = useState(language);
  const text = copy[language] || copy.en;
  const lessonNum = Number(lessonSlug?.match(/^lesson-(\d+)$/)?.[1]);
  const lesson = LESSONS_BY_LEVEL[level]?.find((item) => item.id === lessonNum) ?? null;
  const src = lesson?.ready ? `${import.meta.env.BASE_URL}lessons/${lesson.file}` : null;

  // The lesson keeps its own state, so language changes are sent to it instead of reloading it.
  useEffect(() => {
    frame.current?.contentWindow?.postMessage({ type: "hsk-lang", lang: language }, "*");
  }, [language]);

  if (!lesson || !src) {
    return (
      <main className="lesson-page">
        <div className="lesson-empty">
          {lesson && <h1><PinyinText>{lesson.topicZh}</PinyinText></h1>}
          <p>{lesson ? text.soon : text.notFound}</p>
          <Link className="lesson-action" to={`/hsk/${level}`}>← {text.back}</Link>
        </div>
      </main>
    );
  }

  return (
    <main className="lesson-page">
      <div className="lesson-bar">
        <Link className="lesson-action ghost" to={`/hsk/${level}`} aria-label={text.back}>← <span className="lesson-label">{text.back}</span></Link>
        <h1><span lang="zh-CN">{lesson.titleZh} · {lesson.topicZh}</span></h1>
        <button type="button" className="lesson-action ghost" onClick={() => frame.current?.requestFullscreen?.()} aria-label={text.full}>⛶ <span className="lesson-label">{text.full}</span></button>
        <a className="lesson-action" href={src} download={lesson.file} aria-label={text.download}>⬇ <span className="lesson-label">{text.download}</span></a>
      </div>
      <iframe
        ref={frame}
        className="lesson-frame"
        title={`${lesson.titleZh} ${lesson.topicZh}`}
        src={`${src}?lang=${initialLanguage}`}
        allow="fullscreen; autoplay; microphone"
        allowFullScreen
        onLoad={() => frame.current?.contentWindow?.postMessage({ type: "hsk-lang", lang: language }, "*")}
      />
    </main>
  );
}
