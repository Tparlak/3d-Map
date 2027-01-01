import test from 'node:test';
import assert from 'node:assert/strict';
import {
  createEmptyInput,
  mergeInputs,
  computeSteerFromPadOffset,
  isMobileViewport,
  resolveDefaultQuality,
} from './inputState.js';

test('mergeInputs combines keyboard and touch states without overwriting either', () => {
  const kb = { ...createEmptyInput(), forward: true };
  const touch = { ...createEmptyInput(), left: true, handbrake: true };
  assert.deepEqual(mergeInputs(kb, touch), {
    forward: true,
    backward: false,
    left: true,
    right: false,
    handbrake: true,
  });

  // Releasing touch keeps keyboard forward active
  assert.deepEqual(mergeInputs(kb, createEmptyInput()), {
    forward: true,
    backward: false,
    left: false,
    right: false,
    handbrake: false,
  });
});

test('computeSteerFromPadOffset handles left, neutral center deadzone, right, and edge cases', () => {
  assert.deepEqual(computeSteerFromPadOffset(15, 140), { left: true, right: false });
  assert.deepEqual(computeSteerFromPadOffset(70, 140), { left: false, right: false });
  assert.deepEqual(computeSteerFromPadOffset(125, 140), { left: false, right: true });
  assert.deepEqual(computeSteerFromPadOffset(-10, 140), { left: true, right: false });
  assert.deepEqual(computeSteerFromPadOffset(200, 140), { left: false, right: true });
  assert.deepEqual(computeSteerFromPadOffset(50, 0), { left: false, right: false });
});

test('isMobileViewport identifies phones, tablets, landscape mobile, and desktop accurately', () => {
  assert.equal(isMobileViewport({ width: 390, height: 844, coarsePointer: true, noHover: true, maxTouchPoints: 5 }), true);
  assert.equal(isMobileViewport({ width: 844, height: 390, coarsePointer: true, noHover: true, maxTouchPoints: 5 }), true);
  assert.equal(isMobileViewport({ width: 1024, height: 768, coarsePointer: true, noHover: true, maxTouchPoints: 5 }), true);
  assert.equal(isMobileViewport({ width: 768, height: 1024, coarsePointer: false, noHover: false, maxTouchPoints: 0 }), true);
  assert.equal(isMobileViewport({ width: 1440, height: 900, coarsePointer: false, noHover: false, maxTouchPoints: 0 }), false);
});

test('resolveDefaultQuality chooses balanced medium on mobile hardware, low on software GL, and honors URL override', () => {
  assert.equal(resolveDefaultQuality({ isSoftwareGl: true, isMobile: false }), 'low');
  assert.equal(resolveDefaultQuality({ isSoftwareGl: true, isMobile: true }), 'low');
  assert.equal(resolveDefaultQuality({ isSoftwareGl: false, isMobile: true }), 'medium');
  assert.equal(resolveDefaultQuality({ isSoftwareGl: false, isMobile: false }), 'high');
  assert.equal(resolveDefaultQuality({ isSoftwareGl: false, isMobile: true, requestedQuality: 'ultra' }), 'ultra');
  assert.equal(resolveDefaultQuality({ isSoftwareGl: false, isMobile: true, requestedQuality: 'invalid' }), 'medium');
});
