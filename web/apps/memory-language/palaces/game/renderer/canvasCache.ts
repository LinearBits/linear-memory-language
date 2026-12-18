export interface BoundedCanvasCache {
  get(key: string): HTMLCanvasElement | undefined;
  set(key: string, canvas: HTMLCanvasElement): void;
  clear(): void;
  readonly size: number;
}

const releaseCanvas = (canvas: HTMLCanvasElement) => {
  canvas.width = 0;
  canvas.height = 0;
};

/**
 * LRU-bounded offscreen `<canvas>` cache that zeroes `width` and `height` on
 * evicted entries so backing bitmap/GPU surfaces are released deterministically.
 */
export function createBoundedCanvasCache(maxEntries = 8): BoundedCanvasCache {
  const limit = Math.max(1, Math.floor(maxEntries));
  const entries = new Map<string, HTMLCanvasElement>();

  return {
    get(key: string) {
      const hit = entries.get(key);
      if (!hit) return undefined;
      entries.delete(key);
      entries.set(key, hit);
      return hit;
    },
    set(key: string, canvas: HTMLCanvasElement) {
      const existing = entries.get(key);
      if (existing) {
        if (existing !== canvas) releaseCanvas(existing);
        entries.delete(key);
      }
      while (entries.size >= limit) {
        const oldestKey = entries.keys().next().value;
        if (oldestKey === undefined) break;
        const evicted = entries.get(oldestKey);
        entries.delete(oldestKey);
        if (evicted && evicted !== canvas) releaseCanvas(evicted);
      }
      entries.set(key, canvas);
    },
    clear() {
      for (const canvas of entries.values()) releaseCanvas(canvas);
      entries.clear();
    },
    get size() {
      return entries.size;
    },
  };
}
