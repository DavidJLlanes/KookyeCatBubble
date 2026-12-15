// Cielo con degradado y sol con rayos que giran despacio.
export function drawSky(ctx, w, h, theme) {
  const g = ctx.createLinearGradient(0, 0, 0, h * 0.75);
  g.addColorStop(0, theme.sky[0]);
  g.addColorStop(0.55, theme.sky[1]);
  g.addColorStop(1, theme.sky[2]);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);
}

export function drawSun(ctx, w, h, theme, time) {
  const r = Math.min(w, h) * 0.085;
  const x = w * 0.82;
  const y = h * 0.11;
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(time * 0.05);
  ctx.fillStyle = 'rgba(255, 255, 255, 0.16)';
  const rays = 14;
  for (let i = 0; i < rays; i++) {
    const a = (i / rays) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.arc(0, 0, Math.max(w, h) * 0.9, a, a + Math.PI / rays);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();
  const glow = ctx.createRadialGradient(x, y, r * 0.5, x, y, r * 3.2);
  glow.addColorStop(0, theme.sunGlow);
  glow.addColorStop(1, 'rgba(255, 236, 150, 0)');
  ctx.fillStyle = glow;
  ctx.fillRect(x - r * 3.2, y - r * 3.2, r * 6.4, r * 6.4);
  const disc = ctx.createRadialGradient(x - r * 0.3, y - r * 0.3, r * 0.1, x, y, r);
  disc.addColorStop(0, '#ffffff');
  disc.addColorStop(1, theme.sun);
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fillStyle = disc;
  ctx.fill();
}
