import { useEffect, useRef, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useLanguage } from "../i18n/useLanguage";
import { SpeakerIcon } from "../components/AudioButton";
import useMandarinVoice from "../hooks/useMandarinVoice";
import { displayStoryWord, storiesForShelf, storyShelfFromParam, storyShelves, storyVocabularyLevelLabel, validateCatalog, validateStory } from "../story/storyData";
import useStoryNarration from "../story/useStoryNarration";
import "./story.css";

const base = `${import.meta.env.BASE_URL}story/`;
const syllabusUrl = "https://download.chinesetest.cn/newhsk-site/Syllabus/H_DG_1110.pdf";

function StoryThemeSwitch({ theme, onChange, language }) {
  const vi = language === "vi";
  return (
    <div className="story-theme-switch" role="group" aria-label={vi ? "Chọn nền đọc" : "Reading background"}>
      <button type="button" aria-pressed={theme === "light"} onClick={() => onChange("light")}>☀ {vi ? "Sáng" : "Light"}</button>
      <button type="button" aria-pressed={theme === "dark"} onClick={() => onChange("dark")}>☾ {vi ? "Tối" : "Dark"}</button>
    </div>
  );
}

async function fetchStoryJson(path, signal) {
  const response = await fetch(`${base}${path}`, { signal });
  if (!response.ok) throw new Error(`Story data unavailable: ${path}`);
  return response.json();
}

function StoryWord({ token, showPinyin, showMeaning, isKey, language }) {
  const [open, setOpen] = useState(false);
  if (typeof token === "string") return <span className="story-punctuation">{token}</span>;
  const meaning = token.meaning[language] || token.meaning.en;
  return (
    <span className="story-word-wrap">
      <button type="button" className={`story-word${isKey ? " is-key" : ""}${open ? " is-open" : ""}`} lang="zh-CN"
        aria-label={`${displayStoryWord(token.text)}, ${token.pinyin}, ${meaning}`}
        aria-expanded={open} onClick={() => setOpen((value) => !value)} onBlur={() => setOpen(false)}>
        <span className="story-hanzi">{displayStoryWord(token.text)}</span>
        {showPinyin && <span className="story-annotation" lang="zh-Latn">{token.pinyin}</span>}
        {showMeaning && <span className="story-annotation story-meaning" lang={language}>{meaning}</span>}
        <span className="story-tooltip" role="tooltip">
          <span lang="zh-Latn">{token.pinyin}</span>
          <span lang={language}>{meaning}</span>
        </span>
      </button>
    </span>
  );
}

function useStoryWordAudio(narration, enabled) {
  const voice = useMandarinVoice(enabled);
  const [playingWord, setPlayingWord] = useState("");
  const playbackId = useRef(0);

  useEffect(() => () => {
    playbackId.current += 1;
    window.speechSynthesis?.cancel();
  }, []);

  const playWord = (word) => {
    if (!voice || !window.speechSynthesis) return;
    narration.stop();
    const id = ++playbackId.current;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(displayStoryWord(word.text));
    utterance.voice = voice;
    utterance.lang = voice.lang;
    utterance.rate = 0.85;
    utterance.onstart = () => { if (playbackId.current === id) setPlayingWord(word.text); };
    const finish = () => { if (playbackId.current === id) setPlayingWord(""); };
    utterance.onend = finish;
    utterance.onerror = finish;
    window.speechSynthesis.speak(utterance);
  };
  return { voice, playingWord, playWord };
}

function StoryWordlist({ words, audio, language, storyLevel, shelf }) {
  const { voice, playingWord, playWord } = audio;
  const vi = language === "vi";
  if (!words.length) return null;

  return (
    <section className="story-wordlist" aria-label={vi ? "Từ cần nhớ" : "Key vocabulary"}>
      <h3>{vi ? "Từ cần nhớ" : "Key words to remember"} <small>· {words.length} {vi ? "từ" : "words"}</small></h3>
      <p>{vi ? "Bấm vào từng từ để nghe phát âm tiếng Trung." : "Select a word to hear its Mandarin pronunciation."}</p>
      <div className="story-wordlist-grid">
        {words.map((word) => <button key={word.text} type="button" onClick={() => playWord(word)}
          disabled={!voice} className="story-wordlist-card"
          aria-label={`${vi ? "Nghe" : "Listen to"} ${displayStoryWord(word.text)}, ${word.pinyin}, ${word.meaning[language]}, ${word.level ? storyVocabularyLevelLabel(word.level, shelf, "New HSK") : (vi ? "chưa phân cấp" : "unclassified")}`}>
          <span className="story-wordlist-character" lang="zh-CN">{displayStoryWord(word.text)}</span>
          <span className="story-wordlist-pinyin" lang="zh-Latn">{word.pinyin}</span>
          <span className="story-wordlist-meaning" lang={language}>{word.meaning[language]}</span>
          <span className={`story-wordlist-level${word.level ? "" : " is-unclassified"}`}>{word.level ? storyVocabularyLevelLabel(word.level, shelf, "New HSK") : (vi ? "Chưa phân cấp" : "Unclassified")}</span>
          <span className="story-wordlist-sound" aria-hidden="true"><SpeakerIcon size="30px" playing={playingWord === word.text} /></span>
        </button>)}
      </div>
      {storyLevel === 1 && <p className="story-syllabus-note">{vi ? "Cấp độ đối chiếu theo " : "Levels checked against the "}<a href={syllabusUrl} target="_blank" rel="noopener noreferrer">{vi ? "đề cương New HSK 2025" : "official New HSK 2025 syllabus"}</a>. {vi ? "Từ không khớp mục từ trong danh sách được ghi Chưa phân cấp." : "Words without an exact headword match are marked Unclassified."}</p>}
      {storyLevel >= 2 && <p className="story-syllabus-note">{vi ? `Nhãn ${shelf === "4b" ? "HSK 1–3, 4上 và 4下" : shelf === "4a" ? "HSK 1–3 và 4上" : `HSK 1–${storyLevel}`} theo danh sách từ của tài liệu truyện được cung cấp. Tên riêng ghi Chưa phân cấp.` : `${shelf === "4b" ? "HSK 1–3, 4上 and 4下" : shelf === "4a" ? "HSK 1–3 and 4上" : `HSK 1–${storyLevel}`} labels follow the vocabulary list in the supplied stories. Names are marked Unclassified.`}</p>}
      {!voice && <p role="status">{vi ? "Thiết bị chưa có giọng tiếng Trung; hãy bật giọng đọc tiếng Trung để nghe từ." : "Enable a Mandarin voice on your device to listen to words."}</p>}
    </section>
  );
}

function StoryVocabulary({ words, audio, language, storyLevel, shelf }) {
  const [filter, setFilter] = useState(0);
  const vi = language === "vi";
  if (!words.length) return null;
  const levels = Array.from({ length: shelf === "4b" ? 5 : storyLevel }, (_, index) => index + 1);
  const counts = levels.map((level) => `${storyVocabularyLevelLabel(level, shelf)}: ${words.filter((word) => word.level === level).length}`).join(" · ");
  const visible = filter ? words.filter((word) => word.level === filter) : words;
  return (
    <details className="story-vocabulary" open>
      <summary>{vi ? "Từ vựng trong truyện" : "Vocabulary in this story"} <small>· {words.length} {vi ? "từ" : "words"} ({counts})</small></summary>
      <div className="story-vocabulary-filters" role="group" aria-label={vi ? "Lọc từ vựng theo cấp độ" : "Filter vocabulary by level"}>
        {[[0, vi ? "Tất cả" : "All"], ...levels.map((level) => [level, vi ? `Chỉ ${storyVocabularyLevelLabel(level, shelf)}` : `${storyVocabularyLevelLabel(level, shelf)} only`])].map(([value, label]) => (
          <button key={value} type="button" aria-pressed={filter === value} onClick={() => setFilter(value)}>{label}</button>
        ))}
      </div>
      <div className="story-vocabulary-grid">
        {visible.map((word) => <button key={word.text} type="button" className="story-vocabulary-card" onClick={() => audio.playWord(word)} disabled={!audio.voice}
          aria-label={`${vi ? "Nghe" : "Listen to"} ${displayStoryWord(word.text)}, ${word.pinyin}, ${word.meaning[language]}, ${storyVocabularyLevelLabel(word.level, shelf)}`}>
          <span className="story-vocabulary-hanzi" lang="zh-CN">{displayStoryWord(word.text)}</span>
          <span className="story-vocabulary-pinyin" lang="zh-Latn">{word.pinyin}</span>
          <span className="story-vocabulary-meaning" lang={language}>{word.meaning[language]}</span>
          <span className={`story-vocabulary-level is-level-${word.level}`}>{storyVocabularyLevelLabel(word.level, shelf)}</span>
          <span className="story-vocabulary-sound" aria-hidden="true"><SpeakerIcon size="23px" playing={audio.playingWord === word.text} /></span>
        </button>)}
      </div>
      {!audio.voice && <p role="status">{vi ? "Thiết bị chưa có giọng tiếng Trung để phát âm từ." : "No Mandarin voice is available for word audio on this device."}</p>}
    </details>
  );
}

function StoryReader({ story, title, subtitle, number, level, shelf, previous, next, language, theme, onThemeChange, zoom, onZoomChange }) {
  const [showPinyin, setShowPinyin] = useState(false);
  const [showMeaning, setShowMeaning] = useState(false);
  const [showTranslation, setShowTranslation] = useState(false);
  const [fullscreenMode, setFullscreenMode] = useState("off");
  const [fullscreenPending, setFullscreenPending] = useState(false);
  const readerRef = useRef(null);
  const fullscreenButtonRef = useRef(null);
  const narration = useStoryNarration(story.paragraphs);
  const wordAudio = useStoryWordAudio(narration, story.wordlist.length > 0 || story.vocabulary.length > 0);
  const vi = language === "vi";
  const isFullscreen = fullscreenMode !== "off";
  const keyWords = new Set(story.wordlist.map((word) => word.text));

  useEffect(() => {
    const reader = readerRef.current;
    const syncFullscreen = () => {
      if (document.fullscreenElement === reader) {
        setFullscreenMode("native");
      } else {
        setFullscreenMode((mode) => mode === "native" ? "off" : mode);
      }
    };
    document.addEventListener("fullscreenchange", syncFullscreen);
    return () => {
      document.removeEventListener("fullscreenchange", syncFullscreen);
      if (document.fullscreenElement === reader) document.exitFullscreen().catch(() => {});
    };
  }, []);

  useEffect(() => {
    if (fullscreenMode !== "fallback") return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setFullscreenMode("off");
        fullscreenButtonRef.current?.focus();
      }
    };
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleEscape);
    };
  }, [fullscreenMode]);

  const toggleFullscreen = async () => {
    if (fullscreenMode === "fallback") {
      setFullscreenMode("off");
      return;
    }
    if (fullscreenMode === "native") {
      if (document.fullscreenElement === readerRef.current) {
        try { await document.exitFullscreen(); } catch { setFullscreenMode("off"); }
      } else {
        setFullscreenMode("off");
      }
      return;
    }
    if (!readerRef.current || fullscreenPending) return;
    setFullscreenPending(true);
    try {
      if (!readerRef.current.requestFullscreen) throw new Error("Fullscreen API unavailable");
      await readerRef.current.requestFullscreen();
      setFullscreenMode("native");
    } catch {
      setFullscreenMode("fallback");
    } finally {
      setFullscreenPending(false);
    }
  };

  return (
    <article ref={readerRef} className={fullscreenMode === "fallback" ? "story-reader story-reader--fullscreen" : "story-reader"}>
      <div className="story-reader-topbar">
        <div>
          <h2>{number}. {title}</h2>
          {subtitle && <p className="story-subtitle">{subtitle}</p>}
        </div>
        <button ref={fullscreenButtonRef} type="button" className="story-fullscreen-button"
          onClick={toggleFullscreen} disabled={fullscreenPending} aria-pressed={isFullscreen}>
          <span aria-hidden="true">{isFullscreen ? "⤢" : "⛶"}</span>
          {isFullscreen ? (vi ? "Thoát toàn màn hình" : "Exit full screen") : (vi ? "Đọc toàn màn hình" : "Full-screen reading")}
        </button>
      </div>
      <div className="story-toolbar" aria-label={vi ? "Công cụ đọc" : "Reading controls"}>
        <StoryThemeSwitch theme={theme} onChange={onThemeChange} language={language} />
        <div className="story-control-group">
          <span>{vi ? "Cỡ chữ toàn trang" : "Page text size"}</span>
          <button type="button" onClick={() => onZoomChange(-10)} disabled={zoom <= 70} aria-label={vi ? "Thu nhỏ chữ trên toàn trang đọc" : "Decrease text size across the story page"}>A−</button>
          <span aria-live="polite">{zoom}%</span>
          <button type="button" onClick={() => onZoomChange(10)} disabled={zoom >= 160} aria-label={vi ? "Phóng to chữ trên toàn trang đọc" : "Increase text size across the story page"}>A+</button>
        </div>
        <label className="story-check"><input type="checkbox" checked={showPinyin} onChange={(event) => setShowPinyin(event.target.checked)} />{vi ? "Hiện tất cả pinyin" : "Show all pinyin"}</label>
        <label className="story-check"><input type="checkbox" checked={showMeaning} onChange={(event) => setShowMeaning(event.target.checked)} />{vi ? "Hiện tất cả nghĩa" : "Show all meanings"}</label>
        {story.translations.vi?.length > 0 && <label className="story-check"><input type="checkbox" checked={showTranslation} onChange={(event) => setShowTranslation(event.target.checked)} />{vi ? "Bản dịch từng đoạn" : "Vietnamese paragraph translation"}</label>}
      </div>

      <div className="story-player" aria-label={vi ? "Nghe truyện" : "Listen to story"}>
        <strong>♫ {vi ? "Nghe truyện" : "Listen to the story"}</strong>
        <button type="button" onClick={narration.toggle} disabled={!narration.available}>
          {narration.status === "playing" ? (vi ? "Tạm dừng" : "Pause") : narration.status === "paused" ? (vi ? "Tiếp tục" : "Resume") : (vi ? "Phát từ đầu" : "Play from start")}
        </button>
        <button type="button" onClick={narration.stop} disabled={!narration.available || !["playing", "paused"].includes(narration.status)}>{vi ? "Dừng" : "Stop"}</button>
        <label>{vi ? "Tốc độ" : "Speed"}
          <select value={narration.rate} onChange={(event) => narration.changeRate(Number(event.target.value))}>
            <option value="0.7">0.7×</option><option value="0.85">0.85×</option><option value="1">1×</option><option value="1.2">1.2×</option>
          </select>
        </label>
        {!narration.available && <span role="status">{vi ? "Trình duyệt này chưa có giọng đọc tiếng Trung. Hãy bật giọng tiếng Trung trong cài đặt thiết bị." : "No Mandarin voice found. Enable a Chinese voice in your device settings."}</span>}
        {narration.status === "error" && <span role="alert">{vi ? "Không thể phát giọng đọc trên thiết bị này." : "Speech playback failed on this device."}</span>}
      </div>

      <StoryWordlist words={story.wordlist} audio={wordAudio} language={language} storyLevel={level} shelf={shelf} />
      <p className="story-hint">{vi ? "Di chuột hoặc chạm vào từ để xem pinyin và nghĩa. Dùng Tab để tra từ bằng bàn phím." : "Hover or tap a word for pinyin and its meaning. Use Tab to explore with a keyboard."}</p>
      <div className="story-text">
        {story.paragraphs.map((paragraph, pIndex) => (
          <div key={pIndex} className="story-paragraph-block">
            <p className={narration.index === pIndex ? "story-paragraph is-speaking" : "story-paragraph"}>
              {paragraph.map((token, index) => <StoryWord key={index} token={token} showPinyin={showPinyin} showMeaning={showMeaning} isKey={typeof token !== "string" && keyWords.has(token.text)} language={language} />)}
            </p>
            {showTranslation && story.translations.vi?.[pIndex] && <p className="story-paragraph-translation" lang="vi">{story.translations.vi[pIndex]}</p>}
          </div>
        ))}
      </div>
      <StoryVocabulary words={story.vocabulary} audio={wordAudio} language={language} storyLevel={level} shelf={shelf} />
      <nav className="story-neighbors" aria-label={vi ? "Chuyển truyện" : "Story navigation"}>
        {previous && <Link to={`/story/${shelf}/${previous.id}`} rel="prev">
          <span>{vi ? "← Truyện trước" : "← Previous story"}</span>
          <strong>{number - 1}. {previous.title}</strong>
        </Link>}
        {next && <Link to={`/story/${shelf}/${next.id}`} rel="next">
          <span>{vi ? "Truyện tiếp →" : "Next story →"}</span>
          <strong>{number + 1}. {next.title}</strong>
        </Link>}
      </nav>
    </article>
  );
}

export default function Story() {
  const { level, storyId } = useParams();
  const navigate = useNavigate();
  const { language } = useLanguage();
  const vi = language === "vi";
  const currentShelf = storyShelfFromParam(level);
  const currentLevel = Number(currentShelf[0]);
  const shelfLabel = currentShelf === "4a" ? "HSK 4上" : currentShelf === "4b" ? "HSK 4下" : `HSK ${currentLevel}`;
  const [catalog, setCatalog] = useState(null);
  const [catalogError, setCatalogError] = useState(false);
  const [story, setStory] = useState(null);
  const [storyError, setStoryError] = useState(null);
  const storyListRef = useRef(null);
  const [theme, setTheme] = useState(() => {
    try { return window.localStorage.getItem("hsk-story-theme") === "dark" ? "dark" : "light"; }
    catch { return "light"; }
  });
  const changeTheme = (nextTheme) => {
    setTheme(nextTheme);
    try { window.localStorage.setItem("hsk-story-theme", nextTheme); } catch { /* local storage may be unavailable */ }
  };
  const [zoom, setZoom] = useState(() => {
    try {
      const saved = Number(window.localStorage.getItem("hsk-story-zoom"));
      return Number.isInteger(saved) && saved >= 70 && saved <= 160 ? saved : 100;
    } catch { return 100; }
  });
  const changeZoom = (delta) => {
    const next = Math.max(70, Math.min(160, zoom + delta));
    setZoom(next);
    try { window.localStorage.setItem("hsk-story-zoom", String(next)); } catch { /* local storage may be unavailable */ }
  };

  useEffect(() => {
    const controller = new AbortController();
    fetchStoryJson("index.json", controller.signal)
      .then((data) => { setCatalog(validateCatalog(data)); setCatalogError(false); })
      .catch((error) => { if (error.name !== "AbortError") setCatalogError(true); });
    return () => controller.abort();
  }, []);

  const levelStories = catalog ? storiesForShelf(catalog, currentShelf) : [];
  const firstStoryId = levelStories[0]?.id;
  const storyIndex = levelStories.findIndex((item) => item.id === storyId);
  const entry = levelStories[storyIndex];
  const previous = storyIndex > 0 ? levelStories[storyIndex - 1] : null;
  const next = storyIndex >= 0 ? levelStories[storyIndex + 1] : null;
  useEffect(() => {
    if (catalog && !storyId && firstStoryId) {
      navigate(`/story/${currentShelf}/${firstStoryId}`, { replace: true });
    }
  }, [catalog, storyId, currentShelf, firstStoryId, navigate]);
  useEffect(() => {
    if (storyId) window.scrollTo(0, 0);
  }, [storyId]);
  useEffect(() => {
    const list = storyListRef.current;
    const selected = list?.querySelector('[aria-current="page"]');
    if (!selected || !list.clientHeight) return;
    const top = selected.offsetTop;
    if (top < list.scrollTop) list.scrollTop = Math.max(0, top - 12);
    else if (top + selected.offsetHeight > list.scrollTop + list.clientHeight) {
      list.scrollTop = top + selected.offsetHeight - list.clientHeight + 12;
    }
  }, [storyId, currentLevel, catalog]);
  useEffect(() => {
    if (!entry) return;
    const controller = new AbortController();
    Promise.all([fetchStoryJson(entry.file, controller.signal), entry.dictionary
      ? fetchStoryJson(entry.dictionary, controller.signal) : Promise.resolve({})])
      .then(([data, dictionary]) => { setStory({ key: `${currentShelf}/${entry.id}`, content: validateStory(data, dictionary) }); setStoryError(null); })
      .catch((error) => { if (error.name !== "AbortError") setStoryError(`${currentShelf}/${entry.id}`); });
    return () => controller.abort();
  }, [entry, currentShelf]);

  return (
    <main className="story-page" data-story-theme={theme} style={{ "--story-font-scale": zoom / 100 }}>
      <header className="story-heading">
        <div>
          <span className="story-eyebrow">阅读 · READING</span>
          <h1>{vi ? "Thư viện truyện HSK" : "HSK story library"}</h1>
          <p>{vi ? "Chọn cấp độ, đọc truyện và luyện nghe tiếng Trung." : "Choose a level, read a story and practise listening in Mandarin."}</p>
        </div>
        <StoryThemeSwitch theme={theme} onChange={changeTheme} language={language} />
      </header>
      <nav className="story-levels" aria-label={vi ? "Cấp độ truyện" : "Story levels"}>
        {storyShelves.map((shelf) => <Link key={shelf} to={`/story/${shelf}`} className={currentShelf === shelf ? "is-current" : ""} aria-current={currentShelf === shelf ? "page" : undefined}>{shelf === "4a" ? "HSK 4上" : shelf === "4b" ? "HSK 4下" : `HSK ${shelf}`}</Link>)}
      </nav>
      {catalogError ? <p className="story-empty" role="alert">{vi ? "Chưa tải được danh mục truyện. Hãy thử tải lại trang." : "Could not load stories. Please reload the page."}</p>
        : catalog === null ? <p className="story-empty" role="status">{vi ? "Đang tải truyện…" : "Loading stories…"}</p>
        : <div className="story-shell">
          <div className="story-mobile-picker">
            <label htmlFor="story-mobile-select">{vi ? `Chọn truyện ${shelfLabel}` : `Choose a ${shelfLabel} story`}</label>
            <select id="story-mobile-select" value={entry?.id || ""} onChange={(event) => navigate(`/story/${currentShelf}/${event.target.value}`)} disabled={!levelStories.length}>
              <option value="">{vi ? "Chọn truyện" : "Choose a story"}</option>
              {levelStories.map((item, index) => <option key={item.id} value={item.id}>{index + 1}. {item.title}</option>)}
            </select>
          </div>
          <div className="story-layout">
            <aside ref={storyListRef} className="story-list" aria-label={`${shelfLabel} ${vi ? "truyện" : "stories"}`}>
              <h2>{shelfLabel} <small>· {levelStories.length} {vi ? "truyện" : "stories"}</small></h2>
              {levelStories.map((item, index) => <Link key={item.id} to={`/story/${currentShelf}/${item.id}`} className={storyId === item.id ? "is-selected" : ""} aria-current={storyId === item.id ? "page" : undefined}><span className="story-list-number">{index + 1}.</span><span className="story-list-title">{item.title}</span><span aria-hidden="true">›</span></Link>)}
              {!levelStories.length && <p>{vi ? "Chưa có truyện ở cấp độ này. Truyện sẽ xuất hiện tại đây khi được thêm vào." : "No stories in this level yet. New stories will appear here when added."}</p>}
            </aside>
            <section className="story-content" aria-label={vi ? "Nội dung truyện" : "Story content"}>
              {storyId && !entry ? <p className="story-empty">{vi ? "Không tìm thấy truyện này." : "Story not found."}</p>
                : entry && storyError === `${currentShelf}/${entry.id}` ? <p className="story-empty" role="alert">{vi ? "Không tải được truyện này. Hãy thử tải lại trang." : "Could not load this story. Please reload the page."}</p>
                : entry && story?.key !== `${currentShelf}/${entry.id}` ? <p className="story-empty" role="status">{vi ? "Đang tải nội dung…" : "Loading story…"}</p>
                : entry && story ? <StoryReader key={`${currentShelf}/${entry.id}`} story={story.content} title={entry.title} subtitle={entry.subtitle?.[language]} number={storyIndex + 1} level={currentLevel} shelf={currentShelf} previous={previous} next={next} language={language} theme={theme} onThemeChange={changeTheme} zoom={zoom} onZoomChange={changeZoom} />
                : <div className="story-empty"><span aria-hidden="true">书</span><p>{vi ? "Chọn một truyện để bắt đầu đọc." : "Select a story to begin reading."}</p></div>}
            </section>
          </div>
        </div>}
    </main>
  );
}
