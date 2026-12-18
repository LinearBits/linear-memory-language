// @vitest-environment happy-dom
import { describe, expect, it } from 'vitest';
import { createBoundedCanvasCache } from './canvasCache';

function makeCanvas(w = 1280, h = 720): HTMLCanvasElement {
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  return canvas;
}

describe('createBoundedCanvasCache', () => {
  it('bounds retained offscreen canvases via LRU and zeroes evicted dimensions', () => {
    const cache = createBoundedCanvasCache(3);
    const a = makeCanvas();
    const b = makeCanvas();
    const c = makeCanvas();
    const d = makeCanvas();

    cache.set('a', a);
    cache.set('b', b);
    cache.set('c', c);
    expect(cache.size).toBe(3);

    // Touch 'a' so 'b' becomes the least-recently-used entry.
    expect(cache.get('a')).toBe(a);
    cache.set('d', d);

    expect(cache.size).toBe(3);
    expect(cache.get('b')).toBeUndefined();
    expect(b.width).toBe(0);
    expect(b.height).toBe(0);

    expect(cache.get('a')).toBe(a);
    expect(a.width).toBe(1280);
    expect(a.height).toBe(720);
    expect(cache.get('c')).toBe(c);
    expect(cache.get('d')).toBe(d);

    cache.clear();
    expect(cache.size).toBe(0);
    expect(a.width).toBe(0);
    expect(c.width).toBe(0);
    expect(d.width).toBe(0);
  });
});
