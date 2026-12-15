// Cactus saguaro con brazos redondeados (mundos con `cactus` en su tema).
function stem(ctx, x, top, bottom, width) {
  ctx.beginPath();
  ctx.moveTo(x - width / 2, bottom);
  ctx.lineTo(x - width / 2, top + width / 2);
  ctx.arc(x, top + width / 2, width / 2, Math.PI, 0);
  ctx.lineTo(x + width / 2, bottom);
  ctx.closePath();
  ctx.fill();
}

export function drawCactus(ctx, x, y, s, colors) {
  const w = s * 0.42;
  ctx.fillStyle = colors.body;
  stem(ctx, x, y - s * 1.6, y + 2, w);
  // Brazos: un codo horizontal y un tramo vertical a cada lado.
  ctx.fillRect(x - s * 0.62, y - s * 0.72, s * 0.5, w * 0.8);
  stem(ctx, x - s * 0.52, y - s * 1.15, y - s * 0.4, w * 0.8);
  ctx.fillRect(x + s * 0.12, y - s * 0.98, s * 0.5, w * 0.8);
  stem(ctx, x + s * 0.52, y - s * 1.35, y - s * 0.66, w * 0.8);
  ctx.fillStyle = colors.light;
  ctx.fillRect(x - w * 0.18, y - s * 1.45, w * 0.16, s * 1.3);
  if (colors.flower) {
    ctx.beginPath();
    ctx.arc(x, y - s * 1.62, w * 0.28, 0, Math.PI * 2);
    ctx.fillStyle = colors.flower;
    ctx.fill();
  }
}
