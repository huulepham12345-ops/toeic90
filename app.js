/* ==========================================================================
   TOEIC 90 – Ứng dụng tự học TOEIC L&R 90 ngày (PWA, không phụ thuộc thư viện)
   ========================================================================== */
(function () {
  'use strict';

  const TD = window.TD || {};
  const PLAN = TD.plan || { days: [], phases: [], weeks: [], milestones: [], startDate: '2026-12-22', examDate: '2027-03-21', target: 800 };
  const VOCAB = TD.vocabSets || [];
  const GRAMMAR = TD.grammar || [];
  const P2 = TD.part2 || [];
  const LISTEN = TD.listening || [];
  const P5 = TD.part5 || [];
  const P6 = TD.part6 || [];
  const P7 = TD.part7 || [];
  const SCEN = TD.scenarios || [];
  const WRITING = TD.writingTasks || [];
  const QUOTES = TD.quotes || [];
  const RESOURCES = TD.resources || [];
  const TIPS = TD.examTips || [];
  const METHODS = TD.methods || [];
  const SPEAK_RUBRICS = TD.speakRubrics || {};
  const WRITE_RUBRICS = TD.writeRubrics || {};

  const STORE_KEY = 'toeic90_v2';
  const OLD_KEY = 'toeic90_state';
  const APP_VERSION = '2.2.0';

  /* ------------------------------------------------------------------------
     Tiện ích chung
     ------------------------------------------------------------------------ */
  const $ = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.prototype.slice.call((root || document).querySelectorAll(sel));
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const pad2 = (n) => String(n).padStart(2, '0');
  const LETTERS = ['A', 'B', 'C', 'D', 'E', 'F'];

  function toISO(d) { return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate()); }
  function fromISO(s) { const p = String(s).split('-').map(Number); return new Date(p[0], (p[1] || 1) - 1, p[2] || 1); }
  function todayISO() { return toISO(new Date()); }
  function addDays(iso, n) { const d = fromISO(iso); d.setDate(d.getDate() + n); return toISO(d); }
  function daysBetween(a, b) { return Math.round((fromISO(b) - fromISO(a)) / 86400000); }
  const WEEKDAY_FULL = ['Chủ nhật', 'Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy'];
  const WEEKDAY_SHORT = ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'];
  function fmtVN(iso) { const d = fromISO(iso); return pad2(d.getDate()) + '/' + pad2(d.getMonth() + 1) + '/' + d.getFullYear(); }
  function fmtShort(iso) { const d = fromISO(iso); return pad2(d.getDate()) + '/' + pad2(d.getMonth() + 1); }
  function weekdayOf(iso) { return WEEKDAY_FULL[fromISO(iso).getDay()]; }
  function fmtHM(totalMin) { const h = Math.floor(totalMin / 60) % 24; const m = totalMin % 60; return pad2(h) + ':' + pad2(m); }
  function fmtClock(sec) { sec = Math.max(0, Math.floor(sec)); return Math.floor(sec / 60) + ':' + pad2(sec % 60); }
  function countWords(text) { const t = String(text || '').trim(); return t ? t.split(/\s+/).length : 0; }
  function fmtDT(isoDT) { if (!isoDT) return ''; const d = new Date(isoDT); return pad2(d.getDate()) + '/' + pad2(d.getMonth() + 1) + ' ' + pad2(d.getHours()) + ':' + pad2(d.getMinutes()); }

  function rng(seed) {
    let a = (Number(seed) >>> 0) || 1;
    return function () {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function shuffled(arr, seed) {
    const a = arr.slice(); const r = rng(seed);
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); const tmp = a[i]; a[i] = a[j]; a[j] = tmp; }
    return a;
  }

  const ICON = {
    home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/><path d="M9.5 21v-6h5v6"/></svg>',
    map: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M9 4 3 6v14l6-2 6 2 6-2V4l-6 2-6-2Z"/><path d="M9 4v14M15 6v14"/></svg>',
    play: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="m10 8.3 6 3.7-6 3.7V8.3Z"/></svg>',
    cards: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="8" y="3" width="13" height="15" rx="3"/><path d="M16 21H5a2 2 0 0 1-2-2V8"/></svg>',
    grid: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>',
    chev: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 6 6 6-6 6"/></svg>',
    x: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 6l12 12M18 6 6 18"/></svg>',
    back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 6-6 6 6 6"/></svg>',
    speaker: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5 6.5 9H3v6h3.5L11 19V5Z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18.5 5.5a9 9 0 0 1 0 13"/></svg>',
    trash: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/></svg>',
    flame: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2c1 3.5 5 5.2 5 10a5 5 0 0 1-10 0c0-1.8.7-3 1.6-4.1.2 1.4.9 2.3 1.9 2.6C10.2 8 10.6 4.8 12 2Z"/></svg>',
    clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/></svg>',
    mic: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21M8.5 21h7"/></svg>'
  };

  /* ------------------------------------------------------------------------
     State & lưu trữ
     ------------------------------------------------------------------------ */
  let state = null;
  let deferredPrompt = null;
  let lastView = { tab: 'today' };

  function defaultState() {
    return {
      v: 2,
      createdAt: new Date().toISOString(),
      settings: { examDate: PLAN.examDate || '2027-03-21', target: PLAN.target || 800, ttsRate: 1.0, voiceURI: '', ttsFallback: true, asrLang: 'en-US' },
      days: {}, srs: {}, results: {}, attempts: [], errors: [], skills: {},
      writing: {}, speaking: {}, mocks: [], passive: {}, diagnostic: null
    };
  }

  function save() { try { localStorage.setItem(STORE_KEY, JSON.stringify(state)); } catch (e) { console.warn('Không lưu được dữ liệu', e); } }

  function migrateOld() {
    try {
      const old = JSON.parse(localStorage.getItem(OLD_KEY) || 'null');
      if (!old) return null;
      const s = defaultState();
      const t = todayISO();
      (old.done || []).forEach((d) => {
        d = Number(d); if (!d || d < 1 || d > 90) return;
        s.days[d] = { done: true, doneAt: new Date().toISOString(), tasks: { vocab: true, grammar: true, listening: true, reading: true, comm: true } };
      });
      (old.learned || []).forEach((w) => {
        const k = wkey(w); if (!WORD_BY_KEY[k] || s.srs[k]) return;
        s.srs[k] = { box: 1, due: t, seen: 1, right: 0, wrong: 0, learnedAt: t, last: t };
      });
      Object.keys(old.answers || {}).forEach((d) => {
        const x = old.answers[d] || {};
        s.results['day-quiz-' + d] = { score: Number(x.score) || 0, total: Number(x.total) || 0, at: t };
        s.attempts.push({ at: new Date().toISOString(), kind: 'legacy', ref: 'day-' + d, title: 'Quiz ngày ' + d, score: Number(x.score) || 0, total: Number(x.total) || 0, seconds: 0 });
      });
      return s;
    } catch (e) { return null; }
  }

  function loadState() {
    let raw = null;
    try { raw = JSON.parse(localStorage.getItem(STORE_KEY) || 'null'); } catch (e) { raw = null; }
    if (!raw) {
      state = migrateOld() || defaultState();
      save();
      return;
    }
    const d = defaultState();
    state = Object.assign(d, raw);
    state.settings = Object.assign(d.settings, raw.settings || {});
    ['days', 'srs', 'results', 'writing', 'speaking', 'passive', 'skills'].forEach((k) => { if (!state[k] || typeof state[k] !== 'object') state[k] = {}; });
    ['attempts', 'errors', 'mocks'].forEach((k) => { if (!Array.isArray(state[k])) state[k] = []; });
    if (!state.diagnostic) state.diagnostic = null;
  }

  /* ------------------------------------------------------------------------
     Ngày học, giai đoạn, tuần
     ------------------------------------------------------------------------ */
  const START = PLAN.startDate || '2026-12-22';
  const EXAM = PLAN.examDate || '2027-03-21';
  function currentDay() {
    const diff = daysBetween(START, todayISO()) + 1;
    return Math.max(1, Math.min(90, diff));
  }
  function dayDate(d) { return addDays(START, Number(d) - 1); }
  function phaseOf(d) { return PLAN.phases.find((p) => d >= p.from && d <= p.to) || PLAN.phases[PLAN.phases.length - 1]; }
  function weekOf(d) { return PLAN.weeks.find((w) => d >= w.from && d <= w.to) || PLAN.weeks[PLAN.weeks.length - 1]; }
  function dayState(d) { return state.days[d] || (state.days[d] = { done: false, tasks: {} }); }
  function taskDone(d, key) { return !!(state.days[d] && state.days[d].tasks && state.days[d].tasks[key]); }
  function calcStreak() {
    let streak = 0; let d = todayISO();
    const doneISO = (iso) => { const n = daysBetween(START, iso) + 1; return n >= 1 && n <= 90 && !!(state.days[n] && state.days[n].done); };
    if (!doneISO(d)) d = addDays(d, -1);
    while (doneISO(d)) { streak++; d = addDays(d, -1); }
    return streak;
  }
  function calcLongestStreak() {
    let best = 0, cur = 0;
    for (let d = 1; d <= 90; d++) { if (state.days[d] && state.days[d].done) { cur++; if (cur > best) best = cur; } else cur = 0; }
    return best;
  }

  /* ------------------------------------------------------------------------
     Toast, confetti, TTS, ghi âm
     ------------------------------------------------------------------------ */
  let toastTimer = null;
  function toast(msg, type) {
    const el = $('#toast'); if (!el) return;
    el.textContent = msg; el.className = 'toast show ' + (type || '');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { el.className = 'toast'; }, 3000);
  }
  function celebrate(big) {
    const layer = $('#confetti'); if (!layer) return;
    const colors = ['#4f46e5', '#7c3aed', '#f59e0b', '#10b981', '#ef4444', '#0ea5e9', '#ec4899'];
    const n = big ? 70 : 36;
    for (let i = 0; i < n; i++) {
      const p = document.createElement('i'); p.className = 'confetti-piece';
      p.style.left = (Math.random() * 100) + 'vw';
      p.style.background = colors[i % colors.length];
      p.style.animationDelay = (Math.random() * 0.25) + 's';
      p.style.animationDuration = (1.6 + Math.random() * 1.2) + 's';
      p.style.width = (6 + Math.random() * 6) + 'px';
      p.style.height = (10 + Math.random() * 8) + 'px';
      layer.appendChild(p);
      setTimeout(() => { if (p.parentNode) p.parentNode.removeChild(p); }, 3400);
    }
  }

  const TTS = {
    voices: [],
    inited: false,
    init() {
      if (!('speechSynthesis' in window)) return;
      const load = () => { try { const v = window.speechSynthesis.getVoices() || []; if (v.length || !this.voices.length) this.voices = v; } catch (e) { /* ignore */ } };
      load();
      if (this.inited) return;
      this.inited = true;
      try { window.speechSynthesis.addEventListener('voiceschanged', load); } catch (e) { try { window.speechSynthesis.onvoiceschanged = load; } catch (e2) { /* ignore */ } }
      /* Một số trình duyệt chỉ trả về danh sách giọng sau vài trăm ms */
      setTimeout(load, 400); setTimeout(load, 1500);
    },
    enVoices() { return this.voices.filter((v) => /^en([-_]|$)/i.test(v.lang || '')); },
    pick(kind) {
      const list = this.enVoices(); if (!list.length) return null;
      const pref = (state && state.settings && state.settings.voiceURI) || '';
      if (pref) { const v = list.find((x) => x.voiceURI === pref); if (v) return v; }
      const femaleRe = /(zira|aria|jenny|michelle|sonia|libby|hazel|samantha|victoria|karen|moira|tessa|susan|female|google us english)/i;
      const maleRe = /(david|guy|ryan|mark|george|daniel|alex|fred|rishi|thomas|male)/i;
      const us = list.filter((v) => /en[-_]us/i.test(v.lang || ''));
      const pool = us.length ? us : list;
      if (kind === 'female') return pool.find((v) => femaleRe.test(v.name)) || pool[0];
      if (kind === 'male') return pool.find((v) => maleRe.test(v.name)) || pool.find((v) => !femaleRe.test(v.name)) || pool[0];
      return pool.find((v) => femaleRe.test(v.name)) || pool[0];
    }
  };

  /* ------------------------------------------------------------------------
     Giọng đọc: Web Speech API (ưu tiên, chạy offline) + giọng dự phòng trực tuyến
     - Câu đầu tiên luôn được đọc NGAY trong cú bấm (bắt buộc với iOS Safari).
     - Nếu máy không đọc được (không hỗ trợ TTS, báo lỗi, hoặc im lặng > 2.6s)
       và có mạng + đang bật giọng dự phòng → tự chuyển sang phát MP3 qua thẻ Audio.
     ------------------------------------------------------------------------ */
  const SPEECH = {
    token: 0,
    watchdog: null,
    audio: null,
    abort: null,
    ua: (typeof navigator !== 'undefined' && navigator.userAgent) || '',
    get isIOS() { return /iP(hone|ad|od)/.test(this.ua) || (/Macintosh/.test(this.ua) && typeof document !== 'undefined' && 'ontouchend' in document); },
    get supported() { return typeof window !== 'undefined' && 'speechSynthesis' in window && typeof SpeechSynthesisUtterance !== 'undefined'; },
    refreshVoices() { if (!this.supported) return; try { const v = window.speechSynthesis.getVoices() || []; if (v.length) TTS.voices = v; } catch (e) { /* ignore */ } },
    setStatus(text, kind) {
      try { $$('.audio-status').forEach((el) => { el.textContent = text || ''; el.className = 'audio-status' + (kind ? ' ' + kind : ''); }); } catch (e) { /* ignore */ }
    },
    stopOnline() {
      const a = this.audio; this.audio = null;
      if (a) { try { a.onended = null; a.onerror = null; a.onplaying = null; a.pause(); a.removeAttribute('src'); } catch (e) { /* ignore */ } }
    },
    /* Chia câu dài thành từng đoạn ≤ 170 ký tự (giới hạn của giọng dự phòng) */
    chunks(text) {
      const clean = String(text || '').replace(/\s+/g, ' ').trim();
      if (!clean) return [];
      const parts = clean.match(/[^.!?]+[.!?]+["')\]]*\s*|[^.!?]+$/g) || [clean];
      const out = []; let cur = '';
      const pushLong = (s) => {
        while (s.length > 170) {
          let cut = s.lastIndexOf(', ', 165); if (cut < 60) cut = s.lastIndexOf(' ', 165); if (cut < 40) cut = 165;
          out.push(s.slice(0, cut + 1).trim()); s = s.slice(cut + 1).trim();
        }
        if (s) out.push(s);
      };
      parts.forEach((p) => {
        p = p.trim(); if (!p) return;
        if (!cur) { if (p.length > 170) pushLong(p); else cur = p; }
        else if ((cur + ' ' + p).length <= 170) cur += ' ' + p;
        else { pushLong(cur); cur = ''; if (p.length > 170) pushLong(p); else cur = p; }
      });
      if (cur) pushLong(cur);
      return out;
    },
    useProxy: false,
    ensureProxy(timeoutMs) {
      return new Promise((resolve) => {
        if (typeof navigator === 'undefined' || !('serviceWorker' in navigator)) { resolve(false); return; }
        if (navigator.serviceWorker.controller) { resolve(true); return; }
        let done = false;
        const fin = (v) => { if (done) return; done = true; clearTimeout(t); resolve(v); };
        const t = setTimeout(() => fin(!!navigator.serviceWorker.controller), timeoutMs || 1300);
        try {
          navigator.serviceWorker.addEventListener('controllerchange', () => fin(true));
          navigator.serviceWorker.ready.then(() => { if (navigator.serviceWorker.controller) fin(true); }).catch(() => fin(false));
        } catch (e) { fin(false); }
      });
    },
    onlineUrl(chunk) {
      const q = encodeURIComponent(chunk);
      const viaSw = this.useProxy || (typeof navigator !== 'undefined' && navigator.serviceWorker && navigator.serviceWorker.controller);
      return viaSw ? ('./tts?tl=en&q=' + q) : ('https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl=en&q=' + q);
    },
    speakOnline(items, o) {
      return new Promise((resolve) => {
        const segs = [];
        items.forEach((it) => { SPEECH.chunks(it.text).forEach((c) => segs.push({ text: c, rate: o.baseRate * (it.rateMul || 1), pause: it.pause == null ? 220 : it.pause })); });
        if (!segs.length) { resolve(false); return; }
        let k = 0; let finished = false;
        const end = (ok) => { if (finished) return; finished = true; if (SPEECH.abort === abort) SPEECH.abort = null; SPEECH.stopOnline(); resolve(ok); };
        const abort = () => { if (finished) return; finished = true; SPEECH.stopOnline(); resolve(false); };
        SPEECH.abort = abort;
        const playNext = () => {
          if (finished) return;
          if (o.token !== SPEECH.token) { end(false); return; }
          if (k >= segs.length) { end(true); return; }
          const seg = segs[k++];
          const a = new Audio();
          SPEECH.audio = a;
          a.preload = 'auto';
          a.src = SPEECH.onlineUrl(seg.text);
          try { a.playbackRate = Math.max(0.5, Math.min(1.6, seg.rate)); } catch (e) { /* ignore */ }
          let started = false;
          const wd = setTimeout(() => { if (!started && !finished) { try { a.pause(); } catch (e) { /* ignore */ } end(false); } }, 7000);
          a.onplaying = () => { started = true; clearTimeout(wd); SPEECH.setStatus('🌐 Đang phát (giọng dự phòng trực tuyến)…', 'on'); };
          a.onended = () => { clearTimeout(wd); if (finished) return; if (o.token !== SPEECH.token) { end(false); return; } setTimeout(playNext, Math.min(seg.pause, 450)); };
          a.onerror = () => { clearTimeout(wd); end(false); };
          try {
            const p = a.play();
            if (p && p.catch) p.catch(() => { clearTimeout(wd); end(false); });
          } catch (e) { clearTimeout(wd); end(false); }
        };
        playNext();
      });
    },
    speakDevice(items, o) {
      return new Promise((resolve) => {
        const synth = window.speechSynthesis;
        let i = 0; let finished = false;
        const end = (ok, from) => {
          if (finished) return; finished = true; clearTimeout(SPEECH.watchdog);
          if (SPEECH.abort === abort) SPEECH.abort = null;
          resolve({ ok: ok, from: from == null ? i : from });
        };
        const abort = () => { if (finished) return; finished = true; clearTimeout(SPEECH.watchdog); resolve({ ok: false, from: i }); };
        SPEECH.abort = abort;
        const next = () => {
          if (finished) return;
          if (o.token !== SPEECH.token) { end(false); return; }
          if (i >= items.length) { end(true); return; }
          const it = items[i];
          let u;
          try { u = new SpeechSynthesisUtterance(String(it.text)); } catch (e) { end(false, i); return; }
          SPEECH.refreshVoices();
          const voice = TTS.pick(it.voice || 'any');
          u.lang = (voice && voice.lang) || it.lang || 'en-US';
          if (voice) u.voice = voice;
          u.rate = Math.max(0.5, Math.min(1.6, o.baseRate * (it.rateMul || 1)));
          u.pitch = it.pitch || 1;
          u.volume = 1;
          let settled = false; let startAt = 0;
          const failItem = () => { if (settled) return; settled = true; clearTimeout(SPEECH.watchdog); try { synth.cancel(); } catch (e) { /* ignore */ } end(false, i); };
          u.onstart = () => { startAt = Date.now(); clearTimeout(SPEECH.watchdog); SPEECH.setStatus('🔊 Đang phát…', 'on'); };
          u.onend = () => {
            if (settled) return;
            /* Một số máy báo "đọc xong" gần như tức thì mà không ra tiếng (thiếu dữ liệu giọng) → coi như lỗi */
            if (!startAt || (String(it.text).length > 24 && Date.now() - startAt < 450)) { failItem(); return; }
            settled = true; clearTimeout(SPEECH.watchdog);
            if (o.token !== SPEECH.token) { end(false); return; }
            i++;
            setTimeout(next, it.pause == null ? 220 : it.pause);
          };
          u.onerror = (ev) => {
            const err = (ev && ev.error) || '';
            if (err === 'interrupted' || err === 'canceled') { if (settled) return; settled = true; clearTimeout(SPEECH.watchdog); end(false); return; }
            failItem();
          };
          try { synth.speak(u); } catch (e) { failItem(); return; }   /* đồng bộ ngay trong cú bấm – cần cho iOS Safari */
          clearTimeout(SPEECH.watchdog);
          SPEECH.watchdog = setTimeout(() => { if (!settled) failItem(); }, i === 0 ? 2600 : 4500);
        };
        next();
      });
    },
    run(items, o) {
      const allowOnline = !(state && state.settings && state.settings.ttsFallback === false);
      const online = allowOnline && (typeof navigator === 'undefined' || navigator.onLine !== false);
      const reveal = () => { try { $$('.run-card details.transcript, .audio-box details.transcript, .run-card details.p2-text').forEach((d) => { d.open = true; }); } catch (e) { /* ignore */ } };
      const fail = (msg) => {
        if (o.token !== SPEECH.token) return;
        SPEECH.setStatus('🔇 ' + msg, 'err'); toast('🔇 ' + msg, 'err'); reveal();
      };
      const toOnline = (from) => {
        if (o.token !== SPEECH.token) return Promise.resolve(false);
        if (!online) { fail('Thiết bị này không phát được giọng đọc. Hãy đọc transcript bên dưới, hoặc bật mạng để dùng giọng dự phòng.'); return Promise.resolve(false); }
        SPEECH.setStatus('🌐 Đang phát (giọng dự phòng trực tuyến)…', 'on');
        return SPEECH.ensureProxy(1300).then((hasProxy) => {
          if (o.token !== SPEECH.token) return false;
          SPEECH.useProxy = hasProxy;
          return SPEECH.speakOnline(items.slice(from || 0), o);
        }).then((ok) => {
          if (ok && o.token === SPEECH.token) SPEECH.setStatus('✅ Đã phát xong.', '');
          else if (!ok) fail('Không phát được giọng đọc. Hãy kiểm tra kết nối mạng và loa thiết bị, hoặc đọc transcript bên dưới.');
          return ok;
        });
      };
      if (!SPEECH.supported) return toOnline(0);
      return SPEECH.speakDevice(items, o).then((res) => {
        if (res.ok) { if (o.token === SPEECH.token) SPEECH.setStatus('✅ Đã phát xong.', ''); return true; }
        if (o.token !== SPEECH.token) return false;
        return toOnline(res.from || 0);
      });
    }
  };

  function stopSpeaking() {
    const ab = SPEECH.abort; SPEECH.abort = null;
    SPEECH.token++;
    clearTimeout(SPEECH.watchdog);
    SPEECH.stopOnline();
    SPEECH.setStatus('');
    if (ab) { try { ab(); } catch (e) { /* ignore */ } }
    try { if (SPEECH.supported && (window.speechSynthesis.speaking || window.speechSynthesis.pending)) window.speechSynthesis.cancel(); } catch (e) { /* ignore */ }
  }

  function speakSeq(items, opts) {
    opts = opts || {};
    const norm = (items || []).map((raw) => (typeof raw === 'string' ? { text: raw } : raw)).filter((it) => it && it.text);
    if (!norm.length) return Promise.resolve(false);
    let wasBusy = false;
    try { wasBusy = SPEECH.supported && !!(window.speechSynthesis.speaking || window.speechSynthesis.pending); } catch (e) { /* ignore */ }
    stopSpeaking();
    const token = ++SPEECH.token;
    const baseRate = Number(opts.rate || (state && state.settings && state.settings.ttsRate) || 1) || 1;
    const go = () => { if (token !== SPEECH.token) return Promise.resolve(false); return SPEECH.run(norm, { token: token, baseRate: baseRate }); };
    /* Đang phát dở mà bị bấm lại: Chrome/Android cần một nhịp nghỉ ngắn sau cancel() mới phát lại ổn định. */
    if (wasBusy && SPEECH.supported && !SPEECH.isIOS) return new Promise((resolve) => { setTimeout(() => { resolve(go()); }, 90); });
    return go();
  }

  function say(text, el) {
    if (!text) return Promise.resolve(false);
    if (el && el.classList) el.classList.add('playing');
    const p = speakSeq([{ text: String(text), pause: 100 }]);
    if (el && el.classList) p.then(() => el.classList.remove('playing'), () => el.classList.remove('playing'));
    return p;
  }

  const Rec = {
    mr: null, stream: null, chunks: [], url: null, timer: null, startedAt: 0, active: false,
    async toggle() {
      if (this.active) { this.stop(); return; }
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia || typeof MediaRecorder === 'undefined') {
        toast('Trình duyệt chưa hỗ trợ ghi âm. Hãy tự nói to 45–60 giây và tự đánh giá nhé.');
        return;
      }
      try {
        /* Dừng phần nhận diện giọng nói đang chạy (nếu có) qua chính nút của nó để UI/điểm được xử lý gọn gàng */
        const asrFree = document.getElementById('asrFreeBtn');
        if (asrFree && asrFree.classList.contains('recording')) asrFree.click();
        const asrMic = document.querySelector('[data-act="mic-phrase"].recording');
        if (asrMic) asrMic.click();
        if (ASR.listening) ASR.abort();
      } catch (e) { /* ignore */ }
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        this.stream = stream; this.chunks = [];
        const mr = new MediaRecorder(stream);
        this.mr = mr;
        mr.ondataavailable = (e) => { if (e.data && e.data.size) this.chunks.push(e.data); };
        mr.onstop = () => {
          try { if (this.url) URL.revokeObjectURL(this.url); } catch (e) { /* ignore */ }
          const blob = new Blob(this.chunks, { type: mr.mimeType || 'audio/webm' });
          this.url = URL.createObjectURL(blob);
          const audio = document.getElementById('recAudio'); const wrap = document.getElementById('recPlayback');
          if (audio) { audio.src = this.url; if (wrap) wrap.hidden = false; }
          const st = document.getElementById('recStatus'); if (st) st.textContent = 'Đã ghi xong! Bấm ▶ để nghe lại và so sánh với bài mẫu.';
        };
        mr.start(); this.active = true; this.startedAt = Date.now();
        const btn = document.getElementById('recBtn'); if (btn) { btn.innerHTML = '⏹ Dừng ghi âm'; btn.classList.add('recording'); }
        const st = document.getElementById('recStatus'); if (st) st.textContent = 'Đang ghi âm… Hãy nói to, rõ trong 45–60 giây.';
        clearInterval(this.timer);
        this.timer = setInterval(() => {
          const el = document.getElementById('recTimer'); if (el) el.textContent = fmtClock(Math.floor((Date.now() - this.startedAt) / 1000));
          if (Date.now() - this.startedAt > 120000) this.stop();
        }, 250);
      } catch (err) {
        this.cleanup();
        toast('Không truy cập được micro. Hãy cấp quyền micro hoặc tự nói to 45–60 giây và tự đánh giá nhé.');
      }
    },
    stop() {
      clearInterval(this.timer); this.timer = null;
      const btn = document.getElementById('recBtn'); if (btn) { btn.innerHTML = '🎙 Ghi âm lại'; btn.classList.remove('recording'); }
      try { if (this.mr && this.mr.state !== 'inactive') this.mr.stop(); } catch (e) { /* ignore */ }
      this.active = false;
      if (this.stream) { try { this.stream.getTracks().forEach((t) => t.stop()); } catch (e) { /* ignore */ } this.stream = null; }
    },
    cleanup() {
      clearInterval(this.timer); this.timer = null; this.active = false;
      try { if (this.mr && this.mr.state !== 'inactive') { this.mr.onstop = null; this.mr.stop(); } } catch (e) { /* ignore */ }
      if (this.stream) { try { this.stream.getTracks().forEach((t) => t.stop()); } catch (e) { /* ignore */ } this.stream = null; }
      try { if (this.url) URL.revokeObjectURL(this.url); } catch (e) { /* ignore */ }
      this.url = null; this.mr = null;
    }
  };

  /* ------------------------------------------------------------------------
     Nhận diện giọng nói (Web Speech API) + chấm điểm nói
     ------------------------------------------------------------------------ */
  const ASR = {
    get Ctor() { return window.SpeechRecognition || window.webkitSpeechRecognition || null; },
    rec: null, session: 0, listening: false,
    supported() { return !!this.Ctor; },
    currentLang() { return (state && state.settings && state.settings.asrLang) || 'en-US'; },
    start(opts) {
      opts = opts || {};
      const self = this;
      this.abort();
      const Ctor = this.Ctor;
      if (!Ctor) { if (opts.onError) opts.onError('unsupported'); return false; }
      let rec;
      try { rec = new Ctor(); } catch (e) { if (opts.onError) opts.onError('unsupported'); return false; }
      const session = ++this.session;
      rec.lang = opts.lang || this.currentLang();
      rec.continuous = !!opts.continuous;
      rec.interimResults = opts.interim !== false;
      try { rec.maxAlternatives = 1; } catch (e) { /* ignore */ }
      let finalText = '', interimText = '';
      const active = () => session === self.session && self.rec === rec;
      rec.onresult = (ev) => {
        if (!active()) return;
        let interim = '';
        for (let i = ev.resultIndex; i < ev.results.length; i++) {
          const res = ev.results[i];
          const txt = (res[0] && res[0].transcript) || '';
          if (res.isFinal) finalText = (finalText + ' ' + txt).replace(/\s+/g, ' ').trim();
          else interim += ' ' + txt;
        }
        interimText = interim.replace(/\s+/g, ' ').trim();
        if (opts.onInterim) opts.onInterim(interimText, finalText);
      };
      let errored = false;
      rec.onerror = (ev) => {
        if (!active()) return;
        const code = (ev && ev.error) || 'unknown';
        if (code === 'aborted') return;
        errored = true;
        if (opts.onError) opts.onError(code, finalText);
      };
      rec.onend = () => {
        if (!active()) return;
        self.listening = false; self.rec = null;
        if (opts.onEnd) opts.onEnd({ final: finalText, interim: interimText, errored: errored });
      };
      this.rec = rec; this.listening = true;
      try { rec.start(); } catch (e) {
        this.rec = null; this.listening = false;
        if (opts.onError) opts.onError('start-failed');
        return false;
      }
      return true;
    },
    stop() { if (this.rec) { try { this.rec.stop(); } catch (e) { /* ignore */ } } },
    abort() {
      this.session++;
      const r = this.rec; this.rec = null; this.listening = false;
      if (r) { r.onresult = r.onerror = r.onend = null; try { r.abort(); } catch (e) { /* ignore */ } }
    }
  };
  function asrErrMsg(code) {
    switch (code) {
      case 'not-allowed': case 'service-not-allowed': return 'Micro đang bị chặn hoặc chưa được cấp quyền. Hãy cho phép micro trong trình duyệt rồi thử lại (hoặc dùng phần ghi âm bên dưới).';
      case 'no-speech': return 'Không nghe thấy giọng nói. Hãy nói to, rõ và gần micro hơn rồi thử lại.';
      case 'audio-capture': return 'Không tìm thấy micro. Kiểm tra thiết bị ghi âm rồi thử lại.';
      case 'network': return 'Nhận diện giọng nói cần Internet (trình duyệt gửi âm thanh tới máy chủ để nhận dạng). Kiểm tra mạng hoặc dùng phần ghi âm bên dưới.';
      case 'language-not-supported': return 'Trình duyệt chưa hỗ trợ nhận diện giọng nói tiếng Anh. Hãy thử giọng khác hoặc dùng Chrome/Edge/Safari bản mới.';
      case 'unsupported': return 'Trình duyệt này chưa hỗ trợ nhận diện giọng nói (Web Speech API). Hãy dùng Chrome, Edge hoặc Safari bản mới; hoặc dùng ghi âm + tự đánh giá bên dưới.';
      case 'start-failed': return 'Không bắt đầu được nhận diện giọng nói. Hãy thử lại.';
      default: return 'Nhận diện giọng nói gặp lỗi (' + code + '). Hãy thử lại hoặc dùng phần ghi âm.';
    }
  }

  const CONTR_MAP = { s: 'is', re: 'are', ve: 'have', ll: 'will', d: 'would', m: 'am' };
  function normTokens(text) {
    let t = String(text == null ? '' : text).toLowerCase().replace(/[\u2018\u2019]/g, "'");
    t = t.replace(/\blet's\b/g, 'let us').replace(/\bcan't\b/g, 'cannot').replace(/\bwon't\b/g, 'will not').replace(/([a-z]+)n't\b/g, '$1 not');
    t = t.replace(/\b([a-z]+)'([srevdmll]+)\b/g, (m, base, suf) => CONTR_MAP[suf] ? base + ' ' + CONTR_MAP[suf] : m);
    t = t.replace(/[^a-z0-9%$]+/g, ' ').trim();
    return t ? t.split(/\s+/) : [];
  }
  function scoreBand(score) {
    if (score >= 90) return { label: 'Xuất sắc', cls: 'green', tip: 'Rất rõ và tự nhiên! Hãy thử nói nhanh hơn một chút hoặc thêm ý của riêng bạn để thử thách hơn.' };
    if (score >= 75) return { label: 'Tốt', cls: 'indigo', tip: 'Khá rõ ràng! Nghe lại câu mẫu và thử lại một lần để các từ còn đỏ mượt hơn.' };
    if (score >= 55) return { label: 'Khá', cls: 'amber', tip: 'Tạm ổn — hãy nghe 🔊 câu mẫu, nói chậm và rõ từng từ tô đỏ rồi thử lại.' };
    return { label: 'Cần luyện thêm', cls: 'rose', tip: 'Đừng nản! Bấm 🔊 nghe mẫu, đọc chậm từng cụm 2–3 lần rồi thử lại; bạn cũng có thể ghi âm để nghe lại chính mình.' };
  }
  function alignWords(target, heard) {
    const m = target.length, n = heard.length;
    const dp = [];
    for (let i = 0; i <= m; i++) { dp.push(new Array(n + 1)); dp[i][0] = i; }
    for (let j = 0; j <= n; j++) dp[0][j] = j;
    for (let i = 1; i <= m; i++) for (let j = 1; j <= n; j++) {
      const cost = target[i - 1] === heard[j - 1] ? 0 : 1;
      dp[i][j] = Math.min(dp[i - 1][j - 1] + cost, dp[i - 1][j] + 1, dp[i][j - 1] + 1);
    }
    const tags = [], extras = []; let i = m, j = n, matched = 0, subs = 0, dels = 0, ins = 0;
    while (i > 0 || j > 0) {
      if (i > 0 && j > 0 && dp[i][j] === dp[i - 1][j - 1] + (target[i - 1] === heard[j - 1] ? 0 : 1)) {
        if (target[i - 1] === heard[j - 1]) { matched++; tags.push({ w: target[i - 1], ok: true }); }
        else { subs++; tags.push({ w: target[i - 1], ok: false, sub: true }); }
        i--; j--;
      } else if (i > 0 && dp[i][j] === dp[i - 1][j] + 1) { dels++; tags.push({ w: target[i - 1], ok: false, miss: true }); i--; }
      else { ins++; extras.push(heard[j - 1]); j--; }
    }
    tags.reverse(); extras.reverse();
    return { tags: tags, extras: extras, dist: dp[m][n], matched: matched, subs: subs, dels: dels, ins: ins };
  }
  function scorePhrase(target, transcript) {
    const tw = normTokens(target), hw = normTokens(transcript);
    const al = alignWords(tw, hw);
    let score = 0;
    if (tw.length && hw.length) score = Math.round(100 * Math.max(0, 1 - al.dist / Math.max(tw.length, hw.length)));
    score = Math.max(0, Math.min(100, score));
    return { score: score, band: scoreBand(score), matched: al.matched, total: tw.length, heard: hw.length, tags: al.tags, extras: al.extras, subs: al.subs, dels: al.dels, ins: al.ins };
  }
  function stemMatch(a, b) {
    if (a === b) return true;
    if (/^\d/.test(a) || /^\d/.test(b)) return false;
    if (a.length >= 5 && b.length >= 5) return a.slice(0, 5) === b.slice(0, 5);
    return false;
  }
  function containsTerm(hw, termTokens) {
    if (!termTokens.length || termTokens.length > hw.length) return false;
    for (let i = 0; i + termTokens.length <= hw.length; i++) {
      let ok = true;
      for (let j = 0; j < termTokens.length; j++) { if (!stemMatch(hw[i + j], termTokens[j])) { ok = false; break; } }
      if (ok) return true;
    }
    return false;
  }
  const FREE_STOP = { the: 1, and: 1, you: 1, your: 1, that: 1, with: 1, this: 1, have: 1, for: 1, are: 1, was: 1, will: 1, can: 1, but: 1, about: 1, from: 1, they: 1, them: 1, then: 1, than: 1, what: 1, when: 1, where: 1, which: 1, would: 1, could: 1, should: 1, there: 1, their: 1, been: 1, into: 1, more: 1, very: 1, just: 1, like: 1, some: 1, make: 1, need: 1, also: 1, here: 1, don: 1, now: 1, how: 1, who: 1, why: 1, our: 1, out: 1, all: 1, any: 1, not: 1, too: 1, its: 1 };
  function autoKeyTerms(sample) {
    const out = []; const seen = {};
    normTokens(sample).forEach((w) => { if (w.length > 3 && !FREE_STOP[w] && !seen[w] && out.length < 10) { seen[w] = 1; out.push(w); } });
    return out;
  }
  function scoreFree(sample, transcript, rubric, seconds) {
    rubric = rubric || {};
    const clean = String(transcript || '').replace(/\s+/g, ' ').trim();
    const hw = normTokens(clean);
    const words = hw.length, sec = Math.max(0, Number(seconds) || 0);
    const effSec = sec > 0 ? sec : Math.round(words / 1.8); // chấm chữ đã gõ (không có thời lượng) → ước lượng ~108 từ/phút
    const wpm = effSec > 0 ? Math.round(words / effSec * 60) : 0;
    const minSec = Number(rubric.minSec) || 45;
    const terms = (rubric.keyTerms && rubric.keyTerms.length ? rubric.keyTerms : autoKeyTerms(sample)).map((t) => Array.isArray(t) ? t : [t]);
    const termData = terms.map((alts) => ({ label: alts[0], alts: alts, ok: false }));
    termData.forEach((td) => { td.ok = td.alts.some((a) => containsTerm(hw, normTokens(a))); });
    const used = termData.filter((t) => t.ok).map((t) => t.label);
    const missing = termData.filter((t) => !t.ok).map((t) => t.label);
    const fillers = hw.filter((w) => /^(um+|uh+|er+|erm+|ah+|hmm+|mhm+)$/.test(w)).length;
    let repeats = 0;
    for (let i = 1; i < hw.length; i++) { if (hw[i] === hw[i - 1] && !/^\d+$/.test(hw[i])) repeats++; }
    let fluency = 0;
    if (words > 0) {
      if (wpm >= 75 && wpm <= 165) fluency = 100;
      else if (wpm < 75) fluency = Math.max(25, Math.round(wpm / 75 * 100));
      else fluency = Math.max(45, Math.round(165 / wpm * 100));
    }
    const covPct = termData.length ? used.length / termData.length : 0;
    const lenRatio = Math.min(1, effSec / minSec);
    const fillerPenalty = Math.min(18, fillers * 3 + repeats * 2);
    let score = 0;
    if (words > 0) score = Math.round(0.45 * fluency + 0.35 * covPct * 100 + 0.20 * lenRatio * 100) - fillerPenalty;
    score = Math.max(0, Math.min(100, score));
    const band = scoreBand(score);
    let tip;
    if (words < 12) tip = 'Bạn mới nói được vài từ. Hãy bám vào các từ khóa gợi ý bên dưới và nói thành câu hoàn chỉnh trong ' + minSec + '+ giây nhé.';
    else if (covPct < 0.5) tip = 'Hãy đưa thêm các từ khóa còn thiếu vào câu trả lời — chúng giúp người nghe nắm đúng ý bạn nhanh hơn.';
    else if (wpm > 0 && wpm < 70) tip = 'Tốc độ hơi chậm (' + wpm + ' từ/phút). Nói chậm mà rõ là tốt khi mới luyện; hãy thử nói thành từng cụm liền mạch hơn để đạt 80–130 từ/phút.';
    else if (wpm > 170) tip = 'Bạn nói khá nhanh (' + wpm + ' từ/phút). Hãy ngắt câu rõ ràng và nhấn từ khóa để người nghe dễ theo kịp.';
    else if (fillers > 2 || repeats > 1) tip = 'Bạn dùng khá nhiều từ đệm/lặp từ. Hãy thay “um/uh” bằng một khoảng dừng ngắn — nghe chuyên nghiệp hơn nhiều.';
    else if (sec > 0 && sec < minSec) tip = 'Hãy nói thêm một chút để đủ ' + minSec + ' giây: thêm ví dụ hoặc lý do cho ý của bạn.';
    else tip = 'Trôi chảy và đủ ý! Hãy thử diễn đạt lại bằng từ ngữ của riêng bạn thay vì học thuộc bài mẫu.';
    return {
      score: score, band: band, words: words, seconds: sec, wpm: wpm, fluency: fluency, coverage: Math.round(covPct * 100),
      length: Math.round(lenRatio * 100), fillerPenalty: fillerPenalty, fillers: fillers, repeats: repeats,
      usedTerms: used, missingTerms: missing, totalTerms: termData.length, keyTerms: termData.map((t) => t.label), tip: tip
    };
  }

  /* ------------------------------------------------------------------------
     Từ vựng & SRS
     ------------------------------------------------------------------------ */
  function wkey(s) { return String(s || '').toLowerCase().trim(); }
  const WORDS = [];
  const WORDS_BY_SET = VOCAB.map((s, si) => s.words.map((w, wi) => {
    const item = { id: si + '_' + wi, set: si, idx: wi, en: w[0], vi: w[1], ex: w[2] || '', topic: s.topic };
    WORDS.push(item);
    return item;
  }));
  const WORD_BY_KEY = {};
  WORDS.forEach((w) => { WORD_BY_KEY[wkey(w.en)] = w; });
  const SRS_INT = { 1: 1, 2: 3, 3: 7, 4: 14, 5: 30 };

  function srsOf(en) { return state.srs[wkey(en)] || null; }
  function isDue(en) { const e = srsOf(en); return !!(e && e.due <= todayISO()); }
  function dueWords() { const t = todayISO(); return WORDS.filter((w) => { const e = state.srs[wkey(w.en)]; return e && e.due <= t; }); }
  function learnedCount() { return WORDS.filter((w) => !!state.srs[wkey(w.en)]).length; }
  function masteredCount() { return WORDS.filter((w) => { const e = state.srs[wkey(w.en)]; return e && e.box >= 4; }).length; }
  function markLearned(en) {
    const k = wkey(en); if (!k || state.srs[k]) return state.srs[k];
    const t = todayISO();
    state.srs[k] = { box: 1, due: addDays(t, 1), seen: 1, right: 0, wrong: 0, learnedAt: t, last: t };
    save();
    return state.srs[k];
  }
  function gradeWord(en, grade) {
    const k = wkey(en); const t = todayISO();
    const cur = state.srs[k] || { box: 1, due: t, seen: 0, right: 0, wrong: 0, learnedAt: t, last: t };
    let box = cur.box || 1;
    if (grade === 'again') { box = 1; cur.wrong = (cur.wrong || 0) + 1; cur.due = addDays(t, 1); }
    else if (grade === 'hard') { box = Math.max(1, box - 1); cur.right = (cur.right || 0) + 1; cur.due = addDays(t, 1); }
    else if (grade === 'good') { box = Math.min(5, box + 1); cur.right = (cur.right || 0) + 1; cur.due = addDays(t, SRS_INT[box]); }
    else { box = Math.min(5, box + 2); cur.right = (cur.right || 0) + 1; cur.due = addDays(t, SRS_INT[box]); }
    cur.box = box; cur.seen = (cur.seen || 0) + 1; cur.last = t;
    state.srs[k] = cur; save();
    return cur;
  }

  /* ------------------------------------------------------------------------
     Bản đồ nội dung theo ngày: [vocabSet, grammarId, listenScript, part6, part7, scenario, writing]
     vocabSet = -1 nghĩa là ngày ôn từ (SRS). listenScript: 1..16 (0 = không có).
     ------------------------------------------------------------------------ */
  const DAY_MAP = {
    1: [0, 0, 0, 0, 0, 2, 0],
    2: [1, 1, 10, 6, 0, 2, 0],
    3: [2, 2, 2, 3, 0, 10, 0],
    4: [4, 3, 4, 0, 7, 16, 0],
    5: [6, 4, 6, 0, 1, 14, 0],
    6: [-1, 0, 8, 0, 3, 0, 1],
    7: [7, 5, 1, 2, 0, 10, 0],
    8: [8, 6, 13, 5, 0, 8, 0],
    9: [9, 7, 3, 0, 2, 10, 0],
    10: [10, 8, 7, 0, 8, 21, 0],
    11: [11, 9, 2, 6, 0, 21, 0],
    12: [12, 10, 9, 0, 1, 16, 0],
    13: [-1, 0, 4, 0, 7, 0, 2],
    14: [13, 11, 5, 0, 6, 19, 0],
    15: [14, 12, 11, 1, 0, 7, 0],
    16: [15, 13, 14, 3, 0, 12, 0],
    17: [16, 14, 13, 0, 3, 8, 0],
    18: [17, 15, 8, 0, 7, 17, 0],
    19: [18, 16, 16, 2, 0, 22, 0],
    20: [-1, 0, 12, 0, 3, 0, 3],
    21: [19, 17, 15, 0, 4, 23, 0],
    22: [20, 18, 14, 3, 0, 7, 0],
    23: [21, 19, 10, 1, 0, 9, 0],
    24: [22, 20, 11, 0, 4, 2, 0],
    25: [23, 21, 16, 0, 9, 1, 0],
    26: [24, 22, 6, 5, 6, 0, 4],
    27: [-1, 0, 1, 0, 0, 20, 0],
    28: [1, 1, 1, 3, 0, 6, 0],
    29: [4, 3, 3, 0, 7, 16, 0],
    30: [12, 4, 9, 0, 1, 8, 0],
    31: [20, 10, 14, 0, 0, 11, 0],
    32: [3, 8, 5, 0, 0, 5, 0],
    33: [7, 7, 13, 2, 0, 10, 0],
    34: [-1, 0, 12, 0, 2, 0, 5],
    35: [25, 1, 2, 4, 0, 9, 0],
    36: [24, 4, 13, 0, 5, 12, 0],
    37: [21, 6, 10, 0, 6, 9, 0],
    38: [26, 7, 14, 0, 5, 3, 0],
    39: [29, 23, 1, 1, 0, 9, 0],
    40: [9, 15, 12, 4, 3, 0, 6],
    41: [-1, 0, 2, 0, 0, 12, 0],
    42: [23, 24, 16, 0, 1, 22, 0],
    43: [21, 24, 13, 5, 2, 9, 0],
    44: [9, 10, 12, 0, 4, 13, 0],
    45: [8, 6, 4, 0, 6, 13, 0],
    46: [20, 8, 14, 3, 10, 7, 0],
    47: [27, 20, 5, 0, 9, 15, 0],
    48: [-1, 0, 15, 0, 4, 0, 7],
    49: [26, 21, 1, 6, 0, 1, 0],
    50: [29, 16, 2, 0, 0, 4, 0],
    51: [3, 19, 14, 3, 0, 6, 0],
    52: [21, 18, 13, 1, 0, 8, 0],
    53: [21, 8, 10, 5, 2, 9, 8],
    54: [28, 20, 5, 0, 6, 20, 0],
    55: [-1, 0, 3, 0, 0, 19, 0],
    56: [3, 22, 10, 2, 0, 10, 0],
    57: [1, 3, 1, 0, 2, 7, 0],
    58: [15, 10, 14, 3, 0, 12, 0],
    59: [12, 20, 9, 0, 1, 12, 0],
    60: [6, 16, 5, 0, 5, 6, 0],
    61: [24, 1, 2, 0, 3, 5, 0],
    62: [-1, 0, 9, 0, 0, 0, 0],
    63: [25, 1, 10, 4, 0, 9, 0],
    64: [21, 23, 13, 3, 0, 0, 9],
    65: [23, 24, 16, 0, 1, 15, 0],
    66: [8, 24, 4, 0, 6, 13, 0],
    67: [27, 20, 5, 0, 9, 15, 0],
    68: [26, 8, 11, 0, 8, 3, 0],
    69: [-1, 0, 12, 0, 0, 0, 0],
    70: [7, 13, 13, 0, 5, 12, 0],
    71: [-1, 0, 6, 0, 4, 3, 0],
    72: [-1, 0, 7, 0, 8, 13, 0],
    73: [12, 2, 9, 2, 0, 8, 0],
    74: [22, 11, 11, 1, 4, 0, 11],
    75: [25, 5, 2, 6, 0, 5, 0],
    76: [-1, 0, 14, 0, 0, 0, 0],
    77: [26, 4, 14, 3, 10, 12, 0],
    78: [16, 16, 13, 5, 0, 15, 0],
    79: [8, 14, 3, 0, 2, 15, 0],
    80: [24, 13, 7, 0, 8, 9, 0],
    81: [28, 18, 5, 0, 6, 20, 10],
    82: [0, 21, 15, 0, 4, 1, 0],
    83: [-1, 0, 11, 0, 0, 0, 0],
    84: [-1, 20, 9, 0, 1, 20, 0],
    85: [-1, 1, 10, 0, 3, 2, 0],
    86: [-1, 16, 14, 4, 0, 15, 0],
    87: [-1, 24, 16, 0, 1, 7, 0],
    88: [-1, 8, 12, 0, 2, 24, 12],
    89: [-1, 21, 15, 0, 0, 1, 0],
    90: [-1, 22, 1, 0, 4, 24, 0]
  };
  const LISTEN_EXTRA = { 28: [2], 29: [4], 30: [10], 31: [11], 56: [11], 57: [6], 58: [9], 60: [6], 73: [10], 78: [16], 86: [9] };
  const P6_EXTRA = { 39: [2], 40: [6], 64: [5, 6] };
  const P7_EXTRA = { 42: [8], 43: [5], 44: [3], 45: [7], 46: [7], 65: [3, 4], 66: [7, 10], 70: [9], 77: [3], 79: [3], 80: [9], 84: [8], 90: [5] };
  const P5_COUNT = { 26: 10, 35: 8, 36: 8, 37: 8, 38: 8, 47: 10, 61: 10, 63: 10, 67: 10, 68: 8, 71: 8, 72: 8, 75: 10, 79: 10, 80: 10, 84: 8, 85: 6, 87: 6, 90: 10 };
  const P2_COUNT = { 3: 6, 32: 6, 33: 6, 56: 6, 61: 6, 73: 6, 78: 6, 86: 6, 90: 6 };
  const TAG_LABEL = {
    'word-form': 'Word forms', tense: 'Thì động từ', passive: 'Câu bị động', agreement: 'Hòa hợp S–V', relative: 'Mệnh đề quan hệ',
    preposition: 'Giới từ', conjunction: 'Liên từ & từ nối', conditional: 'Câu điều kiện', comparison: 'So sánh', noun: 'Danh từ & lượng từ',
    article: 'Mạo từ', pronoun: 'Đại từ', gerund: 'Gerund & Infinitive', participle: 'Phân từ', modal: 'Modal verbs', causative: 'Câu sai khiến',
    reported: 'Câu tường thuật', subjunctive: 'Giả định cách', 'word-choice': 'Từ dễ nhầm', phrasal: 'Cụm động từ', 'noun-clause': 'Mệnh đề danh ngữ', strategy: 'Chiến lược đọc'
  };

  /* ------------------------------------------------------------------------
     Bộ câu hỏi chuẩn hoá cho Runner
     ------------------------------------------------------------------------ */
  /* Trộn phương án theo seed cố định cho từng câu: phân bố đáp án A/B/C/D cân bằng hơn
     (dữ liệu gốc bị lệch mạnh về một vài vị trí), nhưng vẫn ổn định giữa các lần làm. */
  function hashStr(s) { let h = 2166136261; s = String(s || ''); for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
  /* Muối trộn riêng cho từng nhóm câu (tìm bằng bal_search để phân bố A/B/C/D gần cân bằng nhất
     trên toàn bộ ngân hàng câu hỏi hiện tại; vẫn cố định theo ref nên mỗi câu luôn ra cùng thứ tự). */
  const OPT_SALT = { p2: 3, p5: 868, gq: 372, ls: 15, p6: 26, p7: 83 };
  function balancedOpts(ref, opts, a) {
    const arr = (opts || []).slice();
    if (arr.length < 2) return { opts: arr, a: a };
    const key = String(ref).split(/[:\-]/)[0];
    const salt = OPT_SALT[key] != null ? OPT_SALT[key] : 17;
    const order = shuffled(arr.map((_, i) => i), (hashStr(ref) % 100000) + salt);
    return { opts: order.map((i) => arr[i]), a: order.indexOf(a) };
  }
  function qFromP2(q) {
    const o = balancedOpts('p2:' + q.id, q.opts, q.a);
    return {
      ref: q.id, src: 'Part 2', tag: 'part2', prompt: q.q, p2: true, opts: o.opts, a: o.a, e: q.e,
      audioSeq: [{ text: q.q, pitch: 0.95, pause: 450 }].concat(o.opts.map((t, i) => ({ text: LETTERS[i] + '. ' + t, pause: i < o.opts.length - 1 ? 360 : 120 })))
    };
  }
  function qFromP5(q) { const o = balancedOpts('p5:' + q.id, q.opts, q.a); return { ref: 'p5-' + q.id, src: 'Part 5', tag: q.tag, prompt: q.q, opts: o.opts, a: o.a, e: q.e }; }
  function qFromGrammar(g, i) { const q = g.quiz[i]; const o = balancedOpts('gq:' + g.id + ':' + i, q.opts, q.a); return { ref: 'gq-' + g.id + '-' + i, src: 'Ngữ pháp', tag: g.tag, prompt: q.q, opts: o.opts, a: o.a, e: q.e }; }
  function qsFromListening(l) {
    const seq = l.lines
      ? l.lines.map((ln) => ({ text: ln[1], voice: /^w/i.test(ln[0]) ? 'female' : 'male', pause: 420 }))
      : [{ text: l.text, voice: 'any', pause: 200 }];
    const transcript = l.lines ? l.lines.map((ln) => ({ spk: ln[0], text: ln[1] })) : [{ spk: '', text: l.text }];
    return l.questions.map((sq, i) => {
      const ref = 'ls-' + l.id + '-' + i;
      const o = balancedOpts(ref, sq.opts, sq.a);
      return {
        ref: ref, src: 'Part ' + l.part, tag: 'listening', prompt: sq.q, opts: o.opts, a: o.a, e: sq.e,
        audio: { seq: seq, transcript: transcript, title: l.title, scene: l.scene, group: l.id }, keyVocab: l.keyVocab
      };
    });
  }
  function qFromP6(p, b) {
    const ref = 'p6-' + p.id.replace(/^p6-/, '') + '-' + b.n;
    const o = balancedOpts(ref, b.opts, b.a);
    return { ref: ref, src: 'Part 6', tag: 'part6', prompt: 'Chọn đáp án đúng nhất cho chỗ trống (' + b.n + ').', opts: o.opts, a: o.a, e: b.e, context: [{ label: p.kind + ' · ' + p.title, text: p.text, blank: b.n }] };
  }
  function qFromP7(p, i) {
    const sq = p.questions[i];
    const ref = 'p7-' + p.id.replace(/^p7-/, '') + '-' + i;
    const o = balancedOpts(ref, sq.opts, sq.a);
    const docs = p.docs.map((d, di) => ({ label: d.label || (p.docs.length > 1 ? 'Tài liệu ' + (di + 1) : p.kind), text: d.text }));
    return { ref: ref, src: 'Part 7', tag: 'part7', prompt: sq.q, opts: o.opts, a: o.a, e: sq.e, context: docs };
  }
  function qFromVocabWord(si, wi, dir) {
    const w = WORDS_BY_SET[si][wi];
    const others = shuffled(WORDS.filter((x) => !(x.set === si && x.idx === wi)), si * 97 + wi * 13 + dir + 5);
    const seen = new Set([dir === 0 ? w.vi : w.en]); const distr = [];
    for (let i = 0; i < others.length && distr.length < 3; i++) { const t = dir === 0 ? others[i].vi : others[i].en; if (!seen.has(t)) { seen.add(t); distr.push(t); } }
    const prompt = dir === 0 ? 'Từ "' + w.en + '" có nghĩa là gì?' : 'Từ nào có nghĩa là "' + w.vi + '"?';
    const arr = shuffled([{ t: dir === 0 ? w.vi : w.en, ok: true }].concat(distr.map((t) => ({ t: t, ok: false }))), si * 31 + wi + dir + 1);
    return { ref: 'vq-' + si + '-' + wi + '-' + dir, src: 'Từ vựng', tag: 'vocab', prompt: prompt, opts: arr.map((x) => x.t), a: arr.findIndex((x) => x.ok), e: w.en + ' = ' + w.vi + '. Ví dụ: ' + w.ex };
  }

  /* ------------------------------------------------------------------------
     Chọn câu hỏi theo ngày & các bài kiểm tra
     ------------------------------------------------------------------------ */
  function pickP2(seed, n) { return shuffled(P2, seed * 17 + 3).slice(0, Math.min(n, P2.length)); }
  function pickP5(seed, gid, n) {
    const g = gid ? GRAMMAR[gid - 1] : null;
    let tags = [];
    if (g) {
      if (g.tag === 'strategy') tags = gid === 23 ? ['conjunction', 'preposition', 'word-choice', 'pronoun'] : ['word-choice', 'preposition', 'conjunction', 'relative', 'noun-clause'];
      else tags = [g.tag];
    }
    const pool = []; const used = {};
    tags.forEach((t) => shuffled(P5.filter((q) => q.tag === t), seed + t.length).forEach((q) => { if (!used[q.id]) { used[q.id] = true; pool.push(q); } }));
    const rest = shuffled(P5.filter((q) => !used[q.id]), seed * 31 + 11);
    while (pool.length < n && rest.length) pool.push(rest.shift());
    return pool.slice(0, n);
  }
  function listenScriptsFor(d) { const row = DAY_MAP[d] || []; return [row[2]].concat(LISTEN_EXTRA[d] || []).filter(Boolean); }
  function p6ListFor(d) { const row = DAY_MAP[d] || []; return [row[3]].concat(P6_EXTRA[d] || []).filter(Boolean); }
  function p7ListFor(d) { const row = DAY_MAP[d] || []; return [row[4]].concat(P7_EXTRA[d] || []).filter(Boolean); }
  function buildDayListening(d) {
    const qs = pickP2(d * 5 + 1, P2_COUNT[d] || 4).map(qFromP2);
    const scripts = listenScriptsFor(d);
    scripts.forEach((s) => { qsFromListening(LISTEN[s - 1]).forEach((q) => qs.push(q)); });
    return { qs: qs, scripts: scripts, p2n: P2_COUNT[d] || 4 };
  }
  function buildDayReading(d) {
    const row = DAY_MAP[d] || [];
    const qs = pickP5(d, row[1], P5_COUNT[d] || 4).map(qFromP5);
    const p6s = p6ListFor(d), p7s = p7ListFor(d);
    p6s.forEach((i) => { const p = P6[i - 1]; if (p) p.blanks.forEach((b) => qs.push(qFromP6(p, b))); });
    p7s.forEach((i) => { const p = P7[i - 1]; if (p) p.questions.forEach((_, qi) => qs.push(qFromP7(p, qi))); });
    return { qs: qs, p5Count: Math.min(P5_COUNT[d] || 4, P5.length), p6s: p6s, p7s: p7s };
  }
  function buildDiagnostic() {
    const qs = [];
    ['g1', 'g9', 'g11', 'g16', 'g19', 'g25', 'g29', 'g33'].forEach((id) => { const q = P5.find((x) => x.id === id); if (q) qs.push(qFromP5(q)); });
    [1, 5, 12, 15, 19].forEach((n) => { const q = P2.find((x) => x.id === 'p2-' + n); if (q) qs.push(qFromP2(q)); });
    P6[0].blanks.slice(0, 4).forEach((b) => qs.push(qFromP6(P6[0], b)));
    P7[0].questions.slice(0, 3).forEach((_, i) => qs.push(qFromP7(P7[0], i)));
    return qs;
  }
  function buildMini(day) {
    const d = Number(day) || 0;
    if (d === 34) {
      const qs = pickP2(340, 6).map(qFromP2);
      qsFromListening(LISTEN[0]).forEach((q) => qs.push(q));
      qsFromListening(LISTEN[12]).forEach((q) => qs.push(q));
      pickP5(34, 2, 2).forEach((q) => qs.push(qFromP5(q)));
      return qs;
    }
    if (d === 48) {
      const qs = pickP5(48, 20, 4).map(qFromP5);
      [P6[1], P6[4]].forEach((p) => p.blanks.slice(0, 2).forEach((b) => qs.push(qFromP6(p, b))));
      [P7[2], P7[4]].forEach((p) => p.questions.slice(0, 2).forEach((_, i) => qs.push(qFromP7(p, i))));
      return qs;
    }
    const seed = d || (new Date().getDate() + 7);
    const qs = pickP2(seed * 3 + 2, 3).map(qFromP2);
    qsFromListening(LISTEN[(seed * 5) % 8 + 8]).forEach((q) => qs.push(q));
    pickP5(seed, 0, 4).forEach((q) => qs.push(qFromP5(q)));
    const p6 = P6[seed % P6.length];
    p6.blanks.slice(0, 3).forEach((b) => qs.push(qFromP6(p6, b)));
    return qs;
  }
  function buildMilestone(day) {
    const d = Number(day) || 27;
    const cfgs = { 27: { scripts: [1, 9], seed: 271 }, 41: { scripts: [5, 13], seed: 411 }, 55: { scripts: [3, 14], seed: 551 } };
    const cfg = cfgs[d] || { scripts: [1, 9], seed: d };
    const qs = pickP2(cfg.seed, 5).map(qFromP2);
    cfg.scripts.forEach((s) => { qsFromListening(LISTEN[s - 1]).forEach((q) => qs.push(q)); });
    pickP5(cfg.seed + 5, 0, 6).forEach((q) => qs.push(qFromP5(q)));
    const p6 = P6[(d + 1) % P6.length];
    p6.blanks.forEach((b) => qs.push(qFromP6(p6, b)));
    const p7 = P7[d % P7.length];
    qs.push(qFromP7(p7, 0));
    return qs;
  }
  function buildFinal() {
    const qs = pickP2(901, 3).map(qFromP2);
    pickP5(90, 0, 4).forEach((q) => qs.push(qFromP5(q)));
    P6[0].blanks.forEach((b) => qs.push(qFromP6(P6[0], b)));
    P7[5].questions.slice(0, 4).forEach((_, i) => qs.push(qFromP7(P7[5], i)));
    return qs;
  }
  function buildMock() {
    const qs = pickP2(2027, 6).map(qFromP2);
    [LISTEN[0], LISTEN[13]].forEach((l) => { qsFromListening(l).forEach((q) => qs.push(q)); });
    pickP5(2027, 0, 8).forEach((q) => qs.push(qFromP5(q)));
    P6[2].blanks.forEach((b) => qs.push(qFromP6(P6[2], b)));
    [P7[5], P7[3]].forEach((p) => p.questions.forEach((_, i) => qs.push(qFromP7(p, i))));
    return qs;
  }
  function buildVocabQuiz(setArg) {
    if (setArg === 'due') {
      const due = dueWords();
      const pool = due.length ? due : shuffled(WORDS, (Date.now() % 9000) + 1).slice(0, 10);
      return pool.slice(0, 10).map((w) => qFromVocabWord(w.set, w.idx, (w.set + w.idx) % 2));
    }
    const si = Math.max(0, Math.min(VOCAB.length - 1, Number(setArg) || 0));
    return WORDS_BY_SET[si].map((w) => qFromVocabWord(si, w.idx, (si + w.idx) % 2));
  }
  function buildErrorsReview() {
    const qs = []; const seen = {};
    state.errors.filter((e) => !e.resolved).slice(0, 20).forEach((e) => {
      if (seen[e.ref]) return; seen[e.ref] = true;
      const q = questionByRef(e.ref); if (q) qs.push(q);
    });
    return qs;
  }
  function questionByRef(ref) {
    if (!ref) return null;
    let m;
    if ((m = /^p2-(\d+)$/.exec(ref))) { const q = P2.find((x) => x.id === ref); return q ? qFromP2(q) : null; }
    if ((m = /^p5-(g\d+)$/.exec(ref))) { const q = P5.find((x) => x.id === m[1]); return q ? qFromP5(q) : null; }
    if ((m = /^gq-(\d+)-(\d+)$/.exec(ref))) { const g = GRAMMAR[Number(m[1]) - 1]; return g && g.quiz[Number(m[2])] ? qFromGrammar(g, Number(m[2])) : null; }
    if ((m = /^ls-(l\d+)-(\d+)$/.exec(ref))) { const l = LISTEN.find((x) => x.id === m[1]); if (!l) return null; return qsFromListening(l)[Number(m[2])] || null; }
    if ((m = /^p6-(\d+)-(\d+)$/.exec(ref))) { const p = P6[Number(m[1]) - 1]; const b = p && p.blanks.find((x) => x.n === Number(m[2])); return b ? qFromP6(p, b) : null; }
    if ((m = /^p7-(\d+)-(\d+)$/.exec(ref))) { const p = P7[Number(m[1]) - 1]; return p && p.questions[Number(m[2])] ? qFromP7(p, Number(m[2])) : null; }
    if ((m = /^vq-(\d+)-(\d+)-(\d+)$/.exec(ref))) { const si = Number(m[1]), wi = Number(m[2]); return WORDS_BY_SET[si] && WORDS_BY_SET[si][wi] ? qFromVocabWord(si, wi, Number(m[3])) : null; }
    return null;
  }

  /* ------------------------------------------------------------------------
     Nhiệm vụ từng ngày
     ------------------------------------------------------------------------ */
  function buildDay(d) {
    d = Math.max(1, Math.min(90, Number(d) || 1));
    const meta = PLAN.days[d - 1] || { d: d, type: 'lesson', topic: 'Ngày ' + d, focus: '' };
    const row = DAY_MAP[d] || [-1, 0, 1, 0, 0, 1, 0];
    const v = row[0], g = row[1], l = row[2], p6 = row[3], p7 = row[4], sc = row[5], wr = row[6];
    const week = weekOf(d);
    const tasks = [];
    const add = (key, icon, title, desc, mins, route, opts) => { tasks.push(Object.assign({ key: key, icon: icon, title: title, desc: desc, mins: mins, route: route || null, manual: false }, opts || {})); };
    const r = (base, key) => base + (base.indexOf('?') >= 0 ? '&' : '?') + 'day=' + d + '&task=' + key;
    const type = meta.type;
    const script = (n) => LISTEN[n - 1];
    const writingTask = (id) => r('#/write/' + id, 'comm');
    const speakTask = (id) => r('#/speak/' + id, 'comm');

    if (type === 'diagnostic') {
      add('test', '🎯', 'Kiểm tra đầu vào · 20 câu', 'Làm bài chẩn đoán 25 phút để biết điểm mạnh, điểm yếu hiện tại', 20, r('#/run/test/diagnostic/1', 'test'));
      add('vocab', '📚', 'Từ vựng: ' + VOCAB[0].topic, '10 từ đầu tiên làm quen với phương pháp SRS', 10, r('#/vocab/learn/0', 'vocab'));
      add('comm', '🗣️', 'Giao tiếp: ' + SCEN[1].title, 'Nghe mẫu và ghi âm 45–60 giây', 10, speakTask(2));
      add('plan', '📝', 'Đặt mục tiêu 800+ & cam kết 22:00', 'Ghi mục tiêu, lý do học và phần thưởng cho bản thân', 5, null, { manual: true });
      add('passive', '🎧', 'Nghe thụ động 10 phút', 'BBC / VOA lúc làm việc — không cần hiểu hết', 10, null, { manual: true });
      return { meta: meta, phase: phaseOf(d), week: week, tasks: tasks, row: row };
    }

    if (type === 'review') {
      const lw = l ? script(l) : null;
      add('vocab', '🔁', 'Ôn từ vựng tuần (SRS)', 'Ôn các từ đến hạn hôm nay — ưu tiên từ hay quên', 10, r('#/vocab/review', 'vocab'));
      add('test', '📝', 'Mini test ' + (d === 34 ? 'nghe ' : d === 48 ? 'đọc ' : '') + '12 câu', 'Trắc nghiệm tổng hợp có giải thích ngay', 20, r('#/run/test/mini/' + d, 'test'));
      add('errors', '📓', 'Đọc lại sổ lỗi tuần', 'Xem lại lỗi sai và đánh dấu những câu đã nắm', 10, r('#/errors', 'errors'));
      if (lw) add('listening', '🎧', 'Nghe nhẹ: ' + lw.title, 'Part ' + lw.part + ' · ' + lw.scene + ' · ' + lw.questions.length + ' câu hỏi', 15, r('#/run/listen-dialog/' + l, 'listening'));
      if (wr) add('comm', '✍️', 'Viết: ' + WRITING[wr - 1].title, 'Thử thách viết tuần ' + week.n + ' · ' + WRITING[wr - 1].minWords + '+ từ', 15, writingTask(wr));
      else if (sc) add('comm', '🗣️', 'Nói: ' + SCEN[sc - 1].title, 'Luyện nói theo tình huống thực tế', 15, speakTask(sc));
      return { meta: meta, phase: phaseOf(d), week: week, tasks: tasks, row: row };
    }

    if (type === 'milestone') {
      const ms = PLAN.milestones.find((m) => m.day === d) || {};
      const lw = l ? script(l) : null;
      add('test', '🏁', 'Thi thử rút gọn 20 câu · 25 phút', 'Làm bài thi thử trong app' + (ms.target ? ' — mục tiêu ' + ms.target + '+' : ''), 30, r('#/run/test/milestone/' + d, 'test'));
      add('vocab', '🔁', 'Ôn từ đến hạn (SRS)', 'Củng cố từ vựng trước khi thi thử', 10, r('#/vocab/review', 'vocab'));
      add('errors', '📓', 'Chữa lỗi sai sau thi thử', 'Ghi các câu sai vào sổ lỗi và xem giải thích', 15, r('#/errors', 'errors'));
      if (lw) add('listening', '🎧', 'Nghe lại 1 bài Part ' + lw.part + ': ' + lw.title, 'Giữ tai và học thêm cụm từ từ bài nghe', 10, r('#/run/listen-dialog/' + l, 'listening'));
      if (sc) add('comm', '🗣️', 'Giao tiếp: ' + SCEN[sc - 1].title, 'Thực hành nói theo tình huống thực tế', 15, speakTask(sc));
      else if (wr) add('comm', '✍️', 'Viết: ' + WRITING[wr - 1].title, 'Thực hành viết thực tế', 15, writingTask(wr));
      return { meta: meta, phase: phaseOf(d), week: week, tasks: tasks, row: row };
    }

    if (type === 'mock') {
      const lw = l ? script(l) : null;
      add('mock', '⏱️', 'Thi thử full L&R 120 phút', 'Làm đề ETS full bên ngoài đúng giờ, sau đó nhập điểm vào app', 120, r('#/mock', 'mock'));
      add('errors', '📓', 'Chữa lỗi sau thi thử', 'Phân loại lỗi sai và ghi vào sổ lỗi', 20, r('#/errors', 'errors'));
      add('vocab', '🔁', 'Ôn từ đến hạn (SRS)', 'Giữ nhịp từ vựng nhẹ nhàng', 10, r('#/vocab/review', 'vocab'));
      if (lw) add('listening', '🎧', 'Nghe nhẹ: ' + lw.title, 'Không áp lực — chỉ giữ tai', 10, r('#/run/listen-dialog/' + l, 'listening'));
      add('passive', '🎧', 'Nghe thụ động 15 phút', 'BBC / VOA lúc làm việc hoặc đi lại', 15, null, { manual: true });
      return { meta: meta, phase: phaseOf(d), week: week, tasks: tasks, row: row };
    }

    if (type === 'final') {
      add('vocab', '🔁', 'Ôn từ đến hạn (SRS)', 'Chốt lại những từ hay quên', 10, r('#/vocab/review', 'vocab'));
      add('errors', '📓', 'Đọc lại sổ lỗi', 'Những bài học quan trọng nhất của bạn', 10, r('#/errors', 'errors'));
      add('test', '🎓', 'Bài tổng kết 15 câu', 'Kiểm tra nhẹ nhàng cuối hành trình', 15, r('#/run/test/final/90', 'test'));
      add('comm', '✍️', 'Viết cam kết & kế hoạch sau khóa', 'Nhìn lại 90 ngày và đặt mục tiêu tiếp theo (viết vào sổ tay hoặc ghi chú điện thoại)', 10, null, { manual: true });
      add('plan', '🎉', 'Tự thưởng cho bản thân!', 'Bạn đã hoàn thành 90 ngày học đều đặn', 5, null, { manual: true });
      return { meta: meta, phase: phaseOf(d), week: week, tasks: tasks, row: row };
    }

    /* Ngày học thường (lesson) */
    if (v >= 0 && VOCAB[v]) {
      add('vocab', '📚', 'Từ vựng: ' + VOCAB[v].topic, '10 từ/cụm từ mới theo chủ đề', 10, r('#/vocab/learn/' + v, 'vocab'));
    } else if (d === 85) {
      add('vocab', '🔁', 'Ôn nhanh 300 từ & cụm dễ sai', 'Xem lại các bộ từ, ưu tiên từ hay quên', 10, r('#/vocab', 'vocab'));
    } else {
      add('vocab', '🔁', 'Ôn từ đến hạn (SRS)', 'Các từ đến hạn hôm nay', 10, r('#/vocab/review', 'vocab'));
    }
    if (g && GRAMMAR[g - 1]) {
      add('grammar', '🧠', 'Ngữ pháp: ' + GRAMMAR[g - 1].title, GRAMMAR[g - 1].goal, 15, r('#/grammar/' + g, 'grammar'));
    }
    const scripts = listenScriptsFor(d);
    if (scripts.length) {
      const p2n = P2_COUNT[d] || 4;
      const ltitle = scripts.map((s) => script(s).title).join(' + ');
      const ldesc = p2n + ' câu Part 2 · ' + scripts.map((s) => 'Part ' + script(s).part + ': ' + script(s).title).join(' + ');
      add('listening', '🎧', 'Nghe: ' + ltitle, ldesc, 20, r('#/run/listen-day/' + d, 'listening'));
    }
    const p5n = P5_COUNT[d] || 4;
    const p6s = p6ListFor(d), p7s = p7ListFor(d);
    let rtitle = 'Part 5 · ' + ((GRAMMAR[g - 1] && TAG_LABEL[GRAMMAR[g - 1].tag]) || 'luyện tập');
    if (p7s.length) rtitle = P7[p7s[0] - 1].title.replace(/^[^:]+:\s*/, '');
    else if (p6s.length) rtitle = P6[p6s[0] - 1].title.replace(/^[^:]+:\s*/, '');
    const rdesc = p5n + ' câu Part 5' + (p6s.length ? ' · ' + p6s.length + ' đoạn Part 6' : '') + (p7s.length ? ' · ' + p7s.length + ' bài Part 7' : '');
    add('reading', '📖', 'Đọc: ' + rtitle, rdesc, 20, r('#/run/read-day/' + d, 'reading'));
    if (wr && WRITING[wr - 1]) {
      add('comm', '✍️', 'Viết: ' + WRITING[wr - 1].title, WRITING[wr - 1].type + ' · ' + WRITING[wr - 1].minWords + '+ từ · thực hành viết thực tế', 15, writingTask(wr));
    } else if (sc && SCEN[sc - 1]) {
      add('comm', '🗣️', 'Giao tiếp: ' + SCEN[sc - 1].title, SCEN[sc - 1].context, 15, speakTask(sc));
    }
    return { meta: meta, phase: phaseOf(d), week: week, tasks: tasks, row: row };
  }

  /* ------------------------------------------------------------------------
     Đánh dấu hoàn thành, sổ lỗi, kỹ năng
     ------------------------------------------------------------------------ */
  function markTask(d, key, opts) {
    opts = opts || {};
    d = Number(d); if (!d || d < 1 || d > 90 || !key) return;
    const ds = dayState(d);
    ds.tasks[key] = true;
    const tasks = buildDay(d).tasks;
    const allDone = tasks.every((t) => ds.tasks[t.key]);
    if (allDone && !ds.done) {
      ds.done = true; ds.doneAt = new Date().toISOString();
      save();
      const type = PLAN.days[d - 1].type;
      celebrate(type === 'milestone' || type === 'mock' || type === 'final' || d === 90 || d % 10 === 0);
      toast('🎉 Hoàn thành Ngày ' + d + '! Tuyệt vời, nhớ nghỉ ngơi nhé.', 'ok');
      return;
    }
    save();
    if (opts.silent) return;
    if (opts.fromRun) { toast('✅ Đã ghi nhận vào Ngày ' + d, 'ok'); return; }
    const t = tasks.find((x) => x.key === key);
    toast('✅ Đã xong: ' + (t ? t.title : key), 'ok');
  }
  function toggleTask(d, key) {
    d = Number(d);
    if (taskDone(d, key)) {
      const ds = dayState(d); delete ds.tasks[key]; save(); toast('Đã bỏ đánh dấu');
      renderRoute({ keepScroll: true });
    } else {
      markTask(d, key);
      renderRoute({ keepScroll: true });
    }
  }
  function completeDay(d) {
    d = Number(d);
    const ds = dayState(d); if (ds.done) return;
    const tasks = buildDay(d).tasks;
    const missing = tasks.filter((t) => !ds.tasks[t.key]);
    if (missing.length && !window.confirm('Bạn còn ' + missing.length + ' hoạt động chưa đánh dấu xong. Nếu hôm nay bạn đã học tối thiểu 25 phút, hãy xác nhận hoàn thành ngày. Tiếp tục?')) return;
    ds.done = true; ds.doneAt = new Date().toISOString(); save();
    celebrate(true); toast('🎉 Hoàn thành Ngày ' + d + '!', 'ok');
    renderRoute({ keepScroll: true });
  }
  function uncompleteDay(d) {
    d = Number(d); const ds = dayState(d); if (!ds.done) return;
    ds.done = false; save(); toast('Đã bỏ đánh dấu hoàn thành ngày ' + d);
    renderRoute({ keepScroll: true });
  }
  function addError(q, chosen) {
    if (!q || !q.ref) return;
    const at = new Date().toISOString();
    const ex = state.errors.find((e) => e.ref === q.ref && !e.resolved);
    if (ex) { ex.at = at; ex.chosen = chosen; ex.times = (ex.times || 1) + 1; }
    else {
      state.errors.unshift({ id: 'e' + Date.now() + Math.random().toString(36).slice(2, 6), ref: q.ref, src: q.src, tag: q.tag || '', prompt: q.prompt, opts: q.opts, a: q.a, chosen: chosen, e: q.e, at: at, resolved: false, times: 1 });
      if (state.errors.length > 150) state.errors.length = 150;
    }
    save();
  }
  function resolveErrorRef(ref) {
    let changed = false;
    state.errors.forEach((e) => { if (e.ref === ref && !e.resolved) { e.resolved = true; e.resolvedAt = new Date().toISOString(); changed = true; } });
    if (changed) save();
  }
  function recordSkill(q, ok) {
    const k = q.src || 'Khác';
    const s = state.skills[k] || (state.skills[k] = { right: 0, total: 0 });
    s.total++; if (ok) s.right++;
  }
  function resultChip(storeKey) {
    const r = state.results[storeKey]; if (!r) return '';
    const pct = r.total ? Math.round(r.score / r.total * 100) : 0;
    return '<span class="pill pill-xs ' + (pct >= 80 ? 'pill-green' : pct >= 60 ? 'pill-amber' : 'pill-rose') + '">' + r.score + '/' + r.total + '</span>';
  }

  /* ------------------------------------------------------------------------
     Giao diện dùng chung: topbar, bottom nav, vòng tiến độ
     ------------------------------------------------------------------------ */
  const TABS = [
    { id: 'today', label: 'Hôm nay', hash: '#/today', icon: ICON.home },
    { id: 'roadmap', label: 'Lộ trình', hash: '#/roadmap', icon: ICON.map },
    { id: 'practice', label: 'Luyện tập', hash: '#/practice', icon: ICON.play },
    { id: 'vocab', label: 'Từ vựng', hash: '#/vocab', icon: ICON.cards },
    { id: 'more', label: 'Thêm', hash: '#/more', icon: ICON.grid }
  ];
  function tabFor(seg) {
    if (seg === 'today' || seg === 'day') return 'today';
    if (seg === 'roadmap') return 'roadmap';
    if (seg === 'practice' || seg === 'grammar' || seg === 'run') return 'practice';
    if (seg === 'vocab') return 'vocab';
    return 'more';
  }
  function renderNav(active) {
    const el = $('#bottomNav'); if (!el) return;
    el.innerHTML = '<div class="bn-in">' + TABS.map((t) =>
      '<a class="bn-item' + (t.id === active ? ' active' : '') + '" href="' + t.hash + '"' + (t.id === active ? ' aria-current="page"' : '') + '>' +
      '<span class="bn-ico">' + t.icon + '</span><span class="bn-lbl">' + t.label + '</span></a>').join('') + '</div>';
  }
  function renderTopbar(top) {
    const el = $('#topbar'); if (!el) return;
    top = top || {};
    const streak = calcStreak();
    const d = currentDay();
    const streakPill = streak > 0 ? '<span class="pill pill-flame" title="Chuỗi ngày học liên tiếp">' + ICON.flame + ' ' + streak + '</span>' : '';
    if (top.back) {
      el.innerHTML = '<div class="tb-in"><button class="icon-btn" data-back="' + esc(top.back) + '" aria-label="Quay lại">' + ICON.back + '</button>' +
        '<div class="tb-title">' + esc(top.title || '') + '</div><div class="tb-right">' + streakPill + '</div></div>';
    } else {
      el.innerHTML = '<div class="tb-in"><a class="brand" href="#/today" aria-label="TOEIC 90"><span class="brand-mark">90</span><span class="brand-name">TOEIC <b>90</b></span></a>' +
        '<div class="tb-right">' + streakPill + '<span class="pill pill-indigo">Ngày ' + d + '/90</span></div></div>';
    }
  }
  function go(hash) {
    if (!hash) return;
    if (location.hash === hash) { renderRoute(); return; }
    location.hash = hash;
  }
  function ring(pct, opts) {
    opts = opts || {};
    const size = opts.size || 64, sw = opts.sw || 7, r = (size - sw) / 2, c = 2 * Math.PI * r;
    pct = Math.max(0, Math.min(100, Number(pct) || 0));
    const fs = opts.fs || Math.round(size * 0.27);
    return '<svg class="ring" width="' + size + '" height="' + size + '" viewBox="0 0 ' + size + ' ' + size + '" aria-hidden="true">' +
      '<circle cx="' + size / 2 + '" cy="' + size / 2 + '" r="' + r + '" fill="none" stroke="' + (opts.track || 'rgba(255,255,255,.25)') + '" stroke-width="' + sw + '"/>' +
      '<circle cx="' + size / 2 + '" cy="' + size / 2 + '" r="' + r + '" fill="none" stroke="' + (opts.color || '#fff') + '" stroke-width="' + sw + '" stroke-linecap="round" stroke-dasharray="' + c.toFixed(1) + '" stroke-dashoffset="' + (c * (1 - pct / 100)).toFixed(1) + '" transform="rotate(-90 ' + size / 2 + ' ' + size / 2 + ')"/>' +
      '<text x="50%" y="50%" text-anchor="middle" dy=".36em" fill="' + (opts.txt || '#fff') + '" font-size="' + fs + '" font-weight="800" font-family="inherit">' + (opts.label || (Math.round(pct) + '%')) + '</text></svg>';
  }
  function greeting() {
    const h = new Date().getHours();
    if (h < 11) return 'Chào buổi sáng';
    if (h < 14) return 'Chào buổi trưa';
    if (h < 18) return 'Chào buổi chiều';
    return 'Chào buổi tối';
  }
  function dayProgress(d) {
    const tasks = buildDay(d).tasks;
    const ds = state.days[d];
    const done = tasks.filter((t) => ds && ds.tasks && ds.tasks[t.key]).length;
    return { done: done, total: tasks.length, pct: tasks.length ? Math.round(done / tasks.length * 100) : 0 };
  }
  function totalDaysDone() { let n = 0; for (let d = 1; d <= 90; d++) if (state.days[d] && state.days[d].done) n++; return n; }
  function totalTasksDone() { let n = 0; for (let d = 1; d <= 90; d++) { const ds = state.days[d]; if (!ds || !ds.tasks) continue; Object.keys(ds.tasks).forEach((k) => { if (ds.tasks[k]) n++; }); } return n; }
  function totalMinutes() {
    let m = 0;
    for (let d = 1; d <= 90; d++) {
      const ds = state.days[d]; if (!ds || !ds.tasks) continue;
      buildDay(d).tasks.forEach((t) => { if (ds.tasks[t.key]) m += t.mins || 0; });
    }
    return m;
  }
  function dueTodayCount() { return dueWords().length; }
  function openErrorsCount() { return state.errors.filter((e) => !e.resolved).length; }

  /* ------------------------------------------------------------------------
     Danh sách nhiệm vụ (timeline) dùng ở Hôm nay & chi tiết ngày
     ------------------------------------------------------------------------ */
  function taskChip(d, key, dayObj) {
    const meta = dayObj.meta, type = meta.type, row = dayObj.row;
    if (key === 'grammar' && row[1]) return resultChip('grammar-' + row[1]);
    if (key === 'listening' && type === 'lesson') return resultChip('listen-day-' + d);
    if (key === 'reading' && type === 'lesson') return resultChip('read-day-' + d);
    if (key === 'test') {
      if (type === 'diagnostic') return resultChip('test-diagnostic');
      if (type === 'review') return resultChip('test-mini-' + d);
      if (type === 'milestone') return resultChip('test-milestone-' + d);
      if (type === 'final') return resultChip('test-final-90');
    }
    if (key === 'mock' && state.mocks.length) {
      const last = state.mocks[state.mocks.length - 1];
      return '<span class="pill pill-xs pill-violet">Gần nhất ' + last.total + '</span>';
    }
    if (key === 'errors') {
      const n = openErrorsCount();
      return n ? '<span class="pill pill-xs pill-rose">' + n + ' lỗi chưa nắm</span>' : '';
    }
    return '';
  }
  function taskListHTML(d, dayObj) {
    const ds = state.days[d];
    return '<ul class="timeline">' + dayObj.tasks.map((t, i) => {
      const done = !!(ds && ds.tasks && ds.tasks[t.key]);
      const chip = taskChip(d, t.key, dayObj);
      const bodyAttr = t.route ? ' data-go="' + esc(t.route) + '" role="button" tabindex="0"' : ' data-act="toggle-task" data-day="' + d + '" data-key="' + t.key + '" role="button" tabindex="0"';
      return '<li class="tl-item' + (done ? ' done' : '') + '">' +
        '<button class="tl-check" data-act="toggle-task" data-day="' + d + '" data-key="' + t.key + '" aria-label="' + (done ? 'Bỏ đánh dấu' : 'Đánh dấu hoàn thành') + '" aria-pressed="' + (done ? 'true' : 'false') + '">' + (done ? ICON.check : '<span class="tl-num">' + (i + 1) + '</span>') + '</button>' +
        '<div class="tl-body"' + bodyAttr + '>' +
        '<div class="tl-ico">' + t.icon + '</div>' +
        '<div class="tl-main"><div class="tl-title">' + esc(t.title) + '</div><div class="tl-desc">' + esc(t.desc) + '</div>' +
        '<div class="tl-meta"><span class="tl-min">' + ICON.clock + ' ' + t.mins + ' phút</span>' + chip + (t.manual && !t.route ? '<span class="pill pill-xs pill-slate">Tự đánh dấu</span>' : '') + '</div></div>' +
        '<div class="tl-go">' + ICON.chev + '</div></div></li>';
    }).join('') + '</ul>';
  }
  function bindTaskToggles(root, d) {
    $$('[data-act="toggle-task"]', root).forEach((el) => {
      el.addEventListener('click', (e) => {
        e.preventDefault(); e.stopPropagation();
        const dd = Number(el.getAttribute('data-day') || d), key = el.getAttribute('data-key');
        toggleTask(dd, key);
      });
    });
    $$('.tl-body[data-go]', root).forEach((el) => {
      el.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(el.getAttribute('data-go')); } });
    });
  }

  /* ------------------------------------------------------------------------
     VIEW: Hôm nay
     ------------------------------------------------------------------------ */
  function viewToday() {
    const d = currentDay();
    const dayObj = buildDay(d);
    const meta = dayObj.meta, phase = dayObj.phase;
    const prog = dayProgress(d);
    const ds = state.days[d] || {};
    const isDone = !!ds.done;
    const today = todayISO();
    const exam = state.settings.examDate || EXAM;
    const left = daysBetween(today, exam);
    const leftTxt = left > 0 ? 'Còn <b>' + left + '</b> ngày tới ngày thi' : left === 0 ? 'Hôm nay là ngày thi! Chúc bạn bình tĩnh & tự tin!' : 'Ngày thi đã qua — bạn đã làm rất tốt!';
    const quote = QUOTES[(d - 1) % Math.max(1, QUOTES.length)] || ['Mỗi ngày một chút, ba tháng sau bạn sẽ ngạc nhiên vì mình đã đi xa đến đâu.', ''];
    const totalMin = dayObj.tasks.reduce((a, t) => a + t.mins, 0);
    const due = dueTodayCount();
    const errN = openErrorsCount();
    const qp = Math.round(prog.pct);
    const nextD = Math.min(90, d + 1);
    const html =
      '<section class="hero">' +
        '<div class="hero-top"><div class="hero-left">' +
          '<div class="hero-date">' + greeting() + ' 👋 · ' + weekdayOf(today) + ', ' + fmtVN(today) + '</div>' +
          '<h1 class="hero-title">' + esc(meta.topic) + '</h1>' +
          '<div class="hero-focus">' + esc(meta.focus || '') + '</div>' +
        '</div>' +
        '<div class="hero-ring">' + ring(qp, { size: 78, sw: 8, label: qp + '%' }) + '<div class="hero-ring-lbl">' + prog.done + '/' + prog.total + ' mục</div></div>' +
        '</div>' +
        '<div class="hero-chips"><span class="hero-chip">' + phase.icon + ' ' + esc(phase.name) + '</span><span class="hero-chip">Ngày ' + d + '/90</span><span class="hero-chip">Tuần ' + dayObj.week.n + '</span></div>' +
        '<div class="hero-stats">' +
          '<div class="hstat"><div class="hstat-ico">' + ICON.flame + '</div><div><b>' + calcStreak() + ' ngày</b><span>Chuỗi hiện tại</span></div></div>' +
          '<div class="hstat"><div class="hstat-ico">' + ICON.check + '</div><div><b>' + totalDaysDone() + '/90</b><span>Ngày đã hoàn thành</span></div></div>' +
          '<div class="hstat"><div class="hstat-ico">' + ICON.clock + '</div><div><b>' + (left >= 0 ? left : 0) + ' ngày</b><span>Tới ngày thi</span></div></div>' +
        '</div>' +
      '</section>' +
      '<div class="wrap">' +
        (isDone
          ? '<div class="card done-banner"><div class="done-emoji">🎉</div><div class="done-txt"><b>Hoàn thành Ngày ' + d + '!</b><span>Bạn đã học xong hôm nay. Nghỉ ngơi, hoặc học trước một chút nếu muốn.</span></div>' +
            '<div class="done-actions"><button class="btn btn-soft btn-sm" data-go="#/day/' + nextD + '">Học trước Ngày ' + nextD + '</button><button class="btn btn-ghost btn-sm" data-act="uncomplete-day" data-day="' + d + '">Bỏ hoàn thành</button></div></div>'
          : '') +
        '<div class="card">' +
          '<div class="card-head"><div><h2 class="card-title">Nhiệm vụ tối nay</h2><p class="muted">Bắt đầu lúc 22:00 · tổng khoảng ' + totalMin + ' phút · nghỉ 5 phút giữa các phần</p></div><span class="pill pill-indigo">' + prog.done + '/' + prog.total + ' xong</span></div>' +
          taskListHTML(d, dayObj) +
          '<div class="today-actions">' +
            (isDone
              ? '<button class="btn btn-soft btn-block" data-act="uncomplete-day" data-day="' + d + '">↩ Bỏ đánh dấu hoàn thành ngày</button>'
              : '<button class="btn btn-primary btn-block" data-act="complete-day" data-day="' + d + '">' + (prog.done === prog.total ? '🎉 Chốt hoàn thành Ngày ' + d : '✅ Hoàn thành ngày ' + d + ' (đã học tối thiểu 25 phút)') + '</button>') +
            '<a class="btn btn-ghost btn-block" href="#/day/' + d + '">Xem chi tiết ngày & mẹo học →</a>' +
          '</div>' +
        '</div>' +
        '<div class="quick-row">' +
          '<a class="quick-card" href="#/vocab/review"><span class="q-ico q-violet">🔁</span><span class="q-txt"><b>Ôn từ đến hạn</b><span>' + (due ? due + ' từ đang chờ bạn' : 'Hôm nay đã ôn xong') + '</span></span></a>' +
          '<a class="quick-card" href="#/errors"><span class="q-ico q-rose">📓</span><span class="q-txt"><b>Sổ lỗi</b><span>' + (errN ? errN + ' câu chưa nắm' : 'Chưa có lỗi nào') + '</span></span></a>' +
          '<a class="quick-card" href="#/mock"><span class="q-ico q-amber">⏱️</span><span class="q-txt"><b>Thi thử & điểm</b><span>' + (state.mocks.length ? 'Gần nhất: ' + state.mocks[state.mocks.length - 1].total + '/990' : 'Chưa có bài thi thử') + '</span></span></a>' +
        '</div>' +
        '<div class="card quote-card"><div class="quote-mark">“</div><p class="quote-text">' + esc(quote[0]) + '</p><div class="quote-foot"><span>' + leftTxt + '</span><button class="btn btn-ghost btn-sm" data-act="next-quote">Đổi câu khác ↻</button></div></div>' +
        '<div class="card tip-card"><div class="card-head"><h3 class="card-title">💡 Mẹo cho tối nay</h3></div><p class="muted">' + esc(tipForDay(d)) + '</p></div>' +
      '</div>';
    return {
      top: {}, active: 'today', html: html,
      bind: function (root) {
        bindTaskToggles(root, d);
        $$('[data-act="complete-day"]', root).forEach((b) => b.addEventListener('click', () => completeDay(Number(b.getAttribute('data-day') || d))));
        $$('[data-act="uncomplete-day"]', root).forEach((b) => b.addEventListener('click', () => uncompleteDay(Number(b.getAttribute('data-day') || d))));
        const nq = $('[data-act="next-quote"]', root);
        if (nq) nq.addEventListener('click', () => { const i = Math.floor(Math.random() * QUOTES.length); const t = $('.quote-text', root); if (t) t.textContent = QUOTES[i][0]; });
      }
    };
  }
  function tipForDay(d) {
    const meta = PLAN.days[d - 1] || {};
    const phase = phaseOf(d);
    if (meta.type === 'diagnostic') return 'Đừng áp lực điểm số! Bài chẩn đoán giúp bạn nhìn rõ điểm mạnh, điểm yếu hiện tại. Hãy làm nghiêm túc nhưng thoải mái, hết câu nào hay câu đó.';
    if (meta.type === 'milestone') return 'Ngày thi thử: làm đúng 120 phút, không tra từ điển, không nghỉ giữa chừng. Sau khi có điểm hãy dành 15 phút chữa kỹ các câu sai.';
    if (meta.type === 'mock') return 'Thi thử là để phát hiện lỗ hổng, không phải để chứng minh. Hãy ghi lại loại lỗi (nghe nhầm, hết giờ, bẫy từ đồng âm…) vào sổ lỗi.';
    if (meta.type === 'review') return 'Chủ nhật nhẹ nhàng: ôn từ đến hạn, làm mini test và đọc lại sổ lỗi. Đừng học dồn — nghỉ ngơi để tuần mới hiệu quả hơn.';
    if (meta.type === 'final') return 'Hôm nay không cần học nặng. Ôn lại những gì đã học, viết vài dòng nhìn lại hành trình và tự thưởng cho bản thân thật xứng đáng!';
    const arr = [
      'Học 25 phút rồi nghỉ 5 phút (Pomodoro). Buổi tối chỉ cần 3–4 hiệp là đủ 80 phút chất lượng.',
      'Với Part 2, hãy nghe câu hỏi và xác định ngay từ để hỏi (When / Where / Who / Why / How / Yes-No) trước khi nghe đáp án.',
      'Từ vựng chỉ nhớ lâu khi bạn GẶP LẠI nó. Hãy đọc ví dụ to lên 2 lần và tự đặt 1 câu với từ mới.',
      'Part 5: xác định loại từ cần điền TRƯỚC khi nhìn đáp án — tiết kiệm 5–10 giây mỗi câu.',
      'Nghe Part 3–4: đọc trước câu hỏi + phương án khi audio đang đọc hướng dẫn. Đừng dịch từng chữ.',
      'Part 7: đọc câu hỏi trước, gạch từ khóa rồi mới quét bài. Câu nào khó quá hãy đánh dấu và quay lại sau.',
      'Khi gặp từ mới trong bài đọc, đừng dừng lại quá 5 giây — đoán nghĩa theo ngữ cảnh rồi đọc tiếp.',
      'Giao tiếp thực tế: hãy nói to, rõ và ghi âm lại. Nghe lại chính mình là cách sửa phát âm nhanh nhất.',
      'Ngủ đủ 7–8 tiếng quan trọng hơn cố học thêm 30 phút khi đã kiệt sức. Não củng cố trí nhớ trong lúc ngủ.',
      'Đừng cầu toàn: hôm nay chỉ cần hoàn thành 5 hoạt động, dù điểm quiz chưa cao cũng đã là một ngày thắng lợi.'
    ];
    if (d % 7 === 0) return arr[0];
    if (phase.id === 1) return arr[(d % 5) + 1];
    if (phase.id === 2) return arr[(d % 4) + 5];
    return arr[(d % 3) + 6];
  }

  /* ------------------------------------------------------------------------
     VIEW: Chi tiết một ngày
     ------------------------------------------------------------------------ */
  function viewDay(parts, qs) {
    const d = Math.max(1, Math.min(90, Number(parts[1]) || currentDay()));
    const dayObj = buildDay(d);
    const meta = dayObj.meta, phase = dayObj.phase, week = dayObj.week;
    const ds = state.days[d] || {};
    const isDone = !!ds.done;
    const prog = dayProgress(d);
    const totalMin = dayObj.tasks.reduce((a, t) => a + t.mins, 0);
    const date = dayDate(d);
    const isToday = d === currentDay();
    const typeLabel = { diagnostic: 'Chẩn đoán', lesson: 'Học hằng ngày', review: 'Ôn tập cuối tuần', milestone: 'Milestone – thi thử rút gọn', mock: 'Thi thử full L&R', final: 'Tốt nghiệp' }[meta.type] || '';
    const html =
      '<div class="wrap">' +
        '<div class="card day-head">' +
          '<div class="day-head-top"><div>' +
            '<div class="eyebrow">' + (isToday ? 'Hôm nay · ' : '') + 'Ngày ' + d + '/90 · ' + weekdayOf(date) + ', ' + fmtVN(date) + '</div>' +
            '<h1 class="page-title">' + esc(meta.topic) + '</h1>' +
            '<p class="muted">' + esc(meta.focus || '') + '</p>' +
          '</div>' + ring(prog.pct, { size: 68, sw: 7, track: '#e8ebf5', color: '#4f46e5', txt: '#1e2438' }) + '</div>' +
          '<div class="chips-row"><span class="pill pill-indigo">' + phase.icon + ' ' + esc(phase.name) + '</span><span class="pill pill-violet">Tuần ' + week.n + ': ' + esc(week.theme) + '</span><span class="pill pill-slate">' + esc(typeLabel) + '</span>' + (isDone ? '<span class="pill pill-green">✓ Đã hoàn thành</span>' : '') + '</div>' +
          '<div class="week-goal"><b>🎯 Mục tiêu tuần ' + week.n + ':</b> ' + esc(week.goal) + '</div>' +
        '</div>' +
        (!isToday && !isDone && d < currentDay() ? '<div class="notice notice-amber">📌 Ngày này đã qua và bạn chưa đánh dấu hoàn thành. Đừng lo — hãy học bù các phần quan trọng nhất (từ vựng + nghe + đọc) rồi chốt ngày nhé.</div>' : '') +
        (!isToday && d > currentDay() ? '<div class="notice notice-indigo">🔭 Bạn đang xem trước Ngày ' + d + '. Cứ học theo nhịp mỗi ngày một ít nhé — không cần học dồn!</div>' : '') +
        '<div class="card">' +
          '<div class="card-head"><div><h2 class="card-title">Nhiệm vụ Ngày ' + d + '</h2><p class="muted">' + dayObj.tasks.length + ' hoạt động · khoảng ' + totalMin + ' phút · bắt đầu 22:00</p></div><span class="pill pill-indigo">' + prog.done + '/' + prog.total + '</span></div>' +
          taskListHTML(d, dayObj) +
          '<div class="today-actions">' +
            (isDone
              ? '<button class="btn btn-soft btn-block" data-act="uncomplete-day" data-day="' + d + '">↩ Bỏ đánh dấu hoàn thành ngày</button>'
              : '<button class="btn btn-primary btn-block" data-act="complete-day" data-day="' + d + '">✅ Hoàn thành Ngày ' + d + '</button>') +
          '</div>' +
        '</div>' +
        '<div class="card"><h3 class="card-title">Giai đoạn ' + phase.id + ': ' + phase.icon + ' ' + esc(phase.name) + '</h3><p class="muted">' + esc(phase.goal) + '</p></div>' +
        '<div class="day-nav">' +
          (d > 1 ? '<a class="btn btn-ghost" href="#/day/' + (d - 1) + '">← Ngày ' + (d - 1) + '</a>' : '<span></span>') +
          '<a class="btn btn-soft" href="#/today">Hôm nay</a>' +
          (d < 90 ? '<a class="btn btn-ghost" href="#/day/' + (d + 1) + '">Ngày ' + (d + 1) + ' →</a>' : '<span></span>') +
        '</div>' +
      '</div>';
    return {
      top: { title: 'Ngày ' + d + '/90', back: '#/roadmap' }, active: 'today', html: html,
      bind: function (root) {
        bindTaskToggles(root, d);
        $$('[data-act="complete-day"]', root).forEach((b) => b.addEventListener('click', () => completeDay(Number(b.getAttribute('data-day') || d))));
        $$('[data-act="uncomplete-day"]', root).forEach((b) => b.addEventListener('click', () => uncompleteDay(Number(b.getAttribute('data-day') || d))));
      }
    };
  }

  /* ------------------------------------------------------------------------
     Biểu đồ điểm thi thử
     ------------------------------------------------------------------------ */
  function mockChartSVG() {
    const mocks = state.mocks.slice().sort((a, b) => String(a.date).localeCompare(String(b.date)));
    if (!mocks.length) return '';
    const target = state.settings.target || 800;
    const W = 640, H = 230, L = 46, R = 22, T = 26, B = 34;
    const vals = mocks.map((m) => m.total);
    let lo = Math.min(600, Math.min.apply(null, vals) - 20, target - 100);
    let hi = Math.max(850, Math.max.apply(null, vals) + 20, target + 40);
    lo = Math.max(400, Math.floor(lo / 25) * 25); hi = Math.min(990, Math.ceil(hi / 25) * 25);
    const plotW = W - L - R, plotH = H - T - B;
    const x = (i) => mocks.length === 1 ? L + plotW / 2 : L + i * plotW / (mocks.length - 1);
    const y = (v) => T + plotH - (Math.max(lo, Math.min(hi, v)) - lo) / (hi - lo) * plotH;
    const ticks = []; [lo, 700, target, hi].forEach((t) => { if (t >= lo && t <= hi && ticks.indexOf(t) < 0) ticks.push(t); });
    ticks.sort((a, b) => a - b);
    let grid = '';
    ticks.forEach((t) => {
      const yy = y(t);
      const isT = t === target;
      grid += '<line x1="' + L + '" y1="' + yy + '" x2="' + (W - R) + '" y2="' + yy + '" stroke="' + (isT ? '#f59e0b' : '#e5e8f2') + '" stroke-width="' + (isT ? 1.6 : 1) + '"' + (isT ? ' stroke-dasharray="5 5"' : '') + '/>' +
        '<text x="' + (L - 8) + '" y="' + (yy + 4) + '" text-anchor="end" font-size="11" font-weight="' + (isT ? '800' : '600') + '" fill="' + (isT ? '#b45309' : '#7b839b') + '">' + t + (isT ? ' 🎯' : '') + '</text>';
    });
    const pts = mocks.map((m, i) => ({ x: x(i), y: y(m.total), m: m }));
    const line = pts.map((p, i) => (i ? 'L' : 'M') + p.x.toFixed(1) + ' ' + p.y.toFixed(1)).join(' ');
    const area = pts.length > 1 ? line + ' L' + pts[pts.length - 1].x.toFixed(1) + ' ' + (T + plotH) + ' L' + pts[0].x.toFixed(1) + ' ' + (T + plotH) + ' Z' : '';
    let dots = '';
    pts.forEach((p) => {
      const col = p.m.total >= target ? '#10b981' : '#4f46e5';
      dots += '<circle cx="' + p.x.toFixed(1) + '" cy="' + p.y.toFixed(1) + '" r="5.5" fill="#fff" stroke="' + col + '" stroke-width="3"/>' +
        '<text x="' + p.x.toFixed(1) + '" y="' + (p.y - 12).toFixed(1) + '" text-anchor="middle" font-size="12" font-weight="800" fill="#1e2438">' + p.m.total + '</text>' +
        '<text x="' + p.x.toFixed(1) + '" y="' + (H - 10) + '" text-anchor="middle" font-size="11" font-weight="600" fill="#7b839b">' + esc(fmtShort(p.m.date)) + '</text>';
    });
    return '<svg class="chart" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Biểu đồ điểm thi thử">' +
      '<defs><linearGradient id="chartFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#6366f1" stop-opacity=".28"/><stop offset="100%" stop-color="#6366f1" stop-opacity="0"/></linearGradient></defs>' +
      grid + (area ? '<path d="' + area + '" fill="url(#chartFill)"/>' : '') +
      (pts.length > 1 ? '<path d="' + line + '" fill="none" stroke="#4f46e5" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>' : '') + dots + '</svg>';
  }

  /* ------------------------------------------------------------------------
     VIEW: Lộ trình
     ------------------------------------------------------------------------ */
  function viewRoadmap() {
    const cur = currentDay();
    const doneDays = totalDaysDone();
    const overall = Math.round(doneDays / 90 * 100);
    const exam = state.settings.examDate || EXAM;
    const target = state.settings.target || PLAN.target || 800;
    const left = daysBetween(todayISO(), exam);
    const html =
      '<div class="wrap">' +
        '<div class="card roadmap-head">' +
          '<div class="eyebrow">Lộ trình cá nhân hóa</div>' +
          '<h1 class="page-title">90 ngày từ 670 lên 800+</h1>' +
          '<p class="muted">Bắt đầu ' + fmtVN(START) + ' · thi thử/thi thật dự kiến ' + fmtVN(exam) + ' · mục tiêu <b>' + target + '+</b></p>' +
          '<div class="road-progress"><div class="road-progress-top"><span>Đã hoàn thành <b>' + doneDays + '/90</b> ngày</span><span><b>' + overall + '%</b></span></div><div class="bar"><div class="bar-fill" style="width:' + overall + '%"></div></div></div>' +
          '<div class="road-stats"><div><b>' + (left >= 0 ? left : 0) + '</b><span>ngày tới thi</span></div><div><b>' + totalTasksDone() + '</b><span>hoạt động đã xong</span></div><div><b>' + (totalMinutes() / 60).toFixed(1) + 'h</b><span>tổng thời gian học</span></div><div><b>' + calcStreak() + '</b><span>chuỗi ngày</span></div></div>' +
        '</div>' +
        PLAN.phases.map((p) => {
          let pd = 0; for (let d = p.from; d <= p.to; d++) if (state.days[d] && state.days[d].done) pd++;
          const total = p.to - p.from + 1;
          const pct = Math.round(pd / total * 100);
          const isCur = cur >= p.from && cur <= p.to;
          const weeks = PLAN.weeks.filter((w) => w.from >= p.from && w.to <= p.to);
          return '<section class="card phase-card' + (isCur ? ' current' : '') + '" style="--pc:' + p.color + '">' +
            '<div class="phase-head"><div class="phase-ico" style="background:' + p.color + '1a;color:' + p.color + '">' + p.icon + '</div>' +
            '<div class="phase-title-wrap"><div class="eyebrow" style="color:' + p.color + '">Giai đoạn ' + p.id + ' · Ngày ' + p.from + '–' + p.to + (isCur ? ' · Đang ở đây' : '') + '</div><h2 class="phase-name">' + esc(p.name) + '</h2></div>' +
            '<div class="phase-pct">' + ring(pct, { size: 54, sw: 6, track: '#e8ebf5', color: p.color, txt: '#1e2438' }) + '</div></div>' +
            '<p class="phase-goal">' + esc(p.goal) + '</p>' +
            '<ul class="bullets">' + p.bullets.map((b) => '<li>' + esc(b) + '</li>').join('') + '</ul>' +
            '<div class="phase-weeks">' + weeks.map((w) => {
              const curW = cur >= w.from && cur <= w.to;
              return '<div class="week-row' + (curW ? ' current' : '') + '"><span class="week-n">Tuần ' + w.n + '</span><div class="week-info"><b>' + esc(w.theme) + '</b><span>Ngày ' + w.from + '–' + w.to + ' · ' + esc(w.goal) + '</span></div></div>';
            }).join('') + '</div>' +
            '<div class="day-grid">' + (function () {
              let cells = '';
              for (let d = p.from; d <= p.to; d++) {
                const ds = state.days[d] || {};
                const tasks = buildDay(d).tasks;
                const doneN = tasks.filter((t) => ds.tasks && ds.tasks[t.key]).length;
                let cls = '';
                if (ds.done) cls = 'done';
                else if (doneN > 0) cls = 'partial';
                else if (d === cur) cls = 'today';
                else if (d < cur) cls = 'missed';
                else cls = 'future';
                if (d === cur) cls += ' is-today';
                const meta = PLAN.days[d - 1];
                cells += '<a class="day-cell ' + cls + '" href="#/day/' + d + '" title="Ngày ' + d + ': ' + esc(meta.topic) + '"><span>' + d + '</span>' + (ds.done ? '<i>' + ICON.check + '</i>' : (doneN > 0 ? '<i class="dot"></i>' : '')) + '</a>';
              }
              return cells;
            })() + '</div>' +
            '<div class="day-legend"><span><i class="lg done"></i>Xong</span><span><i class="lg partial"></i>Đang học</span><span><i class="lg today"></i>Hôm nay</span><span><i class="lg missed"></i>Chưa học</span><span><i class="lg future"></i>Sắp tới</span></div>' +
          '</section>';
        }).join('') +
        '<section class="card"><div class="card-head"><div><h2 class="card-title">🏁 Các mốc quan trọng</h2><p class="muted">Mỗi mốc là một lần kiểm tra tiến bộ — hãy ghi điểm thi thử vào app.</p></div></div>' +
          '<div class="ms-list">' + PLAN.milestones.map((m) => {
            const ds = state.days[m.day] || {};
            const passed = !!ds.done;
            const isNext = !passed && m.day >= cur;
            return '<div class="ms-row' + (passed ? ' passed' : '') + '"><div class="ms-date"><b>' + fmtShort(m.date) + '</b><span>Ngày ' + m.day + '</span></div><div class="ms-body"><b>' + esc(m.title) + ' · mục tiêu ' + m.target + '+</b><span>' + esc(m.desc) + '</span></div><a class="btn btn-sm ' + (passed ? 'btn-soft' : isNext ? 'btn-primary' : 'btn-ghost') + '" href="#/day/' + m.day + '">' + (passed ? '✓ Đã qua' : 'Xem') + '</a></div>';
          }).join('') + '</div></section>' +
      '</div>';
    return { top: { title: 'Lộ trình 90 ngày', back: '#/today' }, active: 'roadmap', html: html, bind: function () {} };
  }

  /* ------------------------------------------------------------------------
     VIEW: Thêm
     ------------------------------------------------------------------------ */
  function viewMore() {
    const d = currentDay();
    const openErr = openErrorsCount();
    const html =
      '<div class="wrap">' +
        '<div class="card more-head">' +
          '<div class="more-logo">90</div>' +
          '<div><h1 class="page-title">TOEIC 90</h1><p class="muted">Người bạn đồng hành 90 ngày của bạn — học đều mỗi tối, tiến bộ mỗi ngày.</p></div>' +
        '</div>' +
        '<div class="tile-grid">' +
          '<a class="tile" href="#/stats"><span class="tile-ico t-indigo">📊</span><b>Thống kê & tiến bộ</b><span>Chuỗi ngày, kỹ năng, thành tích</span></a>' +
          '<a class="tile" href="#/errors"><span class="tile-ico t-rose">📓</span><b>Sổ lỗi</b><span>' + (openErr ? openErr + ' câu chưa nắm' : 'Ghi lại & chữa mọi câu sai') + '</span></a>' +
          '<a class="tile" href="#/comm"><span class="tile-ico t-violet">🗣️</span><b>Giao tiếp thực tế</b><span>24 tình huống nói · 12 bài viết</span></a>' +
          '<a class="tile" href="#/mock"><span class="tile-ico t-amber">⏱️</span><b>Thi thử & điểm số</b><span>Theo dõi tiến bộ lên 800+</span></a>' +
          '<a class="tile" href="#/resources"><span class="tile-ico t-cyan">📚</span><b>Tài nguyên & phương pháp</b><span>Học gì, học thế nào cho hiệu quả</span></a>' +
          '<a class="tile" href="#/settings"><span class="tile-ico t-slate">⚙️</span><b>Cài đặt & dữ liệu</b><span>Ngày thi, mục tiêu, sao lưu</span></a>' +
        '</div>' +
        '<div class="card install-card" id="installCard">' +
          '<div class="install-txt"><b>📲 Cài TOEIC 90 vào điện thoại</b><span id="installHint">Dùng như một ứng dụng thật: mở toàn màn hình, học offline, có biểu tượng riêng trên màn hình chính.</span></div>' +
          '<button class="btn btn-primary btn-sm" id="installBtn" ' + (deferredPrompt ? '' : 'disabled') + '>' + (deferredPrompt ? 'Cài ngay' : 'Xem cách cài') + '</button>' +
        '</div>' +
        '<div class="card quote-card"><div class="quote-mark">“</div><p class="quote-text">' + esc((QUOTES[(d + 4) % Math.max(1, QUOTES.length)] || QUOTES[0] || [''])[0]) + '</p></div>' +
        '<div class="about">TOEIC 90 · phiên bản ' + APP_VERSION + ' · Dữ liệu được lưu ngay trên thiết bị của bạn, hoạt động offline sau lần tải đầu tiên.</div>' +
      '</div>';
    return {
      top: { title: 'Thêm', back: '#/today' }, active: 'more', html: html,
      bind: function (root) {
        const btn = $('#installBtn', root);
        if (btn) btn.addEventListener('click', async () => {
          if (deferredPrompt) {
            try { deferredPrompt.prompt(); const res = await deferredPrompt.userChoice; if (res && res.outcome === 'accepted') toast('Đang cài ứng dụng…', 'ok'); deferredPrompt = null; } catch (e) { /* ignore */ }
            btn.disabled = true; btn.textContent = 'Đã cài';
          } else {
            toast('Trên Chrome/Edge: menu ⋮ → "Cài đặt ứng dụng" / "Thêm vào màn hình chính". Trên iPhone (Safari): nút Chia sẻ → "Thêm vào MH chính".', '');
          }
        });
      }
    };
  }

  /* ------------------------------------------------------------------------
     VIEW: Thống kê
     ------------------------------------------------------------------------ */
  function viewStats() {
    const doneDays = totalDaysDone();
    const overall = Math.round(doneDays / 90 * 100);
    const streak = calcStreak(), longest = calcLongestStreak();
    const mins = totalMinutes();
    const learned = learnedCount(), mastered = masteredCount();
    const due = dueTodayCount();
    let attTotal = 0, attRight = 0;
    state.attempts.forEach((a) => { attTotal += a.total || 0; attRight += a.score || 0; });
    const acc = attTotal ? Math.round(attRight / attTotal * 100) : 0;
    const skillKeys = Object.keys(state.skills).sort((a, b) => (state.skills[b].total - state.skills[a].total));
    const mocks = state.mocks.slice().sort((a, b) => String(a.date).localeCompare(String(b.date)));
    const best = mocks.reduce((m, x) => Math.max(m, x.total), 0);
    const resolvedErr = state.errors.filter((e) => e.resolved).length;
    const speakDone = Object.keys(state.speaking).length;
    const writeDone = Object.keys(state.writing).length;
    const passiveMin = Object.keys(state.passive).reduce((a, k) => a + (Number(state.passive[k]) || 0), 0);
    const target = state.settings.target || 800;
    const badges = [
      { id: 'first', icon: '🌱', name: 'Bước đầu tiên', desc: 'Hoàn thành ngày đầu tiên', ok: doneDays >= 1 },
      { id: 's3', icon: '🔥', name: 'Chuỗi 3 ngày', desc: 'Học 3 ngày liên tiếp', ok: longest >= 3 },
      { id: 's7', icon: '⚡', name: 'Một tuần bền bỉ', desc: 'Chuỗi 7 ngày liên tiếp', ok: longest >= 7 },
      { id: 's14', icon: '💪', name: 'Hai tuần kỷ luật', desc: 'Chuỗi 14 ngày liên tiếp', ok: longest >= 14 },
      { id: 's30', icon: '🏆', name: 'Thói quen thép', desc: 'Chuỗi 30 ngày liên tiếp', ok: longest >= 30 },
      { id: 'v50', icon: '📚', name: '50 từ đầu tiên', desc: 'Thuộc 50 từ vựng', ok: learned >= 50 },
      { id: 'v150', icon: '🧠', name: 'Nửa kho từ vựng', desc: 'Thuộc 150 từ vựng', ok: learned >= 150 },
      { id: 'v300', icon: '👑', name: 'Chủ nhân 300 từ', desc: 'Thuộc trọn bộ 300 từ', ok: learned >= 300 },
      { id: 'half', icon: '🚀', name: 'Nửa chặng đường', desc: 'Hoàn thành 45 ngày', ok: doneDays >= 45 },
      { id: 'all', icon: '🎓', name: 'Tốt nghiệp TOEIC 90', desc: 'Hoàn thành 90 ngày', ok: doneDays >= 90 },
      { id: 'm800', icon: '🎯', name: 'Chạm 800+', desc: 'Một bài thi thử đạt từ ' + target + ' điểm', ok: best >= target },
      { id: 'speak', icon: '🗣️', name: 'Tự tin nói', desc: 'Luyện nói 10 tình huống', ok: speakDone >= 10 }
    ];
    const html =
      '<div class="wrap">' +
        '<div class="card stats-hero">' +
          '<div class="stats-ring">' + ring(overall, { size: 108, sw: 10, track: '#e8ebf5', color: '#4f46e5', txt: '#1e2438', fs: 26 }) + '<div class="stats-ring-lbl">' + doneDays + '/90 ngày</div></div>' +
          '<div class="stats-hero-r"><div class="eyebrow">Tiến độ tổng thể</div><h1 class="page-title">' + (overall >= 80 ? 'Về đích rồi! 🎉' : overall >= 40 ? 'Đang đi rất đúng hướng 🚀' : overall > 0 ? 'Khởi đầu tốt lắm 🌱' : 'Bắt đầu thôi nào! 🌱') + '</h1>' +
            '<p class="muted">' + (doneDays ? 'Bạn đã dành khoảng <b>' + (mins / 60).toFixed(1) + ' giờ</b> để học, hoàn thành <b>' + totalTasksDone() + '</b> hoạt động và trả lời <b>' + attTotal + '</b> câu hỏi.' : 'Hoàn thành ngày đầu tiên để bắt đầu thấy tiến bộ tại đây nhé.') + '</p></div>' +
        '</div>' +
        '<div class="stat-grid">' +
          '<div class="stat-card"><span class="stat-ico">' + ICON.flame + '</span><b>' + streak + '</b><span>Chuỗi hiện tại</span></div>' +
          '<div class="stat-card"><span class="stat-ico">🏅</span><b>' + longest + '</b><span>Chuỗi dài nhất</span></div>' +
          '<div class="stat-card"><span class="stat-ico">' + ICON.clock + '</span><b>' + (mins / 60).toFixed(1) + 'h</b><span>Tổng thời gian học</span></div>' +
          '<div class="stat-card"><span class="stat-ico">🎧</span><b>' + passiveMin + '</b><span>Phút nghe thụ động</span></div>' +
          '<div class="stat-card"><span class="stat-ico">✅</span><b>' + acc + '%</b><span>Độ chính xác (' + attRight + '/' + attTotal + ')</span></div>' +
          '<div class="stat-card"><span class="stat-ico">📝</span><b>' + state.attempts.length + '</b><span>Lượt luyện tập</span></div>' +
        '</div>' +
        '<div class="card">' +
          '<div class="card-head"><div><h2 class="card-title">📈 Điểm thi thử</h2><p class="muted">' + (mocks.length ? 'Theo thang điểm TOEIC 990 · mục tiêu ' + target + '+' : 'Chưa có bài thi thử nào') + '</p></div><a class="btn btn-soft btn-sm" href="#/mock">' + (mocks.length ? 'Quản lý' : '+ Nhập điểm') + '</a></div>' +
          (mocks.length
            ? '<div class="mock-chips"><span class="pill pill-indigo">Gần nhất: <b>' + mocks[mocks.length - 1].total + '</b></span><span class="pill pill-violet">Cao nhất: <b>' + best + '</b></span><span class="pill ' + (best >= target ? 'pill-green' : 'pill-amber') + '">Mục tiêu: ' + target + '</span></div>' + mockChartSVG()
            : '<div class="empty"><div class="empty-ico">⏱️</div><b>Chưa có dữ liệu thi thử</b><p>Mỗi Chủ nhật (hoặc theo lịch ngày thi thử), làm đề full 120 phút rồi nhập điểm Listening & Reading vào đây để thấy đường tiến bộ của mình.</p><a class="btn btn-primary" href="#/mock">Nhập điểm thi thử đầu tiên</a></div>') +
        '</div>' +
        '<div class="card">' +
          '<div class="card-head"><div><h2 class="card-title">📚 Từ vựng</h2><p class="muted">' + learned + '/300 từ đã học · ' + mastered + ' từ đã thuộc sâu · ' + due + ' từ đến hạn ôn</p></div><a class="btn btn-soft btn-sm" href="#/vocab">Học từ</a></div>' +
          '<div class="bar"><div class="bar-fill" style="width:' + Math.round(learned / 300 * 100) + '%"></div></div>' +
          '<div class="bar-legend"><span>Đã học ' + Math.round(learned / 300 * 100) + '%</span><span>Thành thạo ' + Math.round(mastered / 300 * 100) + '%</span></div>' +
        '</div>' +
        '<div class="card">' +
          '<div class="card-head"><div><h2 class="card-title">🎯 Độ chính xác theo kỹ năng</h2><p class="muted">Dựa trên tất cả câu bạn đã làm trong app</p></div></div>' +
          (skillKeys.length ? skillKeys.map((k) => { const s = state.skills[k]; const pct = s.total ? Math.round(s.right / s.total * 100) : 0; return '<div class="skill-row"><div class="skill-top"><b>' + esc(k) + '</b><span>' + s.right + '/' + s.total + ' · ' + pct + '%</span></div><div class="bar"><div class="bar-fill ' + (pct >= 80 ? 'green' : pct >= 60 ? 'amber' : 'rose') + '" style="width:' + pct + '%"></div></div></div>'; }).join('') : '<div class="empty"><div class="empty-ico">🧩</div><b>Chưa có dữ liệu kỹ năng</b><p>Làm một bài luyện tập hoặc kiểm tra đầu vào để xem điểm mạnh, điểm yếu theo từng Part.</p><a class="btn btn-primary" href="#/practice">Luyện tập ngay</a></div>') +
        '</div>' +
        '<div class="card">' +
          '<div class="card-head"><div><h2 class="card-title">🏅 Thành tích</h2><p class="muted">' + badges.filter((b) => b.ok).length + '/' + badges.length + ' huy hiệu đã mở</p></div></div>' +
          '<div class="badge-grid">' + badges.map((b) => '<div class="badge' + (b.ok ? ' ok' : '') + '"><span class="badge-ico">' + b.icon + '</span><b>' + esc(b.name) + '</b><span>' + esc(b.desc) + '</span></div>').join('') + '</div>' +
        '</div>' +
        '<div class="card">' +
          '<div class="card-head"><div><h2 class="card-title">🕘 Lịch sử luyện tập</h2><p class="muted">' + state.attempts.length + ' lượt · ' + resolvedErr + ' lỗi đã khắc phục · ' + speakDone + ' bài nói · ' + writeDone + ' bài viết</p></div></div>' +
          (state.attempts.length
            ? '<div class="att-list">' + state.attempts.slice(0, 15).map((a) => { const pct = a.total ? Math.round(a.score / a.total * 100) : 0; return '<div class="att-row"><div class="att-main"><b>' + esc(a.title) + '</b><span>' + fmtDT(a.at) + (a.seconds ? ' · ' + fmtClock(a.seconds) : '') + '</span></div><span class="pill ' + (pct >= 80 ? 'pill-green' : pct >= 60 ? 'pill-amber' : 'pill-rose') + '">' + a.score + '/' + a.total + '</span></div>'; }).join('') + '</div>'
            : '<p class="muted">Chưa có lượt luyện tập nào. Hãy bắt đầu từ nhiệm vụ hôm nay nhé!</p>') +
        '</div>' +
        '<div class="card">' +
          '<div class="card-head"><div><h2 class="card-title">🗺️ Tiến độ theo giai đoạn</h2></div></div>' +
          PLAN.phases.map((p) => { let pd = 0; for (let d = p.from; d <= p.to; d++) if (state.days[d] && state.days[d].done) pd++; const total = p.to - p.from + 1; const pct = Math.round(pd / total * 100); return '<div class="skill-row"><div class="skill-top"><b>' + p.icon + ' ' + esc(p.name) + '</b><span>' + pd + '/' + total + ' ngày</span></div><div class="bar"><div class="bar-fill" style="width:' + pct + '%;background:' + p.color + '"></div></div></div>'; }).join('') +
        '</div>' +
      '</div>';
    return { top: { title: 'Thống kê & tiến bộ', back: '#/more' }, active: 'more', html: html, bind: function () {} };
  }

  /* ------------------------------------------------------------------------
     VIEW: Sổ lỗi
     ------------------------------------------------------------------------ */
  let errFilter = 'open';
  function viewErrors(parts, qs) {
    const open = state.errors.filter((e) => !e.resolved);
    const resolved = state.errors.filter((e) => e.resolved);
    const list = errFilter === 'open' ? open : errFilter === 'resolved' ? resolved : state.errors;
    const taskDay = Number(qs.day) || 0, taskKey = qs.task || '';
    const showTaskBar = !!(taskDay && taskKey);
    const isTaskDone = showTaskBar && taskDone(taskDay, taskKey);
    const html =
      '<div class="wrap">' +
        (showTaskBar ? '<div class="notice ' + (isTaskDone ? 'notice-green' : 'notice-indigo') + ' task-bar"><span>' + (isTaskDone ? '✅ Đã ghi nhận hoạt động “Sổ lỗi” cho Ngày ' + taskDay + '.' : '📓 Hoạt động Ngày ' + taskDay + ': xem lại các lỗi sai, đánh dấu “Đã nắm” những câu bạn đã hiểu.') + '</span>' + (isTaskDone ? '' : '<button class="btn btn-primary btn-sm" data-act="mark-errors">Đánh dấu đã xem xong</button>') + '</div>' : '') +
        '<div class="card">' +
          '<div class="card-head"><div><h1 class="card-title">📓 Sổ lỗi cá nhân</h1><p class="muted">Mọi câu trả lời sai khi luyện tập đều được ghi lại tự động. Ôn lại và đánh dấu “Đã nắm” khi bạn hiểu rõ.</p></div></div>' +
          '<div class="err-stats"><span class="pill pill-rose">' + open.length + ' chưa nắm</span><span class="pill pill-green">' + resolved.length + ' đã khắc phục</span><span class="pill pill-slate">' + state.errors.length + ' tổng cộng</span></div>' +
          '<div class="today-actions">' +
            (open.length ? '<a class="btn btn-primary btn-block" href="#/run/errors-review">▶ Ôn lại ' + open.length + ' câu chưa nắm</a>' : '') +
            (resolved.length ? '<button class="btn btn-ghost btn-sm" data-act="clear-resolved">Xoá ' + resolved.length + ' lỗi đã nắm</button>' : '') +
          '</div>' +
        '</div>' +
        '<div class="seg">' +
          '<button class="seg-btn' + (errFilter === 'open' ? ' active' : '') + '" data-filter="open">Chưa nắm (' + open.length + ')</button>' +
          '<button class="seg-btn' + (errFilter === 'resolved' ? ' active' : '') + '" data-filter="resolved">Đã nắm (' + resolved.length + ')</button>' +
          '<button class="seg-btn' + (errFilter === 'all' ? ' active' : '') + '" data-filter="all">Tất cả</button>' +
        '</div>' +
        (list.length ? list.map((e) => {
          const chosenTxt = (e.chosen == null || e.chosen < 0) ? '(chưa trả lời)' : (LETTERS[e.chosen] + '. ' + (e.opts[e.chosen] || ''));
          const rightTxt = LETTERS[e.a] + '. ' + (e.opts[e.a] || '');
          return '<div class="card err-card' + (e.resolved ? ' resolved' : '') + '">' +
            '<div class="err-top"><span class="pill pill-xs pill-indigo">' + esc(e.src || 'Câu hỏi') + '</span>' + (e.tag && TAG_LABEL[e.tag] ? '<span class="pill pill-xs pill-slate">' + esc(TAG_LABEL[e.tag]) + '</span>' : '') + '<span class="err-times">Sai ' + (e.times || 1) + ' lần · ' + fmtDT(e.at) + '</span></div>' +
            '<div class="err-prompt">' + esc(e.prompt) + '</div>' +
            '<div class="err-ans"><div class="ans-row bad"><span class="ans-lbl">Bạn chọn</span><span>' + esc(chosenTxt) + '</span></div><div class="ans-row good"><span class="ans-lbl">Đáp án</span><span>' + esc(rightTxt) + '</span></div></div>' +
            (e.e ? '<div class="explain"><b>Giải thích:</b> ' + esc(e.e) + '</div>' : '') +
            '<div class="err-actions">' +
              (e.resolved ? '<button class="btn btn-ghost btn-sm" data-act="reopen-error" data-id="' + e.id + '">↩ Mở lại</button>' : '<button class="btn btn-soft btn-sm" data-act="resolve-error" data-id="' + e.id + '">✓ Đã nắm</button>') +
            '</div></div>';
        }).join('')
          : '<div class="empty"><div class="empty-ico">' + (errFilter === 'open' ? '🎉' : '📭') + '</div><b>' + (errFilter === 'open' ? 'Không còn lỗi nào chưa nắm!' : 'Chưa có mục nào ở đây') + '</b><p>' + (errFilter === 'open' ? 'Mọi câu sai trong lúc luyện tập sẽ tự động được ghi vào đây để bạn ôn lại. Tuyệt vời!' : 'Hãy làm thêm bài luyện tập — câu sai sẽ được ghi lại tự động.') + '</p><a class="btn btn-primary" href="#/practice">Luyện tập thêm</a></div>') +
      '</div>';
    return {
      top: { title: 'Sổ lỗi', back: '#/more' }, active: 'more', html: html,
      bind: function (root) {
        $$('.seg-btn[data-filter]', root).forEach((b) => b.addEventListener('click', () => { errFilter = b.getAttribute('data-filter'); renderRoute({ keepScroll: true }); }));
        $$('[data-act="resolve-error"]', root).forEach((b) => b.addEventListener('click', () => { const e = state.errors.find((x) => x.id === b.getAttribute('data-id')); if (e) { e.resolved = true; e.resolvedAt = new Date().toISOString(); save(); toast('✅ Đã đánh dấu nắm câu này!', 'ok'); renderRoute({ keepScroll: true }); } }));
        $$('[data-act="reopen-error"]', root).forEach((b) => b.addEventListener('click', () => { const e = state.errors.find((x) => x.id === b.getAttribute('data-id')); if (e) { e.resolved = false; save(); renderRoute({ keepScroll: true }); } }));
        const clr = $('[data-act="clear-resolved"]', root);
        if (clr) clr.addEventListener('click', () => { if (!window.confirm('Xoá toàn bộ ' + resolved.length + ' lỗi đã nắm?')) return; state.errors = state.errors.filter((e) => !e.resolved); save(); toast('Đã xoá các lỗi đã nắm'); renderRoute({ keepScroll: true }); });
        const mk = $('[data-act="mark-errors"]', root);
        if (mk) mk.addEventListener('click', () => { markTask(taskDay, taskKey); renderRoute({ keepScroll: true }); });
      }
    };
  }

  /* ------------------------------------------------------------------------
     VIEW: Thi thử & điểm số
     ------------------------------------------------------------------------ */
  function viewMock(parts, qs) {
    const taskDay = Number(qs.day) || 0, taskKey = qs.task || '';
    const showTaskBar = !!(taskDay && taskKey);
    const isTaskDone = showTaskBar && taskDone(taskDay, taskKey);
    const target = state.settings.target || 800;
    const mocks = state.mocks.slice().sort((a, b) => String(a.date).localeCompare(String(b.date)));
    const best = mocks.reduce((m, x) => Math.max(m, x.total), 0);
    const last = mocks[mocks.length - 1];
    const today = todayISO();
    const html =
      '<div class="wrap">' +
        (showTaskBar ? '<div class="notice ' + (isTaskDone ? 'notice-green' : 'notice-indigo') + ' task-bar"><span>' + (isTaskDone ? '✅ Đã ghi nhận hoạt động “Thi thử” cho Ngày ' + taskDay + '.' : '⏱️ Hoạt động Ngày ' + taskDay + ': làm đề full L&R 120 phút theo đúng giờ, chữa lỗi rồi nhập điểm vào app.') + '</span>' + (isTaskDone ? '' : '<button class="btn btn-primary btn-sm" data-act="mark-mock">Đánh dấu đã thi thử</button>') + '</div>' : '') +
        '<div class="card mock-head">' +
          '<div class="eyebrow">Thi thử & điểm số</div>' +
          '<h1 class="page-title">Theo dõi hành trình lên ' + target + '+</h1>' +
          '<p class="muted">Mỗi bài thi thử là một cột mốc. Làm đề full 120 phút vào Chủ nhật (hoặc theo lịch từng ngày), sau đó nhập điểm Listening & Reading để app vẽ biểu đồ tiến bộ và nhắc bạn vá lỗ hổng.</p>' +
          '<div class="mock-cta"><a class="btn btn-primary" href="#/run/test/mock/1">▶ Thi thử nhanh trong app (34 câu · 35 phút)</a><a class="btn btn-soft" href="#/resources">📚 Đề thi mẫu chính thức</a></div>' +
          (mocks.length ? '<div class="mock-chips"><span class="pill pill-indigo">Gần nhất: <b>' + last.total + '</b> (' + esc(fmtShort(last.date)) + ')</span><span class="pill pill-violet">Cao nhất: <b>' + best + '</b></span><span class="pill ' + (last.total >= target ? 'pill-green' : 'pill-amber') + '">' + (last.total >= target ? 'Đã chạm mục tiêu 🎉' : 'Còn ' + (target - last.total) + ' điểm tới mục tiêu') + '</span></div>' : '') +
        '</div>' +
        (mocks.length ? '<div class="card"><div class="card-head"><div><h2 class="card-title">📈 Biểu đồ tiến bộ</h2><p class="muted">Đường ngang vàng là mục tiêu ' + target + ' · điểm tối đa 990</p></div></div>' + mockChartSVG() + '</div>' : '') +
        '<div class="card">' +
          '<div class="card-head"><div><h2 class="card-title">➕ Nhập điểm thi thử</h2><p class="muted">Điểm mỗi kỹ năng từ 5 đến 495 (thang TOEIC L&R).</p></div></div>' +
          '<form id="mockForm" class="form-grid" novalidate>' +
            '<label class="field"><span>Ngày thi thử</span><input type="date" id="mkDate" value="' + today + '" required></label>' +
            '<label class="field"><span>Tên đề (tùy chọn)</span><input type="text" id="mkName" maxlength="60" placeholder="VD: ETS 2026 Test 1"></label>' +
            '<label class="field"><span>Listening (5–495)</span><input type="number" id="mkL" min="5" max="495" step="5" inputmode="numeric" placeholder="VD: 390" required></label>' +
            '<label class="field"><span>Reading (5–495)</span><input type="number" id="mkR" min="5" max="495" step="5" inputmode="numeric" placeholder="VD: 355" required></label>' +
            '<label class="field field-full"><span>Ghi chú (tùy chọn)</span><input type="text" id="mkNote" maxlength="120" placeholder="VD: Hết giờ Part 7, sai nhiều Part 3"></label>' +
            '<div class="field-full"><button class="btn btn-primary btn-block" type="submit">Lưu điểm thi thử</button></div>' +
          '</form>' +
          '<p class="muted small">Chưa có đề? Dùng bộ đề mẫu chính thức của ETS trong mục Tài nguyên, hoặc đề ETS/IIG bất kỳ bạn đang có.</p>' +
        '</div>' +
        (mocks.length ? '<div class="card"><div class="card-head"><div><h2 class="card-title">📋 Các bài thi thử đã nhập</h2><p class="muted">' + mocks.length + ' bài · cập nhật gần nhất ' + fmtShort(last.date) + '</p></div></div><div class="att-list">' +
          mocks.slice().reverse().map((m) => '<div class="mock-row"><div class="mock-row-main"><b>' + esc(m.name || 'Thi thử') + '</b><span>' + fmtShort(m.date) + ' · L ' + m.listening + ' · R ' + m.reading + (m.note ? ' · ' + esc(m.note) : '') + '</span></div><span class="pill ' + (m.total >= target ? 'pill-green' : 'pill-indigo') + '">' + m.total + '</span><button class="icon-btn danger" data-act="del-mock" data-id="' + m.id + '" aria-label="Xoá bài thi thử">' + ICON.trash + '</button></div>').join('') +
          '</div></div>' : '') +
        '<div class="card"><div class="card-head"><div><h2 class="card-title">🗓️ Lịch thi thử trong lộ trình</h2><p class="muted">Các ngày thi thử được thiết kế sẵn trong 90 ngày của bạn.</p></div></div><div class="ms-list">' +
          PLAN.milestones.map((m) => { const done = !!(state.days[m.day] && state.days[m.day].done); return '<div class="ms-row' + (done ? ' passed' : '') + '"><div class="ms-date"><b>' + fmtShort(m.date) + '</b><span>Ngày ' + m.day + '</span></div><div class="ms-body"><b>' + esc(m.title) + ' · mục tiêu ' + m.target + '+</b><span>' + esc(m.desc) + '</span></div><a class="btn btn-sm btn-ghost" href="#/day/' + m.day + '">Xem</a></div>'; }).join('') +
        '</div></div>' +
      '</div>';
    return {
      top: { title: 'Thi thử & điểm số', back: '#/more' }, active: 'more', html: html,
      bind: function (root) {
        const form = $('#mockForm', root);
        if (form) form.addEventListener('submit', (ev) => {
          ev.preventDefault();
          const date = $('#mkDate', root).value || todayISO();
          const name = ($('#mkName', root).value || '').trim() || 'Thi thử';
          const l = Number($('#mkL', root).value), r = Number($('#mkR', root).value);
          const note = ($('#mkNote', root).value || '').trim();
          if (!(l >= 5 && l <= 495) || !(r >= 5 && r <= 495)) { toast('Điểm Listening và Reading phải trong khoảng 5–495 nhé.', 'err'); return; }
          if (Math.abs(l % 5) > 0.01 || Math.abs(r % 5) > 0.01) { toast('Điểm TOEIC thường là bội số của 5 (ví dụ 390, 355).', ''); }
          const total = l + r;
          state.mocks.push({ id: 'm' + Date.now(), date: date, name: name, listening: l, reading: r, total: total, note: note, at: new Date().toISOString() });
          state.mocks.sort((a, b) => String(a.date).localeCompare(String(b.date)));
          save();
          if (total >= target) celebrate(true);
          toast('🎯 Đã lưu điểm thi thử: ' + total + '/990' + (total >= target ? ' — chạm mục tiêu rồi, tuyệt vời!' : ' — cố lên, còn ' + (target - total) + ' điểm!'), 'ok');
          if (showTaskBar && !isTaskDone) markTask(taskDay, taskKey, { silent: true });
          renderRoute({ keepScroll: true });
        });
        $$('[data-act="del-mock"]', root).forEach((b) => b.addEventListener('click', () => { if (!window.confirm('Xoá bài thi thử này?')) return; state.mocks = state.mocks.filter((m) => m.id !== b.getAttribute('data-id')); save(); renderRoute({ keepScroll: true }); }));
        const mk = $('[data-act="mark-mock"]', root);
        if (mk) mk.addEventListener('click', () => { markTask(taskDay, taskKey); renderRoute({ keepScroll: true }); });
      }
    };
  }

  /* ------------------------------------------------------------------------
     VIEW: Tài nguyên, phương pháp, mẹo phòng thi
     ------------------------------------------------------------------------ */
  let resTab = 'res';
  const RES_CATS = [
    ['official', 'Chính thức', '🏛️'], ['listening', 'Luyện nghe', '🎧'], ['vocab', 'Từ vựng', '📚'], ['dict', 'Từ điển & phát âm', '🔤'],
    ['grammar', 'Ngữ pháp & luyện đề', '🧠'], ['speaking', 'Nói & Viết', '🗣️'], ['books', 'Sách tham khảo', '📖']
  ];
  function viewResources() {
    let body = '';
    if (resTab === 'res') {
      body = RES_CATS.map((c) => {
        const items = RESOURCES.filter((r) => r.cat === c[0]);
        if (!items.length) return '';
        return '<div class="res-group"><h2 class="res-cat">' + c[2] + ' ' + c[1] + '</h2>' + items.map((r) =>
          '<div class="card res-card"><div class="res-top"><span class="pill pill-xs pill-indigo">' + esc(r.tag || c[1]) + '</span><h3>' + esc(r.title) + '</h3></div><p class="muted">' + esc(r.desc) + '</p>' +
          (r.how ? '<div class="res-how"><b>Cách dùng:</b> ' + esc(r.how) + '</div>' : '') +
          (r.url && r.url !== '#' ? '<a class="btn btn-soft btn-sm" href="' + esc(r.url) + '" target="_blank" rel="noopener noreferrer">Mở trang ↗</a>' : '') + '</div>').join('') + '</div>';
      }).join('') + '<p class="muted small center">Một số liên kết cần kết nối Internet. App vẫn hoạt động đầy đủ khi offline.</p>';
    } else if (resTab === 'methods') {
      body = '<div class="card"><h2 class="card-title">🧭 8 phương pháp học hiệu quả nhất</h2><p class="muted">Áp dụng đúng các phương pháp này, 80 phút mỗi tối của bạn sẽ hiệu quả hơn nhiều so với ngồi học 3 tiếng không tập trung.</p></div>' +
        METHODS.map((m, i) => '<div class="card method-card"><div class="method-head"><span class="method-num">' + (i + 1) + '</span><span class="method-ico">' + m.icon + '</span><h3>' + esc(m.title) + '</h3></div><p class="muted">' + esc(m.desc) + '</p>' +
          (m.steps && m.steps.length ? '<ol class="method-steps">' + m.steps.map((s) => '<li>' + esc(s) + '</li>').join('') + '</ol>' : '') + '</div>').join('');
    } else {
      body = '<div class="card"><h2 class="card-title">🎯 Mẹo phòng thi TOEIC L&R</h2><p class="muted">Đọc kỹ trước các ngày thi thử để biết cách phân bổ thời gian và tránh bẫy kinh điển.</p></div>' +
        TIPS.map((t) => '<div class="card tip-part"><h3 class="tip-part-title">' + esc(t.part) + '</h3><ul class="bullets">' + t.tips.map((x) => '<li>' + esc(x) + '</li>').join('') + '</ul></div>').join('');
    }
    const html =
      '<div class="wrap">' +
        '<div class="seg seg-sticky">' +
          '<button class="seg-btn' + (resTab === 'res' ? ' active' : '') + '" data-tab="res">📚 Tài nguyên</button>' +
          '<button class="seg-btn' + (resTab === 'methods' ? ' active' : '') + '" data-tab="methods">🧭 Phương pháp</button>' +
          '<button class="seg-btn' + (resTab === 'tips' ? ' active' : '') + '" data-tab="tips">🎯 Mẹo thi</button>' +
        '</div>' + body +
      '</div>';
    return {
      top: { title: 'Tài nguyên & phương pháp', back: '#/more' }, active: 'more', html: html,
      bind: function (root) {
        $$('.seg-btn[data-tab]', root).forEach((b) => b.addEventListener('click', () => { resTab = b.getAttribute('data-tab'); renderRoute({ keepScroll: true }); }));
      }
    };
  }

  /* ------------------------------------------------------------------------
     VIEW: Cài đặt & dữ liệu
     ------------------------------------------------------------------------ */
  function viewSettings() {
    const s = state.settings;
    const voices = TTS.enVoices();
    const html =
      '<div class="wrap">' +
        '<div class="card">' +
          '<h2 class="card-title">⚙️ Cài đặt học tập</h2>' +
          '<form id="setForm" class="form-grid" novalidate>' +
            '<label class="field"><span>Ngày thi dự kiến</span><input type="date" id="setExam" value="' + esc(s.examDate || EXAM) + '"></label>' +
            '<label class="field"><span>Mục tiêu điểm L&R</span><input type="number" id="setTarget" min="500" max="990" step="10" value="' + esc(s.target || 800) + '"></label>' +
            '<label class="field"><span>Tốc độ giọng đọc: <b id="rateVal">' + Number(s.ttsRate || 1).toFixed(2) + 'x</b></span><input type="range" id="setRate" min="0.6" max="1.4" step="0.05" value="' + esc(s.ttsRate || 1) + '"></label>' +
            '<label class="field"><span>Giọng đọc tiếng Anh</span><select id="setVoice"><option value="">Tự động (ưu tiên giọng Mỹ)</option>' + voices.map((v) => '<option value="' + esc(v.voiceURI) + '"' + (s.voiceURI === v.voiceURI ? ' selected' : '') + '>' + esc(v.name) + ' (' + esc(v.lang) + ')</option>').join('') + '</select></label>' +
            '<div class="field-full voice-test"><button type="button" class="btn btn-soft btn-sm" id="testVoice">🔊 Nghe thử giọng đọc</button><span class="muted small">' + (voices.length ? voices.length + ' giọng tiếng Anh khả dụng trên thiết bị này.' : 'Đang tải danh sách giọng đọc… Nếu không có, app sẽ dùng giọng dự phòng trực tuyến (khi có mạng).') + '</span><div class="audio-status" aria-live="polite"></div></div>' +
            '<label class="field-full check-item"><input type="checkbox" id="setFallback"' + (s.ttsFallback === false ? '' : ' checked') + '><span><b>Giọng dự phòng trực tuyến</b> — khi thiết bị không đọc được (hoặc không có giọng tiếng Anh), app tự phát giọng đọc qua mạng. Cần kết nối Internet; bỏ tick nếu muốn dùng hoàn toàn ngoại tuyến.</span></label>' +
            '<div class="field-full"><button class="btn btn-primary btn-block" type="submit">Lưu cài đặt</button></div>' +
          '</form>' +
          '<p class="muted small">Gợi ý: tốc độ 1.0x là giọng chuẩn; khi luyện nghe nâng cao, hãy thử 1.1x–1.2x để quen với tốc độ thi thật.</p>' +
        '</div>' +
        '<div class="card">' +
          '<h2 class="card-title">💾 Dữ liệu & sao lưu</h2>' +
          '<p class="muted">Tiến độ của bạn được lưu trong trình duyệt trên chính thiết bị này. Hãy xuất file sao lưu định kỳ (hoặc khi đổi máy / xoá dữ liệu trình duyệt).</p>' +
          '<div class="data-summary"><span class="pill pill-indigo">' + totalDaysDone() + ' ngày đã xong</span><span class="pill pill-violet">' + learnedCount() + ' từ đã học</span><span class="pill pill-rose">' + state.errors.length + ' lỗi</span><span class="pill pill-amber">' + state.mocks.length + ' bài thi thử</span></div>' +
          '<div class="data-actions"><button class="btn btn-soft" id="exportBtn">⬇ Xuất dữ liệu (JSON)</button><button class="btn btn-soft" id="importBtn">⬆ Nhập dữ liệu</button><input type="file" id="importFile" accept="application/json,.json" hidden></div>' +
          '<div class="danger-zone"><b>Vùng nguy hiểm</b><p class="muted small">Xoá toàn bộ tiến độ học (ngày, từ vựng, điểm, sổ lỗi, bài viết) nhưng giữ cài đặt. Không thể hoàn tác!</p><button class="btn btn-danger btn-sm" id="resetBtn">🗑 Xoá toàn bộ tiến độ</button></div>' +
        '</div>' +
        '<div class="card">' +
          '<h2 class="card-title">📲 Cài ứng dụng & dùng offline</h2>' +
          '<ul class="bullets"><li><b>Android (Chrome/Edge):</b> menu ⋮ → “Cài đặt ứng dụng” hoặc “Thêm vào màn hình chính”.</li><li><b>iPhone/iPad (Safari):</b> nút Chia sẻ → “Thêm vào MH chính”.</li><li><b>Máy tính:</b> biểu tượng cài đặt ở thanh địa chỉ Chrome/Edge.</li><li>Sau lần mở đầu tiên, app hoạt động offline. Giọng đọc ưu tiên giọng có sẵn của thiết bị (TTS); nếu thiết bị không đọc được, app tự chuyển sang giọng dự phòng trực tuyến khi có mạng.</li></ul>' +
        '</div>' +
        '<div class="card about-card"><h2 class="card-title">ℹ️ Giới thiệu</h2><p class="muted">TOEIC 90 phiên bản ' + APP_VERSION + ' — lộ trình 90 ngày cá nhân hóa cho người đi làm: từ vựng SRS, 24 chuyên đề ngữ pháp, luyện nghe – đọc theo Part, thi thử, sổ lỗi, và thực hành nói – viết công sở. Không cần đăng ký tài khoản, không quảng cáo, không gửi dữ liệu đi đâu.</p><p class="muted small">Chúc bạn học đều mỗi tối 22:00 và chạm mốc 800+ vào tháng 3/2027. Bạn làm được! 💪</p></div>' +
      '</div>';
    return {
      top: { title: 'Cài đặt & dữ liệu', back: '#/more' }, active: 'more', html: html,
      bind: function (root) {
        const rate = $('#setRate', root), rateVal = $('#rateVal', root);
        if (rate) rate.addEventListener('input', () => { rateVal.textContent = Number(rate.value).toFixed(2) + 'x'; });
        const tv = $('#testVoice', root);
        if (tv) tv.addEventListener('click', () => {
          const v = $('#setVoice', root).value;
          const prev = state.settings.voiceURI; state.settings.voiceURI = v;
          const r = Number($('#setRate', root).value) || 1;
          const p = speakSeq([{ text: 'Hello! This is your TOEIC 90 voice. Ready to practice listening?', pause: 120 }], { rate: r });
          state.settings.voiceURI = prev;
          p.catch(() => {});
        });
        const form = $('#setForm', root);
        if (form) form.addEventListener('submit', (ev) => {
          ev.preventDefault();
          const exam = $('#setExam', root).value; const tg = Number($('#setTarget', root).value);
          if (!/^\d{4}-\d{2}-\d{2}$/.test(exam)) { toast('Ngày thi chưa hợp lệ.', 'err'); return; }
          if (!(tg >= 500 && tg <= 990)) { toast('Mục tiêu điểm nên trong khoảng 500–990.', 'err'); return; }
          state.settings.examDate = exam; state.settings.target = tg;
          state.settings.ttsRate = Number($('#setRate', root).value) || 1;
          state.settings.voiceURI = $('#setVoice', root).value || '';
          const fb = $('#setFallback', root); state.settings.ttsFallback = fb ? !!fb.checked : true;
          save(); toast('✅ Đã lưu cài đặt', 'ok'); renderRoute({ keepScroll: true });
        });
        const ex = $('#exportBtn', root);
        if (ex) ex.addEventListener('click', () => {
          try {
            const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a'); a.href = url; a.download = 'toeic90-backup-' + todayISO() + '.json';
            document.body.appendChild(a); a.click(); document.body.removeChild(a);
            setTimeout(() => URL.revokeObjectURL(url), 1500);
            toast('💾 Đã xuất file sao lưu. Hãy cất file ở nơi an toàn nhé!', 'ok');
          } catch (e) { toast('Không xuất được dữ liệu trên trình duyệt này.', 'err'); }
        });
        const imp = $('#importBtn', root), file = $('#importFile', root);
        if (imp && file) {
          imp.addEventListener('click', () => file.click());
          file.addEventListener('change', () => {
            const f = file.files && file.files[0]; if (!f) return;
            const reader = new FileReader();
            reader.onload = () => {
              try {
                const data = JSON.parse(String(reader.result || ''));
                if (!data || typeof data !== 'object' || (!data.days && !data.srs)) throw new Error('bad');
                if (!window.confirm('Nhập dữ liệu sẽ thay thế tiến độ hiện tại. Bạn chắc chắn chứ?')) return;
                const d = defaultState();
                const ns = Object.assign(d, data);
                ns.settings = Object.assign(d.settings, data.settings || {});
                ['days', 'srs', 'results', 'writing', 'speaking', 'passive', 'skills'].forEach((k) => { if (!ns[k] || typeof ns[k] !== 'object') ns[k] = {}; });
                ['attempts', 'errors', 'mocks'].forEach((k) => { if (!Array.isArray(ns[k])) ns[k] = []; });
                state = ns; save(); toast('✅ Đã nhập dữ liệu thành công!', 'ok'); renderRoute({ keepScroll: true });
              } catch (e) { toast('File không hợp lệ. Hãy chọn file JSON đã xuất từ TOEIC 90.', 'err'); }
            };
            reader.readAsText(f, 'utf-8');
            file.value = '';
          });
        }
        const rst = $('#resetBtn', root);
        if (rst) rst.addEventListener('click', () => {
          if (!window.confirm('Xoá TOÀN BỘ tiến độ học? Hành động này không thể hoàn tác.')) return;
          if (!window.confirm('Xác nhận lần cuối: bạn có chắc muốn bắt đầu lại từ đầu không?')) return;
          const st = Object.assign({}, state.settings);
          state = defaultState(); state.settings = st; save();
          toast('Đã xoá tiến độ. Chúc bạn khởi đầu mới thật tốt!', 'ok');
          go('#/today'); renderRoute();
        });
      }
    };
  }

  /* ------------------------------------------------------------------------
     VIEW: Giao tiếp thực tế (hub + nói + viết)
     ------------------------------------------------------------------------ */
  let commTab = 'speak';
  function viewComm(parts, qs) {
    const tab = qs.tab === 'write' ? 'write' : qs.tab === 'speak' ? 'speak' : commTab;
    commTab = tab;
    const speakDone = SCEN.filter((s) => state.speaking[s.id] && state.speaking[s.id].done).length;
    const writeDone = WRITING.filter((w) => state.writing[w.id] && state.writing[w.id].done).length;
    let list = '';
    if (tab === 'speak') {
      list = SCEN.map((s) => {
        const done = state.speaking[s.id] && state.speaking[s.id].done;
        return '<a class="card comm-card" href="#/speak/' + s.id + '"><div class="comm-ico">' + s.icon + '</div><div class="comm-main"><div class="comm-top"><span class="pill pill-xs pill-violet">' + esc(s.level) + '</span>' + (done ? '<span class="pill pill-xs pill-green">✓ Đã luyện</span>' : '') + '</div><b>' + esc(s.title) + '</b><span>' + esc(s.context) + '</span></div><div class="tl-go">' + ICON.chev + '</div></a>';
      }).join('');
    } else {
      list = WRITING.map((w) => {
        const st = state.writing[w.id] || {};
        return '<a class="card comm-card" href="#/write/' + w.id + '"><div class="comm-ico">' + (w.type === 'Email' ? '✉️' : w.type === 'Thông báo' ? '📢' : '💬') + '</div><div class="comm-main"><div class="comm-top"><span class="pill pill-xs pill-amber">' + esc(w.type) + ' · Tuần ' + w.week + '</span><span class="pill pill-xs pill-slate">' + w.minWords + '+ từ</span>' + (st.done ? '<span class="pill pill-xs pill-green">✓ Đã viết</span>' : st.text ? '<span class="pill pill-xs pill-amber">Có bản nháp</span>' : '') + '</div><b>' + esc(w.title) + '</b><span>' + esc(w.prompt) + '</span></div><div class="tl-go">' + ICON.chev + '</div></a>';
      }).join('');
    }
    const html =
      '<div class="wrap">' +
        '<div class="card comm-head">' +
          '<div class="eyebrow">Giao tiếp thực tế nơi làm việc</div>' +
          '<h1 class="page-title">Nói & viết tự tin hơn mỗi ngày</h1>' +
          '<p class="muted">TOEIC không chỉ là điểm số — đây là 24 tình huống nói và 12 bài viết công sở thực tế, được xếp vào các ngày Chủ nhật và ngày học trong lộ trình. Hãy nói to, viết thật và ghi âm lại để thấy mình tiến bộ.</p>' +
          '<div class="road-stats"><div><b>' + speakDone + '/24</b><span>bài nói đã luyện</span></div><div><b>' + writeDone + '/12</b><span>bài viết đã xong</span></div></div>' +
        '</div>' +
        '<div class="seg">' +
          '<button class="seg-btn' + (tab === 'speak' ? ' active' : '') + '" data-tab="speak">🗣️ Luyện nói (' + SCEN.length + ')</button>' +
          '<button class="seg-btn' + (tab === 'write' ? ' active' : '') + '" data-tab="write">✍️ Luyện viết (' + WRITING.length + ')</button>' +
        '</div>' +
        '<div class="comm-list">' + list + '</div>' +
      '</div>';
    return {
      top: { title: 'Giao tiếp thực tế', back: '#/more' }, active: 'more', html: html,
      bind: function (root) {
        $$('.seg-btn[data-tab]', root).forEach((b) => b.addEventListener('click', () => { commTab = b.getAttribute('data-tab'); renderRoute({ keepScroll: true }); }));
      }
    };
  }

  const ASR_LANGS = [['en-US', '🇺🇸 Tiếng Anh – Mỹ (en-US)'], ['en-GB', '🇬🇧 Tiếng Anh – Anh (en-GB)'], ['en-AU', '🇦🇺 Tiếng Anh – Úc (en-AU)']];
  function speakScoreChips(rec) {
    let h = '';
    if (rec && rec.free && typeof rec.free.score === 'number') h += '<span class="pill pill-indigo">🎯 Nói tự do: ' + rec.free.score + '/100</span>';
    const ph = (rec && rec.phrases) || {};
    const vals = Object.keys(ph).map((k) => ph[k] && ph[k].score).filter((v) => typeof v === 'number');
    if (vals.length) h += '<span class="pill pill-violet">🎤 Câu mẫu tốt nhất: ' + Math.max.apply(null, vals) + '/100</span>';
    return h;
  }
  function phraseResultHTML(r, heardRaw) {
    const words = r.tags.map((t) => '<span class="' + (t.ok ? 'ok' : 'miss') + '">' + esc(t.w) + '</span>').join(' ');
    const extra = r.extras && r.extras.length ? '<div class="asr-extra">Từ thêm (chưa có trong câu mẫu): ' + r.extras.map((w) => '<span>' + esc(w) + '</span>').join(' ') + '</div>' : '';
    return '<div class="asr-head"><span class="score-pill ' + r.band.cls + '">' + r.score + '/100</span><b>' + r.band.label + '</b><span class="asr-meta">Khớp ' + r.matched + '/' + r.total + ' từ</span></div>' +
      '<div class="asr-words" aria-label="So sánh từng từ với câu mẫu">' + words + '</div>' + extra +
      '<div class="asr-heard">Trình duyệt nghe được: “' + esc(heardRaw) + '”</div>' +
      '<p class="asr-tip">' + esc(r.band.tip) + '</p>';
  }
  function freeResultHTML(r) {
    const m = (icon, label, pct, sub) => '<div class="asr-metric"><div class="asr-metric-top"><span>' + icon + ' ' + label + '</span><b>' + pct + '%</b></div><div class="bar"><div class="bar-fill ' + (pct >= 80 ? 'green' : pct >= 55 ? 'amber' : 'rose') + '" style="width:' + Math.max(0, Math.min(100, pct)) + '%"></div></div><span class="asr-metric-sub">' + esc(sub) + '</span></div>';
    const used = (r.usedTerms || []).map((t) => '<span class="term-chip ok">✓ ' + esc(t) + '</span>').join(' ');
    const missing = (r.missingTerms || []).map((t) => '<span class="term-chip miss">+ ' + esc(t) + '</span>').join(' ');
    const secTxt = r.seconds ? fmtClock(r.seconds) : 'chưa ghi âm';
    return '<div class="asr-head"><span class="score-pill ' + (r.band ? r.band.cls : 'indigo') + '">' + r.score + '/100</span><b>' + esc(r.band ? r.band.label : '') + '</b><span class="asr-meta">' + r.words + ' từ · ' + secTxt + (r.wpm ? ' · ' + r.wpm + ' từ/phút' : '') + '</span></div>' +
      '<div class="asr-metrics">' +
        m('🗣️', 'Trôi chảy', r.fluency, r.wpm ? r.wpm + ' từ/phút (tốt: 80–130)' : 'chấm theo chữ đã gõ') +
        m('📌', 'Ý chính', r.coverage, (r.usedTerms || []).length + '/' + (r.totalTerms || 0) + ' từ khóa') +
        m('⏱️', 'Thời lượng', r.length, secTxt + ' / mục tiêu') +
      '</div>' +
      (r.totalTerms ? '<div class="asr-terms"><div class="asr-terms-lbl">Từ khóa nên có <span>(xanh: đã dùng · xám: nên thêm)</span></div><div class="term-list">' + (used ? used + ' ' : '') + missing + '</div></div>' : '') +
      (r.fillers || r.repeats ? '<div class="asr-note">Từ đệm: ' + r.fillers + ' · Lặp từ: ' + r.repeats + ' (trừ ' + (r.fillerPenalty || 0) + ' điểm)</div>' : '') +
      '<p class="asr-tip">' + esc(r.tip || '') + '</p>';
  }
  function viewSpeak(parts, qs) {
    const id = Math.max(1, Math.min(SCEN.length, Number(parts[1]) || 1));
    const sc = SCEN[id - 1];
    const taskDay = Number(qs.day) || 0, taskKey = qs.task || '';
    const showTaskBar = !!(taskDay && taskKey);
    const isTaskDone = showTaskBar && taskDone(taskDay, taskKey);
    const rec = state.speaking[id] || {};
    const isDone = !!rec.done;
    const asrOk = ASR.supported();
    const rubric = SPEAK_RUBRICS[id] || {};
    const freeRec = rec.free || null;
    const curLang = state.settings.asrLang || 'en-US';
    const html =
      '<div class="wrap">' +
        (showTaskBar ? '<div class="notice ' + (isTaskDone ? 'notice-green' : 'notice-indigo') + ' task-bar"><span>' + (isTaskDone ? '✅ Đã ghi nhận hoạt động “Giao tiếp” cho Ngày ' + taskDay + '.' : '🗣️ Hoạt động Ngày ' + taskDay + ': luyện nói tình huống này 45–60 giây và ghi âm lại (nếu được).') + '</span>' + (isTaskDone ? '' : '<span class="pill pill-indigo">Hoàn thành bên dưới nhé</span>') + '</div>' : '') +
        '<div class="card speak-head">' +
          '<div class="eyebrow">Luyện nói · Tình huống ' + id + '/' + SCEN.length + '</div>' +
          '<div class="speak-title"><span class="speak-emoji">' + sc.icon + '</span><div><h1 class="page-title">' + esc(sc.title) + '</h1><div class="chips-row"><span class="pill pill-violet">Trình độ ' + esc(sc.level) + '</span><span class="pill pill-slate">' + esc(sc.context) + '</span>' + (isDone ? '<span class="pill pill-green">✓ Đã luyện ' + (rec.at ? fmtDT(rec.at) : '') + '</span>' : '') + speakScoreChips(rec) + '</div></div></div>' +
          '<div class="tip-box"><b>💡 Mẹo:</b> ' + esc(sc.tip) + '</div>' +
        '</div>' +
        '<div class="card">' +
          '<div class="card-head"><div><h2 class="card-title">🗂️ Cụm từ hữu ích</h2><p class="muted">' + (asrOk ? 'Bấm 🔊 để nghe mẫu, rồi bấm 🎤 Nói để được chấm từng từ (shadowing có điểm).' : 'Bấm 🔊 để nghe từng câu, hoặc nghe cả đoạn rồi nhắc lại (shadowing).') + '</p></div><button class="btn btn-soft btn-sm" data-act="say-all">🔊 Nghe tất cả</button></div>' +
          '<ul class="phrase-list">' + sc.phrases.map((p, i) => '<li class="phrase-row"><div class="phrase-main"><b>' + esc(p[0]) + '</b><span>' + esc(p[1]) + '</span></div><div class="phrase-acts"><button class="icon-btn say" data-act="say" data-text="' + esc(p[0]) + '" aria-label="Nghe câu ' + (i + 1) + '">' + ICON.speaker + '</button>' + (asrOk ? '<button class="btn btn-soft btn-sm phrase-mic" data-act="mic-phrase" data-pi="' + i + '" type="button">🎤 Nói</button>' : '') + '</div><div class="asr-result" data-res="' + i + '" hidden></div></li>').join('') + '</ul>' +
        '</div>' +
        '<div class="card">' +
          '<h2 class="card-title">🎯 Nhiệm vụ của bạn</h2>' +
          '<p class="speak-prompt">' + esc(sc.prompt) + '</p>' +
          '<div class="sample-box"><div class="sample-head"><b>Bài mẫu tham khảo</b><button class="btn btn-ghost btn-sm" data-act="toggle-sample">Xem bài mẫu</button></div><div id="sampleBody" hidden><p class="sample-text">' + esc(sc.sample) + '</p><button class="btn btn-soft btn-sm" data-act="say-sample">🔊 Nghe bài mẫu</button></div></div>' +
        '</div>' +
        '<div class="card" id="asrCard">' +
          '<div class="card-head"><div><h2 class="card-title">🎯 Chấm điểm nói bằng nhận diện giọng nói</h2><p class="muted">Bấm 🎤 ở từng cụm từ để chấm độ khớp với câu mẫu, hoặc nói tự do theo đề bài để chấm độ trôi chảy & ý chính. Cách chấm dựa trên lời nói mà trình duyệt nhận dạng được (giống các app luyện nói phổ biến) — không chấm từng âm tiết, nên hãy kết hợp nghe lại bản ghi để tự tin hơn.</p></div>' +
            (asrOk ? '<label class="asr-lang"><span>Giọng nhận diện</span><select id="asrLang">' + ASR_LANGS.map((l) => '<option value="' + l[0] + '"' + (l[0] === curLang ? ' selected' : '') + '>' + l[1] + '</option>').join('') + '</select></label>' : '') +
          '</div>' +
          (!asrOk
            ? '<div class="asr-unsupported"><b>⚠️ Trình duyệt này chưa hỗ trợ nhận diện giọng nói.</b><p>Hãy mở app bằng <b>Chrome, Edge hoặc Safari bản mới</b> (trên điện thoại/iPhone cũng được) để dùng tính năng chấm điểm nói. Trong lúc chờ, bạn vẫn có thể dùng phần <b>ghi âm + tự đánh giá</b> bên dưới — hoặc luyện thêm với ELSA Speak/YouGlish trong mục Tài nguyên.</p></div>'
            : '<div class="asr-free">' +
                '<div class="asr-free-title"><b>🎤 Nói tự do theo đề bài</b><span class="pill pill-slate">Mục tiêu: ' + (rubric.minSec || 45) + '+ giây</span></div>' +
                '<div class="rec-box"><button class="btn btn-primary btn-lg" id="asrFreeBtn" type="button">🎤 Bắt đầu nói tự do</button><span class="rec-timer" id="asrFreeTimer">0:00</span></div>' +
                '<div class="asr-live" id="asrLive">Nhấn nút để bắt đầu. Hãy nói tự nhiên theo đề bài trong ' + (rubric.minSec || 45) + '+' + ' giây — không cần học thuộc bài mẫu.</div>' +
                '<label class="field asr-edit"><span>Bản ghi lời bạn nói (có thể sửa nếu trình duyệt nghe nhầm rồi bấm chấm lại)</span><textarea id="asrText" rows="3" placeholder="Lời nói sẽ hiện ở đây…">' + esc(freeRec && freeRec.transcript ? freeRec.transcript : '') + '</textarea></label>' +
                '<div class="asr-actions"><button class="btn btn-soft" id="asrScoreBtn" type="button">📊 Chấm điểm bài nói</button><button class="btn btn-ghost btn-sm" id="asrClearBtn" type="button">Xoá bản ghi lời nói</button></div>' +
                '<div id="asrFreeResult" class="asr-summary">' + (freeRec && typeof freeRec.score === 'number' ? freeResultHTML(freeRec) : '') + '</div>' +
              '</div>') +
        '</div>' +
        '<div class="card">' +
          '<h2 class="card-title">🎙️ Ghi âm & tự đánh giá</h2>' +
          '<p class="muted">Hãy nói to, rõ trong 45–60 giây. Bạn có thể ghi âm để nghe lại (cần cấp quyền micro), hoặc tự nói và tự đánh giá nếu thiết bị không hỗ trợ.</p>' +
          '<div class="rec-box"><button class="btn btn-primary btn-lg" id="recBtn" type="button">🎙 Bắt đầu ghi âm</button><span class="rec-timer" id="recTimer">0:00</span></div>' +
          '<div class="rec-status" id="recStatus">Sẵn sàng khi bạn sẵn sàng! Hít một hơi thật sâu rồi bắt đầu nói nhé.</div>' +
          '<div class="rec-playback" id="recPlayback" hidden><audio id="recAudio" controls></audio><button class="btn btn-ghost btn-sm" type="button" id="recDel">Xoá bản ghi</button></div>' +
          '<div class="check-list">' +
            '<label class="check-item"><input type="checkbox" id="ck1"><span>Tôi đã nói to ít nhất 45–60 giây</span></label>' +
            '<label class="check-item"><input type="checkbox" id="ck2"><span>Tôi đã dùng ít nhất 3 cụm từ trong bài</span></label>' +
            '<label class="check-item"><input type="checkbox" id="ck3"><span>Tôi đã nghe lại (hoặc tự nhẩm lại) và sửa lỗi phát âm</span></label>' +
          '</div>' +
          '<button class="btn btn-primary btn-block" id="speakDoneBtn" type="button">' + (isDone ? '🔄 Cập nhật / luyện lại xong' : '✅ Hoàn thành bài nói này') + '</button>' +
        '</div>' +
        '<div class="day-nav">' +
          (id > 1 ? '<a class="btn btn-ghost" href="#/speak/' + (id - 1) + '">← Tình huống ' + (id - 1) + '</a>' : '<span></span>') +
          '<a class="btn btn-soft" href="#/comm">Tất cả tình huống</a>' +
          (id < SCEN.length ? '<a class="btn btn-ghost" href="#/speak/' + (id + 1) + '">Tình huống ' + (id + 1) + ' →</a>' : '<span></span>') +
        '</div>' +
      '</div>';
    return {
      top: { title: 'Luyện nói', back: '#/comm' }, active: 'more', html: html,
      bind: function (root) {
        const saveSpeak = (patch) => {
          const cur = state.speaking[id] || {};
          state.speaking[id] = Object.assign({}, cur, patch, { at: new Date().toISOString() });
          save();
        };
        $$('[data-act="say"]', root).forEach((b) => b.addEventListener('click', () => say(b.getAttribute('data-text'), b)));
        const sa = $('[data-act="say-all"]', root);
        if (sa) sa.addEventListener('click', () => { sa.classList.add('playing'); speakSeq(sc.phrases.map((p, i) => ({ text: p[0], voice: i % 2 ? 'male' : 'female', pause: 420 }))).then(() => sa.classList.remove('playing'), () => sa.classList.remove('playing')); });
        const ts = $('[data-act="toggle-sample"]', root);
        if (ts) ts.addEventListener('click', () => { const body = $('#sampleBody', root); body.hidden = !body.hidden; ts.textContent = body.hidden ? 'Xem bài mẫu' : 'Ẩn bài mẫu'; });
        const ss = $('[data-act="say-sample"]', root);
        if (ss) ss.addEventListener('click', () => { ss.classList.add('playing'); speakSeq([{ text: sc.sample.replace(/\s+/g, ' '), pause: 200 }]).then(() => ss.classList.remove('playing'), () => ss.classList.remove('playing')); });
        const rb = $('#recBtn', root);
        if (rb) rb.addEventListener('click', () => Rec.toggle());
        const rd = $('#recDel', root);
        if (rd) rd.addEventListener('click', () => { Rec.cleanup(); const wrap = $('#recPlayback', root); if (wrap) wrap.hidden = true; const st = $('#recStatus', root); if (st) st.textContent = 'Đã xoá bản ghi. Bạn có thể ghi âm lại bất cứ lúc nào.'; const tm = $('#recTimer', root); if (tm) tm.textContent = '0:00'; });

        /* --- Nhận diện giọng nói: chọn giọng --- */
        const langSel = $('#asrLang', root);
        if (langSel) langSel.addEventListener('change', () => { state.settings.asrLang = langSel.value; save(); });

        const freeBtn = $('#asrFreeBtn', root), freeTimer = $('#asrFreeTimer', root), live = $('#asrLive', root);
        const taAsr = $('#asrText', root), scoreBtn = $('#asrScoreBtn', root), resBox = $('#asrFreeResult', root), clearAsr = $('#asrClearBtn', root);
        let freeActive = false, freeStart = 0, freeTick = null, freeMax = null, freeFinal = '', freeInterim = '', freeSession = 0, freeErr = '', freeCurSess = 0;
        let freeLastSec = (freeRec && freeRec.seconds) || 0;
        const nowLang = () => (langSel && langSel.value) || state.settings.asrLang || 'en-US';
        const runFreeScore = () => {
          const txt = (taAsr && taAsr.value ? taAsr.value : '').replace(/\s+/g, ' ').trim();
          if (!txt) { toast('Chưa có nội dung để chấm. Hãy nói hoặc gõ lời nói của bạn.', 'err'); return null; }
          const sec = freeActive && freeStart ? Math.floor((Date.now() - freeStart) / 1000) : freeLastSec;
          const r = scoreFree(sc.sample, txt, rubric, sec);
          r.transcript = txt; r.checkedAt = new Date().toISOString();
          if (resBox) resBox.innerHTML = freeResultHTML(r);
          saveSpeak({ free: r });
          return r;
        };
        const cancelFreeUI = () => {
          if (!freeActive && !freeTick && !freeMax) return;
          freeSession++; freeActive = false;
          if (freeTick) { clearInterval(freeTick); freeTick = null; }
          if (freeMax) { clearTimeout(freeMax); freeMax = null; }
          if (freeBtn) { freeBtn.innerHTML = '🎤 Bắt đầu nói tự do'; freeBtn.classList.remove('recording'); }
          if (live) { live.classList.remove('err'); live.textContent = 'Đã dừng nghe. Bấm nút để bắt đầu lại.'; }
        };
        const finishFree = (payload) => {
          freeSession++; freeActive = false;
          try { ASR.abort(); } catch (e) { /* ignore */ }
          if (freeTick) { clearInterval(freeTick); freeTick = null; }
          if (freeMax) { clearTimeout(freeMax); freeMax = null; }
          const sec = freeStart ? Math.floor((Date.now() - freeStart) / 1000) : 0;
          freeLastSec = sec;
          if (freeTimer) freeTimer.textContent = fmtClock(sec);
          if (freeBtn) { freeBtn.innerHTML = '🎤 Nói lại'; freeBtn.classList.remove('recording'); }
          const txt = ((((payload && payload.final) || freeFinal || '') + ' ' + ((payload && payload.interim) || freeInterim || '')).replace(/\s+/g, ' ')).trim();
          if (taAsr && txt) taAsr.value = txt;
          if (!txt) {
            if (live) { live.classList.add('err'); live.textContent = '⚠️ ' + (freeErr || 'Chưa nghe được nội dung nào. Hãy thử lại gần micro hơn hoặc kiểm tra quyền micro.'); }
            return;
          }
          if (live) { live.classList.remove('err'); live.textContent = '✅ Đã ghi nhận ' + fmtClock(sec) + ' lời nói. Bạn có thể sửa lại chữ bên dưới nếu trình duyệt nghe nhầm rồi bấm “Chấm điểm bài nói”.'; }
          runFreeScore();
        };
        const requestFreeStop = (sess) => {
          if (!freeActive || sess !== freeSession) return;
          if (freeBtn) freeBtn.innerHTML = '⏳ Đang chấm…';
          if (ASR.listening) {
            ASR.stop();
            /* Một số trình duyệt không bắn onend sau stop() → chốt kết quả sau 2,5 giây */
            setTimeout(() => {
              if (freeActive && sess === freeSession) finishFree({ final: freeFinal, interim: freeInterim, errored: false });
            }, 2500);
          } else finishFree({ final: freeFinal, interim: freeInterim, errored: false });
        };
        if (freeBtn) freeBtn.addEventListener('click', () => {
          if (freeActive) { requestFreeStop(freeCurSess || freeSession); return; }
          if (Rec.active) Rec.stop();
          stopSpeaking();
          ASR.abort();
          $$('.asr-result', root).forEach((el) => { if ($('.asr-listening', el)) { el.hidden = true; el.innerHTML = ''; } });
          $$('[data-act="mic-phrase"]', root).forEach((b) => { b.classList.remove('recording'); b.innerHTML = '🎤 Nói'; });
          const sess = ++freeSession; freeCurSess = sess;
          freeActive = true; freeStart = Date.now(); freeFinal = ''; freeInterim = ''; freeErr = ''; freeLastSec = 0;
          if (resBox) resBox.innerHTML = '';
          if (freeBtn) { freeBtn.innerHTML = '⏹ Dừng & chấm điểm'; freeBtn.classList.add('recording'); }
          if (live) { live.classList.remove('err'); live.textContent = '🎧 Đang nghe… Hãy nói tự nhiên theo đề bài.'; }
          freeTick = setInterval(() => { if (freeTimer) freeTimer.textContent = fmtClock(Math.floor((Date.now() - freeStart) / 1000)); }, 250);
          freeMax = setTimeout(() => { if (freeActive && sess === freeSession) requestFreeStop(sess); }, 120000);
          ASR.start({
            continuous: true, lang: nowLang(),
            onInterim: (interim, final) => {
              if (sess !== freeSession) return;
              freeInterim = interim; freeFinal = final || freeFinal;
              const cur = (freeFinal + ' ' + interim).replace(/\s+/g, ' ').trim();
              if (live) live.textContent = cur || '🎧 Đang nghe… Hãy nói tự nhiên theo đề bài.';
              if (taAsr) taAsr.value = cur;
            },
            onError: (code) => { if (sess !== freeSession) return; freeErr = asrErrMsg(code); finishFree({ final: freeFinal, interim: freeInterim, errored: true }); },
            onEnd: (p) => { if (sess !== freeSession) return; finishFree(p); }
          });
        });
        if (scoreBtn) scoreBtn.addEventListener('click', runFreeScore);
        if (clearAsr) clearAsr.addEventListener('click', () => {
          if (freeActive) { cancelFreeUI(); ASR.abort(); }
          if (taAsr) taAsr.value = '';
          freeLastSec = 0;
          if (resBox) resBox.innerHTML = '';
          if (live) { live.classList.remove('err'); live.textContent = 'Đã xoá. Bấm nút để bắt đầu lại nhé.'; }
          const cur = state.speaking[id] || {};
          if (cur.free) { const next = Object.assign({}, cur); delete next.free; state.speaking[id] = next; save(); }
        });

        /* --- Nhận diện giọng nói: luyện từng cụm từ (shadowing có điểm) --- */
        const micBtns = $$('[data-act="mic-phrase"]', root);
        micBtns.forEach((btn) => btn.addEventListener('click', () => {
          const pi = Number(btn.getAttribute('data-pi'));
          const resEl = $('.asr-result[data-res="' + pi + '"]', root);
          if (btn.classList.contains('recording')) { stopPhrase(); return; }
          if (Rec.active) Rec.stop();
          cancelFreeUI();
          stopSpeaking();
          ASR.abort();
          micBtns.forEach((b) => { b.classList.remove('recording'); b.innerHTML = '🎤 Nói'; });
          $$('.asr-result', root).forEach((el) => { if ($('.asr-listening', el)) { el.hidden = true; el.innerHTML = ''; } });
          const target = sc.phrases[pi][0];
          let done = false, maxTimer = null, heardFinal = '';
          const setRes = (html) => { if (resEl) { resEl.hidden = false; resEl.innerHTML = html; } };
          const finish = (payload) => {
            if (done) return; done = true;
            try { ASR.abort(); } catch (e) { /* ignore */ }
            if (maxTimer) { clearTimeout(maxTimer); maxTimer = null; }
            btn.classList.remove('recording'); btn.innerHTML = '🎤 Nói lại';
            if (payload.errored && !payload.final) { setRes('<div class="asr-err">⚠️ ' + esc(payload.errorMsg || 'Không nhận diện được. Hãy thử lại.') + '</div>'); return; }
            const txt = String(payload.final || '').replace(/\s+/g, ' ').trim();
            if (!txt) { setRes('<div class="asr-err">Không nghe thấy nội dung nào. Hãy nói to hơn, gần micro hơn rồi thử lại nhé.</div>'); return; }
            const r = scorePhrase(target, txt);
            setRes(phraseResultHTML(r, txt));
            const cur = state.speaking[id] || {};
            const ph = Object.assign({}, cur.phrases || {});
            if (!ph[pi] || r.score > ph[pi].score) { ph[pi] = { score: r.score, at: new Date().toISOString(), heard: txt }; saveSpeak({ phrases: ph }); }
          };
          const stopPhrase = () => {
            if (done) return;
            btn.innerHTML = '⏳…';
            try { ASR.stop(); } catch (e) { /* ignore */ }
            setTimeout(() => { if (!done) finish({ final: heardFinal, errored: false }); }, 2500);
          };
          btn.classList.add('recording'); btn.innerHTML = '⏹ Dừng';
          setRes('<div class="asr-listening">🎧 Đang nghe… Hãy nói to, rõ: <b>' + esc(target) + '</b><div class="asr-interim"></div></div>');
          maxTimer = setTimeout(() => { if (ASR.listening) stopPhrase(); }, 15000);
          ASR.start({
            continuous: false, lang: nowLang(),
            onInterim: (interim, final) => {
              heardFinal = final || heardFinal;
              const el = resEl && $('.asr-interim', resEl); if (el) el.textContent = (heardFinal + ' ' + interim).replace(/\s+/g, ' ').trim();
            },
            onError: (code) => { if (done) return; finish({ final: '', errored: true, errorMsg: asrErrMsg(code) }); },
            onEnd: (p) => finish({ final: p.final || heardFinal, errored: p.errored })
          });
        }));

        if (rec.checks) { ['ck1', 'ck2', 'ck3'].forEach((k, i) => { const el = $('#' + k, root); if (el) el.checked = !!rec.checks[i]; }); }
        const doneBtn = $('#speakDoneBtn', root);
        if (doneBtn) doneBtn.addEventListener('click', () => {
          const checks = ['ck1', 'ck2', 'ck3'].map((k) => { const el = $('#' + k, root); return !!(el && el.checked); });
          Rec.stop();
          try { ASR.abort(); } catch (e) { /* ignore */ }
          const cur = state.speaking[id] || {};
          state.speaking[id] = Object.assign({}, cur, { done: true, at: new Date().toISOString(), checks: checks });
          save();
          toast('🎉 Tuyệt vời! Bạn vừa luyện nói xong tình huống “' + sc.title + '”.', 'ok');
          celebrate(false);
          if (showTaskBar && !isTaskDone) markTask(taskDay, taskKey, { silent: true });
          renderRoute({ keepScroll: true });
        });
      }
    };
  }

  /* ------------------------------------------------------------------------
     Chấm điểm viết tự động: tiêu chí đề bài + bố cục + ngôn ngữ + trình bày
     ------------------------------------------------------------------------ */
  function analyzeWriting(text, w) {
    w = w || {};
    const raw = String(text || '').replace(/\r\n/g, '\n');
    const trimmed = raw.trim();
    const words = countWords(trimmed);
    const minWords = Number(w.minWords) || 50;
    const rubric = WRITE_RUBRICS[w.id] || { checks: [] };
    const paragraphs = trimmed ? trimmed.split(/\n\s*\n/).filter((p) => countWords(p) > 1).length : 0;
    const nonEmptyLines = trimmed ? trimmed.split('\n').map((l) => l.trim()).filter(Boolean) : [];
    const isEmail = w.type === 'Email';
    /* Bảo vệ viết tắt trước khi tách câu / kiểm tra dấu câu */
    const prot = raw
      .replace(/\b(a|p)\.m\./gi, '$1m')
      .replace(/\b(mr|mrs|ms|dr|prof|st|vs|etc|e\.g|i\.e)\./gi, '$1');
    const body = prot
      .replace(/^[ \t]*subject[ \t]*:.*$/gim, '')
      .replace(/^[ \t]*(dear|hi|hello|good (morning|afternoon|evening))[^\n]*$/gim, '')
      .replace(/^[ \t]*(best regards|kind regards|regards|sincerely|yours sincerely|thanks|thank you|cheers|take care|best)[,!.]?[ \t]*$/gim, '');
    const sentSegs = body.split(/[.!?]+|\n+/).map((s) => s.replace(/^[\s,;:–-]+|[\s,;:–-]+$/g, '')).filter((s) => countWords(s) >= 2);
    const sentenceCount = sentSegs.length;
    const longSentences = sentSegs.filter((s) => countWords(s) > 30).length;
    const avgSentence = sentenceCount ? Math.round(words / sentenceCount) : 0;

    /* 1) Nội dung: tiêu chí đề bài (70%) + độ dài (30%) */
    const contentChecks = (rubric.checks || []).map((c) => {
      let ok = false;
      try { ok = c.any.some((src) => new RegExp(src, 'i').test(trimmed)); } catch (e) { ok = false; }
      return { label: c.label, ok: ok, group: 'content' };
    });
    const maxWordsM = /\((\d+)\s*[–-]\s*(\d+)\s*từ\)/.exec(w.prompt || '');
    const maxWords = maxWordsM ? Number(maxWordsM[2]) : 0;
    let lenPct = words ? Math.round(Math.max(0, Math.min(1, words / minWords)) * 100) : 0;
    if (words >= minWords && maxWords && words > maxWords * 1.4) lenPct = 85;
    const rubricPct = contentChecks.length ? Math.round(contentChecks.filter((c) => c.ok).length / contentChecks.length * 100) : (words >= minWords ? 100 : 0);
    const contentPct = words ? (contentChecks.length ? Math.round(rubricPct * 0.7 + lenPct * 0.3) : lenPct) : 0;

    /* 2) Bố cục */
    const hasGreeting = /^(dear|hi|hello|good (morning|afternoon|evening))\b/im.test(trimmed);
    const hasSubject = /(^|\n)\s*subject\s*:/i.test(trimmed);
    const tail = nonEmptyLines.slice(-2).join(' ');
    const hasClosing = /(regards|sincerely|thank|questions|contact|cooperation|cheers|take care|best wishes|feel free|look forward|let me know|appreciate)/i.test(tail);
    const orgChecks = [];
    if (isEmail) {
      orgChecks.push({ label: 'Có dòng tiêu đề (Subject:)', ok: hasSubject });
      orgChecks.push({ label: 'Có lời chào (Dear/Hi/Hello…)', ok: hasGreeting });
      orgChecks.push({ label: 'Có lời kết / lời kêu gọi rõ ràng', ok: hasClosing });
      orgChecks.push({ label: 'Chia đoạn rõ ràng (ít nhất 2 đoạn)', ok: paragraphs >= 2 });
    } else if (w.type === 'Thông báo') {
      orgChecks.push({ label: 'Có tiêu đề ngắn gọn ở dòng đầu', ok: nonEmptyLines.length > 0 && countWords(nonEmptyLines[0]) <= 10 && !/[.!?]$/.test(nonEmptyLines[0]) });
      orgChecks.push({ label: 'Nêu rõ đối tượng / yêu cầu', ok: /(all employees|employees|staff|everyone|required|must|please)/i.test(trimmed) });
      orgChecks.push({ label: 'Có lời kết / thông tin liên hệ', ok: hasClosing });
      orgChecks.push({ label: 'Chia đoạn rõ ràng (ít nhất 2 đoạn)', ok: paragraphs >= 2 });
    } else {
      orgChecks.push({ label: 'Có lời chào mở đầu (Hi/Hello/Dear…)', ok: hasGreeting });
      orgChecks.push({ label: 'Có lời cảm ơn / kết thúc', ok: hasClosing });
      orgChecks.push({ label: 'Có ít nhất 2 câu hoàn chỉnh', ok: sentenceCount >= 2 });
      orgChecks.push({ label: 'Câu không quá dài (≤ 30 từ)', ok: sentenceCount > 0 && longSentences === 0 });
    }
    const linkers = (trimmed.match(/\b(however|therefore|moreover|in addition|furthermore|first(ly)?|second(ly)?|finally|because|so that|as a result|for example|please|feel free|could you|would you|look forward to|appreciate|let me know)\b/gi) || []).length;
    orgChecks.push({ label: 'Dùng từ nối / cụm từ lịch sự đa dạng (≥ 2)', ok: linkers >= 2 });
    const orgPct = Math.round(orgChecks.filter((c) => c.ok).length / orgChecks.length * 100);

    /* 3) Ngôn ngữ */
    const issues = [];
    let langPenalty = 0;
    const bodyNoSubject = prot.replace(/^[ \t]*subject[ \t]*:.*$/gim, '');
    const lowerI = (bodyNoSubject.match(/(^|[\s(])i(?=[\s.,!?;:)'"]|$)/g) || []).length;
    const caseSegs = (body.replace(/\n+/g, '. ').match(/[^.!?]+/g) || []).map((s) => s.trim()).filter((s) => /[A-Za-z]/.test(s));
    const lowerStarts = [];
    caseSegs.forEach((s) => { if (/^[a-z]/.test(s) && !/^(http|www|e\.g|i\.e)/.test(s)) lowerStarts.push(s.split(/\s+/).slice(0, 4).join(' ')); });
    const repeatMatches = trimmed.match(/\b([a-z]{2,})\s+\1\b/gi) || [];
    const aposMatches = trimmed.match(/\b(dont|doesnt|didnt|cant|couldnt|wont|wouldnt|shouldnt|isnt|arent|wasnt|werent|havent|hasnt|hadnt|im|ive|youre|youve|theyre|weve|thats|lets)\b/g) || [];
    const informal = trimmed.match(/\b(gonna|wanna|gotta|kinda|sorta|stuff)\b/gi) || [];
    const toneChars = (trimmed.toLowerCase().match(/[áàảãạắằẳẵặấầẩẫậéèẻẽẹếềểễệíìỉĩịóòỏõọốồổỗộớờởỡợúùủũụứừửữựýỳỷỹỵ]/g) || []).length;
    const hasViet = /[ăâđêôơư]/.test(trimmed.toLowerCase()) || toneChars >= 3;
    if (lowerI) { langPenalty += Math.min(12, lowerI * 4); issues.push({ sev: 'warn', msg: 'Đại từ “I” phải viết hoa (' + lowerI + ' chỗ đang viết thường).' }); }
    if (lowerStarts.length) { langPenalty += Math.min(12, lowerStarts.length * 4); issues.push({ sev: 'warn', msg: 'Có câu bắt đầu bằng chữ thường: “' + lowerStarts.slice(0, 2).join('”, “') + '”. Hãy viết hoa chữ đầu câu.' }); }
    if (repeatMatches.length) {
      langPenalty += Math.min(8, repeatMatches.length * 4);
      const uniqR = []; repeatMatches.forEach((x) => { const t = x.toLowerCase(); if (uniqR.indexOf(t) < 0) uniqR.push(t); });
      issues.push({ sev: 'warn', msg: 'Lặp từ liền nhau: ' + uniqR.slice(0, 3).join(', ') + '.' });
    }
    if (aposMatches.length) {
      langPenalty += Math.min(9, aposMatches.length * 3);
      const uniqA = []; aposMatches.forEach((x) => { if (uniqA.indexOf(x) < 0) uniqA.push(x); });
      issues.push({ sev: 'warn', msg: 'Thiếu dấu nháy trong từ rút gọn: ' + uniqA.slice(0, 4).join(', ') + ' → thêm dấu \' (hoặc viết đầy đủ: do not, I am…).' });
    }
    if (informal.length) {
      langPenalty += Math.min(8, informal.length * 4);
      const uniqI = []; informal.forEach((x) => { const t = x.toLowerCase(); if (uniqI.indexOf(t) < 0) uniqI.push(t); });
      issues.push({ sev: 'warn', msg: 'Từ quá thân mật trong văn bản công việc: ' + uniqI.join(', ') + ' → dùng từ trang trọng hơn.' });
    }
    if (hasViet) { langPenalty += 15; issues.push({ sev: 'err', msg: 'Bài có chứa ký tự tiếng Việt. Hãy viết hoàn toàn bằng tiếng Anh.' }); }
    if (longSentences) { langPenalty += Math.min(9, longSentences * 3); issues.push({ sev: 'warn', msg: longSentences + ' câu dài hơn 30 từ — hãy tách thành 2 câu ngắn cho dễ đọc.' }); }
    const langScore = words < 5 ? 0 : Math.max(0, 100 - langPenalty);

    /* 4) Trình bày */
    let mechPenalty = 0;
    const mechSrc = bodyNoSubject.replace(/https?:\/\/\S+|\S+@\S+/g, ' ');
    const noSpace = mechSrc.match(/[,;:!?][A-Za-z]|\.(?=[A-Za-z])/g) || [];
    const beforePunct = mechSrc.match(/[ \t]+[,.;:!?]/g) || [];
    const dblSpace = mechSrc.match(/[^\n ][ ]{2,}[^\n ]/g) || [];
    const endsOk = /[.!?)]\s*$/.test(trimmed) || /(regards|sincerely|thanks|thank you|cheers|take care|best)[,!.]?\s*\n+\s*[A-Za-z][A-Za-z .'-]{0,40}$/i.test(trimmed) || w.type === 'Tin nhắn' || w.type === 'Thông báo';
    if (noSpace.length) { mechPenalty += Math.min(12, noSpace.length * 4); issues.push({ sev: 'warn', msg: 'Thiếu khoảng trắng sau dấu câu: ' + noSpace.slice(0, 4).map((m) => '“…' + m + '…”').join(', ') + '.' }); }
    if (beforePunct.length) { mechPenalty += Math.min(8, beforePunct.length * 3); issues.push({ sev: 'warn', msg: 'Có khoảng trắng thừa trước dấu câu (' + beforePunct.length + ' chỗ).' }); }
    if (dblSpace.length) { mechPenalty += Math.min(4, dblSpace.length * 2); issues.push({ sev: 'warn', msg: 'Có ' + dblSpace.length + ' chỗ dùng 2 dấu cách liền nhau.' }); }
    if (words >= 5 && !endsOk) { mechPenalty += 6; issues.push({ sev: 'warn', msg: 'Cuối bài chưa có dấu câu hoặc lời ký tên rõ ràng.' }); }
    const mechScore = words < 5 ? 0 : Math.max(0, 100 - mechPenalty);
    if (words > 0 && words < minWords) issues.unshift({ sev: 'warn', msg: 'Bài mới có ' + words + ' từ, chưa đạt tối thiểu ' + minWords + ' từ. Hãy thêm 1–2 ý hoặc ví dụ cụ thể.' });
    if (words > 0 && maxWords && words > maxWords * 1.25) issues.push({ sev: 'warn', msg: 'Bài dài (' + words + ' từ) so với khuyến nghị ' + minWords + '–' + maxWords + ' từ. Email công việc nên ngắn gọn, đi thẳng vào ý.' });

    const total = words ? Math.max(0, Math.min(100, Math.round(0.35 * contentPct + 0.25 * orgPct + 0.25 * langScore + 0.15 * mechScore))) : 0;
    const band = total >= 85 ? { label: 'Rất tốt', cls: 'green' } : total >= 70 ? { label: 'Tốt', cls: 'indigo' } : total >= 55 ? { label: 'Khá — cần chỉnh vài điểm', cls: 'amber' } : { label: 'Cần cải thiện', cls: 'rose' };
    const checks = [{ label: 'Đủ độ dài tối thiểu (' + minWords + '+ từ)', ok: words >= minWords, group: 'content' }].concat(contentChecks, orgChecks);
    return {
      words: words, chars: trimmed.length, minWords: minWords, maxWords: maxWords, sentences: sentenceCount, paragraphs: paragraphs,
      avgSentence: avgSentence, longSentences: longSentences, linkers: linkers, total: total, band: band,
      scores: { content: contentPct, organization: orgPct, language: Math.round(langScore), mechanics: Math.round(mechScore) },
      checks: checks, issues: issues
    };
  }
  function writeEmptyHTML() {
    return '<div class="wr-empty"><b>✍️ Viết vài câu để nhận góp ý tự động</b><span>App sẽ chấm theo 4 tiêu chí: Nội dung (đủ ý theo đề), Bố cục (mở đầu – thân – kết), Ngôn ngữ (lỗi thường gặp) và Trình bày (dấu câu, khoảng trắng) — cập nhật ngay khi bạn gõ.</span></div>';
  }
  function writingFeedbackHTML(a, w) {
    const sub = (label, val) => '<div class="wr-sub"><div class="wr-sub-top"><span>' + label + '</span><b>' + val + '%</b></div><div class="bar"><div class="bar-fill ' + (val >= 80 ? 'green' : val >= 55 ? 'amber' : 'rose') + '" style="width:' + val + '%"></div></div></div>';
    const checks = a.checks.map((c) => '<li class="' + (c.ok ? 'ok' : 'bad') + '">' + (c.ok ? '✅' : '⚠️') + ' <span>' + esc(c.label) + '</span></li>').join('');
    const issues = a.issues.length
      ? '<div class="wr-issues"><b>🔧 Gợi ý chỉnh sửa</b><ul>' + a.issues.map((i) => '<li class="' + (i.sev || 'warn') + '">' + esc(i.msg) + '</li>').join('') + '</ul></div>'
      : '<div class="wr-good">🎉 Không phát hiện lỗi cơ bản nào. Hãy so với bài mẫu để học thêm cách diễn đạt tự nhiên hơn nhé!</div>';
    return '<div class="wr-head"><div class="wr-score ' + a.band.cls + '"><b>' + a.total + '</b><span>/100</span></div><div class="wr-head-main"><b>' + esc(a.band.label) + '</b><span>' + a.words + ' từ · ' + a.sentences + ' câu · ' + a.paragraphs + ' đoạn' + (a.avgSentence ? ' · ' + a.avgSentence + ' từ/câu' : '') + (a.linkers ? ' · ' + a.linkers + ' từ nối/cụm lịch sự' : '') + '</span></div></div>' +
      '<div class="wr-subs">' + sub('📌 Nội dung', a.scores.content) + sub('🧭 Bố cục', a.scores.organization) + sub('🔤 Ngôn ngữ', a.scores.language) + sub('✍️ Trình bày', a.scores.mechanics) + '</div>' +
      '<ul class="wr-checks">' + checks + '</ul>' + issues +
      '<p class="wr-note">Chấm tự động bằng bộ tiêu chí của đề + kiểm tra quy tắc cơ bản (mô hình tham khảo từ các app luyện viết như Write &amp; Improve, Grammarly). Không thay thế người chấm — hãy dùng thêm Write &amp; Improve (Cambridge) ở mục Tài nguyên nếu muốn góp ý ngữ pháp chuyên sâu.</p>';
  }

  function viewWrite(parts, qs) {
    const id = Math.max(1, Math.min(WRITING.length, Number(parts[1]) || 1));
    const w = WRITING[id - 1];
    const taskDay = Number(qs.day) || 0, taskKey = qs.task || '';
    const showTaskBar = !!(taskDay && taskKey);
    const isTaskDone = showTaskBar && taskDone(taskDay, taskKey);
    const st = state.writing[id] || {};
    const text = st.text || '';
    const isDone = !!st.done;
    const html =
      '<div class="wrap">' +
        (showTaskBar ? '<div class="notice ' + (isTaskDone ? 'notice-green' : 'notice-indigo') + ' task-bar"><span>' + (isTaskDone ? '✅ Đã ghi nhận hoạt động “Viết” cho Ngày ' + taskDay + '.' : '✍️ Hoạt động Ngày ' + taskDay + ': viết bài theo đề bên dưới (ít nhất ' + w.minWords + ' từ) rồi bấm Hoàn thành.') + '</span>' + (isTaskDone ? '' : '<span class="pill pill-indigo">Hoàn thành bên dưới nhé</span>') + '</div>' : '') +
        '<div class="card write-head">' +
          '<div class="eyebrow">Luyện viết · Tuần ' + w.week + ' · Bài ' + id + '/' + WRITING.length + '</div>' +
          '<h1 class="page-title">' + esc(w.title) + '</h1>' +
          '<div class="chips-row"><span class="pill pill-amber">' + esc(w.type) + '</span><span class="pill pill-slate">Tối thiểu ' + w.minWords + ' từ</span>' + (isDone ? '<span class="pill pill-green">✓ Đã hoàn thành ' + (st.at ? fmtDT(st.at) : '') + '</span>' : st.text ? '<span class="pill pill-amber">Có bản nháp</span>' : '') + (typeof st.score === 'number' ? '<span class="pill ' + (st.score >= 80 ? 'pill-green' : st.score >= 60 ? 'pill-amber' : 'pill-rose') + '">🎯 Tự chấm: ' + st.score + '/100</span>' : '') + '</div>' +
          '<div class="write-prompt"><b>Đề bài:</b> ' + esc(w.prompt) + '</div>' +
        '</div>' +
        '<div class="card">' +
          '<h2 class="card-title">🧭 Dàn ý gợi ý</h2>' +
          '<ol class="method-steps">' + w.outline.map((o) => '<li>' + esc(o) + '</li>').join('') + '</ol>' +
        '</div>' +
        '<div class="card">' +
          '<div class="card-head"><div><h2 class="card-title">✏️ Bài viết của bạn</h2><p class="muted">Tự động lưu nháp khi bạn gõ. Đừng sợ sai — viết xong rồi so với bài mẫu nhé!</p></div><span class="pill pill-xs pill-slate" id="wrSaved">' + (st.text ? 'Đã lưu nháp' : 'Chưa viết') + '</span></div>' +
          '<textarea id="wrText" class="write-area" rows="10" spellcheck="false" placeholder="Viết bài của bạn ở đây…">' + esc(text) + '</textarea>' +
          '<div class="wr-meter"><div class="wr-count"><b id="wrCount">' + countWords(text) + '</b> / ' + w.minWords + ' từ tối thiểu</div><div class="bar"><div class="bar-fill" id="wrBar" style="width:' + Math.min(100, Math.round(countWords(text) / w.minWords * 100)) + '%"></div></div></div>' +
          '<div class="today-actions">' +
            '<button class="btn btn-primary btn-block" id="wrDoneBtn" type="button">' + (isDone ? '🔄 Cập nhật bài viết' : '✅ Hoàn thành bài viết') + '</button>' +
            '<button class="btn btn-ghost btn-sm" id="wrClearBtn" type="button">Xoá nội dung</button>' +
          '</div>' +
        '</div>' +
        '<div class="card">' +
          '<div class="card-head"><div><h2 class="card-title">🔍 Chấm điểm &amp; góp ý tự động</h2><p class="muted">Phân tích theo 4 tiêu chí: Nội dung · Bố cục · Ngôn ngữ · Trình bày. Kết quả cập nhật ngay khi bạn viết.</p></div><span class="pill pill-xs pill-slate" id="wrScorePill">Chưa chấm</span></div>' +
          '<div id="wrFeedback"></div>' +
        '</div>' +
        '<div class="card">' +
          '<div class="card-head"><div><h2 class="card-title">📄 Bài mẫu tham khảo</h2><p class="muted">Chỉ xem sau khi bạn đã tự viết xong nhé — học từ cấu trúc và cụm từ hay của bài mẫu.</p></div><button class="btn btn-soft btn-sm" id="wrSampleBtn" type="button">Xem bài mẫu</button></div>' +
          '<div id="wrSampleBody" hidden><pre class="sample-pre">' + esc(w.sample) + '</pre><button class="btn btn-soft btn-sm" id="wrSayBtn" type="button">🔊 Nghe bài mẫu</button></div>' +
        '</div>' +
        '<div class="day-nav">' +
          (id > 1 ? '<a class="btn btn-ghost" href="#/write/' + (id - 1) + '">← Bài ' + (id - 1) + '</a>' : '<span></span>') +
          '<a class="btn btn-soft" href="#/comm?tab=write">Tất cả bài viết</a>' +
          (id < WRITING.length ? '<a class="btn btn-ghost" href="#/write/' + (id + 1) + '">Bài ' + (id + 1) + ' →</a>' : '<span></span>') +
        '</div>' +
      '</div>';
    return {
      top: { title: 'Luyện viết', back: '#/comm?tab=write' }, active: 'more', html: html,
      bind: function (root) {
        const ta = $('#wrText', root), cnt = $('#wrCount', root), bar = $('#wrBar', root), saved = $('#wrSaved', root);
        const fb = $('#wrFeedback', root), sp = $('#wrScorePill', root);
        let timer = null, lastAnalysis = null;
        const update = () => {
          const n = countWords(ta.value);
          cnt.textContent = n;
          const pct = Math.min(100, Math.round(n / w.minWords * 100));
          bar.style.width = pct + '%';
          bar.className = 'bar-fill' + (pct >= 100 ? ' green' : pct >= 50 ? ' amber' : '');
        };
        const renderCheck = () => {
          const v = ta ? ta.value : '';
          if (!fb) return null;
          if (countWords(v) < 2) {
            lastAnalysis = null;
            fb.innerHTML = writeEmptyHTML();
            if (sp) { sp.textContent = 'Chưa chấm'; sp.className = 'pill pill-xs pill-slate'; }
            return null;
          }
          const a = analyzeWriting(v, w);
          lastAnalysis = a;
          fb.innerHTML = writingFeedbackHTML(a, w);
          if (sp) { sp.textContent = a.total + '/100 · ' + a.band.label; sp.className = 'pill pill-xs ' + (a.total >= 80 ? 'pill-green' : a.total >= 60 ? 'pill-amber' : 'pill-rose'); }
          return a;
        };
        renderCheck();
        if (ta) {
          ta.addEventListener('input', () => {
            update();
            renderCheck();
            if (saved) saved.textContent = 'Đang lưu…';
            clearTimeout(timer);
            timer = setTimeout(() => {
              const cur = state.writing[id] || {};
              const a = lastAnalysis;
              state.writing[id] = { text: ta.value, at: new Date().toISOString(), done: !!cur.done, score: a ? a.total : null, scores: a ? a.scores : null };
              save();
              if (saved) saved.textContent = 'Đã lưu nháp ✓';
            }, 450);
          });
        }
        const saveNow = () => {
          clearTimeout(timer);
          if (!ta) return;
          const cur = state.writing[id] || {};
          const a = lastAnalysis;
          state.writing[id] = { text: ta.value, at: new Date().toISOString(), done: !!cur.done, score: a ? a.total : null, scores: a ? a.scores : null };
          save();
        };
        const doneBtn = $('#wrDoneBtn', root);
        if (doneBtn) doneBtn.addEventListener('click', () => {
          const n = countWords(ta.value);
          if (!n) { toast('Hãy viết vài câu trước khi hoàn thành nhé.', 'err'); ta.focus(); return; }
          if (n < w.minWords * 0.6 && !window.confirm('Bài viết mới có ' + n + ' từ (mục tiêu tối thiểu ' + w.minWords + ' từ). Bạn vẫn muốn đánh dấu hoàn thành chứ? Hãy thử viết thêm vài câu để luyện tập tốt hơn nhé!')) return;
          clearTimeout(timer);
          const a = renderCheck() || lastAnalysis;
          state.writing[id] = { text: ta.value, at: new Date().toISOString(), done: true, score: a ? a.total : null, scores: a ? a.scores : null };
          save();
          toast(a ? '🎉 Đã lưu bài viết! Điểm tự chấm: ' + a.total + '/100 — ' + a.band.label + '.' : '🎉 Đã lưu bài viết “' + w.title + '”!', 'ok');
          if (n >= w.minWords && (!a || a.total >= 70)) celebrate(false);
          if (showTaskBar && !isTaskDone) markTask(taskDay, taskKey, { silent: true });
          renderRoute({ keepScroll: true });
        });
        const clr = $('#wrClearBtn', root);
        if (clr) clr.addEventListener('click', () => {
          if (!ta.value.trim() || !window.confirm('Xoá toàn bộ nội dung bài viết này?')) return;
          ta.value = ''; update(); renderCheck(); saveNow(); if (saved) saved.textContent = 'Đã lưu nháp ✓';
        });
        const sb = $('#wrSampleBtn', root), sbody = $('#wrSampleBody', root);
        if (sb) sb.addEventListener('click', () => { sbody.hidden = !sbody.hidden; sb.textContent = sbody.hidden ? 'Xem bài mẫu' : 'Ẩn bài mẫu'; });
        const sy = $('#wrSayBtn', root);
        if (sy) sy.addEventListener('click', () => { sy.classList.add('playing'); speakSeq([{ text: w.sample.replace(/\s+/g, ' '), pause: 200 }]).then(() => sy.classList.remove('playing'), () => sy.classList.remove('playing')); });
      }
    };
  }

  /* ------------------------------------------------------------------------
     VIEW: Từ vựng (hub, học bộ mới, ôn SRS, chi tiết bộ)
     ------------------------------------------------------------------------ */
  function vocabStatus(en) {
    const e = state.srs[wkey(en)];
    if (!e) return { cls: 'new', label: 'Chưa học', box: 0 };
    if (e.box >= 4) return { cls: 'mastered', label: 'Đã thuộc (hộp ' + e.box + ')', box: e.box };
    return { cls: 'learning', label: 'Đang học (hộp ' + e.box + ')', box: e.box };
  }
  function viewVocab() {
    const learned = learnedCount(), mastered = masteredCount(), due = dueTodayCount();
    const pct = Math.round(learned / Math.max(1, WORDS.length) * 100);
    const html =
      '<div class="wrap">' +
        '<div class="card vocab-head">' +
          '<div class="vocab-head-top"><div><div class="eyebrow">Từ vựng TOEIC theo chủ đề</div><h1 class="page-title">300 từ & cụm từ thiết yếu</h1><p class="muted">30 chủ đề × 10 từ. Học mỗi ngày một bộ, ôn lại theo lịch lặp lại ngắt quãng (SRS) để nhớ lâu thật sự.</p></div>' + ring(pct, { size: 84, sw: 8, track: '#e8ebf5', color: '#7c3aed', txt: '#1e2438' }) + '</div>' +
          '<div class="road-stats"><div><b>' + learned + '/300</b><span>từ đã học</span></div><div><b>' + mastered + '</b><span>đã thuộc sâu</span></div><div><b>' + due + '</b><span>đến hạn ôn hôm nay</span></div></div>' +
          '<div class="today-actions">' +
            '<a class="btn btn-primary btn-block" href="#/vocab/review">🔁 Ôn từ đến hạn' + (due ? ' (' + due + ' từ)' : '') + '</a>' +
            '<a class="btn btn-soft btn-block" href="#/vocab/review?quick=1">⚡ Ôn nhanh 10 từ ngẫu nhiên</a>' +
          '</div>' +
          '<div class="srs-legend"><b>Lịch ôn thông minh:</b> từ mới → ôn sau 1 ngày → 3 ngày → 7 ngày → 14 ngày → 30 ngày. Tự chấm đúng/sai sau mỗi lần ôn, app sẽ tính ngày gặp lại tiếp theo.</div>' +
        '</div>' +
        '<div class="section-head"><h2>📚 30 bộ từ vựng</h2><span class="muted">Chọn một bộ để học hoặc kiểm tra</span></div>' +
        '<div class="card vocab-sets">' +
          VOCAB.map((s, i) => {
            const ws = WORDS_BY_SET[i];
            const n = ws.filter((w) => !!state.srs[wkey(w.en)]).length;
            const m = ws.filter((w) => { const e = state.srs[wkey(w.en)]; return e && e.box >= 4; }).length;
            const p = Math.round(n / ws.length * 100);
            const q = state.results['vocab-quiz-' + i];
            return '<div class="vset' + (n === ws.length ? ' complete' : '') + '">' +
              '<div class="vset-num">' + (i + 1) + '</div>' +
              '<div class="vset-main"><a class="vset-topic" href="#/vocab/set/' + i + '">' + esc(s.topic) + '</a>' +
              '<div class="vset-bar-row"><div class="bar"><div class="bar-fill ' + (n === ws.length ? 'green' : '') + '" style="width:' + p + '%"></div></div><span>' + n + '/10' + (m ? ' · thuộc ' + m : '') + (q ? ' · quiz ' + q.score + '/' + q.total : '') + '</span></div></div>' +
              '<div class="vset-actions"><a class="btn btn-sm btn-soft" href="#/vocab/learn/' + i + '">Học</a><a class="btn btn-sm btn-ghost" href="#/vocab/quiz/' + i + '">Quiz</a></div>' +
            '</div>';
          }).join('') +
        '</div>' +
      '</div>';
    return { top: { title: 'Từ vựng', back: '#/today' }, active: 'vocab', html: html, bind: function () {} };
  }

  /* ---- Học bộ từ mới (flashcard flow) ---- */
  let learnFlow = null;
  function ensureLearn(set, qs) {
    const reset = !learnFlow || learnFlow.set !== set || (learnFlow.finished && Date.now() - (learnFlow.finishedAt || 0) > 2000);
    if (reset) {
      const n = WORDS_BY_SET[set].length;
      const queue = []; for (let i = 0; i < n; i++) queue.push(i);
      learnFlow = { set: set, queue: queue, pos: 0, revealed: false, again: 0, finished: false, finishedAt: 0, day: Number(qs.day) || 0, task: qs.task || '', marked: false };
    } else if (qs.day) { learnFlow.day = Number(qs.day); learnFlow.task = qs.task || learnFlow.task; }
    return learnFlow;
  }
  function highlightWord(text, word) {
    const t = esc(text || '');
    try {
      const re = new RegExp('(' + String(word).replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '[a-z]*)', 'ig');
      return t.replace(re, '<b class="hl">$1</b>');
    } catch (e) { return t; }
  }
  function viewVocabLearn(parts, qs) {
    const set = Math.max(0, Math.min(VOCAB.length - 1, Number(parts[1]) || 0));
    const fl = ensureLearn(set, qs);
    const topic = VOCAB[set].topic;
    if (fl.finished) {
      const learnedN = WORDS_BY_SET[set].filter((w) => !!state.srs[wkey(w.en)]).length;
      const nextSet = Math.min(VOCAB.length - 1, set + 1);
      const qsPass = (fl.day && fl.task) ? '?day=' + fl.day + '&task=' + fl.task : '';
      const html =
        '<div class="wrap">' +
          '<div class="card finish-card">' +
            '<div class="finish-emoji">🎉</div>' +
            '<h1 class="page-title">Xong bộ từ “' + esc(topic) + '”!</h1>' +
            '<p class="muted">Bạn đã làm quen 10 từ mới. Các từ này sẽ xuất hiện lại trong mục <b>Ôn từ đến hạn</b> vào ngày mai, rồi 3, 7, 14, 30 ngày sau — hãy ôn đều để nhớ thật lâu nhé.</p>' +
            '<div class="finish-stats"><span class="pill pill-violet">' + learnedN + '/10 từ đã học</span><span class="pill pill-indigo">' + (dueTodayCount()) + ' từ đến hạn hôm nay</span></div>' +
            '<div class="today-actions">' +
              '<a class="btn btn-primary btn-block" href="#/vocab/quiz/' + set + qsPass + '">▶ Kiểm tra ngay 10 câu trắc nghiệm</a>' +
              (set < VOCAB.length - 1 ? '<a class="btn btn-soft btn-block" href="#/vocab/learn/' + nextSet + '">Học tiếp bộ ' + (nextSet + 1) + ': ' + esc(VOCAB[nextSet].topic) + ' →</a>' : '') +
              '<a class="btn btn-ghost btn-block" href="#/vocab/review">🔁 Ôn từ đến hạn</a>' +
              '<a class="btn btn-ghost btn-block" href="#/vocab">Về trang Từ vựng</a>' +
            '</div>' +
          '</div>' +
        '</div>';
      return { top: { title: 'Học từ vựng', back: '#/vocab' }, active: 'vocab', html: html, bind: function () {} };
    }
    const wi = fl.queue[fl.pos];
    const w = WORDS_BY_SET[set][wi];
    const totalQ = fl.queue.length;
    const pct = Math.round(fl.pos / totalQ * 100);
    const html =
      '<div class="wrap">' +
        '<div class="learn-top"><div><div class="eyebrow">Học từ mới · Bộ ' + (set + 1) + '/30</div><h1 class="page-title small-title">' + esc(topic) + '</h1></div><span class="pill pill-indigo">' + (fl.pos + 1) + ' / ' + totalQ + '</span></div>' +
        '<div class="bar learn-bar"><div class="bar-fill" style="width:' + pct + '%"></div></div>' +
        '<div class="card flash-card">' +
          '<div class="flash-set">Từ ' + (wi + 1) + '/10' + (fl.pos >= 10 ? ' · ôn lại từ chưa nhớ' : '') + '</div>' +
          '<div class="flash-word">' + esc(w.en) + '</div>' +
          '<button class="btn btn-soft btn-sm" data-act="say-word">' + ICON.speaker + ' Nghe phát âm</button>' +
          '<div class="flash-ex">' + highlightWord(w.ex, w.en) + '</div>' +
          (!fl.revealed
            ? '<button class="btn btn-primary btn-block btn-lg" data-act="reveal">👀 Xem nghĩa tiếng Việt</button>'
            : '<div class="flash-reveal"><div class="flash-vi">' + esc(w.vi) + '</div><div class="grade-row two">' +
                '<button class="btn btn-rose btn-block" data-act="learn-again">😵 Chưa nhớ — học lại sau</button>' +
                '<button class="btn btn-green btn-block" data-act="learn-next">✓ Đã nhớ — tiếp theo</button>' +
              '</div></div>') +
        '</div>' +
        '<p class="muted small center">Mẹo: đọc to từ + câu ví dụ 2 lần trước khi xem nghĩa để não tự ghi nhớ chủ động hơn.</p>' +
        '<div class="day-nav"><a class="btn btn-ghost" href="#/vocab">← Về Từ vựng</a><a class="btn btn-ghost" href="#/vocab/set/' + set + '">Xem danh sách 10 từ</a></div>' +
      '</div>';
    return {
      top: { title: 'Học từ mới', back: '#/vocab' }, active: 'vocab', html: html,
      bind: function (root) {
        const sw = $('[data-act="say-word"]', root); if (sw) sw.addEventListener('click', () => say(w.en + '. ' + w.ex, sw));
        const rv = $('[data-act="reveal"]', root); if (rv) rv.addEventListener('click', () => { fl.revealed = true; renderRoute({ keepScroll: true }); });
        const advance = (again) => {
          markLearned(w.en);
          if (again && fl.again < 3) { fl.queue.push(wi); fl.again++; }
          fl.pos++; fl.revealed = false;
          if (fl.pos >= fl.queue.length) {
            fl.finished = true; fl.finishedAt = Date.now();
            if (fl.day && fl.task && !fl.marked) { fl.marked = true; markTask(fl.day, fl.task, { fromRun: true }); }
            celebrate(true);
          }
          renderRoute({ keepScroll: true });
        };
        const ag = $('[data-act="learn-again"]', root); if (ag) ag.addEventListener('click', () => advance(true));
        const nx = $('[data-act="learn-next"]', root); if (nx) nx.addEventListener('click', () => advance(false));
      }
    };
  }

  /* ---- Ôn từ đến hạn (SRS review flow) ---- */
  let reviewFlow = null;
  function ensureReview(qs) {
    const quick = qs.quick === '1';
    const mode = quick ? 'quick' : 'due';
    const reset = !reviewFlow || reviewFlow.mode !== mode || (reviewFlow.finished && Date.now() - (reviewFlow.finishedAt || 0) > 2000);
    if (reset) {
      let list;
      if (quick) {
        const learned = WORDS.filter((w) => !!state.srs[wkey(w.en)]);
        const pool = learned.length >= 5 ? learned : WORDS;
        list = shuffled(pool, (Date.now() % 100000) + 7).slice(0, Math.min(10, pool.length));
      } else {
        list = dueWords().slice().sort((a, b) => { const ea = state.srs[wkey(a.en)], eb = state.srs[wkey(b.en)]; return String(ea && ea.due).localeCompare(String(eb && eb.due)); });
      }
      reviewFlow = { mode: mode, queue: list, pos: 0, revealed: false, finished: false, finishedAt: 0, day: Number(qs.day) || 0, task: qs.task || '', marked: false, emptyMarked: false, stats: { again: 0, hard: 0, good: 0, easy: 0 } };
    } else if (qs.day) { reviewFlow.day = Number(qs.day); reviewFlow.task = qs.task || reviewFlow.task; }
    return reviewFlow;
  }
  function viewVocabReview(parts, qs) {
    const rf = ensureReview(qs);
    const quick = rf.mode === 'quick';
    if (!rf.queue.length) {
      if (rf.day && rf.task && !rf.emptyMarked) { rf.emptyMarked = true; markTask(rf.day, rf.task, { fromRun: true }); }
      const html =
        '<div class="wrap">' +
          '<div class="card finish-card">' +
            '<div class="finish-emoji">✅</div>' +
            '<h1 class="page-title">Hôm nay không còn từ nào đến hạn!</h1>' +
            '<p class="muted">Bạn đã ôn hết các từ đến hạn. Muốn học thêm? Hãy học một bộ từ mới hoặc ôn nhanh 10 từ ngẫu nhiên để giữ trí nhớ luôn tươi mới.</p>' +
            '<div class="today-actions">' +
              '<a class="btn btn-primary btn-block" href="#/vocab">📚 Học bộ từ mới</a>' +
              '<a class="btn btn-soft btn-block" href="#/vocab/review?quick=1">⚡ Ôn nhanh 10 từ ngẫu nhiên</a>' +
              '<a class="btn btn-ghost btn-block" href="#/vocab">Về trang Từ vựng</a>' +
            '</div>' +
          '</div>' +
        '</div>';
      return { top: { title: 'Ôn từ vựng', back: '#/vocab' }, active: 'vocab', html: html, bind: function () {} };
    }
    if (rf.finished) {
      const s = rf.stats;
      const html =
        '<div class="wrap">' +
          '<div class="card finish-card">' +
            '<div class="finish-emoji">' + (quick ? '⚡' : '🔁') + '</div>' +
            '<h1 class="page-title">Ôn xong ' + rf.queue.length + ' từ!</h1>' +
            '<p class="muted">Mỗi lần ôn là một lần khắc sâu vào trí nhớ dài hạn. App đã tính ngày gặp lại tiếp theo cho từng từ.</p>' +
            '<div class="finish-stats"><span class="pill pill-rose">😵 Quên: ' + s.again + '</span><span class="pill pill-amber">😕 Khó: ' + s.hard + '</span><span class="pill pill-indigo">🙂 Được: ' + s.good + '</span><span class="pill pill-green">😎 Dễ: ' + s.easy + '</span></div>' +
            '<div class="today-actions">' +
              '<a class="btn btn-primary btn-block" href="#/run/vocab-quiz/due">▶ Kiểm tra trắc nghiệm từ đến hạn</a>' +
              '<a class="btn btn-soft btn-block" href="#/vocab/review?quick=1">⚡ Ôn nhanh 10 từ ngẫu nhiên</a>' +
              '<a class="btn btn-ghost btn-block" href="#/vocab">Về trang Từ vựng</a>' +
            '</div>' +
          '</div>' +
        '</div>';
      return { top: { title: 'Ôn từ vựng', back: '#/vocab' }, active: 'vocab', html: html, bind: function () {} };
    }
    const w = rf.queue[rf.pos];
    const pct = Math.round(rf.pos / rf.queue.length * 100);
    const e = srsOf(w.en);
    const html =
      '<div class="wrap">' +
        '<div class="learn-top"><div><div class="eyebrow">' + (quick ? 'Ôn nhanh' : 'Ôn từ đến hạn (SRS)') + '</div><h1 class="page-title small-title">' + esc(w.topic) + '</h1></div><span class="pill pill-indigo">' + (rf.pos + 1) + ' / ' + rf.queue.length + '</span></div>' +
        '<div class="bar learn-bar"><div class="bar-fill" style="width:' + pct + '%"></div></div>' +
        '<div class="card flash-card">' +
          '<div class="flash-set">' + (e ? 'Hộp ' + e.box + '/5 · đến hạn ' + fmtShort(e.due) : 'Từ trong bộ ' + (w.set + 1)) + '</div>' +
          '<div class="flash-word">' + esc(w.en) + '</div>' +
          '<button class="btn btn-soft btn-sm" data-act="say-word">' + ICON.speaker + ' Nghe phát âm</button>' +
          (!rf.revealed
            ? '<p class="muted">Tự nhớ nghĩa của từ này trước khi xem đáp án nhé!</p><button class="btn btn-primary btn-block btn-lg" data-act="reveal">👀 Xem nghĩa</button>'
            : '<div class="flash-reveal"><div class="flash-vi">' + esc(w.vi) + '</div><div class="flash-ex">' + highlightWord(w.ex, w.en) + '</div>' +
              '<div class="grade-lbl">Bạn nhớ từ này ở mức nào?</div>' +
              '<div class="grade-row four">' +
                '<button class="btn btn-rose" data-grade="again"><b>😵 Quên</b><span>Học lại sau 1 ngày</span></button>' +
                '<button class="btn btn-amber" data-grade="hard"><b>😕 Khó</b><span>Ôn lại sau 1 ngày</span></button>' +
                '<button class="btn btn-indigo" data-grade="good"><b>🙂 Được</b><span>Ôn lại theo lộ trình</span></button>' +
                '<button class="btn btn-green" data-grade="easy"><b>😎 Dễ</b><span>Nhảy cóc 2 hộp</span></button>' +
              '</div></div>') +
        '</div>' +
        '<div class="day-nav"><a class="btn btn-ghost" href="#/vocab">← Về Từ vựng</a><a class="btn btn-ghost" href="#/vocab/set/' + w.set + '">Xem bộ từ</a></div>' +
      '</div>';
    return {
      top: { title: 'Ôn từ vựng', back: '#/vocab' }, active: 'vocab', html: html,
      bind: function (root) {
        const sw = $('[data-act="say-word"]', root); if (sw) sw.addEventListener('click', () => say(w.en, sw));
        const rv = $('[data-act="reveal"]', root); if (rv) rv.addEventListener('click', () => { rf.revealed = true; renderRoute({ keepScroll: true }); });
        $$('[data-grade]', root).forEach((b) => b.addEventListener('click', () => {
          const g = b.getAttribute('data-grade');
          gradeWord(w.en, g);
          rf.stats[g] = (rf.stats[g] || 0) + 1;
          rf.pos++; rf.revealed = false;
          if (rf.pos >= rf.queue.length) {
            rf.finished = true; rf.finishedAt = Date.now();
            if (rf.day && rf.task && !rf.marked) { rf.marked = true; markTask(rf.day, rf.task, { fromRun: true }); }
            celebrate(false);
          }
          renderRoute({ keepScroll: true });
        }));
      }
    };
  }

  /* ---- Chi tiết một bộ từ ---- */
  function viewVocabSet(parts) {
    const set = Math.max(0, Math.min(VOCAB.length - 1, Number(parts[1]) || 0));
    const s = VOCAB[set], ws = WORDS_BY_SET[set];
    const n = ws.filter((w) => !!state.srs[wkey(w.en)]).length;
    const html =
      '<div class="wrap">' +
        '<div class="card">' +
          '<div class="eyebrow">Bộ từ ' + (set + 1) + '/30</div>' +
          '<h1 class="page-title">' + esc(s.topic) + '</h1>' +
          '<div class="chips-row"><span class="pill pill-violet">' + n + '/10 từ đã học</span>' + (state.results['vocab-quiz-' + set] ? '<span class="pill pill-green">Quiz gần nhất: ' + state.results['vocab-quiz-' + set].score + '/' + state.results['vocab-quiz-' + set].total + '</span>' : '') + '</div>' +
          '<div class="today-actions"><a class="btn btn-primary btn-block" href="#/vocab/learn/' + set + '">📚 Học bộ này</a><a class="btn btn-soft btn-block" href="#/vocab/quiz/' + set + '">📝 Quiz 10 câu</a></div>' +
        '</div>' +
        '<div class="card"><div class="card-head"><h2 class="card-title">📖 Danh sách 10 từ</h2><span class="muted small">Bấm 🔊 để nghe phát âm</span></div>' +
          '<ul class="word-list">' + ws.map((w, i) => {
            const st = vocabStatus(w.en), e = state.srs[wkey(w.en)];
            return '<li class="word-item"><div class="word-num">' + (i + 1) + '</div><div class="word-main"><div class="word-top"><b>' + esc(w.en) + '</b><span class="pill pill-xs ' + (st.cls === 'mastered' ? 'pill-green' : st.cls === 'learning' ? 'pill-indigo' : 'pill-slate') + '">' + st.label + '</span></div><div class="word-vi">' + esc(w.vi) + '</div><div class="word-ex">' + highlightWord(w.ex, w.en) + '</div>' + (e ? '<div class="word-due">Ôn lại: ' + fmtShort(e.due) + (e.due <= todayISO() ? ' · đến hạn hôm nay' : '') + '</div>' : '') + '</div><button class="icon-btn say" data-act="say" data-text="' + esc(w.en + '. ' + w.ex) + '" aria-label="Nghe phát âm">' + ICON.speaker + '</button></li>';
          }).join('') + '</ul>' +
        '</div>' +
        '<div class="day-nav">' + (set > 0 ? '<a class="btn btn-ghost" href="#/vocab/set/' + (set - 1) + '">← Bộ ' + set + '</a>' : '<span></span>') + '<a class="btn btn-soft" href="#/vocab">Tất cả bộ từ</a>' + (set < VOCAB.length - 1 ? '<a class="btn btn-ghost" href="#/vocab/set/' + (set + 1) + '">Bộ ' + (set + 2) + ' →</a>' : '<span></span>') + '</div>' +
      '</div>';
    return {
      top: { title: 'Bộ từ ' + (set + 1), back: '#/vocab' }, active: 'vocab', html: html,
      bind: function (root) { $$('[data-act="say"]', root).forEach((b) => b.addEventListener('click', () => say(b.getAttribute('data-text'), b))); }
    };
  }

  /* ------------------------------------------------------------------------
     VIEW: Luyện tập (hub) & Ngữ pháp
     ------------------------------------------------------------------------ */
  let pracTab = 'listen';
  function listenListHTML(part) {
    return LISTEN.filter((l) => l.part === part).map((l) => {
      const res = state.results['listen-dialog-' + l.id];
      return '<a class="row-link" href="#/run/listen-dialog/' + l.id + '"><span class="row-ico">' + (part === 3 ? '💬' : '📢') + '</span><span class="row-main"><b>' + esc(l.title) + '</b><span>' + esc(l.scene) + ' · ' + l.questions.length + ' câu hỏi</span></span>' + (res ? '<span class="pill pill-xs ' + (res.score === res.total ? 'pill-green' : 'pill-amber') + '">' + res.score + '/' + res.total + '</span>' : '<span class="row-go">' + ICON.chev + '</span>') + '</a>';
    }).join('');
  }
  function practiceHTML(tab) {
    if (tab === 'listen') {
      return '<div class="card"><div class="card-head"><div><h2 class="card-title">🎧 Part 2 – Question-Response</h2><p class="muted">Nghe câu hỏi/câu nói ngắn và chọn phản hồi đúng. Trọng tâm của giai đoạn nền tảng.</p></div></div>' +
          '<div class="today-actions two"><a class="btn btn-primary" href="#/run/listen-p2">▶ Luyện 10 câu ngẫu nhiên</a><a class="btn btn-soft" href="#/run/listen-p2?n=20">Luyện đủ 20 câu</a></div></div>' +
        '<div class="card"><div class="card-head"><div><h2 class="card-title">💬 Part 3 – Hội thoại ngắn</h2><p class="muted">8 hội thoại công sở có audio, transcript và câu hỏi suy luận.</p></div></div>' + listenListHTML(3) + '</div>' +
        '<div class="card"><div class="card-head"><div><h2 class="card-title">📢 Part 4 – Bài nói ngắn</h2><p class="muted">8 thông báo, tin nhắn thoại và hướng dẫn thường gặp trong đề thi.</p></div></div>' + listenListHTML(4) + '</div>' +
        '<div class="card note-card"><h3 class="card-title">📷 Part 1 – Photographs (6 câu)</h3><p class="muted">Phần này không nằm trong lộ trình tự học chính vì cần hình ảnh. Hãy luyện qua bộ đề mẫu ETS và đọc mẹo Part 1 trong mục <a href="#/resources">Tài nguyên & mẹo thi</a>. Khi làm đề full, Part 1 là phần “ăn điểm” nhanh nhất nếu bạn nắm chắc bẫy từ đồng âm.</p></div>';
    }
    if (tab === 'read') {
      return '<div class="card"><div class="card-head"><div><h2 class="card-title">📝 Part 5 – Incomplete Sentences</h2><p class="muted">80 câu hỏi ngữ pháp & từ vựng theo 21 chuyên đề. Mỗi câu có giải thích chi tiết.</p></div></div>' +
          '<div class="today-actions two"><a class="btn btn-primary" href="#/run/read-p5">▶ Luyện 10 câu ngẫu nhiên</a><a class="btn btn-soft" href="#/grammar">Học ngữ pháp trước</a></div></div>' +
        '<div class="card"><div class="card-head"><div><h2 class="card-title">🧩 Part 6 – Text Completion</h2><p class="muted">6 đoạn văn (email, thông báo, quảng cáo…) × 4 chỗ trống — luyện cả ngữ pháp lẫn mạch văn.</p></div></div>' +
          P6.map((p, i) => { const res = state.results['read-p6-' + p.id]; return '<a class="row-link" href="#/run/read-p6/' + p.id + '"><span class="row-ico">' + (p.kind === 'Email' ? '✉️' : p.kind === 'Advertisement' ? '📣' : p.kind === 'Notice' ? '📌' : p.kind === 'Memo' ? '🗒️' : p.kind === 'Letter' ? '📨' : '📰') + '</span><span class="row-main"><b>' + esc(p.title) + '</b><span>' + esc(p.kind) + ' · ' + p.blanks.length + ' chỗ trống</span></span>' + (res ? '<span class="pill pill-xs ' + (res.score / res.total >= 0.75 ? 'pill-green' : 'pill-amber') + '">' + res.score + '/' + res.total + '</span>' : '<span class="row-go">' + ICON.chev + '</span>') + '</a>'; }).join('') + '</div>' +
        '<div class="card"><div class="card-head"><div><h2 class="card-title">📖 Part 7 – Reading Comprehension</h2><p class="muted">10 bài đọc đơn & đôi (thông báo, email, quảng cáo, bài báo, memo…). Luyện đọc câu hỏi trước – quét từ khóa.</p></div></div>' +
          P7.map((p) => { const res = state.results['read-p7-' + p.id]; return '<a class="row-link" href="#/run/read-p7/' + p.id + '"><span class="row-ico">' + (p.kind === 'Double passage' ? '📑' : p.kind === 'Email' ? '✉️' : p.kind === 'Advertisement' ? '📣' : p.kind === 'Notice' ? '📌' : p.kind === 'Memo' ? '🗒️' : '📰') + '</span><span class="row-main"><b>' + esc(p.title) + '</b><span>' + esc(p.kind) + ' · ' + p.questions.length + ' câu hỏi</span></span>' + (res ? '<span class="pill pill-xs ' + (res.score / res.total >= 0.75 ? 'pill-green' : 'pill-amber') + '">' + res.score + '/' + res.total + '</span>' : '<span class="row-go">' + ICON.chev + '</span>') + '</a>'; }).join('') + '</div>';
    }
    if (tab === 'grammar') {
      return '<div class="card"><div class="card-head"><div><h2 class="card-title">🧠 24 chuyên đề ngữ pháp TOEIC</h2><p class="muted">Mỗi bài gồm giải thích ngắn gọn, ví dụ, bẫy thường gặp và 3 câu kiểm tra nhanh. Học theo đúng thứ tự để nền tảng vững chắc.</p></div></div>' +
        GRAMMAR.map((g) => { const res = state.results['grammar-' + g.id]; return '<a class="row-link" href="#/grammar/' + g.id + '"><span class="row-num">' + g.id + '</span><span class="row-main"><b>' + esc(g.title) + '</b><span>' + esc(TAG_LABEL[g.tag] || g.tag) + ' · ' + esc(g.goal) + '</span></span>' + (res ? '<span class="pill pill-xs ' + (res.score === res.total ? 'pill-green' : 'pill-amber') + '">' + res.score + '/' + res.total + '</span>' : '<span class="row-go">' + ICON.chev + '</span>') + '</a>'; }).join('') + '</div>';
    }
    /* test tab */
    const d = state.results['test-diagnostic'];
    const items = [
      { href: '#/run/test/diagnostic/1', icon: '🎯', title: 'Kiểm tra đầu vào', desc: '20 câu · 25 phút · đủ 4 kỹ năng Part 2–7', res: d },
      { href: '#/run/test/mini/0', icon: '📝', title: 'Mini test tổng hợp', desc: '12 câu · 20 phút · nghe + đọc + ngữ pháp', res: null },
      { href: '#/run/test/milestone/27', icon: '🏁', title: 'Milestone 1 – Thi thử rút gọn', desc: '20 câu · 25 phút · mục tiêu 720+', res: state.results['test-milestone-27'] },
      { href: '#/run/test/milestone/41', icon: '🏁', title: 'Milestone 2 – Thi thử rút gọn', desc: '20 câu · 25 phút · mục tiêu 750+', res: state.results['test-milestone-41'] },
      { href: '#/run/test/milestone/55', icon: '🏁', title: 'Milestone 3 – Thi thử rút gọn', desc: '20 câu · 25 phút · mục tiêu 770+', res: state.results['test-milestone-55'] },
      { href: '#/run/test/mock/1', icon: '⏱️', title: 'Thi thử nhanh trong app', desc: '34 câu · 35 phút · mô phỏng áp lực phòng thi', res: state.results['test-mock'] },
      { href: '#/run/test/final/90', icon: '🎓', title: 'Bài tổng kết cuối khóa', desc: '15 câu · 15 phút · kiểm tra nhẹ nhàng', res: state.results['test-final-90'] }
    ];
    return '<div class="card"><div class="card-head"><div><h2 class="card-title">⏱️ Bài kiểm tra trong app</h2><p class="muted">Làm nghiêm túc, không tra cứu. Kết quả được lưu lại và câu sai tự động vào sổ lỗi.</p></div></div>' +
        items.map((it) => '<a class="row-link" href="' + it.href + '"><span class="row-ico">' + it.icon + '</span><span class="row-main"><b>' + esc(it.title) + '</b><span>' + esc(it.desc) + '</span></span>' + (it.res ? '<span class="pill pill-xs ' + (it.res.score / it.res.total >= 0.75 ? 'pill-green' : it.res.score / it.res.total >= 0.5 ? 'pill-amber' : 'pill-rose') + '">' + it.res.score + '/' + it.res.total + '</span>' : '<span class="row-go">' + ICON.chev + '</span>') + '</a>').join('') + '</div>' +
      '<div class="card"><div class="card-head"><div><h2 class="card-title">🔁 Ôn tập thông minh</h2><p class="muted">Học từ những câu sai và từ vựng đến hạn.</p></div></div>' +
        '<a class="row-link" href="#/run/errors-review"><span class="row-ico">📓</span><span class="row-main"><b>Ôn câu sai trong sổ lỗi</b><span>' + (openErrorsCount() ? openErrorsCount() + ' câu chưa nắm đang chờ bạn' : 'Chưa có câu sai nào — tuyệt vời!') + '</span></span><span class="row-go">' + ICON.chev + '</span></a>' +
        '<a class="row-link" href="#/run/vocab-quiz/due"><span class="row-ico">🗂️</span><span class="row-main"><b>Quiz từ vựng đến hạn</b><span>' + (dueTodayCount() ? dueTodayCount() + ' từ đến hạn hôm nay' : 'Không có từ đến hạn — quiz 10 từ ngẫu nhiên') + '</span></span><span class="row-go">' + ICON.chev + '</span></a>' +
        '<a class="row-link" href="#/mock"><span class="row-ico">📈</span><span class="row-main"><b>Thi thử full & biểu đồ điểm</b><span>Nhập điểm đề 120 phút, theo dõi tiến bộ lên 800+</span></span><span class="row-go">' + ICON.chev + '</span></a>' +
        '<a class="row-link" href="#/comm"><span class="row-ico">🗣️</span><span class="row-main"><b>Giao tiếp thực tế</b><span>24 tình huống nói & 12 bài viết công sở</span></span><span class="row-go">' + ICON.chev + '</span></a>' +
      '</div>';
  }
  function viewPractice(parts, qs) {
    const tab = ['listen', 'read', 'grammar', 'test'].indexOf(qs.tab) >= 0 ? qs.tab : pracTab;
    pracTab = tab;
    const html =
      '<div class="wrap">' +
        '<div class="card prac-head">' +
          '<div class="eyebrow">Luyện tập tự do</div>' +
          '<h1 class="page-title">Chọn phần bạn muốn luyện thêm</h1>' +
          '<p class="muted">Ngoài nhiệm vụ mỗi tối, bạn có thể luyện bất kỳ kỹ năng nào ở đây. Kết quả được lưu và câu sai tự động ghi vào sổ lỗi.</p>' +
        '</div>' +
        '<div class="seg seg-4">' +
          '<button class="seg-btn' + (tab === 'listen' ? ' active' : '') + '" data-tab="listen">🎧 Nghe</button>' +
          '<button class="seg-btn' + (tab === 'read' ? ' active' : '') + '" data-tab="read">📖 Đọc</button>' +
          '<button class="seg-btn' + (tab === 'grammar' ? ' active' : '') + '" data-tab="grammar">🧠 Ngữ pháp</button>' +
          '<button class="seg-btn' + (tab === 'test' ? ' active' : '') + '" data-tab="test">📝 Kiểm tra</button>' +
        '</div>' +
        '<div class="prac-body">' + practiceHTML(tab) + '</div>' +
      '</div>';
    return {
      top: { title: 'Luyện tập', back: '#/today' }, active: 'practice', html: html,
      bind: function (root) { $$('.seg-btn[data-tab]', root).forEach((b) => b.addEventListener('click', () => { pracTab = b.getAttribute('data-tab'); renderRoute({ keepScroll: true }); })); }
    };
  }

  function viewGrammarList() {
    return viewPractice(['practice'], { tab: 'grammar' });
  }

  function viewGrammarLesson(parts, qs) {
    const id = Math.max(1, Math.min(GRAMMAR.length, Number(parts[1]) || 1));
    const g = GRAMMAR[id - 1];
    const taskDay = Number(qs.day) || 0, taskKey = qs.task || '';
    const showTaskBar = !!(taskDay && taskKey);
    const isTaskDone = showTaskBar && taskDone(taskDay, taskKey);
    const res = state.results['grammar-' + id];
    const qsPass = (showTaskBar && !isTaskDone) ? '?day=' + taskDay + '&task=' + taskKey : '';
    const html =
      '<div class="wrap">' +
        (showTaskBar ? '<div class="notice ' + (isTaskDone ? 'notice-green' : 'notice-indigo') + ' task-bar"><span>' + (isTaskDone ? '✅ Đã ghi nhận hoạt động “Ngữ pháp” cho Ngày ' + taskDay + '.' : '🧠 Hoạt động Ngày ' + taskDay + ': đọc kỹ giải thích, ví dụ và làm 3 câu kiểm tra nhanh bên dưới.') + '</span>' + (res ? '<span class="pill pill-green">' + res.score + '/' + res.total + '</span>' : '<span class="pill pill-indigo">Chưa làm quiz</span>') + '</div>' : '') +
        '<div class="card grammar-head">' +
          '<div class="eyebrow">Ngữ pháp TOEIC · Chuyên đề ' + id + '/' + GRAMMAR.length + '</div>' +
          '<h1 class="page-title">' + esc(g.title) + '</h1>' +
          '<div class="chips-row"><span class="pill pill-violet">' + esc(TAG_LABEL[g.tag] || g.tag) + '</span>' + (res ? '<span class="pill pill-green">Quiz: ' + res.score + '/' + res.total + '</span>' : '<span class="pill pill-slate">Chưa kiểm tra</span>') + '</div>' +
          '<div class="tip-box"><b>🎯 Mục tiêu bài học:</b> ' + esc(g.goal) + '</div>' +
        '</div>' +
        '<div class="card"><h2 class="card-title">📘 Giải thích</h2><div class="explain-list">' + g.explain.map((p, i) => '<div class="explain-item"><span class="explain-n">' + (i + 1) + '</span><p>' + esc(p) + '</p></div>').join('') + '</div></div>' +
        '<div class="card"><h2 class="card-title">✏️ Ví dụ</h2>' + g.examples.map((ex, i) => '<div class="grammar-ex"><div class="gex-en"><span class="gex-n">' + (i + 1) + '</span><span>' + esc(ex[0]) + '</span><button class="icon-btn say" data-act="say" data-text="' + esc(ex[0].replace(/_+/g, 'blank')) + '" aria-label="Nghe ví dụ">' + ICON.speaker + '</button></div><div class="gex-vi">' + esc(ex[1]) + '</div></div>').join('') + '</div>' +
        '<div class="card traps-card"><h2 class="card-title">⚠️ Bẫy thường gặp</h2><ul class="bullets">' + g.traps.map((t) => '<li>' + esc(t) + '</li>').join('') + '</ul></div>' +
        '<div class="card quiz-cta"><h2 class="card-title">📝 Kiểm tra nhanh 3 câu</h2><p class="muted">Chọn đáp án đúng — có giải thích ngay sau mỗi câu. Đúng cả 3 câu là bạn đã nắm chắc chuyên đề này!</p><a class="btn btn-primary btn-block btn-lg" href="#/run/grammar/' + id + qsPass + '">' + (res ? '🔄 Làm lại quiz' : '▶ Bắt đầu làm quiz') + '</a></div>' +
        '<div class="day-nav">' +
          (id > 1 ? '<a class="btn btn-ghost" href="#/grammar/' + (id - 1) + '">← Chuyên đề ' + (id - 1) + '</a>' : '<span></span>') +
          '<a class="btn btn-soft" href="#/practice?tab=grammar">Tất cả chuyên đề</a>' +
          (id < GRAMMAR.length ? '<a class="btn btn-ghost" href="#/grammar/' + (id + 1) + '">Chuyên đề ' + (id + 1) + ' →</a>' : '<span></span>') +
        '</div>' +
      '</div>';
    return {
      top: { title: 'Ngữ pháp', back: '#/practice?tab=grammar' }, active: 'practice', html: html,
      bind: function (root) { $$('[data-act="say"]', root).forEach((b) => b.addEventListener('click', () => say(b.getAttribute('data-text'), b))); }
    };
  }

  /* ------------------------------------------------------------------------
     RUNNER: bộ máy làm câu hỏi (luyện tập & kiểm tra)
     ------------------------------------------------------------------------ */
  let runner = null;
  function clearRunTimer() { if (runner && runner.timer) { clearInterval(runner.timer); runner.timer = null; } }
  function startRunTimer() {
    if (!runner || !runner.timeLimit) return;
    clearRunTimer();
    runner.endAt = Date.now() + runner.timeLimit * 1000;
    const tick = () => {
      if (!runner || runner.finished) { clearRunTimer(); return; }
      runner.remaining = Math.max(0, Math.round((runner.endAt - Date.now()) / 1000));
      const el = document.getElementById('runTimer');
      if (el) { el.textContent = '⏱ ' + fmtClock(runner.remaining); el.classList.toggle('low', runner.remaining <= 60); }
      if (runner.remaining <= 0) { toast('⏰ Hết giờ! Bài làm được nộp tự động.', ''); finishRun(true); }
    };
    runner.timer = setInterval(tick, 500);
    tick();
  }
  function buildRunConfig(kind, parts, qs) {
    const q = qs || {};
    const cfg = { qs: [], title: '', subtitle: '', shortTitle: '', mode: 'practice', timeLimit: 0, storeKey: null, attemptKind: kind, kind: kind, back: '#/practice', day: Number(q.day) || 0, task: q.task || '', ref: kind + '/' + (parts[2] || '') };
    if (kind === 'grammar') {
      const id = Math.max(1, Math.min(GRAMMAR.length, Number(parts[2]) || 1));
      const g = GRAMMAR[id - 1];
      cfg.qs = g.quiz.map((_, i) => qFromGrammar(g, i));
      cfg.title = 'Ngữ pháp: ' + g.title; cfg.shortTitle = 'Ngữ pháp · ' + TAG_LABEL[g.tag]; cfg.subtitle = '3 câu kiểm tra nhanh · ' + g.goal;
      cfg.storeKey = 'grammar-' + id; cfg.back = '#/grammar/' + id + (cfg.day ? '?day=' + cfg.day + '&task=' + cfg.task : ''); cfg.ref = 'grammar-' + id;
    } else if (kind === 'listen-day') {
      const d = Math.max(1, Math.min(90, Number(parts[2]) || currentDay()));
      const b = buildDayListening(d);
      cfg.qs = b.qs; cfg.title = 'Luyện nghe · Ngày ' + d; cfg.shortTitle = 'Luyện nghe · Ngày ' + d;
      cfg.subtitle = b.p2n + ' câu Part 2 · ' + b.scripts.map((s) => 'Part ' + LISTEN[s - 1].part + ': ' + LISTEN[s - 1].title).join(' · ');
      cfg.storeKey = 'listen-day-' + d; cfg.back = '#/day/' + d; cfg.ref = 'listen-day-' + d;
    } else if (kind === 'read-day') {
      const d = Math.max(1, Math.min(90, Number(parts[2]) || currentDay()));
      const b = buildDayReading(d);
      cfg.qs = b.qs; cfg.title = 'Luyện đọc · Ngày ' + d; cfg.shortTitle = 'Luyện đọc · Ngày ' + d;
      cfg.subtitle = b.p5Count + ' câu Part 5' + (b.p6s.length ? ' · ' + b.p6s.length + ' đoạn Part 6' : '') + (b.p7s.length ? ' · ' + b.p7s.length + ' bài Part 7' : '');
      cfg.storeKey = 'read-day-' + d; cfg.back = '#/day/' + d; cfg.ref = 'read-day-' + d;
    } else if (kind === 'listen-p2') {
      const n = Math.max(4, Math.min(20, Number(q.n) || 10));
      cfg.qs = pickP2((Date.now() % 90000) + 13, n).map(qFromP2);
      cfg.title = 'Part 2 – Luyện phản xạ'; cfg.shortTitle = 'Part 2'; cfg.subtitle = n + ' câu hỏi ngắn ngẫu nhiên · nghe và chọn phản hồi đúng'; cfg.back = '#/practice?tab=listen'; cfg.ref = 'p2-set';
    } else if (kind === 'listen-dialog') {
      const l = LISTEN.find((x) => x.id === parts[2]) || LISTEN[0];
      cfg.qs = qsFromListening(l);
      cfg.title = 'Part ' + l.part + ': ' + l.title; cfg.shortTitle = 'Part ' + l.part + ' · ' + l.title; cfg.subtitle = l.scene + ' · ' + cfg.qs.length + ' câu hỏi';
      cfg.storeKey = 'listen-dialog-' + l.id; cfg.back = '#/practice?tab=listen'; cfg.ref = 'listen-dialog-' + l.id;
    } else if (kind === 'read-p5') {
      cfg.qs = pickP5((Date.now() % 90000) + 29, 0, 10).map(qFromP5);
      cfg.title = 'Part 5 – Luyện nhanh 10 câu'; cfg.shortTitle = 'Part 5'; cfg.subtitle = 'Ngữ pháp & từ vựng · giải thích ngay sau mỗi câu'; cfg.back = '#/practice?tab=read'; cfg.ref = 'p5-set';
    } else if (kind === 'read-p6') {
      const num = Number(String(parts[2] || '').replace(/^p6-/, '')) || 1;
      const p = P6[Math.max(0, Math.min(P6.length - 1, num - 1))];
      cfg.qs = p.blanks.map((b) => qFromP6(p, b));
      cfg.title = p.title; cfg.shortTitle = 'Part 6 · ' + p.kind; cfg.subtitle = 'Part 6 · ' + p.blanks.length + ' chỗ trống · chọn đáp án đúng nhất cho từng chỗ trống';
      cfg.storeKey = 'read-p6-' + p.id; cfg.back = '#/practice?tab=read'; cfg.ref = 'read-p6-' + p.id;
    } else if (kind === 'read-p7') {
      const num = Number(String(parts[2] || '').replace(/^p7-/, '')) || 1;
      const p = P7[Math.max(0, Math.min(P7.length - 1, num - 1))];
      cfg.qs = p.questions.map((_, i) => qFromP7(p, i));
      cfg.title = p.title; cfg.shortTitle = 'Part 7 · ' + p.kind; cfg.subtitle = 'Part 7 · ' + p.questions.length + ' câu hỏi · ' + (p.tip || 'Đọc câu hỏi trước khi quét bài.');
      cfg.storeKey = 'read-p7-' + p.id; cfg.back = '#/practice?tab=read'; cfg.ref = 'read-p7-' + p.id;
    } else if (kind === 'vocab-quiz') {
      const arg = parts[2] || '0';
      cfg.qs = buildVocabQuiz(arg);
      if (arg === 'due') { cfg.title = 'Quiz từ đến hạn'; cfg.shortTitle = 'Quiz từ vựng'; cfg.subtitle = '10 từ đến hạn (hoặc ngẫu nhiên nếu không còn từ đến hạn) · chọn nghĩa đúng'; cfg.back = '#/vocab'; cfg.ref = 'vocab-due'; }
      else {
        const si = Math.max(0, Math.min(VOCAB.length - 1, Number(arg) || 0));
        cfg.title = 'Quiz: ' + VOCAB[si].topic; cfg.shortTitle = 'Quiz từ vựng'; cfg.subtitle = '10 câu trắc nghiệm · chọn nghĩa đúng của từ';
        cfg.storeKey = 'vocab-quiz-' + si; cfg.back = '#/vocab/set/' + si; cfg.ref = 'vocab-quiz-' + si;
      }
    } else if (kind === 'errors-review') {
      if (q.ref) { const one = questionByRef(q.ref); if (one) cfg.qs = [one]; cfg.title = 'Làm lại câu sai'; cfg.shortTitle = 'Làm lại câu sai'; cfg.subtitle = 'Ôn lại câu bạn từng làm sai'; }
      else { cfg.qs = buildErrorsReview(); cfg.title = 'Ôn câu sai trong sổ lỗi'; cfg.shortTitle = 'Ôn câu sai'; cfg.subtitle = cfg.qs.length + ' câu chưa nắm · trả lời đúng để đánh dấu đã khắc phục'; }
      cfg.back = '#/errors'; cfg.ref = 'errors-review';
    } else if (kind === 'test') {
      const type = parts[2] || 'mini', arg = parts[3] || '';
      cfg.mode = 'test'; cfg.attemptKind = 'test-' + type;
      if (type === 'diagnostic') {
        cfg.qs = buildDiagnostic(); cfg.timeLimit = 25 * 60; cfg.storeKey = 'test-diagnostic'; cfg.kind = 'diagnostic';
        cfg.title = 'Kiểm tra đầu vào'; cfg.shortTitle = 'Kiểm tra đầu vào'; cfg.subtitle = '20 câu · 25 phút · làm nghiêm túc để biết mình đang ở đâu nhé!'; cfg.back = '#/practice?tab=test'; cfg.ref = 'diagnostic';
      } else if (type === 'mini') {
        const d = Number(arg) || 0;
        cfg.qs = buildMini(d); cfg.timeLimit = 20 * 60; cfg.storeKey = 'test-mini-' + (d || 'free'); cfg.kind = 'mini';
        cfg.title = d ? 'Mini test · Ngày ' + d : 'Mini test tổng hợp'; cfg.shortTitle = d ? 'Mini test · Ngày ' + d : 'Mini test';
        cfg.subtitle = cfg.qs.length + ' câu · 20 phút · ' + (d === 34 ? 'trọng tâm nghe' : d === 48 ? 'trọng tâm đọc' : 'nghe + đọc + ngữ pháp');
        cfg.back = d ? '#/day/' + d : '#/practice?tab=test'; cfg.ref = 'mini-' + (d || 'free');
      } else if (type === 'milestone') {
        const d = Number(arg) || 27;
        cfg.qs = buildMilestone(d); cfg.timeLimit = 25 * 60; cfg.storeKey = 'test-milestone-' + d; cfg.kind = 'milestone';
        const ms = PLAN.milestones.find((m) => m.day === d) || {};
        cfg.title = 'Milestone · Ngày ' + d; cfg.shortTitle = 'Milestone · Ngày ' + d;
        cfg.subtitle = cfg.qs.length + ' câu · 25 phút' + (ms.target ? ' · mục tiêu ' + ms.target + '+ (quy đổi tương đương)' : '') + ' · làm hết sức mình nhé!';
        cfg.back = '#/day/' + d; cfg.ref = 'milestone-' + d;
      } else if (type === 'final') {
        cfg.qs = buildFinal(); cfg.timeLimit = 15 * 60; cfg.storeKey = 'test-final-90'; cfg.kind = 'final';
        cfg.title = 'Bài tổng kết 90 ngày'; cfg.shortTitle = 'Bài tổng kết'; cfg.subtitle = '15 câu · 15 phút · kiểm tra nhẹ nhàng cuối hành trình'; cfg.back = '#/day/90'; cfg.ref = 'final-90';
      } else if (type === 'mock') {
        cfg.qs = buildMock(); cfg.timeLimit = 35 * 60; cfg.storeKey = 'test-mock'; cfg.kind = 'mock';
        cfg.title = 'Thi thử nhanh trong app'; cfg.shortTitle = 'Thi thử nhanh'; cfg.subtitle = cfg.qs.length + ' câu · 35 phút · Part 2, 3, 4, 5, 6, 7 · hết giờ tự động nộp bài'; cfg.back = '#/mock'; cfg.ref = 'mock-inapp';
      } else {
        cfg.qs = buildMini(0); cfg.timeLimit = 20 * 60; cfg.storeKey = 'test-mini-free'; cfg.kind = 'mini';
        cfg.title = 'Mini test tổng hợp'; cfg.shortTitle = 'Mini test'; cfg.subtitle = cfg.qs.length + ' câu · 20 phút'; cfg.back = '#/practice?tab=test'; cfg.ref = 'mini-free';
      }
    }
    return cfg;
  }

  function makeRunner(cfg, modeOverride, qsOverride) {
    const qs = qsOverride || cfg.qs;
    const n = qs.length;
    return {
      qs: qs, n: n, idx: 0,
      answers: new Array(n).fill(null), revealed: new Array(n).fill(false),
      mode: modeOverride || cfg.mode, timeLimit: modeOverride === 'practice' ? 0 : (cfg.timeLimit || 0),
      remaining: modeOverride === 'practice' ? 0 : (cfg.timeLimit || 0), startedAt: Date.now(), endAt: 0, timer: null, finished: false, result: null,
      title: cfg.title, subtitle: cfg.subtitle, shortTitle: cfg.shortTitle, storeKey: (modeOverride === 'practice' && qsOverride) ? null : cfg.storeKey,
      attemptKind: cfg.attemptKind, kind: cfg.kind, back: cfg.back, day: cfg.day, task: cfg.task, ref: cfg.ref
    };
  }

  function viewRun(parts, qs) {
    const kind = parts[1] || 'listen-p2';
    const cfg = buildRunConfig(kind, parts, qs);
    if (!cfg.qs.length) {
      const html = '<div class="wrap"><div class="card finish-card"><div class="finish-emoji">🎉</div><h1 class="page-title">' + (kind === 'errors-review' ? 'Không còn câu sai nào chưa nắm!' : 'Chưa có câu hỏi nào') + '</h1><p class="muted">' + (kind === 'errors-review' ? 'Tuyệt vời! Bạn đã khắc phục hết các lỗi trong sổ lỗi. Hãy làm thêm một bài luyện tập mới để tiếp tục tiến bộ nhé.' : 'Hãy quay lại trang Luyện tập và chọn một hoạt động khác.') + '</p><div class="today-actions"><a class="btn btn-primary btn-block" href="#/practice">← Về Luyện tập</a><a class="btn btn-ghost btn-block" href="#/today">Về Hôm nay</a></div></div></div>';
      return { top: { title: cfg.shortTitle || 'Luyện tập', back: cfg.back }, active: 'practice', html: html, bind: function () {} };
    }
    runner = makeRunner(cfg);
    if (runner.timeLimit) startRunTimer();
    return { top: { title: runner.shortTitle || runner.title, back: runner.back }, active: 'practice', html: runnerHTML(), bind: bindRunner };
  }

  function ctxDocHTML(doc) {
    let t = esc(doc.text || '');
    if (doc.blank != null) {
      t = t.replace(/\[\[(\d+)\]\]/g, function (m, k) { return '<span class="blank-tag' + (Number(k) === doc.blank ? ' cur' : '') + '">(' + k + ')</span>'; });
    }
    return '<div class="q-ctx-doc">' + (doc.label ? '<div class="q-ctx-lbl">' + esc(doc.label) + '</div>' : '') + '<div class="q-ctx-text">' + t + '</div></div>';
  }
  function transcriptHTML(q) {
    if (!q.audio) return '';
    return '<details class="transcript"><summary>📄 Xem transcript bài nghe</summary><div class="tr-body">' + q.audio.transcript.map((l) => '<p>' + (l.spk ? '<b>' + esc(l.spk) + ':</b> ' : '') + esc(l.text) + '</p>').join('') + '</div></details>';
  }
  function audioBoxHTML(q, revealed, isTest) {
    if (q.p2) {
      return '<div class="audio-box p2-audio"><div class="audio-ico">🎧</div><div class="audio-main"><b>Part 2 · Question-Response</b><span>Nghe câu hỏi và 3 lựa chọn (A, B, C) rồi chọn phản hồi đúng nhất.</span>' +
        '<div class="audio-actions"><button class="btn btn-primary btn-sm" data-act="play-p2" type="button">▶ Nghe câu hỏi & đáp án</button><button class="btn btn-soft btn-sm" data-act="play-p2-slow" type="button">🐢 Nghe chậm 0.8x</button><button class="btn btn-ghost btn-sm" data-act="stop-audio" type="button">⏹ Dừng</button></div>' +
        '<div class="audio-status" aria-live="polite"></div>' +
        '<details class="transcript p2-text"><summary>📄 Không nghe được? Xem câu hỏi bằng chữ</summary><div class="tr-body"><p><b>Question:</b> ' + esc(q.prompt) + '</p>' + q.opts.map((o, i) => '<p><b>(' + LETTERS[i] + ')</b> ' + esc(o) + '</p>').join('') + '</div></details></div></div>';
    }
    if (q.audio) {
      return '<div class="audio-box"><div class="audio-ico">🎧</div><div class="audio-main"><b>' + esc(q.audio.title) + '</b><span>' + esc(q.audio.scene) + '</span>' +
        '<div class="audio-actions"><button class="btn btn-primary btn-sm" data-act="play-audio" type="button">▶ Nghe bài</button><button class="btn btn-soft btn-sm" data-act="play-audio-slow" type="button">🐢 Nghe chậm 0.8x</button><button class="btn btn-ghost btn-sm" data-act="stop-audio" type="button">⏹ Dừng</button><button class="btn btn-ghost btn-sm" data-act="play-question" type="button">❓ Đọc câu hỏi</button></div>' +
        '<div class="audio-status" aria-live="polite"></div>' +
        (revealed ? transcriptHTML(q) : '') + '</div></div>';
    }
    return '';
  }
  function runnerHTML() {
    if (!runner) return '';
    if (runner.finished) return runResultsHTML();
    const r = runner, q = r.qs[r.idx], ans = r.answers[r.idx], revealed = r.mode === 'practice' && r.revealed[r.idx], isTest = r.mode === 'test';
    const pct = Math.round(r.idx / r.n * 100);
    const answeredN = r.answers.filter((a) => a != null).length;
    const opts = '<div class="opts">' + q.opts.map((o, i) => {
      let cls = '';
      if (revealed) { if (i === q.a) cls = ' correct'; else if (i === ans) cls = ' wrong'; else cls = ' dim'; }
      else if (isTest && ans === i) cls = ' selected';
      return '<button class="opt' + cls + '" data-opt="' + i + '" type="button"' + (revealed ? ' disabled' : '') + '><span class="opt-letter">' + LETTERS[i] + '</span><span class="opt-text">' + esc(o) + '</span>' + (revealed && i === q.a ? '<span class="opt-mark">✓</span>' : revealed && i === ans ? '<span class="opt-mark">✕</span>' : '') + '</button>';
    }).join('') + '</div>';
    let explain = '';
    if (revealed) {
      const ok = ans === q.a;
      explain = '<div class="explain ' + (ok ? 'ok' : 'bad') + '"><div class="explain-head">' + (ok ? '✅ Chính xác!' : (ans === -1 || ans == null ? '👀 Đáp án đúng: ' + LETTERS[q.a] + '. ' + esc(q.opts[q.a]) : '❌ Chưa đúng. Đáp án đúng là ' + LETTERS[q.a] + '. ' + esc(q.opts[q.a]))) + '</div><p>' + esc(q.e || '') + '</p>' +
        (q.p2 ? '<details class="transcript"><summary>📄 Xem lời câu hỏi & đáp án</summary><div class="tr-body"><p><b>Q:</b> ' + esc(q.prompt) + '</p>' + q.opts.map((o, i) => '<p><b>(' + LETTERS[i] + ')</b> ' + esc(o) + '</p>').join('') + '</div></details>' : '') +
        transcriptHTML(q) + '</div>';
    }
    const tagTxt = q.tag && TAG_LABEL[q.tag] && ['listening', 'part2', 'part6', 'part7', 'vocab'].indexOf(q.tag) < 0 ? '<span class="pill pill-xs pill-slate">' + esc(TAG_LABEL[q.tag]) + '</span>' : '';
    let foot = '';
    if (isTest) {
      foot = '<div class="run-foot"><button class="btn btn-ghost" data-act="prev"' + (r.idx === 0 ? ' disabled' : '') + ' type="button">← Câu trước</button>' +
        (r.idx < r.n - 1 ? '<button class="btn btn-primary" data-act="next" type="button">Câu tiếp theo →</button>' : '<button class="btn btn-primary" data-act="submit" type="button">📤 Nộp bài</button>') + '</div>';
    } else {
      foot = '<div class="run-foot">' + (revealed
        ? '<button class="btn btn-primary btn-lg" data-act="next" type="button">' + (r.idx < r.n - 1 ? 'Câu tiếp theo →' : '🎉 Xem kết quả') + '</button>'
        : '<span class="muted small">Chọn một đáp án để xem giải thích ngay.</span><button class="btn btn-ghost btn-sm" data-act="skip" type="button">Bỏ qua / xem đáp án</button>') + '</div>';
    }
    let palette = '';
    if (isTest) {
      palette = '<div class="card palette-card"><div class="palette-top"><b>Bảng câu hỏi</b><span class="muted small">' + answeredN + '/' + r.n + ' câu đã trả lời</span></div><div class="palette">' + r.qs.map((_, i) => '<button class="pal-btn' + (r.answers[i] != null ? ' done' : '') + (i === r.idx ? ' cur' : '') + '" data-pal="' + i + '" type="button">' + (i + 1) + '</button>').join('') + '</div><button class="btn btn-primary btn-block" data-act="submit" type="button">📤 Nộp bài' + (answeredN < r.n ? ' (còn ' + (r.n - answeredN) + ' câu chưa làm)' : '') + '</button></div>';
    }
    return '<div class="wrap run-wrap">' +
      '<div class="card run-head">' +
        '<div class="run-head-top"><div class="run-title-wrap"><div class="eyebrow">' + (isTest ? 'Đang làm bài kiểm tra' : 'Đang luyện tập') + ' · ' + (r.idx + 1) + '/' + r.n + '</div><h1 class="run-title">' + esc(r.title) + '</h1>' + (r.subtitle && r.idx === 0 ? '<p class="muted small">' + esc(r.subtitle) + '</p>' : '') + '</div>' +
          (isTest ? '<div class="run-timer" id="runTimer">⏱ ' + fmtClock(r.remaining) + '</div>' : '') + '</div>' +
        '<div class="bar run-bar"><div class="bar-fill" style="width:' + pct + '%"></div></div>' +
      '</div>' +
      '<div class="card run-card">' +
        '<div class="q-meta"><span class="pill pill-xs pill-indigo">' + esc(q.src) + '</span>' + tagTxt + (isTest ? '<span class="pill pill-xs pill-amber">Không xem giải thích cho đến khi nộp bài</span>' : '') + '</div>' +
        (q.context ? q.context.map(ctxDocHTML).join('') : '') +
        (q.p2 ? audioBoxHTML(q, revealed, isTest) : (q.audio ? audioBoxHTML(q, revealed, isTest) : '') + '<div class="q-text">' + esc(q.prompt) + '</div>') +
        opts + explain + foot +
      '</div>' + palette +
    '</div>';
  }

  /*__RUNNER_NEXT__*/
  function runResultsHTML() {
    const r = runner, res = r.result, pct = res.total ? Math.round(res.score / res.total * 100) : 0;
    const msg = pct >= 90 ? 'Xuất sắc! 🌟' : pct >= 80 ? 'Rất tốt! 🎉' : pct >= 65 ? 'Khá lắm, tiếp tục phát huy! 💪' : pct >= 50 ? 'Ổn rồi — xem kỹ giải thích để tiến bộ nhé!' : 'Đừng nản! Mỗi câu sai là một bài học quý.';
    const srcKeys = Object.keys(res.bySrc);
    const dayNote = r.day && r.task ? '<div class="notice notice-green">✅ Kết quả đã được ghi nhận vào hoạt động Ngày ' + r.day + '. Câu sai đã tự động thêm vào sổ lỗi.</div>' : '';
    let wrongHTML = '';
    if (!res.wrong.length) {
      wrongHTML = '<div class="card perfect-card"><div class="finish-emoji">🎯</div><h2 class="card-title">Không sai câu nào!</h2><p class="muted">Tuyệt vời! Bạn đã làm đúng toàn bộ ' + res.total + ' câu. Hãy thử thách bản thân với phần khó hơn hoặc tăng tốc độ nhé.</p></div>';
    } else {
      wrongHTML = '<div class="card"><div class="card-head"><div><h2 class="card-title">📝 Chữa ' + res.wrong.length + ' câu sai</h2><p class="muted">Đọc kỹ giải thích và tự hỏi: mình sai vì kiến thức, vì bẫy hay vì bất cẩn? Tất cả đã được lưu vào sổ lỗi.</p></div></div>' +
        res.wrong.map((w) => {
          const q = r.qs[w.i]; const chosenTxt = (w.chosen == null || w.chosen < 0) ? '(chưa trả lời)' : (LETTERS[w.chosen] + '. ' + q.opts[w.chosen]);
          return '<div class="res-q"><div class="res-q-top"><span class="res-q-n">Câu ' + (w.i + 1) + '</span><span class="pill pill-xs pill-indigo">' + esc(q.src) + '</span>' + (q.tag && TAG_LABEL[q.tag] ? '<span class="pill pill-xs pill-slate">' + esc(TAG_LABEL[q.tag]) + '</span>' : '') + '</div>' +
            (q.context ? '<details class="q-ctx-toggle"><summary>📄 Xem lại đoạn văn / tài liệu</summary>' + q.context.map(ctxDocHTML).join('') + '</details>' : '') +
            (q.audio ? '<details class="transcript"><summary>📄 Xem transcript bài nghe</summary><div class="tr-body">' + q.audio.transcript.map((l) => '<p>' + (l.spk ? '<b>' + esc(l.spk) + ':</b> ' : '') + esc(l.text) + '</p>').join('') + '</div></details>' : '') +
            '<div class="res-q-prompt">' + esc(q.prompt) + '</div>' +
            '<div class="err-ans"><div class="ans-row bad"><span class="ans-lbl">Bạn chọn</span><span>' + esc(chosenTxt) + '</span></div><div class="ans-row good"><span class="ans-lbl">Đáp án</span><span>' + LETTERS[q.a] + '. ' + esc(q.opts[q.a]) + '</span></div></div>' +
            (q.e ? '<div class="explain"><b>Giải thích:</b> ' + esc(q.e) + '</div>' : '') + '</div>';
        }).join('') + '</div>';
    }
    const diag = r.kind === 'diagnostic' ? '<div class="card diag-card"><h2 class="card-title">🧭 Đọc kết quả chẩn đoán</h2><p class="muted">Điểm xuất phát của bạn là <b>670</b> (L 360 · R 310). Mục tiêu 800+ trong 90 ngày là hoàn toàn khả thi nếu bạn học đều mỗi tối. Hãy xem phần <b>Kết quả theo phần</b> bên dưới: Part nào dưới 60% sẽ được luyện nhiều hơn trong giai đoạn 1. Bắt đầu từ Ngày 1 trên trang Hôm nay nhé!</p></div>' : '';
    return '<div class="wrap run-wrap">' +
      '<div class="card result-hero' + (pct >= 80 ? ' great' : '') + '">' +
        '<div class="result-ring">' + ring(pct, { size: 118, sw: 11, label: res.score + '/' + res.total, fs: 26 }) + '<div class="result-ring-lbl">' + pct + '% đúng</div></div>' +
        '<div class="result-main"><div class="eyebrow">Kết quả · ' + esc(r.title) + '</div><h1 class="page-title">' + msg + '</h1>' +
          '<div class="chips-row"><span class="pill pill-indigo">' + res.score + ' câu đúng</span><span class="pill pill-rose">' + res.wrong.length + ' câu sai</span><span class="pill pill-slate">⏱ ' + fmtClock(res.seconds) + '</span>' + (r.timeLimit ? '<span class="pill pill-slate">Giới hạn ' + fmtClock(r.timeLimit) + '</span>' : '') + '</div>' +
          '<div class="today-actions two">' + (res.wrong.length ? '<button class="btn btn-primary" data-act="retry-wrong" type="button">🔄 Làm lại ' + res.wrong.length + ' câu sai</button>' : '') + '<button class="btn btn-soft" data-act="retry-all" type="button">↻ Làm lại tất cả</button></div>' +
        '</div>' +
      '</div>' + dayNote + diag +
      '<div class="card"><h2 class="card-title">📊 Kết quả theo phần</h2>' + srcKeys.map((k) => { const s = res.bySrc[k]; const p = Math.round(s.right / s.total * 100); return '<div class="skill-row"><div class="skill-top"><b>' + esc(k) + '</b><span>' + s.right + '/' + s.total + ' · ' + p + '%</span></div><div class="bar"><div class="bar-fill ' + (p >= 80 ? 'green' : p >= 60 ? 'amber' : 'rose') + '" style="width:' + p + '%"></div></div></div>'; }).join('') + '</div>' +
      wrongHTML +
      '<div class="day-nav"><button class="btn btn-soft" data-act="exit-run" type="button">← Quay lại</button>' + (r.day ? '<a class="btn btn-ghost" href="#/day/' + r.day + '">Về Ngày ' + r.day + '</a>' : '') + '<a class="btn btn-ghost" href="#/today">Hôm nay</a></div>' +
    '</div>';
  }

  function playAudioAction(act, q) {
    if (!q) return Promise.resolve(false);
    const base = (state.settings && state.settings.ttsRate) || 1;
    if (act === 'stop-audio') { stopSpeaking(); return Promise.resolve(true); }
    if (q.p2) {
      if (act === 'play-p2') return speakSeq(q.audioSeq);
      if (act === 'play-p2-slow') return speakSeq(q.audioSeq, { rate: base * 0.8 });
    }
    if (q.audio) {
      if (act === 'play-audio') return speakSeq(q.audio.seq);
      if (act === 'play-audio-slow') return speakSeq(q.audio.seq, { rate: base * 0.8 });
      if (act === 'play-question') return speakSeq([{ text: q.prompt, pause: 150 }]);
    }
    return Promise.resolve(false);
  }
  function selectOption(i) {
    const r = runner; if (!r || r.finished) return;
    if (r.mode === 'test') {
      r.answers[r.idx] = (r.answers[r.idx] === i) ? null : i;
      renderRunner(false);
      return;
    }
    if (r.revealed[r.idx]) return;
    r.answers[r.idx] = i; r.revealed[r.idx] = true;
    renderRunner(false);
  }
  function advanceRunner(delta) {
    const r = runner; if (!r || r.finished) return;
    const ni = r.idx + delta;
    if (ni < 0) return;
    if (ni >= r.n) { if (r.mode === 'test') { submitRun(); return; } finishRun(false); return; }
    r.idx = ni; stopSpeaking();
    renderRunner(true);
  }
  function submitRun() {
    const r = runner; if (!r || r.finished) return;
    const un = r.answers.filter((a) => a == null).length;
    if (un > 0 && !window.confirm('Bạn còn ' + un + ' câu chưa trả lời. Vẫn nộp bài chứ?')) return;
    finishRun(false);
  }
  function finishRun(auto) {
    const r = runner; if (!r || r.finished) return;
    r.finished = true; clearRunTimer(); stopSpeaking();
    const seconds = Math.max(1, Math.round((Date.now() - r.startedAt) / 1000));
    let score = 0; const bySrc = {}, wrong = [];
    r.qs.forEach((q, i) => {
      const chosen = r.answers[i]; const ok = chosen === q.a;
      if (!bySrc[q.src]) bySrc[q.src] = { right: 0, total: 0 };
      bySrc[q.src].total++; if (ok) { bySrc[q.src].right++; score++; }
      recordSkill(q, ok);
      if (ok) { if (r.kind === 'errors') resolveErrorRef(q.ref); }
      else { wrong.push({ i: i, chosen: chosen }); addError(q, chosen); }
      if (q.ref && q.ref.indexOf('vq-') === 0) {
        const m = /^vq-(\d+)-(\d+)-(\d+)$/.exec(q.ref);
        if (m) {
          const row = WORDS_BY_SET[Number(m[1])];
          const w = row && row[Number(m[2])];
          if (w && chosen != null) {
            if (ok) { if (srsOf(w.en)) gradeWord(w.en, 'good'); else markLearned(w.en); }
            else if (srsOf(w.en)) gradeWord(w.en, 'again');
          }
        }
      }
    });
    const total = r.qs.length, pct = total ? Math.round(score / total * 100) : 0;
    const at = new Date().toISOString();
    if (r.storeKey) state.results[r.storeKey] = { score: score, total: total, at: at };
    if (r.kind === 'diagnostic') state.diagnostic = { score: score, total: total, at: at, bySrc: bySrc };
    state.attempts.unshift({ at: at, kind: r.attemptKind, ref: r.ref, title: r.title, score: score, total: total, seconds: seconds });
    if (state.attempts.length > 150) state.attempts.length = 150;
    save();
    r.result = { score: score, total: total, pct: pct, bySrc: bySrc, wrong: wrong, seconds: seconds };
    if (r.day && r.task) markTask(r.day, r.task, { fromRun: true });
    if (pct >= 80) celebrate(pct >= 90);
    renderRunner(true);
  }
  function retryWrong() {
    const r = runner; if (!r || !r.result || !r.result.wrong.length) return;
    const qs = r.result.wrong.map((w) => r.qs[w.i]);
    const prev = { title: r.title, subtitle: 'Luyện lại ' + qs.length + ' câu sai · giải thích ngay sau mỗi câu', shortTitle: r.shortTitle, storeKey: null, attemptKind: r.attemptKind, kind: r.kind, back: r.back, day: r.day, task: r.task, ref: r.ref };
    runner = makeRunner(prev, 'practice', qs);
    renderRunner(true);
  }
  function retryAll() {
    const r = runner; if (!r) return;
    const cfg = { qs: r.qs, title: r.title, subtitle: r.subtitle, shortTitle: r.shortTitle, storeKey: r.storeKey, attemptKind: r.attemptKind, kind: r.kind, back: r.back, day: r.day, task: r.task, ref: r.ref, timeLimit: r.timeLimit, mode: r.mode };
    const sameMode = r.mode;
    runner = makeRunner(cfg, sameMode, null);
    if (sameMode === 'test' && runner.timeLimit) startRunTimer();
    renderRunner(true);
  }
  function bindRunner(root) {
    if (!runner) return;
    const r = runner, q = r.qs[r.idx];
    $$('[data-opt]', root).forEach((b) => b.addEventListener('click', () => selectOption(Number(b.getAttribute('data-opt')))));
    const next = $('[data-act="next"]', root); if (next) next.addEventListener('click', () => advanceRunner(1));
    const prev = $('[data-act="prev"]', root); if (prev) prev.addEventListener('click', () => advanceRunner(-1));
    const skip = $('[data-act="skip"]', root); if (skip) skip.addEventListener('click', () => { if (r.revealed[r.idx]) return; r.answers[r.idx] = -1; r.revealed[r.idx] = true; renderRunner(false); });
    $$('[data-act="submit"]', root).forEach((b) => b.addEventListener('click', submitRun));
    $$('[data-pal]', root).forEach((b) => b.addEventListener('click', () => { r.idx = Number(b.getAttribute('data-pal')); stopSpeaking(); renderRunner(true); }));
    $$('[data-act="play-p2"],[data-act="play-p2-slow"],[data-act="play-audio"],[data-act="play-audio-slow"],[data-act="play-question"]', root).forEach((b) => b.addEventListener('click', () => {
      const act = b.getAttribute('data-act');
      b.classList.add('playing');
      playAudioAction(act, q).then((ok) => {
        const stEl = $('.audio-status', root);
        /* ok === false khi bị lệnh mới hơn thay thế (status đang "on") → giữ .playing cho lệnh mới */
        if (ok !== false || !(stEl && stEl.classList.contains('on'))) b.classList.remove('playing');
        /* Không phát được giọng đọc (không phải do người dùng bấm Dừng): tự hiện transcript để vẫn luyện được */
        if (ok === false && stEl && stEl.classList.contains('err') && r.mode !== 'test' && q.audio) {
          const box = $('.audio-box', root);
          if (box && !$('details.transcript', box)) {
            const main = $('.audio-main', box);
            if (main) main.insertAdjacentHTML('beforeend', transcriptHTML(q));
          }
          $$('.audio-box details.transcript', root).forEach((d) => { d.open = true; });
          try { const d = $('.audio-box details.transcript', root); if (d && d.scrollIntoView) d.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); } catch (e) { /* ignore */ }
        }
      }).catch(() => { b.classList.remove('playing'); });
    }));
    $$('[data-act="stop-audio"]', root).forEach((b) => b.addEventListener('click', () => stopSpeaking()));
    const rw = $('[data-act="retry-wrong"]', root); if (rw) rw.addEventListener('click', retryWrong);
    const ra = $('[data-act="retry-all"]', root); if (ra) ra.addEventListener('click', retryAll);
    const ex = $('[data-act="exit-run"]', root); if (ex) ex.addEventListener('click', () => { const back = runner ? runner.back : '#/practice'; go(back); });
  }
  function renderRunner(toTop) {
    const v = $('#view'); if (!v || !runner) return;
    const y = window.scrollY;
    v.innerHTML = runnerHTML();
    bindRunner(v);
    if (toTop) window.scrollTo(0, 0); else window.scrollTo(0, y);
  }
  function runnerKey(e) {
    if (!runner || runner.finished) return;
    const tag = (e.target && e.target.tagName) || '';
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || e.ctrlKey || e.metaKey || e.altKey) return;
    const r = runner;
    if (r.mode === 'practice') {
      const k = e.key.toLowerCase();
      let idx = -1;
      if (/^[1-6]$/.test(k)) idx = Number(k) - 1;
      else if (/^[a-f]$/.test(k)) idx = k.charCodeAt(0) - 97;
      if (idx >= 0 && idx < r.qs[r.idx].opts.length && !r.revealed[r.idx]) { e.preventDefault(); selectOption(idx); return; }
      if (e.key === 'Enter' && r.revealed[r.idx] && !(e.target && e.target.closest && e.target.closest('button'))) { e.preventDefault(); advanceRunner(1); }
    } else {
      if (e.key === 'ArrowRight') { e.preventDefault(); advanceRunner(1); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); advanceRunner(-1); }
      else {
        const k = e.key.toLowerCase(); let idx = -1;
        if (/^[1-6]$/.test(k)) idx = Number(k) - 1;
        else if (/^[a-f]$/.test(k)) idx = k.charCodeAt(0) - 97;
        if (idx >= 0 && idx < r.qs[r.idx].opts.length) { e.preventDefault(); selectOption(idx); }
      }
    }
  }


  /* ------------------------------------------------------------------------
     ROUTER
     ------------------------------------------------------------------------ */
  function parseHash() {
    const raw = (location.hash || '').replace(/^#/, '') || '/today';
    const qi = raw.indexOf('?');
    const path = qi >= 0 ? raw.slice(0, qi) : raw;
    const qs = {};
    if (qi >= 0) {
      raw.slice(qi + 1).split('&').forEach((pair) => {
        if (!pair) return;
        const ei = pair.indexOf('=');
        const k = decodeURIComponent(ei >= 0 ? pair.slice(0, ei) : pair);
        const v = ei >= 0 ? decodeURIComponent(pair.slice(ei + 1).replace(/\+/g, ' ')) : '';
        qs[k] = v;
      });
    }
    const clean = path.replace(/\/+$/, '') || '/today';
    return { path: clean, parts: clean.split('/').filter(Boolean), qs: qs };
  }
  function renderRoute(opts) {
    opts = opts || {};
    const h = parseHash();
    const seg = h.parts[0] || 'today';
    clearRunTimer();
    stopSpeaking();
    try { ASR.abort(); } catch (e) { /* ignore */ }
    if (Rec.active || Rec.url) { try { Rec.cleanup(); } catch (e) { /* ignore */ } const ab = document.getElementById('recAudio'); if (ab) ab.removeAttribute('src'); }
    if (seg !== 'run') runner = null;
    let view;
    switch (seg) {
      case 'today': view = viewToday(); break;
      case 'day': view = viewDay(h.parts, h.qs); break;
      case 'roadmap': view = viewRoadmap(); break;
      case 'practice': view = viewPractice(h.parts, h.qs); break;
      case 'grammar':
        if (h.parts[1]) view = viewGrammarLesson(h.parts, h.qs);
        else { view = viewGrammarList(); view.top = { title: 'Ngữ pháp TOEIC', back: '#/practice' }; view.active = 'practice'; }
        break;
      case 'vocab':
        if (h.parts[1] === 'learn') view = viewVocabLearn(h.parts, h.qs);
        else if (h.parts[1] === 'review') view = viewVocabReview(h.parts, h.qs);
        else if (h.parts[1] === 'set') view = viewVocabSet(h.parts, h.qs);
        else if (h.parts[1] === 'quiz') view = viewRun(['run', 'vocab-quiz', h.parts[2] || '0'], h.qs);
        else view = viewVocab();
        break;
      case 'more': view = viewMore(); break;
      case 'comm': view = viewComm(h.parts, h.qs); break;
      case 'speak': view = viewSpeak(h.parts, h.qs); break;
      case 'write': view = viewWrite(h.parts, h.qs); break;
      case 'stats': view = viewStats(); break;
      case 'errors': view = viewErrors(h.parts, h.qs); break;
      case 'resources': view = viewResources(); break;
      case 'settings': view = viewSettings(); break;
      case 'mock': view = viewMock(h.parts, h.qs); break;
      case 'run': view = viewRun(h.parts, h.qs); break;
      default: view = viewToday(); break;
    }
    /* Các tab chính dùng topbar thương hiệu (không có nút back) */
    if ((seg === 'roadmap' || seg === 'practice' || seg === 'vocab' || seg === 'more') && !(seg === 'vocab' && h.parts[1])) view.top = {};
    if (seg === 'vocab' && h.parts[1] === 'quiz') { view.top = { title: 'Quiz từ vựng', back: '#/vocab' }; }
    renderTopbar(view.top || {});
    renderNav(view.active || tabFor(seg));
    const v = $('#view'); if (!v) return;
    const y = window.scrollY;
    v.innerHTML = view.html;
    if (view.bind) { try { view.bind(v); } catch (e) { console.error('Bind error', e); } }
    if (opts.keepScroll) window.scrollTo(0, y); else window.scrollTo(0, 0);
  }

  /* ------------------------------------------------------------------------
     Sự kiện toàn cục & khởi động
     ------------------------------------------------------------------------ */
  document.addEventListener('click', (e) => {
    const back = e.target && e.target.closest ? e.target.closest('[data-back]') : null;
    if (back) {
      e.preventDefault();
      if (runner && !runner.finished && runner.mode === 'test') {
        if (!window.confirm('Bạn đang làm bài kiểm tra. Thoát bây giờ sẽ không lưu kết quả. Vẫn thoát chứ?')) return;
      }
      go(back.getAttribute('data-back') || '#/today');
      return;
    }
    const g = e.target && e.target.closest ? e.target.closest('[data-go]') : null;
    if (g) {
      e.preventDefault();
      go(g.getAttribute('data-go'));
    }
  });
  document.addEventListener('keydown', runnerKey);
  window.addEventListener('hashchange', () => renderRoute());
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault(); deferredPrompt = e;
    try { if (parseHash().path === '/more') renderRoute({ keepScroll: true }); } catch (err) { /* ignore */ }
  });
  window.addEventListener('appinstalled', () => { deferredPrompt = null; toast('📲 Đã cài TOEIC 90! Hãy mở app từ màn hình chính nhé.', 'ok'); });
  window.addEventListener('offline', () => toast('📴 Bạn đang offline — app vẫn hoạt động bình thường.', ''));
  window.addEventListener('online', () => toast('🌐 Đã có kết nối Internet trở lại.', 'ok'));

  /* Cầu nối kiểm thử tự động (chỉ đọc/gọi hàm chấm điểm — không ảnh hưởng người dùng) */
  window.__TD = {
    version: APP_VERSION,
    scorePhrase: scorePhrase, scoreFree: scoreFree, alignWords: alignWords, analyzeWriting: analyzeWriting,
    balancedOpts: balancedOpts, buildDay: buildDay, qFromP2: qFromP2, qFromP5: qFromP5, qFromP6: qFromP6, qFromP7: qFromP7,
    qsFromListening: qsFromListening, questionByRef: questionByRef, getState: function () { return state; }
  };

  function boot() {
    loadState();
    try { TTS.init(); } catch (e) { /* ignore */ }
    if (!location.hash || location.hash === '#' || location.hash === '#/') {
      try { history.replaceState(null, '', location.pathname + location.search + '#/today'); } catch (e) { /* ignore */ }
    }
    renderRoute();
    if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) {
      window.addEventListener('load', () => {
        navigator.serviceWorker.register('sw.js').catch((err) => { console.warn('SW registration failed', err); });
      });
    }
    /* Nếu có hashchange xảy ra sau khi load xong TTS voices */
    try { if ('speechSynthesis' in window) window.speechSynthesis.onvoiceschanged = () => { try { TTS.init(); } catch (e) { /* ignore */ } }; } catch (e) { /* ignore */ }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
