/* Gamified Quiz Game Engine (XP, Streaks, Bonus Timer Bar, Retry Missed Questions, Stars) */
import { renderMiniFigure } from '../components/stageRenderer.js';
import { renderNotebookShell, bindNotebookCommon, speakBtnHtml } from '../components/notebookPanel.js';
import { recordQuizResult, getChapterProgress, tPlain } from '../store.js';
import { playSfx, autoSpeak, speak } from '../audio.js';

function starsSvg(count, big = false) {
  const sz = big ? 30 : 18;
  return `<span class="stars ${big ? 'big' : ''}">${[1,2,3].map(i =>
    `<svg width="${sz}" height="${sz}" viewBox="0 0 24 24" class="${i <= count ? 'on' : 'off'}" stroke-width="2"><polygon points="12 2 15.1 8.3 22 9.3 17 14.1 18.2 21 12 17.7 5.8 21 7 14.1 2 9.3 8.9 8.3 12 2"/></svg>`
  ).join('')}</span>`;
}

export function mountQuizGame(container, chapter, { onProgressUpdate }) {
  const pool = chapter.quiz || [];
  let queue = [...pool];
  let retryQueue = [];
  let started = false;
  let finished = false;
  let idx = 0;
  let points = 0;
  let streak = 0;
  let maxStreak = 0;
  let statuses = []; // 'full' | 'half' | 'miss'
  let answered = false;
  let picked = -1;
  let usedHint = false;
  let hintOpen = false;
  let bonusLeft = 100;
  let timer = null;

  function clearTimer() {
    if (timer) { clearInterval(timer); timer = null; }
  }

  function startRound(customPool) {
    queue = [...customPool];
    retryQueue = [];
    started = true;
    finished = false;
    idx = 0;
    points = 0;
    streak = 0;
    statuses = new Array(queue.length).fill('');
    answered = false;
    picked = -1;
    usedHint = false;
    hintOpen = false;
    startBonus();
    render();
    if (queue[0]) autoSpeak(queue[0].q, 'tap');
  }

  function startBonus() {
    clearTimer();
    bonusLeft = 100;
    timer = setInterval(() => {
      if (answered || finished || !started) return;
      bonusLeft = Math.max(0, bonusLeft - 4);
      const fill = container.querySelector('#bonus-fill');
      if (fill) fill.style.width = `${bonusLeft}%`;
      if (bonusLeft === 0) clearTimer();
    }, 800);
  }

  function render() {
    if (!started) {
      const prog = getChapterProgress(chapter.id);
      container.innerHTML = `
        <div class="desk">
          <section class="board">
            ${renderMiniFigure(null, chapter.simId)}
            <div class="stage-hint">XP + Streak Bonus + Retry Missed Questions</div>
          </section>
          ${renderNotebookShell({
            modeLabel: 'Play · ക്വിസ് ഗെയിം',
            progressText: `${pool.length} questions`,
            ask: { ml: `${chapter.title.ml} — വേഗത്തിലും കൃത്യമായും ഉത്തരം നൽകി നക്ഷത്രങ്ങൾ നേടൂ!`, en: `Answer ${pool.length} questions on ${chapter.title.en} to earn XP and 3 stars.` },
            bodyHtml: `
              <div class="levels">
                <button type="button" class="level" id="start-quiz">
                  <span style="font-size:24px">🎮</span>
                  <span><b>Play Full Quiz</b><br><span style="color:var(--soft)">Best: ${prog.bestQuiz || 0} pts · Missed questions come back!</span></span>
                  <span>${starsSvg(prog.stars || 0)}</span>
                </button>
              </div>
            `,
            showHelp: false,
            mainLabel: 'Start Play / തുടങ്ങാം',
            mainGlad: true
          })}
        </div>
      `;
      const go = () => { playSfx('tap'); startRound(pool); };
      container.querySelector('#start-quiz')?.addEventListener('click', go);
      bindNotebookCommon(container, { ask: chapter.title, onMain: go });
      return;
    }

    if (finished) {
      clearTimer();
      const hits = statuses.filter(s => s === 'full' || s === 'half').length;
      const pct = queue.length ? Math.round((hits / queue.length) * 100) : 0;
      const stars = pct >= 85 ? 3 : pct >= 60 ? 2 : pct >= 35 ? 1 : 0;
      recordQuizResult(chapter.id, points, stars);
      if (onProgressUpdate) onProgressUpdate();
      container.innerHTML = `
        <div class="desk">
          <section class="board">
            ${renderMiniFigure(null, chapter.simId)}
          </section>
          ${renderNotebookShell({
            modeLabel: 'Quiz Complete!',
            progressText: `${hits}/${queue.length}`,
            ask: { ml: `${points} പോയിന്റ് നേടി! (${pct}% കൃത്യത)`, en: `You scored ${points} points (${pct}% accuracy) · Best Streak: ${maxStreak}` },
            bodyHtml: `
              <div style="text-align:center">${starsSvg(stars, true)}</div>
              <div class="analytics-grid">
                <div class="stat-box"><b>${points}</b><span>Points / XP</span></div>
                <div class="stat-box"><b>${pct}%</b><span>Accuracy</span></div>
                <div class="stat-box"><b>🔥 ${maxStreak}</b><span>Best Streak</span></div>
              </div>
              ${retryQueue.length ? `<button type="button" class="opt" id="btn-retry" style="width:100%;text-align:center;margin-top:6px">🔁 തെറ്റിയ ${retryQueue.length} ചോദ്യങ്ങൾ വീണ്ടും കളിക്കൂ (Retry Missed)</button>` : ''}
            `,
            showHelp: false,
            mainLabel: 'Take Chapter Exam →',
            mainGlad: true
          })}
        </div>
      `;
      container.querySelector('#btn-retry')?.addEventListener('click', () => startRound(retryQueue));
      bindNotebookCommon(container, {
        ask: `${points} points`,
        onMain: () => { window.location.hash = `#${chapter.id}/exam`; }
      });
      return;
    }

    const q = queue[idx];
    const trackHtml = queue.map((_, i) => `<i class="${i === idx ? 'now' : statuses[i]}"></i>`).join('');
    const bodyHtml = `
      <div class="opts one">
        ${q.options.map((opt, i) => {
          let cls = '';
          if (answered) {
            if (i === q.answer) cls = 'hit';
            else if (i === picked) cls = 'gone';
          }
          return `<button type="button" class="opt ${cls}" data-qopt="${i}" ${answered ? 'disabled' : ''}>${tPlain(opt)}</button>`;
        }).join('')}
      </div>
    `;
    const fbTxt = answered ? tPlain(q.explain || '') : '';
    const fbHtml = answered
      ? `<div class="backsay ${picked === q.answer ? 'yes' : 'no'}">${picked === q.answer ? '✓ ' : '✗ '}${fbTxt}${fbTxt ? speakBtnHtml(q.explain, 'Read explanation') : ''}</div>`
      : '';
    const hintTxt = hintOpen && q.hint ? tPlain(q.hint) : '';
    const hintHtml = hintOpen && q.hint ? `<div class="aidbox">💡 ${hintTxt}${speakBtnHtml(q.hint, 'Read hint')}</div>` : '';

    container.innerHTML = `
      <div class="desk">
        <section class="board">
          <div class="gtop">
            <div class="track">${trackHtml}</div>
            <div style="display:flex;align-items:center;gap:8px">
              ${streak >= 2 ? `<span class="streak-badge">🔥 ${streak}</span>` : ''}
              <span><b>${points}</b> pts</span>
            </div>
            <div class="bonus"><i id="bonus-fill" style="width:${bonusLeft}%"></i></div>
          </div>
          <div style="text-align:center;color:var(--chalk);padding:18px 12px;max-width:400px">
            <div style="width:82px;height:82px;border-radius:50%;margin:0 auto 12px;border:3px dashed var(--sun);display:grid;place-items:center;font-size:32px;background:rgba(255,210,87,.12)">${answered ? (picked === q.answer ? '✓' : '!') : `Q${idx + 1}`}</div>
            <div style="font-size:13px;font-weight:750;color:var(--sky);letter-spacing:.04em">${chapter.title.ml}</div>
            <div style="font-size:12px;opacity:.8;margin-top:4px">${answered ? (picked === q.answer ? 'Great job! +XP earned' : 'Added to retry deck') : 'Speed bonus running — pick the best option!'}</div>
          </div>
        </section>
        ${renderNotebookShell({
          modeLabel: `Play · Q${idx + 1}`,
          progressText: `${idx + 1} of ${queue.length}`,
          ask: q.q,
          bodyHtml,
          feedbackHtml: fbHtml,
          hintHtml,
          helpDisabled: !q.hint || hintOpen || answered,
          mainLabel: answered ? (idx < queue.length - 1 ? 'Next →' : 'See Score') : 'Choose an answer',
          mainGlad: answered && picked === q.answer
        })}
      </div>
    `;

    container.querySelectorAll('[data-qopt]').forEach(btn => {
      btn.addEventListener('click', () => {
        if (answered) return;
        picked = Number(btn.dataset.qopt);
        answered = true;
        clearTimer();
        if (picked === q.answer) {
          streak++;
          maxStreak = Math.max(maxStreak, streak);
          const gain = (usedHint ? 10 : 20) + Math.round(bonusLeft / 10) + (streak >= 3 ? 5 : 0);
          points += gain;
          statuses[idx] = usedHint ? 'half' : 'full';
          playSfx('ok');
          autoSpeak(q.explain || { ml: 'ശരിയുത്തരം!', en: 'Correct!' }, 'ok');
        } else {
          streak = 0;
          statuses[idx] = 'miss';
          retryQueue.push(q);
          playSfx('bad');
          autoSpeak(q.explain || { ml: 'തെറ്റായ ഉത്തരം.', en: 'Not quite.' }, 'bad');
        }
        render();
      });
    });

    bindNotebookCommon(container, {
      ask: q.q,
      onHelp: () => { usedHint = true; hintOpen = true; playSfx('tap'); if (q.hint) speak(q.hint); render(); },
      onMain: () => {
        if (!answered) return;
        if (idx < queue.length - 1) {
          idx++;
          answered = false;
          picked = -1;
          usedHint = false;
          hintOpen = false;
          startBonus();
          render();
          autoSpeak(queue[idx].q, 'tap');
        } else {
          finished = true;
          playSfx('win');
          render();
        }
      }
    });
  }

  render();
  return () => clearTimer();
}
