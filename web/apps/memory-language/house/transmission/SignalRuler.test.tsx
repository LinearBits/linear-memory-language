/** @vitest-environment happy-dom */
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { MemoryRoomPhotoStage, useMemoryRoomStudy } from '../../rooms/house';
import {
  useMemoryRoomScene,
  useMemoryRoomStudyActivity,
  type MemoryRoomSceneSpec,
} from '../../rooms/houseConsole';
import { MemoryRoomStudyProvider } from '../../rooms/study/MemoryRoomStudyProvider';
import { SignalRuler } from './SignalRuler';

// Eight lines; `slow`/`fast` (anchor) on 0 1 3 4 5, `visited` (data) on 2 4,
// `cycle` (oddity) on 5 7. First sign in read order claims a shared line.
const SOLUTION_TEXT = [
  'slow := head',
  'fast := head',
  'visited := map[*Node]bool{}',
  'for fast != nil {',
  '  visited[slow] = true',
  '  cycle := slow == fast',
  '}',
  'return cycle',
].join('\n');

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
              variants: [{ lang: 'go', text: SOLUTION_TEXT }],
              unavailable: false,
              unreachable: false,
            }
          : null,
        retry: () => {},
      }),
    };
  },
);

vi.mock('@/styles/ensureThemeCss', () => ({
  ensureThemeShellCssLoaded: () => Promise.resolve(),
}));

const scene: MemoryRoomSceneSpec = {
  key: 'linked-list-cycle:primary',
  assetPath: 'memory-scenes/problems/linked-list/linked-list-cycle.webp',
  grammar: 'v2.0',
  verification: 'authored',
  status: 'verified',
  title: 'Linked List Cycle',
  roomName: 'The Chain Workshop',
  kindLabel: 'Problem room',
  encoding: 'Two walkers loop the chain.',
  characters: [],
  facts: [
    {
      id: 'anchor',
      slot: 'anchor',
      label: 'Anchor',
      value: 'Two walkers',
      code: 'Advance `slow` one step and `fast` two.',
    },
    { id: 'ledger', slot: 'data', label: 'Data', value: 'A ledger', code: 'Mark `visited` nodes.' },
    { id: 'clock', slot: 'oddity', label: 'Oddity', value: 'A looped clock', code: '`cycle`' },
  ],
  hotspots: [
    { id: 'walkers', label: 'Two walkers', x: 40, y: 50, factId: 'anchor', detail: 'Slow, fast.' },
    { id: 'book', label: 'The ledger', x: 60, y: 40, factId: 'ledger', detail: 'Marks nodes.' },
    { id: 'face', label: 'The clock', x: 80, y: 30, factId: 'clock', detail: 'It loops.' },
  ],
};

/** Waits for the solution, so the ruler has lines to measure against. */
function SolutionReady() {
  const { variant } = useMemoryRoomStudy();
  return variant ? <p>solution ready</p> : null;
}

function Controls() {
  const { setMode } = useMemoryRoomScene();
  const { setDotsDrill } = useMemoryRoomStudyActivity();
  return (
    <div>
      <button tabIndex={0} type="button" onClick={() => setMode('recall')}>
        Recall
      </button>
      <button tabIndex={0} type="button" onClick={() => setDotsDrill(true)}>
        Drill
      </button>
    </div>
  );
}

function Harness() {
  return (
    <MemoryRoomStudyProvider
      subject={{ itemId: 'linked-list-cycle', title: 'Linked List Cycle', difficulty: 'easy' }}
      rooms={[]}
      room={null}
      roomIndex={0}
      scene={scene}
    >
      <MemoryRoomPhotoStage label="Linked List Cycle plate" presentation="expanded">
        <img alt="" src="/linked-list-cycle.webp" />
      </MemoryRoomPhotoStage>
      <SolutionReady />
      <Controls />
      <SignalRuler />
    </MemoryRoomStudyProvider>
  );
}

const ruler = () => document.querySelector<HTMLElement>('.mroom-ruler');
const ticks = () => [...document.querySelectorAll<HTMLElement>('.mroom-ruler__tick')];
const hotspot = (id: string) =>
  document.querySelector(`.memory-room-photo-stage__hotspot[id$="-hotspot-${id}"]`);

const nativeRect = Object.getOwnPropertyDescriptor(Element.prototype, 'getBoundingClientRect');

beforeEach(() => {
  // A 280px ruler: each tick sits at its own `top` percentage of it.
  Object.defineProperty(Element.prototype, 'getBoundingClientRect', {
    configurable: true,
    writable: true,
    value(this: Element) {
      const top = this instanceof HTMLElement ? parseFloat(this.style.top) : NaN;
      const y = Number.isFinite(top) ? (top / 100) * 280 : 0;
      return { left: 0, top: y - 1, width: 8, height: 2, right: 8, bottom: y + 1, x: 0, y };
    },
  });
});

afterEach(() => {
  cleanup();
  if (nativeRect) Object.defineProperty(Element.prototype, 'getBoundingClientRect', nativeRect);
});

describe('SignalRuler', () => {
  it('draws one tick per line a room sign mentions, placed and coloured by that line', async () => {
    render(<Harness />);
    await screen.findByText('solution ready');
    expect(ruler()?.getAttribute('aria-hidden')).toBe('true');
    expect(ticks().map((tick) => tick.getAttribute('data-mroom-slot'))).toEqual([
      'anchor',
      'anchor',
      'data',
      'anchor',
      'anchor',
      'anchor',
      'oddity',
    ]);
    expect(ticks()[0]!.style.top).toBe('0%');
    expect(ticks()[6]!.style.top).toBe('100%');
    expect(parseFloat(ticks()[2]!.style.top)).toBeCloseTo((2 / 7) * 100);
  });

  it('pins the sign of the nearest tick on press, and keeps the pin on a second press', async () => {
    render(<Harness />);
    await screen.findByText('solution ready');
    expect(hotspot('face')?.getAttribute('data-pinned')).toBe('false');

    fireEvent.pointerDown(ruler()!, { clientY: 276 });
    expect(hotspot('face')?.getAttribute('data-pinned')).toBe('true');
    // Lines 5 and 7 both mention `cycle`; line 5's tick keeps its anchor colour.
    expect(ticks().filter((tick) => tick.dataset.pinned === 'true')).toHaveLength(2);

    fireEvent.pointerDown(ruler()!, { clientY: 279 });
    expect(hotspot('face')?.getAttribute('data-pinned')).toBe('true');

    fireEvent.pointerDown(ruler()!, { clientY: 81 });
    expect(hotspot('book')?.getAttribute('data-pinned')).toBe('true');
    expect(hotspot('face')?.getAttribute('data-pinned')).toBe('false');
  });

  it('is gone in recall', async () => {
    render(<Harness />);
    await screen.findByText('solution ready');
    expect(ruler()).not.toBeNull();
    fireEvent.click(screen.getByRole('button', { name: 'Recall' }));
    expect(ruler()).toBeNull();
  });

  it('is gone while the dots are sealed', async () => {
    render(<Harness />);
    await screen.findByText('solution ready');
    fireEvent.click(screen.getByRole('button', { name: 'Drill' }));
    expect(ruler()).toBeNull();
  });
});
