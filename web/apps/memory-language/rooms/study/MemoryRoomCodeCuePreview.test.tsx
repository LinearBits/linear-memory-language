/** @vitest-environment happy-dom */
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import type { ProblemMemoryRoom } from '@/lib/memory/problemMemoryRoom';
import type { MemoryRoomSceneSpec } from '@/surfaces/learning/learn/memory-room/decoder/types';
import { MemoryRoomStudyCode } from './MemoryRoomStudyCode';
import { MemoryRoomStudyPlate } from './MemoryRoomStudyPlate';
import { MemoryRoomStudyProvider } from './MemoryRoomStudyProvider';
import { roomCodeCuesFor } from '@/surfaces/learning/learn/memory-room/study/roomCodeCues';

const source = `package main
func twoSum(numbers []int, target int) []int {
  lo, hi := 0, len(numbers)-1
  for lo < hi {
    sum := numbers[lo] + numbers[hi]
    switch {
    case sum == target:
      return []int{lo + 1, hi + 1}
    case sum < target:
      lo++
    default:
      hi--
    }
  }
  return nil
}`;

vi.mock('@/surfaces/learning/learn/premium/CatalogItemGate', async (importOriginal) => {
  const actual =
    await importOriginal<typeof import('@/surfaces/learning/learn/premium/CatalogItemGate')>();
  return { ...actual, useCatalogItemAccess: () => ({ state: 'locked', reason: 'plan' }) };
});
vi.mock(
  '@/surfaces/learning/learn/memory-room/study/memoryRoomSolutions',
  async (importOriginal) => {
    const actual =
      await importOriginal<
        typeof import('@/surfaces/learning/learn/memory-room/study/memoryRoomSolutions')
      >();
    return {
      ...actual,
      useMemoryRoomSolution: (subject: { itemId: string } | null) => ({
        solution: subject
          ? {
              itemId: subject.itemId,
              variants: [{ lang: 'go', text: source }],
              unavailable: false,
              unreachable: false,
            }
          : null,
        retry: () => {},
      }),
    };
  },
);
vi.mock('@/components/code/HighlightedCode', () => ({
  HighlightedCode: ({ code }: { code: string }) => (
    <pre>
      {code.split('\n').map((line, index) => (
        <span key={index} className="piece-code-line">
          {line}
        </span>
      ))}
    </pre>
  ),
}));
vi.mock('@/styles/ensureThemeCss', () => ({
  ensureThemeShellCssLoaded: () => Promise.resolve(),
}));

const room = {
  id: 'problem-alternate-visual-cue-edit-1',
  kind: 'problem',
  sceneId: 'problem',
  name: 'Two sum II (sorted)',
  variant: 'Alternate Visual Cue Edit 1',
  blurb: 'sum too big, right steps in',
  imageLogicalPath: 'memory-scenes/problems/arrays/two-sum-sorted.webp',
  imageAssetKey: 'two-sum-sorted-v1',
  imageWidth: 1536,
  imageHeight: 1024,
  imageUrl: '/main-room.webp',
  gifUrl: null,
  videoUrl: null,
} satisfies ProblemMemoryRoom;

const scene = {
  key: 'two-sum-sorted:primary',
  assetPath: room.imageLogicalPath,
  grammar: 'v2.0',
  verification: 'authored',
  status: 'verified',
  title: 'Two sum II (sorted)',
  roomName: room.name,
  kindLabel: 'Problem room',
  encoding: room.blurb,
  characters: [],
  facts: [],
  hotspots: [],
} satisfies MemoryRoomSceneSpec;

function Harness({ selectedRoom = room }: { selectedRoom?: ProblemMemoryRoom }) {
  return (
    <MemoryRoomStudyProvider
      subject={{ itemId: 'two-sum-sorted', title: 'Two sum II (sorted)' }}
      rooms={[selectedRoom]}
      room={selectedRoom}
      roomIndex={0}
      scene={scene}
    >
      <MemoryRoomStudyPlate caption="pin" />
      <MemoryRoomStudyCode />
    </MemoryRoomStudyProvider>
  );
}

afterEach(cleanup);

describe('Memory House code cue preview', () => {
  it('shows the matching cue in the main plate while its code line is hovered, then restores the room', () => {
    render(<Harness />);
    const code = screen.getByRole('group', { name: /reference solution, scrollable/i });
    const start = screen.getByText('lo, hi := 0, len(numbers)-1');
    fireEvent.pointerOver(start);
    expect(screen.getByText('Code cue 1 / 7')).toBeTruthy();
    expect(
      screen.getByRole('img', { name: 'Opposing jaws · two pointers memory scene' }),
    ).toBeTruthy();

    fireEvent.pointerOver(screen.getByText('for lo < hi {'));
    expect(screen.getByText('Code cue 2 / 7')).toBeTruthy();
    expect(screen.getByRole('img', { name: 'Uncrossed jaws · loop memory scene' })).toBeTruthy();

    fireEvent.pointerLeave(code);
    expect(screen.queryByText('Code cue 2 / 7')).toBeNull();
    expect(
      screen.getByRole('img', { name: /memory room for Two sum II \(sorted\)/i }),
    ).toBeTruthy();

    fireEvent.focus(start);
    expect(screen.getByText('Code cue 1 / 7')).toBeTruthy();
    fireEvent.blur(start);
    expect(screen.queryByText('Code cue 1 / 7')).toBeNull();
  });

  it('keeps a different painting from inheriting this room’s cues', () => {
    const otherRoom = { ...room, id: 'another-two-sum-painting' };
    expect(roomCodeCuesFor('two-sum-sorted', otherRoom.id, source).size).toBe(0);
    const view = render(<Harness />);
    fireEvent.pointerOver(screen.getByText('lo, hi := 0, len(numbers)-1'));
    expect(screen.getByText('Code cue 1 / 7')).toBeTruthy();

    view.rerender(<Harness selectedRoom={otherRoom} />);
    expect(screen.queryByText('Code cue 1 / 7')).toBeNull();
    expect(
      screen.getByRole('img', { name: /memory room for Two sum II \(sorted\)/i }),
    ).toBeTruthy();

    view.rerender(<Harness />);
    expect(screen.queryByText('Code cue 1 / 7')).toBeNull();
  });
});
