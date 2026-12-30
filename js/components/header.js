/* Top Bar (< Title, Chapter Drawer, Language Toggle, Speed, 3-Mode Voice Toggle) */
import { getLang, setLang, getChapterProgress } from '../store.js';
import { getAudioMode, toggleSound, getVoiceSpeed, cycleVoiceSpeed } from '../audio.js';

const ICON_BACK = `<svg class="ic" width="22" height="22" viewBox="0 0 24 24"><path d="M15 18l-6-6 6-6"/></svg>`;
const ICON_MENU = `<svg class="ic" width="20" height="20" viewBox="0 0 24 24"><path d="M4 7h16M4 12h16M4 17h16"/></svg>`;
const ICON_VOL_ALL = `<svg class="ic" width="20" height="20" viewBox="0 0 24 24"><path d="M11 5L6 9H2v6h4l5 4V5z"/><path d="M15.5 8.5a5 5 0 010 7M18.5 5.5a9 9 0 010 13"/></svg>`;
const ICON_VOL_TONE = `<svg class="ic" width="20" height="20" viewBox="0 0 24 24"><path d="M11 5L6 9H2v6h4l5 4V5z"/><path d="M15.5 9.5a4 4 0 010 5"/></svg>`;
const ICON_VOL_OFF = `<svg class="ic" width="20" height="20" viewBox="0 0 24 24"><path d="M11 5L6 9H2v6h4l5 4V5z"/><path d="M22 9l-6 6M16 9l6 6"/></svg>`;

function voiceIcon(m) {
  return m === 'all' ? ICON_VOL_ALL : (m === 'tones' ? ICON_VOL_TONE : ICON_VOL_OFF);
}
function voiceLabel(m) {
  return m === 'all' ? 'Voice' : (m === 'tones' ? 'Tones' : 'Muted');
}

export function renderHeader(title, { showDrawer = true } = {}) {
  const mode = getAudioMode();
  const speed = getVoiceSpeed();
  const lang = getLang();
  const langLbl = lang === 'both' ? 'ML+EN' : (lang === 'ml' ? 'മലയാളം' : 'EN');
  return `
    <header class="bar">
      <a class="icon-btn" href="#home" aria-label="Home">${ICON_BACK}</a>
      ${showDrawer ? `<button type="button" class="icon-btn" id="btn-drawer" aria-label="Chapters">${ICON_MENU}</button>` : ''}
      <h1>${title}</h1>
      <div class="bar-right">
        <button type="button" class="lang-mini" id="btn-speed" aria-label="Voice speed" title="Voice speed">${speed}×</button>
        <button type="button" class="lang-mini" id="btn-lang" aria-label="Switch language">${langLbl}</button>
        <button type="button" class="snd" id="btn-snd" data-mode="${mode}" aria-label="Cycle audio mode: Voice, Tones, Off" title="Voice / Tones / Off">
          ${voiceIcon(mode)}<span>${voiceLabel(mode)}</span>
        </button>
      </div>
    </header>
  `;
}

export function bindHeaderEvents(root, { chapters, currentId, onLangChange, onRerender }) {
  const sndBtn = root.querySelector('#btn-snd');
  if (sndBtn) {
    sndBtn.addEventListener('click', () => {
      const m = toggleSound();
      sndBtn.dataset.mode = m;
      sndBtn.innerHTML = `${voiceIcon(m)}<span>${voiceLabel(m)}</span>`;
    });
  }

  const spBtn = root.querySelector('#btn-speed');
  if (spBtn) {
    spBtn.addEventListener('click', () => {
      const next = cycleVoiceSpeed();
      spBtn.textContent = `${next}×`;
    });
  }

  const langBtn = root.querySelector('#btn-lang');
  if (langBtn) {
    langBtn.addEventListener('click', () => {
      const order = ['both', 'ml', 'en'];
      const next = order[(order.indexOf(getLang()) + 1) % order.length];
      setLang(next);
      if (onLangChange) onLangChange(next);
      else if (onRerender) onRerender();
    });
  }

  const drawerBtn = root.querySelector('#btn-drawer');
  if (drawerBtn && chapters) {
    drawerBtn.addEventListener('click', () => openDrawer(chapters, currentId));
  }
}

function openDrawer(chapters, currentId) {
  const existing = document.querySelector('.drawer-backdrop');
  if (existing) existing.remove();
  const bd = document.createElement('div');
  bd.className = 'drawer-backdrop';
  bd.innerHTML = `
    <div class="drawer" role="dialog" aria-label="Chapter List">
      <div class="drawer-head">
        <b>അധ്യായങ്ങൾ (Chapters)</b>
        <button type="button" class="icon-btn" id="drawer-close" aria-label="Close">✕</button>
      </div>
      <div class="drawer-list">
        <a class="drawer-item" href="#home">🏠 ഹോം / All Chapters</a>
        <a class="drawer-item" href="#syllabus">📋 സിലബസ് കവറേജ് / Syllabus Map</a>
        <a class="drawer-item" href="#mock">⏱️ മോക്ക് പരീക്ഷ / Full Mock Exam</a>
        ${chapters.map(c => {
          const p = getChapterProgress(c.id);
          const done = Object.values(p.doneModes).filter(Boolean).length;
          const lang = getLang();
          const titleHtml = lang === 'ml'
            ? `${c.num}. ${c.title.ml}`
            : (lang === 'en' ? `${c.num}. ${c.title.en}` : `${c.num}. ${c.title.ml}<br><small style="color:var(--soft);font-weight:500">${c.title.en}</small>`);
          return `<a class="drawer-item ${c.id === currentId ? 'cur' : ''}" href="#${c.id}/easy">
            <span>${titleHtml}</span>
            <span style="font-size:12px;color:${done >= 4 ? 'var(--good)' : 'var(--soft)'}">${done}/6</span>
          </a>`;
        }).join('')}
      </div>
    </div>
  `;
  bd.addEventListener('click', (e) => {
    if (e.target === bd || e.target.id === 'drawer-close' || e.target.closest('.drawer-item')) {
      bd.remove();
    }
  });
  document.body.appendChild(bd);
}
