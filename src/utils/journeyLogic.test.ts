import test from 'node:test';
import assert from 'node:assert/strict';
import {
  areAllCandlesBlown,
  calculateProgressPercent,
  clampStep,
  createInitialCandles,
  EMOTIONAL_LINES,
  FINAL_BLESSINGS_PARAGRAPHS,
  getNextStep,
  getPreviousStep,
  INITIAL_MEMORIES,
  LETTER_PARAGRAPHS,
  parseInitialStepFromSearch,
  STEP_METADATA,
  TOTAL_STEPS,
  updateMemoryPhoto,
} from './journeyLogic';

test('step progression clamps and steps cleanly between 1 and 7', () => {
  assert.equal(TOTAL_STEPS, 7);
  assert.equal(clampStep(0), 1);
  assert.equal(clampStep(99), 7);
  assert.equal(clampStep(Number.NaN), 1);
  assert.equal(getNextStep(1), 2);
  assert.equal(getNextStep(7), 7);
  assert.equal(getPreviousStep(1), 1);
  assert.equal(getPreviousStep(5), 4);
});

test('progress percent maps step 1..7 accurately', () => {
  assert.equal(calculateProgressPercent(1), 14);
  assert.equal(calculateProgressPercent(4), 57);
  assert.equal(calculateProgressPercent(7), 100);
});

test('URL search parser handles default, step query, and autostart', () => {
  assert.equal(parseInitialStepFromSearch(''), 1);
  assert.equal(parseInitialStepFromSearch('?step=6'), 6);
  assert.equal(parseInitialStepFromSearch('?step=99'), 7);
  assert.equal(parseInitialStepFromSearch('?autostart=1'), 4);
});

test('music mood switches to celebration at step 6 and 7', () => {
  assert.equal(STEP_METADATA[1].musicMood, 'emotional');
  assert.equal(STEP_METADATA[5].musicMood, 'emotional');
  assert.equal(STEP_METADATA[6].musicMood, 'celebration');
  assert.equal(STEP_METADATA[7].musicMood, 'celebration');
});

test('initial memories include both user attached photos and upload slots', () => {
  assert.equal(INITIAL_MEMORIES.length, 4);
  assert.equal(INITIAL_MEMORIES[0].src, '/assets/aistudio/image_3f0d4641.png');
  assert.equal(INITIAL_MEMORIES[1].src, '/assets/aistudio/image_d33c58a5.png');
  assert.equal(INITIAL_MEMORIES[2].src, null);
  assert.equal(INITIAL_MEMORIES[3].src, null);

  const updated = updateMemoryPhoto(INITIAL_MEMORIES, 'memory-3', 'data:image/png;base64,abc');
  assert.equal(updated[2].src, 'data:image/png;base64,abc');
  assert.equal(updated[2].isUserUploaded, true);
  assert.equal(updated[0].src, '/assets/aistudio/image_3f0d4641.png');
});

test('candle state helper creates lit candles and checks blown status', () => {
  const candles = createInitialCandles(5);
  assert.equal(candles.length, 5);
  assert.equal(areAllCandlesBlown(candles), false);
  assert.equal(areAllCandlesBlown([false, false, false, false, false]), true);
});

test('requested emotional copy lines and paragraphs are complete', () => {
  assert.equal(EMOTIONAL_LINES.length, 4);
  assert.equal(LETTER_PARAGRAPHS[0], 'Dear Brother,');
  assert.equal(LETTER_PARAGRAPHS.at(-1), 'Love you, Brother! ❤️');
  assert.equal(FINAL_BLESSINGS_PARAGRAPHS.at(-1), 'Happy Birthday Once Again, My Brother! ❤️');
});
