import { spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { basename, dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const city = fileURLToPath(new URL('../', import.meta.url));
const useSiblingRooms3d = process.env.LINEARBITS_USE_SIBLING_ROOMS_3D === '1';
const sibling = resolve(city, '../../linear-bits/packages/rooms-3d/src');
if (useSiblingRooms3d && !existsSync(sibling)) {
  throw new Error(`LINEARBITS_USE_SIBLING_ROOMS_3D=1 requires ${sibling}`);
}
export const rooms3d = useSiblingRooms3d
  ? sibling
  : join(city, 'node_modules/@linearbits/rooms-3d/src');
const inRepo = basename(city) === 'city' && existsSync(join(city, '../LICENSE-MAP.md'));
const root = inRepo ? resolve(city, '..') : city;
const files = inRepo ? [
  'LICENSE', 'NOTICE', 'LICENSE-MAP.md', 'LICENSE-CONTENT.md', 'CLA.md', 'TRADEMARKS.md', 'COMMERCIAL-LICENSE.md',
  'city/LICENSE', 'city/NOTICE', 'city/LICENSE-MAP.md', 'city/LICENSE-CONTENT.md',
] : ['LICENSE', 'NOTICE', 'LICENSE-MAP.md', 'LICENSE-CONTENT.md'];

function revision() {
  if (!existsSync(join(root, '.git'))) return null;
  const git = (...args) => spawnSync('git', args, { cwd: root, encoding: 'utf8' });
  const status = git('status', '--porcelain');
  if (status.status !== 0 || status.stdout) return null;
  const head = git('rev-parse', '--verify', 'HEAD');
  return head.status === 0 ? head.stdout.trim() : null;
}

const sha256 = bytes => createHash('sha256').update(bytes).digest('hex');

const rev = revision();
const repo = 'https://github.com/LinearBits/linear-memory-language';
export const source = rev ? `${repo}/tree/${rev}` : repo;

function completeDependencyNotices(file) {
  const text = readFileSync(file, 'utf8');
  const completed = text.split(/(?=^## )/m).map(section => {
    const heading = section.trim();
    if (!heading.startsWith('## ') || heading.includes('\n')) return section;
    if (heading !== '## @react-three/fiber - 9.8.2 (MIT)') {
      throw new Error(`Missing license text for ${heading.slice(3)}`);
    }
    const license = readFileSync(join(city, 'scripts/licenses/react-three-fiber-9.8.2.txt'), 'utf8');
    return `${heading}\n\n${license.trimEnd()}\n\n`;
  }).join('');
  if (completed !== text) writeFileSync(file, completed);
}

export function writeSiteNotices(destination) {
  const manifest = { siteRevision: rev, noticeRevision: rev, source, sha256: {} };
  if (inRepo && !readFileSync(join(root, 'NOTICE')).equals(readFileSync(join(city, 'NOTICE')))) {
    throw new Error('city/NOTICE must match the repository NOTICE');
  }
  for (const file of files) {
    const bytes = readFileSync(join(root, file));
    if (!bytes.length) throw new Error(`Empty notice: ${file}`);
    const target = join(destination, file);
    mkdirSync(dirname(target), { recursive: true });
    writeFileSync(target, bytes);
    manifest.sha256[file] = sha256(bytes);
  }
  for (const file of ['rooms-3d-LICENSE.txt', 'THIRD-PARTY-NOTICES.md']) {
    if (file === 'THIRD-PARTY-NOTICES.md') completeDependencyNotices(join(destination, file));
    const bytes = readFileSync(join(destination, file));
    if (!bytes.length) throw new Error(`Empty notice: ${file}`);
    manifest.additionalNotices ??= {};
    manifest.additionalNotices[file] = { sha256: sha256(bytes), generatorRevision: rev };
  }
  writeFileSync(join(destination, 'revision.txt'), `${rev ?? 'local'}\n`);
  writeFileSync(join(destination, 'notices.json'), JSON.stringify(manifest, null, 2) + '\n');
}
