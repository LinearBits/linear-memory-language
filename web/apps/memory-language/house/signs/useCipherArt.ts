import { useQuery } from '@tanstack/react-query';
import { useAppRuntime } from '@/lib/runtime/RuntimeContext';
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
  const runtime = useAppRuntime();
  const query = useQuery(
    {
      queryKey: ['memory-language', 'cipher-art'],
      queryFn: () => loadCipherArt(),
      initialData: () => cipherArtSnapshot() ?? undefined,
      staleTime: Infinity,
      retry: false,
    },
    runtime.queryClient,
  );
  return query.data ?? null;
}
