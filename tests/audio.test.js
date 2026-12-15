import { test } from 'node:test';
import assert from 'node:assert/strict';
import { noteFreq, parseLine } from '../src/audio/notes.js';
import { TRACKS } from '../src/audio/tracks.js';
import { sanitizeSettings, DEFAULT_SETTINGS } from '../src/storage/settingsStore.js';

test('notas a frecuencia', () => {
  assert.equal(Math.round(noteFreq('A4')), 440);
  assert.equal(Math.round(noteFreq('C4')), 262);
  assert.equal(Math.round(noteFreq('Bb3')), 233);
  assert.throws(() => noteFreq('H2'));
});

test('cada pista tiene melodía y bajo de la misma longitud', () => {
  for (const [name, track] of Object.entries(TRACKS)) {
    const lead = track.lead.flatMap(parseLine);
    const bass = track.bass.flatMap(parseLine);
    assert.equal(lead.length, bass.length, name);
    assert.equal(lead.length % 16, 0, name);
  }
});

test('ajustes guardados rotos vuelven a los de serie', () => {
  assert.deepEqual(sanitizeSettings(null), DEFAULT_SETTINGS);
  assert.deepEqual(sanitizeSettings({ music: 'sí', sfx: false }), { music: true, sfx: false, quality: 'alta' });
  assert.equal(sanitizeSettings({ quality: 'ahorro' }).quality, 'ahorro');
  assert.equal(sanitizeSettings({ quality: 'ultra' }).quality, 'alta');
});
