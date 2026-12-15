// Pantalla del Viaje: mapa de un mundo con sus niveles, estrellas, el gato
// elegido y carteles para cambiar de mundo.
import { qs, setText, onAction } from '../dom.js';
import { WORLDS, getLevel, levelCount } from '../../levels/index.js';
import { getRecord, isUnlocked, worldStars, currentLevel, isCompleted, MAX_STARS } from '../../journey/progress.js';
import { mapLayout, markerSide } from '../../journey/mapLayout.js';
import { createLevelNode } from './levelNode.js';
import { createMapPath } from './mapPath.js';
import { createSukiMarker } from './sukiMarker.js';
import { createDecorations } from './decorations.js';
import { createNextWorldSign, createPrevWorldSign } from './nextWorldSign.js';
import { isWorldUnlocked } from '../../journey/worlds.js';

const PREV_SIGN_SPACE = 130;

export function createJourney({ getProgress, getPalette, onSelect, onWorld, onBack }) {
  const root = qs('#screen-journey');
  const scroller = qs('#journey-scroll');
  const map = qs('#journey-map');
  const worldLabel = qs('#journey-world');
  const worldNumber = qs('#journey-world-label');
  const starsLabel = qs('#journey-stars');

  onAction(root, 'home', onBack);

  function build(worldIndex) {
    const world = WORLDS[worldIndex];
    const count = levelCount(worldIndex);
    const progress = getProgress();
    const current = currentLevel(progress, world.id, count);
    const prevSign = createPrevWorldSign(worldIndex, () => onWorld(worldIndex - 1));
    const { nodes, height } = mapLayout(count, prevSign ? PREV_SIGN_SPACE : 0);
    const nextSign = createNextWorldSign(worldIndex, {
      open: isWorldUnlocked(progress, worldIndex + 1),
      finished: isCompleted(progress, world.id, count - 1),
      onGo: () => onWorld(worldIndex + 1),
    });

    map.replaceChildren(...createDecorations(nodes, height, worldIndex + 3), createMapPath(nodes, height, current), nextSign);
    if (prevSign) map.append(prevSign);
    map.style.height = `${height}px`;
    for (const node of nodes) {
      map.append(createLevelNode({
        node,
        level: getLevel(worldIndex, node.index),
        record: getRecord(progress, world.id, node.index),
        unlocked: isUnlocked(progress, world.id, node.index),
        current: node.index === current,
        onSelect: (index) => onSelect(worldIndex, index),
      }));
    }
    map.append(createSukiMarker(nodes[current], markerSide(nodes, current), getPalette()));

    setText(worldNumber, `Mundo ${worldIndex + 1}`);
    setText(worldLabel, world.name);
    worldLabel.classList.toggle('is-long', world.name.length > 11);
    setText(starsLabel, `${worldStars(progress, world.id, count)}/${count * MAX_STARS}`);
    return nodes[current];
  }

  return {
    show(worldIndex = 0) {
      const focus = build(worldIndex);
      requestAnimationFrame(() => {
        scroller.scrollTop = focus.y - scroller.clientHeight * 0.6;
      });
    },
  };
}
