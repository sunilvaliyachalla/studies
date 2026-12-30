/* Reusable Drag/Tap Sorting Buckets Visual Engine (Categories, True/False Traps, Match Pairs) */
import { bindPickAndPlace } from '../interactions.js';
import { tPlain } from '../store.js';

/**
 * spec = {
 *   buckets: [{ id, label: { ml, en } }],
 *   items: [{ id, label: { ml, en }, bucket, color? }],
 *   onComplete?: () => void
 * }
 */
export function mountClassifierBoard(el, spec) {
  const placed = {}; // itemId -> bucketId
  const palette = ['y', 's', 'p', 'g', 'w'];

  function draw() {
    const remaining = spec.items.filter(it => !placed[it.id]);
    const traysHtml = remaining.length
      ? remaining.map((it, i) => `<div class="tile-chip ${it.color || palette[i % palette.length]}" data-item-id="${it.id}">${tPlain(it.label)}</div>`).join('')
      : `<div style="color:var(--mint);font-weight:750;font-size:14px">✓ എല്ലാം കൃത്യമായി തരംതിരിച്ചു! (All sorted!)</div>`;

    const bucketsHtml = spec.buckets.map(b => {
      const itemsHere = spec.items.filter(it => placed[it.id] === b.id);
      return `<div class="bucket" data-target-id="${b.id}">
        <div class="bucket-title">${tPlain(b.label)}</div>
        <div class="bucket-items">
          ${itemsHere.map(it => `<span class="bucket-pill">${tPlain(it.label)}</span>`).join('')}
        </div>
      </div>`;
    }).join('');

    el.innerHTML = `
      <div class="tile-stage">
        <div class="tile-tray">${traysHtml}</div>
        <div class="bucket-grid">${bucketsHtml}</div>
        <div class="stage-hint">കാർഡ് ടാപ്പ് ചെയ്ത് / വലിച്ചിട്ട് ശരിയായ കോളത്തിൽ വയ്ക്കൂ (Tap or drag cards into buckets)</div>
      </div>
    `;

    bindPickAndPlace(el, {
      itemSelector: '.tile-chip',
      targetSelector: '.bucket',
      onPlace: (itemId, targetBucketId) => {
        const item = spec.items.find(x => x.id === itemId);
        if (!item || item.bucket !== targetBucketId) return false;
        placed[itemId] = targetBucketId;
        draw();
        if (Object.keys(placed).length === spec.items.length && spec.onComplete) {
          spec.onComplete();
        }
        return true;
      }
    });
  }

  draw();
}
