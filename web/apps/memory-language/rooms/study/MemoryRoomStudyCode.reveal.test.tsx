/** @vitest-environment happy-dom */
import { useLayoutEffect, useState } from 'react';
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { registerSurfaceSlots } from '@/components/shared/surfaceSlotRegistry';
import { TypeAlongSurface } from '@/surfaces/learning/learn/studio/components/typealong/TypeAlongSurface';
import type { MemoryRoomNote } from '@/surfaces/learning/learn/studio/components/typealong/memoryRoomNotes';

registerSurfaceSlots({
  TypeAlongSurface: ({ fallback: _fallback, memoryNotesOverride, ...rest }) => (
    <TypeAlongSurface
      {...rest}
      {...(memoryNotesOverride !== undefined
        ? { memoryNotesOverride: memoryNotesOverride as ReadonlyMap<number, MemoryRoomNote> }
        : {})}
    />
  ),
});
import { useMemoryRoomScene } from '../decoder/MemoryRoomSceneProvider';
import type { MemoryRoomSceneSpec } from '@/surfaces/learning/learn/memory-room/decoder/types';
import { MemoryRoomStudyCode } from './MemoryRoomStudyCode';
import { useMemoryRoomStudy } from './MemoryRoomStudyContext';
import { MemoryRoomStudyProvider } from './MemoryRoomStudyProvider';

/**
 * The pane against the real type-along surface and session store: the jumps
 * that open a code pane ("show in the solution", the cue popover) ask for the
 * line before the pane exists, so the provider replays it the moment the pane
 * registers — which only lands if the run's lines are already on screen.
 */

const SOLUTION_TEXT =
  'slow := head\nfast := head\nfor fast != nil {\n slow = slow.next\n fast = fast.next.next\n}';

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
vi.mock('@/surfaces/learning/learn/premium/CatalogItemGate', async (importOriginal) => {
  const actual =
    await importOriginal<typeof import('@/surfaces/learning/learn/premium/CatalogItemGate')>();
  return { ...actual, useCatalogItemAccess: () => ({ state: 'open' }) };
});
vi.mock('@/platform/api/contentApi', () => ({
  pullContentProblem: () => Promise.resolve(null),
  pullContentProblemResult: () => Promise.resolve({ ok: true, status: 200, data: null }),
}));
vi.mock('@/styles/ensureThemeCss', () => ({
  ensureThemeShellCssLoaded: () => Promise.resolve(),
}));
// The surface's Suspense fallback, one node per line like the real one.
vi.mock('@/components/code/HighlightedCode', () => ({
  HighlightedCode: ({ code }: { code: string }) => (
    <div>
      {code.split('\n').map((line, index) => (
        <div key={index} className="piece-code-line">
          {line}
        </div>
      ))}
    </div>
  ),
}));

const scene = {
  key: 'linked-list-cycle:primary',
  assetPath: 'memory-scenes/problems/two-pointers/linked-list-cycle.webp',
  grammar: 'v2.0',
  verification: 'authored',
  status: 'verified',
  plateAlignment: 'legacy',
  title: 'Linked List Cycle',
  roomName: 'The Looping Hall',
  kindLabel: 'Problem room',
  encoding: 'Dash laps Buffer on a looping track.',
  characters: [],
  facts: [
    {
      id: 'anchor',
      slot: 'anchor',
      label: 'Anchor',
      value: 'Dash laps Buffer',
      code: '`slow = slow.next; fast = fast.next.next`',
    },
  ],
  hotspots: [],
} satisfies MemoryRoomSceneSpec;

const typeAlongLines = () => [...document.querySelectorAll<HTMLElement>('.tal-line')];

/** Counts the run's lines in the commit that mounts the pane beside it. */
function MountCommitProbe({ onCommit }: Readonly<{ onCommit: (lines: number) => void }>) {
  useLayoutEffect(() => {
    onCommit(typeAlongLines().length);
  }, [onCommit]);
  return null;
}

/** Stands in for the rail: the jump shows the Code tab and asks for a line in one click. */
function Controller({ onMountCommit }: Readonly<{ onMountCommit: (lines: number) => void }>) {
  const { revealLine } = useMemoryRoomStudy();
  const { pinFocus } = useMemoryRoomScene();
  const [show, setShow] = useState(true);
  return (
    <>
      <button tabIndex={0} type="button" onClick={() => setShow(false)}>
        hide
      </button>
      <button
        tabIndex={0}
        type="button"
        onClick={() => {
          setShow(true);
          revealLine(3);
        }}
      >
        jump
      </button>
      <button tabIndex={0} type="button" onClick={() => pinFocus({ factId: 'anchor' })}>
        pin
      </button>
      <button tabIndex={0} type="button" onClick={() => setShow(true)}>
        show
      </button>
      {show ? (
        <>
          <MemoryRoomStudyCode />
          <MountCommitProbe onCommit={onMountCommit} />
        </>
      ) : null}
    </>
  );
}

function Harness({
  onMountCommit = () => {},
}: Readonly<{ onMountCommit?: (lines: number) => void }>) {
  return (
    <MemoryRoomStudyProvider
      subject={{ itemId: 'linked-list-cycle', title: 'Linked List Cycle' }}
      rooms={[]}
      room={null}
      roomIndex={0}
      scene={scene}
    >
      <Controller onMountCommit={onMountCommit} />
    </MemoryRoomStudyProvider>
  );
}

let scrolls: Array<{ target: Element; arg: unknown }>;
const originalScrollIntoView = Element.prototype.scrollIntoView;

beforeEach(() => {
  scrolls = [];
  Element.prototype.scrollIntoView = function (this: Element, arg?: unknown) {
    scrolls.push({ target: this, arg });
  } as typeof Element.prototype.scrollIntoView;
});

afterEach(() => {
  cleanup();
  Element.prototype.scrollIntoView = originalScrollIntoView;
});

/** First mount resolves the lazy surface chunk, as the default Code tab does. */
async function mountThenHide(onMountCommit?: (lines: number) => void) {
  render(<Harness {...(onMountCommit ? { onMountCommit } : {})} />);
  await screen.findAllByText((_, el) => Boolean(el?.classList.contains('tal-line')), undefined, {
    timeout: 5000,
  });
  fireEvent.click(screen.getByText('hide'));
  expect(typeAlongLines()).toHaveLength(0);
}

describe('MemoryRoomStudyCode on the real type-along surface', () => {
  it('commits the run’s lines with the pane, never an empty surface', async () => {
    const mountCommits: number[] = [];
    await mountThenHide((lines) => mountCommits.push(lines));
    mountCommits.length = 0;

    fireEvent.click(screen.getByText('show'));
    expect(mountCommits).toEqual([SOLUTION_TEXT.split('\n').length]);
  });

  it('lands a reveal asked for before the pane mounted on the line it names', async () => {
    await mountThenHide();

    fireEvent.click(screen.getByText('jump'));
    await act(async () => {});

    const lines = typeAlongLines();
    expect(lines).toHaveLength(SOLUTION_TEXT.split('\n').length);
    expect(lines[3]!.getAttribute('data-mroom-flash')).toBe('true');
    expect(scrolls).toContainEqual({
      target: lines[3],
      arg: expect.objectContaining({ block: 'center' }),
    });
  });

  it('brings the pinned cue’s first line into view when the pane mounts', async () => {
    await mountThenHide();
    fireEvent.click(screen.getByText('pin'));

    fireEvent.click(screen.getByText('show'));
    await act(async () => {});

    const lines = typeAlongLines();
    expect(lines[0]!.getAttribute('data-mroom-hit')).toBe('true');
    expect(scrolls).toContainEqual({ target: lines[0], arg: { block: 'nearest' } });
  });

  it('re-decorates a DOM swap without rewriting marks that did not change', async () => {
    await mountThenHide();
    fireEvent.click(screen.getByText('pin'));
    fireEvent.click(screen.getByText('show'));
    await act(async () => {});

    const lines = typeAlongLines();
    expect(lines[0]!.getAttribute('data-mroom-hit')).toBe('true');
    const host = lines[0]!.parentElement!;
    const written: string[] = [];
    const attributeWrites = new MutationObserver((records) =>
      written.push(...records.map((record) => record.attributeName ?? '')),
    );
    attributeWrites.observe(host, { attributes: true, subtree: true });
    host.appendChild(document.createElement('span'));
    await act(async () => {});
    await new Promise((resolve) => setTimeout(resolve, 0));

    written.push(...attributeWrites.takeRecords().map((record) => record.attributeName ?? ''));
    attributeWrites.disconnect();
    expect(written).toEqual([]);
    expect(lines[0]!.getAttribute('data-mroom-hit')).toBe('true');
  });
});
