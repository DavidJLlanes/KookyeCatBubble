// Formas base del gato regordete, en unidades de `s` (tamaño).
// Origen (0, 0) = suelo bajo el centro del gato; y negativo hacia arriba.
export const BODY = { x: 0, y: -0.33, rx: 0.41, ry: 0.34 };
export const HEAD = { x: 0, y: -0.71, rx: 0.45, ry: 0.34 };
export const BELLY = { x: 0, y: -0.25, rx: 0.23, ry: 0.2 };
export const EYE = { x: 0.165, y: -0.7, r: 0.105 };
export const NOSE_Y = -0.615;
export const PAW = { x: 0.15, y: -0.035, rx: 0.115, ry: 0.07 };

export function ovalPath(ctx, s, shape) {
  ctx.beginPath();
  ctx.ellipse(shape.x * s, shape.y * s, shape.rx * s, shape.ry * s, 0, 0, Math.PI * 2);
}

// Mitad derecha de la cabeza: coronilla redonda y mofletes con mechones.
const HEAD_RIGHT = [
  ['b', 0.27, -1.06, 0.44, -0.98, 0.45, -0.78],
  ['q', 0.47, -0.7, 0.44, -0.66],
  ['q', 0.51, -0.61, 0.43, -0.58],
  ['q', 0.48, -0.51, 0.38, -0.5],
  ['q', 0.4, -0.43, 0.3, -0.43],
  ['q', 0.16, -0.36, 0, -0.37],
];

function side(ctx, s, sign, reverse) {
  const segs = reverse ? [...HEAD_RIGHT].reverse() : HEAD_RIGHT;
  const ends = HEAD_RIGHT.map((seg) => seg.slice(-2));
  segs.forEach((seg, i) => {
    const idx = reverse ? HEAD_RIGHT.length - 1 - i : i;
    const to = reverse ? (idx === 0 ? [0, -1.06] : ends[idx - 1]) : ends[idx];
    const p = (x, y) => [x * s * sign, y * s];
    if (seg[0] === 'q') ctx.quadraticCurveTo(...p(seg[1], seg[2]), ...p(...to));
    else if (reverse) ctx.bezierCurveTo(...p(seg[3], seg[4]), ...p(seg[1], seg[2]), ...p(...to));
    else ctx.bezierCurveTo(...p(seg[1], seg[2]), ...p(seg[3], seg[4]), ...p(...to));
  });
}

export function headPath(ctx, s) {
  ctx.beginPath();
  ctx.moveTo(0, -1.06 * s);
  side(ctx, s, 1, false);
  side(ctx, s, -1, true);
  ctx.closePath();
}

// side = -1 izquierda, 1 derecha. `inset` encoge la oreja (para el interior).
export function earPath(ctx, s, sideSign, inset = 0) {
  const k = 1 - inset;
  const bx = sideSign * 0.26 * s;
  const by = -0.94 * s;
  const pt = (x, y) => [bx + (x - bx) * k, by + (y - by) * k];
  ctx.beginPath();
  ctx.moveTo(...pt(sideSign * 0.1 * s, -0.99 * s));
  ctx.quadraticCurveTo(...pt(sideSign * 0.25 * s, -1.2 * s), ...pt(sideSign * 0.37 * s, -1.14 * s));
  ctx.quadraticCurveTo(...pt(sideSign * 0.44 * s, -0.98 * s), ...pt(sideSign * 0.4 * s, -0.83 * s));
  ctx.closePath();
}

export const outlineWidth = (s) => s * 0.015;
