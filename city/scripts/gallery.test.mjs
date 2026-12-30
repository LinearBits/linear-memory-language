import { test } from 'node:test';
import assert from 'node:assert/strict';
import { complexityRank, matchesRoom, searchRooms, updateGalleryUrl } from '../src/gallery.ts';
import { readMarkdownList } from '../src/markdownLists.ts';

const room = {
  id: 'minimum-window', title: 'Minimum Window',
  courseId: 'sliding-window', setting: 'Market',
  pattern: 'Two pointers', complexity: 'O(n)',
  scene: 'The vendor moves a basket', imageKeys: [],
};

test('course and normalized room keywords narrow the same result set', () => {
  assert.equal(matchesRoom(room, 'Sliding Window', ''), true);
  assert.equal(matchesRoom(room, 'TWO-POINTERS', 'sliding-window'), true);
  assert.equal(matchesRoom(room, 'basket', 'arrays'), false);
  assert.equal(matchesRoom(room, 'window pointers market', ''), true, 'words match in any order');
  assert.equal(matchesRoom(room, 'window heap', ''), false);
  assert.equal(matchesRoom(room, 'tree', 'sliding-window'), false);
  assert.equal(matchesRoom(room, '', 'sliding-window'), true);
});

test('complexities sort by growth, whatever way they are written', () => {
  const ordered = [
    'O(1) amortized', 'O(log n) per add', 'O(√n)', 'O(n) average (O(n²) worst)', 'O(n log k)',
    'O(m·n)', 'O(n² log n)', 'O(n³)', 'O(n · 5^(n/2))', 'O(n * n!)',
  ];
  assert.deepEqual([...ordered].reverse().sort((a, b) => complexityRank(a) - complexityRank(b)), ordered);
  assert.equal(complexityRank('O(1) add · O(p) count'), 0);
  assert.equal(complexityRank('O(V+E)'), complexityRank('O(n)'));
});

test('a numbered list keeps its numbers across blank lines and nested lists', () => {
  const lines = ['1. One', '   - Inside', '     more', '', '2. Two', '', 'After'];
  const { list, next } = readMarkdownList(lines, 0);
  assert.deepEqual(list, {
    ordered: true,
    start: 1,
    items: [
      { text: 'One', lists: [{ ordered: false, start: 1, items: [{ text: 'Inside more', lists: [] }] }] },
      { text: 'Two', lists: [] },
    ],
  });
  assert.equal(lines[next], '');
  assert.equal(readMarkdownList(['3. Third'], 0).list.start, 3);
});

test('inspection and clearing filters retain unrelated city navigation', () => {
  const url = new URL('https://example.org/?view=gallery&chamber=test#area');
  updateGalleryUrl(url, 'two pointers', 'sliding-window', room.id);
  assert.equal(url.searchParams.get('q'), 'two pointers');
  assert.equal(url.searchParams.get('course'), 'sliding-window');
  assert.equal(url.searchParams.get('problem'), room.id);
  updateGalleryUrl(url, '', '', null);
  assert.equal(url.href, 'https://example.org/?view=gallery&chamber=test#area');
});

test('matchesRoom caches normalized room haystacks per room object across keystrokes', () => {
  let patternReads = 0;
  const tracked = {
    id: 'two-sum',
    title: 'Two Sum',
    courseId: 'arrays',
    setting: 'Market',
    get pattern() {
      patternReads += 1;
      return 'Hash complement lookup';
    },
    complexity: 'O(n)',
    scene: 'Two weights balance',
    imageKeys: [],
  };
  for (const q of ['h', 'ha', 'hash', 'complement', 'missing']) {
    matchesRoom(tracked, q, '');
  }
  assert.equal(patternReads, 1);
  assert.equal(matchesRoom(tracked, 'complement', 'arrays'), true);
});

test('searchRooms uses Orama typo fallback while respecting course filter', () => {
  const catalog = [
    room,
    {
      id: 'coin-change',
      title: 'Coin Change',
      courseId: 'dynamic-programming',
      setting: 'Vault',
      pattern: 'Bottom-up tabulation',
      complexity: 'O(n * amount)',
      scene: 'Coins stack in shelves',
      imageKeys: [],
    },
  ];
  assert.deepEqual(
    searchRooms(catalog, 'minmum windw', '').map((r) => r.id),
    ['minimum-window'],
  );
  assert.deepEqual(
    searchRooms(catalog, 'minmum windw', 'dynamic-programming').map((r) => r.id),
    [],
  );
  assert.deepEqual(
    searchRooms(catalog, 'tabultion', 'dynamic-programming').map((r) => r.id),
    ['coin-change'],
  );
});
