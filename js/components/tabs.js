/* Mode Bar: Easy start, Try it, Spot it, See why, Play, Exam */
import { getLang, getChapterProgress } from '../store.js';

export const MODES = [
  { id: 'easy', en: 'Easy start', ml: 'തുടക്കം' },
  { id: 'try',  en: 'Try it',     ml: 'ചെയ്യൂ' },
  { id: 'spot', en: 'Spot it',    ml: 'കണ്ടെത്തൂ' },
  { id: 'why',  en: 'See why',    ml: 'കാരണം' },
  { id: 'play', en: 'Play',       ml: 'കളിക്കൂ' },
  { id: 'exam', en: 'Exam',       ml: 'പരീക്ഷ' }
];

export function renderTabs(chapterId, activeMode) {
  const prog = getChapterProgress(chapterId);
  const lang = getLang();
  return `
    <nav class="tabs" aria-label="Lesson modes">
      ${MODES.map(m => {
        const cls = [m.id === activeMode ? 'here' : '', prog.doneModes[m.id] ? 'done' : ''].filter(Boolean).join(' ');
        const lbl = lang === 'ml' ? m.ml : m.en;
        return `<a href="#${chapterId}/${m.id}" class="${cls}">${lbl}</a>`;
      }).join('')}
    </nav>
  `;
}
