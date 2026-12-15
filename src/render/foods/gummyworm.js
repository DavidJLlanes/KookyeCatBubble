// Gusanito de gominola verde y amarillo, ondulado y con azúcar.
export function drawGummyWorm(ctx, s) {
  const path = () => {
    ctx.beginPath();
    ctx.moveTo(-0.7 * s, 0.4 * s);
    ctx.bezierCurveTo(-0.6 * s, -0.4 * s, -0.1 * s, 0.5 * s, 0.05 * s, -0.05 * s);
    ctx.bezierCurveTo(0.2 * s, -0.6 * s, 0.6 * s, -0.4 * s, 0.68 * s, -0.55 * s);
  };
  ctx.lineCap = 'round';
  path();
  ctx.strokeStyle = '#2a7a10';
  ctx.lineWidth = 0.42 * s;
  ctx.stroke();
  path();
  ctx.strokeStyle = '#6fd83a';
  ctx.lineWidth = 0.32 * s;
  ctx.stroke();
  path();
  ctx.setLineDash([0.12 * s, 0.2 * s]);
  ctx.strokeStyle = '#ffe14a';
  ctx.lineWidth = 0.32 * s;
  ctx.lineCap = 'butt';
  ctx.stroke();
  ctx.setLineDash([]);
  path();
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.55)';
  ctx.lineWidth = 0.06 * s;
  ctx.lineCap = 'round';
  ctx.translate(-0.04 * s, -0.07 * s);
  ctx.stroke();
  ctx.translate(0.04 * s, 0.07 * s);
  ctx.fillStyle = '#1c4a08';
  ctx.beginPath();
  ctx.arc(0.62 * s, -0.6 * s, 0.035 * s, 0, Math.PI * 2);
  ctx.fill();
}
