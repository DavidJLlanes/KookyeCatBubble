// Camino que une los niveles (SVG): cinta clara punteada para lo que falta
// y cinta de color brillante para lo recorrido.
const SVG_NS = 'http://www.w3.org/2000/svg';

function pathData(nodes) {
  if (!nodes.length) return '';
  let d = `M ${nodes[0].x * 100} ${nodes[0].y}`;
  for (let i = 1; i < nodes.length; i++) {
    const a = nodes[i - 1];
    const b = nodes[i];
    const midY = (a.y + b.y) / 2;
    d += ` C ${a.x * 100} ${midY}, ${b.x * 100} ${midY}, ${b.x * 100} ${b.y}`;
  }
  return d;
}

function el(name, attrs) {
  const node = document.createElementNS(SVG_NS, name);
  for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, v);
  return node;
}

function gradient(height) {
  const grad = el('linearGradient', { id: 'path-done-grad', x1: '0', y1: String(height), x2: '0', y2: '0', gradientUnits: 'userSpaceOnUse' });
  grad.append(el('stop', { offset: '0', 'stop-color': '#ffb347' }), el('stop', { offset: '1', 'stop-color': '#ff6b81' }));
  const defs = el('defs', {});
  defs.append(grad);
  return defs;
}

const stroke = (d, className) => el('path', { d, class: className, 'vector-effect': 'non-scaling-stroke' });

export function createMapPath(nodes, height, reachedIndex) {
  const svg = el('svg', {
    class: 'journey-path',
    viewBox: `0 0 100 ${height}`,
    preserveAspectRatio: 'none',
    'aria-hidden': 'true',
  });
  svg.style.height = `${height}px`;
  const all = pathData(nodes);
  const done = pathData(nodes.slice(0, reachedIndex + 1));
  svg.append(gradient(height), stroke(all, 'path-base'), stroke(all, 'path-dots'), stroke(done, 'path-glow'), stroke(done, 'path-done'));
  return svg;
}
