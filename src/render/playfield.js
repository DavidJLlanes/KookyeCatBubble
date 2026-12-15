// Escenario: vitrina de cristal, techo de caramelo, línea de peligro
// luminosa y encimera de mármol.
import { BOARD_WIDTH, DANGER_Y, ROW_HEIGHT, RADIUS } from '../config/game.js';
import { lowestRow } from '../core/board.js';
import { boardOffsetY } from '../game/state.js';
import { roundRectPath } from './util/shapes.js';
import { drawCounter } from './counter.js';

function drawVitrine(ctx) {
  const g = ctx.createLinearGradient(0, 0, 0, DANGER_Y);
  g.addColorStop(0, 'rgba(255, 255, 255, 0.42)');
  g.addColorStop(1, 'rgba(255, 255, 255, 0.12)');
  roundRectPath(ctx, 0, 0, BOARD_WIDTH, DANGER_Y + 10, 18);
  ctx.fillStyle = g;
  ctx.fill();
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.75)';
  ctx.lineWidth = 1.2;
  ctx.stroke();
}

function drawCeiling(ctx, oy) {
  const bar = 10;
  const g = ctx.createLinearGradient(0, 0, 0, oy + bar);
  g.addColorStop(0, '#f3b27a');
  g.addColorStop(1, '#c7743f');
  ctx.save();
  roundRectPath(ctx, 0, 0, BOARD_WIDTH, DANGER_Y + 10, 18);
  ctx.clip();
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, BOARD_WIDTH, oy + bar - 4);
  ctx.fillStyle = 'rgba(255, 255, 255, 0.18)';
  for (let x = -20; x < BOARD_WIDTH; x += 28) {
    ctx.beginPath();
    ctx.moveTo(x, oy + bar - 4);
    ctx.lineTo(x + 12, oy + bar - 4);
    ctx.lineTo(x + 12 + oy * 0.4, 0);
    ctx.lineTo(x + oy * 0.4, 0);
    ctx.fill();
  }
  ctx.restore();
  ctx.fillStyle = 'rgba(255, 240, 220, 0.85)';
  ctx.fillRect(4, oy + bar - 6, BOARD_WIDTH - 8, 1.5);
  const shade = ctx.createLinearGradient(0, oy + bar - 4, 0, oy + bar + 14);
  shade.addColorStop(0, 'rgba(120, 50, 30, 0.22)');
  shade.addColorStop(1, 'rgba(120, 50, 30, 0)');
  ctx.fillStyle = shade;
  ctx.fillRect(0, oy + bar - 4, BOARD_WIDTH, 18);
}

function drawDangerLine(ctx, state, time) {
  const lowestY = RADIUS + lowestRow(state.board) * ROW_HEIGHT + boardOffsetY(state);
  const near = DANGER_Y - lowestY < ROW_HEIGHT * 2.2;
  const pulse = near ? 0.5 + 0.5 * Math.sin(time * 8) : 0;
  ctx.save();
  ctx.shadowColor = 'rgba(255, 70, 100, 0.9)';
  ctx.shadowBlur = 6 + pulse * 10;
  ctx.setLineDash([2, 9]);
  ctx.lineDashOffset = -time * 14;
  ctx.lineCap = 'round';
  ctx.strokeStyle = `rgba(255, 90, 115, ${0.45 + pulse * 0.5})`;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(10, DANGER_Y);
  ctx.lineTo(BOARD_WIDTH - 10, DANGER_Y);
  ctx.stroke();
  ctx.restore();
}

export function drawPlayfield(ctx, state, time, pixelRatio) {
  drawVitrine(ctx);
  drawCeiling(ctx, boardOffsetY(state));
  drawDangerLine(ctx, state, time);
  drawCounter(ctx, pixelRatio);
}
