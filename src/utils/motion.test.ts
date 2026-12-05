import test from 'node:test';
import assert from 'node:assert/strict';
import {
  computeParallaxOffset,
  computeScrollProgress,
  easeOutCubic,
  formatInterpolatedMetric,
  parseMetricValue,
} from './motion';

test('parses formatted academic metric strings into target and suffix', () => {
  assert.deepEqual(parseMetricValue('22+'), { prefix: '', target: 22, suffix: '+' });
  assert.deepEqual(parseMetricValue('85+'), { prefix: '', target: 85, suffix: '+' });
  assert.deepEqual(parseMetricValue('18+'), { prefix: '', target: 18, suffix: '+' });
});

test('clamps and interpolates metric values monotonically with easeOutCubic', () => {
  const parsed = parseMetricValue('85+');
  assert.equal(easeOutCubic(-0.5), 0);
  assert.equal(easeOutCubic(1.5), 1);
  assert.equal(formatInterpolatedMetric(parsed, 0), '0+');
  assert.equal(formatInterpolatedMetric(parsed, 1), '85+');

  const midpoint = Number(formatInterpolatedMetric(parsed, 0.5).replace('+', ''));
  assert.ok(midpoint > 42 && midpoint < 85);
});

test('computes clamped reading progress between 0 and 1', () => {
  assert.equal(computeScrollProgress(0, 2000, 900), 0);
  assert.equal(computeScrollProgress(550, 2000, 900), 0.5);
  assert.equal(computeScrollProgress(2000, 2000, 900), 1);
  assert.equal(computeScrollProgress(100, 800, 900), 0);
});

test('computes bounded desktop parallax offsets within maxShiftPx', () => {
  assert.equal(computeParallaxOffset(450, 900, 16), 0);
  assert.equal(computeParallaxOffset(900, 900, 16), 16);
  assert.equal(computeParallaxOffset(0, 900, 16), -16);
  assert.equal(computeParallaxOffset(3000, 900, 16), 16);
});
