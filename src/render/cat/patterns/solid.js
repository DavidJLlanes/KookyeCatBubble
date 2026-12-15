// Liso: un solo color con barriga y hocico algo más claros.
export const solid = {
  head(ctx, s, p) {
    ctx.fillStyle = p.belly;
    ctx.beginPath();
    ctx.ellipse(0, -0.6 * s, 0.17 * s, 0.09 * s, 0, 0, Math.PI * 2);
    ctx.fill();
  },
  body() {},
  earColor: (p) => p.base,
  tailColor: (p) => p.base,
  pawColor: (p) => p.belly,
};
