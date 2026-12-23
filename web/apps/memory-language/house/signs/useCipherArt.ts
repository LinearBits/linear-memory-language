import { useEffect, useState } from 'react';
import {
  type CipherArtManifest,
  cipherArtSnapshot,
  loadCipherArt,
} from '@/shell/memoryLanguageContentSeam';

/**
 * The cipher-art manifest, or null until its chunk lands.
 *
 * Starts from the snapshot so a remount (the next room, the full plate's
 * strip) paints art on its first frame; only the very first sign on the page
 * waits for the import. A failed load leaves the glyph fallbacks up.
 */
export function useCipherArt(): CipherArtManifest | null {
  const [manifest, setManifest] = useState(cipherArtSnapshot);

  useEffect(() => {
    if (manifest) return;
    let live = true;
    loadCipherArt().then(
      (loaded) => {
        if (live) setManifest(loaded);
      },
      () => {},
    );
    return () => {
      live = false;
    };
  }, [manifest]);

  return manifest;
}
