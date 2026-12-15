import { describe, expect, it } from 'vitest';

describe('memory-room barrel', () => {
  // The barrel carries decoder types only. A runtime export here would put the
  // decoder's components and stylesheet into every chunk that imports it; the
  // dialog shell comes from its host module.
  it('has no runtime exports', async () => {
    const barrel = await import('./index');
    expect(Object.keys(barrel)).toEqual([]);
  });
});
