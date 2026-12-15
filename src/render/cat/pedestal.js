// Foco de luz cálida detrás de Suki (portada). `bounds` = { w, h } del
// lienzo: el halo se ajusta para apagarse del todo antes de llegar al borde
// y no dejar un rectángulo más claro encima del paisaje.
export function drawPedestal(ctx, x, y, width, bounds = null) {
  const cy = y - width * 0.55;
  const fit = bounds ? Math.min(x, bounds.w - x, cy, bounds.h - cy) - 2 : Infinity;
  const r = Math.max(10, Math.min(width * 0.85, fit));
  const halo = ctx.createRadialGradient(x, cy, 0, x, cy, r);
  halo.addColorStop(0, 'rgba(255, 250, 210, 0.9)');
  halo.addColorStop(0.55, 'rgba(255, 240, 170, 0.35)');
  halo.addColorStop(1, 'rgba(255, 240, 170, 0)');
  ctx.fillStyle = halo;
  ctx.beginPath();
  ctx.arc(x, cy, r, 0, Math.PI * 2);
  ctx.fill();
}
