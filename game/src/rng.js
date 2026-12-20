// Seeded RNG (mulberry32) so both panels scatter flowers, stars and
// sprinkles in exactly the same places — only the planted differences vary.

export function makeRng(seed) {
  let a = seed >>> 0;
  return function next() {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Deterministic scatter of n points inside a rectangle. */
export function scatter(seed, n, x, y, w, h) {
  const rand = makeRng(seed);
  const points = [];
  for (let i = 0; i < n; i++) {
    points.push({ x: x + rand() * w, y: y + rand() * h, s: 0.6 + rand() * 0.8, r: rand() });
  }
  return points;
}
