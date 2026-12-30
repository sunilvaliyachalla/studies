/* Unified Pointer Drag-and-Drop + Tap-to-Select / Tap-to-Place Engine (Accessible & Mobile-First) */
import { playSfx } from './audio.js';

export function bindPickAndPlace(container, { itemSelector, targetSelector, onPlace }) {
  let pickedId = null;

  function clearPicked() {
    container.querySelectorAll(`${itemSelector}.picked`).forEach(el => el.classList.remove('picked'));
    container.querySelectorAll(`${targetSelector}.over`).forEach(el => el.classList.remove('over'));
    pickedId = null;
  }

  function attemptPlace(itemId, targetEl) {
    if (!itemId || !targetEl) return;
    const targetId = targetEl.dataset.targetId;
    const ok = onPlace(itemId, targetId, targetEl);
    if (ok) {
      playSfx('place');
      clearPicked();
    } else {
      playSfx('bad');
      targetEl.classList.remove('wrong');
      void targetEl.offsetWidth;
      targetEl.classList.add('wrong');
      setTimeout(() => targetEl.classList.remove('wrong'), 480);
    }
  }

  container.querySelectorAll(itemSelector).forEach(el => {
    el.setAttribute('draggable', 'true');
    el.setAttribute('tabindex', '0');
    el.setAttribute('role', 'button');

    // Tap / Click select
    el.addEventListener('click', (e) => {
      if (el.classList.contains('placed')) return;
      e.stopPropagation();
      const id = el.dataset.itemId;
      if (pickedId === id) {
        clearPicked();
      } else {
        clearPicked();
        pickedId = id;
        el.classList.add('picked');
        playSfx('tap');
      }
    });

    // Keyboard select
    el.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        el.click();
      }
    });

    // Native HTML5 Drag-and-Drop (Desktop)
    el.addEventListener('dragstart', (e) => {
      if (el.classList.contains('placed')) { e.preventDefault(); return; }
      pickedId = el.dataset.itemId;
      el.classList.add('picked');
      try { e.dataTransfer.setData('text/plain', pickedId); e.dataTransfer.effectAllowed = 'move'; } catch (_) {}
    });
    el.addEventListener('dragend', () => {
      container.querySelectorAll(`${targetSelector}.over`).forEach(t => t.classList.remove('over'));
    });
  });

  container.querySelectorAll(targetSelector).forEach(target => {
    target.setAttribute('tabindex', '0');

    // Tap / Click drop
    target.addEventListener('click', (e) => {
      if (!pickedId) return;
      e.stopPropagation();
      attemptPlace(pickedId, target);
    });

    target.addEventListener('keydown', (e) => {
      if ((e.key === 'Enter' || e.key === ' ') && pickedId) {
        e.preventDefault();
        attemptPlace(pickedId, target);
      }
    });

    // Drag over / drop
    target.addEventListener('dragover', (e) => {
      e.preventDefault();
      target.classList.add('over');
    });
    target.addEventListener('dragleave', () => {
      target.classList.remove('over');
    });
    target.addEventListener('drop', (e) => {
      e.preventDefault();
      target.classList.remove('over');
      let id = pickedId;
      try { id = e.dataTransfer.getData('text/plain') || id; } catch (_) {}
      attemptPlace(id, target);
    });
  });

  return { clearPicked };
}
