/* Web Speech API narration (ml-IN / en-IN) & Web Audio API SFX */
import { getSound, setSound, getLang } from './store.js';

let ctx = null;

function ensureCtx() {
  if (ctx) {
    if (ctx.state === 'suspended') ctx.resume().catch(() => {});
    return ctx;
  }
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return null;
  try { ctx = new AC(); } catch (e) { return null; }
  return ctx;
}

function beep(freq, dur, type = 'sine', gainVal = 0.06, delay = 0) {
  if (getSound() !== 'on') return;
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
  } catch (e) {}
}

export function playSfx(kind) {
  if (getSound() !== 'on') return;
  if (kind === 'tap') beep(520, 0.055, 'triangle', 0.045);
  else if (kind === 'place') beep(660, 0.08, 'sine', 0.06);
  else if (kind === 'ok') {
    beep(523.25, 0.12, 'triangle', 0.07, 0);
    beep(659.25, 0.14, 'triangle', 0.07, 0.085);
    beep(783.99, 0.2, 'triangle', 0.075, 0.17);
  } else if (kind === 'bad') {
    beep(235, 0.14, 'sawtooth', 0.04, 0);
    beep(190, 0.18, 'sawtooth', 0.038, 0.1);
  } else if (kind === 'win') {
    [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => beep(f, 0.22, 'triangle', 0.075, i * 0.095));
  }
}

export function stopSpeech() {
  try {
    if (window.speechSynthesis) window.speechSynthesis.cancel();
  } catch (e) {}
}

function pickVoice(code) {
  try {
    const vs = window.speechSynthesis?.getVoices?.() || [];
    if (code === 'ml') {
      return vs.find(v => /^ml/i.test(v.lang)) || vs.find(v => /malayalam/i.test(v.name)) || null;
    }
    return vs.find(v => /^en-IN/i.test(v.lang)) || vs.find(v => /^en/i.test(v.lang)) || null;
  } catch (e) {
    return null;
  }
}

export function speak(content) {
  if (getSound() !== 'on') return;
  stopSpeech();
  if (!window.speechSynthesis) { playSfx('tap'); return; }
  const lang = getLang();
  const ml = typeof content === 'string' ? content : (content?.ml || '');
  const en = typeof content === 'string' ? content : (content?.en || '');
  let text = '';
  let code = 'en';
  if (lang === 'en' && en) { text = en; code = 'en'; }
  else if (ml && pickVoice('ml')) { text = ml; code = 'ml'; }
  else if (en) { text = en; code = 'en'; }
  else { text = ml; code = /[അ-ൿ]/.test(ml) ? 'ml' : 'en'; }

  text = String(text || '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
  if (!text) return;
  try {
    const u = new SpeechSynthesisUtterance(text);
    const v = pickVoice(code);
    if (v) u.voice = v;
    u.lang = code === 'ml' ? 'ml-IN' : 'en-IN';
    u.rate = 0.96;
    u.pitch = 1.02;
    window.speechSynthesis.speak(u);
  } catch (e) {
    playSfx('tap');
  }
}

export function toggleSound() {
  const next = getSound() === 'on' ? 'off' : 'on';
  setSound(next);
  if (next === 'off') stopSpeech();
  else playSfx('place');
  return next;
}
