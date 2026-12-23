/** @vitest-environment happy-dom */
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { MemoryRoomPhotoStage } from '../../rooms/house';
import {
  useMemoryRoomScene,
  useMemoryRoomStudyActivity,
  type MemoryRoomSceneSpec,
} from '../../rooms/houseConsole';
import { MemoryRoomStudyProvider } from '../../rooms/study/MemoryRoomStudyProvider';
import { consoleTabId } from '../console/consoleContext';
import { CodeFace } from './CodeFace';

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
          <span className="piece-code-text">{line}</span>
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

/** What the scene is pointing at, and ways into recall and the dots drill. */
function SceneProbe() {
  const { activeFocus, setMode } = useMemoryRoomScene();
  const { dotsDrill, setDotsDrill } = useMemoryRoomStudyActivity();
  return (
    <p data-testid="probe" data-focus={activeFocus?.factId ?? 'none'}>
      <button tabIndex={0} type="button" onClick={() => setMode('recall')}>
        Recall
      </button>
      <button tabIndex={0} type="button" onClick={() => setDotsDrill(!dotsDrill)}>
        Drill
      </button>
    </p>
  );
}

function Harness({ onCompareSimilar = () => {} }: Readonly<{ onCompareSimilar?: () => void }>) {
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
      <SceneProbe />
      <CodeFace active onCompareSimilar={onCompareSimilar} />
    </MemoryRoomStudyProvider>
  );
}

const hotspot = (id: string) =>
  document.querySelector(`.memory-room-photo-stage__hotspot[id$="-hotspot-${id}"]`);
const line = (index: number) =>
  document.querySelectorAll<HTMLElement>('.mroom-code-pane__source .piece-code-line')[index]!;
const face = () => document.querySelector<HTMLElement>('.mroom-codeface')!;

beforeEach(() => {
  Object.defineProperty(Element.prototype, 'scrollIntoView', {
    configurable: true,
    writable: true,
    value: vi.fn(),
  });
});

afterEach(() => {
  cleanup();
  Reflect.deleteProperty(Element.prototype, 'scrollIntoView');
});

describe('CodeFace', () => {
  it('holds the solution region, the lexical count and the lanes in it', async () => {
    render(<Harness />);
    const region = screen.getByRole('region', { name: 'Reference solution for Linked List Cycle' });
    await within(region).findByText('slow := head');
    expect(region.classList.contains('mroom-console__code')).toBe(true);

    const head = document.querySelector('.mroom-codeface__head')!;
    expect(head.textContent).toMatch(/7 lines mention a room sign/);
    expect(face().textContent).not.toMatch(/implement/i);
    const legend = screen.getByRole('list', { name: 'Sign lanes in this solution' });
    expect(
      within(legend)
        .getAllByRole('listitem')
        .map((item) => item.textContent),
    ).toEqual(['Act', 'Data', 'Twist']);
    expect(document.querySelectorAll('.mroom-ruler__tick')).toHaveLength(7);
  });

  it('lights the dot of the sign a line mentions while the pointer rests on that line', async () => {
    render(<Harness />);
    await screen.findByText('slow := head');
    expect(hotspot('walkers')?.getAttribute('data-active')).toBe('false');

    fireEvent.pointerOver(line(0).firstElementChild!);
    expect(hotspot('walkers')?.getAttribute('data-active')).toBe('true');
    expect(face().dataset.focusSlot).toBe('anchor');

    // Token to token, and line to line of the same sign, keeps the preview.
    fireEvent.pointerOut(line(0).firstElementChild!, { relatedTarget: line(1) });
    fireEvent.pointerOver(line(1));
    expect(hotspot('walkers')?.getAttribute('data-active')).toBe('true');

    fireEvent.pointerOut(line(1), { relatedTarget: line(2) });
    fireEvent.pointerOver(line(2));
    expect(hotspot('walkers')?.getAttribute('data-active')).toBe('false');
    expect(hotspot('book')?.getAttribute('data-active')).toBe('true');

    fireEvent.pointerOut(line(2), { relatedTarget: document.body });
    expect(hotspot('book')?.getAttribute('data-active')).toBe('false');
    expect(face().dataset.focusSlot).toBeUndefined();
  });

  it('lets the preview go on a line no sign mentions, without leaving the face', async () => {
    render(<Harness />);
    await screen.findByText('slow := head');
    fireEvent.pointerOver(line(5));
    expect(hotspot('walkers')?.getAttribute('data-active')).toBe('true');

    fireEvent.pointerOut(line(5), { relatedTarget: line(6) });
    fireEvent.pointerOver(line(6));
    expect(hotspot('walkers')?.getAttribute('data-active')).toBe('false');

    // And back onto the same sign previews it again.
    fireEvent.pointerOver(line(5));
    expect(hotspot('walkers')?.getAttribute('data-active')).toBe('true');
  });

  it('previews nothing in recall, where the count and the lanes are put away', async () => {
    render(<Harness />);
    await screen.findByText('slow := head');
    fireEvent.click(screen.getByRole('button', { name: 'Recall' }));
    await screen.findByText('Code covered for recall');
    expect(document.querySelector('.mroom-codeface__count')).toBeNull();
    expect(screen.queryByRole('list', { name: 'Sign lanes in this solution' })).toBeNull();
    expect(document.querySelector('.mroom-ruler')).toBeNull();
    fireEvent.pointerOver(document.querySelector('.mroom-code-pane__cover')!);
    expect(screen.getByTestId('probe').dataset.focus).toBe('none');
  });

  it('lights the same line again after Escape lets its preview go', async () => {
    render(<Harness />);
    await screen.findByText('slow := head');
    fireEvent.pointerOver(line(0).firstElementChild!);
    expect(hotspot('walkers')?.getAttribute('data-active')).toBe('true');

    fireEvent.keyDown(document, { key: 'Escape' });
    expect(screen.getByTestId('probe').dataset.focus).toBe('none');

    fireEvent.pointerOver(line(0));
    expect(hotspot('walkers')?.getAttribute('data-active')).toBe('true');
  });

  it('previews nothing while the dots are sealed, and lights the line once they are back', async () => {
    render(<Harness />);
    await screen.findByText('slow := head');
    fireEvent.click(screen.getByRole('button', { name: 'Drill' }));
    fireEvent.pointerOver(line(0).firstElementChild!);
    expect(screen.getByTestId('probe').dataset.focus).toBe('none');

    fireEvent.click(screen.getByRole('button', { name: 'Drill' }));
    fireEvent.pointerOver(line(0));
    expect(hotspot('walkers')?.getAttribute('data-active')).toBe('true');
  });

  it('ignores lines no sign mentions', async () => {
    render(<Harness />);
    await screen.findByText('slow := head');
    fireEvent.pointerOver(line(6));
    for (const id of ['walkers', 'book', 'face']) {
      expect(hotspot(id)?.getAttribute('data-active')).toBe('false');
    }
  });

  it('hands off to the Similar face', async () => {
    const onCompareSimilar = vi.fn();
    render(<Harness onCompareSimilar={onCompareSimilar} />);
    fireEvent.click(screen.getByRole('button', { name: 'Compare with a similar solution →' }));
    expect(onCompareSimilar).toHaveBeenCalledTimes(1);
  });

  it('hands a keyboard focus on the hand-off to the Similar tab, not to the inert face', () => {
    render(
      <>
        <button type="button" role="tab" id={consoleTabId('similar')} tabIndex={-1}>
          Similar
        </button>
        <Harness />
      </>,
    );
    const compare = screen.getByRole('button', { name: 'Compare with a similar solution →' });
    compare.focus();
    fireEvent.click(compare);
    expect(document.activeElement).toBe(screen.getByRole('tab', { name: 'Similar' }));
  });

  it('leaves focus alone when the hand-off was not focused (a pointer that does not focus buttons)', () => {
    render(
      <>
        <button type="button" role="tab" id={consoleTabId('similar')} tabIndex={-1}>
          Similar
        </button>
        <Harness />
      </>,
    );
    fireEvent.click(screen.getByRole('button', { name: 'Compare with a similar solution →' }));
    expect(document.activeElement).toBe(document.body);
  });
});
