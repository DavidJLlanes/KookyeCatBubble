// Pedestal de cristal con halo de luz, para Suki en la portada y el resultado.
export function drawPedestal(ctx, x, y, width) {
  const halo = ctx.createRadialGradient(x, y - width * 0.55, 0, x, y - width * 0.55, width * 0.9);
  halo.addColorStop(0, 'rgba(255, 245, 220, 0.85)');
  halo.addColorStop(0.5, 'rgba(255, 220, 190, 0.35)');
  halo.addColorStop(1, 'rgba(255, 220, 190, 0)');
  ctx.fillStyle = halo;
  ctx.fillRect(x - width, y - width * 1.5, width * 2, width * 1.6);

  const rx = width * 0.5;
  const ry = width * 0.12;
  ctx.beginPath();
  ctx.ellipse(x, y + ry * 0.6, rx, ry, 0, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(160, 70, 60, 0.18)';
  ctx.fill();
  const top = ctx.createLinearGradient(x - rx, y, x + rx, y);
  top.addColorStop(0, 'rgba(255, 255, 255, 0.55)');
  top.addColorStop(0.5, 'rgba(255, 255, 255, 0.9)');
  top.addColorStop(1, 'rgba(255, 255, 255, 0.45)');
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
  ctx.fillStyle = top;
  ctx.fill();
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.95)';
  ctx.lineWidth = 1.5;
  ctx.stroke();
}
