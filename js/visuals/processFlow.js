/* Reusable Animated Process Flow / Cycle / Pathway Stepper Engine */
import { playSfx } from '../audio.js';
import { tPlain } from '../store.js';

/**
 * spec = {
 *   title: { ml, en },
 *   steps: [{ id, label: { ml, en }, badge?, detail: { ml, en } }],
 *   cycle?: boolean
 * }
 */
export function mountProcessFlow(el, spec) {
  let active = 0;
  let visited = new Set([0]);

  function draw() {
    const steps = spec.steps || [];
    const cur = steps[active] || steps[0];
    const nodesHtml = steps.map((st, i) => `
      <button type="button" class="flow-node ${i === active ? 'on' : (visited.has(i) ? 'done' : '')}" data-idx="${i}">
        ${st.badge ? `<div style="font-size:11px;opacity:.85">${st.badge}</div>` : ''}
        <div>${tPlain(st.label)}</div>
      </button>
      ${i < steps.length - 1 ? `<span class="flow-arrow" aria-hidden="true">→</span>` : (spec.cycle ? `<span class="flow-arrow" aria-hidden="true">↻</span>` : '')}
    `).join('');

    el.innerHTML = `
      ${spec.title ? `<div style="color:var(--sun);font-weight:750;font-size:14px;margin-bottom:6px;text-align:center">${tPlain(spec.title)}</div>` : ''}
      <div class="flow-track">${nodesHtml}</div>
      ${cur ? `<div class="flow-detail"><b>${active + 1}. ${tPlain(cur.label)}:</b> ${tPlain(cur.detail)}</div>` : ''}
      <div class="stage-hint">ഘട്ടങ്ങളിൽ ടാപ്പ് ചെയ്ത് മുന്നോട്ടുപോകൂ (Tap each stage to trace the flow)</div>
    `;

    el.querySelectorAll('.flow-node').forEach(btn => {
      btn.addEventListener('click', () => {
        active = Number(btn.dataset.idx);
        visited.add(active);
        playSfx('tap');
        draw();
      });
    });
  }

  draw();
}
