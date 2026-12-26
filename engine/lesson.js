(() => {
  "use strict";
  const L = window.LESSON;
  const ASSETS = window.ASSETS || {};
  const $ = (selector, root = document) => root.querySelector(selector);
  const store = {
    get(key, fallback) { try { const v = localStorage.getItem(`hsk-lesson:${key}`); return v === null ? fallback : JSON.parse(v); } catch { return fallback; } },
    set(key, value) { try { localStorage.setItem(`hsk-lesson:${key}`, JSON.stringify(value)); } catch { /* storage disabled */ } },
  };

  /* ---------- Icons ---------- */
  const ICON = {
    speaker: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M4 9v6h4l5 4V5L8 9H4z"/><path d="M16 8.5a5 5 0 0 1 0 7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path d="M18.5 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
    play: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 5v14l12-7z"/></svg>',
    pause: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M6 5h4v14H6zM14 5h4v14h-4z"/></svg>',
    reset: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M4 12a8 8 0 1 0 2.4-5.7"/><path d="M4 4v5h5"/></svg>',
    gear: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 9v6h3l4 3.5V5.5L7 9H4z" fill="currentColor"/><path d="M15 9.5a3.5 3.5 0 0 1 0 5M17.5 7a7 7 0 0 1 0 10" stroke-linecap="round"/></svg>',
    book: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M4 5.5C6.5 4 9.5 4 12 6c2.5-2 5.5-2 8-.5V19c-2.5-1.5-5.5-1.5-8 .5-2.5-2-5.5-2-8-.5z"/><path d="M12 6v13.5"/></svg>',
    full: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg>',
    exitFull: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5"/></svg>',
    left: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg>',
    right: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5l7 7-7 7"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
    star: '<svg viewBox="0 0 24 24"><path d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3l-5.9 3.3 1.3-6.6-4.9-4.6 6.6-.8z" fill="currentColor"/></svg>',
    mic: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><rect x="9" y="3" width="6" height="11" rx="3" fill="currentColor"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21"/></svg>',
    shuffle: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h3c5 0 5 10 10 10h3M4 17h3c2 0 3-1.5 4-3M14 10c1-1.5 2-3 3-3h3"/><path d="M18 4l3 3-3 3M18 14l3 3-3 3"/></svg>',
  };

  /* ---------- UI text ---------- */
  const UI = {
    back: { en: "Back", vi: "Quay lại" }, next: { en: "Next", vi: "Tiếp theo" },
    audio: { en: "Audio", vi: "Âm thanh" }, guide: { en: "Teacher Guide", vi: "Hướng dẫn GV" },
    full: { en: "Full screen", vi: "Toàn màn hình" },
    activity: { en: "Activity", vi: "Hoạt động" }, of: { en: "of", vi: "/" },
    minutes: { en: "min", vi: "phút" },
    smaller: { en: "Smaller text", vi: "Chữ nhỏ hơn" }, bigger: { en: "Bigger text", vi: "Chữ lớn hơn" }, textSize: { en: "Text size", vi: "Cỡ chữ" },
    praise: [
      { zh: "太棒了！", en: "Great job!", vi: "Giỏi lắm!" }, { zh: "很好！", en: "Well done!", vi: "Làm tốt lắm!" },
      { zh: "真棒！", en: "Excellent!", vi: "Xuất sắc!" }, { zh: "太好了！", en: "Fantastic!", vi: "Tuyệt vời!" },
    ],
    retry: [{ en: "Try again!", vi: "Thử lại nhé!" }, { en: "Have another go!", vi: "Thử thêm lần nữa nào!" }],
    listen: { en: "Listen", vi: "Nghe" }, playAll: { en: "Play all", vi: "Nghe tất cả" }, stop: { en: "Stop", vi: "Dừng" },
    pinyin: { en: "Pinyin", vi: "Pinyin" }, translation: { en: "Meaning", vi: "Nghĩa" },
    rolePlay: { en: "Role-play:", vi: "Đóng vai:" }, off: { en: "Off", vi: "Tắt" },
    yourLine: { en: "Your turn! Say it, then tap.", vi: "Đến lượt bạn! Nói rồi chạm." },
    nextQ: { en: "Next question", vi: "Câu tiếp theo" }, again: { en: "Play again", vi: "Làm lại" },
    check: { en: "Check", vi: "Kiểm tra" }, clear: { en: "Clear", vi: "Xóa" },
    question: { en: "Question", vi: "Câu" }, score: { en: "Your score", vi: "Điểm của bạn" },
    flip: { en: "Test me", vi: "Đố vui" }, showAll: { en: "Show all", vi: "Hiện hết" },
    listenFind: { en: "Listen & find", vi: "Nghe và tìm" }, findIt: { en: "Which one did you hear?", vi: "Bạn nghe thấy âm nào?" },
    record: { en: "Record", vi: "Ghi âm" }, stopRec: { en: "Stop", vi: "Dừng" }, myVoice: { en: "My voice", vi: "Giọng của tôi" },
    noMic: { en: "Recording is not available on this device or the microphone was blocked.", vi: "Thiết bị không ghi âm được hoặc micro đang bị chặn." },
    allDone: { en: "All done!", vi: "Hoàn thành!" },
    listenThenAnswer: { en: "Listen to the recording, then answer all the questions below.", vi: "Nghe đoạn ghi âm rồi trả lời tất cả các câu hỏi bên dưới." },
    predictDone: { en: "Prediction saved. Now listen.", vi: "Đã lưu dự đoán. Giờ hãy nghe." },
    predictRight: { en: "Your prediction was right!", vi: "Dự đoán của bạn đúng rồi!" },
    predictWrong: { en: "Scientists change their minds when they observe. Well done!", vi: "Quan sát giúp ta sửa dự đoán. Làm tốt lắm!" },
    tapCard: { en: "Tap a card, then tap a box.", vi: "Chạm vào thẻ rồi chạm vào ô." },
    settingsTitle: { en: "Audio Settings", vi: "Cài đặt âm thanh" },
    volume: { en: "Volume", vi: "Âm lượng" }, sfx: { en: "Sound effects (correct / try again)", vi: "Âm báo đúng / sai" },
    slow: { en: "Slow audio (0.8×)", vi: "Phát chậm (0,8×)" },
    voice: { en: "Chinese voice (for words without a textbook recording)", vi: "Giọng tiếng Trung (cho từ chưa có bản ghi trong sách)" },
    test: { en: "Test voice", vi: "Nghe thử" },
    recordingsNote: { en: "Dialogues, words and tones play the real textbook recordings, so they work on every device.", vi: "Hội thoại, từ vựng và thanh điệu phát bản ghi thật của sách, nên dùng được trên mọi thiết bị." },
    noVoice: { en: "This device has no Chinese (zh-CN) voice. Textbook recordings still play. To add one: Windows Settings › Time & Language › Speech, or Android/iOS text-to-speech settings.", vi: "Thiết bị chưa có giọng tiếng Trung (zh-CN). Bản ghi của sách vẫn phát bình thường. Cài thêm: Windows Settings › Time & Language › Speech, hoặc cài đặt chuyển văn bản thành giọng nói trên Android/iOS." },
    noVoiceShort: { en: "No Chinese voice on this device for this phrase.", vi: "Thiết bị chưa có giọng tiếng Trung để đọc cụm này." },
    voiceOk: { en: "Chinese voice ready.", vi: "Đã có giọng tiếng Trung." },
    close: { en: "Close", vi: "Đóng" },
    moves: { en: "Moves", vi: "Số lượt" }, round: { en: "Round", vi: "Lượt" },
    replay: { en: "Replay", vi: "Xem lại" }, nextStroke: { en: "Next stroke", vi: "Nét tiếp" }, strokesWord: { en: "strokes", vi: "nét" },
    quickCheck: { en: "Quick check", vi: "Kiểm tra nhanh" }, patterns: { en: "Key sentence patterns", vi: "Mẫu câu trọng tâm" }, hideMeaning: { en: "Test me: hide meanings", vi: "Tự kiểm tra: ẩn nghĩa" }, showAnswer: { en: "Show answer", vi: "Xem đáp án" },
  };

  /* ---------- State ---------- */
  const state = {
    lang: (new URLSearchParams(location.search).get("lang") || store.get("lang", "en")) === "vi" ? "vi" : "en",
    index: 0,
    built: new Map(),
    zoom: Number(store.get("zoom", 1)) || 1,
    settings: Object.assign({ volume: 0.9, sfx: true, slow: false, voice: "" }, store.get("settings", {})),
  };

  /* ---------- DOM helpers ---------- */
  function h(tag, attrs = {}, ...children) {
    const el = document.createElement(tag);
    for (const [key, value] of Object.entries(attrs || {})) {
      if (value == null || value === false) continue;
      if (key === "class") el.className = value;
      else if (key === "html") el.innerHTML = value;
      else if (key.startsWith("on")) el.addEventListener(key.slice(2), value);
      else if (key === "style" && typeof value === "object") Object.assign(el.style, value);
      else el.setAttribute(key, value === true ? "" : value);
    }
    for (const child of children.flat()) {
      if (child == null || child === false) continue;
      el.append(child instanceof Node ? child : document.createTextNode(String(child)));
    }
    return el;
  }
  const pick = (obj) => (obj && typeof obj === "object" ? obj[state.lang] ?? obj.en ?? "" : obj ?? "");
  // Text that follows the EN/VI switch without re-rendering, so answers and progress survive.
  function t(obj, cls) {
    if (obj == null) return null;
    if (typeof obj === "string") return h("span", { class: cls }, obj);
    const el = h("span", { class: cls, "data-en": obj.en ?? "", "data-vi": obj.vi ?? obj.en ?? "" });
    el.textContent = pick(obj);
    return el;
  }
  function labelAria(el, obj) { el.dataset.ariaEn = obj.en; el.dataset.ariaVi = obj.vi ?? obj.en; el.setAttribute("aria-label", pick(obj)); el.title = pick(obj); return el; }
  const zh = (text, cls = "zh") => h("span", { class: cls, lang: "zh-CN" }, text);
  const py = (text) => (text ? h("span", { class: "pinyin" }, text) : null);
  const img = (key, cls = "pic", alt = "") => h("img", { class: cls, src: ASSETS[key] || key, alt, draggable: "false" });
  // Vocabulary picture from HSK-MEDIA when one exists; the lesson's own drawing if it cannot load.
  const wordPic = (w, cls = "pic") => {
    const photo = ASSETS[`photo:${w.zh}`];
    if (!photo) return img(w.img, cls);
    const el = h("img", { class: `${cls} photo`, src: photo, alt: "", draggable: "false", loading: "lazy" });
    el.addEventListener("error", () => { el.classList.remove("photo"); el.src = ASSETS[w.img] || w.img; }, { once: true });
    return el;
  };
  const shuffle = (list) => { const a = [...list]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const word = (key) => L.words.find((w) => w.id === key || w.zh === key);
  // A tappable card that may contain its own buttons (a <button> cannot nest buttons).
  function pressable(el, fn) {
    el.setAttribute("role", "button");
    el.tabIndex = 0;
    el.addEventListener("click", fn);
    el.addEventListener("keydown", (e) => { if ((e.key === "Enter" || e.key === " ") && e.target === el) { e.preventDefault(); fn(e); } });
    return el;
  }
  const canSay = (item) => Boolean(item && (item.audio || item.tts || item.zh));

  function applyLang() {
    document.documentElement.dataset.uiLang = state.lang;
    document.querySelectorAll("[data-en]").forEach((el) => { el.textContent = el.dataset[state.lang] ?? el.dataset.en; });
    document.querySelectorAll("[data-aria-en]").forEach((el) => { const v = state.lang === "vi" ? el.dataset.ariaVi : el.dataset.ariaEn; el.setAttribute("aria-label", v); el.title = v; });
    renderGuide();
    renderAudioDialog();
  }

  /* ---------- Audio ---------- */
  const player = new Audio();
  player.preload = "auto";
  let playToken = 0;
  let playingEl = null;
  function markPlaying(el) {
    if (playingEl) playingEl.classList.remove("is-playing", "playing");
    playingEl = el || null;
    if (playingEl) playingEl.classList.add(playingEl.classList.contains("speak") ? "playing" : "is-playing");
  }
  function stopAudio() {
    playToken++;
    player.pause();
    if (window.speechSynthesis) speechSynthesis.cancel();
    markPlaying(null);
  }
  function chineseVoices() {
    if (!window.speechSynthesis) return [];
    return speechSynthesis.getVoices().filter((v) => /^(zh|cmn)([-_](CN|Hans|Hans[-_]CN))?$/i.test(v.lang) || /^zh[-_]CN/i.test(v.lang) || /^cmn/i.test(v.lang));
  }
  function currentVoice() {
    const voices = chineseVoices();
    return voices.find((v) => v.voiceURI === state.settings.voice) || voices.find((v) => /zh[-_]CN/i.test(v.lang)) || voices[0] || null;
  }
  if (window.speechSynthesis) speechSynthesis.addEventListener?.("voiceschanged", () => renderAudioDialog());

  function playClip(key, el) {
    const token = ++playToken;
    if (window.speechSynthesis) speechSynthesis.cancel();
    return new Promise((resolve) => {
      const src = ASSETS[`audio/${key}.mp3`];
      if (!src) return resolve();
      markPlaying(el);
      player.src = src;
      player.volume = state.settings.volume;
      player.playbackRate = state.settings.slow ? 0.8 : 1;
      const done = () => { player.removeEventListener("ended", done); player.removeEventListener("error", done); if (token === playToken) markPlaying(null); resolve(token === playToken); };
      player.addEventListener("ended", done);
      player.addEventListener("error", done);
      player.play().catch(done);
    });
  }
  function speak(text, el) {
    const token = ++playToken;
    player.pause();
    return new Promise((resolve) => {
      const voice = currentVoice();
      if (!window.speechSynthesis || !voice) { toast(UI.noVoiceShort, "info"); return resolve(false); }
      speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.voice = voice; u.lang = voice.lang; u.volume = state.settings.volume; u.rate = state.settings.slow ? 0.6 : 0.8;
      markPlaying(el);
      u.onend = u.onerror = () => { if (token === playToken) markPlaying(null); resolve(token === playToken); };
      speechSynthesis.speak(u);
    });
  }
  // Every sayable item names either a textbook clip (audio) or Chinese text for the device voice.
  const say = (item, el) => (item.audio ? playClip(item.audio, el) : speak(item.tts || item.zh, el));
  async function sayAll(items, elFor) {
    const token = playToken + 1;
    for (let i = 0; i < items.length; i++) {
      const finished = await say(items[i], elFor ? elFor(i) : null);
      if (!finished || playToken !== token + i) return;
      await new Promise((r) => setTimeout(r, 450));
      if (playToken !== token + i) return;
    }
  }
  function speakBtn(item, { big = false, label } = {}) {
    const btn = h("button", { type: "button", class: `speak${big ? " big" : ""}`, html: ICON.speaker });
    labelAria(btn, label || UI.listen);
    btn.addEventListener("click", (e) => { e.stopPropagation(); unlockAudio(); say(item, btn); });
    return btn;
  }

  /* ---------- Sound effects (synthesised, no files needed) ---------- */
  let ctx = null;
  function unlockAudio() {
    if (!ctx) { try { ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch { ctx = null; } }
    if (ctx?.state === "suspended") ctx.resume();
  }
  function tone(freq, start, dur, type = "sine", gain = 0.18) {
    if (!ctx) return;
    const o = ctx.createOscillator(); const g = ctx.createGain();
    o.type = type; o.frequency.value = freq;
    const t0 = ctx.currentTime + start;
    g.gain.setValueAtTime(0, t0);
    g.gain.linearRampToValueAtTime(gain * state.settings.volume, t0 + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    o.connect(g).connect(ctx.destination); o.start(t0); o.stop(t0 + dur + 0.05);
  }
  function sfx(kind) {
    if (!state.settings.sfx) return;
    unlockAudio();
    if (kind === "ok") { tone(784, 0, 0.18); tone(988, 0.09, 0.18); tone(1319, 0.18, 0.3); }
    else if (kind === "no") { tone(330, 0, 0.18, "triangle", 0.12); tone(277, 0.12, 0.22, "triangle", 0.1); }
    else if (kind === "time") { tone(659, 0, 0.5, "sine", 0.14); tone(523, 0.35, 0.7, "sine", 0.12); }
    else if (kind === "win") { [523, 659, 784, 1047].forEach((f, i) => tone(f, i * 0.1, 0.35)); }
  }

  /* ---------- Feedback ---------- */
  let toastTimer = 0;
  function toast(obj, kind = "ok") {
    const box = $("#toast");
    const inner = h("div", { class: kind });
    if (kind === "ok") inner.append(h("span", { html: ICON.check, style: { width: "1.4rem", display: "inline-flex" } }));
    if (obj.zh) inner.append(zh(obj.zh));
    inner.append(t(obj));
    box.replaceChildren(inner);
    box.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => box.classList.remove("show"), kind === "info" ? 4200 : 1500);
  }
  function burst(el, big = false) {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const r = el.getBoundingClientRect();
    const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
    const colors = ["#ffc53d", "#e5484d", "#2fa4e7", "#22a565", "#7c5cff", "#f2781f"];
    const n = big ? 36 : 16;
    for (let i = 0; i < n; i++) {
      const star = i % 3 === 0;
      const s = h("span", { class: `spark${star ? " star" : ""}`, html: star ? ICON.star : "" });
      const angle = (Math.PI * 2 * i) / n + Math.random() * 0.5;
      const dist = (big ? 180 : 90) + Math.random() * (big ? 160 : 70);
      Object.assign(s.style, { left: `${cx}px`, top: `${cy}px`, background: colors[i % colors.length], color: colors[i % colors.length] });
      s.style.setProperty("--dx", `${Math.cos(angle) * dist}px`);
      s.style.setProperty("--dy", `${Math.sin(angle) * dist}px`);
      s.style.setProperty("--rot", `${Math.random() * 540 - 270}deg`);
      $("#fx").append(s);
      setTimeout(() => s.remove(), 950);
    }
  }
  function markCorrect(el, { quiet = false, big = false } = {}) {
    el.classList.remove("wrong");
    el.classList.add("correct");
    if (!el.querySelector(":scope > .tick")) el.append(h("span", { class: "tick", html: ICON.check }));
    burst(el, big);
    sfx(big ? "win" : "ok");
    if (!quiet) toast(UI.praise[Math.floor(Math.random() * UI.praise.length)], "ok");
  }
  function markWrong(el) {
    el.classList.add("wrong");
    el.classList.remove("shake");
    void el.offsetWidth;
    el.classList.add("shake");
    setTimeout(() => el.classList.remove("shake", "wrong"), 900);
    sfx("no");
    toast(UI.retry[Math.floor(Math.random() * UI.retry.length)], "no");
  }

  /* ---------- Shared bits ---------- */
  function optionContent(o, { showPinyin = true } = {}) {
    const parts = [];
    if (o.img) parts.push(img(o.img));
    if (o.zh) parts.push(zh(o.zh));
    if (o.zh && o.pinyin && showPinyin) parts.push(py(o.pinyin));
    if (!o.zh && o.pinyin) parts.push(h("span", { class: "zh", style: { fontFamily: "var(--ui)" } }, o.pinyin));
    if (o.en || o.vi) parts.push(t(o, "tr"));
    return parts;
  }
  function starRow(score, total) {
    const stars = total ? Math.max(1, Math.round((score / total) * 3)) : 3;
    return h("div", { class: "stars" }, [0, 1, 2].map((i) => h("span", { html: ICON.star, style: { color: i < stars ? "#ffc53d" : "#e8dfd0", display: "inline-flex" } })));
  }
  function contour(levels, cls) {
    const pts = levels.split("").map(Number);
    const step = 80 / Math.max(pts.length - 1, 1);
    const ns = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(ns, "svg");
    svg.setAttribute("viewBox", "0 0 100 70");
    svg.setAttribute("class", `contour ${cls}`);
    for (let lv = 1; lv <= 5; lv++) { const ln = document.createElementNS(ns, "line"); ln.setAttribute("x1", 6); ln.setAttribute("x2", 94); ln.setAttribute("y1", 62 - (lv - 1) * 13); ln.setAttribute("y2", 62 - (lv - 1) * 13); svg.append(ln); }
    const pl = document.createElementNS(ns, "polyline");
    pl.setAttribute("points", pts.map((p, i) => `${10 + i * step},${62 - (p - 1) * 13}`).join(" "));
    svg.append(pl);
    return svg;
  }

  /* ---------- Activity renderers ---------- */
  const R = {};

  R.intro = (a) => {
    const hello = a.hello;
    const bubble = h("button", { type: "button", class: "hero-bubble" }, h("span", { class: "speak big", html: ICON.speaker }), h("span", {}, py(hello.pinyin), h("br"), zh(hello.zh)));
    bubble.addEventListener("click", () => { unlockAudio(); say(hello, bubble.querySelector(".speak")); });
    return h("div", { class: "hero" },
      h("div", { class: "hero-pic" }, img(a.image, "", ""), bubble),
      h("div", { class: "hero-side" },
        h("div", { class: "hero-title" }, py(L.title.pinyin), h("div", {}, zh(L.title.zh)), t(L.title, "tr")),
        ...a.goals.map((g, i) => h("div", { class: "goal" }, h("span", { class: "goal-icon" }, String(i + 1)), h("div", {}, g.zh ? h("div", {}, zh(g.zh)) : null, t(g))))));
  };

  R.people = (a) => h("div", { class: "people" }, a.people.map((p) => {
    const card = h("button", { type: "button", class: "card person" }, img(p.avatar, "", ""), zh(p.zh), py(p.pinyin), t(p.role, "role"));
    card.addEventListener("click", () => { unlockAudio(); say(p, card); });
    return card;
  }));

  R.builder = (a) => {
    let index = 0;
    const solved = new Set();
    const wrap = h("div", { class: "builder" });
    const left = h("div", { class: "card target-card" });
    const right = h("div", { class: "card", style: { display: "flex", flexDirection: "column", gap: ".9rem", justifyContent: "center" } });
    wrap.append(left, right);
    const toneMarks = { 1: "ˉ", 2: "ˊ", 3: "ˇ", 4: "ˋ", 0: "·" };
    function draw() {
      const it = a.items[index];
      const pick3 = { initial: null, final: null, tone: null };
      const result = h("div", { class: "target-result" }, solved.has(index) ? it.pinyin : "");
      left.replaceChildren(h("div", { class: "target-hanzi", lang: "zh-CN" }, it.zh), speakBtn(it, { big: true }), result,
        h("div", { class: "dots" }, a.items.map((_, i) => h("span", { class: i === index ? "on" : solved.has(i) ? "ok" : "" }))));
      const slots = {};
      const slotRow = h("div", { class: "slots" });
      [["initial", a.labels.initial], ["final", a.labels.final], ["tone", a.labels.tone]].forEach(([key, label], i) => {
        if (i) slotRow.append(h("span", { class: "slot-plus" }, "+"));
        slots[key] = h("div", { class: "slot" }, h("small", {}, t(label)), h("b", {}, "?"));
        slotRow.append(slots[key]);
      });
      const groups = ["initial", "final", "tone"].map((key) => {
        const choices = it.choices[key];
        return h("div", { class: "tile-group" }, h("small", {}, t(a.labels[key])), choices.map((c) => {
          const tile = h("button", { type: "button", class: "tile" }, key === "tone" ? `${c} ${toneMarks[c]}` : c);
          tile.addEventListener("click", () => {
            pick3[key] = c;
            tile.parentElement.querySelectorAll(".tile").forEach((x) => x.classList.toggle("selected", x === tile));
            slots[key].classList.add("filled");
            slots[key].querySelector("b").textContent = key === "tone" ? toneMarks[c] : c;
            if (pick3.initial !== null && pick3.final !== null && pick3.tone !== null) check();
          });
          return tile;
        }));
      });
      function check() {
        const ok = pick3.initial === it.initial && pick3.final === it.final && pick3.tone === it.tone;
        if (ok) {
          solved.add(index);
          result.textContent = it.pinyin;
          markCorrect(slotRow);
          say(it, null);
          nextBtn.disabled = false;
        } else {
          ["initial", "final", "tone"].forEach((k) => { if (pick3[k] !== it[k]) markWrong(slots[k]); });
        }
      }
      const nextBtn = h("button", { type: "button", class: "btn", disabled: !solved.has(index) }, t(index < a.items.length - 1 ? UI.nextQ : UI.again));
      nextBtn.addEventListener("click", () => { index = (index + 1) % a.items.length; draw(); });
      right.replaceChildren(slotRow, ...groups, h("div", { class: "center" }, nextBtn));
    }
    draw();
    return wrap;
  };

  R.tones = (a) => {
    let target = null;
    const cards = a.tones.map((tn) => {
      const card = h("button", { type: "button", class: `card tone-card tone-${tn.tone}` }, contour(tn.contour, `tone-${tn.tone}`), h("span", { class: "tone-mark" }, tn.mark), zh(tn.zh), py(tn.pinyin), t(tn, "tr"), t(tn.describe, ""));
      card.addEventListener("click", () => {
        unlockAudio();
        if (target) {
          if (target === tn) { markCorrect(card); setTimeout(() => { card.classList.remove("correct"); card.querySelector(".tick")?.remove(); }, 1200); target = null; status.replaceChildren(); }
          else markWrong(card);
          return;
        }
        say(tn, card);
      });
      return card;
    });
    const status = h("span", { style: { fontWeight: "800", color: "var(--ink-2)" } });
    const findBtn = h("button", { type: "button", class: "btn", html: ICON.shuffle }, t(UI.listenFind));
    findBtn.addEventListener("click", () => { unlockAudio(); target = a.tones[Math.floor(Math.random() * a.tones.length)]; status.replaceChildren(t(UI.findIt)); say(target, findBtn); });
    const allBtn = h("button", { type: "button", class: "btn ghost", html: ICON.play }, t(UI.playAll));
    allBtn.addEventListener("click", () => { unlockAudio(); target = null; sayAll(a.tones, (i) => cards[i]); });
    return h("div", { class: "body" }, h("div", { class: "tones" }, cards), h("div", { class: "listen-bar" }, allBtn, findBtn, status), a.note ? h("div", { class: "note" }, t(a.note)) : null);
  };

  R.lab = (a) => {
    let predicted = null;
    const heard = new Set();
    const s2 = h("div", { class: "card lab-step locked" });
    const s3 = h("div", { class: "card lab-step locked" });
    const predictOpts = a.predict.options.map((o, i) => {
      const b = h("button", { type: "button", class: "option left-align" }, ...optionContent(o));
      b.addEventListener("click", () => {
        predicted = i;
        predictOpts.forEach((x) => x.classList.toggle("selected-pred", x === b));
        predictOpts.forEach((x) => { x.style.borderColor = x === b ? "var(--sky)" : ""; x.style.background = x === b ? "var(--sky-soft)" : ""; });
        s2.classList.remove("locked");
        toast(UI.predictDone, "info");
      });
      return b;
    });
    const s1 = h("div", { class: "card lab-step" }, h("h3", {}, h("span", { class: "step-no" }, "1"), t(a.labels.predict)), h("p", {}, t(a.predict.question)), ...predictOpts);
    s2.append(h("h3", {}, h("span", { class: "step-no" }, "2"), t(a.labels.observe)), h("p", {}, t(a.observe.question)), ...a.observe.sounds.map((snd, i) => {
      const row = h("div", { class: "sound-row" }, speakBtn(snd), h("div", {}, zh(snd.zh), h("br"), py(snd.pinyin)), snd.note ? t(snd.note, "pinyin") : null);
      row.querySelector(".speak").addEventListener("click", () => { heard.add(i); if (heard.size >= Math.min(2, a.observe.sounds.length)) s3.classList.remove("locked"); });
      return row;
    }));
    const explain = h("div", { class: "explain", style: { display: "none" } }, t(a.conclude.explain));
    const concludeOpts = a.conclude.options.map((o, i) => {
      const b = h("button", { type: "button", class: "option left-align" }, ...optionContent(o));
      b.addEventListener("click", () => {
        if (i === a.conclude.answer) {
          markCorrect(b);
          explain.style.display = "";
          if (predicted !== null) setTimeout(() => toast(predicted === a.predict.expected ? UI.predictRight : UI.predictWrong, "info"), 1300);
        } else markWrong(b);
      });
      return b;
    });
    s3.append(h("h3", {}, h("span", { class: "step-no" }, "3"), t(a.labels.conclude)), h("p", {}, t(a.conclude.question)), ...concludeOpts, explain);
    return h("div", { class: "lab" }, s1, s2, s3);
  };

  R.reveal = (a) => h("div", { class: "row", style: { flex: "1" } }, a.cards.map((c) => {
    const back = h("div", { style: { display: "none", flexDirection: "column", gap: ".6rem" } }, h("div", { class: "explain" }, t(c.rule)),
      ...c.examples.map((ex) => h("div", { class: "sound-row" }, speakBtn(ex), h("div", {}, py(ex.pinyin), h("br"), zh(ex.zh)), ex.note ? h("b", { style: { marginLeft: "auto", color: "var(--part)" } }, ex.note) : null)));
    const front = h("button", { type: "button", class: "btn ghost", style: { width: "100%" } }, t(c.prompt));
    front.addEventListener("click", () => { back.style.display = "flex"; front.style.display = "none"; burst(card); sfx("ok"); });
    const card = h("div", { class: "card grow", style: { display: "flex", flexDirection: "column", gap: ".7rem" } }, h("div", { class: "slide-title" }, zh(c.title.zh), t(c.title, "tr")), t(c.question, "instruction"), front, back);
    return card;
  }));

  R.flashcards = (a) => {
    const list = a.words.map(word);
    const grid = h("div", { class: `cards${list.length === 5 ? " cols-5" : ""}` });
    const cards = list.map((w) => {
      const pics = w.imgs ? h("div", { class: "word-pics" }, img(w.imgs[0]), h("span", {}, "→"), img(w.imgs[1])) : wordPic(w);
      const card = h("div", { class: "card word" }, h("span", { class: "num" }, String(w.n)), pics,
        h("div", { class: "word-line" }, h("div", { class: "word-text" }, zh(w.zh), py(w.pinyin)), speakBtn(w)), t(w.meaning, "tr"));
      pressable(card, () => { unlockAudio(); say(w, card); if (grid.classList.contains("flip-mode")) card.classList.add("revealed"); });
      return card;
    });
    grid.append(...cards);
    const flip = h("button", { type: "button", class: "chip" }, t(UI.flip));
    flip.addEventListener("click", () => { const on = grid.classList.toggle("flip-mode"); flip.classList.toggle("on", on); cards.forEach((c) => c.classList.remove("revealed")); });
    const all = h("button", { type: "button", class: "chip", html: "" }, t(UI.playAll));
    all.addEventListener("click", () => { unlockAudio(); sayAll(list, (i) => cards[i]); });
    return h("div", { class: "body" }, h("div", { class: "chip-row flash-tools" }, all, flip), grid);
  };

  R.dialogue = (a) => {
    const chat = h("div", { class: "chat" });
    let role = null;
    const lines = a.lines.map((ln) => {
      const sp = L.speakers[ln.speaker];
      const bubble = h("button", { type: "button", class: "bubble" }, py(ln.pinyin), zh(ln.zh), t(ln, "tr"));
      const row = h("div", { class: "line" }, img(sp.avatar, "avatar", ""), h("div", { class: "who" }, zh(sp.zh, ""), h("small", {}, sp.pinyin)), bubble, speakBtn(ln));
      bubble.addEventListener("click", () => {
        unlockAudio();
        if (bubble.classList.contains("hidden-line")) { bubble.classList.remove("hidden-line"); markCorrect(bubble, { quiet: true }); }
        say(ln, row);
      });
      row.dataset.speaker = ln.speaker;
      return row;
    });
    function setRole(next) {
      role = next;
      roleChips.forEach((c) => c.classList.toggle("on", c.dataset.role === String(next)));
      lines.forEach((row) => {
        const mine = role && row.dataset.speaker === role;
        row.classList.toggle("mine", Boolean(mine));
        const bubble = row.querySelector(".bubble");
        bubble.classList.remove("correct");
        bubble.querySelector(".tick")?.remove();
        bubble.classList.toggle("hidden-line", Boolean(mine));
        bubble.dataset.hint = pick(UI.yourLine);
      });
    }
    const speakerIds = [...new Set(a.lines.map((l) => l.speaker))];
    const roleChips = [h("button", { type: "button", class: "chip on", "data-role": "null" }, t(UI.off)), ...speakerIds.map((id) => h("button", { type: "button", class: "chip", "data-role": id }, zh(L.speakers[id].zh, "")))];
    roleChips.forEach((c) => c.addEventListener("click", () => setRole(c.dataset.role === "null" ? null : c.dataset.role)));
    const pinyinChip = h("button", { type: "button", class: "chip on" }, t(UI.pinyin));
    pinyinChip.addEventListener("click", () => pinyinChip.classList.toggle("on", !chat.classList.toggle("no-pinyin")));
    const trChip = h("button", { type: "button", class: "chip on" }, t(UI.translation));
    trChip.addEventListener("click", () => trChip.classList.toggle("on", !chat.classList.toggle("no-tr")));
    const playAll = h("button", { type: "button", class: "btn small", html: ICON.play }, t(UI.playAll));
    playAll.addEventListener("click", () => { unlockAudio(); sayAll(a.lines, (i) => lines[i]); });
    chat.append(h("div", { class: "chat-tools" }, playAll, pinyinChip, trChip, h("span", { style: { fontWeight: "800", marginLeft: ".4rem" } }, t(UI.rolePlay)), ...roleChips), ...lines);
    // Bubble hints are plain attributes, so refresh them when the language changes.
    langListeners.push(() => lines.forEach((row) => { row.querySelector(".bubble").dataset.hint = pick(UI.yourLine); }));
    return h("div", { class: "dialogue" },
      h("div", { class: "scene" }, img(a.image), h("p", {}, zh(a.scene.zh), t(a.scene)), a.tip ? h("div", { class: "tip" }, t(a.tipTitle || { en: "Xiaoyu's tip", vi: "Tiểu Ngữ nhắc bạn" }, ""), zh(a.tip.zh), t(a.tip)) : null),
      chat);
  };

  // Several questions about one shared recording (e.g. "Listen first"): show them all at once.
  function quizAllAtOnce(a) {
    const q0 = a.questions[0];
    const box = h("div", { class: "body" });
    function draw() {
      let answered = 0, score = 0;
      const player = speakBtn({ audio: q0.audio, zh: q0.tts }, { big: true });
      const result = h("div", { class: "qa-result" });
      const rows = a.questions.map((q, qi) => {
        let firstTry = true, done = false;
        const options = (q.shuffle === false ? q.options.map((o, i) => [o, i]) : shuffle(q.options.map((o, i) => [o, i])));
        const explain = h("div", { class: "explain", style: { display: "none" } }, q.explain ? t(q.explain) : null);
        const opts = h("div", { class: "options qa-options" }, options.map(([o, i]) => {
          const b = h("button", { type: "button", class: "option" }, ...optionContent(o, { showPinyin: q.showPinyin !== false }));
          b.addEventListener("click", () => {
            if (done) return;
            if (i === q.answer) {
              done = true; answered++; if (firstTry) score++;
              markCorrect(b); row.classList.add("done");
              explain.style.display = q.explain ? "" : "none";
              if (answered === a.questions.length) finish(score);
            } else { firstTry = false; markWrong(b); }
          });
          return b;
        }));
        const row = h("div", { class: "card qa-row" },
          h("div", { class: "qa-q" }, h("span", { class: "qa-num" }, String(qi + 1)),
            h("div", {}, q.promptZh ? h("div", {}, zh(q.promptZh, "zh qa-zh"), q.promptPinyin ? h("div", {}, py(q.promptPinyin)) : null) : null, q.prompt ? t(q.prompt, "qa-tr") : null)),
          opts, explain);
        return row;
      });
      function finish(sc) {
        const again = h("button", { type: "button", class: "btn ghost", html: ICON.reset }, t(UI.again));
        again.addEventListener("click", draw);
        result.replaceChildren(h("div", { class: "card summary qa-summary" }, starRow(sc, a.questions.length), h("div", { class: "score" }, `${sc} / ${a.questions.length}`), again));
        setTimeout(() => { burst(result, true); sfx("win"); }, 150);
      }
      box.replaceChildren(h("div", { class: "question-box qa-player" }, player, h("div", { class: "grow" }, t(UI.listenThenAnswer, "prompt"))), h("div", { class: "qa-list" }, rows), result);
      if (a.questions.some((q) => q.autoplay)) setTimeout(() => { if (box.isConnected && box.closest(".slide.active")) say({ audio: q0.audio, zh: q0.tts }, player); }, 350);
    }
    draw();
    return box;
  }

  R.quiz = (a) => {
    const shared = a.questions.length > 1 && (a.questions[0].audio || a.questions[0].tts) && a.questions.every((q) => !q.image && !q.context && q.audio === a.questions[0].audio && q.tts === a.questions[0].tts);
    if (shared) return quizAllAtOnce(a);
    let index = 0, score = 0, firstTry = true;
    const box = h("div", { class: "body" });
    function draw() {
      if (index >= a.questions.length) return summary();
      const q = a.questions[index];
      firstTry = true;
      const options = (q.shuffle === false ? q.options.map((o, i) => [o, i]) : shuffle(q.options.map((o, i) => [o, i])));
      const explain = h("div", { class: "explain", style: { display: "none" } }, q.explain ? t(q.explain) : null);
      const nextBtn = h("button", { type: "button", class: "btn", style: { visibility: "hidden" } }, t(index < a.questions.length - 1 ? UI.nextQ : UI.allDone));
      nextBtn.addEventListener("click", () => { index++; draw(); });
      const opts = h("div", { class: "options" }, options.map(([o, i]) => {
        const b = h("button", { type: "button", class: "option" }, ...optionContent(o, { showPinyin: q.showPinyin !== false }));
        b.addEventListener("click", () => {
          if (b.classList.contains("correct") || nextBtn.style.visibility === "visible") return;
          if (i === q.answer) {
            if (firstTry) score++;
            markCorrect(b);
            explain.style.display = q.explain ? "" : "none";
            nextBtn.style.visibility = "visible";
            if (q.sayAfter) setTimeout(() => say(q.sayAfter), 500);
          } else { firstTry = false; markWrong(b); }
        });
        return b;
      }));
      const head = h("div", { class: "question-box" },
        q.audio || q.tts ? speakBtn({ audio: q.audio, zh: q.tts }, { big: true }) : null,
        q.image ? img(q.image, "pic", "") : null,
        h("div", { class: "grow" }, q.promptZh ? h("div", {}, zh(q.promptZh, "zh prompt-zh"), q.promptPinyin ? h("div", {}, py(q.promptPinyin)) : null) : null, q.prompt ? t(q.prompt, "prompt") : null));
      if (q.image) Object.assign(head.querySelector("img").style, q.bigImage ? { width: "19rem", maxHeight: "10.5rem" } : { width: "12rem", maxHeight: "8rem" });
      const context = q.context ? h("div", { class: "context" }, q.context.map((c) => h("div", { class: "context-line" }, h("span", { class: "who", lang: "zh-CN" }, c.who), c.zh === "___" ? h("span", { class: "blank" }, "?") : h("span", {}, zh(c.zh), " ", py(c.pinyin))))) : null;
      box.replaceChildren(...[context, head, opts, explain,
        h("div", { class: "quiz-foot" }, h("div", { class: "dots" }, a.questions.map((_, i) => h("span", { class: i < index ? "ok" : i === index ? "on" : "" }))), nextBtn)].filter(Boolean));
      if (q.autoplay && (q.audio || q.tts)) setTimeout(() => { if (box.isConnected && box.closest(".slide.active")) say({ audio: q.audio, zh: q.tts }, head.querySelector(".speak")); }, 350);
    }
    function summary() {
      const again = h("button", { type: "button", class: "btn ghost", html: ICON.reset }, t(UI.again));
      again.addEventListener("click", () => { index = 0; score = 0; draw(); });
      const card = h("div", { class: "card summary" }, starRow(score, a.questions.length), t(UI.score), h("div", { class: "score" }, `${score} / ${a.questions.length}`), a.selfCheck ? selfCheck(a.selfCheck) : null, again);
      box.replaceChildren(card);
      setTimeout(() => { burst(card, true); sfx("win"); }, 150);
    }
    draw();
    return box;
  };

  function selfCheck(items) {
    const saved = new Set(store.get(`selfcheck-${L.id}`, []));
    return h("div", { class: "checklist" }, items.map((it, i) => {
      const input = h("input", { type: "checkbox" });
      input.checked = saved.has(i);
      input.addEventListener("change", () => { if (input.checked) { saved.add(i); burst(input); sfx("ok"); } else saved.delete(i); store.set(`selfcheck-${L.id}`, [...saved]); });
      return h("label", {}, input, h("span", {}, t(it)));
    }));
  }

  R.sort = (a) => {
    let picked = null;
    const placed = new Set();
    const bins = a.bins.map((b) => {
      const items = h("div", { class: "bin-items" });
      const el = h("div", { class: "bin", "data-bin": b.id }, h("div", { class: "bin-head" }, speakBtn(b), h("div", {}, zh(b.zh), h("br"), py(b.pinyin))), b.label ? t(b.label, "pinyin") : null, items);
      el.addEventListener("click", () => { if (picked) drop(picked, el); });
      el._items = items;
      return el;
    });
    const pool = h("div", { class: "pool" });
    function drop(card, binEl) {
      const it = card._item;
      card.classList.remove("picked");
      picked = null;
      if (binEl.dataset.bin === it.bin) {
        placed.add(it.id);
        binEl._items.append(card);
        card.style.cursor = "default";
        markCorrect(card, { quiet: placed.size === a.cards.length });
        say(a.bins.find((b) => b.id === it.bin));
        if (placed.size === a.cards.length) setTimeout(() => { burst(binEl.parentElement, true); sfx("win"); toast(UI.allDone, "ok"); }, 400);
      } else markWrong(card);
    }
    const cards = shuffle(a.cards).map((it) => {
      const card = h("div", { class: "sort-card", role: "button", tabindex: "0" }, img(it.img, "", ""), t(it.label));
      card._item = it;
      card.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); card.click(); } });
      // Pointer drag for touch boards and mice; a plain tap selects the card instead.
      card.addEventListener("pointerdown", (e) => {
        if (placed.has(it.id)) return;
        const start = { x: e.clientX, y: e.clientY };
        let ghost = null;
        const move = (ev) => {
          if (!ghost && Math.hypot(ev.clientX - start.x, ev.clientY - start.y) > 8) {
            ghost = card.cloneNode(true); ghost.classList.add("dragging"); ghost.style.width = `${card.offsetWidth}px`; document.body.append(ghost);
            card.style.opacity = ".35";
          }
          if (ghost) {
            ghost.style.left = `${ev.clientX - card.offsetWidth / 2}px`; ghost.style.top = `${ev.clientY - 30}px`;
            const over = document.elementFromPoint(ev.clientX, ev.clientY)?.closest(".bin");
            bins.forEach((b) => b.classList.toggle("hover", b === over));
          }
        };
        const up = (ev) => {
          window.removeEventListener("pointermove", move); window.removeEventListener("pointerup", up);
          bins.forEach((b) => b.classList.remove("hover"));
          if (ghost) {
            ghost.remove(); card.style.opacity = "";
            const over = document.elementFromPoint(ev.clientX, ev.clientY)?.closest(".bin");
            if (over) drop(card, over);
          } else {
            unlockAudio();
            if (picked === card) { card.classList.remove("picked"); picked = null; }
            else { picked?.classList.remove("picked"); picked = card; card.classList.add("picked"); }
          }
        };
        window.addEventListener("pointermove", move);
        window.addEventListener("pointerup", up);
      });
      return card;
    });
    pool.append(...cards);
    return h("div", { class: "sort" }, h("div", { class: "bins" }, bins), pool, h("div", { class: "note" }, t(UI.tapCard)));
  };

  R.pattern = (a) => {
    const eq = h("div", { class: "equation" }, h("span", { class: "box" }, "?"), h("span", { class: "op" }, "+"), h("span", { class: "box", lang: "zh-CN" }, "好"), h("span", { class: "op" }, "="), h("span", { class: "box result" }, "?"));
    const trLine = h("div", { class: "equation-tr" });
    const chips = a.subjects.map((s) => {
      const c = h("button", { type: "button", class: "option", style: { minHeight: "3.6rem" } }, zh(s.zh), py(s.pinyin));
      c.addEventListener("click", () => {
        unlockAudio();
        chips.forEach((x) => x.classList.toggle("correct", x === c));
        chips.forEach((x) => x.querySelector(".tick")?.remove());
        eq.children[0].replaceChildren(zh(s.zh, ""));
        eq.children[4].replaceChildren(zh(s.sentence.zh, ""));
        trLine.replaceChildren(py(s.sentence.pinyin), " — ", t(s.sentence));
        burst(eq.children[4]); sfx("ok");
        say(s.sentence, eq.children[4]);
      });
      return c;
    });
    const pairs = h("div", { class: "pairs" }, a.pairs.map((p) => {
      const play = h("button", { type: "button", class: "speak", html: ICON.play });
      play.addEventListener("click", () => { unlockAudio(); sayAll([p.a, p.b], () => play); });
      return h("div", { class: "pair" }, h("div", {}, zh(p.a.zh), h("br"), py(p.a.pinyin)), h("span", { class: "arrow" }, "→"), h("div", {}, zh(p.b.zh), h("br"), py(p.b.pinyin)), play);
    }));
    return h("div", { class: "pattern" },
      h("div", { class: "card", style: { display: "flex", flexDirection: "column", gap: ".8rem" } }, h("div", { class: "slide-title" }, zh(a.formula.zh), t(a.formula, "tr")), eq, trLine, h("div", { class: "options", style: { gridTemplateColumns: "repeat(3, minmax(0,1fr))" } }, chips)),
      h("div", { class: "card", style: { display: "flex", flexDirection: "column", gap: ".7rem" } }, h("div", { class: "slide-title" }, zh(a.pairsTitle.zh), t(a.pairsTitle, "tr")), pairs, a.note ? h("div", { class: "note" }, t(a.note)) : null));
  };

  R.match = (a) => {
    let active = null;
    let matched = 0;
    const makeSide = (side) => shuffle(a.pairs.map((p, i) => [p[side], i])).map(([item, i]) => {
      const b = h("div", { class: `option${item.img ? (item.zh || item.en ? " has-img" : " img-only") : ""}` }, item.img ? img(item.img, "match-img") : null, canSay(item) && !a.reading ? speakBtn(item) : null,
        h("div", { class: "texts" }, item.zh ? zh(item.zh) : null, py(item.pinyin), item.en ? t(item, "tr") : null));
      b.dataset.pair = i; b.dataset.side = side;
      pressable(b, () => {
        if (b.classList.contains("correct")) return;
        unlockAudio();
        if (!active || active.dataset.side === side) {
          active?.classList.remove("active");
          active = b; b.classList.add("active");
          if (canSay(item) && !a.reading) say(item, b.querySelector(".speak"));
          return;
        }
        if (active.dataset.pair === b.dataset.pair) {
          const first = active;
          first.classList.remove("active");
          matched++;
          markCorrect(first, { quiet: true }); markCorrect(b, { quiet: matched === a.pairs.length });
          const p = a.pairs[Number(b.dataset.pair)];
          sayAll([p.left, p.right].filter(canSay));
          if (matched === a.pairs.length) setTimeout(() => { sfx("win"); toast(UI.allDone, "ok"); }, 300);
        } else { markWrong(b); active.classList.remove("active"); }
        active = null;
      });
      return b;
    });
    return h("div", { class: "match" }, h("div", { class: "match-col" }, makeSide("left")), h("div", { class: "match-col" }, makeSide("right")));
  };

  R.order = (a) => {
    let index = 0, score = 0;
    const box = h("div", { class: "body" });
    function draw() {
      if (index >= a.items.length) {
        const again = h("button", { type: "button", class: "btn ghost", html: ICON.reset }, t(UI.again));
        again.addEventListener("click", () => { index = 0; score = 0; draw(); });
        const card = h("div", { class: "card summary" }, starRow(score, a.items.length), t(UI.score), h("div", { class: "score" }, `${score} / ${a.items.length}`), again);
        box.replaceChildren(card);
        setTimeout(() => { burst(card, true); sfx("win"); }, 150);
        return;
      }
      const it = a.items[index];
      let firstTry = true;
      const picked = [];
      const answer = h("div", { class: "order-answer" });
      let pool;
      const tokens = (() => { let o = shuffle(it.tokens.map((x, i) => i)); if (o.every((v, i) => v === i) && o.length > 1) o = [...o.slice(1), o[0]]; return o; })();
      const poolBtns = tokens.map((ti) => {
        const b = h("button", { type: "button", class: "token" }, it.tokens[ti]);
        b.addEventListener("click", () => { picked.push(ti); b.disabled = true; redraw(); });
        return b;
      });
      pool = h("div", { class: "order-pool" }, poolBtns);
      const nextBtn = h("button", { type: "button", class: "btn", style: { visibility: "hidden" } }, t(index < a.items.length - 1 ? UI.nextQ : UI.allDone));
      nextBtn.addEventListener("click", () => { index++; draw(); });
      const checkBtn = h("button", { type: "button", class: "btn" }, t(UI.check));
      const clearBtn = h("button", { type: "button", class: "btn ghost" }, t(UI.clear));
      const result = h("div", { class: "explain", style: { display: "none" } });
      function redraw() {
        answer.replaceChildren(...picked.map((ti, pos) => {
          const b = h("button", { type: "button", class: "token" }, it.tokens[ti]);
          b.addEventListener("click", () => { if (nextBtn.style.visibility === "visible") return; picked.splice(pos, 1); poolBtns[tokens.indexOf(ti)].disabled = false; redraw(); });
          return b;
        }));
        checkBtn.disabled = picked.length !== it.tokens.length;
      }
      checkBtn.addEventListener("click", () => {
        const norm = (s) => s.replace(/[，。！？、,.!?\s]/g, "");
        const attempt = norm(picked.map((ti) => it.tokens[ti]).join(""));
        if (it.answers.some((ans) => norm(ans) === attempt)) {
          if (firstTry) score++;
          markCorrect(answer);
          result.replaceChildren(zh(it.answers[0]), "  ", py(it.pinyin));
          result.style.display = "";
          nextBtn.style.visibility = "visible";
          checkBtn.disabled = true; clearBtn.disabled = true;
          say(it);
        } else { firstTry = false; markWrong(answer); }
      });
      clearBtn.addEventListener("click", () => { picked.length = 0; poolBtns.forEach((b) => { b.disabled = false; }); redraw(); });
      box.replaceChildren(h("div", { class: "question-box" }, h("div", { class: "grow" }, t(it.prompt, "prompt"))), answer, pool, result,
        h("div", { class: "quiz-foot" }, h("div", { class: "dots" }, a.items.map((_, i) => h("span", { class: i < index ? "ok" : i === index ? "on" : "" }))), h("div", { class: "chip-row" }, clearBtn, checkBtn, nextBtn)));
      redraw();
    }
    draw();
    return box;
  };

  // Record-and-compare control: the learner's own voice next to the model.
  function recorder() {
    const canRecord = "MediaRecorder" in window && navigator.mediaDevices?.getUserMedia;
    let rec = null, url = null;
    const mine = h("button", { type: "button", class: "btn small ghost", html: ICON.play, style: { display: "none" } }, t(UI.myVoice));
    mine.addEventListener("click", () => { if (url) { const au = new Audio(url); au.volume = state.settings.volume; au.play(); } });
    const recBtn = h("button", { type: "button", class: "btn small rec", html: ICON.mic }, t(UI.record));
    const label = (key) => recBtn.replaceChildren(h("span", { html: ICON.mic, style: { display: "inline-flex" } }), t(UI[key]));
    recBtn.addEventListener("click", async () => {
      if (!canRecord) return toast(UI.noMic, "info");
      if (rec && rec.state === "recording") { rec.stop(); return; }
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        const chunks = [];
        rec = new MediaRecorder(stream);
        rec.ondataavailable = (e) => chunks.push(e.data);
        rec.onstop = () => {
          stream.getTracks().forEach((tr) => tr.stop());
          if (url) URL.revokeObjectURL(url);
          url = URL.createObjectURL(new Blob(chunks, { type: rec.mimeType }));
          recBtn.classList.remove("on"); label("record");
          mine.style.display = "";
        };
        rec.start();
        recBtn.classList.add("on"); label("stopRec");
        setTimeout(() => rec?.state === "recording" && rec.stop(), 8000);
      } catch { toast(UI.noMic, "info"); }
    });
    return h("span", { class: "rec-tools" }, recBtn, mine);
  }

  R.shadow = (a) => {
    const rows = a.lines.map((ln) => h("div", { class: "card shadow-line" }, speakBtn(ln, { big: true }), h("div", { class: "texts" }, py(ln.pinyin), h("div", {}, zh(ln.zh)), t(ln, "tr")), recorder()));
    const all = h("button", { type: "button", class: "btn", html: ICON.play }, t(UI.playAll));
    all.addEventListener("click", () => { unlockAudio(); sayAll(a.playAll || a.lines); });
    return h("div", { class: "body" }, h("div", { class: "chip-row" }, all, a.note ? h("div", { class: "note grow" }, t(a.note)) : null), h("div", { class: "shadow-lines" }, rows));
  };

  // HSK-style judgement: a picture (and/or recording or sentence) with ✓ / ✗ answers.
  R.truefalse = (a) => R.quiz({
    ...a,
    questions: a.items.map((it) => ({
      ...it,
      promptZh: it.zh, promptPinyin: it.pinyin,
      prompt: it.prompt || a.ask,
      bigImage: true,
      shuffle: false,
      options: [{ zh: "✓ 对", pinyin: "duì", en: "True", vi: "Đúng" }, { zh: "✗ 错", pinyin: "cuò", en: "False", vi: "Sai" }],
      answer: it.answer ? 0 : 1,
    })),
  });

  R.memory = (a) => {
    const cards = shuffle(a.pairs.flatMap((p, i) => [{ ...p.a, pair: i }, { ...p.b, pair: i }]));
    let open = [], found = 0, moves = 0, busy = false;
    const counter = h("span", { class: "memory-moves" });
    const draw = () => counter.replaceChildren(t(UI.moves), `: ${moves}`);
    const grid = h("div", { class: `memory cols-${cards.length >= 12 ? 6 : cards.length > 8 ? 5 : 4}` }, cards.map((c) => {
      const face = h("div", { class: "memory-face" }, c.img ? img(c.img, "pic") : null, c.zh ? zh(c.zh) : null, c.pinyin && !c.img ? py(c.pinyin) : null, c.en ? t(c, "tr") : null);
      const el = h("div", { class: "memory-card", "data-pair": String(c.pair) }, h("div", { class: "memory-back" }, "?"), face);
      pressable(el, () => {
        unlockAudio();
        if (busy || el.classList.contains("open")) return;
        el.classList.add("open");
        if (canSay(c) && c.zh) say(c);
        open.push([el, c]);
        if (open.length < 2) return;
        moves++; draw();
        const [[e1, c1], [e2, c2]] = open;
        open = [];
        if (c1.pair === c2.pair) {
          found++;
          markCorrect(e1, { quiet: true }); markCorrect(e2, { quiet: found === a.pairs.length });
          if (found === a.pairs.length) setTimeout(() => { burst(grid, true); sfx("win"); }, 300);
        } else {
          busy = true;
          setTimeout(() => { markWrong(e2); e1.classList.remove("open"); e2.classList.remove("open"); busy = false; }, 800);
        }
      });
      return el;
    }));
    const again = h("button", { type: "button", class: "chip", html: ICON.reset }, t(UI.again));
    again.addEventListener("click", () => { const fresh = R.memory(a); grid.closest(".body").replaceWith(fresh); });
    draw();
    return h("div", { class: "body" }, h("div", { class: "chip-row" }, counter, again), grid);
  };

  // Several sentences share one word bank, like HSK 1 reading part 4.
  R.wordbank = (a) => {
    let current = 0, score = 0;
    const done = new Set(), firstTry = new Set(a.items.map((_, i) => i));
    const rows = a.items.map((it, i) => {
      const blank = h("span", { class: "blank wb-blank" }, "?");
      const row = h("div", { class: "wb-row" }, h("span", { class: "wb-n" }, String(i + 1)), h("div", { class: "grow" },
        h("div", { class: "wb-sentence", lang: "zh-CN" }, it.before || "", blank, it.after || ""), t(it, "tr")), canSay(it) && !a.reading ? speakBtn({ ...it, zh: it.tts || (it.before || "") + it.answer + (it.after || "") }) : null);
      pressable(row, () => { if (!done.has(i)) { current = i; focus(); } });
      row._blank = blank;
      return row;
    });
    const focus = () => rows.forEach((r, i) => r.classList.toggle("active", i === current));
    const result = h("div", { class: "explain", style: { display: "none" } });
    const bank = h("div", { class: "wb-bank" }, a.bank.map((w, k) => {
      const chip = h("button", { type: "button", class: "token wb-word" }, h("small", {}, String.fromCharCode(65 + k)), w.zh, w.pinyin ? h("span", { class: "pinyin" }, w.pinyin) : null);
      chip.addEventListener("click", () => {
        unlockAudio();
        if (done.has(current)) return;
        const it = a.items[current], row = rows[current];
        if (w.zh === it.answer) {
          done.add(current);
          if (firstTry.has(current)) score++;
          row._blank.textContent = it.answer;
          markCorrect(row);
          say({ ...it, zh: it.tts || (it.before || "") + it.answer + (it.after || "") });
          const next = a.items.findIndex((_, i) => !done.has(i));
          if (next >= 0) { current = next; focus(); }
          else { result.replaceChildren(t(UI.score), `: ${score} / ${a.items.length}`); result.style.display = ""; setTimeout(() => { burst(bank, true); sfx("win"); }, 400); rows.forEach((r) => r.classList.remove("active")); }
        } else { firstTry.delete(current); markWrong(row); }
      });
      return chip;
    }));
    focus();
    return h("div", { class: "body" }, bank, h("div", { class: "wb-rows" }, rows), result);
  };

  // A grid of pictures; the recording names one, the learner taps it. Repeats for several rounds.
  R.listenGrid = (a) => {
    const list = a.words.map((k) => (typeof k === "string" ? word(k) : k));
    const rounds = a.rounds || list.length;
    let order = [], round = 0, score = 0, target = null, tried = false;
    const status = h("div", { class: "lg-status" });
    const tiles = list.map((w) => {
      const tile = h("div", { class: "card lg-tile" }, wordPic(w), a.showWords ? zh(w.zh) : null);
      pressable(tile, () => {
        if (!target) return;
        if (w === target) {
          if (!tried) score++;
          markCorrect(tile, { quiet: true });
          setTimeout(() => { tile.classList.remove("correct"); tile.querySelector(".tick")?.remove(); }, 900);
          toast({ zh: target.zh, en: `${target.pinyin} — ${target.meaning.en}`, vi: `${target.pinyin} — ${target.meaning.vi}` }, "ok");
          setTimeout(next, 1000);
        } else { tried = true; markWrong(tile); }
      });
      return tile;
    });
    const playBtn = h("button", { type: "button", class: "btn", html: ICON.speaker }, t(UI.listen));
    playBtn.addEventListener("click", () => { unlockAudio(); if (!target) next(); else say(target, playBtn); });
    function drawStatus() { status.replaceChildren(t(UI.round), ` ${Math.min(round, rounds)} / ${rounds} · `, t(UI.score), ` ${score}`); }
    function next() {
      if (round >= rounds) { target = null; drawStatus(); status.append(" · ", t(UI.allDone)); burst(status, true); sfx("win"); round = 0; score = 0; return; }
      if (!order.length) order = shuffle(list);
      target = order.pop(); tried = false; round++; drawStatus(); say(target, playBtn);
    }
    drawStatus();
    return h("div", { class: "body" }, h("div", { class: "chip-row lg-head" }, playBtn, status), h("div", { class: `lg-grid cols-${list.length > 8 ? 5 : 4}` }, tiles));
  };

  R.strokes = (a) => {
    let active = 0, step = 0, timer = 0;
    const svgNS = "http://www.w3.org/2000/svg";
    const box = document.createElementNS(svgNS, "svg");
    box.setAttribute("viewBox", "0 0 1024 1024");
    box.setAttribute("class", "stroke-box");
    const info = h("div", { class: "stroke-info" });
    const stepBtn = h("button", { type: "button", class: "btn small ghost" });
    const replay = h("button", { type: "button", class: "btn small", html: ICON.reset }, t(UI.replay));
    function strokesOf(c) { try { return JSON.parse(ASSETS[`strokes/${c}`] || "[]"); } catch { return []; } }
    function draw() {
      const ch = a.chars[active], paths = strokesOf(ch.char);
      box.replaceChildren(...[[0, 512, 1024, 512], [512, 0, 512, 1024], [0, 0, 1024, 1024], [1024, 0, 0, 1024]].map(([x1, y1, x2, y2]) => { const l = document.createElementNS(svgNS, "line"); Object.entries({ x1, y1, x2, y2, class: "stroke-grid" }).forEach(([k, v]) => l.setAttribute(k, v)); return l; }));
      const g = document.createElementNS(svgNS, "g");
      g.setAttribute("transform", "scale(1,-1) translate(0,-900)");
      paths.forEach((d, i) => { const p = document.createElementNS(svgNS, "path"); p.setAttribute("d", d); p.setAttribute("class", i < step - 1 || step >= paths.length ? "done" : i === step - 1 ? "now" : "todo"); g.append(p); });
      box.append(g);
      stepBtn.replaceChildren(t(UI.nextStroke), ` ${Math.min(step, paths.length)} / ${paths.length}`);
      stepBtn.disabled = step >= paths.length;
      info.replaceChildren(...[h("div", { class: "stroke-char" }, zh(ch.char), py(ch.pinyin), speakBtn({ zh: ch.char, audio: ch.audio })), t(ch.meaning, "tr"), h("div", { class: "pinyin" }, `${paths.length} `, t(UI.strokesWord)), ch.words ? h("div", {}, zh(ch.words.join("、"), "")) : null, ch.note ? h("div", { class: "note" }, t(ch.note)) : null].filter(Boolean));
      tiles.forEach((tl, i) => tl.classList.toggle("on", i === active));
    }
    function play() { clearInterval(timer); step = 0; draw(); timer = setInterval(() => { step++; draw(); if (step >= strokesOf(a.chars[active].char).length) clearInterval(timer); }, 650); }
    stepBtn.addEventListener("click", () => { clearInterval(timer); step++; draw(); });
    replay.addEventListener("click", play);
    const tiles = a.chars.map((ch, i) => { const b = h("button", { type: "button", class: "tile stroke-tile" }, zh(ch.char, "")); b.addEventListener("click", () => { active = i; play(); }); return b; });
    langListeners.push(draw);
    setTimeout(play, 300);
    return h("div", { class: "strokes" }, h("div", { class: "stroke-tiles" }, tiles), h("div", { class: "stroke-main" }, h("div", { class: "card stroke-stage" }, box, h("div", { class: "chip-row center" }, replay, stepBtn)), h("div", { class: "card" }, info)));
  };

  // Tap-to-hear grid for number, time, date or money charts.
  R.table = (a) => {
    const grid = h("div", { class: "tbl", style: { gridTemplateColumns: `repeat(${a.columns || 4}, minmax(0, 1fr))` } }, a.cells.map((c) => {
      const cell = h("div", { class: `card tbl-cell${c.head ? " head" : ""}` }, c.sub ? h("small", {}, c.sub) : null, c.zh ? zh(c.zh) : null, py(c.pinyin), c.en ? t(c, "tr") : null);
      if (canSay(c) && !c.head) pressable(cell, () => { unlockAudio(); say(c, cell); });
      return cell;
    }));
    const pyChip = h("button", { type: "button", class: "chip on" }, t(UI.pinyin));
    pyChip.addEventListener("click", () => pyChip.classList.toggle("on", !grid.classList.toggle("no-pinyin")));
    return h("div", { class: "body" }, h("div", { class: "chip-row" }, pyChip, a.note ? h("div", { class: "note grow" }, t(a.note)) : null), grid);
  };

  // Grammar card: structure boxes, explanation and examples on the left, quick check on the right.
  R.grammar = (a) => {
    const parts = h("div", { class: "g-pattern" }, a.pattern.map((p) => h("span", { class: `g-part${p.key ? " key" : ""}` }, p.zh ? zh(p.zh, "") : null, p.en ? t(p, "g-label") : null)));
    const examples = h("div", { class: "g-examples" }, a.examples.map((ex) => {
      const row = h("div", { class: "sound-row g-example" }, canSay(ex) ? speakBtn(ex) : null, h("div", { class: "grow" }, py(ex.pinyin), h("div", {}, zh(ex.zh)), ex.en ? t(ex, "tr") : null));
      return row;
    }));
    const left = h("div", { class: "card g-left" }, parts, a.explain ? h("p", { class: "g-explain" }, t(a.explain)) : null, examples, a.note ? h("div", { class: "note" }, t(a.note)) : null);
    if (!a.checks?.length) return h("div", { class: "g-wrap single" }, left);
    const right = h("div", { class: "card g-right" }, h("div", { class: "g-check-title" }, t(UI.quickCheck)), R.quiz({ questions: a.checks }));
    return h("div", { class: "g-wrap" }, left, right);
  };

  // Speaking from a picture: say the sentence, reveal the model, record and compare.
  R.speak = (a) => {
    let index = 0;
    const box = h("div", { class: "body" });
    function drawItem() {
      const it = a.items[index];
      const answer = h("div", { class: "speak-answer", style: { visibility: "hidden" } }, py(it.answer.pinyin), h("div", {}, zh(it.answer.zh)), t(it.answer, "tr"));
      const show = h("button", { type: "button", class: "btn" }, t(UI.showAnswer));
      show.addEventListener("click", () => { unlockAudio(); answer.style.visibility = "visible"; burst(answer); sfx("ok"); say(it.answer); });
      const nextBtn = h("button", { type: "button", class: "btn ghost" }, t(index < a.items.length - 1 ? UI.nextQ : UI.again));
      nextBtn.addEventListener("click", () => { index = (index + 1) % a.items.length; drawItem(); });
      box.replaceChildren(h("div", { class: "speak-wrap" }, img(it.image, "pic speak-pic"),
        h("div", { class: "card speak-side" }, t(it.prompt || a.ask, "prompt"), it.frame ? h("div", { class: "speak-frame", lang: "zh-CN" }, it.frame) : null, answer,
          h("div", { class: "chip-row" }, show, recorder(), nextBtn),
          h("div", { class: "dots" }, a.items.map((_, i) => h("span", { class: i === index ? "on" : i < index ? "ok" : "" }))))));
    }
    drawItem();
    return box;
  };

  // Lesson summary: words grouped by topic and the key sentence patterns, all tap-to-hear.
  R.summary = (a) => {
    const groups = h("div", { class: "sum-groups" }, a.sections.map((sec) => h("div", { class: "card sum-group" },
      h("div", { class: "sum-title" }, sec.title.zh ? zh(sec.title.zh, "") : null, " ", t(sec.title)),
      h("div", { class: "sum-items" }, sec.items.map((it) => {
        const chip = h("div", { class: "sum-item" }, zh(it.zh), py(it.pinyin), it.en ? t(it, "tr") : null);
        if (canSay(it)) pressable(chip, () => { unlockAudio(); say(it, chip); });
        return chip;
      })))));
    const patterns = a.patterns?.length ? h("div", { class: "card sum-patterns" }, h("div", { class: "sum-title" }, zh("句型", ""), " ", t(UI.patterns)),
      a.patterns.map((p) => {
        const row = h("div", { class: "sum-pattern" }, h("div", { class: "sum-formula", lang: "zh-CN" }, p.zh), p.en ? t(p, "tr") : null,
          p.example ? h("div", { class: "sum-example" }, canSay(p.example) ? speakBtn(p.example) : null, h("div", {}, py(p.example.pinyin), h("div", {}, zh(p.example.zh)), t(p.example, "tr"))) : null);
        return row;
      })) : null;
    const hide = h("button", { type: "button", class: "chip" }, t(UI.hideMeaning));
    const wrap = h("div", { class: `sum${patterns ? "" : " single"}` }, groups, patterns);
    hide.addEventListener("click", () => hide.classList.toggle("on", wrap.classList.toggle("sum-test")));
    return h("div", { class: "body" }, h("div", { class: "chip-row" }, hide, a.note ? h("div", { class: "note grow" }, t(a.note)) : null), wrap);
  };

  /* ---------- Slides ---------- */
  const langListeners = [];
  const PART_NAMES = L.parts;
  function buildSlide(i) {
    if (state.built.has(i)) return state.built.get(i);
    const a = L.activities[i];
    const head = h("div", { class: "slide-head" },
      h("span", { class: "slide-num" }, String(i + 1)),
      h("div", { class: "slide-title" }, zh(a.title.zh), t(a.title, "tr")),
      h("span", { class: "kind-chip" }, t(a.kind)));
    const slide = h("section", { class: "slide", "data-part": a.part }, head, a.instruction ? t(a.instruction, "instruction") : null);
    const renderer = R[a.type];
    const content = renderer ? renderer(a) : h("p", {}, `Unknown activity type: ${a.type}`);
    slide.append(content.classList.contains("body") ? content : h("div", { class: "body" }, content));
    $("#stage").append(slide);
    state.built.set(i, slide);
    return slide;
  }

  function go(i) {
    if (i < 0 || i >= L.activities.length) return;
    stopAudio();
    const prev = state.built.get(state.index);
    prev?.classList.remove("active");
    state.index = i;
    const slide = buildSlide(i);
    slide.classList.add("active");
    $("#stage").scrollTop = 0;
    const a = L.activities[i];
    document.body.classList.remove("part-A", "part-B", "part-C", "part-D", "part-E");
    document.body.classList.add(`part-${a.part}`);
    renderChrome();
    store.set(`index-${L.id}`, i);
    if (location.hash !== `#${i + 1}`) history.replaceState(null, "", `#${i + 1}`);
  }

  function renderChrome() {
    const a = L.activities[state.index];
    const n = L.activities.length;
    const part = PART_NAMES[a.part];
    $("#partLabel").replaceChildren(h("span", { class: `part-tag part-${a.part}` }, a.part), " ", zh(part.zh, ""), " · ", t(part));
    $("#progressLabel").replaceChildren(t(UI.activity), ` ${state.index + 1} / ${n}`);
    [...$("#progress").children].forEach((b, k) => { b.classList.toggle("done", k < state.index); b.classList.toggle("current", k === state.index); });
    $("#navNumber").replaceChildren(t(UI.activity), ` ${state.index + 1} / ${n}`);
    $("#navTitle").replaceChildren(zh(a.title.zh, ""), " · ", t(a.title));
    $("#prevBtn").disabled = state.index === 0;
    $("#nextBtn").disabled = state.index === n - 1;
  }

  /* ---------- Text size ---------- */
  const ZOOMS = [0.85, 1, 1.15, 1.3, 1.45, 1.6];
  function applyZoom() {
    document.documentElement.style.setProperty("--zoom", String(state.zoom));
    $("#zoomLabel").textContent = `${Math.round(state.zoom * 100)}%`;
    $("#zoomOut").disabled = state.zoom <= ZOOMS[0];
    $("#zoomIn").disabled = state.zoom >= ZOOMS[ZOOMS.length - 1];
  }
  function stepZoom(dir) {
    const i = ZOOMS.findIndex((z) => Math.abs(z - state.zoom) < 0.01);
    const next = ZOOMS[Math.min(ZOOMS.length - 1, Math.max(0, (i < 0 ? 1 : i) + dir))];
    state.zoom = next;
    store.set("zoom", next);
    applyZoom();
  }

  /* ---------- Dialogs ---------- */
  function renderAudioDialog() {
    const dlg = $("#audioDialog");
    const voices = chineseVoices();
    const voice = currentVoice();
    const select = h("select", {}, voices.length ? voices.map((v) => h("option", { value: v.voiceURI, selected: v === voice }, `${v.name} (${v.lang})`)) : h("option", {}, "—"));
    select.disabled = !voices.length;
    select.addEventListener("change", () => { state.settings.voice = select.value; store.set("settings", state.settings); });
    const vol = h("input", { type: "range", min: "0", max: "1", step: "0.05", value: String(state.settings.volume) });
    vol.addEventListener("input", () => { state.settings.volume = Number(vol.value); player.volume = state.settings.volume; store.set("settings", state.settings); });
    const sfxBox = h("input", { type: "checkbox" }); sfxBox.checked = state.settings.sfx;
    sfxBox.addEventListener("change", () => { state.settings.sfx = sfxBox.checked; store.set("settings", state.settings); if (sfxBox.checked) sfx("ok"); });
    const slowBox = h("input", { type: "checkbox" }); slowBox.checked = state.settings.slow;
    slowBox.addEventListener("change", () => { state.settings.slow = slowBox.checked; store.set("settings", state.settings); });
    const test = h("button", { type: "button", class: "btn small", html: ICON.speaker }, t(UI.test));
    test.addEventListener("click", () => speak(L.voiceTest || "你好！欢迎学习汉语。", test));
    const testClip = h("button", { type: "button", class: "btn small ghost", html: ICON.speaker }, zh(L.words[0].zh, ""));
    testClip.addEventListener("click", () => say(L.words[0], testClip));
    const close = h("button", { type: "button", class: "btn small ghost" }, t(UI.close));
    close.addEventListener("click", () => dlg.close());
    dlg.replaceChildren(h("div", { class: "sheet-head" }, h("h2", {}, t(UI.settingsTitle)), close),
      h("div", { class: "sheet-body" },
        h("div", { class: "ok-box" }, t(UI.recordingsNote), h("div", { style: { marginTop: ".4rem" } }, testClip)),
        h("label", { class: "field" }, h("span", {}, t(UI.volume)), vol),
        h("label", { class: "switch" }, sfxBox, t(UI.sfx)),
        h("label", { class: "switch" }, slowBox, t(UI.slow)),
        h("label", { class: "field" }, h("span", {}, t(UI.voice)), select),
        voices.length ? h("div", { class: "chip-row" }, test, h("span", { class: "ok-box", style: { flex: "1" } }, t(UI.voiceOk))) : h("div", { class: "warn-box" }, t(UI.noVoice))));
  }

  function renderGuide() {
    const dlg = $("#guideDialog");
    const G = L.guide;
    const close = h("button", { type: "button", class: "btn small ghost" }, "Đóng");
    close.addEventListener("click", () => dlg.close());
    const total = L.activities.reduce((s, a) => s + a.minutes, 0);
    const table = h("table", {}, h("thead", {}, h("tr", {}, h("th", {}, "#"), h("th", {}, "Hoạt động"), h("th", {}, "Phần"), h("th", {}, "Thời gian"), h("th", {}, ""))),
      h("tbody", {}, L.activities.map((a, i) => {
        const jump = h("button", { type: "button", class: "btn small" }, "Mở");
        jump.addEventListener("click", () => { dlg.close(); go(i); });
        return h("tr", {}, h("td", {}, String(i + 1)), h("td", {}, zh(a.title.zh, ""), " — ", a.title.vi), h("td", {}, h("span", { class: `part-tag part-${a.part}` }, a.part)), h("td", {}, `${a.minutes} phút`), h("td", {}, jump));
      }), h("tr", {}, h("td", {}), h("td", {}, h("b", {}, "Tổng")), h("td", {}), h("td", {}, h("b", {}, `${total} phút`)), h("td", {}))));
    const details = L.activities.map((a, i) => {
      const g = a.guide || {};
      const jump = h("button", { type: "button", class: "btn small" }, "Mở hoạt động");
      jump.addEventListener("click", (e) => { e.preventDefault(); dlg.close(); go(i); });
      return h("details", {}, h("summary", {}, h("span", { class: `part-tag part-${a.part}` }, a.part), `${i + 1}. `, zh(a.title.zh, ""), ` — ${a.title.vi} (${a.minutes} phút)`, jump),
        h("div", { class: "detail-body" },
          g.goal ? h("div", {}, h("b", {}, "Mục tiêu: "), g.goal) : null,
          g.steps ? h("div", {}, h("b", {}, "Cách tổ chức:"), h("ul", {}, g.steps.map((s) => h("li", {}, s)))) : null,
          g.say?.length ? h("div", {}, h("b", {}, "Câu nói mẫu của giáo viên:"), ...g.say.map((s) => h("div", { class: "say" }, zh(s.zh), " ", py(s.pinyin), h("div", {}, s.vi)))) : null,
          g.answers ? h("div", {}, h("b", {}, "Đáp án & giải thích: "), g.answers) : null,
          g.tip ? h("div", { class: "note" }, g.tip) : null));
    });
    dlg.replaceChildren(h("div", { class: "sheet-head" }, h("h2", {}, `Hướng dẫn giáo viên — ${L.title.zh}`), close),
      h("div", { class: "sheet-body guide" },
        h("h3", {}, "Mục tiêu bài học"), h("ul", {}, G.objectives.map((o) => h("li", {}, o))),
        h("h3", {}, "Chuẩn bị"), h("ul", {}, G.materials.map((o) => h("li", {}, o))),
        h("h3", {}, "Phân bổ thời gian và chuyển nhanh"), table,
        h("h3", {}, "Hướng dẫn từng hoạt động"), ...details,
        G.notes ? h("h3", {}, "Lưu ý") : null, G.notes ? h("ul", {}, G.notes.map((o) => h("li", {}, o))) : null));
  }

  /* ---------- Chrome setup ---------- */
  function setupChrome() {
    document.title = `${L.level} · ${L.title.zh}`;
    $("#lessonTitle").textContent = L.title.zh;
    $("#lessonSub").replaceChildren(L.title.pinyin, " · ", t(L.title));
    $("#progress").replaceChildren(...L.activities.map((a, i) => {
      const b = h("button", { type: "button", class: `part-${a.part}` });
      labelAria(b, { en: `${i + 1}. ${a.title.en}`, vi: `${i + 1}. ${a.title.vi}` });
      b.addEventListener("click", () => go(i));
      return b;
    }));
    const prev = $("#prevBtn"); prev.innerHTML = ICON.left; prev.append(t(UI.back, "label")); prev.addEventListener("click", () => go(state.index - 1));
    const next = $("#nextBtn"); next.append(t(UI.next, "label")); next.insertAdjacentHTML("beforeend", ICON.right); next.addEventListener("click", () => go(state.index + 1));
    const audioBtn = $("#audioBtn"); audioBtn.innerHTML = ICON.gear; audioBtn.append(t(UI.audio, "label")); labelAria(audioBtn, UI.settingsTitle);
    audioBtn.addEventListener("click", () => { renderAudioDialog(); $("#audioDialog").showModal(); });
    const guideBtn = $("#guideBtn"); guideBtn.innerHTML = ICON.book; guideBtn.append(t(UI.guide, "label")); labelAria(guideBtn, UI.guide);
    guideBtn.addEventListener("click", () => { renderGuide(); $("#guideDialog").showModal(); });
    const fullBtn = $("#fullBtn"); labelAria(fullBtn, UI.full);
    const fullIcon = () => { fullBtn.innerHTML = document.fullscreenElement ? ICON.exitFull : ICON.full; };
    fullIcon();
    fullBtn.addEventListener("click", () => {
      if (document.fullscreenElement) document.exitFullscreen?.();
      else (document.documentElement.requestFullscreen || document.documentElement.webkitRequestFullscreen)?.call(document.documentElement);
    });
    document.addEventListener("fullscreenchange", fullIcon);
    $("#langBtn").addEventListener("click", () => { state.lang = state.lang === "en" ? "vi" : "en"; store.set("lang", state.lang); applyLang(); langListeners.forEach((fn) => fn()); });
    labelAria($("#langBtn"), { en: "Switch language: English / Vietnamese", vi: "Đổi ngôn ngữ: Tiếng Anh / Tiếng Việt" });
    const zoomOut = $("#zoomOut"), zoomIn = $("#zoomIn");
    zoomOut.textContent = "A−"; zoomIn.textContent = "A+";
    labelAria(zoomOut, UI.smaller); labelAria(zoomIn, UI.bigger);
    zoomOut.addEventListener("click", () => stepZoom(-1));
    zoomIn.addEventListener("click", () => stepZoom(1));
    applyZoom();
    document.addEventListener("keydown", (e) => {
      if (document.querySelector("dialog[open]")) return;
      if (e.target.closest?.("input, select, textarea")) return;
      if ((e.ctrlKey || e.metaKey) && (e.key === "+" || e.key === "=")) { e.preventDefault(); stepZoom(1); return; }
      if ((e.ctrlKey || e.metaKey) && e.key === "-") { e.preventDefault(); stepZoom(-1); return; }
      if (e.key === "ArrowRight" || e.key === "PageDown") { e.preventDefault(); go(state.index + 1); }
      else if (e.key === "ArrowLeft" || e.key === "PageUp") { e.preventDefault(); go(state.index - 1); }
    });
    document.addEventListener("pointerdown", unlockAudio, { once: true });
  }

  // When embedded in the HSK app, the app's EN/VI switch drives the lesson without reloading it.
  window.addEventListener("message", (event) => {
    const lang = event.data?.type === "hsk-lang" ? event.data.lang : null;
    if ((lang === "en" || lang === "vi") && lang !== state.lang) { state.lang = lang; applyLang(); langListeners.forEach((fn) => fn()); }
  });

  setupChrome();
  applyLang();
  const fromHash = Number(location.hash.slice(1)) - 1;
  go(Number.isInteger(fromHash) && fromHash >= 0 && fromHash < L.activities.length ? fromHash : 0);
  window.__lesson = { go, state, L };
})();
