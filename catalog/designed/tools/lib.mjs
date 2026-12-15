// Shared helpers for the Designed-Asset workstation tools (plain Node, no deps).
import { readFileSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

export const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
export const PATHS = {
  grammar: join(ROOT, 'memory-language', 'grammar.json'),
  assetIndex: join(ROOT, 'assets', 'asset-index.json'),
  problems: join(ROOT, 'problems', 'problems.json'),
  rooms: join(ROOT, 'problems', 'rooms.json'),
  pendingRooms: join(ROOT, 'problems', 'pending-room-revisions.json'),
  problemsDir: join(ROOT, 'problems'),
  assetsDir: join(ROOT, 'assets'),
};

export const readJson = (p) => JSON.parse(readFileSync(p, 'utf8'));
export const loadGrammar = () => readJson(PATHS.grammar);
export const loadAssetIndex = () => readJson(PATHS.assetIndex);
export const loadProblems = () => readJson(PATHS.problems);
export const loadRooms = () => (existsSync(PATHS.rooms) ? readJson(PATHS.rooms) : []);
// Reviewed room revisions held back from publication until their public release.
export const loadPendingRoomRevisions = () =>
  existsSync(PATHS.pendingRooms) ? readJson(PATHS.pendingRooms) : { schemaVersion: 1, rooms: {} };

export function stripMd(text) {
  return String(text ?? '')
    .replace(/`([^`]*)`/g, '$1')
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/(^|[\s(])_([^_]+)_(?=[\s).,;:!?]|$)/g, '$1$2')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/\\([*_|`])/g, '$1')
    .trim();
}

export const section = (grammar, id) => grammar.sections.find((s) => s.id === id);
export const tablesOf = (sec) => (sec?.blocks ?? []).filter((b) => b.kind === 'table');

/** §3.6 paste blocks: owners/humans (list items "**NAME:** …") and beacons (table id → block). */
export function pasteBlocks(grammar) {
  const sec = section(grammar, '3-6');
  const characters = new Map();
  const beacons = new Map();
  for (const block of sec?.blocks ?? []) {
    if (block.kind === 'list') {
      for (const item of block.items) {
        const m = /^\*\*([^*]+):\*\*\s*(.*)$/s.exec(item.text);
        if (m) characters.set(m[1].toLowerCase().replace(/[^a-z]/g, ''), stripMd(m[2]));
      }
    }
    if (block.kind === 'table' && /id/i.test(block.header[0] ?? '')) {
      for (const row of block.rows) beacons.set(stripMd(row[0]), stripMd(row[1]));
    }
  }
  return { characters, beacons };
}

export const CHARACTER_NAMES = {
  badger: 'BADGER',
  gigabyte: 'GIGABYTE',
  buffer: 'BUFFER',
  'mr-null': 'MR. NULL',
  null: 'MR. NULL',
  'prof-quest': 'PROF. QUEST',
  quest: 'PROF. QUEST',
  h: 'H',
  ness: 'NESS',
  tya: 'TYA',
  leo: 'LEO',
  ben: 'BEN',
  link: 'LINK',
  bruno: 'BRUNO',
  dex: 'DEX',
  destiny: 'DESTINY',
};
export const OWNER_IDS = new Set(['badger', 'gigabyte', 'buffer']);
export const HUMAN_IDS = new Set(['prof-quest', 'h', 'ness', 'tya', 'leo', 'ben', 'link', 'bruno', 'dex']);

export function characterPaste(grammar, key) {
  const { characters } = pasteBlocks(grammar);
  const name = CHARACTER_NAMES[key] ?? key;
  return characters.get(name.toLowerCase().replace(/[^a-z]/g, '')) ?? '';
}

/** §7a climb rows: "O(n)" → description. */
export function climbRows(grammar) {
  const t = tablesOf(section(grammar, '7a'))[0];
  const map = new Map();
  for (const row of t?.rows ?? []) map.set(stripMd(row[0]).replace(/\s+/g, ' '), stripMd(row[1]));
  return map;
}

export const STYLE_BLOCK = (() => {
  const sec = section(loadGrammar(), '12');
  const code = sec?.blocks.find((b) => b.kind === 'code');
  const m = code ? /\[STYLE\][\s\S]*?(?=\n\n\[SETTING\])/.exec(code.text) : null;
  return m ? m[0] : '[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — chibi "Big O City" character canon, realistic human-scale interior, single primary light source, eye-level camera from the doorway, 16:9. No captions, signage, or readable text.';
})();

export const RUG_BY_DIFFICULTY = {
  Easy: { color: 'green', stripes: 1, tint: 'soft green' },
  Medium: { color: 'amber', stripes: 2, tint: 'warm amber' },
  Hard: { color: 'red', stripes: 3, tint: 'deep red' },
};

export function climbKey(complexity) {
  const c = String(complexity ?? '').replace(/\s+/g, '').toLowerCase();
  if (!c) return 'O(n)';
  if (/^o\(1\)$/.test(c)) return 'O(1)';
  if (/logn\)$/.test(c) && !/n\*?logn|nlogn/.test(c)) return 'O(log n)';
  if (/nlogn|n\*logn|eloge|elogv|nlogk|mlogn|nlogm|klogn|nlog/.test(c)) return 'O(n log n)';
  if (/n!|factorial/.test(c)) return 'O(n!)';
  if (/2\^n|2ⁿ|\^n|k\^n|n\*2/.test(c)) return 'O(2ⁿ)';
  if (/n\^2|n²|n·m|m·n|n\*m|m\*n|nm|v\*e|v·e|n\^3|rows\*cols|r\*c|w\*h/.test(c)) return 'O(n²)';
  return 'O(n)';
}

/** A performer field may name a co-anchor pair: "leo, bruno" (§4 co-anchors). */
export function performers(value) {
  return String(value ?? '')
    .split(/\s*[,+]\s*/)
    .map((v) => v.trim())
    .filter(Boolean);
}

/**
 * An anchor is one of three legal shapes (§4):
 *  - owner   — a non-human owner anchors
 *  - beacon  — a beacon anchors (performed by 1–2 humans, or furniture)
 *  - modifier — a modifier anchors because it IS the whole solution (a pure sort,
 *    a pure accumulation), performed like a beacon by any human (§3.3).
 */
export function anchorKind(anchor) {
  if (!anchor) return 'none';
  if (anchor.owner) return 'owner';
  if (anchor.beacon) return 'beacon';
  if (anchor.performer) return 'modifier';
  return 'none';
}
