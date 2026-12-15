// Dibuja el jefe de la partida (si hay) sobre sus celdas del tablero.
import { BOSSES } from '../../config/bosses.js';
import { boardOffsetY } from '../../game/state.js';
import { bossBounds } from './bounds.js';
import { drawTortiton } from './tortiton.js';
import { drawReina } from './reina.js';
import { drawAtun } from './atun.js';
import { drawCopon } from './copon.js';
import { drawPizzone } from './pizzone.js';
import { drawBotillo } from './botillo.js';
import { drawBao } from './bao.js';
import { drawTacoLoco } from './tacoloco.js';
import { drawOsito } from './osito.js';
import { drawChef } from './chef.js';

const DRAWERS = { tortiton: drawTortiton, reina: drawReina, atun: drawAtun, copon: drawCopon, pizzone: drawPizzone, botillo: drawBotillo, bao: drawBao, tacoloco: drawTacoLoco, osito: drawOsito, chef: drawChef };

export function drawBoss(ctx, state, time) {
  const { boss } = state;
  if (!boss || boss.hp <= 0) return;
  const bounds = bossBounds(state.board, boardOffsetY(state));
  const draw = DRAWERS[boss.id];
  if (bounds && draw) draw(ctx, bounds, boss, BOSSES[boss.id].colors, time);
}
