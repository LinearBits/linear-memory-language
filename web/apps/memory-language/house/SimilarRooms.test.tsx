/** @vitest-environment happy-dom */
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import type { ReactNode } from 'react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

// The catalog's kinship graph is not the subject here: this suite is about
// what the panel does with neighbours it cannot show as plain rows.
const similar = vi.hoisted(() => ({
  list: [] as { itemId: string; relation: string; relationLabel: string }[],
}));
vi.mock('@/content/similarProblems', () => ({
  similarProblemsFor: () => similar.list,
  useSimilarProblems: () => similar.list,
}));

import { setLiveCatalog } from '@/content/catalogStore';
import { staticCatalog } from '@/content/staticCatalog';
import type { AppRuntime } from '@/lib/runtime/appRuntimeTypes';
import { createTestRuntime } from '@/lib/runtime/createAppRuntime';
import { RuntimeProvider } from '@/lib/runtime/RuntimeContext';
import { SimilarRooms, type SimilarRoomEntry } from './SimilarRooms';
import {
  buildMemoryRoomWalk,
  type MemoryRoomDoor,
} from '@/surfaces/learning/learn/memory-rooms/useMemoryRoomWalk';
import type { EntitledMemoryRoomWalk } from './useEntitledMemoryRoomWalk';

const NEIGHBOUR_ID = 'prep-arrays-two-sum';

const DOOR: MemoryRoomDoor = {
  itemId: 'two-sum-sorted',
  pluginId: undefined,
  title: 'Two sum II (sorted)',
  difficulty: 'Medium',
  courseId: 'arrays',
  courseTitle: 'Arrays',
  topicId: 'searching',
  topicTitle: 'Searching',
  ordinal: 1,
  roomKey: 'two-sum-sorted',
};

function walkWith(withheld: number): EntitledMemoryRoomWalk {
  return {
    ...buildMemoryRoomWalk([DOOR]),
    total: 1 + withheld,
    withheld,
    freeAccountRooms: 1,
    freeAccountDoors: [DOOR],
    limit: withheld ? 'sign-in' : 'none',
  };
}

let runtime: AppRuntime;
const wrapper = ({ children }: { children: ReactNode }) => (
  <RuntimeProvider runtime={runtime}>{children}</RuntimeProvider>
);

function renderPanel(withheld: number) {
  return render(
    <RuntimeProvider runtime={runtime}>
      <SimilarRooms
        door={DOOR}
        walk={walkWith(withheld)}
        onOpen={vi.fn()}
        onCompareRoom={vi.fn()}
        onCompareCode={vi.fn()}
      />
    </RuntimeProvider>,
  );
}

beforeEach(() => {
  runtime = createTestRuntime();
  similar.list = [];
  // The full house resolves withheld neighbours against the live catalog.
  setLiveCatalog(staticCatalog, 'static', runtime);
});
afterEach(cleanup);

describe('SimilarRooms', () => {
  it('keeps a neighbour outside the old free walk as an open row', () => {
    similar.list = [{ itemId: NEIGHBOUR_ID, relation: 'pattern', relationLabel: 'Same pattern' }];
    renderPanel(380);

    expect(screen.getByText('Same pattern')).toBeTruthy();
    expect(screen.queryByText(/, locked/)).toBeNull();
    expect(screen.queryByText(/That is unusual/)).toBeNull();
    // A sheet, not a page: one door in the header, no repeated instruction
    // under every title.
    expect(screen.getByText('1 door')).toBeTruthy();
    expect(screen.queryByText(/Open this door to load/)).toBeNull();
  });

  it('keeps curriculum neighbours out of Solved alike', () => {
    similar.list = [{ itemId: NEIGHBOUR_ID, relation: 'curriculum', relationLabel: 'Next up' }];
    const { container } = renderPanel(380);

    expect(container.querySelectorAll('li.mroom-similar__row')).toHaveLength(0);
    expect(screen.queryByText('Next up')).toBeNull();
    expect(screen.getByText(/That is unusual, and worth trusting/)).toBeTruthy();
  });

  it('calls a genuinely empty kinship unusual, for every viewer', () => {
    // Withheld neighbours render as locked rows now, so an EMPTY list means no
    // roomed kin exists — the honest reading no longer depends on the walk.
    renderPanel(380);
    expect(screen.getByText(/That is unusual, and worth trusting/)).toBeTruthy();
  });

  it('keeps the real finding when the whole house was searched', () => {
    renderPanel(0);

    expect(screen.getByText(/That is unusual, and worth trusting/)).toBeTruthy();
  });

  it('opens a neighbour or holds it beside this room', () => {
    similar.list = [{ itemId: NEIGHBOUR_ID, relation: 'pattern', relationLabel: 'Same pattern' }];
    const onOpen = vi.fn();
    const onCompareRoom = vi.fn();
    const onCompareCode = vi.fn();
    render(
      <SimilarRooms
        door={DOOR}
        walk={walkWith(380)}
        onOpen={onOpen}
        onCompareRoom={onCompareRoom}
        onCompareCode={onCompareCode}
      />,
      { wrapper },
    );

    fireEvent.click(screen.getByRole('button', { name: /Same pattern/ }));
    expect(onOpen).toHaveBeenCalledWith(NEIGHBOUR_ID);
    fireEvent.click(screen.getByRole('button', { name: /Compare this room/ }));
    expect(onCompareRoom).toHaveBeenCalledWith(NEIGHBOUR_ID);
    fireEvent.click(screen.getByRole('button', { name: /Compare this solution/ }));
    expect(onCompareCode).toHaveBeenCalledWith(NEIGHBOUR_ID);
  });

  it('marks each row with its item id and names the relation with an icon and text', () => {
    similar.list = [{ itemId: NEIGHBOUR_ID, relation: 'pattern', relationLabel: 'Same pattern' }];
    const { container } = renderPanel(380);

    const row = container.querySelector(`li.mroom-similar__row[data-item-id="${NEIGHBOUR_ID}"]`);
    expect(row).toBeTruthy();
    const chip = row!.querySelector('small[data-relation="Same pattern"]');
    expect(chip?.textContent).toBe('Same pattern');
    expect(chip?.querySelector('svg[aria-hidden="true"]')).toBeTruthy();
    // The relation stays inside the open button's name.
    expect(screen.getByRole('button', { name: /Same pattern/ })).toBeTruthy();
  });

  it('renders row extras inside each row, after its actions', () => {
    similar.list = [{ itemId: NEIGHBOUR_ID, relation: 'pattern', relationLabel: 'Same pattern' }];
    const renderRowExtras = vi.fn((entry: SimilarRoomEntry) => (
      <span data-testid="extras">
        {entry.relation} · {entry.door.itemId} · {entry.lock.locked ? 'locked' : 'open'}
      </span>
    ));
    render(
      <SimilarRooms
        door={DOOR}
        walk={walkWith(380)}
        onOpen={vi.fn()}
        onCompareRoom={vi.fn()}
        onCompareCode={vi.fn()}
        renderRowExtras={renderRowExtras}
      />,
      { wrapper },
    );

    const extras = screen.getByTestId('extras');
    expect(extras.textContent).toBe(`pattern · ${NEIGHBOUR_ID} · open`);
    const row = extras.closest('li.mroom-similar__row');
    expect(row?.getAttribute('data-item-id')).toBe(NEIGHBOUR_ID);
    expect(row?.lastElementChild).toBe(extras);
    expect(extras.previousElementSibling?.classList.contains('mroom-similar__actions')).toBe(true);
  });

  it('keeps the Remembered alike note unless a computed body replaces it', () => {
    const { unmount } = renderPanel(0);
    expect(screen.getByText(/Authored collision cues stay private to each room/)).toBeTruthy();
    unmount();

    render(
      <SimilarRooms
        door={DOOR}
        walk={walkWith(0)}
        onOpen={vi.fn()}
        onCompareRoom={vi.fn()}
        onCompareCode={vi.fn()}
        rememberedAlike={<p>Computed collisions</p>}
      />,
      { wrapper },
    );
    const heading = screen.getByRole('heading', { name: /Remembered alike/ });
    const section = heading.closest('section')!;
    expect(section.textContent).toContain('Computed collisions');
    expect(section.textContent).toContain('Rooms that share this one’s picture');
    expect(screen.queryByText(/Authored collision cues stay private to each room/)).toBeNull();
  });

  it('lists a room once when two neighbours are names for the same door', () => {
    const twin: MemoryRoomDoor = {
      ...DOOR,
      itemId: 'coin-change',
      pluginId: 'imp-59-coin-change',
      title: 'Coin change',
      ordinal: 2,
      roomKey: 'coin-change',
    };
    similar.list = [
      { itemId: 'coin-change', relation: 'pattern', relationLabel: 'Same pattern' },
      { itemId: 'imp-59-coin-change', relation: 'curriculum', relationLabel: 'Next up' },
    ];
    const { container } = render(
      <SimilarRooms
        door={DOOR}
        walk={{ ...walkWith(0), ...buildMemoryRoomWalk([DOOR, twin]) }}
        onOpen={vi.fn()}
        onCompareRoom={vi.fn()}
        onCompareCode={vi.fn()}
      />,
      { wrapper },
    );

    expect(container.querySelectorAll('li.mroom-similar__row')).toHaveLength(1);
    expect(screen.getByText('1 door')).toBeTruthy();
  });
});
