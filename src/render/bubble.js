// Burbuja de caramelo: esfera de color intenso con brillo fuerte, borde
// oscuro, reflejo inferior y la comida dentro sobre un resplandor claro.
import { FOODS } from '../config/foods.js';
import { isKittenCode } from '../config/diners.js';
import { drawKittenBubble } from './kittenBubble.js';
import { drawSpecialBubble } from './specialBubble.js';
import { FOOD_ICONS } from './foods/index.js';
import { shade } from './util/color.js';
import { circlePath, ellipsePath } from './util/shapes.js';

export function drawSphere(ctx, r, tint) {
  const body = ctx.createRadialGradient(-r * 0.25, -r * 0.35, r * 0.05, 0, r * 0.1, r * 1.05);
  body.addColorStop(0, shade(tint, 0.55));
  body.addColorStop(0.35, shade(tint, 0.12));
  body.addColorStop(0.8, tint);
  body.addColorStop(1, shade(tint, -0.35));
  circlePath(ctx, 0, 0, r);
  ctx.fillStyle = body;
  ctx.fill();
}

export function drawIconWith(ctx, r, drawIcon) {
  const glow = ctx.createRadialGradient(0, r * 0.05, 0, 0, r * 0.05, r * 0.7);
  glow.addColorStop(0, 'rgba(255,255,255,0.75)');
  glow.addColorStop(1, 'rgba(255,255,255,0)');
  circlePath(ctx, 0, r * 0.05, r * 0.7);
  ctx.fillStyle = glow;
  ctx.fill();
  ctx.save();
  ctx.translate(0, r * 0.06);
  ctx.lineJoin = 'round';
  ctx.shadowColor = 'rgba(0, 0, 0, 0.3)';
  ctx.shadowBlur = r * 0.12;
  ctx.shadowOffsetY = r * 0.06;
  drawIcon(ctx, r * 0.55);
  ctx.restore();
}

export function drawShine(ctx, r, tint) {
  ctx.save();
  circlePath(ctx, 0, 0, r);
  ctx.clip();
  const bounce = ctx.createLinearGradient(0, r * 0.45, 0, r);
  bounce.addColorStop(0, 'rgba(255,255,255,0)');
  bounce.addColorStop(1, 'rgba(255,255,255,0.5)');
  ellipsePath(ctx, 0, r * 0.9, r * 0.75, r * 0.38);
  ctx.fillStyle = bounce;
  ctx.fill();
  ctx.restore();

  ellipsePath(ctx, -r * 0.28, -r * 0.52, r * 0.46, r * 0.22, -0.35);
  const gloss = ctx.createLinearGradient(0, -r * 0.75, 0, -r * 0.3);
  gloss.addColorStop(0, 'rgba(255,255,255,1)');
  gloss.addColorStop(1, 'rgba(255,255,255,0.15)');
  ctx.fillStyle = gloss;
  ctx.fill();
  circlePath(ctx, r * 0.5, -r * 0.3, r * 0.09);
  ctx.fillStyle = 'rgba(255,255,255,0.95)';
  ctx.fill();

  circlePath(ctx, 0, 0, r - r * 0.04);
  ctx.lineWidth = r * 0.08;
  ctx.strokeStyle = shade(tint, -0.5);
  ctx.stroke();
}

export function drawFoodBubble(ctx, r, code) {
  const food = FOODS[code];
  if (!food) return;
  drawSphere(ctx, r, food.tint);
  drawIconWith(ctx, r, FOOD_ICONS[food.icon]);
  drawShine(ctx, r, food.tint);
}

export function drawBubble(ctx, r, code) {
  if (isKittenCode(code)) return drawKittenBubble(ctx, r, code);
  if (drawSpecialBubble(ctx, r, code)) return;
  drawFoodBubble(ctx, r, code);
}

// Sombra suave proyectada hacia abajo (se dibuja en una pasada previa).
export function drawBubbleShadow(ctx, r) {
  const g = ctx.createRadialGradient(0, r * 0.3, r * 0.45, 0, r * 0.3, r * 1.2);
  g.addColorStop(0, 'rgba(0, 40, 30, 0.32)');
  g.addColorStop(1, 'rgba(0, 40, 30, 0)');
  circlePath(ctx, 0, r * 0.3, r * 1.2);
  ctx.fillStyle = g;
  ctx.fill();
}
