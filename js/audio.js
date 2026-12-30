/* Rich Offline Audio Engine: Web Speech API (ml-IN / en-IN auto-read) + Web Audio API SFX */
import { getSound, setSound, getLang } from './store.js';

// Modes: 'all' (voice + tones), 'tones' (SFX only), 'off' (silent)
const MODES = ['all', 'tones', 'off'];
const SPEEDS = [0.95, 1.15, 0.8];
const SPEED_KEY = 'upst_voice_speed';

let ctx = null;
let awake = false;
let speakTimer = 0;
let currentSpeaking = false;
let speedIdx = 0;
const listeners = new Set();

try {
  const s = Number(localStorage.getItem(SPEED_KEY));
  if (SPEEDS.includes(s)) speedIdx = SPEEDS.indexOf(s);
} catch {}

// Normalize legacy 'on' -> 'all'
export function getAudioMode() {
  const m = getSound();
  if (m === 'on') return 'all';
  return MODES.includes(m) ? m : 'all';
}

export function getVoiceSpeed() {
  return SPEEDS[speedIdx] || 0.95;
}

export function cycleVoiceSpeed() {
  speedIdx = (speedIdx + 1) % SPEEDS.length;
  try { localStorage.setItem(SPEED_KEY, String(SPEEDS[speedIdx])); } catch {}
  notify();
  return SPEEDS[speedIdx];
}

export function onAudioChange(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

function notify() {
  listeners.forEach(fn => {
    try { fn({ mode: getAudioMode(), speaking: currentSpeaking, speed: getVoiceSpeed(), hasVoice: !!pickBestVoice() }); } catch {}
  });
}

export function isSpeaking() {
  return currentSpeaking;
}

export function unlockAudio() {
  if (awake) return;
  awake = true;
  ensureCtx();
  try {
    if (window.speechSynthesis && window.speechSynthesis.paused) {
      window.speechSynthesis.resume();
    }
  } catch {}
}

window.addEventListener('pointerdown', unlockAudio, { passive: true, once: false });
window.addEventListener('keydown', unlockAudio, { passive: true, once: false });

if (typeof window !== 'undefined' && window.speechSynthesis) {
  try {
    window.speechSynthesis.addEventListener?.('voiceschanged', () => notify());
  } catch {}
}

function ensureCtx() {
  if (ctx) {
    if (ctx.state === 'suspended') ctx.resume().catch(() => {});
    return ctx;
  }
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return null;
  try { ctx = new AC(); } catch { return null; }
  return ctx;
}

function toneStep(freq, dur, type = 'triangle', gainVal = 0.065, delay = 0) {
  if (getAudioMode() === 'off') return;
  const c = ensureCtx();
  if (!c) return;
  try {
    const start = c.currentTime + delay;
    const osc = c.createOscillator();
    const g = c.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, start);
    g.gain.setValueAtTime(0.0001, start);
    g.gain.exponentialRampToValueAtTime(gainVal, start + 0.015);
    g.gain.exponentialRampToValueAtTime(0.0001, start + dur);
    osc.connect(g);
    g.connect(c.destination);
    osc.start(start);
    osc.stop(start + dur + 0.02);
  } catch {}
}

const WAIT_AFTER = { none: 90, tap: 120, place: 180, ok: 420, bad: 360, win: 700 };

export function playSfx(kind) {
  if (getAudioMode() === 'off') return;
  if (kind === 'tap') toneStep(540, 0.055, 'triangle', 0.05);
  else if (kind === 'place') {
    toneStep(520, 0.08, 'triangle', 0.065, 0);
    toneStep(700, 0.11, 'triangle', 0.065, 0.065);
  } else if (kind === 'ok') {
    toneStep(523.25, 0.12, 'triangle', 0.08, 0);
    toneStep(659.25, 0.14, 'triangle', 0.08, 0.09);
    toneStep(783.99, 0.22, 'triangle', 0.085, 0.18);
  } else if (kind === 'bad') {
    toneStep(240, 0.13, 'sawtooth', 0.042, 0);
    toneStep(190, 0.18, 'sawtooth', 0.04, 0.1);
  } else if (kind === 'win') {
    [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => toneStep(f, 0.24, 'triangle', 0.08, i * 0.095));
  }
}

export function stopSpeech() {
  clearTimeout(speakTimer);
  try {
    if (window.speechSynthesis) window.speechSynthesis.cancel();
  } catch {}
  if (currentSpeaking) {
    currentSpeaking = false;
    notify();
  }
}

export function pickVoiceByLang(code) {
  try {
    const vs = window.speechSynthesis?.getVoices?.() || [];
    if (code === 'ml') {
      return vs.find(v => /^ml/i.test(v.lang)) || vs.find(v => /malayalam/i.test(v.name)) || null;
    }
    return vs.find(v => /^en[-_]IN/i.test(v.lang)) || vs.find(v => /^en/i.test(v.lang) && v.default) || vs.find(v => /^en/i.test(v.lang)) || null;
  } catch {
    return null;
  }
}

function pickBestVoice() {
  const lang = getLang();
  if (lang === 'en') return pickVoiceByLang('en');
  if (lang === 'ml') return pickVoiceByLang('ml') || pickVoiceByLang('en');
  return pickVoiceByLang('ml') || pickVoiceByLang('en');
}

/* Turn scientific symbols & formulas into natural spoken text */
export function cleanForSpeech(raw) {
  return String(raw || '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/CO₂/g, 'carbon dioxide ')
    .replace(/O₂/g, 'oxygen ')
    .replace(/N₂/g, 'nitrogen ')
    .replace(/H₂O/g, 'water ')
    .replace(/H₂/g, 'hydrogen ')
    .replace(/CH₄/g, 'methane ')
    .replace(/Fe₂O₃/g, 'iron oxide ')
    .replace(/m\/s²/g, ' metres per second squared ')
    .replace(/m\/s/g, ' metres per second ')
    .replace(/°C/g, ' degrees Celsius ')
    .replace(/°F/g, ' degrees Fahrenheit ')
    .replace(/Ω/g, ' ohms ')
    .replace(/λ/g, ' lambda ')
    .replace(/∠i/g, ' angle i ')
    .replace(/∠r/g, ' angle r ')
    .replace(/½/g, ' half ')
    .replace(/²/g, ' squared ')
    .replace(/³/g, ' cubed ')
    .replace(/×/g, ' times ')
    .replace(/÷/g, ' divided by ')
    .replace(/→|↔/g, ' to ')
    .replace(/∝/g, ' is proportional to ')
    .replace(/≥/g, ' greater than or equal to ')
    .replace(/≤/g, ' less than or equal to ')
    .replace(/−/g, ' minus ')
    .replace(/[✓✗★☆⏱💡🔁🔥🎮📋🏠]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function resolveSpeechText(content) {
  const lang = getLang();
  const ml = typeof content === 'string' ? content : (content?.ml || '');
  const en = typeof content === 'string' ? content : (content?.en || '');
  const mlVoice = pickVoiceByLang('ml');
  const enVoice = pickVoiceByLang('en');

  if (lang === 'en' && en) return { text: cleanForSpeech(en), langCode: 'en-IN', voice: enVoice };
  if (lang === 'ml') {
    if (mlVoice && ml) return { text: cleanForSpeech(ml), langCode: 'ml-IN', voice: mlVoice };
    if (en && enVoice) return { text: cleanForSpeech(en), langCode: 'en-IN', voice: enVoice };
    return { text: cleanForSpeech(ml || en), langCode: 'ml-IN', voice: null };
  }
  // 'both' (ML+EN): prefer Malayalam voice reading Malayalam if installed, else Indian English reading English
  if (mlVoice && ml) return { text: cleanForSpeech(ml), langCode: 'ml-IN', voice: mlVoice };
  if (en && enVoice) return { text: cleanForSpeech(en), langCode: 'en-IN', voice: enVoice };
  return { text: cleanForSpeech(en || ml), langCode: ml ? 'ml-IN' : 'en-IN', voice: enVoice || mlVoice };
}

function doSpeak(content, delay = 0, force = false) {
  const mode = getAudioMode();
  if (mode === 'off') return false;
  if (!force && mode !== 'all') return false;
  if (!window.speechSynthesis) {
    if (force) playSfx('tap');
    return false;
  }

  const { text, langCode, voice } = resolveSpeechText(content);
  if (!text) return false;

  stopSpeech();
  const run = () => {
    try {
      const u = new SpeechSynthesisUtterance(text);
      if (voice) u.voice = voice;
      u.lang = voice?.lang || langCode;
      u.rate = getVoiceSpeed();
      u.pitch = 1.02;
      u.onstart = () => { currentSpeaking = true; notify(); };
      u.onend = () => { currentSpeaking = false; notify(); };
      u.onerror = () => { currentSpeaking = false; notify(); };
      if (window.speechSynthesis.paused) window.speechSynthesis.resume();
      window.speechSynthesis.speak(u);
    } catch {
      currentSpeaking = false;
      notify();
    }
  };

  if (delay > 0) speakTimer = setTimeout(run, delay);
  else run();
  return true;
}

/** Manual speaker-button click: reads even in 'tones' mode; returns false if silenced or unsupported */
export function speak(content) {
  unlockAudio();
  return doSpeak(content, 0, true);
}

/** Automatic narration on step change / feedback / hint (fires only in 'all' mode after user gesture) */
export function autoSpeak(content, afterTone = 'none') {
  if (getAudioMode() !== 'all' || !awake) return false;
  return doSpeak(content, WAIT_AFTER[afterTone] ?? 120, false);
}

/** Cycle: all (Voice + SFX) -> tones (SFX only) -> off (Muted) */
export function toggleSound() {
  unlockAudio();
  const cur = getAudioMode();
  const next = MODES[(MODES.indexOf(cur) + 1) % MODES.length];
  setSound(next);
  if (next === 'off') {
    stopSpeech();
  } else if (next === 'tones') {
    stopSpeech();
    playSfx('tap');
  } else {
    playSfx('place');
  }
  notify();
  return next;
}

export function hasNativeVoice() {
  return !!pickBestVoice();
}
