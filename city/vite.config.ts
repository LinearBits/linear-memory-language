import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';

const here = path.dirname(fileURLToPath(import.meta.url));
const sibling = path.resolve(here, '../../linear-bits-oss/packages/rooms-3d/src');
const rooms3d = existsSync(sibling)
  ? sibling
  : path.resolve(here, 'node_modules/@linearbits/rooms-3d/src');

export default defineConfig({
  build: { license: { fileName: 'THIRD-PARTY-NOTICES.md' } },
  plugins: [{
    name: 'rooms-3d-license',
    generateBundle() {
      this.emitFile({
        type: 'asset',
        fileName: 'rooms-3d-LICENSE.txt',
        source: readFileSync(path.resolve(rooms3d, '../LICENSE')),
      });
    },
  }],
  resolve: {
    alias: [{ find: /^@linearbits\/rooms-3d\//, replacement: `${rooms3d}/` }],
    // Resolve imports from rooms-3d against the city's dependencies.
    dedupe: ['react', 'react-dom', 'three', '@react-three/fiber', '@react-three/drei'],
  },
  server: { fs: { allow: [here, rooms3d] } },
});
