// Espacio libre para el tablero: la pantalla de partida menos la barra
// superior y los márgenes del panel. El panel se ajusta luego al tablero.
import { qs } from './dom.js';

const STAGE_PADDING = 8;
const STAGE_GAP = 10;

export function measureGameArea() {
  const screen = qs('#screen-game');
  const hud = qs('.hud', screen);
  return {
    width: screen.clientWidth - STAGE_PADDING * 2,
    height: screen.clientHeight - hud.offsetHeight - STAGE_GAP - STAGE_PADDING * 2,
  };
}

// La barra superior toma el mismo ancho que el panel del tablero.
export function alignHudToStage(canvas) {
  const hud = qs('#screen-game .hud');
  hud.style.width = `${canvas.getBoundingClientRect().width + STAGE_PADDING * 2}px`;
  hud.style.alignSelf = 'center';
}
