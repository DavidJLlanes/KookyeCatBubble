// Nubes esponjosas de dibujos animados que cruzan el cielo.
const CLOUDS = [
  { y: 0.08, size: 1, speed: 6, offset: 0.1 },
  { y: 0.2, size: 0.7, speed: 10, offset: 0.55 },
  { y: 0.32, size: 0.85, speed: 4, offset: 0.3 },
  { y: 0.14, size: 0.55, speed: 14, offset: 0.85 },
  { y: 0.42, size: 0.6, speed: 8, offset: 0.7 },
];
const PUFFS = [[-0.9, 0.1, 0.45], [-0.4, -0.25, 0.6], [0.2, -0.35, 0.7], [0.75, -0.05, 0.5], [1.15, 0.15, 0.35]];

function puffPath(ctx, x, y, s, dy = 0) {
  ctx.beginPath();
  for (const [px, py, pr] of PUFFS) {
    ctx.moveTo(x + px * s + pr * s, y + py * s + dy);
    ctx.arc(x + px * s, y + py * s + dy, pr * s, 0, Math.PI * 2);
  }
  ctx.rect(x - 0.9 * s, y + dy, 2.05 * s, 0.45 * s);
}

function drawCloud(ctx, x, y, s, theme) {
  puffPath(ctx, x, y, s, s * 0.12);
  ctx.fillStyle = theme.cloudShade;
  ctx.fill();
  puffPath(ctx, x, y, s);
  ctx.fillStyle = theme.cloud;
  ctx.fill();
}

export function drawClouds(ctx, w, h, theme, time) {
  const base = Math.min(w, h) * 0.09;
  const span = w + base * 5;
  for (const c of CLOUDS) {
    const s = base * c.size;
    const x = ((c.offset * span + time * c.speed) % span) - base * 2;
    drawCloud(ctx, x, h * c.y + s, s, theme);
  }
}
