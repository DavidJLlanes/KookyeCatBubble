// Una burbuja de comida con volumen: esfera translúcida con luz superior,
// reflejo inferior, borde oscurecido y el icono flotando dentro.
import { FOODS } from '../config/foods.js';
import { FOOD_ICONS } from './foods/index.js';
import { shade } from './util/color.js';
import { circlePath, ellipsePath } from './util/shapes.js';

function drawSphere(ctx, r, tint) {
  const body = ctx.createRadialGradient(-r * 0.3, -r * 0.42, r * 0.05, 0, 0, r * 1.02);
  body.addColorStop(0, shade(tint, 0.72));
  body.addColorStop(0.45, shade(tint, 0.18));
  body.addColorStop(0.85, tint);
  body.addColorStop(1, shade(tint, -0.32));
  circlePath(ctx, 0, 0, r);
  ctx.fillStyle = body;
  ctx.fill();
}

function drawIcon(ctx, r, icon) {
  ctx.save();
  ctx.lineJoin = 'round';
  ctx.shadowColor = 'rgba(60, 20, 10, 0.28)';
  ctx.shadowBlur = r * 0.18;
  ctx.shadowOffsetY = r * 0.06;
  FOOD_ICONS[icon](ctx, r * 0.6);
  ctx.restore();
}

function drawLights(ctx, r, tint) {
  const bounce = ctx.createLinearGradient(0, r * 0.3, 0, r);
  bounce.addColorStop(0, 'rgba(255,255,255,0)');
  bounce.addColorStop(1, 'rgba(255,255,255,0.42)');
  ctx.save();
  circlePath(ctx, 0, 0, r);
  ctx.clip();
  ellipsePath(ctx, 0, r * 0.78, r * 0.72, r * 0.36);
  ctx.fillStyle = bounce;
  ctx.fill();
  ctx.restore();

  ellipsePath(ctx, -r * 0.3, -r * 0.5, r * 0.42, r * 0.2, -0.5);
  const gloss = ctx.createLinearGradient(0, -r * 0.7, 0, -r * 0.3);
  gloss.addColorStop(0, 'rgba(255,255,255,0.95)');
  gloss.addColorStop(1, 'rgba(255,255,255,0.1)');
  ctx.fillStyle = gloss;
  ctx.fill();
  circlePath(ctx, r * 0.42, -r * 0.42, r * 0.07);
  ctx.fillStyle = 'rgba(255,255,255,0.9)';
  ctx.fill();

  circlePath(ctx, 0, 0, r * 0.955);
  ctx.lineWidth = r * 0.06;
  ctx.strokeStyle = 'rgba(255,255,255,0.55)';
  ctx.stroke();
  circlePath(ctx, 0, 0, r);
  ctx.lineWidth = r * 0.05;
  ctx.strokeStyle = shade(tint, -0.5);
  ctx.stroke();
}

export function drawBubble(ctx, r, code) {
  const food = FOODS[code];
  if (!food) return;
  drawSphere(ctx, r, food.tint);
  drawIcon(ctx, r, food.icon);
  drawLights(ctx, r, food.tint);
}

// Sombra suave proyectada hacia abajo (se dibuja en una pasada previa).
export function drawBubbleShadow(ctx, r) {
  const g = ctx.createRadialGradient(0, r * 0.25, r * 0.4, 0, r * 0.25, r * 1.25);
  g.addColorStop(0, 'rgba(110, 40, 30, 0.28)');
  g.addColorStop(1, 'rgba(110, 40, 30, 0)');
  circlePath(ctx, 0, r * 0.25, r * 1.25);
  ctx.fillStyle = g;
  ctx.fill();
}
