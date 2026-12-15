// El aparato lanzabolas: cúpula de caramelo brillante con aro de oro rosa,
// cañón de porcelana y halo pulsante alrededor de la bola cargada.
import { LAUNCHER } from '../config/game.js';
import { drawBubbleSprite, drawShadowSprite } from './sprites.js';
import { roundRectPath, ellipsePath, fillStroke } from './util/shapes.js';

const ROSE_GOLD = ['#fff1dc', '#e8b48a', '#b9764e', '#f6d3b0'];

function roseGold(ctx, x0, x1) {
  const g = ctx.createLinearGradient(x0, 0, x1, 0);
  ROSE_GOLD.forEach((c, i) => g.addColorStop(i / (ROSE_GOLD.length - 1), c));
  return g;
}

function drawBarrel(ctx, aim) {
  ctx.save();
  ctx.translate(LAUNCHER.x, LAUNCHER.y);
  ctx.rotate(-aim);
  const body = ctx.createLinearGradient(0, -11, 0, 11);
  body.addColorStop(0, '#ffffff');
  body.addColorStop(0.5, '#fbeef0');
  body.addColorStop(1, '#e7c9cf');
  roundRectPath(ctx, 6, -11, 56, 22, 11);
  fillStroke(ctx, body, 'rgba(140, 70, 60, 0.55)', 1.2);
  for (const bx of [30, 52]) {
    roundRectPath(ctx, bx, -12, 5, 24, 2.5);
    ctx.fillStyle = '#e2a983';
    ctx.fill();
  }
  ctx.beginPath();
  ctx.moveTo(64, -8);
  ctx.quadraticCurveTo(80, 0, 64, 8);
  ctx.closePath();
  fillStroke(ctx, '#ffcf6b', '#c9853d', 1.2);
  ctx.restore();
}

function drawDome(ctx) {
  const { x, y } = LAUNCHER;
  ellipsePath(ctx, x, y + 50, 60, 9);
  ctx.fillStyle = 'rgba(120, 40, 40, 0.22)';
  ctx.fill();
  const dome = ctx.createRadialGradient(x - 20, y + 8, 6, x, y + 30, 64);
  dome.addColorStop(0, '#ffd4dc');
  dome.addColorStop(0.5, '#ff8aa0');
  dome.addColorStop(1, '#e8566f');
  ctx.beginPath();
  ctx.ellipse(x, y + 46, 54, 46, 0, Math.PI, 0);
  ctx.closePath();
  fillStroke(ctx, dome, 'rgba(150, 40, 60, 0.6)', 1.2);
  ellipsePath(ctx, x - 20, y + 16, 20, 8, -0.45);
  ctx.fillStyle = 'rgba(255, 255, 255, 0.55)';
  ctx.fill();
  roundRectPath(ctx, x - 56, y + 40, 112, 10, 5);
  fillStroke(ctx, roseGold(ctx, x - 56, x + 56), 'rgba(140, 70, 50, 0.5)', 1);
}

function drawLights(ctx, time) {
  const { x, y } = LAUNCHER;
  [-26, 0, 26].forEach((dx, i) => {
    const on = 0.55 + 0.45 * Math.sin(time * 3 + i * 2.1);
    const glow = ctx.createRadialGradient(x + dx, y + 30, 0, x + dx, y + 30, 9);
    glow.addColorStop(0, `rgba(255, 245, 190, ${on})`);
    glow.addColorStop(1, 'rgba(255, 245, 190, 0)');
    ctx.fillStyle = glow;
    ctx.fillRect(x + dx - 9, y + 21, 18, 18);
    ellipsePath(ctx, x + dx, y + 30, 3.6, 3.6);
    fillStroke(ctx, i === 1 ? '#fff3a6' : '#ffffff', 'rgba(150, 40, 60, 0.5)', 1);
  });
}

function drawHalo(ctx, time) {
  const r = 26 + Math.sin(time * 4) * 1.5;
  const g = ctx.createRadialGradient(LAUNCHER.x, LAUNCHER.y, 16, LAUNCHER.x, LAUNCHER.y, r);
  g.addColorStop(0, 'rgba(255, 255, 240, 0.7)');
  g.addColorStop(1, 'rgba(255, 255, 240, 0)');
  ctx.fillStyle = g;
  ellipsePath(ctx, LAUNCHER.x, LAUNCHER.y, r, r);
  ctx.fill();
}

export function drawLauncher(ctx, state, pixelRatio, time) {
  drawBarrel(ctx, state.aim);
  drawDome(ctx);
  drawLights(ctx, time);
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
