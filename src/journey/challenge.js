// Retos por enlace (lógica pura): «#reto=3-12-12340» = supera 12.340 puntos
// en el nivel 3-12. Mundo y nivel van contados desde 1, como en el juego.
import { WORLDS, levelCount } from '../levels/index.js';

const MAX_SCORE = 9_999_999;
const PATTERN = /^#?reto=(\d{1,2})-(\d{1,2})-(\d{1,7})$/;

export function encodeChallenge({ world, level, score }) {
  return `reto=${world + 1}-${level + 1}-${Math.max(0, Math.min(MAX_SCORE, Math.floor(score)))}`;
}

// Devuelve { world, level, score } o null si el enlace no es válido.
export function parseChallenge(hash) {
  const match = PATTERN.exec(String(hash ?? '').trim());
  if (!match) return null;
  const world = Number(match[1]) - 1;
  const level = Number(match[2]) - 1;
  const score = Number(match[3]);
  if (!WORLDS[world] || level < 0 || level >= levelCount(world) || score <= 0) return null;
  return { world, level, score };
}

// Resultado de una partida frente al reto: superado o cuántos puntos faltaron.
export function challengeOutcome(challenge, summary) {
  if (!challenge || summary.world !== challenge.world || summary.level !== challenge.level) return null;
  const beaten = summary.won && summary.score > challenge.score;
  return { beaten, missing: beaten ? 0 : Math.max(1, challenge.score - summary.score + 1), target: challenge.score };
}
