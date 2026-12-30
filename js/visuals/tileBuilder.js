/* Reusable Brilliant-Style Visual Tile Builder (Drag or Tap colored tiles onto dashed drop zones) */
import { bindPickAndPlace } from '../interactions.js';
import { tPlain } from '../store.js';

/**
 * spec = {
 *   cols?: 1|2|3|4,
 *   twoCol?: boolean,
 *   slots: [{ id, label?: { ml, en }, accepts: itemId }],
 *   tiles: [{ id, label: { ml, en }, color?: 'y'|'s'|'p'|'g'|'w' }],
 *   onComplete?: () => void
 * }
 */
export function mountTileBuilder(el, spec) {
  const placed = {}; // slotId -> tileObj
  const usedTileIds = new Set();

  function draw() {
    const tilesHtml = spec.tiles.map((tile, i) => {
      const col = tile.color || ['y', 's', 'p', 'g'][i % 4];
      const isUsed = usedTileIds.has(tile.id);
      return `<div class="tile-chip ${col} ${isUsed ? 'placed' : ''}" data-item-id="${tile.id}">${tPlain(tile.label)}</div>`;
    }).join('');

    const gridCls = spec.cols ? `c${spec.cols}` : (spec.slots.length === 1 ? 'c1' : spec.slots.length === 3 ? 'c3' : spec.slots.length >= 4 && spec.slots.length % 4 === 0 ? 'c4' : '');
    const slotsHtml = spec.slots.map((sl, i) => {
      const p = placed[sl.id];
      const col = p ? (p.color || ['y', 's', 'p', 'g'][i % 4]) : '';
      return `<div class="slot-cell ${p ? `filled ${col}` : ''}" data-target-id="${sl.id}">
        ${sl.label ? `<span class="slot-lbl">${tPlain(sl.label)}</span>` : ''}
        <span>${p ? tPlain(p.label) : '?'}</span>
      </div>`;
    }).join('');

    el.innerHTML = `
      <div class="tile-stage ${spec.twoCol === false ? '' : 'two-col'}">
        <div class="tile-tray">${tilesHtml}</div>
        <div class="slot-box">
          <div class="slot-grid ${gridCls}">${slotsHtml}</div>
        </div>
      </div>
      <div class="stage-hint">${usedTileIds.size === spec.slots.length ? '✓ കൃത്യമായി നിർമ്മിച്ചു! (Great build!)' : 'ബ്ലോക്ക് ടാപ്പ് ചെയ്യുക അല്ലെങ്കിൽ വലിച്ചിട്ട് ഡാഷ് ബോക്സിൽ വയ്ക്കുക (Tap or drag tiles into dashed slots)'}</div>
    `;

    bindPickAndPlace(el, {
      itemSelector: '.tile-chip',
      targetSelector: '.slot-cell',
      onPlace: (itemId, targetSlotId) => {
        const slot = spec.slots.find(s => s.id === targetSlotId);
        if (!slot || placed[slot.id]) return false;
        const ok = Array.isArray(slot.accepts) ? slot.accepts.includes(itemId) : slot.accepts === itemId;
        if (!ok) return false;
        const tile = spec.tiles.find(t => t.id === itemId);
        placed[slot.id] = tile;
        usedTileIds.add(itemId);
        draw();
        if (usedTileIds.size >= spec.slots.length && spec.onComplete) {
          spec.onComplete();
        }
        return true;
      }
    });
  }

  draw();
}
