// Siamés: cuerpo crema y «puntos» oscuros en la cara, orejas, patas y cola.
export const siamese = {
  head(ctx, s, p) {
    const g = ctx.createRadialGradient(0, -0.62 * s, 0, 0, -0.62 * s, 0.3 * s);
    g.addColorStop(0, p.patch);
    g.addColorStop(0.6, p.patch);
    g.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.ellipse(0, -0.63 * s, 0.3 * s, 0.22 * s, 0, 0, Math.PI * 2);
    ctx.fill();
  },
  body() {},
  earColor: (p) => p.patch,
  tailColor: (p) => p.patch,
  pawColor: (p) => p.patch,
};
