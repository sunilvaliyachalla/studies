/* App Bootstrapper, Hash Router, State Manager & Dynamic ES6 Chapter Loader */
import { SYLLABUS_PARTS, CHAPTERS, SYLLABUS_TOPICS } from '../data/syllabus.js';
import { getLang, setLang, getState, getChapterProgress, getTotalStars, getCoverageStats, resetAll, setLastChapter, tPlain } from './store.js';
import { renderHeader, bindHeaderEvents } from './components/header.js';
import { renderTabs } from './components/tabs.js';
import { renderHeroSvg, renderThumb } from './visuals/diagramLab.js';
import { mountLessonMode } from './modes/lessonMode.js';
import { mountQuizGame } from './modes/quizGame.js';
import { mountExamEngine } from './modes/examEngine.js';
import { stopSpeech, playSfx } from './audio.js';

const app = document.getElementById('app');
const chapterCache = new Map();
let activeCleanup = null;
let homeFilter = 'all';
let homeQuery = '';

async function loadChapter(meta) {
  if (chapterCache.has(meta.id)) return chapterCache.get(meta.id);
  const mod = await import(`../data/chapters/${meta.file}`);
  chapterCache.set(meta.id, mod.default);
  return mod.default;
}

function cleanup() {
  stopSpeech();
  if (typeof activeCleanup === 'function') {
    activeCleanup();
    activeCleanup = null;
  }
}

function parseRoute() {
  const raw = (window.location.hash || '#home').replace(/^#/, '');
  if (!raw || raw === 'home') return { view: 'home' };
  if (raw === 'syllabus') return { view: 'syllabus' };
  if (raw === 'mock' || raw.startsWith('mock/')) {
    const scope = raw.split('/')[1] || 'all';
    return { view: 'mock', scope };
  }
  const [idRaw, mode] = raw.split('/');
  const legacyMap = { ch09: 'c6-01', ch10: 'c7-02' };
  const id = legacyMap[idRaw] || idRaw;
  const meta = CHAPTERS.find(c => c.id === id);
  if (meta) return { view: 'lesson', meta, mode: mode || 'easy' };
  return { view: 'home' };
}

async function route() {
  cleanup();
  const r = parseRoute();
  if (r.view === 'home') renderHome();
  else if (r.view === 'syllabus') renderSyllabus();
  else if (r.view === 'mock') await renderMock(r.scope);
  else if (r.view === 'lesson') await renderLesson(r.meta, r.mode);
}

function renderHome() {
  document.body.classList.remove('inside');
  const lang = getLang();
  const cov = getCoverageStats(CHAPTERS);
  const stars = getTotalStars();
  const xp = getState().xp || 0;
  const lastId = getState().lastChapter;
  const lastMeta = CHAPTERS.find(c => c.id === lastId) || CHAPTERS[0];

  const q = homeQuery.trim().toLowerCase();
  const partsHtml = SYLLABUS_PARTS.filter(p => homeFilter === 'all' || p.id === homeFilter).map(part => {
    const items = CHAPTERS.filter(c => c.part === part.id).filter(c => {
      if (!q) return true;
      return `${c.title.ml} ${c.title.en} ${c.hook.ml} ${c.hook.en} ${(c.tags || []).join(' ')}`.toLowerCase().includes(q);
    });
    if (!items.length) return '';
    return `
      <section class="part">
        <div class="part-head">
          <h2>${tPlain(part.title)}</h2>
          <span class="part-sub">${part.subtitle}</span>
        </div>
        <div class="cards">
          ${items.map(c => {
            const p = getChapterProgress(c.id);
            const doneCount = Object.values(p.doneModes).filter(Boolean).length;
            const dots = ['easy','try','spot','why','play','exam'].map(m => `<i class="${p.doneModes[m] ? 'on' : ''}"></i>`).join('');
            return `
              <a class="card" href="#${c.id}/easy">
                <div class="pic">${renderThumb(c.thumb)}</div>
                <div class="cardt">
                  <span class="card-num">${c.badge || `Unit ${c.num}`}</span>
                  <b>${c.title.ml}</b>
                  <span class="hook">${lang === 'ml' ? c.hook.ml : c.title.en}</span>
                  <div class="cardb">
                    <span class="dots" aria-label="${doneCount} of 6 modes done">${dots}</span>
                    <span>${doneCount}/6 ${p.stars ? `· ${'★'.repeat(p.stars)}` : ''}</span>
                  </div>
                </div>
              </a>
            `;
          }).join('')}
        </div>
      </section>
    `;
  }).join('');

  app.innerHTML = `
    <header class="hero">
      <div class="wrap">
        <div>
          <span class="hero-kicker">All 6 SCERT Books (V · VI · VII) &amp; UPST / TTC</span>
          <h1>ശാസ്ത്രപാഠം</h1>
          <p class="lead">Full standalone interactive lessons &amp; exams for every unit of <b>SCERT Kerala Basic Science Classes 5, 6 &amp; 7 (Parts 1 &amp; 2)</b> plus all <b>24 UPST Physics &amp; Chemistry</b> syllabus topics — with bundled neural Malayalam audio.</p>
          <div class="cta">
            <a class="go" href="#${lastMeta.id}/easy">${lastId ? 'Continue / തുടരുക' : 'Start Learning / തുടങ്ങാം'} →</a>
            <a class="go-sec" href="#mock/all">⏱ Grand Mock (30 Qs)</a>
            <a class="go-sec" href="#syllabus">📋 Syllabus Map (${SYLLABUS_TOPICS.length})</a>
            <div class="lang-pills" role="group" aria-label="Language">
              ${[['both','ML+EN'],['ml','മലയാളം'],['en','EN']].map(([id,lbl]) =>
                `<button type="button" data-hl="${id}" class="${lang===id?'on':''}">${lbl}</button>`
              ).join('')}
            </div>
          </div>
          <div class="cov-strip">
            <span><b>${cov.pct}%</b> Book Coverage (${CHAPTERS.length} chapters)</span>
            <div class="cov-bar"><i style="width:${cov.pct}%"></i></div>
            <span>⭐ ${stars} Stars</span>
            <span>⚡ ${xp} XP</span>
          </div>
        </div>
        <div class="heropic">${renderHeroSvg()}</div>
      </div>
    </header>

    <main class="wrap">
      <div class="hub-bar" style="border-bottom:0;padding-bottom:4px">
        <div class="filter-row" aria-label="Book-wise Mock Exams">
          <span style="font-size:13px;font-weight:750;color:var(--deep);align-self:center;margin-right:4px">⏱ Book-wise Exams:</span>
          <a class="chip" href="#mock/c5" style="text-decoration:none">Class 5 Mock</a>
          <a class="chip" href="#mock/c6" style="text-decoration:none">Class 6 Mock</a>
          <a class="chip" href="#mock/c7" style="text-decoration:none">Class 7 Mock</a>
          <a class="chip" href="#mock/phychem" style="text-decoration:none">Phy &amp; Chem Mock</a>
          <a class="chip on" href="#mock/all" style="text-decoration:none">Full UPST Mock</a>
        </div>
      </div>
      <div class="hub-bar">
        <div class="filter-row">
          <button type="button" class="chip ${homeFilter==='all'?'on':''}" data-f="all">All (${CHAPTERS.length})</button>
          ${SYLLABUS_PARTS.map(p => `<button type="button" class="chip ${homeFilter===p.id?'on':''}" data-f="${p.id}">${p.short}</button>`).join('')}
        </div>
        <input class="search-in" id="hub-search" type="search" value="${homeQuery}" placeholder="Search topics (Light, വിത്ത്)...">
      </div>
      <div class="lessons">${partsHtml || '<p style="padding:24px;color:var(--soft)">No matching chapters found.</p>'}</div>
    </main>

    <footer class="foot-page">
      <div class="wrap">
        <p><b>Zero-Build ES6 Modular App · Ready for GitHub Pages.</b> All 37 chapters, progress, stars, XP, and exam analytics are saved locally on your device using <code>localStorage</code>. No login, no ads, no external tracking.</p>
        <p>Add new subjects or chapters anytime by creating a file from <code>data/chapters/chapter-template.js</code> and registering it in <code>data/syllabus.js</code>.</p>
        <button type="button" class="plainb" id="btn-reset">Reset Progress / പുരോഗതി മായ്ക്കുക</button>
      </div>
    </footer>
  `;

  app.querySelectorAll('[data-hl]').forEach(btn => {
    btn.addEventListener('click', () => { setLang(btn.dataset.hl); playSfx('tap'); renderHome(); });
  });
  app.querySelectorAll('[data-f]').forEach(btn => {
    btn.addEventListener('click', () => { homeFilter = btn.dataset.f; playSfx('tap'); renderHome(); });
  });
  const si = app.querySelector('#hub-search');
  if (si) {
    si.addEventListener('input', () => { homeQuery = si.value; renderHome(); app.querySelector('#hub-search')?.focus(); });
  }
  app.querySelector('#btn-reset')?.addEventListener('click', () => {
    if (confirm('Reset all saved progress, stars, and exam history?')) { resetAll(); renderHome(); }
  });
}

function renderSyllabus() {
  document.body.classList.remove('inside');
  const groups = [...new Set(SYLLABUS_TOPICS.map(s => s.group))];
  app.innerHTML = `
    ${renderHeader('സിലബസ് കവറേജ് · Syllabus Map', { showDrawer: false })}
    <main class="wrap syllabus-page">
      <h2 style="font-size:24px;color:var(--deep)">100% 1:1 SCERT Class 5–7 &amp; UPST Rankfile Topic Map</h2>
      <p style="color:var(--soft);margin-top:4px">Every single unit across all 6 SCERT Kerala Basic Science textbooks (27 standalone chapters) plus all 24 Physics &amp; Chemistry rankfile topics maps directly to an interactive module with Malayalam MP3 audio.</p>
      ${groups.map(g => {
        const list = SYLLABUS_TOPICS.filter(x => x.group === g);
        return `
          <section class="part">
            <h2 style="font-size:19px">${g}</h2>
            <div class="syl-grid">
              ${list.map((it, i) => {
                const p = getChapterProgress(it.chapterId);
                const done = Object.values(p.doneModes).filter(Boolean).length >= 2;
                return `<a class="syl-item" href="#${it.chapterId}/easy">
                  <span class="syl-badge ${done ? 'done' : ''}">${done ? '✓' : i + 1}</span>
                  <div><b>${it.ml}</b><span>${it.en}${it.ref ? ` · ${it.ref}` : ''}</span></div>
                </a>`;
              }).join('')}
            </div>
          </section>
        `;
      }).join('')}
    </main>
  `;
  bindHeaderEvents(app, { chapters: CHAPTERS, onRerender: renderSyllabus });
}

async function renderMock(scope = 'all') {
  document.body.classList.add('inside');
  const scopeMeta = {
    c5: { label: { ml: 'ക്ലാസ് 5 മോക്ക് പരീക്ഷ (ഭാഗം 1 & 2)', en: 'SCERT Class 5 Mock Exam (Parts 1 & 2)' }, target: 20 },
    c6: { label: { ml: 'ക്ലാസ് 6 മോക്ക് പരീക്ഷ (ഭാഗം 1 & 2)', en: 'SCERT Class 6 Mock Exam (Parts 1 & 2)' }, target: 20 },
    c7: { label: { ml: 'ക്ലാസ് 7 മോക്ക് പരീക്ഷ (ഭാഗം 1 & 2)', en: 'SCERT Class 7 Mock Exam (Parts 1 & 2)' }, target: 20 },
    phychem: { label: { ml: 'ഭൗതികശാസ്ത്രവും രസതന്ത്രവും മോക്ക് പരീക്ഷ', en: 'UPST Physics & Chemistry Mock Exam' }, target: 20 },
    all: { label: { ml: 'UPST / TTC സയൻസ് ഗ്രാൻഡ് മോക്ക് പരീക്ഷ', en: 'UPST / TTC Grand Science Mock Exam (All 6 Books)' }, target: 30 }
  }[scope] || { label: { ml: 'UPST / TTC സയൻസ് ഗ്രാൻഡ് മോക്ക് പരീക്ഷ', en: 'UPST / TTC Grand Science Mock Exam' }, target: 30 };

  app.innerHTML = `${renderHeader(tPlain(scopeMeta.label))}<div id="mode-host" class="desk" style="flex:1;min-height:0;align-items:center;justify-content:center;color:var(--chalk)">Loading question bank...</div>`;
  bindHeaderEvents(app, { chapters: CHAPTERS, onRerender: () => renderMock(scope) });

  const poolChapters = scope === 'all' ? CHAPTERS : CHAPTERS.filter(c => c.part === scope);
  const all = [];
  for (const meta of poolChapters) {
    try {
      const ch = await loadChapter(meta);
      (ch.quiz || []).forEach(q => all.push({
        ...q,
        chapterTitle: { ml: `${meta.num}. ${meta.title.ml}`, en: `${meta.num}. ${meta.title.en}` }
      }));
    } catch (_) {}
  }
  // Shuffle deterministically-fresh on each launch using Fisher-Yates
  for (let i = all.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [all[i], all[j]] = [all[j], all[i]];
  }
  const picked = all.slice(0, Math.min(scopeMeta.target, all.length));
  const host = app.querySelector('#mode-host');
  host.style = 'flex:1;min-height:0;display:flex;flex-direction:column';
  activeCleanup = mountExamEngine(host, {
    title: scopeMeta.label,
    questions: picked,
    durationSec: picked.length * 45
  });
}

async function renderLesson(meta, mode) {
  document.body.classList.add('inside');
  setLastChapter(meta.id);
  const validModes = ['easy', 'try', 'spot', 'why', 'play', 'exam'];
  if (!validModes.includes(mode)) mode = 'easy';

  app.innerHTML = `
    <div id="hdr-wrap">${renderHeader(`${meta.num}. ${meta.title.ml}`)}</div>
    <div id="tabs-wrap">${renderTabs(meta.id, mode)}</div>
    <div id="mode-host" style="flex:1;min-height:0;display:flex;flex-direction:column">
      <div style="padding:28px;color:var(--chalk)">Loading interactive chapter...</div>
    </div>
  `;

  let chapter;
  try {
    chapter = await loadChapter(meta);
  } catch (err) {
    const hostErr = app.querySelector('#mode-host');
    if (hostErr) {
      hostErr.innerHTML = `<div style="padding:28px;color:var(--chalk);text-align:center">
        <p style="margin-bottom:12px">Could not load chapter module (<code>${meta.file}</code>).</p>
        <button type="button" class="go" id="btn-retry-load">Retry / വീണ്ടും ശ്രമിക്കുക</button>
      </div>`;
      hostErr.querySelector('#btn-retry-load')?.addEventListener('click', () => renderLesson(meta, mode));
    }
    bindHeaderEvents(app, { chapters: CHAPTERS, currentId: meta.id, onLangChange: () => renderLesson(meta, mode) });
    return;
  }
  const refreshChrome = () => {
    const hw = app.querySelector('#hdr-wrap');
    if (hw) hw.innerHTML = renderHeader(`${meta.num}. ${getLang() === 'en' ? chapter.title.en : chapter.title.ml}`);
    const tw = app.querySelector('#tabs-wrap');
    if (tw) tw.innerHTML = renderTabs(meta.id, mode);
    bindHeaderEvents(app, {
      chapters: CHAPTERS,
      currentId: meta.id,
      onLangChange: () => renderLesson(meta, mode)
    });
  };
  refreshChrome();

  const host = app.querySelector('#mode-host');
  if (mode === 'play') {
    activeCleanup = mountQuizGame(host, chapter, { onProgressUpdate: refreshChrome });
  } else if (mode === 'exam') {
    activeCleanup = mountExamEngine(host, {
      title: { ml: `${meta.num}. ${chapter.title.ml}`, en: `${meta.num}. ${chapter.title.en}` },
      chapterId: chapter.id,
      questions: chapter.quiz || [],
      durationSec: Math.max(180, (chapter.quiz || []).length * 45),
      onProgressUpdate: refreshChrome
    });
  } else {
    mountLessonMode(host, chapter, mode, { onProgressUpdate: refreshChrome });
  }
}

window.addEventListener('hashchange', route);
route();
