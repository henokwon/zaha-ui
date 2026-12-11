import { describe, expect, it } from 'vitest';
import { shapePoints, shapePolygon } from '../../packages/zaha-ui/src/geometry';

describe('shape geometry', () => {
  it('produces an ellipse when the exponent is two and the wave is zero', () => {
    for (const [x, y] of shapePoints(2, 0, 3)) {
      expect(((x - 50) / 38) ** 2 + ((y - 50) / 32) ** 2).toBeCloseTo(1, 10);
    }
  });
  it('bounds geometry and handles invalid input', () => {
    for (const [x, y] of shapePoints(Number.NaN, Number.POSITIVE_INFINITY, Number.NaN, 999)) {
      expect(Number.isFinite(x) && Number.isFinite(y)).toBe(true);
      expect(x).toBeGreaterThanOrEqual(0);
      expect(x).toBeLessThanOrEqual(100);
      expect(y).toBeGreaterThanOrEqual(0);
      expect(y).toBeLessThanOrEqual(100);
    }
    expect(shapePoints(5, 0.24, 8, 256)).toHaveLength(256);
    expect(shapePoints(5, 0.24, 8, 256).every(([x, y]) => x >= 0 && x <= 100 && y >= 0 && y <= 100)).toBe(true);
    expect(shapePolygon([[50, 25], [75, 50]])).toBe('polygon(50.00% 25.00%, 75.00% 50.00%)');
  });
});