/* Graph-Paper Bottom Notebook Card, Speaker Prompt, Numeric Blank, Keypad, Feedback & Hints */
import { t, tPlain } from '../store.js';
import { speak, playSfx } from '../audio.js';

const ICON_SPEAKER = `<svg class="ic" width="20" height="20" viewBox="0 0 24 24"><path d="M11 5L6 9H2v6h4l5 4V5z"/><path d="M15.5 8.5a5 5 0 010 7"/></svg>`;
const ICON_ZOOM = `<svg class="ic" width="14" height="14" viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3M11 8v6M8 11h6"/></svg>`;
const ICON_KEY = `<svg class="ic" width="16" height="16" viewBox="0 0 24 24"><rect x="2" y="5" width="20" height="14" rx="2"/><path d="M6 9h2M10 9h2M14 9h2M18 9h0M6 13h2M10 13h4M16 13h2"/></svg>`;

export function renderNotebookShell({ modeLabel, progressText, ask, figureHtml, bodyHtml, showKeypad, keypadOpen, hintHtml, feedbackHtml, helpDisabled, helpPulse, mainLabel, mainGlad, showHelp = true, extraFootHtml = '' }) {
  const keysHtml = showKeypad && keypadOpen ? `
    <div class="keys" aria-label="Number keypad">
      ${['1','2','3','4','5','6','7','8','9','0','.','-','⌫','C'].map(k =>
        `<button type="button" class="key ${k==='⌫'||k==='C'?'fx':''}" data-key="${k}">${k}</button>`
      ).join('')}
    </div>
  ` : '';

  return `
    <section class="note" id="note-pane">
      <div class="scroll" id="note-scroll">
        <div class="meta">
          <span class="mode">${modeLabel || ''}</span>
          <span>${progressText || ''}</span>
        </div>
        ${figureHtml ? `<button type="button" class="fig" id="mini-fig" aria-label="Zoom diagram">${figureHtml}<span class="zoom">${ICON_ZOOM}</span></button>` : ''}
        <div class="ask">
          <button type="button" class="voice" id="btn-speak-ask" aria-label="Read aloud">${ICON_SPEAKER}</button>
          <div class="say">${t(ask)}</div>
        </div>
        <div class="work">${bodyHtml || ''}</div>
        ${feedbackHtml || ''}
        ${hintHtml || ''}
      </div>
      <div class="foot">
        ${extraFootHtml}
        ${keysHtml}
        <div class="acts">
          ${showHelp ? `<button type="button" class="help ${helpPulse ? 'pulse' : ''}" id="btn-help" ${helpDisabled ? 'disabled' : ''}>Help me</button>` : ''}
          <button type="button" class="main ${mainGlad ? 'glad' : ''}" id="btn-main">${mainLabel || 'Check'}</button>
        </div>
      </div>
    </section>
  `;
}

export function renderKeypadToggle(open) {
  return `<button type="button" class="typeit" id="btn-keypad">${ICON_KEY} ${open ? 'Hide keys' : 'Type'}</button>`;
}

export function bindNotebookCommon(root, { ask, onHelp, onMain, onKey, onKeypadToggle }) {
  const sp = root.querySelector('#btn-speak-ask');
  if (sp) sp.addEventListener('click', () => speak(ask));

  const fig = root.querySelector('#mini-fig');
  if (fig) {
    fig.addEventListener('click', () => {
      fig.classList.toggle('big');
      playSfx('tap');
    });
  }

  const helpBtn = root.querySelector('#btn-help');
  if (helpBtn && onHelp) helpBtn.addEventListener('click', onHelp);

  const mainBtn = root.querySelector('#btn-main');
  if (mainBtn && onMain) mainBtn.addEventListener('click', onMain);

  const kpBtn = root.querySelector('#btn-keypad');
  if (kpBtn && onKeypadToggle) kpBtn.addEventListener('click', onKeypadToggle);

  root.querySelectorAll('.key').forEach(btn => {
    btn.addEventListener('click', () => {
      playSfx('tap');
      if (onKey) onKey(btn.dataset.key);
    });
  });
}

export function renderExamTip(tip) {
  if (!tip) return '';
  return `<div class="aidbox"><span class="exam-badge">UPST / TTC TIP</span>${tPlain(tip)}</div>`;
}
