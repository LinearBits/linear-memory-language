import { test } from 'node:test';
import assert from 'node:assert/strict';
import { matchesRoom, updateGalleryUrl } from '../src/gallery.ts';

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
  assert.equal(matchesRoom(room, 'tree', 'sliding-window'), false);
  assert.equal(matchesRoom(room, '', 'sliding-window'), true);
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
