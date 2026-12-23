/** @vitest-environment happy-dom */
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { useMemoryRoomScene } from '../decoder/MemoryRoomSceneProvider';
import type { MemoryRoomSceneSpec } from '@/surfaces/learning/learn/memory-room/decoder/types';
import { MemoryRoomStudyCode } from './MemoryRoomStudyCode';
import { MemoryRoomStudyProvider } from './MemoryRoomStudyProvider';

const SOLUTION_TEXT = 'slow := head\nfast := head\nreturn nil';

// Locked, so the pane renders the highlighted source rather than a type-along
// run: this file pins how the lines are marked and scrolled, not who types.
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

function sceneWith(facts: MemoryRoomSceneSpec['facts']): MemoryRoomSceneSpec {
  return {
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
    facts,
    hotspots: [],
  };
}

const bothOnAnchor = sceneWith([
  {
    id: 'anchor',
    slot: 'anchor',
    label: 'Anchor',
    value: 'Two walkers',
    code: 'Advance `slow` one step and `fast` two.',
  },
]);

const splitAcrossCues = sceneWith([
  { id: 'anchor', slot: 'anchor', label: 'Anchor', value: 'Two walkers', code: 'Move `slow`.' },
  { id: 'chain', slot: 'data', label: 'Data', value: 'A chain', code: 'Move `fast`.' },
]);

const noCode = sceneWith([
  { id: 'anchor', slot: 'anchor', label: 'Anchor', value: 'Two walkers' },
  { id: 'chain', slot: 'data', label: 'Data', value: 'A chain' },
]);

function PointAt({ factId }: Readonly<{ factId: string }>) {
  const { previewFocus } = useMemoryRoomScene();
  return (
    <button tabIndex={0} type="button" onClick={() => previewFocus({ factId })}>
      Point at {factId}
    </button>
  );
}

function Harness({
  scene,
  followFocus,
}: Readonly<{ scene: MemoryRoomSceneSpec; followFocus?: 'ancestors' | 'pane' }>) {
  return (
    <MemoryRoomStudyProvider
      subject={{ itemId: 'linked-list-cycle', title: 'Linked List Cycle', difficulty: 'easy' }}
      rooms={[]}
      room={null}
      roomIndex={0}
      scene={scene}
    >
      <PointAt factId="chain" />
      <MemoryRoomStudyCode {...(followFocus ? { followFocus } : {})} />
    </MemoryRoomStudyProvider>
  );
}

const lines = () => [...document.querySelectorAll<HTMLElement>('.piece-code-line')];
const source = () => document.querySelector<HTMLElement>('.mroom-code-pane__source')!;
const marks = () =>
  lines().map((line) => [
    line.getAttribute('data-mroom-cue-line'),
    line.getAttribute('data-mroom-cue-fact'),
    line.getAttribute('data-mroom-cue-slot'),
  ]);

function rect(top: number, height: number): DOMRect {
  return {
    top,
    height,
    bottom: top + height,
    left: 0,
    right: 300,
    width: 300,
    x: 0,
    y: top,
    toJSON: () => ({}),
  };
}

/** A 100px-tall source whose second line (`fast := head`) sits well below the fold. */
function layOut() {
  source().getBoundingClientRect = () => rect(0, 100);
  lines().forEach((line, index) => {
    line.getBoundingClientRect = () => rect(index === 1 ? 300 : index * 20, 20);
  });
}

let scrollIntoView: ReturnType<typeof vi.fn>;
const nativeScrollIntoView = Object.getOwnPropertyDescriptor(Element.prototype, 'scrollIntoView');

beforeEach(() => {
  scrollIntoView = vi.fn();
  Object.defineProperty(Element.prototype, 'scrollIntoView', {
    configurable: true,
    writable: true,
    value: scrollIntoView,
  });
});

afterEach(() => {
  cleanup();
  if (nativeScrollIntoView) {
    Object.defineProperty(Element.prototype, 'scrollIntoView', nativeScrollIntoView);
  } else {
    Reflect.deleteProperty(Element.prototype, 'scrollIntoView');
  }
});

describe('MemoryRoomStudyCode cue marks', () => {
  it('names the cue and slot on each cued line, and drops both when the line is uncued', async () => {
    const view = render(<Harness scene={bothOnAnchor} />);
    await screen.findByText('slow := head');
    expect(marks()).toEqual([
      ['true', 'anchor', 'anchor'],
      ['true', 'anchor', 'anchor'],
      [null, null, null],
    ]);

    view.rerender(<Harness scene={splitAcrossCues} />);
    expect(marks()).toEqual([
      ['true', 'anchor', 'anchor'],
      ['true', 'chain', 'data'],
      [null, null, null],
    ]);

    view.rerender(<Harness scene={noCode} />);
    expect(marks()).toEqual([
      [null, null, null],
      [null, null, null],
      [null, null, null],
    ]);
  });
});

describe('MemoryRoomStudyCode focus follow', () => {
  it('scrolls the line into view through its ancestors by default', async () => {
    render(<Harness scene={splitAcrossCues} />);
    await screen.findByText('fast := head');
    fireEvent.click(screen.getByRole('button', { name: 'Point at chain' }));
    expect(scrollIntoView).toHaveBeenCalledWith({ block: 'nearest' });
    expect(scrollIntoView.mock.contexts[0]).toBe(lines()[1]);
  });

  it("scrolls only the source in 'pane' mode, centring a line below the fold", async () => {
    render(<Harness scene={splitAcrossCues} followFocus="pane" />);
    await screen.findByText('fast := head');
    layOut();
    source().scrollTop = 0;

    fireEvent.click(screen.getByRole('button', { name: 'Point at chain' }));
    expect(scrollIntoView).not.toHaveBeenCalled();
    // 300 below the top, less half the room the 20px line leaves in a 100px pane.
    expect(source().scrollTop).toBe(260);
  });

  it("leaves the source alone in 'pane' mode while the pointer rests on it", async () => {
    render(<Harness scene={splitAcrossCues} followFocus="pane" />);
    await screen.findByText('fast := head');
    layOut();
    source().scrollTop = 0;
    const matches = source().matches.bind(source());
    source().matches = (selector: string) => selector === ':hover' || matches(selector);

    act(() => {
      fireEvent.click(screen.getByRole('button', { name: 'Point at chain' }));
    });
    expect(scrollIntoView).not.toHaveBeenCalled();
    expect(source().scrollTop).toBe(0);
  });
});
