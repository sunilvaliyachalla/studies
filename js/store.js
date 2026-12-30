/* localStorage progress, 100% book/syllabus coverage tracker, language preference & exam history */
const KEY = 'upst_interactive_v1';

const DEFAULT_STATE = {
  lang: 'both', // 'both' | 'ml' | 'en'
  sound: 'on',  // 'on' | 'off'
  xp: 0,
  lastChapter: null,
  chapters: {}, // { [id]: { doneModes: { easy: true, ... }, stars: 0..3, bestQuiz: 0 } }
  examHistory: [] // [{ date, scope, score, total, accuracy, timeSec }]
};

let cache = null;

function load() {
  if (cache) return cache;
  try {
    const raw = localStorage.getItem(KEY);
    cache = raw ? { ...DEFAULT_STATE, ...JSON.parse(raw) } : { ...DEFAULT_STATE, chapters: {}, examHistory: [] };
    if (!cache.chapters) cache.chapters = {};
    if (!Array.isArray(cache.examHistory)) cache.examHistory = [];
  } catch (e) {
    cache = { ...DEFAULT_STATE, chapters: {}, examHistory: [] };
  }
  return cache;
}

function save() {
  try {
    localStorage.setItem(KEY, JSON.stringify(load()));
  } catch (e) {}
}

export function getState() {
  return load();
}

export function getLang() {
  return load().lang || 'both';
}

export function setLang(lang) {
  load().lang = lang;
  save();
}

export function getSound() {
  return load().sound || 'on';
}

export function setSound(mode) {
  load().sound = mode;
  save();
}

export function setLastChapter(id) {
  load().lastChapter = id;
  save();
}

export function ensureChapter(id) {
  const s = load();
  if (!s.chapters[id]) {
    s.chapters[id] = { doneModes: {}, stars: 0, bestQuiz: 0 };
  }
  return s.chapters[id];
}

export function markModeDone(chapterId, mode, xpGain = 15) {
  const ch = ensureChapter(chapterId);
  const first = !ch.doneModes[mode];
  ch.doneModes[mode] = true;
  if (first) load().xp = (load().xp || 0) + xpGain;
  save();
  return first;
}

export function recordQuizResult(chapterId, score, stars) {
  const ch = ensureChapter(chapterId);
  ch.doneModes.play = true;
  if (stars > (ch.stars || 0)) ch.stars = stars;
  if (score > (ch.bestQuiz || 0)) ch.bestQuiz = score;
  load().xp = (load().xp || 0) + Math.max(10, Math.round(score / 4));
  save();
}

export function recordExamResult(entry) {
  const s = load();
  s.examHistory.unshift({
    date: new Date().toISOString().slice(0, 10),
    ...entry
  });
  if (s.examHistory.length > 20) s.examHistory.length = 20;
  if (entry.chapterId && entry.accuracy >= 50) {
    ensureChapter(entry.chapterId).doneModes.exam = true;
  }
  s.xp = (s.xp || 0) + Math.round(entry.score * 4);
  save();
}

export function getChapterProgress(chapterId) {
  const ch = load().chapters[chapterId];
  return ch || { doneModes: {}, stars: 0, bestQuiz: 0 };
}

export function getTotalStars() {
  return Object.values(load().chapters).reduce((sum, c) => sum + (c.stars || 0), 0);
}

export function getCoverageStats(chaptersList) {
  const total = chaptersList.length;
  let completedModes = 0;
  let startedChapters = 0;
  let masteredChapters = 0;
  const maxModes = total * 6;
  for (const ch of chaptersList) {
    const p = getChapterProgress(ch.id);
    const doneCount = Object.values(p.doneModes).filter(Boolean).length;
    completedModes += doneCount;
    if (doneCount > 0) startedChapters++;
    if (doneCount >= 4 || p.stars >= 2) masteredChapters++;
  }
  return {
    total,
    startedChapters,
    masteredChapters,
    pct: maxModes ? Math.round((completedModes / maxModes) * 100) : 0
  };
}

export function resetAll() {
  cache = { ...DEFAULT_STATE, chapters: {}, examHistory: [] };
  save();
}

const KEEP_ML_ACRONYMS = new Set([
  'CPCRI', 'CTCRI', 'RRII', 'KAU', 'ISRO', 'FSSAI', 'WHO',
  'MRI', 'LED', 'CFL', 'LCD', 'MCB', 'BCG', 'OPV', 'DPT', 'PCV', 'RVV', 'MR',
  'BMI', 'BP', 'TB', 'DNA', 'RNA', 'HDL', 'LDL', 'ATP', 'RBC', 'WBC', 'ORS',
  'LPG', 'CNG', 'CFC', 'UV', 'IR', 'AC', 'DC', 'SI', 'HP', 'KE', 'PE',
  'FLHR', 'FRHR', 'EMI', 'SONAR', 'VIBGYOR', 'CO₂', 'O₂', 'N₂', 'H₂O', 'H₂', 'CH₄'
]);

export function stripEnglishForMl(raw) {
  if (!raw || typeof raw !== 'string') return '';
  // Only strip if string actually contains Malayalam script
  if (!/[\u0d00-\u0d7f]/.test(raw)) return raw;
  let s = raw;
  // Remove parentheticals containing English text (supports 1 level nested parens like (Mg(OH)₂))
  s = s.replace(/\s*\(((?:[^()]+|\([^()]*\))*)\)/g, (full, inner) => {
    const trimmed = inner.trim();
    if (!/[A-Za-z]/.test(trimmed)) return full;
    if (KEEP_ML_ACRONYMS.has(trimmed)) return full;
    // Mixed Malayalam + English inside parens: keep the Malayalam part cleanly
    if (/[\u0d00-\u0d7f]/.test(trimmed)) {
      const cleaned = trimmed
        .replace(/\s*\/\s*[A-Za-z][A-Za-z0-9\s\-&'’.,²³°Ωλθμ]*/g, '')
        .replace(/[A-Za-z][A-Za-z0-9\s\-&'’.,:]*\s*[—–\-]\s*/g, '')
        .replace(/\b(?:Unit|SCERT|pH|km|kg|cm|mm|m|s|N|J|W|V|A|Hz|dB|ly)\b/g, (m) => m === 'Unit' ? '' : m)
        .replace(/\s+/g, ' ')
        .trim();
      return cleaned && /[\u0d00-\u0d7f]/.test(cleaned) ? ` (${cleaned})` : '';
    }
    return '';
  });
  // Remove stray "SCERT VI Unit 7-ൽ" style textbook tags
  s = s.replace(/\bSCERT\s+[IVX]+\s+Unit\s+\d+\s*[–\-—]?\s*/gi, '');
  s = s.replace(/\bSCERT\s+[IVX]+\b/gi, '');
  // Clean up spacing around punctuation
  s = s.replace(/\s+([?.!,;:])/g, '$1').replace(/\s{2,}/g, ' ').trim();
  return s;
}

export function t(obj, lang = getLang()) {
  if (obj == null) return '';
  if (typeof obj === 'string') return lang === 'ml' ? stripEnglishForMl(obj) : obj;
  const ml = obj.ml || obj.en || '';
  const en = obj.en || obj.ml || '';
  if (lang === 'ml') return stripEnglishForMl(ml);
  if (lang === 'en') return en;
  if (ml === en) return ml;
  return `${ml}<span class="en-line">${en}</span>`;
}

export function tPlain(obj, lang = getLang()) {
  if (obj == null) return '';
  if (typeof obj === 'string') return lang === 'ml' ? stripEnglishForMl(obj) : obj;
  const ml = obj.ml || obj.en || '';
  const en = obj.en || obj.ml || '';
  if (lang === 'en') return en;
  if (lang === 'ml') return stripEnglishForMl(ml);
  if (!en || ml === en) return ml;
  const mlLow = ml.toLowerCase();
  const enLow = en.toLowerCase().trim();
  // Avoid duplicating "(Friction) (Friction)" or "(Contact) (Contact Force)"
  if (mlLow.includes(enLow) || /\([^)]*[a-z]{2,}[^)]*\)/i.test(ml)) return ml;
  return `${ml} (${en})`.trim();
}
