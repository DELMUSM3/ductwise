// Seeded shuffle so the same drill always shows the same order (testable), without revealing the answer order.
export function hashString(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function shuffleSeeded<T>(items: readonly T[], seed: string): T[] {
  const out = [...items];
  const rand = mulberry32(hashString(seed));
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    const a = out[i] as T;
    out[i] = out[j] as T;
    out[j] = a;
  }
  return out;
}

/** Shuffle, but never return the same order as `original` (used so an order puzzle is never already solved). */
export function shuffleDifferent<T>(items: readonly T[], seed: string, sameAt: (a: T, b: T) => boolean): T[] {
  let out = shuffleSeeded(items, seed);
  const same = () => out.every((x, i) => sameAt(x, items[i] as T));
  if (items.length > 1 && same()) out = [...out.slice(1), out[0] as T];
  return out;
}
