export type RandomGenerator = () => number;

function defaultCryptoRandom(): number {
  if (typeof crypto !== 'undefined' && typeof crypto.getRandomValues === 'function') {
    const buffer = new Uint32Array(1);
    crypto.getRandomValues(buffer);
    const value = buffer[0] ?? 0;
    return value / 0x1_0000_0000;
  }
  return Math.random();
}

/**
 * Returns a new array containing all items from `input` shuffled via unbiased
 * Fisher-Yates using the provided RNG (or `crypto.getRandomValues` by default).
 */
export function shuffleItems<T>(
  input: readonly T[],
  rng: RandomGenerator = defaultCryptoRandom,
): T[] {
  const result = [...input];
  for (let i = result.length - 1; i > 0; i -= 1) {
    const raw = rng();
    const clamped = Number.isFinite(raw) ? Math.min(Math.max(raw, 0), 0.999999999999) : 0;
    const j = Math.floor(clamped * (i + 1));
    const current = result[i];
    const swap = result[j];
    if (current !== undefined && swap !== undefined) {
      result[i] = swap;
      result[j] = current;
    }
  }
  return result;
}
