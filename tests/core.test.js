import { test } from 'node:test';
import assert from 'node:assert/strict';
import { neighbors, rowLength } from '../src/core/hexGrid.js';
import { findCluster } from '../src/core/matcher.js';
import { findFloating } from '../src/core/floating.js';
import { findContact, chooseSnapCell } from '../src/core/collision.js';
import { createShot, stepShot } from '../src/core/shot.js';
import { parsePattern } from '../src/levels/parse.js';
import { BOARD_WIDTH, RADIUS } from '../src/config/game.js';

test('los vecinos son simétricos', () => {
  for (let r = 0; r < 6; r++) {
    for (let c = 0; c < rowLength(r); c++) {
      for (const [nr, nc] of neighbors(r, c, 6)) {
        const back = neighbors(nr, nc, 6).some(([a, b]) => a === r && b === c);
        assert.ok(back, `(${r},${c}) ↔ (${nr},${nc})`);
      }
    }
  }
});

test('encuentra el grupo del mismo color', () => {
  const board = parsePattern(['r r y y b b g g', ' r y y b b g g']);
  assert.equal(findCluster(board, 0, 0).length, 3);
  assert.equal(findCluster(board, 0, 2).length, 4);
});

test('detecta las bolas que quedan colgando', () => {
  const board = parsePattern(['r . . . . . . .', ' r . . . . . .', 'y y . . . . . .']);
  board[0][0] = null;
  assert.equal(findFloating(board).length, 3);
});

test('el disparo rebota en la pared', () => {
  const shot = createShot({ x: RADIUS + 1, y: 400 }, Math.PI * 0.75, 'r');
  stepShot(shot, 10);
  assert.ok(shot.dx > 0);
  assert.ok(shot.x >= RADIUS && shot.x <= BOARD_WIDTH - RADIUS);
});

test('se engancha en una celda vacía pegada a la bola tocada', () => {
  const board = parsePattern(['r r r r r r r r']);
  const contact = findContact(board, 40, 45, 0);
  assert.equal(contact.kind, 'bubble');
  const cell = chooseSnapCell(board, 40, 45, 0, contact);
  assert.equal(cell.row, 1);
  assert.equal(board[cell.row][cell.col], null);
});

test('el techo es un contacto', () => {
  const board = parsePattern([]);
  assert.equal(findContact(board, 100, RADIUS - 1, 0).kind, 'ceiling');
});
