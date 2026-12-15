// Volumen para cuerpo y cabeza: sombra suave abajo a la derecha y brillo
// arriba a la izquierda. Se llama dentro del recorte de la forma.
export function applyVolume(ctx, s, shape) {
  const cx = shape.x * s;
  const cy = shape.y * s;
  const rx = shape.rx * s;
  const ry = shape.ry * s;
  const dark = ctx.createRadialGradient(cx - rx * 0.35, cy - ry * 0.45, rx * 0.2, cx, cy, rx * 1.15);
  dark.addColorStop(0, 'rgba(255, 255, 255, 0.0)');
  dark.addColorStop(0.65, 'rgba(120, 60, 40, 0.05)');
  dark.addColorStop(1, 'rgba(120, 60, 40, 0.22)');
  ctx.fillStyle = dark;
  ctx.fillRect(cx - rx, cy - ry, rx * 2, ry * 2);

  const light = ctx.createRadialGradient(cx - rx * 0.4, cy - ry * 0.55, 0, cx - rx * 0.4, cy - ry * 0.55, rx * 0.6);
  light.addColorStop(0, 'rgba(255, 255, 255, 0.4)');
  light.addColorStop(1, 'rgba(255, 255, 255, 0)');
  ctx.fillStyle = light;
  ctx.fillRect(cx - rx, cy - ry, rx * 2, ry * 2);
}

// Sombra de la cabeza sobre el cuerpo.
export function headShadowOnBody(ctx, s, head) {
  ctx.beginPath();
  ctx.ellipse(head.x * s, (head.y + head.ry * 0.95) * s, head.rx * 0.85 * s, 0.07 * s, 0, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(120, 60, 40, 0.16)';
  ctx.fill();
}

// Sombra de contacto sobre el suelo.
export function groundShadow(ctx, s) {
  const g = ctx.createRadialGradient(0.06 * s, 0, 0, 0.06 * s, 0, 0.55 * s);
  g.addColorStop(0, 'rgba(110, 40, 30, 0.3)');
  g.addColorStop(1, 'rgba(110, 40, 30, 0)');
  ctx.beginPath();
  ctx.ellipse(0.06 * s, 0, 0.55 * s, 0.09 * s, 0, 0, Math.PI * 2);
  ctx.fillStyle = g;
  ctx.fill();
}
