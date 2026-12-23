/** @vitest-environment happy-dom */
import { act, cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { MemoryRoomPhotoStage } from '../../rooms/house';
import {
  MemoryRoomStudyCode,
  useMemoryRoomScene,
  useMemoryRoomStudyActivity,
  type MemoryRoomSceneSpec,
} from '../../rooms/houseConsole';
import { MemoryRoomStudyProvider } from '../../rooms/study/MemoryRoomStudyProvider';
import { DecodeBeam } from './DecodeBeam';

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
    { id: 'door', slot: 'setting', label: 'Room', value: 'The Chain Workshop' },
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
    { id: 'gate', label: 'The gate', x: 10, y: 20, factId: 'door', detail: 'The way in.' },
    { id: 'walkers', label: 'Two walkers', x: 40, y: 50, factId: 'anchor', detail: 'Slow, fast.' },
    {
      id: 'book',
      label: 'The ledger',
      x: 60,
      y: 40,
      factId: 'ledger',
      detail: 'Marks each node.',
      placement: 'derived',
    },
  ],
};

function Controls() {
  const { pinFocus, clearFocus, setMode } = useMemoryRoomScene();
  const { setDotsDrill } = useMemoryRoomStudyActivity();
  return (
    <div>
      <button
        tabIndex={0}
        type="button"
        onClick={() => pinFocus({ hotspotId: 'walkers', factId: 'anchor' })}
      >
        Pin walkers
      </button>
      <button
        tabIndex={0}
        type="button"
        onClick={() => pinFocus({ hotspotId: 'book', factId: 'ledger' })}
      >
        Pin ledger
      </button>
      <button
        tabIndex={0}
        type="button"
        onClick={() => pinFocus({ hotspotId: 'gate', factId: 'door' })}
      >
        Pin gate
      </button>
      <button tabIndex={0} type="button" onClick={clearFocus}>
        Clear
      </button>
      <button tabIndex={0} type="button" onClick={() => setMode('recall')}>
        Recall
      </button>
      <button tabIndex={0} type="button" onClick={() => setDotsDrill(true)}>
        Drill
      </button>
    </div>
  );
}

function Harness({
  beam = true,
  requireBeside,
}: Readonly<{ beam?: boolean; requireBeside?: boolean }>) {
  return (
    <MemoryRoomStudyProvider
      subject={{ itemId: 'linked-list-cycle', title: 'Linked List Cycle', difficulty: 'easy' }}
      rooms={[]}
      room={null}
      roomIndex={0}
      scene={scene}
    >
      <div className="mroom-console">
        <div className="mroom-plate">
          <MemoryRoomPhotoStage label="Linked List Cycle plate" presentation="expanded">
            <img alt="" src="/linked-list-cycle.webp" />
          </MemoryRoomPhotoStage>
        </div>
        <MemoryRoomStudyCode />
        <Controls />
        {beam ? (
          <DecodeBeam
            frame=".mroom-console"
            target="code"
            {...(requireBeside === undefined ? {} : { requireBeside })}
          />
        ) : null}
      </div>
    </MemoryRoomStudyProvider>
  );
}

function box(left: number, top: number, width: number, height: number): DOMRect {
  return {
    left,
    top,
    width,
    height,
    right: left + width,
    bottom: top + height,
    x: left,
    y: top,
    toJSON: () => ({}),
  };
}

/** Console 1200×800; plate on the left (0–600); code source at `sourceLeft`, 20px lines. */
let sourceLeft = 700;
function layout(element: Element): DOMRect {
  if (element.classList.contains('mroom-console')) return box(0, 0, 1200, 800);
  if (element.classList.contains('mroom-plate')) return box(0, 0, 600, 400);
  if (element.classList.contains('memory-room-photo-stage__hotspot')) return box(280, 180, 24, 24);
  if (element.classList.contains('mroom-code-pane__source')) return box(sourceLeft, 100, 400, 300);
  if (element.classList.contains('piece-code-line')) {
    const index = [...element.parentElement!.children].indexOf(element);
    return box(sourceLeft, 100 + index * 20, 400, 20);
  }
  return box(0, 0, 0, 0);
}

const nativeRect = Object.getOwnPropertyDescriptor(Element.prototype, 'getBoundingClientRect');

beforeEach(() => {
  sourceLeft = 700;
  Object.defineProperty(Element.prototype, 'getBoundingClientRect', {
    configurable: true,
    writable: true,
    value(this: Element) {
      return layout(this);
    },
  });
  Object.defineProperty(Element.prototype, 'scrollIntoView', {
    configurable: true,
    writable: true,
    value: vi.fn(),
  });
});

afterEach(() => {
  cleanup();
  if (nativeRect) Object.defineProperty(Element.prototype, 'getBoundingClientRect', nativeRect);
  Reflect.deleteProperty(Element.prototype, 'scrollIntoView');
});

const lane = () => document.querySelector<SVGPathElement>('svg.mroom-beam .mroom-beam__lane');
const anyPath = () => document.querySelector('svg.mroom-beam path');
const pin = (name: string) => fireEvent.click(screen.getByRole('button', { name }));

/** A few frames: the beam measures on the one after the pane marks its lines. */
const frames = () => act(() => new Promise((resolve) => setTimeout(resolve, 50)));

async function settled() {
  await screen.findByText('slow := head');
  await frames();
}

describe('DecodeBeam', () => {
  it('draws a lane-coloured path from the pinned dot to the first mentioned line', async () => {
    const { container } = render(<Harness />);
    await settled();
    expect(container.querySelector('svg.mroom-beam')).toBeNull();

    pin('Pin walkers');
    await waitFor(() => expect(lane()).not.toBeNull());
    const path = lane()!;
    expect(path.getAttribute('data-mroom-slot')).toBe('anchor');
    expect(path.getAttribute('data-derived')).toBe('false');
    // Dot centre (292, 192) to the left-middle of line 0 (700, 110).
    expect(path.getAttribute('d')).toMatch(/^M 292 192 C .* 700 110$/);
    const svg = container.querySelector('svg.mroom-beam')!;
    expect(svg.getAttribute('aria-hidden')).toBe('true');
    expect(svg.getAttribute('focusable')).toBe('false');
    expect(container.querySelector('.mroom-beam__halo')).not.toBeNull();
    expect(container.querySelector('.mroom-beam__cap')).not.toBeNull();
  });

  it('dashes the beam of a derived dot', async () => {
    render(<Harness />);
    await settled();
    pin('Pin ledger');
    await waitFor(() => expect(lane()).not.toBeNull());
    expect(lane()!.getAttribute('data-mroom-slot')).toBe('data');
    expect(lane()!.getAttribute('data-derived')).toBe('true');
    expect(lane()!.hasAttribute('pathLength')).toBe(false);
  });

  it('stops at the pane edge with a count when every mentioned line is scrolled out', async () => {
    render(<Harness />);
    await settled();
    const source = document.querySelector('.mroom-code-pane__source')!;
    const lines = [...source.querySelectorAll('.piece-code-line')];
    const visited = new Set([lines[2], lines[4]]);
    // Both `visited` lines sit below a source that ends at 400.
    const base = layout;
    Object.defineProperty(Element.prototype, 'getBoundingClientRect', {
      configurable: true,
      writable: true,
      value(this: Element) {
        if (visited.has(this)) return box(sourceLeft, this === lines[2] ? 450 : 470, 400, 20);
        return base(this);
      },
    });
    pin('Pin ledger');
    await waitFor(() => expect(lane()).not.toBeNull());
    expect(document.querySelector('.mroom-beam__trace')?.getAttribute('data-clipped')).toBe(
      'below',
    );
    expect(lane()!.getAttribute('d')).toMatch(/ 700 400$/);
    expect(document.querySelector('.mroom-beam__chevron')).not.toBeNull();
    expect(document.querySelector('.mroom-beam__more')?.textContent).toBe('+2 below');
  });

  it('passes over a line only a sliver of which shows under the pane edge', async () => {
    render(<Harness />);
    await settled();
    const lines = [...document.querySelectorAll('.mroom-code-pane__source .piece-code-line')];
    const base = layout;
    Object.defineProperty(Element.prototype, 'getBoundingClientRect', {
      configurable: true,
      writable: true,
      value(this: Element) {
        // Line 2's middle sits above the source's top edge (100); line 4 is in full view.
        if (this === lines[2]) return box(sourceLeft, 85, 400, 20);
        return base(this);
      },
    });
    pin('Pin ledger');
    await waitFor(() => expect(lane()).not.toBeNull());
    expect(document.querySelector('.mroom-beam__trace')?.hasAttribute('data-clipped')).toBe(false);
    expect(lane()!.getAttribute('d')).toMatch(/ 700 190$/);
  });

  it('renders nothing in recall', async () => {
    const { container } = render(<Harness />);
    await settled();
    pin('Recall');
    pin('Pin walkers');
    await frames();
    expect(screen.getByText('Code covered for recall')).toBeTruthy();
    expect(container.querySelector('svg.mroom-beam')).toBeNull();
  });

  it('renders nothing while the dots are sealed for the drill', async () => {
    const { container } = render(<Harness />);
    await settled();
    pin('Pin walkers');
    await waitFor(() => expect(lane()).not.toBeNull());
    pin('Drill');
    await settled();
    expect(container.querySelector('svg.mroom-beam')).toBeNull();
    pin('Pin walkers');
    await settled();
    expect(container.querySelector('svg.mroom-beam')).toBeNull();
  });

  it('renders nothing for a sign no solution line mentions', async () => {
    const { container } = render(<Harness />);
    await settled();
    pin('Pin gate');
    await settled();
    expect(container.querySelector('svg.mroom-beam')).toBeNull();
  });

  it('renders nothing when the code is not beside the plate, unless told not to care', async () => {
    sourceLeft = 100;
    const { rerender } = render(<Harness />);
    await settled();
    pin('Pin walkers');
    await settled();
    expect(anyPath()).toBeNull();

    rerender(<Harness requireBeside={false} />);
    await waitFor(() => expect(lane()).not.toBeNull());
  });

  it('stops listening once the focus clears', async () => {
    render(<Harness />);
    await settled();
    const frame = document.querySelector('.mroom-console')!;
    const frameAdd = vi.spyOn(frame, 'addEventListener');
    const frameRemove = vi.spyOn(frame, 'removeEventListener');
    const windowRemove = vi.spyOn(window, 'removeEventListener');

    pin('Pin walkers');
    await waitFor(() => expect(lane()).not.toBeNull());
    expect(frameAdd).toHaveBeenCalledWith('scroll', expect.any(Function), {
      capture: true,
      passive: true,
    });

    pin('Clear');
    await waitFor(() => expect(anyPath()).toBeNull());
    expect(frameRemove).toHaveBeenCalledWith('scroll', expect.any(Function), { capture: true });
    expect(windowRemove).toHaveBeenCalledWith('scroll', expect.any(Function));
  });

  it('never binds a key listener', async () => {
    const { rerender } = render(<Harness beam={false} />);
    await settled();
    const documentAdd = vi.spyOn(document, 'addEventListener');
    const windowAdd = vi.spyOn(window, 'addEventListener');
    const frameAdd = vi.spyOn(document.querySelector('.mroom-console')!, 'addEventListener');

    rerender(<Harness />);
    pin('Pin walkers');
    await waitFor(() => expect(lane()).not.toBeNull());
    pin('Pin ledger');
    await waitFor(() => expect(lane()!.getAttribute('data-mroom-slot')).toBe('data'));

    const keyed = [...documentAdd.mock.calls, ...windowAdd.mock.calls, ...frameAdd.mock.calls]
      .map(([type]) => type)
      .filter((type) => type.startsWith('key'));
    expect(keyed).toEqual([]);
  });
});
