// Lanzador de dibujos animados: cúpula de caramelo con lunares, base dorada,
// cañón a rayas y halo alrededor de la bola cargada. Contornos marcados.
import { LAUNCHER } from '../config/game.js';
import { drawBubbleSprite, drawShadowSprite } from './sprites.js';
import { roundRectPath, ellipsePath, fillStroke } from './util/shapes.js';

const LINE = '#6e0f2c';
const W = 2.5;

function drawBarrel(ctx, aim) {
  ctx.save();
  ctx.translate(LAUNCHER.x, LAUNCHER.y);
  ctx.rotate(-aim);
  const body = ctx.createLinearGradient(0, -12, 0, 12);
  body.addColorStop(0, '#ffffff');
  body.addColorStop(1, '#ffd6e2');
  roundRectPath(ctx, 4, -12, 60, 24, 10);
  fillStroke(ctx, body, LINE, W);
  ctx.save();
  roundRectPath(ctx, 4, -12, 60, 24, 10);
  ctx.clip();
  ctx.fillStyle = '#ff3d6e';
  for (const x of [22, 40]) ctx.fillRect(x, -12, 8, 24);
  ctx.fillStyle = 'rgba(255,255,255,0.55)';
  ctx.fillRect(8, -9, 52, 4);
  ctx.restore();
  roundRectPath(ctx, 4, -12, 60, 24, 10);
  ctx.strokeStyle = LINE;
  ctx.lineWidth = W;
  ctx.stroke();
  roundRectPath(ctx, 58, -15, 12, 30, 5);
  fillStroke(ctx, '#ffc21a', '#8a4a00', W);
  ctx.restore();
}

function drawDome(ctx) {
  const { x, y } = LAUNCHER;
  ellipsePath(ctx, x, y + 52, 64, 10);
  ctx.fillStyle = 'rgba(90, 0, 20, 0.25)';
  ctx.fill();
  const dome = ctx.createRadialGradient(x - 18, y + 10, 4, x, y + 34, 62);
  dome.addColorStop(0, '#ff9fbb');
  dome.addColorStop(0.55, '#ff3d6e');
  dome.addColorStop(1, '#c0103e');
  ctx.beginPath();
  ctx.ellipse(x, y + 46, 54, 48, 0, Math.PI, 0);
  ctx.closePath();
  fillStroke(ctx, dome, LINE, W);
  ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
  for (const [dx, dy, r] of [[-34, 34, 4], [30, 30, 5], [-12, 20, 3], [40, 40, 3], [8, 38, 3.5]]) {
    ellipsePath(ctx, x + dx, y + dy, r, r);
    ctx.fill();
  }
  ellipsePath(ctx, x - 22, y + 14, 16, 7, -0.5);
  ctx.fillStyle = 'rgba(255, 255, 255, 0.6)';
  ctx.fill();
  const gold = ctx.createLinearGradient(0, y + 40, 0, y + 54);
  gold.addColorStop(0, '#fff0a0');
  gold.addColorStop(0.5, '#ffc21a');
  gold.addColorStop(1, '#d98000');
  roundRectPath(ctx, x - 60, y + 40, 120, 14, 7);
  fillStroke(ctx, gold, '#8a4a00', W);
  ctx.fillStyle = 'rgba(255,255,255,0.7)';
  ctx.fillRect(x - 52, y + 43, 104, 2);
}

function drawHalo(ctx, time) {
  const r = 27 + Math.sin(time * 4) * 2;
  const g = ctx.createRadialGradient(LAUNCHER.x, LAUNCHER.y, 14, LAUNCHER.x, LAUNCHER.y, r);
  g.addColorStop(0, 'rgba(255, 255, 220, 0.9)');
  g.addColorStop(1, 'rgba(255, 255, 220, 0)');
  ctx.fillStyle = g;
  ellipsePath(ctx, LAUNCHER.x, LAUNCHER.y, r, r);
  ctx.fill();
}

export function drawLauncher(ctx, state, pixelRatio, time) {
  drawBarrel(ctx, state.aim);
  drawDome(ctx);
  if (!state.shot && state.status === 'playing') {
    drawHalo(ctx, time);
    drawBubbleSprite(ctx, state.current, LAUNCHER.x, LAUNCHER.y, pixelRatio);
  }
}

export function drawShot(ctx, state, pixelRatio) {
  if (!state.shot) return;
  drawShadowSprite(ctx, state.shot.x, state.shot.y + 3, pixelRatio, 0.9);
  drawBubbleSprite(ctx, state.shot.type, state.shot.x, state.shot.y, pixelRatio);
}
