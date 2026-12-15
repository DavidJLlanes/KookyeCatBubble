// Arranque: crea las piezas y las conecta. La navegación vive en app/flow.js.
import { createView } from './render/view.js';
import { drawScene } from './render/scene.js';
import { clearSprites } from './render/sprites.js';
import { bindKeyboard } from './input/keyboard.js';
import { bindPointer } from './input/pointer.js';
import { createLoop } from './app/loop.js';
import { createSession } from './app/session.js';
import { createFlow } from './app/flow.js';
import { createProgressService } from './app/progressService.js';
import { createProgressStore } from './storage/progressStore.js';
import { createCatStore } from './storage/catStore.js';
import { createCatService } from './app/catService.js';
import { createCatsScreen } from './ui/cats/catsScreen.js';
import { browserStorage } from './storage/jsonStore.js';
import { qs, onAction } from './ui/dom.js';
import { createHud } from './ui/hud.js';
import { createMenu } from './ui/menu.js';
import { createResult } from './ui/result.js';
import { createLevelBanner } from './ui/levelBanner.js';
import { createJourney } from './ui/journey/journeyScreen.js';
import { startBackdrop } from './ui/backdrop.js';
import { measureGameArea, alignHudToStage } from './ui/gameLayout.js';
import { bindSoundToggles } from './ui/soundToggles.js';
import { createAudio } from './audio/engine.js';
import { trackViewport } from './ui/viewport.js';
import { createSettingsStore } from './storage/settingsStore.js';
import { connectSound } from './app/sound.js';
import { createSettingsService } from './app/settingsService.js';
import { enableOffline } from './app/offline.js';
import { createAchievementService } from './app/achievementService.js';
import { createStatsStore } from './storage/statsStore.js';
import { createAchievementsScreen } from './ui/achievements/achievementsScreen.js';
import { createChallengeService, listenForChallenges } from './app/challengeService.js';
import { createChallengeModal } from './ui/challengeModal.js';
import { createSettingsScreen } from './ui/settings/settingsScreen.js';

let flow = null;

const view = createView(qs('#game'), measureGameArea);
const hud = createHud();
const progressService = createProgressService(createProgressStore(browserStorage()));
const settingsStore = createSettingsStore(browserStorage());
const cats = createCatService({ store: createCatStore(browserStorage()), getProgress: () => progressService.progress });
const achievements = createAchievementService({ store: createStatsStore(browserStorage()), getProgress: () => progressService.progress });
const challenges = createChallengeService();
const audio = createAudio(settingsStore.load());
const sound = connectSound(audio);
const settings = createSettingsService({ store: settingsStore, audio, onQuality: () => refitAll() });
const menuToggles = bindSoundToggles(qs('#screen-menu'), settings);
const session = createSession({ onEnd: (summary) => flow.finish(summary), getCat: () => cats.id });

const controls = {
  isActive: () => session.active,
  aimAt: (a) => session.aimAt(a),
  fire: () => session.fire(),
  swap: () => session.swap(),
};
const held = bindKeyboard(window, controls);
bindPointer(view, controls);

const loop = createLoop({
  step: (dt) => {
    session.step(dt, held);
    sound.events(session.drainEvents());
  },
  draw: (t) => {
    if (!session.state) return;
    drawScene(view, session.state, t);
    hud.update(session.state);
  },
});

const refit = () => {
  view.resize();
  alignHudToStage(view.canvas);
  clearSprites();
};
let backdrop = null;
const refitAll = () => {
  backdrop?.refit();
  if (session.state) refit();
};

const ui = {
  menu: createMenu({
    onPlay: () => flow.goJourney(),
    onCats: () => flow.goCats(),
    onSettings: () => flow.goSettings(),
    onAchievements: () => flow.goAchievements(),
    onShow: () => menuToggles.paint(),
    getPalette: () => cats.palette,
  }),
  settings: createSettingsScreen({ settings, onBack: () => flow.goHome() }),
  achievements: createAchievementsScreen({ achievements, onBack: () => flow.goHome() }),
  cats: createCatsScreen({ cats, onBack: () => flow.goHome() }),
  journey: createJourney({
    getProgress: () => progressService.progress,
    getPalette: () => cats.palette,
    onSelect: (world, level) => flow.playLevel(world, level),
    onWorld: (world) => flow.goJourney(world),
    onBack: () => flow.goHome(),
  }),
  result: createResult({
    onRetry: () => flow.retry(),
    onNext: () => flow.next(),
    onMap: () => flow.goMap(),
    onShare: (summary) => challenges.share(summary),
    getPalette: () => cats.palette,
  }),
  banner: createLevelBanner(),
};

flow = createFlow({ session, progressService, achievements, challenges, loop, refit, ui, sound });
const offerChallenge = listenForChallenges(challenges, createChallengeModal({ onAccept: (c) => flow.playChallenge(c) }));

onAction(qs('#screen-game'), 'map', () => flow.goMap());
trackViewport(() => session.state && refit());
backdrop = startBackdrop(qs('#scenery'), () => document.body.dataset.world);
flow.goHome();
offerChallenge();
document.fonts?.load('900 20px Nunito').catch(() => {});
enableOffline();
