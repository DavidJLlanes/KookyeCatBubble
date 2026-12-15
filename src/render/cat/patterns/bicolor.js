// Bicolor (Suki): blanco con capa naranja en la frente y las orejas, raya
// blanca en medio de la frente, manchas en el lomo y cola rayada.
const blob = (ctx, s, x, y, rx, ry, rot = 0) => {
  ctx.beginPath();
  ctx.ellipse(x * s, y * s, rx * s, ry * s, rot, 0, Math.PI * 2);
  ctx.fill();
};

export const bicolor = {
  head(ctx, s, p) {
    ctx.fillStyle = p.patch;
    blob(ctx, s, 0, -0.97, 0.48, 0.21);
    blob(ctx, s, -0.3, -0.82, 0.13, 0.1, 0.5);
    blob(ctx, s, 0.3, -0.82, 0.13, 0.1, -0.5);
    ctx.fillStyle = p.base;
    blob(ctx, s, 0, -0.85, 0.045, 0.13);
  },
  body(ctx, s, p) {
    ctx.fillStyle = p.patch;
    blob(ctx, s, 0.27, -0.5, 0.2, 0.13, -0.4);
    blob(ctx, s, -0.32, -0.24, 0.12, 0.1, 0.3);
  },
  earColor: (p) => p.patch,
  tailColor: (p) => p.patch,
  pawColor: (p) => p.base,
};
