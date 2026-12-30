/** @vitest-environment happy-dom */
import { createElement } from 'react';
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import type { ProblemMemoryRoom } from '@/lib/memory/problemMemoryRoom';
import { sceneBookMemoryRoomsFor } from '@/content/memoryRooms/sceneBookMemoryRoomVariants';
import { memoryRoomChoiceLabel } from './memoryRoomSolutionLabels';
import { MemoryRoomPager } from './MemoryRoomPager';

const state = vi.hoisted(() => ({ step: vi.fn(), mode: 'study' as 'study' | 'recall' }));
const rooms: ProblemMemoryRoom[] = [
  {
    id: 'problem',
    kind: 'problem',
    sceneId: 'problem',
    name: '3Sum',
    variant: null,
    blurb: '',
    imageLogicalPath: 'first',
    imageAssetKey: 'first',
    imageWidth: 1536,
    imageHeight: 1024,
    imageUrl: '/first.png',
    gifUrl: null,
    videoUrl: null,
  },
  {
    id: 'hash-set',
    kind: 'problem',
    sceneId: 'problem',
    name: '3Sum',
    variant: '2nd Solution · Pair complement hash set · Sorting Depth',
    approachId: 'pair-complement-hash-set',
    blurb: '',
    imageLogicalPath: 'second',
    imageAssetKey: 'second',
    imageWidth: 1536,
    imageHeight: 1024,
    imageUrl: '/second.png',
    gifUrl: null,
    videoUrl: null,
  },
];

vi.mock('./decoder/MemoryRoomSceneProvider', () => ({
  useMemoryRoomSceneMeta: () => ({ mode: state.mode }),
}));

vi.mock('./study', () => ({
  useMemoryRoomStudy: () => ({
    subject: { itemId: 'prep-sorting-3sum', title: '3Sum' },
    rooms,
    roomIndex: 0,
    onStepRoom: state.step,
    immersive: false,
  }),
}));

describe('MemoryRoomPager', () => {
  afterEach(() => {
    cleanup();
    state.step.mockClear();
  });

  it('names each painting and jumps straight to the second method', () => {
    render(createElement(MemoryRoomPager));
    const list = screen.getByRole('navigation', { name: 'Choose memory room solution' });
    const first = within(list).getByRole('button', {
      name: '1. Solution 1 · Sorting and two pointers',
    });
    const second = within(list).getByRole('button', {
      name: '2. Solution 2 · Pair complement hash set',
    });
    expect(first.getAttribute('aria-current')).toBe('true');
    expect(second.getAttribute('aria-current')).toBeNull();

    // The current painting is already on the plate: choosing it again is a no-op.
    fireEvent.click(first);
    expect(state.step).not.toHaveBeenCalled();
    fireEvent.click(second);
    expect(state.step).toHaveBeenCalledWith(1);
  });

  it('shows numbers only while recall covers the plate', () => {
    state.mode = 'recall';
    try {
      render(createElement(MemoryRoomPager));
      const list = screen.getByRole('navigation', { name: 'Choose memory room solution' });
      expect(within(list).getByRole('button', { name: '1. Painting 1' })).toBeTruthy();
      expect(within(list).getByRole('button', { name: '2. Painting 2' })).toBeTruthy();
      // Neither the art nor the method names: both are what recall asks for.
      expect(list.querySelector('img')).toBeNull();
      expect(list.textContent).not.toMatch(/two pointers|hash set/i);
    } finally {
      state.mode = 'study';
    }
  });

  it('moves between paintings with vertical arrows and jumps to either end', () => {
    render(createElement(MemoryRoomPager));
    const [first, second] = screen.getAllByRole('button');
    expect(first?.tabIndex).toBe(0);
    expect(second?.tabIndex).toBe(-1);
    fireEvent.keyDown(first!, { key: 'ArrowUp' });
    expect(document.activeElement).toBe(second);
    expect(state.step).toHaveBeenCalledWith(1);
    fireEvent.keyDown(second!, { key: 'Home' });
    expect(document.activeElement).toBe(first);
    fireEvent.keyDown(first!, { key: 'End' });
    expect(document.activeElement).toBe(second);
    fireEvent.keyDown(second!, { key: 'ArrowDown' });
    expect(document.activeElement).toBe(first);
  });

  it('distinguishes the two Two Sum methods and multi-solution array methods', () => {
    expect(memoryRoomChoiceLabel('prep-arrays-two-sum', rooms[0]!)).toBe('Solution 1 · Hash map');
    expect(
      memoryRoomChoiceLabel('prep-arrays-two-sum', {
        ...rooms[1]!,
        approachId: 'brute-force-pairs',
      }),
    ).toBe('Solution 2 · Brute-force pairs');
    expect(memoryRoomChoiceLabel('two-sum-sorted', rooms[0]!)).toBe('Solution 1 · Two pointers');
    expect(
      memoryRoomChoiceLabel('two-sum-sorted', {
        ...rooms[1]!,
        approachId: 'per-index-complement-search',
      }),
    ).toBe('Solution 2 · Binary search per index');
    expect(
      memoryRoomChoiceLabel('selection-sort', {
        ...rooms[0]!,
        variant: '1st Solution · Arrays Depth',
      }),
    ).toBe('Solution 1 · Minimum-first selection · Arrays Depth');
    expect(
      memoryRoomChoiceLabel('selection-sort', {
        ...rooms[1]!,
        approachId: 'bidirectional-min-max-selection',
      }),
    ).toBe('Solution 2 · Bidirectional min-max selection');
    expect(
      memoryRoomChoiceLabel('prep-arrays-rotate-array', {
        ...rooms[1]!,
        approachId: 'extra-buffer-copy',
      }),
    ).toBe('Solution 2 · Extra buffer rotation');
    expect(
      memoryRoomChoiceLabel('prep-arrays-reverse-array', {
        ...rooms[1]!,
        approachId: 'extra-buffer-copy',
      }),
    ).toBe('Solution 2 · Extra buffer copy');
  });

  it('names both solutions on every linked Two Sum family room set', () => {
    for (const [itemId, label] of [
      ['prep-trees-lowest-common-ancestor-of-a-binary-tree', 'Lowest Common Ancestor'],
      ['prep-strings-find-first-unique-character', 'First Unique Character'],
    ] as const) {
      const published = sceneBookMemoryRoomsFor([itemId], label, 'published');
      const labels = published.map((room) => memoryRoomChoiceLabel(itemId, room));
      expect(labels[0], itemId).toMatch(/^Solution 1 · /);
      expect(
        labels.filter((text) => text.startsWith('Solution 2 · ')),
        itemId,
      ).toHaveLength(1);
      expect(
        labels.every((text) => text.startsWith('Solution ')),
        itemId,
      ).toBe(true);
    }
  });
});
