/* Controller for Easy start, Try it, Spot it & See why interactive learning modes */
import { renderStage, renderMiniFigure } from '../components/stageRenderer.js';
import { renderNotebookShell, renderKeypadToggle, bindNotebookCommon, renderExamTip, speakBtnHtml } from '../components/notebookPanel.js';
import { markModeDone, t, tPlain } from '../store.js';
import { playSfx, autoSpeak, speak } from '../audio.js';

const MODE_LABELS = {
  easy: { ml: 'തുടക്കം', en: 'Easy start' },
  try:  { ml: 'ചെയ്യൂ', en: 'Try it' },
  spot: { ml: 'കണ്ടെത്തൂ', en: 'Spot it' },
  why:  { ml: 'കാരണം കാണൂ', en: 'See why' }
};

export function mountLessonMode(container, chapter, mode, { onProgressUpdate }) {
  const steps = (chapter.modes && chapter.modes[mode]) || [];
  if (!steps.length) {
    container.innerHTML = `<div class="wrap" style="padding:24px"><p>No steps configured for this mode yet.</p></div>`;
    return;
  }

  let idx = 0;
  let solved = false;
  let hintOpen = false;
  let feedback = null; // { kind: 'yes'|'no'|'info', text }
  let wrongCount = 0;
  let typedVal = '';
  let keypadOpen = false;
  let pickedOpt = null;
  const wrongOpts = new Set();

  function render() {
    const step = steps[idx];
    const hasInteractiveCheck = step.check?.kind === 'mcq' || step.check?.kind === 'numeric' || step.visual?.type === 'tiles' || step.visual?.type === 'classifier';
    const isTaskCompleted = solved || (!step.check && step.visual?.type !== 'tiles' && step.visual?.type !== 'classifier');

    let bodyHtml = '';
    if (step.bullets?.length) {
      bodyHtml += `<ul class="rules">${step.bullets.map(b => `<li>${tPlain(b)}</li>`).join('')}</ul>`;
    }
    if (step.check?.kind === 'numeric') {
      const cls = solved ? 'ok' : (feedback?.kind === 'no' ? 'bad' : '');
      bodyHtml += `
        <div class="eq-line">
          <span>${step.check.prefix || ''}</span>
          <input class="blank ${cls}" id="num-input" inputmode="decimal" autocomplete="off" value="${typedVal}" placeholder="?" aria-label="Answer">
          <span>${step.check.unit || ''}</span>
        </div>
        <div>${renderKeypadToggle(keypadOpen)}</div>
      `;
    } else if (step.check?.kind === 'mcq') {
      bodyHtml += `
        <div class="opts ${step.check.singleCol ? 'one' : ''}">
          ${step.check.options.map((opt, i) => {
            const cls = solved && i === step.check.answer ? 'hit' : (wrongOpts.has(i) ? 'gone' : '');
            const dis = solved || wrongOpts.has(i) ? 'disabled' : '';
            return `<button type="button" class="opt ${cls}" data-opt="${i}" ${dis}>${tPlain(opt)}</button>`;
          }).join('')}
        </div>
      `;
    }

    const fbTxt = feedback ? tPlain(feedback.text) : '';
    const feedbackHtml = feedback ? `<div class="backsay ${feedback.kind}">${fbTxt}${speakBtnHtml(feedback.text, 'Read feedback')}</div>` : '';
    const hintTxt = hintOpen && step.hint ? tPlain(step.hint) : '';
    const hintHtml = (hintOpen && step.hint ? `<div class="aidbox">💡 ${hintTxt}${speakBtnHtml(step.hint, 'Read hint')}</div>` : '') + (solved || step.showTipAlways ? renderExamTip(step.examTip) : '');

    const mainLabel = isTaskCompleted
      ? (idx < steps.length - 1 ? 'Next → / അടുത്തത്' : 'Finish tab →')
      : (step.check?.kind === 'numeric' ? 'Check / പരിശോധിക്കൂ' : (step.check?.kind === 'mcq' ? 'Pick an option' : 'Complete above'));

    const figureHtml = mode === 'why' ? renderMiniFigure(step.visual, chapter.simId) : '';

    container.innerHTML = `
      <div class="desk">
        <section class="board" id="stage-pane"></section>
        ${renderNotebookShell({
          modeLabel: tPlain(MODE_LABELS[mode]),
          progressText: `${idx + 1} of ${steps.length}`,
          ask: step.ask,
          figureHtml,
          bodyHtml,
          showKeypad: step.check?.kind === 'numeric',
          keypadOpen,
          hintHtml,
          feedbackHtml,
          helpDisabled: !step.hint || hintOpen,
          helpPulse: wrongCount >= 1 && !solved && !!step.hint && !hintOpen,
          mainLabel,
          mainGlad: solved && isTaskCompleted
        })}
      </div>
    `;

    const stageEl = container.querySelector('#stage-pane');
    renderStage(stageEl, step.visual, {
      onComplete: () => {
        solved = true;
        feedback = { kind: 'yes', text: step.success || { ml: 'വളരെ നന്ന്! കൃത്യമായി പൂർത്തിയാക്കി.', en: 'Well done! You built it accurately.' } };
        playSfx('ok');
        autoSpeak(feedback.text, 'ok');
        render();
      },
      onInteract: () => {
        if (!step.check) solved = true;
      }
    });

    // Bind numeric input
    const numEl = container.querySelector('#num-input');
    if (numEl) {
      numEl.addEventListener('input', () => { typedVal = numEl.value; });
      numEl.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') handleMain();
      });
    }

    // Bind MCQ options
    container.querySelectorAll('[data-opt]').forEach(btn => {
      btn.addEventListener('click', () => {
        if (solved) return;
        const choice = Number(btn.dataset.opt);
        pickedOpt = choice;
        if (choice === step.check.answer) {
          solved = true;
          feedback = { kind: 'yes', text: step.success || step.check.explain || { ml: 'ശരിയുത്തരം!', en: 'Correct answer!' } };
          playSfx('ok');
          autoSpeak(feedback.text, 'ok');
        } else {
          wrongOpts.add(choice);
          wrongCount++;
          feedback = { kind: 'no', text: step.check.wrongHint || { ml: 'വീണ്ടും ശ്രമിക്കൂ. സൂചന കാണാൻ Help me അമർത്താം.', en: 'Try again. Tap Help me for a hint.' } };
          playSfx('bad');
          autoSpeak(feedback.text, 'bad');
          const np = container.querySelector('#note-pane');
          if (np) { np.classList.remove('off'); void np.offsetWidth; np.classList.add('off'); }
        }
        render();
      });
    });

    bindNotebookCommon(container, {
      ask: step.ask,
      onHelp: () => {
        hintOpen = true;
        playSfx('tap');
        if (step.hint) speak(step.hint);
        render();
      },
      onMain: handleMain,
      onKeypadToggle: () => {
        keypadOpen = !keypadOpen;
        render();
      },
      onKey: (k) => {
        if (k === 'C') typedVal = '';
        else if (k === '⌫') typedVal = typedVal.slice(0, -1);
        else typedVal += k;
        render();
      }
    });
  }

  function handleMain() {
    const step = steps[idx];
    const isTaskCompleted = solved || (!step.check && step.visual?.type !== 'tiles' && step.visual?.type !== 'classifier');

    if (!isTaskCompleted) {
      if (step.check?.kind === 'numeric') {
        const num = parseFloat(String(typedVal).trim());
        const target = Number(step.check.answer);
        const tol = step.check.tol ?? 0.05;
        if (!isNaN(num) && Math.abs(num - target) <= tol) {
          solved = true;
          feedback = { kind: 'yes', text: step.success || step.check.explain || { ml: 'കൃത്യമായ ഉത്തരം!', en: 'Spot on!' } };
          playSfx('ok');
          autoSpeak(feedback.text, 'ok');
        } else {
          wrongCount++;
          feedback = { kind: 'no', text: step.check.wrongHint || { ml: `ഉത്തരം വീണ്ടും പരിശോധിക്കൂ (${step.check.prefix || ''})`, en: 'Double-check your calculation and try again.' } };
          playSfx('bad');
          autoSpeak(feedback.text, 'bad');
        }
        render();
      } else {
        // Gentle nudge to finish interactive task
        feedback = { kind: 'info', text: { ml: 'മുകളിലെ ബോർഡിലെ പ്രവർത്തനം അല്ലെങ്കിൽ ഓപ്ഷൻ പൂർത്തിയാക്കൂ.', en: 'Complete the activity or select an option first.' } };
        playSfx('tap');
        autoSpeak(feedback.text, 'tap');
        render();
      }
      return;
    }

    if (idx < steps.length - 1) {
      idx++;
      solved = false;
      hintOpen = false;
      feedback = null;
      wrongCount = 0;
      typedVal = '';
      keypadOpen = false;
      pickedOpt = null;
      wrongOpts.clear();
      playSfx('tap');
      render();
      autoSpeak(steps[idx].ask, 'tap');
    } else {
      markModeDone(chapter.id, mode, 15);
      playSfx('win');
      if (onProgressUpdate) onProgressUpdate();
      const order = ['easy', 'try', 'spot', 'why', 'play', 'exam'];
      const next = order[order.indexOf(mode) + 1] || 'play';
      window.location.hash = `#${chapter.id}/${next}`;
    }
  }

  render();
  autoSpeak(steps[0].ask, 'none');
}
