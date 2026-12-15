// Bolas especiales: comida congelada, queso, picante y azúcar arcoíris.
import { CHEESE, CHILI, RAINBOW, isFrozen, thawed } from '../config/specials.js';
import { drawSphere, drawIconWith, drawShine, drawFoodBubble } from './bubble.js';
import { drawCheese } from './specials/cheese.js';
import { drawChili } from './specials/chili.js';
import { drawCandy } from './specials/candy.js';
import { drawIce } from './specials/ice.js';
import { circlePath } from './util/shapes.js';

function drawRainbowSphere(ctx, r) {
  const g = ctx.createConicGradient ? ctx.createConicGradient(0, 0, 0) : null;
  if (g) {
    ['#ff4f6d', '#ffb02e', '#ffe53a', '#4fd65a', '#3ab4ff', '#a45bff', '#ff4f6d'].forEach((c, i) => g.addColorStop(i / 6, c));
  }
  circlePath(ctx, 0, 0, r);
  ctx.fillStyle = g ?? '#ff6ad5';
  ctx.fill();
  const light = ctx.createRadialGradient(-r * 0.3, -r * 0.4, 0, 0, 0, r);
  light.addColorStop(0, 'rgba(255,255,255,0.7)');
  light.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = light;
  ctx.fill();
}

// Estrella de fuego detrás de la guindilla: lo distingue de la fresa.
function drawFlameBurst(ctx, r) {
  ctx.beginPath();
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    const d = i % 2 ? r * 0.42 : r * 0.8;
    ctx.lineTo(Math.cos(a) * d, Math.sin(a) * d + r * 0.05);
  }
  ctx.closePath();
  const g = ctx.createRadialGradient(0, 0, 0, 0, 0, r * 0.8);
  g.addColorStop(0, '#fff3a0');
  g.addColorStop(0.5, '#ffb020');
  g.addColorStop(1, '#ff5a10');
  ctx.fillStyle = g;
  ctx.fill();
}

const RECIPES = {
  [CHEESE]: (ctx, r) => {
    drawSphere(ctx, r, '#ffb81f');
    drawIconWith(ctx, r, drawCheese);
    drawShine(ctx, r, '#ffb81f');
  },
  [CHILI]: (ctx, r) => {
    drawSphere(ctx, r, '#7a1020');
    drawFlameBurst(ctx, r);
    drawIconWith(ctx, r, drawChili);
    drawShine(ctx, r, '#7a1020');
  },
  [RAINBOW]: (ctx, r) => {
    drawRainbowSphere(ctx, r);
    drawIconWith(ctx, r, drawCandy);
    drawShine(ctx, r, '#c04fd0');
  },
};

export function drawSpecialBubble(ctx, r, code) {
  if (isFrozen(code)) {
    drawFoodBubble(ctx, r, thawed(code));
    drawIce(ctx, r);
    return true;
  }
  const recipe = RECIPES[code];
  if (recipe) recipe(ctx, r);
  return Boolean(recipe);
}
