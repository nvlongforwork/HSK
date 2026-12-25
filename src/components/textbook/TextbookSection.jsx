import useMarkdown from "../../hooks/useMarkdown";
import { getContentUrl } from "../../utils/mediaUrl";
import { parseTextbookLesson } from "../../utils/textbookLesson";
import Dialogue from "./Dialogue";
import Hanzi from "./Hanzi";
import LessonIntro from "./LessonIntro";
import Points from "./Points";
import Practice from "./Practice";
import Pronunciation from "./Pronunciation";
import Vocabulary from "./Vocabulary";
import { useTextbook } from "./useTextbook";
import "./textbook.css";

const views = {
  intro: LessonIntro,
  vocabulary: Vocabulary,
  dialogue: Dialogue,
  grammar: Points,
  pronunciation: Pronunciation,
  writing: Hanzi,
  exercises: Practice,
};

export default function TextbookSection({ level, lessonNum, view }) {
  const { L } = useTextbook();
  const { content, loading, error, retry } = useMarkdown(getContentUrl(level, lessonNum, "lesson.json"));
  const lesson = parseTextbookLesson(content);
  const View = views[view];

  if (loading || (!content && !error)) return <p className="tb-status" role="status">{L.loading}</p>;
  if (error || !lesson || !View) {
    return (
      <div className="tb-status" role="alert">
        <p>{L.loadError}</p>
        <button type="button" className="tb-button" onClick={retry}>{L.retry}</button>
      </div>
    );
  }
  return <div className="tb-root fade-in-up"><View lesson={lesson} /></div>;
}
