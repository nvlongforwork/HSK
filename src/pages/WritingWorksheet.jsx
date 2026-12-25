import { useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { useLanguage } from "../i18n/useLanguage";
import { getOverflowNoteEntries, getWorksheetLayout, getWorksheetPinyin, loadStrokeData, paginateWritingWords, parseWritingWords, renderWorksheetPages } from "../utils/writingWorksheet";
import { analyzeCharacters, loadHanziDictionary, paginateAnalysisEntries } from "../utils/hanziAnalysis";
import { getWorksheetCharacterReadings, getWorksheetMeaning } from "../utils/worksheetMeanings";
import brushFontUrl from "@expo-google-fonts/ma-shan-zheng/400Regular/MaShanZheng_400Regular.ttf?url";
import pinyinFontUrl from "../assets/fonts/Cohaerentia-Regular.ttf?url";
import fallbackPinyinFontUrl from "@expo-google-fonts/noto-sans/400Regular/NotoSans_400Regular.ttf?url";
import "./writing-worksheet.css";

const PREVIEW_BATCH = 6;

const labels = {
  en: {
    title: "Create a writing worksheet", subtitle: "Make printable Chinese character practice pages in minutes.",
    input: "Characters, words or sentences to practise", hint: (capacity) => `Enter words on separate lines or separate them with commas. For a short sentence without punctuation, select “Treat each line as a sentence”. A sentence and its pinyin appear above the character rows. Up to ${capacity} characters fit on each A4 page with this row setting.`,
    paperTitle: "Title on the worksheet (optional)", paperPlaceholder: "Chinese writing practice",
    example: "Try words", exampleSentence: "Try a sentence", sentenceMode: "Treat each line as a sentence", create: "Download A4 PDF", creating: "Creating PDF…",
    preview: "A4 preview", previewHint: (rows) => `Each character has ${rows} ${rows === 1 ? "row" : "rows"} of five squares. The first has a model and tracing guide; the remaining squares are blank for practice.`,
    rowCount: "Writing rows per character", rowUnit: "row(s)",
    empty: "Enter Chinese characters to see the worksheet.", invalid: "Enter at least one Chinese character.",
    showMore: "Show more A4 pages", visiblePages: (shown, total) => `${shown} of ${total} pages shown`,
    characters: "characters", pages: "pages", back: "Back to home", notice: "Stroke guides are available for supported characters. Tracing grids remain available for other characters.",
    error: "Could not create the PDF. Please try again.",
    radical: "Analyse radicals", story: "How the character formed", analysisHint: "Choose separate notes or notes below the writing rows. When there is no space below, notes continue on the next page.",
    meanings: "English and Vietnamese meanings", meaningsHint: "Type a meaning to show it beside pinyin. Blank fields are omitted. HSK 1 suggestions appear as placeholders only.", meaningsToggle: "Add meanings beside pinyin", enMeaning: "English meaning", viMeaning: "Vietnamese meaning",
    notePlacement: "Notes layout", separate: "Separate A4 pages", inline: "Below writing practice", noteLanguage: "Note explanation", english: "English", vietnamese: "Vietnamese",
    analysisLoading: "Loading character notes…", analysisError: "Character notes are unavailable. Try again in a moment.",
    radicalLabel: "Dictionary radical", parts: "Visible components", formation: "Formation note", missingRadical: "No radical listed", source: "Character data: Make Me a Hanzi (LGPL-3.0+). Formation notes describe a source interpretation, not a verified timeline.",
  },
  vi: {
    title: "Tạo writing worksheet", subtitle: "Tạo trang luyện viết chữ Hán để in cho học sinh.",
    input: "Chữ, từ hoặc câu cần tập viết", hint: (capacity) => `Nhập mỗi từ trên một dòng hoặc ngăn cách bằng dấu phẩy. Với câu ngắn không có dấu câu, chọn “Xem mỗi dòng là một câu”. Câu và pinyin sẽ hiện trước các hàng tập viết từng chữ. Với số hàng đang chọn, tối đa ${capacity} chữ trên mỗi trang A4.`,
    paperTitle: "Tiêu đề trên phiếu (không bắt buộc)", paperPlaceholder: "Luyện viết chữ Hán",
    example: "Thử từ vựng", exampleSentence: "Thử một câu", sentenceMode: "Xem mỗi dòng là một câu", create: "Tải PDF khổ A4", creating: "Đang tạo PDF…",
    preview: "Xem trước khổ A4", previewHint: (rows) => `Mỗi chữ có ${rows} hàng, mỗi hàng năm ô. Hàng đầu có chữ mẫu và chữ mờ; các ô còn lại để tự viết.`,
    rowCount: "Số hàng luyện viết cho mỗi chữ", rowUnit: "hàng",
    empty: "Nhập chữ Hán để xem phiếu tập viết.", invalid: "Hãy nhập ít nhất một chữ Hán.",
    showMore: "Xem thêm trang A4", visiblePages: (shown, total) => `Đang hiện ${shown}/${total} trang`,
    characters: "chữ", pages: "trang", back: "Về trang chủ", notice: "Thứ tự nét có sẵn cho các chữ được hỗ trợ. Các chữ khác vẫn có ô tập viết.",
    error: "Chưa tạo được PDF. Vui lòng thử lại.",
    radical: "Phân tích bộ thủ", story: "Câu chuyện hình thành chữ", analysisHint: "Chọn đặt ghi chú ở trang riêng hoặc ngay dưới phần luyện viết. Nếu không đủ chỗ bên dưới, ghi chú sẽ chuyển sang trang kế tiếp.",
    meanings: "Nghĩa tiếng Anh và tiếng Việt", meaningsHint: "Nhập nghĩa để hiện cạnh pinyin. Để trống thì không in. Nghĩa HSK 1 chỉ là gợi ý trong ô nhập.", meaningsToggle: "Thêm nghĩa cạnh pinyin", enMeaning: "Nghĩa tiếng Anh", viMeaning: "Nghĩa tiếng Việt",
    notePlacement: "Bố cục ghi chú", separate: "Trang A4 riêng", inline: "Dưới phần luyện viết", noteLanguage: "Ngôn ngữ giải thích", english: "Tiếng Anh", vietnamese: "Tiếng Việt",
    analysisLoading: "Đang tải thông tin chữ Hán…", analysisError: "Chưa tải được thông tin chữ Hán. Vui lòng thử lại sau.",
    radicalLabel: "Bộ thủ tra từ điển", parts: "Các thành phần nhìn thấy", formation: "Gợi ý hình thành chữ", missingRadical: "Chưa có dữ liệu bộ thủ", source: "Dữ liệu chữ: Make Me a Hanzi (LGPL-3.0+). Ghi chú nguồn gốc là cách lý giải theo nguồn, không phải dòng thời gian đã được xác nhận.",
  },
};

export default function WritingWorksheet() {
  const { language } = useLanguage();
  const copy = labels[language];
  const [searchParams] = useSearchParams();
  const [input, setInput] = useState(() => searchParams.get("text") || "");
  const [sentenceMode, setSentenceMode] = useState(false);
  const [gridRows, setGridRows] = useState(2);
  const [title, setTitle] = useState("");
  const [preview, setPreview] = useState([]);
  const [visiblePageCount, setVisiblePageCount] = useState(PREVIEW_BATCH);
  const [preparing, setPreparing] = useState(false);
  const [exporting, setExporting] = useState(false);
  const [error, setError] = useState("");
  const [showRadical, setShowRadical] = useState(false);
  const [showStory, setShowStory] = useState(false);
  const [showMeanings, setShowMeanings] = useState(true);
  const [meaningOverrides, setMeaningOverrides] = useState({});
  const [notePlacement, setNotePlacement] = useState("separate");
  const [noteLanguage, setNoteLanguage] = useState(language);
  const [analysis, setAnalysis] = useState([]);
  const [analysisLoading, setAnalysisLoading] = useState(false);
  const [analysisError, setAnalysisError] = useState("");
  const parsed = useMemo(() => parseWritingWords(input, { sentenceMode }), [input, sentenceMode]);
  const pageCapacity = getWorksheetLayout({ gridRows }).maxCharactersPerPage;
  const writingPages = useMemo(() => parsed.valid ? paginateWritingWords(parsed.entries, { layout: getWorksheetLayout({ gridRows }) }) : [], [parsed, gridRows]);
  const meaningEntries = useMemo(() => [...new Map(parsed.entries.map((entry) => [typeof entry === "string" ? entry : entry.text, entry])).values()], [parsed]);
  const meanings = useMemo(() => Object.fromEntries(meaningEntries.map((entry) => {
    const word = typeof entry === "string" ? entry : entry.text;
    return [word, { en: meaningOverrides[word]?.en || "", vi: meaningOverrides[word]?.vi || "" }];
  })), [meaningEntries, meaningOverrides]);
  const hasNotes = showRadical || showStory;
  const notePages = useMemo(() => parsed.valid && hasNotes && !analysisLoading && !analysisError
    ? paginateAnalysisEntries(notePlacement === "separate" ? analysis : getOverflowNoteEntries(parsed.entries, analysis, getWorksheetLayout({ gridRows })))
    : [], [parsed, hasNotes, notePlacement, analysisLoading, analysisError, analysis, gridRows]);
  const totalPages = writingPages.length + notePages.length;
  const visibleNotePages = notePages.slice(0, Math.max(0, visiblePageCount - writingPages.length));

  useEffect(() => {
    if (!parsed.valid || !hasNotes) return;
    let active = true;
    const timer = window.setTimeout(async () => {
      setAnalysis([]);
      setAnalysisLoading(true);
      setAnalysisError("");
      try {
        const dictionary = await loadHanziDictionary();
        if (active) setAnalysis(analyzeCharacters([...parsed.words.join("")], dictionary, noteLanguage, { readings: getWorksheetCharacterReadings(parsed.entries) }));
      } catch {
        if (active) { setAnalysis([]); setAnalysisError(copy.analysisError); }
      } finally {
        if (active) setAnalysisLoading(false);
      }
    }, 0);
    return () => { active = false; window.clearTimeout(timer); };
  }, [parsed, hasNotes, noteLanguage, copy.analysisError]);

  useEffect(() => {
    if (!parsed.valid) return;
    let active = true;
    const timer = window.setTimeout(async () => {
      setPreparing(true);
      try {
        const visibleRows = writingPages.slice(0, visiblePageCount).flat();
        const chars = visibleRows.map(({ char }) => char).join("");
        const visibleWords = [...new Set(visibleRows.map(({ word }) => word))];
        const [strokeData] = await Promise.all([
          loadStrokeData([...chars]),
          document.fonts.load('32px "Worksheet Brush"', chars),
          document.fonts.load('16px "Worksheet Pinyin"', `${visibleRows.map(({ reading, sentencePinyin, word }) => reading || sentencePinyin || getWorksheetPinyin(word)).join(" ")} Name Date Score`),
          document.fonts.load('16px "Worksheet Fallback"', visibleWords.map((word) => `${meanings[word]?.en || ""} ${meanings[word]?.vi || ""}`).join(" ")),
        ]);
        if (active) {
          const pages = renderWorksheetPages(parsed.entries, strokeData, { dpi: 144, title, meanings, showMeanings, analysis, showRadical, showStory, notePlacement, language: noteLanguage, gridRows, pageLimit: visiblePageCount });
          setPreview(pages.map((canvas) => canvas.toDataURL("image/png")));
        }
      } catch {
        if (active) setError(copy.error);
      } finally {
        if (active) setPreparing(false);
      }
    }, 350);
    return () => { active = false; window.clearTimeout(timer); };
  }, [parsed, writingPages, visiblePageCount, title, meanings, showMeanings, analysis, showRadical, showStory, notePlacement, noteLanguage, gridRows, copy.error]);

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
      const notes = hasNotes
        ? analyzeCharacters([...chars], await loadHanziDictionary(), noteLanguage, { readings: getWorksheetCharacterReadings(parsed.entries) }) : [];
      const pdf = await createWritingWorksheetPdf(parsed.entries, strokeData, { title, fontUrl: brushFontUrl, pinyinFontUrl, fallbackPinyinFontUrl, meanings, showMeanings, analysis: notes, showRadical, showStory, notePlacement, language: noteLanguage, gridRows });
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
          <p id="worksheet-input-hint">{copy.hint(pageCapacity)}</p>
          <textarea id="worksheet-words" aria-describedby="worksheet-input-hint" rows="8" value={input}
            placeholder={"我们\n想\n学习"} onChange={(event) => { setInput(event.target.value); setVisiblePageCount(PREVIEW_BATCH); setPreview([]); setError(""); }} />
          <button className="worksheet-example" type="button" onClick={() => { setInput("我们\n想\n学习"); setSentenceMode(false); setVisiblePageCount(PREVIEW_BATCH); }}>{copy.example} ↗</button>
          <button className="worksheet-example" type="button" onClick={() => { setInput("我喜欢学习汉语。"); setSentenceMode(true); setVisiblePageCount(PREVIEW_BATCH); }}>{copy.exampleSentence} ↗</button>
          <label className="worksheet-sentence-option">
            <input type="checkbox" checked={sentenceMode} onChange={(event) => { setSentenceMode(event.target.checked); setVisiblePageCount(PREVIEW_BATCH); }} />
            {copy.sentenceMode}
          </label>
          <div className="worksheet-rows-setting">
            <label htmlFor="worksheet-grid-rows">{copy.rowCount}</label>
            <select id="worksheet-grid-rows" value={gridRows} onChange={(event) => { setGridRows(Number(event.target.value)); setVisiblePageCount(PREVIEW_BATCH); }}>
              {[1, 2, 3, 4].map((count) => <option key={count} value={count}>{count} {copy.rowUnit}</option>)}
            </select>
          </div>
          <label className="worksheet-sentence-option">
            <input type="checkbox" checked={showMeanings} onChange={(event) => setShowMeanings(event.target.checked)} />
            {copy.meaningsToggle}
          </label>
          {showMeanings && parsed.valid && <details className="worksheet-meanings-editor" open={meaningEntries.length <= 4}>
            <summary>{copy.meanings} ({meaningEntries.length})</summary>
            <p>{copy.meaningsHint}</p>
            {meaningEntries.map((entry) => {
              const word = typeof entry === "string" ? entry : entry.text;
              return <div key={word} className="worksheet-meaning-item">
                <strong lang="zh">{typeof entry === "string" ? word : entry.display}</strong>
                <label>{copy.enMeaning}<input type="text" maxLength="75" value={meanings[word]?.en || ""} placeholder={getWorksheetMeaning(entry).en || copy.enMeaning}
                  onChange={(event) => setMeaningOverrides((current) => ({ ...current, [word]: { ...current[word], en: event.target.value } }))} /></label>
                <label>{copy.viMeaning}<input type="text" maxLength="75" value={meanings[word]?.vi || ""} placeholder={getWorksheetMeaning(entry).vi || copy.viMeaning}
                  onChange={(event) => setMeaningOverrides((current) => ({ ...current, [word]: { ...current[word], vi: event.target.value } }))} /></label>
              </div>;
            })}
          </details>}
          <div className="worksheet-analysis-options" role="group" aria-label={copy.analysisHint}>
            <button type="button" className={showRadical ? "is-selected" : ""} aria-pressed={showRadical} onClick={() => setShowRadical((selected) => !selected)}>⌕ {copy.radical}</button>
            <button type="button" className={showStory ? "is-selected" : ""} aria-pressed={showStory} onClick={() => setShowStory((selected) => !selected)}>✦ {copy.story}</button>
            <p>{copy.analysisHint}</p>
          </div>
          {hasNotes && <div className="worksheet-note-settings">
            <fieldset><legend>{copy.notePlacement}</legend>
              <label><input type="radio" name="note-placement" checked={notePlacement === "separate"} onChange={() => setNotePlacement("separate")} />{copy.separate}</label>
              <label><input type="radio" name="note-placement" checked={notePlacement === "inline"} onChange={() => setNotePlacement("inline")} />{copy.inline}</label>
            </fieldset>
            <fieldset><legend>{copy.noteLanguage}</legend>
              <label><input type="radio" name="note-language" checked={noteLanguage === "en"} onChange={() => setNoteLanguage("en")} />{copy.english}</label>
              <label><input type="radio" name="note-language" checked={noteLanguage === "vi"} onChange={() => setNoteLanguage("vi")} />{copy.vietnamese}</label>
            </fieldset>
          </div>}
          <label htmlFor="worksheet-title">{copy.paperTitle}</label>
          <input id="worksheet-title" type="text" maxLength="40" value={title} placeholder={copy.paperPlaceholder}
            onChange={(event) => setTitle(event.target.value)} />
          <div className="worksheet-count" aria-live="polite">{parsed.characters} {copy.characters}</div>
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
            {parsed.valid && <span>{totalPages} {copy.pages}</span>}
          </div>
          <p>{copy.previewHint(gridRows)}</p>
          {parsed.valid && preparing && <div className="worksheet-loading" role="status">{copy.creating}</div>}
          {!parsed.valid ? <div className="worksheet-empty"><span aria-hidden="true">田</span>{copy.empty}</div> :
            <div className="worksheet-preview-pages">
              {preview.map((url, index) => <img key={index} src={url} alt={`${copy.preview} ${index + 1}`} />)}
              {visibleNotePages.map((entries, pageIndex) => <section className="worksheet-note-page" key={pageIndex} aria-label={`${copy.preview} ${writingPages.length + pageIndex + 1}`}>
                <h3>{noteLanguage === "vi" ? "Tìm hiểu cấu tạo chữ Hán" : "Character notes"}</h3>
                <div className="worksheet-note-page-content">
                  {entries.map((entry) => <article key={entry.char} className="worksheet-note-card">
                    <div className="worksheet-note-head"><strong lang="zh">{entry.char}</strong><span>{entry.pinyin}</span></div>
                    {showRadical && <p><b>{copy.radicalLabel}:</b> {entry.radical || copy.missingRadical}{entry.radicalPinyin && ` (${entry.radicalPinyin})`}{entry.radicalMeaning && ` · ${entry.radicalMeaning}`}{entry.parts.length > 0 && <> <b>{copy.parts}:</b> {entry.parts.join(" + ")}</>}</p>}
                    {showStory && <p><b>{copy.formation}:</b> {entry.story}</p>}
                  </article>)}
                </div>
                <p className="worksheet-note-page-source">Make Me a Hanzi · github.com/skishore/makemeahanzi · LGPL-3.0+ · {pageIndex + 1}</p>
              </section>)}
            </div>}
          {parsed.valid && totalPages > visiblePageCount && <button className="worksheet-show-more" type="button" onClick={() => setVisiblePageCount((count) => count + PREVIEW_BATCH)}>
            {copy.showMore} · {copy.visiblePages(Math.min(visiblePageCount, totalPages), totalPages)}
          </button>}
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
