// Bolas estallando y cayendo, partículas de comida y textos flotantes.
import { POP_TIME } from '../config/game.js';
import { FOODS } from '../config/foods.js';
import { TEXT_TIME } from '../game/effects.js';
import { drawBubbleSprite } from './sprites.js';
import { shade } from './util/color.js';
import { drawDiners } from './diners.js';
import { SPECIAL_TINTS } from '../config/specials.js';

const tintOf = (code) => FOODS[code]?.tint ?? SPECIAL_TINTS[code] ?? FOODS[code?.toLowerCase?.()]?.tint ?? '#ffffff';

function drawPops(ctx, pops, pixelRatio) {
  for (const p of pops) {
    if (p.t < 0) {
      drawBubbleSprite(ctx, p.type, p.x, p.y, pixelRatio);
      continue;
    }
    const k = p.t / POP_TIME;
    ctx.globalAlpha = 1 - k;
    drawBubbleSprite(ctx, p.type, p.x, p.y, pixelRatio, 1 + k * 0.45);
    ctx.globalAlpha = (1 - k) * 0.9;
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 3 * (1 - k);
    ctx.beginPath();
    ctx.arc(p.x, p.y, 16 + k * 26, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.globalAlpha = 1;
}

function drawFalls(ctx, falls, pixelRatio) {
  for (const f of falls) {
    ctx.save();
    ctx.translate(f.x, f.y);
    ctx.rotate(f.angle);
    drawBubbleSprite(ctx, f.type, 0, 0, pixelRatio);
    ctx.restore();
  }
}

function drawParticles(ctx, particles) {
  for (const p of particles) {
    const fade = 1 - p.t / p.life;
    ctx.globalAlpha = fade;
    ctx.beginPath();
    if (p.spark) {
      ctx.fillStyle = '#fffbe6';
      const r = p.size * 1.2;
      ctx.moveTo(p.x, p.y - r * 2);
      ctx.lineTo(p.x + r * 0.5, p.y);
      ctx.lineTo(p.x, p.y + r * 2);
      ctx.lineTo(p.x - r * 0.5, p.y);
    } else {
      ctx.fillStyle = shade(tintOf(p.type), -0.1);
      ctx.arc(p.x, p.y, p.size * (0.6 + fade * 0.4), 0, Math.PI * 2);
    }
    ctx.fill();
  }
  ctx.globalAlpha = 1;
}

function drawTexts(ctx, texts) {
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.lineJoin = 'round';
  for (const t of texts) {
    const k = t.t / TEXT_TIME;
    const pop = Math.min(1, t.t / 0.15);
    const scale = t.size * (0.6 + pop * 0.4 + (1 - pop) * 0.4);
    ctx.globalAlpha = k < 0.7 ? 1 : 1 - (k - 0.7) / 0.3;
    ctx.font = `900 ${Math.round(18 * scale)}px Nunito, ui-rounded, system-ui, sans-serif`;
    const y = t.y - k * 34;
    ctx.lineWidth = 6 * scale;
    ctx.strokeStyle = '#7a3c00';
    ctx.strokeText(t.text, t.x, y + 2.5 * scale);
    ctx.strokeText(t.text, t.x, y);
    const g = ctx.createLinearGradient(0, y - 10 * scale, 0, y + 10 * scale);
    g.addColorStop(0, '#fffbd0');
    g.addColorStop(0.5, '#ffd23a');
    g.addColorStop(1, '#ff9d00');
    ctx.fillStyle = g;
    ctx.fillText(t.text, t.x, y);
  }
  ctx.globalAlpha = 1;
}

export function drawEffects(ctx, effects, pixelRatio) {
  drawFalls(ctx, effects.falls, pixelRatio);
  drawPops(ctx, effects.pops, pixelRatio);
  drawParticles(ctx, effects.particles);
  drawDiners(ctx, effects.diners);
}

export function drawFloatingTexts(ctx, effects) {
  drawTexts(ctx, effects.texts);
}

// Desplazamiento de la sacudida (determinista según el tiempo).
export function shakeOffset(effects, time) {
  const a = effects.shake;
  return a > 0.05 ? { x: Math.sin(time * 91) * a, y: Math.cos(time * 73) * a * 0.6 } : { x: 0, y: 0 };
}
