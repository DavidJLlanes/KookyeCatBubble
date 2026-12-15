// Guía de puntería: puntos que avanzan siguiendo la trayectoria con rebotes.
import { LAUNCHER, AIM_GUIDE_LENGTH, AIM_GUIDE_SPACING } from '../config/game.js';
import { traceAim } from '../core/aimTrace.js';
import { boardOffsetY } from '../game/state.js';

export function drawAimGuide(ctx, state, time) {
  const points = traceAim(state.board, boardOffsetY(state), LAUNCHER, state.aim, AIM_GUIDE_LENGTH);
  let carry = (time * 40) % AIM_GUIDE_SPACING;
  let travelled = 0;
  ctx.save();
  ctx.fillStyle = '#ffffff';
  ctx.shadowColor = 'rgba(255, 255, 255, 0.9)';
  ctx.shadowBlur = 6;
  for (let i = 1; i < points.length; i++) {
    const a = points[i - 1];
    const b = points[i];
    const len = Math.hypot(b.x - a.x, b.y - a.y);
    for (let d = carry; d < len; d += AIM_GUIDE_SPACING) {
      const t = d / len;
      const fade = 1 - (travelled + d) / AIM_GUIDE_LENGTH;
      ctx.globalAlpha = Math.max(0.15, fade) * 0.9;
      ctx.beginPath();
      ctx.arc(a.x + (b.x - a.x) * t, a.y + (b.y - a.y) * t, 1.6 + fade * 1.6, 0, Math.PI * 2);
      ctx.fill();
    }
    carry = (carry - len) % AIM_GUIDE_SPACING;
    if (carry < 0) carry += AIM_GUIDE_SPACING;
    travelled += len;
  }
  ctx.restore();
}
