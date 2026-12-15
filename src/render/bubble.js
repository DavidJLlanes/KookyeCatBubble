// Una burbuja de comida: esfera brillante con su icono dentro.
import { FOODS } from '../config/foods.js';
import { FOOD_ICONS } from './foods/index.js';
import { shade } from './util/color.js';
import { circlePath, ellipsePath } from './util/shapes.js';

export function drawBubble(ctx, r, code) {
  const food = FOODS[code];
  if (!food) return;
  const g = ctx.createRadialGradient(-r * 0.35, -r * 0.4, r * 0.1, 0, 0, r);
  g.addColorStop(0, shade(food.tint, 0.55));
  g.addColorStop(0.7, food.tint);
  g.addColorStop(1, shade(food.tint, -0.2));
  circlePath(ctx, 0, 0, r);
  ctx.fillStyle = g;
  ctx.fill();

  ctx.save();
  ctx.lineJoin = 'round';
  FOOD_ICONS[food.icon](ctx, r * 0.6);
  ctx.restore();

  ellipsePath(ctx, -r * 0.34, -r * 0.48, r * 0.36, r * 0.17, -0.55);
  ctx.fillStyle = 'rgba(255,255,255,0.6)';
  ctx.fill();
  circlePath(ctx, 0, 0, r - r * 0.04);
  ctx.lineWidth = r * 0.07;
  ctx.strokeStyle = 'rgba(255,255,255,0.7)';
  ctx.stroke();
  circlePath(ctx, 0, 0, r);
  ctx.lineWidth = r * 0.04;
  ctx.strokeStyle = shade(food.tint, -0.45);
  ctx.stroke();
}
