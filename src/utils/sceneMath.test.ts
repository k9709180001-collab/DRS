import test from 'node:test';
import assert from 'node:assert/strict';
import {
  DEFAULT_SCENE_CONFIG,
  GEOMETRY_OPTIONS,
  clampRotationSpeed,
  computeCameraZ,
  computeScrollProgress,
  createSeededRandom,
  getGeometryMeta,
  getThemePalette,
  isValidEmail,
  sampleGalaxyStar
} from './sceneMath';
import {
  HULL_PARAMS,
  buildShipHullSegments,
  fw,
  getHullPresetPose,
  halfWidthAtWaterline,
  hullPoint
} from './hullMath';

test('default scene config starts on Crane Barge and Marine Sky theme', () => {
  assert.equal(DEFAULT_SCENE_CONFIG.geometry, 'craneBarge');
  assert.equal(DEFAULT_SCENE_CONFIG.theme, 'ocean');
  assert.equal(DEFAULT_SCENE_CONFIG.hullView, 'free');
  assert.equal(GEOMETRY_OPTIONS.length, 6);
  assert.equal(getGeometryMeta('buoy').shortSpec, 'DRS-26-10-09 FEA');
  assert.ok(GEOMETRY_OPTIONS.every((g) => !/crystal|torus|quantum|matrix|galaxy/i.test(g.label)));
});

test('clampRotationSpeed enforces bounds and handles NaN', () => {
  assert.equal(clampRotationSpeed(0), 0.2);
  assert.equal(clampRotationSpeed(5), 3.0);
  assert.equal(clampRotationSpeed(1.44), 1.4);
  assert.equal(clampRotationSpeed(Number.NaN), 1);
});

test('computeScrollProgress and computeCameraZ stay within safe bounds', () => {
  assert.equal(computeScrollProgress(0, 3000, 1000), 0);
  assert.equal(computeScrollProgress(1000, 3000, 1000), 0.5);
  assert.equal(computeScrollProgress(5000, 3000, 1000), 1);
  assert.equal(computeCameraZ(0), 14);
  assert.equal(computeCameraZ(1), 10);
});

test('galaxy star sampling is deterministic and inside max radius', () => {
  const rng1 = createSeededRandom(42);
  const rng2 = createSeededRandom(42);
  const a = sampleGalaxyStar(0, rng1);
  const b = sampleGalaxyStar(0, rng2);
  assert.deepEqual(a, b);
  assert.ok(a.radius >= 0.9 && a.radius <= 6.2);
});

test('hullPoint is symmetric across port and starboard', () => {
  const stbd = hullPoint(0.1, 0.6, 1);
  const port = hullPoint(0.1, 0.6, -1);
  assert.equal(stbd[0], port[0]);
  assert.equal(stbd[1], port[1]);
  assert.equal(stbd[2], -port[2]);
});

test('hull waterline half-width tapers to zero at bow and stern and peaks midship', () => {
  assert.equal(halfWidthAtWaterline(-HULL_PARAMS.length / 2), 0);
  assert.equal(halfWidthAtWaterline(HULL_PARAMS.length / 2), 0);
  const mid = halfWidthAtWaterline(0);
  assert.ok(mid > 5 && mid <= HULL_PARAMS.beam / 2);
  assert.ok(fw(1) === 0);
  assert.ok(fw(0) === 1);
});

test('buildShipHullSegments produces non-empty finite vertex buffers', () => {
  const buffers = buildShipHullSegments();
  assert.ok(buffers.hullPositions.length > 0 && buffers.hullPositions.length % 6 === 0);
  assert.ok(buffers.loadLinePositions.length > 0 && buffers.loadLinePositions.length % 6 === 0);
  assert.ok(
    buffers.superstructurePositions.length > 0 && buffers.superstructurePositions.length % 6 === 0
  );
  for (let i = 0; i < 60; i++) {
    assert.ok(Number.isFinite(buffers.hullPositions[i]));
  }
});

test('getHullPresetPose returns distinct camera orientations', () => {
  const free = getHullPresetPose('free', 0);
  const profile = getHullPresetPose('profile', 0);
  const plan = getHullPresetPose('plan', 0);
  const body = getHullPresetPose('body', 0);
  assert.ok(plan.rotX > 1.2);
  assert.ok(Math.abs(body.rotY - Math.PI / 2) < 0.001);
  assert.notEqual(free.rotY, profile.rotY);
});

test('theme fallback and email validator behave cleanly', () => {
  assert.equal(getThemePalette('ocean').hexA, '#38BDF8');
  assert.equal(isValidEmail('drsmarineconsultancy@gmail.com'), true);
  assert.equal(isValidEmail('bad-email'), false);
});
