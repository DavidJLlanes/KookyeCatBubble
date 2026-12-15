// Arranque: une vista, sesión, entrada y pantallas.
import { WORLDS } from './levels/index.js';
import { createView } from './render/view.js';
import { drawScene } from './render/scene.js';
import { clearSprites } from './render/sprites.js';
import { bindKeyboard } from './input/keyboard.js';
import { bindPointer } from './input/pointer.js';
import { createLoop } from './app/loop.js';
import { createSession } from './app/session.js';
import { qs, onAction } from './ui/dom.js';
import { showScreen } from './ui/screens.js';
import { createHud } from './ui/hud.js';
import { createMenu } from './ui/menu.js';
import { createResult } from './ui/result.js';

const view = createView(qs('#game'), qs('#stage'));
const hud = createHud();
const result = createResult({ onRetry: () => play(session.retry), onNext: () => play(session.next), onMenu: goMenu });
const session = createSession({ onEnd: (summary) => result.show(summary) });
const menu = createMenu({ onPlay: () => play(() => session.start(0, 0)) });

const controls = {
  isActive: () => session.active,
  aimAt: (a) => session.aimAt(a),
  fire: () => session.fire(),
  swap: () => session.swap(),
};
const held = bindKeyboard(window, controls);
bindPointer(view, controls);

const loop = createLoop({
  step: (dt) => session.step(dt, held),
  draw: (t) => {
    if (!session.state) return;
    drawScene(view, session.state, t);
    hud.update(session.state);
  },
});

function refit() {
  view.resize();
  clearSprites();
}

function play(startLevel) {
  result.hide();
  menu.stop();
  showScreen('game');
  startLevel();
  refit();
  loop.start();
}

function goMenu() {
  loop.stop();
  session.stop();
  result.hide();
  showScreen('menu');
  menu.start();
}

onAction(qs('#screen-game'), 'menu', goMenu);
window.addEventListener('resize', () => session.state && refit());
document.body.dataset.world = WORLDS[0].id;
goMenu();
