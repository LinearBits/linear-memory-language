/** @vitest-environment happy-dom */
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';

const art = vi.hoisted(() => ({
  manifest: {
    'beacon/long-arms': {
      thumb: '/assets/memory-language/cipher/beacon/long-arms.webp',
      tile: '/assets/memory-language/cipher/beacon/long-arms-tile.webp',
      sheet: '/assets/memory-language/cipher/beacon/long-arms-sheet.webp',
      alt: 'Long arms',
      sheetWidth: 1376,
      sheetHeight: 768,
    },
  },
}));
vi.mock('@/content/cipherArt', () => ({
  cipherArtSnapshot: () => art.manifest,
  loadCipherArt: () => Promise.resolve(art.manifest),
}));

import { CipherSign } from './CipherSign';

const SIGN = {
  artKey: 'beacon/long-arms',
  svg: null,
  glyph: '⇆',
  slot: 'prop',
  name: 'Long arms',
  drawKey: null,
} as const;

afterEach(() => cleanup());

describe('CipherSign', () => {
  it('shows the cipher crop while it loads', () => {
    render(<CipherSign sign={SIGN} size="tile" />);
    expect(screen.getByRole('img', { name: 'Long arms' }).getAttribute('src')).toBe(
      art.manifest['beacon/long-arms'].tile,
    );
  });

  it('falls back to the drawn sign when the crop 404s, instead of a broken tile', () => {
    const { container } = render(<CipherSign sign={SIGN} size="tile" />);
    fireEvent.error(container.querySelector('img')!);

    expect(container.querySelector('img')).toBeNull();
    const drawn = screen.getByRole('img', { name: 'Long arms' });
    expect(drawn.className).toContain('mroom-sign--drawn');
    expect(drawn.textContent).toBe('⇆');
  });
});
