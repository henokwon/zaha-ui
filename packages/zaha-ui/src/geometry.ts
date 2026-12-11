/** Generate a bounded superellipse with an optional radial wave. */
export function shapePoints(exponent: number, amplitude: number, waves: number, samples = 96): [number, number][] {
  const n = Math.max(1, Math.min(5, Number.isFinite(exponent) ? exponent : 2));
  const a = Math.max(0, Math.min(0.24, Number.isFinite(amplitude) ? amplitude : 0));
  const k = Math.max(1, Math.min(8, Math.round(Number.isFinite(waves) ? waves : 3)));
  const count = Math.max(16, Math.min(256, Math.round(Number.isFinite(samples) ? samples : 96)));
  return Array.from({ length: count }, (_, i) => {
    const angle = 2 * Math.PI * i / count;
    const cosine = Math.cos(angle);
    const sine = Math.sin(angle);
    const wave = 1 + a * Math.cos(k * angle);
    const x = 50 + 38 * wave * Math.sign(cosine) * Math.abs(cosine) ** (2 / n);
    const y = 50 + 32 * wave * Math.sign(sine) * Math.abs(sine) ** (2 / n);
    return [x, y];
  });
}

export function shapePolygon(points: [number, number][]): string {
  return `polygon(${points.map(([x, y]) => `${x.toFixed(2)}% ${y.toFixed(2)}%`).join(', ')})`;
}