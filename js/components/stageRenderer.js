/* Universal Stage Renderer — Dispatches any declarative visual engine from chapter data */
import { mountDiagramLab, renderThumb } from '../visuals/diagramLab.js';
import { mountProcessFlow } from '../visuals/processFlow.js';
import { mountSimulationStage, renderSimFigure, hasSim } from '../visuals/simulationStage.js';
import { mountClassifierBoard } from '../visuals/classifierBoard.js';
import { mountTileBuilder } from '../visuals/tileBuilder.js';

export function renderStage(el, visualSpec, callbacks = {}) {
  if (!el) return;
  if (!visualSpec) {
    el.innerHTML = renderThumb('eco');
    return;
  }
  const type = visualSpec.type || 'sim';
  if (type === 'diagram') {
    mountDiagramLab(el, visualSpec);
  } else if (type === 'flow') {
    mountProcessFlow(el, visualSpec);
  } else if (type === 'sim') {
    mountSimulationStage(el, { ...visualSpec, onInteract: callbacks.onInteract });
  } else if (type === 'classifier') {
    mountClassifierBoard(el, { ...visualSpec, onComplete: callbacks.onComplete });
  } else if (type === 'tiles') {
    mountTileBuilder(el, { ...visualSpec, onComplete: callbacks.onComplete });
  } else if (type === 'figure') {
    const id = visualSpec.simId || visualSpec.preset;
    el.innerHTML = hasSim(id) ? renderSimFigure(id) : renderThumb(id || 'eco');
  } else if (type === 'thumb') {
    el.innerHTML = renderThumb(visualSpec.preset || 'eco');
  } else {
    const id = visualSpec.simId || 'eco';
    el.innerHTML = hasSim(id) ? renderSimFigure(id) : renderThumb(id);
  }
}

export function renderMiniFigure(visualSpec, fallbackSimId) {
  if (!visualSpec) return hasSim(fallbackSimId) ? renderSimFigure(fallbackSimId) : renderThumb(fallbackSimId || 'eco');
  if (visualSpec.simId && hasSim(visualSpec.simId)) return renderSimFigure(visualSpec.simId);
  return renderThumb(visualSpec.preset || visualSpec.simId || fallbackSimId || 'eco');
}
