// Escenario de juego: zona de bolas abierta al paisaje, viga de madera como
// techo (con tablones al bajar), línea de peligro y mesa de picnic.
import { BOARD_WIDTH, DANGER_Y, ROW_HEIGHT, RADIUS } from '../config/game.js';
import { lowestRow } from '../core/board.js';
import { boardOffsetY } from '../game/state.js';
import { roundRectPath } from './util/shapes.js';
import { drawTable } from './table.js';

const BEAM = 14;
const WOOD_EDGE = '#5a3010';

function drawArea(ctx) {
  roundRectPath(ctx, 1.5, 0, BOARD_WIDTH - 3, DANGER_Y + 8, 16);
  ctx.fillStyle = 'rgba(255, 255, 255, 0.16)';
  ctx.fill();
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.6)';
  ctx.lineWidth = 3;
  ctx.stroke();
}

function drawPlanks(ctx, oy) {
  const g = ctx.createLinearGradient(0, 0, 0, oy);
  g.addColorStop(0, '#d9a066');
  g.addColorStop(1, '#b27236');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, BOARD_WIDTH, oy);
  ctx.strokeStyle = 'rgba(90, 48, 16, 0.55)';
  ctx.lineWidth = 2;
  for (let x = 40; x < BOARD_WIDTH; x += 40) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, oy);
    ctx.stroke();
  }
}

function drawBeam(ctx, y) {
  const g = ctx.createLinearGradient(0, y, 0, y + BEAM);
  g.addColorStop(0, '#e0a464');
  g.addColorStop(0.5, '#b8773a');
  g.addColorStop(1, '#8a5326');
  roundRectPath(ctx, -4, y, BOARD_WIDTH + 8, BEAM, 6);
  ctx.fillStyle = g;
  ctx.fill();
  ctx.strokeStyle = WOOD_EDGE;
  ctx.lineWidth = 2.5;
  ctx.stroke();
  ctx.fillStyle = 'rgba(255, 230, 190, 0.6)';
  ctx.fillRect(6, y + 2.5, BOARD_WIDTH - 12, 2);
  for (const x of [14, BOARD_WIDTH - 14]) {
    ctx.beginPath();
    ctx.arc(x, y + BEAM / 2, 3, 0, Math.PI * 2);
    ctx.fillStyle = '#ffe6a0';
    ctx.fill();
    ctx.strokeStyle = WOOD_EDGE;
    ctx.lineWidth = 1.5;
    ctx.stroke();
  }
}

function drawDangerLine(ctx, state, time) {
  const lowestY = RADIUS + lowestRow(state.board) * ROW_HEIGHT + boardOffsetY(state);
  const near = DANGER_Y - lowestY < ROW_HEIGHT * 2.2;
  const pulse = near ? 0.5 + 0.5 * Math.sin(time * 8) : 0;
  ctx.save();
  ctx.lineCap = 'round';
  ctx.shadowColor = 'rgba(255, 40, 60, 0.9)';
  ctx.shadowBlur = 4 + pulse * 12;
  ctx.setLineDash([10, 8]);
  ctx.lineDashOffset = -time * 16;
  ctx.strokeStyle = `rgba(255, 60, 80, ${0.6 + pulse * 0.4})`;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(12, DANGER_Y);
  ctx.lineTo(BOARD_WIDTH - 12, DANGER_Y);
  ctx.stroke();
  ctx.restore();
}

export function drawPlayfield(ctx, state, time, pixelRatio, height) {
  const oy = boardOffsetY(state);
  drawArea(ctx);
  if (oy > 0) drawPlanks(ctx, oy);
  drawDangerLine(ctx, state, time);
  drawTable(ctx, pixelRatio, height);
  drawBeam(ctx, oy - 4);
}
