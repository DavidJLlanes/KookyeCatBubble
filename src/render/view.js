// Ajusta el lienzo al contenedor, a la densidad de píxeles y convierte
// coordenadas de pantalla a coordenadas lógicas del juego.
import { BOARD_WIDTH, BOARD_HEIGHT } from '../config/game.js';

const MAX_DPR = 2;

export function createView(canvas, container) {
  const ctx = canvas.getContext('2d');
  const view = { canvas, ctx, scale: 1, pixelRatio: 1 };

  view.resize = () => {
    const css = getComputedStyle(container);
    const w = container.clientWidth - parseFloat(css.paddingLeft) - parseFloat(css.paddingRight);
    const h = container.clientHeight - parseFloat(css.paddingTop) - parseFloat(css.paddingBottom);
    const scale = Math.max(0.1, Math.min(w / BOARD_WIDTH, h / BOARD_HEIGHT));
    const dpr = Math.min(window.devicePixelRatio || 1, MAX_DPR);
    canvas.style.width = `${BOARD_WIDTH * scale}px`;
    canvas.style.height = `${BOARD_HEIGHT * scale}px`;
    canvas.width = Math.round(BOARD_WIDTH * scale * dpr);
    canvas.height = Math.round(BOARD_HEIGHT * scale * dpr);
    view.scale = scale;
    view.pixelRatio = scale * dpr;
  };

  view.toLogical = (clientX, clientY) => {
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((clientX - rect.left) / rect.width) * BOARD_WIDTH,
      y: ((clientY - rect.top) / rect.height) * BOARD_HEIGHT,
    };
  };

  view.begin = () => {
    ctx.setTransform(view.pixelRatio, 0, 0, view.pixelRatio, 0, 0);
    ctx.clearRect(0, 0, BOARD_WIDTH, BOARD_HEIGHT);
  };

  return view;
}
