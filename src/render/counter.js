// Encimera de mármol rosado con vetas. Se genera una vez por resolución.
import { BOARD_WIDTH, BOARD_HEIGHT, FLOOR_Y } from '../config/game.js';
import { createRng } from '../core/rng.js';
import { roundRectPath } from './util/shapes.js';

const DEPTH = BOARD_HEIGHT - FLOOR_Y;
let cache = null;

function drawVeins(ctx, rng) {
  for (let i = 0; i < 7; i++) {
    const x0 = rng() * BOARD_WIDTH;
    ctx.beginPath();
    ctx.moveTo(x0, 0);
    ctx.bezierCurveTo(x0 + rng() * 80 - 40, DEPTH * 0.3, x0 + rng() * 120 - 60, DEPTH * 0.7, x0 + rng() * 160 - 80, DEPTH);
    ctx.strokeStyle = `rgba(${rng() > 0.5 ? '190,140,150' : '170,150,160'}, ${0.18 + rng() * 0.2})`;
    ctx.lineWidth = 0.6 + rng() * 1.4;
    ctx.stroke();
  }
}

function build(pixelRatio) {
  const canvas = document.createElement('canvas');
  canvas.width = Math.ceil(BOARD_WIDTH * pixelRatio);
  canvas.height = Math.ceil(DEPTH * pixelRatio);
  const ctx = canvas.getContext('2d');
  ctx.scale(pixelRatio, pixelRatio);
  const base = ctx.createLinearGradient(0, 0, 0, DEPTH);
  base.addColorStop(0, '#fff8f4');
  base.addColorStop(0.35, '#f7e6e2');
  base.addColorStop(1, '#e8cfd0');
  roundRectPath(ctx, 0, 0, BOARD_WIDTH, DEPTH + 10, 10);
  ctx.fillStyle = base;
  ctx.fill();
  ctx.save();
  ctx.clip();
  drawVeins(ctx, createRng(7));
  ctx.restore();
  ctx.fillStyle = 'rgba(255,255,255,0.95)';
  ctx.fillRect(8, 1, BOARD_WIDTH - 16, 1.5);
  const lip = ctx.createLinearGradient(0, 0, 0, 6);
  lip.addColorStop(0, 'rgba(150, 80, 80, 0.25)');
  lip.addColorStop(1, 'rgba(150, 80, 80, 0)');
  ctx.fillStyle = lip;
  ctx.fillRect(0, 3, BOARD_WIDTH, 6);
  return { canvas, pixelRatio };
}

export function drawCounter(ctx, pixelRatio) {
  if (!cache || cache.pixelRatio !== pixelRatio) cache = build(pixelRatio);
  ctx.drawImage(cache.canvas, 0, FLOOR_Y, BOARD_WIDTH, DEPTH);
}
