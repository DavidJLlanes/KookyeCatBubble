// Calicó: blanco con manchas naranjas y negras repartidas.
const blob = (ctx, s, x, y, rx, ry, rot = 0) => {
  ctx.beginPath();
  ctx.ellipse(x * s, y * s, rx * s, ry * s, rot, 0, Math.PI * 2);
  ctx.fill();
};

export const calico = {
  head(ctx, s, p) {
    ctx.fillStyle = p.patch;
    blob(ctx, s, -0.3, -0.92, 0.24, 0.17, 0.4);
    ctx.fillStyle = p.stripe;
    blob(ctx, s, 0.3, -0.94, 0.22, 0.15, -0.4);
  },
  body(ctx, s, p) {
    ctx.fillStyle = p.patch;
    blob(ctx, s, 0.3, -0.48, 0.18, 0.12, -0.4);
    ctx.fillStyle = p.stripe;
    blob(ctx, s, -0.33, -0.3, 0.13, 0.11, 0.3);
    blob(ctx, s, 0.36, -0.2, 0.08, 0.06);
  },
  earColor: (p) => p.patch,
  tailColor: (p) => p.stripe,
  pawColor: (p) => p.base,
};
