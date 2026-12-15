/** @vitest-environment happy-dom */
import { act, cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import type { ProblemMemoryRoom } from '@/surfaces/learning/learn/memory-room/problemMemoryRooms';
import type { MemoryRoomSceneSpec } from '@/surfaces/learning/learn/memory-room/decoder/types';
import { MemoryRoomStudyPlate } from './MemoryRoomStudyPlate';
import { MemoryRoomStudyProvider } from './MemoryRoomStudyProvider';
import { MemoryRoomStudySlotsContext } from './MemoryRoomStudySlots';
import { MemoryRoomStudyToolbar } from './MemoryRoomStudyToolbar';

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
    const solution = {
      itemId: 'n-queens',
      unavailable: false,
      unreachable: false,
      variants: [
        {
          lang: 'go',
          label: 'Go',
          text: 'func solveNQueens(n int) [][]string {\n\treturn nil\n}\n',
        },
      ],
    };
    return {
      ...actual,
      useMemoryRoomSolution: (subject: unknown) => ({
        solution: subject ? solution : null,
        retry: () => {},
      }),
    };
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
  route: 'Memory House / Backtracking / N-Queens',
  variantLabel: 'Primary plate',
  ordinal: 1,
  total: 1,
  difficulty: 'hard',
  hasMotion: false,
  characters: [
    {
      id: 'ness',
      role: 'anchor',
      mode: 'detective',
      action: 'places a queen and closes every unsafe route',
      face: 'focused',
    },
  ],
  facts: [
    { id: 'setting', slot: 'setting', label: 'Room', value: 'The Pruning Conservatory' },
    {
      id: 'anchor',
      slot: 'anchor',
      label: 'Anchor',
      value: 'Ness closes unsafe routes',
      detail: 'Prune immediately after a conflict.',
    },
    { id: 'data', slot: 'data', label: 'Data', value: 'Queens on a board' },
    {
      id: 'oddity',
      slot: 'oddity',
      label: 'Impossible detail',
      value: 'Red routes vanish before they are walked',
    },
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
  probe: {
    room: 'The Pruning Conservatory',
    who: 'Ness placed a queen and closed unsafe routes.',
    impossible: 'Red routes vanished before anyone walked them.',
    means: 'Reject a branch as soon as a constraint fails.',
  },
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

function Harness() {
  return (
    <MemoryRoomStudyProvider
      subject={{ itemId: 'n-queens', title: 'N-Queens', difficulty: 'hard' }}
      rooms={[room]}
      room={room}
      roomIndex={0}
      scene={scene}
    >
      <MemoryRoomStudyToolbar controls={['immersive', 'code', 'annotations', 'recall']} />
      <MemoryRoomStudyPlate />
    </MemoryRoomStudyProvider>
  );
}

function renderInRoot(appRoot: HTMLElement) {
  return render(<Harness />, { container: appRoot });
}

function openFullPlate() {
  // `hidden`: a root already marked aria-hidden (a host dialog's bookkeeping)
  // still holds the real toggle.
  fireEvent.click(screen.getByRole('button', { name: /Full plate/, hidden: true }));
  return document.body.querySelector<HTMLElement>('.mroom-immersive')!;
}

describe('MemoryRoomImmersive', () => {
  let appRoot: HTMLDivElement;
  let originalRequestFullscreen: PropertyDescriptor | undefined;
  let originalFullscreenElement: PropertyDescriptor | undefined;

  beforeEach(() => {
    appRoot = document.createElement('div');
    appRoot.id = 'root';
    document.body.append(appRoot);
    originalRequestFullscreen = Object.getOwnPropertyDescriptor(
      HTMLElement.prototype,
      'requestFullscreen',
    );
    originalFullscreenElement = Object.getOwnPropertyDescriptor(document, 'fullscreenElement');
  });

  afterEach(() => {
    cleanup();
    appRoot.remove();
    document.body.style.overflow = '';
    if (originalRequestFullscreen) {
      Object.defineProperty(HTMLElement.prototype, 'requestFullscreen', originalRequestFullscreen);
    } else {
      Reflect.deleteProperty(HTMLElement.prototype, 'requestFullscreen');
    }
    if (originalFullscreenElement) {
      Object.defineProperty(document, 'fullscreenElement', originalFullscreenElement);
    } else {
      Reflect.deleteProperty(document, 'fullscreenElement');
    }
    localStorage.clear();
  });

  it('portals a modal layer over the app and parks the surface plate', () => {
    renderInRoot(appRoot);
    expect(document.body.querySelector('.mroom-immersive')).toBeNull();
    expect(document.querySelectorAll('.memory-room-photo-stage__hotspots')).toHaveLength(1);

    const layer = openFullPlate();
    expect(layer).toBeTruthy();
    expect(layer.parentElement).toBe(document.body);
    expect(appRoot.contains(layer)).toBe(false);
    expect(layer.getAttribute('role')).toBe('dialog');
    expect(layer.getAttribute('aria-modal')).toBe('true');
    const labelId = layer.getAttribute('aria-labelledby')!;
    expect(document.getElementById(labelId)?.textContent).toBe('N-Queens');
    expect(screen.getByRole('dialog', { name: 'N-Queens' })).toBe(layer);

    expect(appRoot.hasAttribute('inert')).toBe(true);
    expect(appRoot.getAttribute('aria-hidden')).toBe('true');
    expect(document.body.style.overflow).toBe('hidden');
    expect(document.activeElement).toBe(
      screen.getByRole('button', { name: 'Leave the full plate' }),
    );

    expect(appRoot.querySelector('.mroom-plate--parked')).toBeTruthy();
    expect(appRoot.querySelector('.memory-room-photo-stage')).toBeNull();
    expect(document.querySelectorAll('.memory-room-photo-stage__hotspots')).toHaveLength(1);
    expect(layer.querySelector('.memory-room-photo-stage__hotspots')).toBeTruthy();
  });

  it('keeps the problem identity and code hidden in a Design inference plate', () => {
    render(
      <MemoryRoomStudySlotsContext.Provider value={{ concealIdentity: true }}>
        <Harness />
      </MemoryRoomStudySlotsContext.Provider>,
      { container: appRoot },
    );

    const layer = openFullPlate();
    expect(screen.getByRole('dialog', { name: 'Which familiar task does this room solve?' })).toBe(
      layer,
    );
    expect(layer.textContent).not.toContain('N-Queens');
    expect(layer.querySelector('.mroom-immersive__drawer')).toBeNull();
    expect(
      layer.querySelector('.memory-room-photo-stage [data-memory-room-plate-footer]'),
    ).toBeTruthy();
  });

  it('opens the code drawer on C and closes it from the drawer', () => {
    renderInRoot(appRoot);
    const layer = openFullPlate();
    expect(layer.querySelector('.mroom-immersive__drawer')).toBeNull();
    expect(screen.queryByRole('region', { name: 'Reference solution for N-Queens' })).toBeNull();

    fireEvent.keyDown(document, { key: 'c' });
    const drawer = layer.querySelector('.mroom-immersive__drawer')!;
    expect(drawer).toBeTruthy();
    const pane = screen.getByRole('region', { name: 'Reference solution for N-Queens' });
    expect(drawer.contains(pane)).toBe(true);
    expect(layer.getAttribute('data-code-open')).toBe('true');

    fireEvent.click(screen.getByRole('button', { name: 'Hide code' }));
    expect(layer.querySelector('.mroom-immersive__drawer')).toBeNull();
    expect(layer.getAttribute('data-code-open')).toBe('false');

    fireEvent.click(
      screen.getAllByRole('button', { name: /Code/ }).find((b) => layer.contains(b))!,
    );
    expect(layer.querySelector('.mroom-immersive__drawer')).toBeTruthy();
  });

  it('leaves on Escape, restoring the app behind the layer', () => {
    renderInRoot(appRoot);
    openFullPlate();
    expect(appRoot.hasAttribute('inert')).toBe(true);

    fireEvent.keyDown(document, { key: 'Escape' });
    expect(document.body.querySelector('.mroom-immersive')).toBeNull();
    expect(appRoot.hasAttribute('inert')).toBe(false);
    expect(appRoot.hasAttribute('aria-hidden')).toBe(false);
    expect(document.body.style.overflow).toBe('');
    expect(appRoot.querySelector('.mroom-plate--parked')).toBeNull();
    expect(appRoot.querySelector('.memory-room-photo-stage__hotspots')).toBeTruthy();
  });

  // Effect-cleanup ORDER is the contract here: the inert effect is declared
  // before the focus trap, so #root is un-inerted before focus is restored.
  // Declared the other way round, `.focus()` on the toggle is refused while
  // #root is still inert and focus falls to <body>.
  it('returns focus to the Full plate toggle inside #root after Escape', () => {
    renderInRoot(appRoot);
    const toggle = screen.getByRole('button', { name: /Full plate/ });
    openFullPlate();
    fireEvent.keyDown(document, { key: 'Escape' });
    expect(document.activeElement).toBe(toggle);
  });

  it('leaves an already-inert root inert on exit', () => {
    appRoot.setAttribute('inert', '');
    appRoot.setAttribute('aria-hidden', 'true');
    renderInRoot(appRoot);
    openFullPlate();
    expect(appRoot.hasAttribute('inert')).toBe(true);

    fireEvent.click(screen.getByRole('button', { name: 'Leave the full plate' }));
    expect(document.body.querySelector('.mroom-immersive')).toBeNull();
    expect(appRoot.hasAttribute('inert')).toBe(true);
    expect(appRoot.getAttribute('aria-hidden')).toBe('true');
  });

  it('asks the layer element for computer fullscreen and reflects the change', async () => {
    let fullscreenTarget: Element | null = null;
    Object.defineProperty(document, 'fullscreenElement', {
      configurable: true,
      get: () => fullscreenTarget,
    });
    const requestFullscreen = vi.fn(function () {
      fullscreenTarget = document.querySelector('.mroom-immersive');
      document.dispatchEvent(new Event('fullscreenchange'));
      return Promise.resolve();
    });
    Object.defineProperty(HTMLElement.prototype, 'requestFullscreen', {
      configurable: true,
      value: requestFullscreen,
    });

    renderInRoot(appRoot);
    const layer = openFullPlate();
    fireEvent.click(screen.getByRole('button', { name: 'Use computer fullscreen' }));

    expect(requestFullscreen).toHaveBeenCalledTimes(1);
    expect(requestFullscreen.mock.instances[0]).toBe(layer);
    await waitFor(() => expect(layer.getAttribute('data-native-fullscreen')).toBe('true'));
    expect(screen.getByRole('button', { name: 'Exit computer fullscreen' })).toBeTruthy();
    expect(screen.queryByRole('button', { name: 'Use computer fullscreen' })).toBeNull();
  });

  it('removes the layer and restores inert when the provider unmounts while open', () => {
    const view = renderInRoot(appRoot);
    openFullPlate();
    expect(appRoot.hasAttribute('inert')).toBe(true);

    act(() => view.unmount());
    expect(document.body.querySelector('.mroom-immersive')).toBeNull();
    expect(appRoot.hasAttribute('inert')).toBe(false);
    expect(appRoot.hasAttribute('aria-hidden')).toBe(false);
    expect(document.body.style.overflow).toBe('');
  });
});
