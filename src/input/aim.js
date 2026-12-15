// Ángulo desde el lanzador hasta un punto (0 = derecha, π/2 = arriba).
export const angleTo = (origin, point) => Math.atan2(origin.y - point.y, point.x - origin.x);

export const distance = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
