// Camino de tierra que une los niveles (SVG): borde, camino, puntos blancos
// en lo que falta y puntos dorados en lo ya recorrido.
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

function stroke(d, className) {
  const path = document.createElementNS(SVG_NS, 'path');
  path.setAttribute('d', d);
  path.setAttribute('class', className);
  path.setAttribute('vector-effect', 'non-scaling-stroke');
  return path;
}

export function createMapPath(nodes, height, reachedIndex) {
  const svg = document.createElementNS(SVG_NS, 'svg');
  svg.setAttribute('class', 'journey-path');
  svg.setAttribute('viewBox', `0 0 100 ${height}`);
  svg.setAttribute('preserveAspectRatio', 'none');
  svg.setAttribute('aria-hidden', 'true');
  svg.style.height = `${height}px`;
  const all = pathData(nodes);
  const done = pathData(nodes.slice(0, reachedIndex + 1));
  svg.append(stroke(all, 'path-edge'), stroke(all, 'path-road'), stroke(all, 'path-dots'), stroke(done, 'path-done'));
  return svg;
}
