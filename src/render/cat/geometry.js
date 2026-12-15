// Formas base del gato regordete, en unidades de `s` (tamaño).
// Origen (0, 0) = suelo bajo el centro del gato; y negativo hacia arriba.
export const BODY = { x: 0, y: -0.33, rx: 0.41, ry: 0.34 };
export const HEAD = { x: 0, y: -0.71, rx: 0.41, ry: 0.32 };
export const BELLY = { x: 0, y: -0.25, rx: 0.23, ry: 0.2 };
export const EYE = { x: 0.155, y: -0.69, r: 0.088 };
export const NOSE_Y = -0.615;
export const PAW = { x: 0.15, y: -0.035, rx: 0.11, ry: 0.065 };

export function ovalPath(ctx, s, shape) {
  ctx.beginPath();
  ctx.ellipse(shape.x * s, shape.y * s, shape.rx * s, shape.ry * s, 0, 0, Math.PI * 2);
}

// side = -1 izquierda, 1 derecha. `inset` encoge la oreja (para el interior).
export function earPath(ctx, s, side, inset = 0) {
  const k = 1 - inset;
  const bx = side * 0.25 * s;
  const by = -0.93 * s;
  const pt = (x, y) => [bx + (x - bx) * k, by + (y - by) * k];
  ctx.beginPath();
  ctx.moveTo(...pt(side * 0.1 * s, -0.98 * s));
  ctx.quadraticCurveTo(...pt(side * 0.24 * s, -1.17 * s), ...pt(side * 0.35 * s, -1.11 * s));
  ctx.quadraticCurveTo(...pt(side * 0.41 * s, -0.97 * s), ...pt(side * 0.37 * s, -0.82 * s));
  ctx.closePath();
}

export const outlineWidth = (s) => s * 0.022;
