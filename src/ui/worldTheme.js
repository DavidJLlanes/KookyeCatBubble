// Pone el escenario y la comida del mundo que se está viendo.
import { WORLDS } from '../levels/index.js';
import { setFoodWorld } from '../render/foodSet.js';

export function applyWorld(worldIndex) {
  const id = WORLDS[worldIndex]?.id ?? WORLDS[0].id;
  document.body.dataset.world = id;
  setFoodWorld(id);
}
