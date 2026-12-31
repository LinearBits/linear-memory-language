/** @vitest-environment happy-dom */
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import type { Item } from '@/content/types';
import { TWO_POINTER_MEMORY_FAMILY } from '@/content/twoPointerMemoryFamily';
import type { MemoryRoomDoor } from '@/surfaces/learning/learn/memory-rooms/useMemoryRoomWalk';

const mocks = vi.hoisted(() => ({
  openProblem: vi.fn(),
  enterCourseMap: vi.fn(),
  codeStep: vi.fn(),
  catalogLoading: false,
  neighbours: null as null | Array<{
    itemId: string;
    title: string;
    difficulty?: string;
    relation: string;
    relationLabel: string;
  }>,
  locked: new Set<string>(),
  roomed: new Set<string>(),
  roomsFlag: true,
  solved: new Set<string>(),
  familyCatalog: false,
}));

const item = (id: string, title: string, extra: Partial<Item> = {}): Item =>
  ({
    id,
    pluginId: id,
    kind: 'problem',
    title,
    tags: ['array'],
    difficulty: 'Easy',
    status: 'todo',
    prereqs: [],
    courseId: 'algo',
    topicId: 'arrays',
    ...extra,
  }) as Item;

const ITEMS: Record<string, Item> = {
  'two-sum': item('two-sum', 'Two sum', { tags: ['array', 'hash-map'] }),
  'three-sum': item('three-sum', 'Three sum', {
    tags: ['array', 'two-pointers'],
    difficulty: 'Medium',
    summary: 'Find triples that add to zero.',
  }),
  'four-sum': item('four-sum', 'Four sum', { difficulty: 'Hard' }),
  'five-sum': item('five-sum', 'Five sum', { difficulty: 'Medium' }),
};

const FAMILY_ITEMS: Record<string, Item> = Object.fromEntries(
  TWO_POINTER_MEMORY_FAMILY.map((entry) => [entry.id, item(entry.id, entry.title)]),
);

const door = (id: string): MemoryRoomDoor => ({
  itemId: id,
  pluginId: id,
  title: ITEMS[id]!.title,
  difficulty: ITEMS[id]!.difficulty,
  courseId: 'algo',
  courseTitle: 'Algorithms',
  topicId: 'arrays',
  topicTitle: 'Arrays',
  ordinal: 1,
  roomKey: id,
});

vi.mock('@/content/similarProblems', () => ({
  useSimilarProblems: () =>
    mocks.neighbours ?? [
      {
        itemId: 'three-sum',
        title: 'Three sum',
        difficulty: 'Medium',
        relation: 'echo',
        relationLabel: 'Shared code shape',
      },
      {
        itemId: 'path-neighbour',
        title: 'Path neighbour',
        difficulty: 'Easy',
        relation: 'curriculum',
        relationLabel: 'Nearby in the path',
      },
      {
        itemId: 'four-sum',
        title: 'Four sum',
        difficulty: 'Hard',
        relation: 'technique',
        relationLabel: 'Same technique',
      },
      {
        itemId: 'five-sum',
        title: 'Five sum',
        difficulty: 'Medium',
        relation: 'pattern',
        relationLabel: 'Same pattern',
      },
    ],
}));

vi.mock('@/content/catalogLive', () => ({
  useCatalog: () => {
    const available = mocks.familyCatalog ? FAMILY_ITEMS : ITEMS;
    return {
      loading: mocks.catalogLoading,
      catalog: {
        items:
          mocks.neighbours && !mocks.familyCatalog ? [ITEMS['two-sum']!] : Object.values(available),
        getItem: (id: string) => available[id],
        breadcrumb: (id: string) => ({
          item: available[id],
          course: { id: 'algo', title: 'Algorithms' },
          topic: { id: 'arrays', title: 'Arrays' },
        }),
      },
    };
  },
}));

vi.mock('@/surfaces/learning/learn/memory-rooms/useMemoryRoomWalk', () => ({
  useMemoryRoomWalk: () => ({
    door: (id: string) => (mocks.roomed.has(id) ? door(id) : undefined),
  }),
}));

vi.mock('../house/useEntitledMemoryRoomWalk', () => ({
  useEntitledMemoryRoomWalk: () => ({
    door: (id: string) => (mocks.roomed.has(id) && !mocks.locked.has(id) ? door(id) : undefined),
  }),
  useEntitledMemoryRoomWalkFrom: () => ({
    door: (id: string) => (mocks.roomed.has(id) && !mocks.locked.has(id) ? door(id) : undefined),
  }),
}));

vi.mock('../house/useMemoryRoomView', () => ({
  useMemoryRoomView: (d: MemoryRoomDoor) => ({ door: d, scene: {} }),
}));

vi.mock('../rooms/house', () => ({
  MemoryRoomSceneProvider: ({ children }: { children: React.ReactNode }) => <>{children}</>,
}));

vi.mock('../house/CodeSplit', () => ({
  CodeSplit: ({
    left,
    right,
    controlRef,
  }: {
    left: MemoryRoomDoor;
    right: MemoryRoomDoor;
    controlRef?: { current: unknown };
  }) => {
    if (controlRef) controlRef.current = { escape: () => false, step: mocks.codeStep };
    return (
      <div data-testid="code-compare">
        {left.title} | {right.title}
      </div>
    );
  },
}));

vi.mock('../house/RoomCompare', () => ({
  RoomCompare: ({
    left,
    right,
  }: {
    left: { door: MemoryRoomDoor };
    right: { door: MemoryRoomDoor };
  }) => (
    <div data-testid="room-compare">
      {left.door.title} | {right.door.title}
    </div>
  ),
}));

vi.mock('@/surfaces/learning/learn/premium/CatalogItemGate', () => ({
  useCatalogItemVerdict: () => (id: string) =>
    mocks.locked.has(id) ? { locked: true, reason: 'plan' } : { locked: false },
}));

vi.mock('@/surfaces/commerce/billing/cards/ContentLockChip', () => ({
  useLockHold: () => null,
  catalogLockPresentation: (_: unknown, verdict: { locked: boolean }) => ({
    locked: verdict.locked,
    unlock: undefined,
    ariaSuffix: verdict.locked ? ' (locked)' : '',
  }),
  ContentLockChip: () => <span data-testid="lock-chip" />,
}));

vi.mock('@/platform/config/useSiteConfigFeatures', () => ({
  useFeatureFlag: () => mocks.roomsFlag,
}));

vi.mock('@/surfaces/learning/sync/useProblemBrief', () => ({
  useProblemBrief: (target: Item, _inputs: unknown, enabled: boolean) => ({
    brief: enabled
      ? {
          statements: [`Ask of ${target.title}`, `Insight of ${target.title}`],
          pattern: 'Two pointers',
          recipe: 'sort → walk inward',
          points: [],
          cases: [],
          runnerCases: [],
        }
      : undefined,
  }),
}));

vi.mock('@/store/study', () => ({
  useLearningStateResolver: () => (target: Item) => ({
    attempted: false,
    completed: mocks.solved.has(target.id),
    mastered: false,
    status: 'todo',
    countsTowardCompletion: true,
  }),
}));

vi.mock('@/store/workspace', () => ({
  useOptionalWorkspaceNavigation: () => ({
    openProblem: mocks.openProblem,
    enterCourseMap: mocks.enterCourseMap,
  }),
}));

import { openOverlay } from '@/lib/navigation/overlayRoute';
import { ProblemSimilarDialog } from './ProblemSimilarDialog';

function renderDialog(onClose = vi.fn()) {
  render(<ProblemSimilarDialog open onClose={onClose} item={ITEMS['two-sum']!} />);
  return { onClose, dialog: screen.getByRole('dialog') };
}

const row = (dialog: HTMLElement, id: string) =>
  dialog.querySelector<HTMLButtonElement>(`.psim-row[data-item-id="${id}"]`)!;

beforeEach(() => {
  mocks.codeStep.mockReset();
  mocks.locked.clear();
  mocks.roomed.clear();
  mocks.roomsFlag = true;
  mocks.catalogLoading = false;
  mocks.neighbours = null;
  mocks.openProblem.mockReset();
  mocks.enterCourseMap.mockReset();
  mocks.familyCatalog = false;
  mocks.solved.clear();
  localStorage.clear();
});

afterEach(cleanup);

describe('ProblemSimilarDialog', () => {
  it('shows the LCA III family as 24 inference comparisons and opens the class', () => {
    mocks.familyCatalog = true;
    const onClose = vi.fn();
    const root = FAMILY_ITEMS['prep-trees-lowest-common-ancestor-of-a-binary-tree-iii']!;
    render(<ProblemSimilarDialog open onClose={onClose} item={root} />);
    const dialog = screen.getByRole('dialog');
    const rail = within(dialog).getByRole('navigation', { name: 'Similar problems' });
    expect(rail.querySelectorAll('.psim-row')).toHaveLength(24);
    expect(
      [...rail.querySelectorAll('.psim-rail__group-label')].map((label) => label.textContent),
    ).toEqual(['Level 1 · direct matches', 'Level 2 · transfer', 'Level 3 · transfer']);
    expect(rail.querySelector('.psim-row')?.getAttribute('data-item-id')).toBe(
      'prep-linked-lists-find-intersection-of-two-lists',
    );
    fireEvent.click(within(dialog).getByRole('tab', { name: /Overview/ }));
    expect(within(dialog).getByText(/How can the different private prefixes cancel/)).toBeTruthy();
    fireEvent.click(within(dialog).getByText('Check the pointer moves'));
    expect(within(dialog).getByText(/One walker traverses A then B/)).toBeTruthy();
    fireEvent.click(within(dialog).getByRole('button', { name: /Open the four-lesson class/ }));
    expect(mocks.enterCourseMap).toHaveBeenCalledWith('pointer-memory-class');
    expect(onClose).toHaveBeenCalled();
  });

  it('leads a non-root member with the problems whose pointers move the same way', () => {
    mocks.familyCatalog = true;
    render(<ProblemSimilarDialog open onClose={vi.fn()} item={FAMILY_ITEMS['two-sum-sorted']!} />);
    const rail = within(screen.getByRole('dialog')).getByRole('navigation', {
      name: 'Similar problems',
    });
    const labels = [...rail.querySelectorAll('.psim-rail__group-label')].map(
      (label) => label.textContent,
    );
    expect(labels[0]).toBe('Same move · ends walk inward');
    expect(labels).toContain('Starting room · path switching');
    expect(rail.querySelectorAll('.psim-row')).toHaveLength(24);
    const first = rail.querySelector<HTMLElement>('.psim-row')?.dataset.itemId;
    // Inside the group, the member whose code lines up best opens the split.
    expect(first).toBe('prep-arrays-trap-most-water');
    expect(first).not.toBe('prep-linked-lists-find-intersection-of-two-lists');
  });

  it('lists neighbours, opens on code, and still offers the overview', async () => {
    const { dialog } = renderDialog();
    expect(within(dialog).getByRole('heading', { name: 'Problems like Two sum' })).toBeTruthy();
    const rail = within(dialog).getByRole('navigation', { name: 'Similar problems' });
    expect(
      [...rail.querySelectorAll<HTMLElement>('.psim-row')].map((b) => b.dataset.itemId),
    ).toEqual(['three-sum', 'four-sum', 'five-sum']);
    expect(
      within(dialog)
        .getByRole('tab', { name: /Code split/ })
        .getAttribute('aria-selected'),
    ).toBe('true');
    expect(await screen.findByTestId('code-compare')).toBeTruthy();
    fireEvent.click(within(dialog).getByRole('tab', { name: /Overview/ }));
    const spine = within(dialog).getByRole('region', { name: 'Why these two are alike' });
    expect(within(spine).getByText('Shared code shape')).toBeTruthy();
    expect(
      [...rail.querySelectorAll('.psim-rail__group-label')].map((label) => label.textContent),
    ).toEqual(['Shared code shape', 'Same technique', 'Same pattern']);
    expect(rail.querySelector('.psim-rail__group + .psim-rail__group')).toBeTruthy();
    expect(rail.textContent).not.toContain('Nearby in the path');
    expect(rail.textContent).not.toContain('Path neighbour');
    expect(within(spine).getByText('One step harder')).toBeTruthy();
    expect(within(spine).getByText('Array')).toBeTruthy();
  });

  it('picks another neighbour from the rail, including with the arrow keys', () => {
    const { dialog } = renderDialog();
    fireEvent.click(within(dialog).getByRole('tab', { name: /Overview/ }));
    const first = row(dialog, 'three-sum');
    fireEvent.keyDown(first, { key: 'ArrowDown' });
    expect(row(dialog, 'four-sum').getAttribute('aria-current')).toBe('true');
    expect(within(dialog).getByText('Same technique', { selector: 'h3' })).toBeTruthy();
  });

  it('returns to the code split when a number key picks the mode', async () => {
    const { dialog } = renderDialog();
    fireEvent.click(within(dialog).getByRole('tab', { name: /Overview/ }));
    fireEvent.keyDown(row(dialog, 'three-sum'), { key: '3' });
    expect((await screen.findByTestId('code-compare')).textContent).toBe('Two sum | Three sum');
  });

  it('starts on code again after closing and reopening', async () => {
    const onClose = vi.fn();
    const view = render(<ProblemSimilarDialog open onClose={onClose} item={ITEMS['two-sum']!} />);
    fireEvent.click(screen.getByRole('tab', { name: /Overview/ }));
    view.rerender(<ProblemSimilarDialog open={false} onClose={onClose} item={ITEMS['two-sum']!} />);
    view.rerender(<ProblemSimilarDialog open onClose={onClose} item={ITEMS['two-sum']!} />);
    expect(screen.getByRole('tab', { name: /Code split/ }).getAttribute('aria-selected')).toBe(
      'true',
    );
    expect(await screen.findByTestId('code-compare')).toBeTruthy();
  });

  it('steps the code split from anywhere in the dialog with [ and ]', async () => {
    const { dialog } = renderDialog();
    fireEvent.keyDown(row(dialog, 'three-sum'), { key: '3' });
    await screen.findByTestId('code-compare');
    fireEvent.keyDown(row(dialog, 'three-sum'), { key: ']' });
    fireEvent.keyDown(within(dialog).getByRole('tab', { name: /Code split/ }), { key: '[' });
    expect(mocks.codeStep.mock.calls).toEqual([[1], [-1]]);
  });

  it('asks for rooms on both sides before splitting rooms', async () => {
    const { dialog } = renderDialog();
    fireEvent.click(within(dialog).getByRole('tab', { name: /Room split/ }));
    expect(within(dialog).getByText('Both problems need a room to compare')).toBeTruthy();

    cleanup();
    mocks.roomed.add('two-sum').add('three-sum');
    const { dialog: reopened } = renderDialog();
    fireEvent.click(within(reopened).getByRole('tab', { name: /Room split/ }));
    expect((await screen.findByTestId('room-compare')).textContent).toBe('Two sum | Three sum');
  });

  it('hides the room split while memory rooms are off', () => {
    mocks.roomsFlag = false;
    const { dialog } = renderDialog();
    expect(within(dialog).queryByRole('tab', { name: /Room split/ })).toBeNull();
  });

  it('shows a locked neighbour as locked instead of fetching its solution', () => {
    mocks.locked.add('three-sum');
    const { dialog } = renderDialog();
    fireEvent.click(within(dialog).getByRole('tab', { name: /Code split/ }));
    expect(within(dialog).getByText('Three sum is locked')).toBeTruthy();
    expect(within(dialog).getByTestId('lock-chip')).toBeTruthy();
    expect(screen.queryByTestId('code-compare')).toBeNull();
  });

  it('shows the current problem as locked when opened from a read-tier preview', () => {
    mocks.locked.add('two-sum');
    const { dialog } = renderDialog();
    fireEvent.click(within(dialog).getByRole('tab', { name: /Code split/ }));
    expect(within(dialog).getByText('Two sum is locked')).toBeTruthy();
    expect(within(dialog).getByTestId('lock-chip')).toBeTruthy();
    expect(screen.queryByTestId('code-compare')).toBeNull();
  });

  it('opens the picked neighbour in the studio and closes', () => {
    window.history.replaceState(null, '', '/learn/studio?item=two-sum');
    openOverlay('similar', 'two-sum');
    const { dialog, onClose } = renderDialog();
    fireEvent.click(within(dialog).getAllByRole('button', { name: /Open Three sum/ })[0]!);
    expect(onClose).toHaveBeenCalled();
    expect(mocks.openProblem).toHaveBeenCalledWith('three-sum', { replace: true });
  });

  it('reads the two approaches across, marking the rows they share', () => {
    const { dialog } = renderDialog();
    fireEvent.click(within(dialog).getByRole('tab', { name: /Approach split/ }));
    const table = within(dialog).getByRole('table', { name: 'The two approaches, side by side' });
    expect(within(table).getByText('Ask of Two sum')).toBeTruthy();
    expect(within(table).getByText('Ask of Three sum')).toBeTruthy();
    const pattern = within(table)
      .getByRole('rowheader', { name: /Pattern/ })
      .closest('[role="row"]');
    expect(pattern?.getAttribute('data-same')).toBe('true');
    expect(within(table).getAllByText('walk inward')).toHaveLength(2);
  });

  it('filters the rail by relation', () => {
    const { dialog } = renderDialog();
    fireEvent.click(within(dialog).getByRole('tab', { name: /Overview/ }));
    fireEvent.click(
      within(within(dialog).getByRole('group', { name: 'Show' })).getByRole('button', {
        name: /Same technique/,
      }),
    );
    expect(
      [...dialog.querySelectorAll<HTMLElement>('.psim-row')].map((b) => b.dataset.itemId),
    ).toEqual(['four-sum']);
    expect(dialog.querySelector('.psim-rail__group + .psim-rail__group')).toBeNull();
    expect(within(dialog).getByText('Same technique', { selector: 'h3' })).toBeTruthy();
  });

  it('marks solved neighbours in the rail', () => {
    mocks.solved.add('four-sum');
    const { dialog } = renderDialog();
    expect(row(dialog, 'four-sum').dataset.progress).toBe('solved');
    expect(row(dialog, 'four-sum').textContent).toContain('Solved');
    expect(row(dialog, 'three-sum').dataset.progress).toBe('todo');
  });

  it('filters by progress, clears the comparison when empty and restores all results', () => {
    mocks.solved.add('four-sum');
    const { dialog } = renderDialog();
    const progress = within(dialog).getByRole('combobox', { name: 'Filter by progress or access' });
    fireEvent.change(progress, { target: { value: 'solved' } });
    expect(dialog.querySelectorAll('.psim-row')).toHaveLength(1);
    expect(row(dialog, 'four-sum').getAttribute('aria-current')).toBe('true');
    fireEvent.change(progress, { target: { value: 'attempted' } });
    expect(within(dialog).getByText('No matching comparisons')).toBeTruthy();
    fireEvent.keyDown(dialog, { key: 'o' });
    expect(mocks.openProblem).not.toHaveBeenCalled();
    fireEvent.click(within(dialog).getByRole('button', { name: 'Reset filters' }));
    expect(dialog.querySelectorAll('.psim-row').length).toBeGreaterThan(1);
  });

  it('opens the picked neighbour with the O key', () => {
    const { dialog } = renderDialog();
    fireEvent.keyDown(row(dialog, 'three-sum'), { key: 'o' });
    expect(mocks.openProblem).toHaveBeenCalledWith('three-sum', undefined);
  });

  it('shows a loading message instead of an empty state while the live catalog is still loading', () => {
    mocks.neighbours = [];
    mocks.catalogLoading = true;
    const { dialog } = renderDialog();
    expect(within(dialog).getByRole('status').textContent).toBe('Finding similar problems…');
    expect(within(dialog).queryByText('No similar problems yet')).toBeNull();
  });

  it('filters a large family rail by search, focuses with /, and clears on Escape first', () => {
    mocks.familyCatalog = true;
    const onClose = vi.fn();
    render(
      <ProblemSimilarDialog
        open
        onClose={onClose}
        item={FAMILY_ITEMS['prep-trees-lowest-common-ancestor-of-a-binary-tree-iii']!}
      />,
    );
    const dialog = screen.getByRole('dialog');
    const search = within(dialog).getByRole('searchbox', { name: 'Filter similar problems' });
    fireEvent.keyDown(dialog, { key: '/' });
    expect(document.activeElement).toBe(search);

    fireEvent.change(search, { target: { value: 'zzzz-no-match' } });
    expect(within(dialog).getByText(/No problems match/)).toBeTruthy();

    fireEvent.keyDown(dialog, { key: 'Escape' });
    expect((search as HTMLInputElement).value).toBe('');
    expect(onClose).not.toHaveBeenCalled();

    fireEvent.change(search, { target: { value: 'intersection' } });
    expect(dialog.querySelectorAll('.psim-row').length).toBeGreaterThan(0);
    expect(dialog.querySelectorAll('.psim-row').length).toBeLessThan(24);
  });

  it('keeps swap consistent across Approach split and Overview without dropping content', () => {
    const { dialog } = renderDialog();
    fireEvent.click(within(dialog).getByRole('tab', { name: /Approach split/ }));
    const swapBtn = within(dialog).getByRole('button', { name: /Swap sides/ });
    expect(swapBtn.getAttribute('aria-pressed')).toBe('false');
    fireEvent.click(swapBtn);
    expect(swapBtn.getAttribute('aria-pressed')).toBe('true');

    const headers = [...dialog.querySelectorAll('.psim-approach__row--head [role="columnheader"]')];
    expect(headers[1]?.textContent).toBe('Three sum');
    expect(headers[2]?.textContent).toBe('Two sum');

    fireEvent.click(within(dialog).getByRole('tab', { name: /Overview/ }));
    const plates = [...dialog.querySelectorAll('.psim-plate__title')].map((el) => el.textContent);
    expect(plates).toEqual(['Three sum', 'Two sum']);
  });

  it('disables comparison mode tabs when a problem has no similar neighbours', () => {
    mocks.neighbours = [];
    const { dialog } = renderDialog();
    expect(within(dialog).getByText('No similar problems yet')).toBeTruthy();
    const tabs = within(dialog).getAllByRole('tab') as HTMLButtonElement[];
    expect(tabs.every((tab) => tab.disabled)).toBe(true);
  });

  it('strips redundant Level prefixes inside grouped family rows', () => {
    mocks.familyCatalog = true;
    render(
      <ProblemSimilarDialog
        open
        onClose={vi.fn()}
        item={FAMILY_ITEMS['prep-trees-lowest-common-ancestor-of-a-binary-tree-iii']!}
      />,
    );
    const rail = within(screen.getByRole('dialog')).getByRole('navigation', {
      name: 'Similar problems',
    });
    const relationTexts = [...rail.querySelectorAll('.psim-row__relation')].map(
      (el) => el.textContent,
    );
    expect(relationTexts.some((text) => /^Level \d+/.test(text ?? ''))).toBe(false);
  });

  it('resets filters, search, mode, and swap when the item changes while open', () => {
    const onClose = vi.fn();
    const view = render(<ProblemSimilarDialog open onClose={onClose} item={ITEMS['two-sum']!} />);
    const dialog = screen.getByRole('dialog');
    fireEvent.click(within(dialog).getByRole('tab', { name: /Approach split/ }));
    fireEvent.click(within(dialog).getByRole('button', { name: /Swap sides/ }));
    fireEvent.change(within(dialog).getByRole('combobox', { name: 'Filter by progress or access' }), {
      target: { value: 'solved' },
    });

    view.rerender(<ProblemSimilarDialog open onClose={onClose} item={ITEMS['three-sum']!} />);
    expect(
      within(screen.getByRole('dialog'))
        .getByRole('tab', { name: /Code split/ })
        .getAttribute('aria-selected'),
    ).toBe('true');
    expect(
      (
        within(screen.getByRole('dialog')).getByRole('combobox', {
          name: 'Filter by progress or access',
        }) as HTMLSelectElement
      ).value,
    ).toBe('all');
  });
});
