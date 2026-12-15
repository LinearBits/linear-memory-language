/** @vitest-environment happy-dom */
import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { arraysDepthRooms } from '@/surfaces/learning/learn/memory-room/localArraysDepthRooms';
import {
  localArraysSecondSolutionDepthRoom,
  withAuthorBeastDepthScene,
} from '@/surfaces/learning/learn/memory-room/localAuthorBeastDepthRooms';
import { ARRAYS_SECOND_SOLUTION_SEEDS } from '@/surfaces/learning/learn/memory-room/localArraysSecondSolutionSeeds';
import { withSceneBookMemoryRoom } from '@/surfaces/learning/learn/memory-room/localSceneBookMemoryRooms';
import { MemoryRoomPhotoStage } from './MemoryRoomPhotoStage';
import { MemoryRoomSceneExplorer } from './MemoryRoomSceneExplorer';
import { MemoryRoomSceneProvider } from './MemoryRoomSceneProvider';
import { buildMemoryRoomSceneSpec } from '@/surfaces/learning/learn/memory-room/decoder/roomDecodeRegistry';
import type { MemoryRoomSceneSpec } from '@/surfaces/learning/learn/memory-room/decoder/types';

const itemId = 'prep-arrays-jump-game';

function draftScene(kind: 'primary' | 'alternate'): MemoryRoomSceneSpec {
  vi.stubEnv('DEV', true);
  const room =
    kind === 'primary' ? arraysDepthRooms[itemId]! : localArraysSecondSolutionDepthRoom(itemId)!;
  const filename = room.imagePath.split('/').at(-1)!;
  const base = buildMemoryRoomSceneSpec({
    key: `${itemId}:memory-room-drafts/${filename}`,
    assetPath: `memory-room-drafts/${filename}`,
    title: 'Jump Game',
    roomName: 'Jump Game',
    kindLabel: 'Problem room',
    encoding: room.turn,
  });
  return withAuthorBeastDepthScene(base, itemId, room.roomId);
}

function renderScene(scene: MemoryRoomSceneSpec) {
  return render(
    <MemoryRoomSceneProvider spec={scene}>
      <MemoryRoomPhotoStage label="Jump Game plate" presentation="expanded">
        <img alt="Jump Game plate" src="/jump-game.png" />
      </MemoryRoomPhotoStage>
      <MemoryRoomSceneExplorer />
    </MemoryRoomSceneProvider>,
  );
}

afterEach(() => {
  cleanup();
  vi.unstubAllEnvs();
});

describe('Arrays plate review gating', () => {
  it('shows published Scene Book clues in DEV and outside DEV', () => {
    vi.stubEnv('DEV', true);
    const base = buildMemoryRoomSceneSpec({
      key: 'frequency-counts-core:scene-book-memory-frequency-counts-single-pass',
      assetPath: 'assets/scene-book/frequency-counts-single-pass.webp',
      title: 'Build a Frequency Table',
      roomName: 'Build a Frequency Table',
      kindLabel: 'Problem room',
      encoding: 'Count each key once per tile.',
    });
    const scene = withSceneBookMemoryRoom(
      base,
      'frequency-counts-core',
      'scene-book-memory-frequency-counts-single-pass',
    );
    const inDev = renderScene(scene);
    expect(inDev.container.querySelectorAll('.memory-room-photo-stage__hotspot')).toHaveLength(3);
    inDev.unmount();

    vi.stubEnv('DEV', false);
    const outsideDev = renderScene(scene);
    expect(outsideDev.container.querySelectorAll('.memory-room-photo-stage__hotspot')).toHaveLength(
      3,
    );
  });

  it.each(['primary', 'alternate'] as const)('shows published %s cues in DEV', (kind) => {
    const scene = draftScene(kind);
    expect(scene.status).toBe('verified');
    expect(scene.plateAlignment).toBe('aligned');
    expect(scene.hotspots.length).toBeGreaterThan(0);

    const { container } = renderScene(scene);
    expect(container.querySelectorAll('.memory-room-photo-stage__hotspot')).toHaveLength(
      scene.hotspots.length,
    );
    expect(screen.queryByText('Scene clues not authored for this plate yet')).toBeNull();
    expect(screen.queryByText('Needs photo review')).toBeNull();
  });

  it.each(['primary', 'alternate'] as const)('shows published %s cues outside DEV', (kind) => {
    const scene = draftScene(kind);
    vi.stubEnv('DEV', false);

    const { container } = renderScene(scene);
    expect(container.querySelectorAll('.memory-room-photo-stage__hotspot')).toHaveLength(
      scene.hotspots.length,
    );
    expect(screen.queryByText('Scene clues not authored for this plate yet')).toBeNull();
  });

  it.each(['primary', 'alternate'] as const)(
    'keeps unreviewed %s cues hidden outside DEV',
    (kind) => {
      const room = (
        kind === 'primary' ? arraysDepthRooms[itemId]! : ARRAYS_SECOND_SOLUTION_SEEDS[itemId]!
      ) as { plateReviewed?: boolean };
      const previous = room.plateReviewed;
      try {
        room.plateReviewed = false;
        const scene = draftScene(kind);
        expect(scene.status).toBe('needs-review');
        vi.stubEnv('DEV', false);

        const { container } = renderScene(scene);
        expect(container.querySelectorAll('.memory-room-photo-stage__hotspot')).toHaveLength(0);
        expect(screen.getByText('Scene clues not authored for this plate yet')).toBeTruthy();
      } finally {
        if (previous === undefined) delete room.plateReviewed;
        else room.plateReviewed = previous;
      }
    },
  );
});
