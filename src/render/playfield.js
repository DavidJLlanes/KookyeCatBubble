// Escenario: panel de juego, techo que baja, línea de peligro y encimera.
import { BOARD_WIDTH, BOARD_HEIGHT, DANGER_Y, FLOOR_Y, ROW_HEIGHT, RADIUS } from '../config/game.js';
import { lowestRow } from '../core/board.js';
import { boardOffsetY } from '../game/state.js';
import { roundRectPath } from './util/shapes.js';

function drawCeiling(ctx, oy) {
  if (oy > 0) {
    const g = ctx.createLinearGradient(0, 0, 0, oy);
    g.addColorStop(0, '#e7b98f');
    g.addColorStop(1, '#d39a6b');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, BOARD_WIDTH, oy);
    ctx.fillStyle = 'rgba(255,255,255,0.25)';
    for (let x = 10; x < BOARD_WIDTH; x += 26) ctx.fillRect(x, 0, 10, oy);
  }
  ctx.fillStyle = '#b97a4c';
  roundRectPath(ctx, 0, oy - 5, BOARD_WIDTH, 7, 3);
  ctx.fill();
}

function drawDangerLine(ctx, state, time) {
  const lowestY = RADIUS + lowestRow(state.board) * ROW_HEIGHT + boardOffsetY(state);
  const near = DANGER_Y - lowestY < ROW_HEIGHT * 2.2;
  const pulse = near ? 0.5 + 0.5 * Math.sin(time * 8) : 0;
  ctx.save();
  ctx.setLineDash([7, 7]);
  ctx.lineDashOffset = -time * 12;
  ctx.strokeStyle = `rgba(232, 72, 96, ${0.35 + pulse * 0.5})`;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(4, DANGER_Y);
  ctx.lineTo(BOARD_WIDTH - 4, DANGER_Y);
  ctx.stroke();
  ctx.restore();
}

function drawCounter(ctx) {
  const g = ctx.createLinearGradient(0, FLOOR_Y, 0, BOARD_HEIGHT);
  g.addColorStop(0, '#f3d3ad');
  g.addColorStop(1, '#dcae7e');
  ctx.fillStyle = g;
  roundRectPath(ctx, 0, FLOOR_Y, BOARD_WIDTH, BOARD_HEIGHT - FLOOR_Y + 8, 8);
  ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,0.55)';
  ctx.fillRect(6, FLOOR_Y + 2, BOARD_WIDTH - 12, 2);
}

export function drawPlayfield(ctx, state, time) {
  ctx.fillStyle = 'rgba(255, 255, 255, 0.22)';
  roundRectPath(ctx, 0, 0, BOARD_WIDTH, DANGER_Y + 6, 12);
  ctx.fill();
  drawCeiling(ctx, boardOffsetY(state));
  drawDangerLine(ctx, state, time);
  drawCounter(ctx);
}
