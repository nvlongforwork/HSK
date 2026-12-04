import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { useLanguage } from "../i18n/useLanguage";
import { getWorksheetPinyin, loadStrokeData, MAX_CHARACTERS, MAX_CHARACTERS_PER_PAGE, parseWritingWords, renderWorksheetPages } from "../utils/writingWorksheet";
import { analyzeCharacters, loadHanziDictionary, paginateAnalysisEntries } from "../utils/hanziAnalysis";
import brushFontUrl from "@expo-google-fonts/ma-shan-zheng/400Regular/MaShanZheng_400Regular.ttf?url";
import pinyinFontUrl from "../assets/fonts/Cohaerentia-Regular.ttf?url";
import fallbackPinyinFontUrl from "@expo-google-fonts/noto-sans/400Regular/NotoSans_400Regular.ttf?url";
import "./writing-worksheet.css";

const labels = {
  en: {
    title: "Create a writing worksheet", subtitle: "Make printable Chinese character practice pages in minutes.",
    input: "Characters, words or sentences to practise", hint: `Enter words on separate lines or separate them with commas. For a short sentence without punctuation, select “Treat each line as a sentence”. A sentence and its pinyin appear above the character rows. Up to ${MAX_CHARACTERS_PER_PAGE} individual characters fit on each A4 page.`,
    paperTitle: "Title on the worksheet (optional)", paperPlaceholder: "Chinese writing practice",
    example: "Try words", exampleSentence: "Try a sentence", sentenceMode: "Treat each line as a sentence", create: "Download A4 PDF", creating: "Creating PDF…",
    preview: "A4 preview", previewHint: "The first square is a model, the next four are tracing guides, and the remaining six are for independent practice.",
    empty: "Enter Chinese characters to see the worksheet.", invalid: `Enter 1–${MAX_CHARACTERS} Chinese characters.`,
    characters: "characters", pages: "pages", back: "Back to home", notice: "Stroke guides are available for supported characters. Tracing grids remain available for other characters.",
    error: "Could not create the PDF. Please try again.",
    radical: "Analyse radicals", story: "How the character formed", analysisHint: "Selected notes appear as extra A4 pages in the preview and PDF. Each distinct character is explained once.",
    analysisLoading: "Loading character notes…", analysisError: "Character notes are unavailable. Try again in a moment.",
    radicalLabel: "Dictionary radical", parts: "Visible components", formation: "Formation note", missingRadical: "No radical listed", source: "Character data: Make Me a Hanzi (LGPL-3.0+). Formation notes describe a source interpretation, not a verified timeline.",
  },
  vi: {
    title: "Tạo writing worksheet", subtitle: "Tạo trang luyện viết chữ Hán để in cho học sinh.",
    input: "Chữ, từ hoặc câu cần tập viết", hint: `Nhập mỗi từ trên một dòng hoặc ngăn cách bằng dấu phẩy. Với câu ngắn không có dấu câu, chọn “Xem mỗi dòng là một câu”. Câu và pinyin sẽ hiện trước các hàng tập viết từng chữ. Chữ lẻ tối đa ${MAX_CHARACTERS_PER_PAGE} chữ trên mỗi trang A4.`,
    paperTitle: "Tiêu đề trên phiếu (không bắt buộc)", paperPlaceholder: "Luyện viết chữ Hán",
    example: "Thử từ vựng", exampleSentence: "Thử một câu", sentenceMode: "Xem mỗi dòng là một câu", create: "Tải PDF khổ A4", creating: "Đang tạo PDF…",
    preview: "Xem trước khổ A4", previewHint: "Ô đầu là chữ mẫu, bốn ô tiếp theo có chữ mờ để tô nét, sáu ô còn lại dành cho học sinh tự viết.",
    empty: "Nhập chữ Hán để xem phiếu tập viết.", invalid: `Hãy nhập từ 1 đến ${MAX_CHARACTERS} chữ Hán.`,
    characters: "chữ", pages: "trang", back: "Về trang chủ", notice: "Thứ tự nét có sẵn cho các chữ được hỗ trợ. Các chữ khác vẫn có ô tập viết.",
    error: "Chưa tạo được PDF. Vui lòng thử lại.",
    radical: "Phân tích bộ thủ", story: "Câu chuyện hình thành chữ", analysisHint: "Mục đã chọn sẽ hiện trên các trang A4 bổ sung trong phần xem trước và PDF. Mỗi chữ khác nhau chỉ giải thích một lần.",
    analysisLoading: "Đang tải thông tin chữ Hán…", analysisError: "Chưa tải được thông tin chữ Hán. Vui lòng thử lại sau.",
    radicalLabel: "Bộ thủ tra từ điển", parts: "Các thành phần nhìn thấy", formation: "Gợi ý hình thành chữ", missingRadical: "Chưa có dữ liệu bộ thủ", source: "Dữ liệu chữ: Make Me a Hanzi (LGPL-3.0+). Ghi chú nguồn gốc là cách lý giải theo nguồn, không phải dòng thời gian đã được xác nhận.",
  },
};

export default function WritingWorksheet() {
  const { language } = useLanguage();
  const copy = labels[language];
  const [input, setInput] = useState("");
  const [sentenceMode, setSentenceMode] = useState(false);
  const [title, setTitle] = useState("");
  const [preview, setPreview] = useState([]);
  const [preparing, setPreparing] = useState(false);
  const [exporting, setExporting] = useState(false);
  const [error, setError] = useState("");
  const [showRadical, setShowRadical] = useState(false);
  const [showStory, setShowStory] = useState(false);
  const [analysis, setAnalysis] = useState([]);
  const [analysisLoading, setAnalysisLoading] = useState(false);
  const [analysisError, setAnalysisError] = useState("");
  const parsed = useMemo(() => parseWritingWords(input, { sentenceMode }), [input, sentenceMode]);
  const notePages = useMemo(() => parsed.valid && (showRadical || showStory) && !analysisLoading && !analysisError
    ? paginateAnalysisEntries(analysis) : [], [parsed.valid, showRadical, showStory, analysisLoading, analysisError, analysis]);

  useEffect(() => {
    if (!parsed.valid || (!showRadical && !showStory)) return;
    let active = true;
    const timer = window.setTimeout(async () => {
      setAnalysis([]);
      setAnalysisLoading(true);
      setAnalysisError("");
      try {
        const dictionary = await loadHanziDictionary();
        if (active) setAnalysis(analyzeCharacters([...parsed.words.join("")], dictionary, language));
      } catch {
        if (active) { setAnalysis([]); setAnalysisError(copy.analysisError); }
      } finally {
        if (active) setAnalysisLoading(false);
      }
    }, 0);
    return () => { active = false; window.clearTimeout(timer); };
  }, [parsed, showRadical, showStory, language, copy.analysisError]);

  useEffect(() => {
    if (!parsed.valid) return;
    let active = true;
    const timer = window.setTimeout(async () => {
      setPreparing(true);
      try {
        const chars = parsed.words.join("");
        const [strokeData] = await Promise.all([
          loadStrokeData([...chars]),
          document.fonts.load('32px "Worksheet Brush"', chars),
          document.fonts.load('16px "Worksheet Pinyin"', `${parsed.entries.map((entry) => typeof entry === "string" ? getWorksheetPinyin(entry) : entry.pinyin).join(" ")} Name Date Score`),
        ]);
        if (active) {
          const pages = renderWorksheetPages(parsed.entries, strokeData, { dpi: 144, title });
          setPreview(pages.map((canvas) => canvas.toDataURL("image/png")));
        }
      } catch {
        if (active) setError(copy.error);
      } finally {
        if (active) setPreparing(false);
      }
    }, 350);
    return () => { active = false; window.clearTimeout(timer); };
  }, [parsed, title, copy.error]);

  async function downloadPdf() {
    if (!parsed.valid || exporting) return;
    setError("");
    setExporting(true);
    try {
      const chars = parsed.words.join("");
      const [strokeData] = await Promise.all([
        loadStrokeData([...chars]),
        document.fonts.load('32px "Worksheet Brush"', chars),
        document.fonts.load('16px "Worksheet Pinyin"', `${parsed.entries.map((entry) => typeof entry === "string" ? getWorksheetPinyin(entry) : entry.pinyin).join(" ")} Name Date Score`),
      ]);
      const { createWritingWorksheetPdf } = await import("../utils/writingWorksheetPdf");
      const notes = (showRadical || showStory)
        ? analyzeCharacters([...chars], await loadHanziDictionary(), language) : [];
      const pdf = await createWritingWorksheetPdf(parsed.entries, strokeData, { title, fontUrl: brushFontUrl, pinyinFontUrl, fallbackPinyinFontUrl, analysis: notes, showRadical, showStory, language });
      const file = new Blob([pdf], { type: "application/pdf" });
      const url = URL.createObjectURL(file);
      const link = document.createElement("a");
      link.href = url;
      link.download = "Chinese-writing-worksheet-A4.pdf";
      document.body.append(link);
      link.click();
      link.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 60_000);
    } catch {
      setError(copy.error);
    } finally {
      setExporting(false);
    }
  }

  return (
    <main className="worksheet-page">
      <Link className="worksheet-back" to="/">← {copy.back}</Link>
      <header className="worksheet-heading">
        <span className="worksheet-eyebrow">汉字 · WRITING PRACTICE</span>
        <h1>{copy.title}</h1>
        <p>{copy.subtitle}</p>
      </header>

      <div className="worksheet-layout">
        <section className="worksheet-controls" aria-label={copy.title}>
          <label htmlFor="worksheet-words">{copy.input}</label>
          <p id="worksheet-input-hint">{copy.hint}</p>
          <textarea id="worksheet-words" aria-describedby="worksheet-input-hint" rows="8" value={input}
            placeholder={"我们\n想\n学习"} onChange={(event) => { setInput(event.target.value); setError(""); }} />
          <button className="worksheet-example" type="button" onClick={() => { setInput("我们\n想\n学习"); setSentenceMode(false); }}>{copy.example} ↗</button>
          <button className="worksheet-example" type="button" onClick={() => { setInput("我喜欢学习汉语。"); setSentenceMode(true); }}>{copy.exampleSentence} ↗</button>
          <label className="worksheet-sentence-option">
            <input type="checkbox" checked={sentenceMode} onChange={(event) => setSentenceMode(event.target.checked)} />
            {copy.sentenceMode}
          </label>
          <div className="worksheet-analysis-options" role="group" aria-label={copy.analysisHint}>
            <button type="button" className={showRadical ? "is-selected" : ""} aria-pressed={showRadical} onClick={() => setShowRadical((selected) => !selected)}>⌕ {copy.radical}</button>
            <button type="button" className={showStory ? "is-selected" : ""} aria-pressed={showStory} onClick={() => setShowStory((selected) => !selected)}>✦ {copy.story}</button>
            <p>{copy.analysisHint}</p>
          </div>
          <label htmlFor="worksheet-title">{copy.paperTitle}</label>
          <input id="worksheet-title" type="text" maxLength="40" value={title} placeholder={copy.paperPlaceholder}
            onChange={(event) => setTitle(event.target.value)} />
          <div className="worksheet-count" aria-live="polite">{parsed.characters} / {MAX_CHARACTERS} {copy.characters}</div>
          {input && !parsed.valid && <p className="worksheet-error" role="alert">{copy.invalid}</p>}
          {error && <p className="worksheet-error" role="alert">{error}</p>}
          <button className="worksheet-download" type="button" disabled={!parsed.valid || exporting} onClick={downloadPdf}>
            <span aria-hidden="true">↓</span> {exporting ? copy.creating : copy.create}
          </button>
          <p className="worksheet-notice">{copy.notice}</p>
        </section>

        <section className="worksheet-preview" aria-label={copy.preview}>
          <div className="worksheet-preview-heading">
            <h2>{copy.preview}</h2>
            {preview.length > 0 && parsed.valid && <span>{preview.length + notePages.length} {copy.pages}</span>}
          </div>
          <p>{copy.previewHint}</p>
          {parsed.valid && preparing && <div className="worksheet-loading" role="status">{copy.creating}</div>}
          {!parsed.valid ? <div className="worksheet-empty"><span aria-hidden="true">田</span>{copy.empty}</div> :
            <div className="worksheet-preview-pages">
              {preview.map((url, index) => <img key={index} src={url} alt={`${copy.preview} ${index + 1}`} />)}
              {notePages.map((entries, pageIndex) => <section className="worksheet-note-page" key={pageIndex} aria-label={`${copy.preview} ${preview.length + pageIndex + 1}`}>
                <h3>{language === "vi" ? "Tìm hiểu cấu tạo chữ Hán" : "Character notes"}</h3>
                <div className="worksheet-note-page-content">
                  {entries.map((entry) => <article key={entry.char} className="worksheet-note-card">
                    <div className="worksheet-note-head"><strong lang="zh">{entry.char}</strong><span>{entry.pinyin}</span></div>
                    {showRadical && <p><b>{copy.radicalLabel}:</b> {entry.radical || copy.missingRadical}{entry.radicalMeaning && ` · ${entry.radicalMeaning}`}{entry.parts.length > 0 && <> <b>{copy.parts}:</b> {entry.parts.join(" + ")}</>}</p>}
                    {showStory && <p><b>{copy.formation}:</b> {entry.story}</p>}
                  </article>)}
                </div>
                <p className="worksheet-note-page-source">Make Me a Hanzi · github.com/skishore/makemeahanzi · LGPL-3.0+ · {pageIndex + 1}</p>
              </section>)}
            </div>}
          {parsed.valid && (showRadical || showStory) && <div className="worksheet-note-status" aria-live="polite">
            {analysisLoading && <p role="status">{copy.analysisLoading}</p>}
            {analysisError && <p className="worksheet-error" role="alert">{analysisError}</p>}
            {!analysisLoading && !analysisError && analysis.length > 0 && <p className="worksheet-note-source">{copy.source} <a href="https://github.com/skishore/makemeahanzi" target="_blank" rel="noreferrer">Make Me a Hanzi ↗</a></p>}
          </div>}
        </section>
      </div>
    </main>
  );
}
