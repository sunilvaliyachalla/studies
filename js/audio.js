/* Rich Offline Audio Engine: Bundled Neural Malayalam MP3s (ml-IN-SobhanaNeural) + Web Speech Fallback + Web Audio SFX */
import { getSound, setSound, getLang, stripEnglishForMl } from './store.js';
import { ML_CLIPS } from '../audio/ml/clips.js';

// Modes: 'all' (voice + tones), 'tones' (SFX only), 'off' (silent)
const MODES = ['all', 'tones', 'off'];
const SPEEDS = [0.95, 1.15, 0.8];
const SPEED_KEY = 'upst_voice_speed';

let ctx = null;
let awake = false;
let speakTimer = 0;
let currentSpeaking = false;
let speedIdx = 0;
let player = null;
let runToken = 0;
const listeners = new Set();

try {
  const s = Number(localStorage.getItem(SPEED_KEY));
  if (SPEEDS.includes(s)) speedIdx = SPEEDS.indexOf(s);
} catch {}

function getPlayer() {
  if (!player) {
    player = new Audio();
    player.preload = 'auto';
  }
  return player;
}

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
  if (player && !player.paused) {
    try { player.playbackRate = SPEEDS[speedIdx]; } catch {}
  }
  notify();
  return SPEEDS[speedIdx];
}

export function onAudioChange(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

function notify() {
  listeners.forEach(fn => {
    try { fn({ mode: getAudioMode(), speaking: currentSpeaking, speed: getVoiceSpeed(), hasVoice: hasNativeVoice() }); } catch {}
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

window.addEventListener('pointerdown', unlockAudio, { passive: true });
window.addEventListener('keydown', unlockAudio, { passive: true });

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
  runToken++;
  clearTimeout(speakTimer);
  if (player) {
    try {
      player.pause();
      player.onended = player.onerror = null;
    } catch {}
  }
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

export function hasNativeVoice() {
  if (getLang() !== 'en' && Object.keys(ML_CLIPS).length > 0) return true;
  return !!(pickVoiceByLang('ml') || pickVoiceByLang('en'));
}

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
    .replace(/−/g, ' minus ')
    .replace(/[✓✗★☆⏱💡🔁🔥🎮📋🏠]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function findMlClip(mlRaw) {
  if (!mlRaw) return null;
  const key = String(mlRaw).trim();
  if (ML_CLIPS[key]) return ML_CLIPS[key];
  // Fallback if caller passed "Malayalam (English)" format
  const stripped = key.replace(/\s*\([^)]*\)\s*$/, '').trim();
  if (ML_CLIPS[stripped]) return ML_CLIPS[stripped];
  return null;
}

function playBundledMl(file, token) {
  return new Promise(resolve => {
    const a = getPlayer();
    const finish = ok => {
      a.onended = a.onerror = null;
      if (token === runToken && currentSpeaking) {
        currentSpeaking = false;
        notify();
      }
      resolve(ok);
    };
    a.onended = () => finish(true);
    a.onerror = () => finish(false);
    a.src = `./audio/ml/${file}`;
    try { a.playbackRate = getVoiceSpeed(); } catch {}
    currentSpeaking = true;
    notify();
    const p = a.play();
    if (p && p.catch) {
      p.catch(() => finish(false));
    }
  });
}

function speakSynthesis(content, token) {
  if (!window.speechSynthesis) return false;
  const lang = getLang();
  const ml = typeof content === 'string' ? content : (content?.ml || '');
  const en = typeof content === 'string' ? content : (content?.en || '');
  const mlVoice = pickVoiceByLang('ml');
  const enVoice = pickVoiceByLang('en');

  let text, langCode, voice;
  if (lang === 'en' && en) {
    text = cleanForSpeech(en); langCode = 'en-IN'; voice = enVoice;
  } else if (mlVoice && ml) {
    text = cleanForSpeech(stripEnglishForMl(ml)); langCode = 'ml-IN'; voice = mlVoice;
  } else if (en && enVoice) {
    text = cleanForSpeech(en); langCode = 'en-IN'; voice = enVoice;
  } else {
    text = cleanForSpeech(lang === 'ml' ? stripEnglishForMl(ml) : (en || ml)); langCode = ml ? 'ml-IN' : 'en-IN'; voice = enVoice || mlVoice;
  }
  if (!text) return false;

  try {
    const u = new SpeechSynthesisUtterance(text);
    if (voice) u.voice = voice;
    u.lang = voice?.lang || langCode;
    u.rate = getVoiceSpeed();
    u.pitch = 1.02;
    u.onstart = () => { if (token === runToken) { currentSpeaking = true; notify(); } };
    u.onend = () => { if (token === runToken) { currentSpeaking = false; notify(); } };
    u.onerror = () => { if (token === runToken) { currentSpeaking = false; notify(); } };
    if (window.speechSynthesis.paused) window.speechSynthesis.resume();
    window.speechSynthesis.speak(u);
    return true;
  } catch {
    return false;
  }
}

function doSpeak(content, delay = 0, force = false) {
  const mode = getAudioMode();
  if (mode === 'off') return false;
  if (!force && mode !== 'all') return false;

  stopSpeech();
  const token = runToken;
  const lang = getLang();
  const mlRaw = typeof content === 'string' ? content : (content?.ml || '');
  const clipFile = lang !== 'en' ? findMlClip(mlRaw) : null;

  const run = async () => {
    if (token !== runToken) return;
    if (clipFile) {
      const ok = await playBundledMl(clipFile, token);
      if (ok || token !== runToken) return;
    }
    speakSynthesis(content, token);
  };

  if (delay > 0) speakTimer = setTimeout(run, delay);
  else run();
  return true;
}

export function speak(content) {
  unlockAudio();
  return doSpeak(content, 0, true);
}

export function autoSpeak(content, afterTone = 'none') {
  if (getAudioMode() !== 'all' || !awake) return false;
  return doSpeak(content, WAIT_AFTER[afterTone] ?? 120, false);
}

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
