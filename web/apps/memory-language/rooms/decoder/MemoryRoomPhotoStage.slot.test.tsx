/** @vitest-environment happy-dom */
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { MemoryRoomPhotoStage } from './MemoryRoomPhotoStage';
import { binarySearchRoomIds, hasBinarySearchTray } from './MemoryRoomBinarySearchTray';
import { MemoryRoomSceneProvider, useMemoryRoomScene } from './MemoryRoomSceneProvider';
import type { MemoryRoomSceneSpec } from '@/surfaces/learning/learn/memory-room/decoder/types';

const scene = {
  key: 'n-queens:primary',
  assetPath: 'memory-scenes/problems/backtracking/n-queens.webp',
  grammar: 'v2.0',
  verification: 'authored',
  status: 'verified',
  title: 'N-Queens',
  roomName: 'The Pruning Conservatory',
  kindLabel: 'Problem room',
  encoding: 'Ness places queens and cuts unsafe branches.',
  characters: [
    {
      id: 'ness',
      role: 'anchor',
      mode: 'detective',
      action: 'places a queen and closes every unsafe route',
    },
  ],
  facts: [
    { id: 'setting', slot: 'setting', label: 'Room', value: 'The Pruning Conservatory' },
    { id: 'anchor', slot: 'anchor', label: 'Anchor', value: 'Ness closes unsafe routes' },
    { id: 'climb', slot: 'climb', label: 'Climb', value: 'Stairs splitting at every landing' },
  ],
  hotspots: [
    {
      id: 'ness-anchor',
      label: 'Ness, the anchor',
      x: 44,
      y: 52,
      factId: 'anchor',
      characterId: 'ness',
      detail: 'She places one queen and closes every unsafe route.',
    },
    {
      id: 'stairs',
      label: 'The split stair',
      x: 80,
      y: 30,
      factId: 'climb',
      detail: 'Every landing splits in two.',
      placement: 'derived',
    },
    { id: 'lamp', label: 'A lamp', x: 12, y: 20, detail: 'A lamp — Nothing the sentence names.' },
    {
      id: 'stray',
      label: 'A stray dot',
      x: 60,
      y: 70,
      factId: 'not-a-fact',
      detail: 'Points at a fact the spec no longer has.',
    },
  ],
} satisfies MemoryRoomSceneSpec;

afterEach(cleanup);

describe('MemoryRoomPhotoStage slot marks', () => {
  it('maps the exact binary-search catalog IDs without matching neighboring rooms', () => {
    expect(binarySearchRoomIds).toHaveLength(19);
    for (const id of binarySearchRoomIds) {
      expect(hasBinarySearchTray(`${id}:published-asset`)).toBe(true);
    }
    expect(hasBinarySearchTray('two-sum-sorted:published-asset')).toBe(false);
    expect(hasBinarySearchTray('binary-search-like:published-asset')).toBe(false);
    expect(hasBinarySearchTray('binary-search')).toBe(false);
  });

  it('shows physical cold and hot jars over the binary room but seals them with the recall image', () => {
    const binaryScene: MemoryRoomSceneSpec = {
      ...scene,
      key: 'binary-search:published-asset',
    };
    function RecallToggle() {
      const { setMode } = useMemoryRoomScene();
      return (
        <button tabIndex={0} type="button" onClick={() => setMode('recall')}>
          Recall
        </button>
      );
    }
    render(
      <MemoryRoomSceneProvider spec={binaryScene}>
        <RecallToggle />
        <MemoryRoomPhotoStage label="Binary Search plate" presentation="expanded">
          <img alt="" src="/binary-search.webp" />
        </MemoryRoomPhotoStage>
      </MemoryRoomSceneProvider>,
    );
    expect(screen.getByRole('img', { name: /frosted cold jars.*steaming hot jars/i })).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: 'Recall' }));
    expect(screen.queryByRole('img', { name: /frosted cold jars.*steaming hot jars/i })).toBeNull();
  });

  it('tags each hotspot with the slot of the fact it stands for, and only those', () => {
    const { container } = render(
      <MemoryRoomSceneProvider spec={scene}>
        <MemoryRoomPhotoStage label="N-Queens plate" presentation="expanded">
          <img alt="" src="/n-queens.webp" />
        </MemoryRoomPhotoStage>
      </MemoryRoomSceneProvider>,
    );
    const slotOf = (id: string) =>
      container
        .querySelector(`.memory-room-photo-stage__hotspot[id$="${id}"]`)
        ?.getAttribute('data-mroom-slot');

    expect(container.querySelectorAll('.memory-room-photo-stage__hotspot')).toHaveLength(4);
    expect(slotOf('ness-anchor')).toBe('anchor');
    expect(slotOf('stairs')).toBe('climb');
    expect(slotOf('lamp')).toBeNull();
    expect(slotOf('stray')).toBeNull();
    expect(
      container
        .querySelector('.memory-room-photo-stage__hotspot[id$="stairs"]')
        ?.getAttribute('aria-label'),
    ).toBe('The split stair. Every landing splits in two. Position approximate.');
    expect(
      container
        .querySelector('.memory-room-photo-stage__hotspot[id$="ness-anchor"]')
        ?.getAttribute('aria-label'),
    ).toBe('Ness, the anchor. She places one queen and closes every unsafe route.');
    expect(
      container
        .querySelector('.memory-room-photo-stage__hotspot[id$="lamp"]')
        ?.getAttribute('aria-label'),
    ).toBe('A lamp — Nothing the sentence names.');
  });

  it('lights only the dot being pointed at when one person performs two cues', () => {
    const shared: MemoryRoomSceneSpec = {
      ...scene,
      hotspots: [
        scene.hotspots[0]!,
        {
          id: 'ness-support',
          label: 'Ness, supporting',
          x: 30,
          y: 40,
          factId: 'setting',
          characterId: 'ness',
          detail: 'She is also standing by the door.',
        },
      ],
    };
    function PointAtAnchor() {
      const { previewFocus } = useMemoryRoomScene();
      return (
        <button
          tabIndex={0}
          type="button"
          onClick={() =>
            previewFocus({ hotspotId: 'ness-anchor', characterId: 'ness', factId: 'anchor' })
          }
        >
          Point at the anchor
        </button>
      );
    }
    const { container } = render(
      <MemoryRoomSceneProvider spec={shared}>
        <PointAtAnchor />
        <MemoryRoomPhotoStage label="N-Queens plate" presentation="expanded">
          <img alt="" src="/n-queens.webp" />
        </MemoryRoomPhotoStage>
      </MemoryRoomSceneProvider>,
    );
    fireEvent.click(screen.getByRole('button', { name: 'Point at the anchor' }));
    const active = [...container.querySelectorAll('.memory-room-photo-stage__hotspot')].filter(
      (hotspot) => hotspot.getAttribute('data-active') === 'true',
    );
    expect(active).toHaveLength(1);
    expect(active[0]?.id.endsWith('ness-anchor')).toBe(true);
  });
});
