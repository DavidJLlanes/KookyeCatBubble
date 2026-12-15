// Ajusta el lienzo al espacio disponible (que da `measure`), a la densidad
// de píxeles, y convierte coordenadas de pantalla a coordenadas del juego.
// En móviles altos el lienzo crece hacia abajo (hasta MAX_EXTRA unidades):
// el juego es el mismo y la mesa de picnic ocupa el hueco que sobraría.
import { BOARD_WIDTH, BOARD_HEIGHT } from '../config/game.js';
import { gameMaxDpr } from './quality.js';

const MAX_EXTRA = 130;

export function createView(canvas, measure) {
  const ctx = canvas.getContext('2d');
  const view = { canvas, ctx, scale: 1, pixelRatio: 1, height: BOARD_HEIGHT };

  view.resize = () => {
    const { width: w, height: h } = measure();
    const scale = Math.max(0.1, Math.min(w / BOARD_WIDTH, h / BOARD_HEIGHT));
    const dpr = Math.min(window.devicePixelRatio || 1, gameMaxDpr());
    const height = Math.min(BOARD_HEIGHT + MAX_EXTRA, Math.max(BOARD_HEIGHT, Math.floor(h / scale)));
    canvas.style.width = `${BOARD_WIDTH * scale}px`;
    canvas.style.height = `${height * scale}px`;
    canvas.width = Math.round(BOARD_WIDTH * scale * dpr);
    canvas.height = Math.round(height * scale * dpr);
    view.height = height;
    view.scale = scale;
    view.pixelRatio = scale * dpr;
  };

  view.toLogical = (clientX, clientY) => {
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((clientX - rect.left) / rect.width) * BOARD_WIDTH,
      y: ((clientY - rect.top) / rect.height) * view.height,
    };
  };

  view.begin = () => {
    ctx.setTransform(view.pixelRatio, 0, 0, view.pixelRatio, 0, 0);
    ctx.clearRect(0, 0, BOARD_WIDTH, view.height);
  };

  return view;
}
