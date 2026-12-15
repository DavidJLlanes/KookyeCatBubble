// Icono de la app (favicon, iPhone, Android y PWA): la cara de Suki dentro de
// una burbuja sobre fondo rosa con rayos. Se dibuja a sangre (cuadrado
// completo) y todo lo importante cabe en el 80 % central, así sirve también
// como icono adaptativo de Android. tools/make-icons.mjs lo exporta a PNG.
import { CATS, DEFAULT_CAT } from '../config/cats.js';
import { drawCatHead } from './cat/drawCatHead.js';
import { circlePath, ellipsePath } from './util/shapes.js';

function background(ctx, S) {
  const g = ctx.createRadialGradient(S * 0.5, S * 0.42, S * 0.05, S * 0.5, S * 0.5, S * 0.75);
  g.addColorStop(0, '#ffb3d6');
  g.addColorStop(0.55, '#ff5c9a');
  g.addColorStop(1, '#d4145a');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, S, S);
  ctx.save();
  ctx.translate(S * 0.5, S * 0.48);
  ctx.fillStyle = 'rgba(255, 255, 255, 0.12)';
  for (let i = 0; i < 12; i++) {
    ctx.rotate(Math.PI / 6);
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(-S * 0.09, -S);
    ctx.lineTo(S * 0.09, -S);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();
}

function bubble(ctx, S) {
  const r = S * 0.38;
  const g = ctx.createRadialGradient(S * 0.42, S * 0.38, r * 0.1, S * 0.5, S * 0.5, r);
  g.addColorStop(0, '#ffffff');
  g.addColorStop(0.6, '#fff0f6');
  g.addColorStop(1, '#ffc2dc');
  circlePath(ctx, S * 0.5, S * 0.52, r);
  ctx.fillStyle = g;
  ctx.fill();
  ctx.lineWidth = S * 0.025;
  ctx.strokeStyle = '#b0124e';
  ctx.stroke();
}

function shine(ctx, S) {
  ellipsePath(ctx, S * 0.33, S * 0.27, S * 0.08, S * 0.035, -0.6);
  ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
  ctx.fill();
}

export function drawAppIcon(ctx, S) {
  background(ctx, S);
  bubble(ctx, S);
  drawCatHead(ctx, {
    x: S * 0.5,
    y: S * 0.61,
    size: S * 0.68,
    palette: CATS[DEFAULT_CAT],
    mood: 'idle',
    look: { x: 0, y: 0 },
  });
  shine(ctx, S);
}
