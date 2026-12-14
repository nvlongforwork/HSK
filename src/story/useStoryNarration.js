import { useCallback, useEffect, useRef, useState } from "react";
import useMandarinVoice from "../hooks/useMandarinVoice";
import { storySpeechSegments } from "./storyData";

export default function useStoryNarration(paragraphs) {
  const voice = useMandarinVoice(Boolean(paragraphs?.length));
  const [status, setStatus] = useState("idle");
  const [index, setIndex] = useState(-1);
  const [rate, setRate] = useState(0.85);
  const session = useRef(0);

  const stop = useCallback(() => {
    session.current += 1;
    window.speechSynthesis?.cancel();
    setStatus("idle");
    setIndex(-1);
  }, []);

  useEffect(() => () => {
    session.current += 1;
    window.speechSynthesis?.cancel();
  }, [paragraphs]);

  const speak = useCallback((from, playbackRate = rate) => {
    if (!voice || !window.speechSynthesis || !paragraphs?.length || from >= paragraphs.length) return;
    const currentSession = ++session.current;
    window.speechSynthesis.cancel();
    const read = (position, segmentIndex = 0) => {
      if (session.current !== currentSession) return;
      if (position >= paragraphs.length) {
        setStatus("idle");
        setIndex(-1);
        return;
      }
      setIndex(position);
      const segments = storySpeechSegments(paragraphs[position]);
      if (segmentIndex >= segments.length) { read(position + 1); return; }
      const utterance = new SpeechSynthesisUtterance(segments[segmentIndex]);
      utterance.voice = voice;
      utterance.lang = voice.lang;
      utterance.rate = playbackRate;
      utterance.onstart = () => { if (session.current === currentSession) setStatus("playing"); };
      utterance.onend = () => read(position, segmentIndex + 1);
      utterance.onerror = (event) => {
        if (session.current === currentSession && event.error !== "canceled" && event.error !== "interrupted") {
          setStatus("error");
          setIndex(-1);
        }
      };
      window.speechSynthesis.speak(utterance);
    };
    read(from);
  }, [paragraphs, voice, rate]);
  const toggle = () => {
    if (status === "paused") {
      window.speechSynthesis.resume();
      setStatus("playing");
    } else if (status === "playing") {
      window.speechSynthesis.pause();
      setStatus("paused");
    } else {
      speak(0);
    }
  };

  const changeRate = (nextRate) => {
    setRate(nextRate);
    if (status === "playing" || status === "paused") speak(Math.max(index, 0), nextRate);
  };

  return { available: Boolean(voice && window.speechSynthesis), status, index, rate, stop, toggle, changeRate };
}
