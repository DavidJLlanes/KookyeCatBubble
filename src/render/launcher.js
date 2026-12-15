// El aparato lanzabolas: base redondeada, cañón que gira y bola cargada.
import { LAUNCHER } from '../config/game.js';
import { drawBubbleSprite } from './sprites.js';
import { roundRectPath, ellipsePath, fillStroke } from './util/shapes.js';

const OUTLINE = '#8a4f3a';

function drawBarrel(ctx, aim) {
  ctx.save();
  ctx.translate(LAUNCHER.x, LAUNCHER.y);
  ctx.rotate(-aim);
  const g = ctx.createLinearGradient(0, -10, 0, 10);
  g.addColorStop(0, '#ffffff');
  g.addColorStop(1, '#ffd2dc');
  roundRectPath(ctx, 8, -10, 50, 20, 9);
  fillStroke(ctx, g, OUTLINE, 2);
  ctx.beginPath();
  ctx.moveTo(62, -9);
  ctx.lineTo(74, 0);
  ctx.lineTo(62, 9);
  ctx.closePath();
  fillStroke(ctx, '#ff8fa6', OUTLINE, 2);
  ctx.restore();
}

function drawBase(ctx) {
  const { x, y } = LAUNCHER;
  const g = ctx.createLinearGradient(0, y, 0, y + 46);
  g.addColorStop(0, '#ffc2cf');
  g.addColorStop(1, '#ff8ea8');
  ctx.beginPath();
  ctx.ellipse(x, y + 48, 52, 46, 0, Math.PI, 0);
  ctx.closePath();
  fillStroke(ctx, g, OUTLINE, 2);
  for (const dx of [-26, 0, 26]) {
    ellipsePath(ctx, x + dx, y + 34, 5, 5);
    fillStroke(ctx, dx === 0 ? '#fff4a3' : '#ffffff', OUTLINE, 1.5);
  }
  ellipsePath(ctx, x - 22, y + 14, 14, 6, -0.4);
  ctx.fillStyle = 'rgba(255,255,255,0.45)';
  ctx.fill();
}

export function drawLauncher(ctx, state, pixelRatio) {
  drawBarrel(ctx, state.aim);
  drawBase(ctx);
  if (!state.shot && state.status === 'playing') {
    drawBubbleSprite(ctx, state.current, LAUNCHER.x, LAUNCHER.y, pixelRatio);
  }
}

export function drawShot(ctx, state, pixelRatio) {
  if (state.shot) drawBubbleSprite(ctx, state.shot.type, state.shot.x, state.shot.y, pixelRatio);
}
