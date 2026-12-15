// Atigrado: rayas oscuras en la frente (la «M»), mofletes y lomo.
const stripe = (ctx, s, pts, width) => {
  ctx.beginPath();
  pts.forEach(([x, y], i) => (i ? ctx.lineTo(x * s, y * s) : ctx.moveTo(x * s, y * s)));
  ctx.lineWidth = width * s;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.stroke();
};

export const tabby = {
  head(ctx, s, p) {
    ctx.strokeStyle = p.stripe;
    stripe(ctx, s, [[-0.16, -0.86], [-0.08, -0.98], [0, -0.88], [0.08, -0.98], [0.16, -0.86]], 0.035);
    stripe(ctx, s, [[0, -0.88], [0, -0.78]], 0.03);
    for (const side of [-1, 1]) {
      stripe(ctx, s, [[side * 0.47, -0.66], [side * 0.34, -0.63]], 0.03);
      stripe(ctx, s, [[side * 0.47, -0.58], [side * 0.36, -0.57]], 0.03);
    }
    ctx.fillStyle = p.belly;
    ctx.beginPath();
    ctx.ellipse(0, -0.6 * s, 0.16 * s, 0.085 * s, 0, 0, Math.PI * 2);
    ctx.fill();
  },
  body(ctx, s, p) {
    ctx.strokeStyle = p.stripe;
    for (const side of [-1, 1]) {
      for (const y of [-0.56, -0.44, -0.32]) {
        stripe(ctx, s, [[side * 0.42, y], [side * 0.3, y + 0.04], [side * 0.24, y + 0.12]], 0.04);
      }
    }
  },
  earColor: (p) => p.base,
  tailColor: (p) => p.base,
  pawColor: (p) => p.belly,
};
