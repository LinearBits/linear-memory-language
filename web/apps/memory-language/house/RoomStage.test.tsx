/**
 * @vitest-environment happy-dom
 */
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { MemoryRoomSceneProvider } from '../rooms/house';
import type { MemoryRoomSceneSpec } from '../rooms';
import { sceneBookMemoryRoomsFor } from '@/content/memoryRooms/sceneBookMemoryRoomVariants';
import type { MemoryRoomDoor } from '@/surfaces/learning/learn/memory-rooms/useMemoryRoomWalk';
import type { MemoryRoomView } from './useMemoryRoomView';
import { RoomStage } from './RoomStage';

const door = {
  itemId: 'two-sum',
  pluginId: 'two-sum',
  title: 'Two Sum',
  difficulty: 'Easy',
  courseId: 'c',
  courseTitle: 'Course',
  topicId: 't',
  topicTitle: 'Topic',
  ordinal: 1,
} as unknown as MemoryRoomDoor;

function sceneWith(hotspots: MemoryRoomSceneSpec['hotspots']): MemoryRoomSceneSpec {
  return {
    key: 'two-sum',
    assetPath: 'rooms/two-sum.webp',
    title: 'Two Sum',
    roomName: 'The Ledger Room',
    kindLabel: 'Problem room',
    encoding: 'one pass, complement ledger',
    grammar: 'v2.0',
    verification: 'catalog',
    status: 'needs-review',
    plateAlignment: 'legacy',
    characters: [],
    facts: [],
    hotspots,
  };
}

function viewWith(scene: MemoryRoomSceneSpec): MemoryRoomView {
  return {
    door,
    rooms: [],
    room: null,
    roomIndex: 0,
    scene,
    payload: null,
    payloadLoading: false,
    payloadError: null,
  };
}

const dot = (placement: 'measured' | 'derived' | 'authored', id: string) => ({
  id,
  label: id,
  x: 50,
  y: 50,
  detail: 'd',
  placement,
});

function renderStage(scene: MemoryRoomSceneSpec) {
  return render(
    <MemoryRoomSceneProvider spec={scene}>
      <RoomStage view={viewWith(scene)} />
    </MemoryRoomSceneProvider>,
  );
}

describe('RoomStage honesty badge', () => {
  it('shows the apparatus plaque and method brief on a promoted room', () => {
    const scene = sceneWith([]);
    const room = sceneBookMemoryRoomsFor(
      ['prep-trees-lowest-common-ancestor-of-a-binary-tree'],
      'Lowest Common Ancestor of a Binary Tree',
      'published',
    )[0]!;
    render(
      <MemoryRoomSceneProvider spec={scene}>
        <RoomStage view={{ ...viewWith(scene), room, rooms: [room] }} />
      </MemoryRoomSceneProvider>,
    );
    expect(screen.getByText('return cords')).toBeTruthy();
    expect(screen.getByText('recursive return')).toBeTruthy();
    expect(document.querySelector('.mroom-stage--photo-label')).toBeTruthy();
  });

  it('upgrades a legacy plate whose dots were all read off it to the measured claim', () => {
    renderStage(sceneWith([dot('measured', 'a'), dot('measured', 'b')]));
    const badge = screen.getByRole('button', { name: /Mapped to this painting/ });
    expect(badge.getAttribute('data-alignment')).toBe('measured');
  });

  it('keeps the approximate claim while any dot still sits on a grammar zone', () => {
    renderStage(sceneWith([dot('measured', 'a'), dot('derived', 'b')]));
    const badge = screen.getByRole('button', { name: /Dots approximate/ });
    expect(badge.getAttribute('data-alignment')).toBe('legacy');
  });
});
