/** @vitest-environment happy-dom */
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { afterEach, beforeAll, describe, expect, it, vi } from 'vitest';
import { MEMORY_ROOM_LEXICON } from '@/content/_generated/memoryRoomLexicon';
import { loadMemoryRoomSpec } from '@/content/memoryRoomSpecs';
import { memoryRoomSceneSpecFromRoomSpec } from '@/surfaces/learning/learn/memory-room/decoder/specDecode';
import type { MemoryRoomSceneSpec } from '@/surfaces/learning/learn/memory-room/decoder/types';
import type { ProblemMemoryRoom } from '@/surfaces/learning/learn/memory-room/problemMemoryRooms';
import { MemoryRoomStudyPlate } from './MemoryRoomStudyPlate';
import { MemoryRoomStudyProvider } from './MemoryRoomStudyProvider';

vi.mock('@/styles/ensureThemeCss', () => ({
  ensureThemeShellCssLoaded: () => Promise.resolve(),
}));

vi.mock('@/platform/api/contentApi', () => ({
  pullContentProblem: () => Promise.resolve(null),
}));

const ROOM_ID = 'two-sum-sorted';

const ROOM: ProblemMemoryRoom = {
  id: ROOM_ID,
  kind: 'problem',
  sceneId: 'problem',
  name: 'The Pantry Run',
  variant: null,
  blurb: 'Two arms walk in.',
  imageLogicalPath: `memory-scenes/problems/${ROOM_ID}.webp`,
  imageAssetKey: `${ROOM_ID}-v1`,
  imageWidth: 1536,
  imageHeight: 1024,
  imageUrl: `/${ROOM_ID}.webp`,
  gifUrl: null,
  videoUrl: null,
};

let scene: MemoryRoomSceneSpec;

beforeAll(async () => {
  const spec = (await loadMemoryRoomSpec(ROOM_ID))!;
  scene = memoryRoomSceneSpecFromRoomSpec(
    spec,
    {
      key: `${ROOM_ID}:primary`,
      assetPath: ROOM.imageLogicalPath,
      title: 'Two sum II (sorted)',
      roomName: 'The Pantry Run',
      kindLabel: 'Problem room',
      encoding: spec.turn,
    },
    'legacy',
    MEMORY_ROOM_LEXICON,
  );
});

afterEach(() => {
  cleanup();
  localStorage.clear();
});

describe('MemoryRoomStudyPlate', () => {
  it.each(['surface', 'immersive'] as const)('preserves source selection for %s plates', (host) => {
    const room = {
      ...ROOM,
      imageUrl: '/catalog/memory-scenes/problems/arrays/two-sum.43110160036f.webp',
    };
    render(
      <MemoryRoomStudyProvider
        subject={{ itemId: ROOM_ID, title: 'Two sum II (sorted)' }}
        rooms={[room]}
        room={room}
        roomIndex={0}
        scene={scene}
        withSolution="never"
        controls={[]}
      >
        <MemoryRoomStudyPlate host={host} />
      </MemoryRoomStudyProvider>,
    );
    const painting = document.querySelector('.memory-room-photo-stage img')!;
    expect(painting.getAttribute('src')).toBe(room.imageUrl);
    expect(Boolean(painting.getAttribute('srcset'))).toBe(host === 'surface');
  });

  it('floats the canonical cast on the plate while the Design room name is concealed', () => {
    render(
      <MemoryRoomStudyProvider
        subject={{ itemId: ROOM_ID, title: 'Two sum II (sorted)' }}
        rooms={[ROOM]}
        room={ROOM}
        roomIndex={0}
        scene={scene}
        withSolution="never"
        controls={['annotations']}
      >
        <MemoryRoomStudyPlate caption="pin" concealIdentity />
      </MemoryRoomStudyProvider>,
    );
    const cast = document.querySelector<HTMLElement>('[data-memory-room-plate-footer]')!;
    expect(cast.querySelectorAll('.mroom-plate-footer__person').length).toBeGreaterThan(0);
    expect(cast.closest('.memory-room-photo-stage')).toBeTruthy();
    expect(document.body.textContent).not.toContain('The Pantry Run');
    expect(document.querySelector('img[alt="Memory room painting"]')).toBeTruthy();
    expect(
      document.querySelector(
        'section[aria-label="Data structure references for Two Sum II - Input Array Is Sorted"] img',
      ),
    ).toBeTruthy();
    expect(document.body.textContent).toContain('Why can the larger right value be discarded');
    const prompt = screen.getByRole('region', { name: 'Two-Pointer Memory Class prompt' });
    expect(prompt.textContent).not.toContain('Sorted order makes the sum monotone');
    fireEvent.click(
      within(prompt).getByRole('button', { name: /Move left when the sum is already too large/ }),
    );
    expect(prompt.textContent).toContain('The sum cannot fall');
    fireEvent.click(within(prompt).getByRole('button', { name: /The right jaw leaves 15/ }));
    expect(prompt.textContent).toContain('Sorted order makes the sum monotone');
  });

  it('hides the floating cast while recalling', () => {
    render(
      <MemoryRoomStudyProvider
        subject={{ itemId: ROOM_ID, title: 'Two sum II (sorted)' }}
        rooms={[ROOM]}
        room={ROOM}
        roomIndex={0}
        scene={scene}
        withSolution="never"
        controls={['annotations', 'recall']}
      >
        <MemoryRoomStudyPlate caption="pin" />
      </MemoryRoomStudyProvider>,
    );
    const people = () => document.querySelectorAll('.mroom-plate-footer__person').length;
    expect(people()).toBeGreaterThan(0);

    // "Who was there?" is one of the four prompts.
    fireEvent.keyDown(document, { key: 'r', bubbles: true });
    expect(people()).toBe(0);
    expect(document.querySelector('.mroom-structure-reference')).toBeNull();

    fireEvent.keyDown(document, { key: 'r', bubbles: true });
    expect(people()).toBeGreaterThan(0);
    expect(document.querySelector('.mroom-structure-reference')).toBeTruthy();
  });
});
