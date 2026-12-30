/* Timed UPST Exam Simulator with Countdown Timer, Clickable Question Palette, Mark-for-Review & Analytics */
import { renderNotebookShell, bindNotebookCommon } from '../components/notebookPanel.js';
import { recordExamResult, getState, tPlain } from '../store.js';
import { playSfx, autoSpeak } from '../audio.js';

function fmtTime(sec) {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

/**
 * questions: [{ q: { ml, en }, options: [...], answer: idx, explain?: { ml, en }, chapterTitle?: string }]
 */
export function mountExamEngine(container, { title, chapterId = null, questions, durationSec = 300, onProgressUpdate }) {
  let started = false;
  let submitted = false;
  let idx = 0;
  let remaining = durationSec;
  let answers = new Array(questions.length).fill(null);
  let marked = new Set();
  let timer = null;

  function stopTimer() {
    if (timer) { clearInterval(timer); timer = null; }
  }

  function submit() {
    stopTimer();
    submitted = true;
    const correct = questions.filter((q, i) => answers[i] === q.answer).length;
    const attempted = answers.filter(a => a !== null).length;
    const accuracy = questions.length ? Math.round((correct / questions.length) * 100) : 0;
    recordExamResult({
      scope: typeof title === 'string' ? title : (title?.en || title?.ml || 'Exam'),
      chapterId,
      score: correct,
      total: questions.length,
      attempted,
      accuracy,
      timeSec: durationSec - remaining
    });
    if (onProgressUpdate) onProgressUpdate();
    playSfx(accuracy >= 60 ? 'win' : 'ok');
    render();
  }

  function start() {
    started = true;
    submitted = false;
    idx = 0;
    remaining = durationSec;
    answers = new Array(questions.length).fill(null);
    marked.clear();
    stopTimer();
    timer = setInterval(() => {
      remaining = Math.max(0, remaining - 1);
      const tEl = container.querySelector('#exam-timer');
      if (tEl) {
        tEl.textContent = `⏱ ${fmtTime(remaining)}`;
        tEl.classList.toggle('low', remaining <= 30);
      }
      if (remaining === 0) submit();
    }, 1000);
    render();
    if (questions[0]) autoSpeak(questions[0].q, 'tap');
  }

  function render() {
    if (!started) {
      const recent = (getState().examHistory || []).slice(0, 3);
      container.innerHTML = `
        <div class="desk">
          <section class="board">
            <div style="text-align:center;color:var(--chalk);max-width:440px;padding:10px">
              <div style="color:var(--sun);font-size:13px;font-weight:750;letter-spacing:.05em">UPST / TTC EXAM SIMULATOR</div>
              <h2 style="font-size:24px;margin:8px 0">${tPlain(title)}</h2>
              <p style="font-size:14.5px;opacity:.9">${questions.length} Multiple Choice Questions · ${Math.round(durationSec / 60)} min Timer · Question Palette · Instant Analytics</p>
            </div>
          </section>
          ${renderNotebookShell({
            modeLabel: 'Exam · പരീക്ഷ',
            progressText: `${questions.length} Qs`,
            ask: { ml: 'യഥാർത്ഥ പരീക്ഷപോലെ സമയപരിധിയോടെ എഴുതി നോക്കാം.', en: 'Timed mock test with clickable question palette & full explanation review.' },
            bodyHtml: `
              <ul class="rules">
                <li>Click any number in the palette to jump between questions.</li>
                <li>Use <b>Mark for review</b> to revisit tricky questions before submitting.</li>
                <li>Instant accuracy breakdown &amp; Malayalam/English answer explanations.</li>
              </ul>
              ${recent.length ? `<div class="aidbox"><b>Recent Attempts:</b><br>${recent.map(r => `${r.date} — ${r.scope}: <b>${r.score}/${r.total}</b> (${r.accuracy}%)`).join('<br>')}</div>` : ''}
            `,
            showHelp: false,
            mainLabel: 'Start Timed Exam / തുടങ്ങാം',
            mainGlad: true
          })}
        </div>
      `;
      bindNotebookCommon(container, { ask: title, onMain: start });
      return;
    }

    if (submitted) {
      const correct = questions.filter((q, i) => answers[i] === q.answer).length;
      const wrong = questions.filter((q, i) => answers[i] !== null && answers[i] !== q.answer).length;
      const skipped = questions.filter((_, i) => answers[i] === null).length;
      const acc = Math.round((correct / questions.length) * 100);
      const revHtml = questions.map((q, i) => {
        const a = answers[i];
        const cls = a === null ? 'skip' : (a === q.answer ? '' : 'bad');
        return `<div class="rev-card ${cls}">
          <b>Q${i + 1}.</b> ${tPlain(q.q)}<br>
          <span style="color:var(--good);font-weight:700">✓ ${tPlain(q.options[q.answer])}</span>
          ${a !== null && a !== q.answer ? `<br><span style="color:var(--pen)">✗ Your answer: ${tPlain(q.options[a])}</span>` : (a === null ? `<br><span style="color:var(--sun-dark)">Skipped</span>` : '')}
          ${q.explain ? `<div style="margin-top:4px;color:var(--soft);font-size:13px">${tPlain(q.explain)}</div>` : ''}
        </div>`;
      }).join('');

      container.innerHTML = `
        <div class="desk">
          <section class="board">
            <div style="text-align:center;color:var(--chalk)">
              <div style="color:var(--sun);font-size:14px;font-weight:750">RESULT ANALYSIS</div>
              <div style="font-size:48px;font-weight:800;color:${acc >= 60 ? 'var(--mint)' : 'var(--sun)'}">${correct}/${questions.length}</div>
              <div style="font-size:16px">Accuracy: <b>${acc}%</b> · Time used: ${fmtTime(durationSec - remaining)}</div>
            </div>
          </section>
          ${renderNotebookShell({
            modeLabel: 'Exam Analytics',
            progressText: `${acc}%`,
            ask: { ml: 'പരീക്ഷാ വിശകലനവും ശരിയുത്തരങ്ങളും പരിശോധിക്കാം.', en: 'Review every question and explanation below.' },
            bodyHtml: `
              <div class="analytics-grid">
                <div class="stat-box"><b style="color:var(--good)">${correct}</b><span>Correct</span></div>
                <div class="stat-box"><b style="color:var(--pen)">${wrong}</b><span>Wrong</span></div>
                <div class="stat-box"><b style="color:var(--sun-dark)">${skipped}</b><span>Skipped</span></div>
              </div>
              <div class="rev-list">${revHtml}</div>
            `,
            showHelp: false,
            mainLabel: 'Retake Exam / വീണ്ടും എഴുതുക',
            mainGlad: false
          })}
        </div>
      `;
      bindNotebookCommon(container, { ask: `${correct} of ${questions.length}`, onMain: start });
      return;
    }

    const q = questions[idx];
    const palHtml = questions.map((_, i) => {
      const cls = ['pal-btn', i === idx ? 'cur' : '', marked.has(i) ? 'rev' : (answers[i] !== null ? 'ans' : '')].filter(Boolean).join(' ');
      return `<button type="button" class="${cls}" data-jump="${i}">${i + 1}</button>`;
    }).join('');

    const bodyHtml = `
      <div class="opts one">
        ${q.options.map((opt, i) => `
          <button type="button" class="opt ${answers[idx] === i ? 'hit' : ''}" data-eopt="${i}">${tPlain(opt)}</button>
        `).join('')}
      </div>
    `;

    container.innerHTML = `
      <div class="desk">
        <section class="board">
          <div class="exam-hud">
            <span>Q <b>${idx + 1}</b> / ${questions.length}</span>
            <span class="timer-pill ${remaining <= 30 ? 'low' : ''}" id="exam-timer">⏱ ${fmtTime(remaining)}</span>
          </div>
          <div class="palette">${palHtml}</div>
          <div class="pal-legend">
            <span><i style="background:var(--mint)"></i>Answered (${answers.filter(a=>a!==null).length})</span>
            <span><i style="background:var(--sun)"></i>Review (${marked.size})</span>
            <span><i style="background:#3a608c"></i>Pending</span>
          </div>
        </section>
        ${renderNotebookShell({
          modeLabel: q.chapterTitle ? tPlain(q.chapterTitle) : 'Exam Mode',
          progressText: `${idx + 1} of ${questions.length}`,
          ask: q.q,
          bodyHtml,
          showHelp: true,
          helpDisabled: false,
          mainLabel: idx < questions.length - 1 ? 'Save & Next →' : 'Submit Exam ✓',
          mainGlad: idx === questions.length - 1,
          extraFootHtml: `<div style="display:flex;justify-content:space-between;margin-bottom:6px;gap:8px">
            <button type="button" class="typeit" id="btn-prev" style="margin:0" ${idx === 0 ? 'disabled' : ''}>← Prev</button>
            <button type="button" class="typeit" id="btn-submit-early" style="margin:0">Submit Now</button>
          </div>`
        })}
      </div>
    `;

    // Repurpose Help button cleanly as "Mark for Review" inside Exam Mode
    const helpBtn = container.querySelector('#btn-help');
    if (helpBtn) {
      helpBtn.textContent = marked.has(idx) ? 'Unmark ★' : 'Mark Review ☆';
      helpBtn.classList.toggle('pulse', marked.has(idx));
    }

    container.querySelectorAll('[data-jump]').forEach(btn => {
      btn.addEventListener('click', () => { idx = Number(btn.dataset.jump); playSfx('tap'); render(); autoSpeak(questions[idx].q, 'tap'); });
    });
    container.querySelectorAll('[data-eopt]').forEach(btn => {
      btn.addEventListener('click', () => { answers[idx] = Number(btn.dataset.eopt); playSfx('tap'); render(); });
    });
    container.querySelector('#btn-prev')?.addEventListener('click', () => { if (idx > 0) { idx--; render(); autoSpeak(questions[idx].q, 'tap'); } });
    container.querySelector('#btn-submit-early')?.addEventListener('click', submit);

    bindNotebookCommon(container, {
      ask: q.q,
      onHelp: () => {
        if (marked.has(idx)) marked.delete(idx); else marked.add(idx);
        playSfx('tap');
        render();
      },
      onMain: () => {
        if (idx < questions.length - 1) { idx++; playSfx('tap'); render(); autoSpeak(questions[idx].q, 'tap'); }
        else submit();
      }
    });
  }

  render();
  return () => stopTimer();
}
