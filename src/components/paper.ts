/** Helpers for the cut-paper look: seeded, so server and client draw the same thing. */
/** Official IEEE colours and tints (IEEE Color Guide, 24-MSD-3-051, March 2025). */
export const ink = {
  navy: "#002855", blue: "#00629b", cyan: "#00b5e2", mist: "#6dcff6", sky: "#b9e5fa",
  orange: "#ffa300", peach: "#ffd18f", white: "#ffffff",
};

export function rng(seed: number) {
  let a = (seed + 1) * 0x9e3779b1;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

type P = [number, number];

/** A polygon cut with scissors: corners wander slightly and long edges bend once or twice. */
export function cut(points: P[], seed = 1, wobble = 5): string {
  const r = rng(seed);
  const j = (k: number) => (r() - 0.5) * 2 * k;
  const out: string[] = [];
  points.forEach(([x, y], i) => {
    const [nx, ny] = points[(i + 1) % points.length];
    out.push(`${(x + j(wobble)).toFixed(1)} ${(y + j(wobble)).toFixed(1)}`);
    if (Math.hypot(nx - x, ny - y) > 90) {
      const t = 0.35 + r() * 0.3;
      out.push(`${(x + (nx - x) * t + j(wobble * 0.8)).toFixed(1)} ${(y + (ny - y) * t + j(wobble * 0.8)).toFixed(1)}`);
    }
  });
  return `M${out.join("L")}Z`;
}

export const rect = (x: number, y: number, w: number, h: number, seed = 1, wobble = 5) =>
  cut([[x, y], [x + w, y], [x + w, y + h], [x, y + h]], seed, wobble);

/** A round shape cut in short straight snips. */
export function disc(cx: number, cy: number, rx: number, ry = rx, seed = 1, snips = 14, from = 0, to = 360): string {
  const r = rng(seed);
  const pts: string[] = [];
  const full = to - from >= 360;
  const n = full ? snips : snips + 1;
  for (let i = 0; i < n; i++) {
    const a = ((from + ((to - from) * i) / snips) * Math.PI) / 180;
    const k = 1 + (r() - 0.5) * 0.05;
    pts.push(`${(cx + Math.cos(a) * rx * k).toFixed(1)} ${(cy + Math.sin(a) * ry * k).toFixed(1)}`);
  }
  return `M${pts.join("L")}Z`;
}
