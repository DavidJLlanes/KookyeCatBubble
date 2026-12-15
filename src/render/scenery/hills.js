// Colinas en capas con brillo en la cresta, árboles redondos y flores.
import { createRng } from '../../core/rng.js';
import { drawCactus } from './cactus.js';

const LAYERS = [
  { base: 0.58, amp: 0.045, freq: 1.6, phase: 0.4 },
  { base: 0.7, amp: 0.05, freq: 1.2, phase: 2.1 },
  { base: 0.83, amp: 0.04, freq: 1.9, phase: 4.0 },
];

const ridge = (layer, w, h, x) =>
  h * layer.base + Math.sin((x / w) * Math.PI * layer.freq + layer.phase) * h * layer.amp;

function hillPath(ctx, layer, w, h) {
  ctx.beginPath();
  ctx.moveTo(0, h);
  for (let x = 0; x <= w; x += 8) ctx.lineTo(x, ridge(layer, w, h, x));
  ctx.lineTo(w, h);
  ctx.closePath();
}

// Velero pequeño sobre el mar (mundos con `boats` en su tema).
function drawBoat(ctx, x, y, s, colors) {
  ctx.beginPath();
  ctx.moveTo(x - s * 0.9, y - s * 0.3);
  ctx.lineTo(x + s * 0.9, y - s * 0.3);
  ctx.lineTo(x + s * 0.6, y + s * 0.15);
  ctx.lineTo(x - s * 0.6, y + s * 0.15);
  ctx.closePath();
  ctx.fillStyle = colors.hull;
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(x, y - s * 0.35);
  ctx.lineTo(x, y - s * 1.9);
  ctx.lineTo(x + s * 0.85, y - s * 0.45);
  ctx.closePath();
  ctx.fillStyle = colors.sail;
  ctx.fill();
}

function drawTree(ctx, x, y, s, tree) {
  ctx.fillStyle = tree.trunk;
  ctx.fillRect(x - s * 0.12, y - s * 0.5, s * 0.24, s * 0.6);
  ctx.beginPath();
  ctx.arc(x, y - s * 0.9, s * 0.55, 0, Math.PI * 2);
  ctx.fillStyle = tree.leaf;
  ctx.fill();
  ctx.beginPath();
  ctx.arc(x - s * 0.15, y - s * 1.05, s * 0.3, 0, Math.PI * 2);
  ctx.fillStyle = tree.leafLight;
  ctx.fill();
}

export function drawHills(ctx, w, h, theme) {
  const rng = createRng(11);
  LAYERS.forEach((layer, i) => {
    const colors = theme.hills[i];
    const top = h * (layer.base - layer.amp);
    const g = ctx.createLinearGradient(0, top, 0, h);
    g.addColorStop(0, colors.top);
    g.addColorStop(1, colors.bottom);
    hillPath(ctx, layer, w, h);
    ctx.fillStyle = g;
    ctx.fill();
    ctx.strokeStyle = colors.edge;
    ctx.lineWidth = 4;
    ctx.stroke();
    if (i === 0) {
      for (let t = 0; t < 7; t++) {
        const x = rng() * w;
        const size = Math.min(w, h) * (0.035 + rng() * 0.025);
        if (theme.boats) {
          if (t < 3) drawBoat(ctx, x, ridge(layer, w, h, x) + 4, size, theme.boats);
        } else if (theme.cactus) {
          drawCactus(ctx, x, ridge(layer, w, h, x) + 6, size, theme.cactus);
        } else drawTree(ctx, x, ridge(layer, w, h, x) + 6, size, theme.tree);
      }
    }
    if (i === 2) {
      for (let f = 0; f < 40; f++) {
        const x = rng() * w;
        const y = ridge(layer, w, h, x) + 10 + rng() * h * 0.12;
        ctx.beginPath();
        ctx.arc(x, y, 2 + rng() * 2.5, 0, Math.PI * 2);
        ctx.fillStyle = theme.flowers[Math.floor(rng() * theme.flowers.length)];
        ctx.fill();
      }
    }
  });
}
