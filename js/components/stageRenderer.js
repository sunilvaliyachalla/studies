/* Universal Stage Renderer — Dispatches any declarative visual engine from chapter data */
import { mountDiagramLab, renderThumb } from '../visuals/diagramLab.js';
import { mountProcessFlow } from '../visuals/processFlow.js';
import { mountSimulationStage, renderSimFigure } from '../visuals/simulationStage.js';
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
    el.innerHTML = renderSimFigure(visualSpec.simId || visualSpec.preset);
  } else if (type === 'thumb') {
    el.innerHTML = renderThumb(visualSpec.preset || 'eco');
  } else {
    el.innerHTML = renderSimFigure(visualSpec.simId || 'eco');
  }
}

export function renderMiniFigure(visualSpec, fallbackSimId) {
  if (!visualSpec) return renderSimFigure(fallbackSimId || 'eco');
  if (visualSpec.simId) return renderSimFigure(visualSpec.simId);
  return renderThumb(visualSpec.preset || fallbackSimId || 'eco');
}
