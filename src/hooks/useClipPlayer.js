import { useSyncExternalStore } from "react";

// One shared element: starting any clip stops the previous one, and a clip can
// end mid-track because dialogue lines are slices of a single textbook recording.
let audio = null;
let token = 0;
let frame = 0;
let stopAt = null;
let state = { key: null, failedKey: null };
let rate = 1;
const listeners = new Set();

function emit(next) {
  state = { ...state, ...next };
  listeners.forEach((listener) => listener());
}

function finish() {
  cancelAnimationFrame(frame);
  stopAt = null;
  if (state.key !== null) emit({ key: null });
}

function watchEnd() {
  if (!audio || audio.paused) return finish();
  if (stopAt !== null && audio.currentTime >= stopAt) {
    audio.pause();
    return finish();
  }
  frame = requestAnimationFrame(watchEnd);
}

function element() {
  if (!audio) {
    audio = new Audio();
    audio.preload = "auto";
    audio.addEventListener("ended", finish);
  }
  return audio;
}

export function playClip({ src, start = 0, end = null, key }) {
  const player = element();
  const current = ++token;
  cancelAnimationFrame(frame);
  stopAt = null;
  player.pause();
  emit({ key, failedKey: null });
  const begin = () => {
    if (current !== token) return;
    player.currentTime = start;
    player.playbackRate = rate;
    stopAt = end;
    player.play().then(() => {
      if (current === token) frame = requestAnimationFrame(watchEnd);
    }).catch(() => {
      if (current === token) emit({ key: null, failedKey: key });
    });
  };
  const absolute = new URL(src, window.location.href).href;
  if (player.src !== absolute) {
    player.src = absolute;
    player.load();
  }
  if (player.readyState >= 1) begin();
  else {
    player.addEventListener("loadedmetadata", begin, { once: true });
    player.addEventListener("error", () => { if (current === token) emit({ key: null, failedKey: key }); }, { once: true });
  }
}

export function stopClip() {
  token += 1;
  stopAt = null;
  audio?.pause();
  finish();
}

export function setClipRate(value) {
  rate = value;
  if (audio) audio.playbackRate = value;
  emit({});
}

function subscribe(listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

const snapshot = () => state;

export default function useClipPlayer() {
  const current = useSyncExternalStore(subscribe, snapshot, snapshot);
  return { playingKey: current.key, failedKey: current.failedKey, rate, play: playClip, stop: stopClip, setRate: setClipRate };
}
