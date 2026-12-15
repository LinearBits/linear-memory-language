import { readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';
import { rooms3d, source, writeSiteNotices } from './scripts/site-notices.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  define: { 'import.meta.env.SITE_SOURCE': JSON.stringify(source) },
  build: { license: { fileName: 'THIRD-PARTY-NOTICES.md' } },
  plugins: [{
    name: 'site-notices',
    generateBundle() {
      this.emitFile({
        type: 'asset',
        fileName: 'rooms-3d-LICENSE.txt',
        source: readFileSync(path.resolve(rooms3d, '../LICENSE')),
      });
    },
    writeBundle: {
      order: 'post',
      sequential: true,
      handler({ dir }) {
        if (dir) writeSiteNotices(dir);
      },
    },
  }],
  resolve: {
    alias: [{ find: /^@linearbits\/rooms-3d\//, replacement: `${rooms3d}/` }],
    // Resolve imports from rooms-3d against the city's dependencies.
    dedupe: ['react', 'react-dom', 'three', '@react-three/fiber', '@react-three/drei'],
  },
  server: { fs: { allow: [here, rooms3d] } },
});
