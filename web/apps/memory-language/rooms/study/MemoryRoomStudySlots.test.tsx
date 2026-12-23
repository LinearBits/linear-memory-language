/** @vitest-environment happy-dom */
import { act, cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import type { ReactNode } from 'react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import type { ProblemMemoryRoom } from '@/surfaces/learning/learn/memory-room/problemMemoryRooms';
import type { MemoryRoomSceneSpec } from '@/surfaces/learning/learn/memory-room/decoder/types';
import { MemoryRoomSentenceStrip } from './MemoryRoomSentenceStrip';
import { MemoryRoomStudyPlate } from './MemoryRoomStudyPlate';
import { MemoryRoomStudyProvider } from './MemoryRoomStudyProvider';
import { MemoryRoomStudySlotsContext, type MemoryRoomStudySlots } from './MemoryRoomStudySlots';
import { MemoryRoomStudyToolbar } from './MemoryRoomStudyToolbar';
import { humanizeSlot } from './studyFocus';

vi.mock('@/styles/ensureThemeCss', () => ({
  ensureThemeShellCssLoaded: () => Promise.resolve(),
}));

vi.mock('@/platform/api/contentApi', () => ({
  pullContentProblem: () => Promise.resolve(null),
}));

vi.mock(
  '@/surfaces/learning/learn/memory-room/study/memoryRoomSolutions',
  async (importOriginal) => {
    const actual =
      await importOriginal<
        typeof import('@/surfaces/learning/learn/memory-room/study/memoryRoomSolutions')
      >();
    return { ...actual, useMemoryRoomSolution: () => ({ solution: null, retry: () => {} }) };
  },
);

const scene = {
  key: 'n-queens:primary',
  assetPath: 'memory-scenes/problems/backtracking/n-queens.webp',
  grammar: 'v1.10',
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
    { id: 'data', slot: 'data', label: 'Data', value: 'Queens on a board' },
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
  ],
} satisfies MemoryRoomSceneSpec;

const room: ProblemMemoryRoom = {
  id: 'n-queens',
  kind: 'problem',
  sceneId: 'problem',
  name: 'The Pruning Conservatory',
  variant: null,
  blurb: 'Ness places queens and cuts unsafe branches.',
  imageLogicalPath: 'memory-scenes/problems/backtracking/n-queens.webp',
  imageAssetKey: 'n-queens-v1',
  imageWidth: 1600,
  imageHeight: 900,
  imageUrl: '/n-queens.webp',
  gifUrl: null,
  videoUrl: null,
};

function Study({ children }: Readonly<{ children?: ReactNode }>) {
  return (
    <MemoryRoomStudyProvider
      subject={{ itemId: 'n-queens', title: 'N-Queens', difficulty: 'hard' }}
      rooms={[room]}
      room={room}
      roomIndex={0}
      scene={scene}
      withSolution="never"
    >
      <MemoryRoomStudyToolbar controls={['immersive', 'annotations', 'walk']} />
      <MemoryRoomStudyPlate />
      <MemoryRoomSentenceStrip />
      {children}
    </MemoryRoomStudyProvider>
  );
}

function renderStudy(slots?: MemoryRoomStudySlots) {
  return render(
    slots ? (
      <MemoryRoomStudySlotsContext.Provider value={slots}>
        <Study />
      </MemoryRoomStudySlotsContext.Provider>
    ) : (
      <Study />
    ),
    { container: appRoot },
  );
}

function openFullPlate() {
  fireEvent.click(screen.getByRole('button', { name: /Full plate/, hidden: true }));
  return document.body.querySelector<HTMLElement>('.mroom-immersive')!;
}

function openHelp() {
  act(() => {
    fireEvent.keyDown(document, { key: '?', shiftKey: true, bubbles: true });
  });
  return screen.getByRole('dialog', { name: /Keyboard/ });
}

const chips = () =>
  [...document.querySelectorAll<HTMLButtonElement>('.mroom-strip__chips button')].filter(
    (chip) => !chip.closest('.mroom-immersive'),
  );

let appRoot: HTMLDivElement;

beforeEach(() => {
  appRoot = document.createElement('div');
  appRoot.id = 'root';
  document.body.append(appRoot);
});

afterEach(() => {
  cleanup();
  appRoot.remove();
  document.body.style.overflow = '';
  localStorage.clear();
});

describe('MemoryRoomStudySlots', () => {
  it('leaves the full plate exactly as the dialog has it without a provider', () => {
    renderStudy();
    const layer = openFullPlate();
    expect(layer.hasAttribute('data-variant')).toBe(false);
    expect(layer.querySelector('.mroom-immersive__slot')).toBeNull();
    expect(document.querySelector('.mroom-strip__lead')).toBeNull();
  });

  it('marks the layer and mounts the slot right after the stage', () => {
    renderStudy({ immersiveVariant: 'console', immersiveSlot: <i data-testid="x" /> });
    const layer = openFullPlate();
    expect(layer.getAttribute('data-variant')).toBe('console');
    const slot = layer.querySelector('.mroom-immersive__body > .mroom-immersive__slot')!;
    expect(slot).toBeTruthy();
    expect(within(slot as HTMLElement).getByTestId('x')).toBeTruthy();
    expect(slot.previousElementSibling?.classList.contains('mroom-immersive__stage')).toBe(true);
  });

  it('adds the host rows under "This page" and the footer to the keyboard sheet', () => {
    renderStudy({
      helpExtras: [
        { keys: 'L', label: 'Spatial' },
        { keys: 'S', label: 'Similar' },
      ],
      helpFooter: (
        <button tabIndex={0} type="button">
          Letter keys
        </button>
      ),
    });
    const sheet = openHelp();
    const title = sheet.querySelector('h3.mroom-help__extras-title')!;
    expect(title.textContent).toBe('This page');
    const extras = sheet.querySelector<HTMLElement>('dl.mroom-help__extras')!;
    expect(title.nextElementSibling).toBe(extras);
    expect([...extras.querySelectorAll('dt > kbd')].map((key) => key.textContent)).toEqual([
      'L',
      'S',
    ]);
    expect([...extras.querySelectorAll('dd')].map((row) => row.textContent)).toEqual([
      'Spatial',
      'Similar',
    ]);
    const footer = sheet.querySelector('.mroom-help__footer')!;
    expect(within(footer as HTMLElement).getByRole('button', { name: 'Letter keys' })).toBeTruthy();
    // The engine's own rows stay where they were.
    expect(
      sheet.querySelector('.mroom-help__keys')!.compareDocumentPosition(title) &
        Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy();
  });

  it('drops the host rows and their switch in the full plate, where the page keys are dead', () => {
    renderStudy({
      helpExtras: [
        { keys: 'L', label: 'Spatial' },
        { keys: 'S', label: 'Similar' },
      ],
      helpFooter: (
        <button tabIndex={0} type="button">
          Letter keys
        </button>
      ),
    });
    const layer = openFullPlate();
    const sheet = openHelp();
    expect(layer.contains(sheet)).toBe(true);
    expect(sheet.querySelector('.mroom-help__extras-title')).toBeNull();
    expect(sheet.querySelector('.mroom-help__extras')).toBeNull();
    expect(sheet.querySelector('.mroom-help__footer')).toBeNull();
  });

  it('keeps the sheet to its own rows without a provider', () => {
    renderStudy();
    const sheet = openHelp();
    expect(sheet.querySelector('.mroom-help__extras-title')).toBeNull();
    expect(sheet.querySelector('.mroom-help__extras')).toBeNull();
    expect(sheet.querySelector('.mroom-help__footer')).toBeNull();
  });

  it('tags every chip with its slot, and leads it with the host glyph off the name', () => {
    renderStudy({ stripLead: (fact) => <b data-lead={fact.id}>{fact.slot}</b> });
    expect(chips().map((chip) => chip.getAttribute('data-mroom-slot'))).toEqual([
      'setting',
      'anchor',
      'data',
    ]);
    for (const chip of chips()) {
      const lead = chip.firstElementChild!;
      expect(lead.matches('span.mroom-strip__lead[aria-hidden="true"]')).toBe(true);
      expect(lead.querySelector('[data-lead]')).toBeTruthy();
    }
    expect(screen.getByRole('button', { name: 'Setting: The Pruning Conservatory' })).toBeTruthy();
    expect(
      screen.getByRole('button', { name: `${humanizeSlot('anchor')}: Ness closes unsafe routes` }),
    ).toBeTruthy();
  });

  it('tags the cue popover with the slot of the dot it explains', () => {
    renderStudy();
    fireEvent.click(
      document.querySelector<HTMLButtonElement>('.memory-room-photo-stage__hotspot')!,
    );
    expect(document.querySelector('.mroom-cue')?.getAttribute('data-mroom-slot')).toBe('anchor');
  });

  it('tags chips with their slot even without a provider, and draws no lead', () => {
    renderStudy();
    expect(chips().map((chip) => chip.getAttribute('data-mroom-slot'))).toEqual([
      'setting',
      'anchor',
      'data',
    ]);
    expect(document.querySelector('.mroom-strip__lead')).toBeNull();
  });
});
