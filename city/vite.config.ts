import { existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';

// The districts are drawn by @linearbits/rooms-3d, built from its source in the
// linear-bits-oss checkout beside linear-memory-language-oss (tsconfig.json maps the same path).
const here = path.dirname(fileURLToPath(import.meta.url));
const rooms3d = path.resolve(here, '../../linear-bits-oss/packages/rooms-3d/src');
if (!existsSync(rooms3d)) {
  throw new Error(
    `Big O City needs linear-bits-oss checked out beside linear-memory-language-oss (${rooms3d}).`,
  );
}

export default defineConfig({
  resolve: {
    alias: [{ find: /^@linearbits\/rooms-3d\//, replacement: `${rooms3d}/` }],
    // Resolve imports from rooms-3d against the city's dependencies.
    dedupe: ['react', 'react-dom', 'three', '@react-three/fiber', '@react-three/drei'],
  },
  server: { fs: { allow: [here, rooms3d] } },
});
