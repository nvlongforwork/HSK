import { useEffect, useRef, useState } from "react";
import useClipPlayer from "../../hooks/useClipPlayer";
import { getAudioUrl } from "../../utils/mediaUrl";
import { SpeakerIcon } from "../AudioButton";
import { clipKey, useTextbook } from "./useTextbook";

export function ClipButton({ clip, lessonNum, label, size = 30, className = "" }) {
  const { L } = useTextbook();
  const { playingKey, failedKey, play, stop } = useClipPlayer();
  if (!clip) return null;
  const key = clipKey(clip);
  const playing = playingKey === key;
  const failed = failedKey === key;
  const toggle = (event) => {
    event.stopPropagation();
    if (playing) stop();
    else play({ src: getAudioUrl(1, lessonNum, clip.file), start: clip.start ?? 0, end: clip.end ?? null, key });
  };
  return (
    <button type="button" className={`tb-clip${label ? " has-label" : ""}${playing ? " is-playing" : ""} ${className}`}
      onClick={toggle} aria-pressed={playing} title={failed ? L.audioUnavailable : label || L.listen}
      aria-label={label || L.listen}>
      <SpeakerIcon size={String(size)} playing={playing} />
      {label && <span>{playing ? L.stop : label}</span>}
      {failed && <span className="tb-clip-error">{L.audioUnavailable}</span>}
    </button>
  );
}

export function RateToggle() {
  const { L } = useTextbook();
  const { rate, setRate } = useClipPlayer();
  return (
    <label className="tb-toggle">
      <input type="checkbox" checked={rate < 1} onChange={(event) => setRate(event.target.checked ? 0.75 : 1)} />
      <span>{L.slow}</span>
    </label>
  );
}

export function Toggle({ checked, onChange, children }) {
  return (
    <label className="tb-toggle">
      <input type="checkbox" checked={checked} onChange={(event) => onChange(event.target.checked)} />
      <span>{children}</span>
    </label>
  );
}

export function Zh({ zh, pinyin, showPinyin = true, className = "" }) {
  return (
    <span className={`tb-zh ${className}`}>
      {showPinyin && pinyin && <span className="tb-pinyin">{pinyin}</span>}
      <span className="tb-hanzi" lang="zh-CN">{zh}</span>
    </span>
  );
}

const canRecord = () => typeof window !== "undefined" && "MediaRecorder" in window && navigator.mediaDevices?.getUserMedia;

export function RecordCompare({ clip, lessonNum }) {
  const { L } = useTextbook();
  const [recording, setRecording] = useState(false);
  const [url, setUrl] = useState(null);
  const recorderRef = useRef(null);
  const timerRef = useRef(0);

  useEffect(() => () => {
    clearTimeout(timerRef.current);
    recorderRef.current?.stream.getTracks().forEach((track) => track.stop());
  }, []);
  useEffect(() => () => { if (url) URL.revokeObjectURL(url); }, [url]);

  if (!canRecord()) return null;

  async function start() {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const recorder = new MediaRecorder(stream);
      const chunks = [];
      recorder.ondataavailable = (event) => chunks.push(event.data);
      recorder.onstop = () => {
        stream.getTracks().forEach((track) => track.stop());
        setUrl(URL.createObjectURL(new Blob(chunks, { type: recorder.mimeType })));
        setRecording(false);
      };
      recorderRef.current = recorder;
      recorder.start();
      setRecording(true);
      timerRef.current = setTimeout(() => recorder.state === "recording" && recorder.stop(), 10000);
    } catch {
      setRecording(false);
    }
  }

  function stopRecording() {
    clearTimeout(timerRef.current);
    if (recorderRef.current?.state === "recording") recorderRef.current.stop();
  }

  return (
    <span className="tb-record">
      <button type="button" className={`tb-chip${recording ? " is-recording" : ""}`} onClick={recording ? stopRecording : start}>
        <span aria-hidden="true">●</span> {recording ? L.recording : L.record}
      </button>
      {url && !recording && (
        <>
          <button type="button" className="tb-chip" onClick={() => new Audio(url).play()}>▶ {L.playMine}</button>
          {clip && <ClipButton clip={clip} lessonNum={lessonNum} label={L.model} size={24} />}
        </>
      )}
    </span>
  );
}

export function SectionTitle({ zh, children }) {
  return (
    <h2 className="tb-section-title">
      {zh && <span lang="zh-CN">{zh}</span>}
      <span>{children}</span>
    </h2>
  );
}
