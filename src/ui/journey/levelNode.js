// Un nivel del mapa: botón de cristal con su número y sus estrellas.
const LOCK_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 11V8a4 4 0 0 1 8 0v3" fill="none"/><rect x="5" y="11" width="14" height="10" rx="3"/></svg>';

function starsMarkup(stars) {
  return [0, 1, 2].map((i) => `<span class="${i < stars ? 'is-on' : ''}">★</span>`).join('');
}

export function createLevelNode({ node, level, record, unlocked, current, onSelect }) {
  const button = document.createElement('button');
  const stars = record?.stars ?? 0;
  button.className = 'level-node';
  button.classList.toggle('is-locked', !unlocked);
  button.classList.toggle('is-current', current);
  button.classList.toggle('is-done', stars > 0);
  button.classList.toggle('is-milestone', (node.index + 1) % 10 === 0);
  button.classList.toggle('is-boss', Boolean(level.boss));
  button.style.left = `${node.x * 100}%`;
  button.style.top = `${node.y}px`;
  button.disabled = !unlocked;
  button.setAttribute('aria-label', `Nivel ${level.label}, ${level.name}${unlocked ? `, ${stars} estrellas` : ', bloqueado'}`);
  button.innerHTML = unlocked
    ? `<span class="level-number">${node.index + 1}</span><span class="level-stars">${starsMarkup(stars)}</span>`
    : LOCK_SVG;
  if (unlocked) button.addEventListener('click', () => onSelect(node.index));
  return button;
}
