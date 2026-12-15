// Foco de luz cálida detrás de Suki (portada y resultado).
export function drawPedestal(ctx, x, y, width) {
  const cy = y - width * 0.55;
  const halo = ctx.createRadialGradient(x, cy, 0, x, cy, width * 0.85);
  halo.addColorStop(0, 'rgba(255, 250, 210, 0.9)');
  halo.addColorStop(0.55, 'rgba(255, 240, 170, 0.35)');
  halo.addColorStop(1, 'rgba(255, 240, 170, 0)');
  ctx.fillStyle = halo;
  ctx.beginPath();
  ctx.arc(x, cy, width * 0.85, 0, Math.PI * 2);
  ctx.fill();
}
