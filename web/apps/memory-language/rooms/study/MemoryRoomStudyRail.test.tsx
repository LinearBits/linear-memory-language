/** @vitest-environment happy-dom */
import { act, cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { useState } from 'react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { useMemoryRoomScene } from '../decoder/MemoryRoomSceneProvider';
import type { MemoryRoomSceneSpec } from '@/surfaces/learning/learn/memory-room/decoder/types';
import { MemoryRoomStudyProvider } from './MemoryRoomStudyProvider';
import {
  MemoryRoomStudyRail,
  MemoryRoomStudyRailProvider,
  MemoryRoomStudyRailTabs,
} from './MemoryRoomStudyRail';
import { MemoryRoomStudyToolbar } from './MemoryRoomStudyToolbar';
import { resetMemoryRoomRecallLogForTests } from '@/surfaces/learning/learn/memory-room/study/recallGrades';
import { resetMemoryRoomStudyPrefsForTests, writeAnnotationsPref } from './studyPrefs';

vi.mock('@/styles/ensureThemeCss', () => ({
  ensureThemeShellCssLoaded: () => Promise.resolve(),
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

vi.mock('@/platform/api/contentApi', () => ({
  pullContentProblem: () => Promise.resolve(null),
}));

// A full recall grades the room's FSRS card; `refuse` makes the server turn it down.
const reviewGrade = vi.hoisted(() => ({ refuse: null as string | null, posted: 0 }));
vi.mock('@/store/persistence/srs', async (importOriginal) => ({
  ...(await importOriginal<typeof import('@/store/persistence/srs')>()),
  canPostReviewGrade: () => reviewGrade.refuse !== null,
  gradeDueReviewRating: async () => {
    reviewGrade.posted += 1;
    return { ok: false, status: 429, error: reviewGrade.refuse ?? '' };
  },
}));

/**
 * `guest`: notes save in this browser. `readOnly`: nowhere to save (a staff
 * view). `pending`: identity has not settled, so no verdict is shown yet.
 */
const personalization = vi.hoisted(() => ({
  viewer: 'actual' as 'actual' | 'guest' | 'readOnly' | 'pending',
  requireAccount: vi.fn(() => false),
}));
vi.mock('@/hooks/usePersonalizationAccess', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@/hooks/usePersonalizationAccess')>();
  return {
    ...actual,
    usePersonalizationAccess: (...args: Parameters<typeof actual.usePersonalizationAccess>) => {
      const access = actual.usePersonalizationAccess(...args);
      const viewer = personalization.viewer;
      if (viewer === 'actual') return access;
      return {
        ...access,
        canMark: false,
        canSave: viewer === 'guest',
        savesToAccount: false,
        needsSignIn: true,
        pending: viewer === 'pending',
        planUnresolved: viewer === 'pending',
        requireAccount: personalization.requireAccount,
      };
    },
  };
});

const scene = {
  key: 'n-queens:primary',
  assetPath: 'memory-scenes/problems/backtracking/n-queens.webp',
  grammar: 'v2.0',
  verification: 'authored',
  status: 'verified',
  plateAlignment: 'legacy',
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
      beaconId: 'pruning-shears',
      beaconName: 'Pruning shears',
      beaconMeaning: 'Reject a branch the moment a constraint fails.',
    },
  ],
  facts: [
    { id: 'rug', slot: 'rug', label: 'Rug', value: 'Hard red rug' },
    { id: 'climb', slot: 'climb', label: 'Climb', value: 'Stairs splitting at every landing' },
    { id: 'turn', slot: 'turn', label: 'Turn', value: 'Prune before you descend' },
    {
      id: 'oddity',
      slot: 'oddity',
      label: 'Impossible detail',
      value: 'Red routes vanish before they are walked',
    },
    { id: 'data', slot: 'data', label: 'Data', value: 'Queens on a board' },
    {
      id: 'anchor',
      slot: 'anchor',
      label: 'Anchor',
      value: 'Ness closes unsafe routes',
      detail: 'Prune immediately after a conflict.',
      code: 'Skip a choice when `is_safe(row, col)` fails, then `backtrack(row + 1)`.',
    },
    { id: 'setting', slot: 'setting', label: 'Room', value: 'The Pruning Conservatory' },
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
      code: 'Skip a choice when `is_safe(row, col)` fails, then `backtrack(row + 1)`.',
    },
  ],
  probe: {
    room: 'The Pruning Conservatory',
    who: 'Ness placed a queen and closed unsafe routes.',
    impossible: 'Red routes vanished before anyone walked them.',
    means: 'Reject a branch as soon as a constraint fails.',
  },
} satisfies MemoryRoomSceneSpec;

const unverified = {
  ...scene,
  key: 'n-queens:draft',
  status: 'needs-review',
  hotspots: [],
} satisfies MemoryRoomSceneSpec;

const subject = { itemId: 'n-queens', title: 'N-Queens', difficulty: 'hard' };

function CoverButton() {
  const { setMode } = useMemoryRoomScene();
  return (
    <button tabIndex={0} type="button" onClick={() => setMode('recall')}>
      Cover from outside
    </button>
  );
}

function renderRail(
  props: Readonly<{
    spec?: MemoryRoomSceneSpec;
    extraTabs?: React.ComponentProps<typeof MemoryRoomStudyRail>['extraTabs'];
    defaultTab?: string;
    tab?: string;
    onTabChange?: (id: string) => void;
  }> = {},
) {
  return render(
    <MemoryRoomStudyProvider
      subject={subject}
      rooms={[]}
      room={null}
      roomIndex={0}
      scene={props.spec ?? scene}
      withSolution="never"
    >
      <CoverButton />
      <MemoryRoomStudyRail
        {...(props.extraTabs ? { extraTabs: props.extraTabs } : {})}
        {...(props.defaultTab ? { defaultTab: props.defaultTab } : {})}
        {...(props.tab ? { tab: props.tab } : {})}
        {...(props.onTabChange ? { onTabChange: props.onTabChange } : {})}
      />
    </MemoryRoomStudyProvider>,
  );
}

const tabs = () => within(screen.getByRole('tablist', { name: 'Room' })).getAllByRole('tab');

afterEach(() => {
  cleanup();
  personalization.viewer = 'actual';
  personalization.requireAccount.mockClear();
  resetMemoryRoomStudyPrefsForTests();
  resetMemoryRoomRecallLogForTests();
});

describe('MemoryRoomStudyRail', () => {
  it('renders the room tabs plus host extras, and switches to an extra tab', () => {
    renderRail({
      extraTabs: [{ id: 'similar', label: 'Similar', content: <p>Similar rooms here</p> }],
    });
    expect(tabs().map((tab) => tab.textContent)).toEqual([
      'Cast',
      'Clues',
      'Recall',
      'Notes',
      'About',
      'Similar',
    ]);
    expect(tabs().every((tab) => tab.querySelector('svg'))).toBe(true);
    fireEvent.click(screen.getByRole('tab', { name: 'Similar' }));
    expect(screen.getByRole('tab', { name: 'Similar' }).getAttribute('aria-selected')).toBe('true');
    expect(screen.getByRole('tabpanel').textContent).toContain('Similar rooms here');
  });

  it('opens Notes without a lock for a guest, whose notes save in this browser', () => {
    personalization.viewer = 'guest';
    renderRail();
    const notes = screen.getByRole('tab', { name: 'Notes' });
    expect(notes.querySelector('[data-pro-lock]')).toBeNull();
    expect(tabs().filter((tab) => tab.querySelector('[data-pro-lock]'))).toHaveLength(0);
    fireEvent.click(notes);
    expect(personalization.requireAccount).not.toHaveBeenCalled();
    expect(notes.getAttribute('aria-selected')).toBe('true');
  });

  it('shows no lock on Notes while the plan is still settling', () => {
    personalization.viewer = 'pending';
    renderRail();
    expect(screen.getByRole('tab', { name: 'Notes' }).querySelector('[data-pro-lock]')).toBeNull();
    expect(screen.queryByRole('tab', { name: 'Notes (locked)' })).toBeNull();
  });

  it('pins the lock to the Notes tab only for a viewer who cannot save notes', () => {
    personalization.viewer = 'readOnly';
    renderRail();
    const notes = screen.getByRole('tab', { name: 'Notes (locked)' });
    expect(notes.querySelector('.lucide-sticky-note')).toBeTruthy();
    expect(notes.querySelector('[data-pro-lock]')).toBeTruthy();
    expect(
      tabs().filter((tab) => tab !== notes && tab.querySelector('[data-pro-lock]')),
    ).toHaveLength(0);
  });

  it('asks for an account instead of opening Notes a viewer cannot save', () => {
    personalization.viewer = 'readOnly';
    renderRail();
    const notes = screen.getByRole('tab', { name: 'Notes (locked)' });
    fireEvent.click(notes);
    expect(personalization.requireAccount).toHaveBeenCalledTimes(1);
    expect(notes.getAttribute('aria-selected')).toBe('false');
  });

  it('shows no lock on Notes for a viewer who keeps notes', () => {
    renderRail();
    expect(screen.getByRole('tab', { name: 'Notes' }).querySelector('[data-pro-lock]')).toBeNull();
  });

  it('notifies the host when the selected tab changes', () => {
    const onTabChange = vi.fn();
    renderRail({
      extraTabs: [{ id: 'similar', label: 'Similar', content: <p>Similar rooms here</p> }],
      onTabChange,
    });
    fireEvent.click(screen.getByRole('tab', { name: 'Similar' }));
    expect(onTabChange).toHaveBeenCalledWith('similar');
  });

  it('opens a sheet tab as a dismissible dialog over the last panel', () => {
    renderRail({
      extraTabs: [
        {
          id: 'similar',
          label: 'Similar',
          presentation: 'sheet',
          content: <p>Similar rooms here</p>,
        },
      ],
    });
    fireEvent.click(screen.getByRole('tab', { name: 'Similar' }));

    const sheet = screen.getByRole('dialog', { name: 'Similar rooms' });
    expect(sheet.textContent).toContain('Similar rooms here');
    expect(screen.getByRole('tabpanel').textContent).toContain('Characters in this scene');
    expect(screen.getByRole('tab', { name: 'Similar' }).getAttribute('aria-selected')).toBe('true');

    fireEvent.click(screen.getByRole('button', { name: 'Close' }));
    expect(screen.queryByRole('dialog', { name: 'Similar rooms' })).toBeNull();
    expect(screen.getByRole('tab', { name: 'Cast' }).getAttribute('aria-selected')).toBe('true');
  });

  it('keeps the host-owned tab until the host changes it', () => {
    const onTabChange = vi.fn();
    renderRail({
      extraTabs: [{ id: 'similar', label: 'Similar', content: <p>Similar rooms here</p> }],
      tab: 'clues',
      onTabChange,
    });
    fireEvent.click(screen.getByRole('tab', { name: 'Similar' }));
    expect(onTabChange).toHaveBeenCalledWith('similar');
    expect(screen.getByRole('tab', { name: 'Clues' }).getAttribute('aria-selected')).toBe('true');
    expect(screen.getByRole('tab', { name: 'Similar' }).getAttribute('aria-selected')).toBe(
      'false',
    );
  });

  it('roves tabindex and moves selection with ArrowRight', () => {
    renderRail();
    const [cast, clues] = tabs() as [HTMLElement, HTMLElement];
    expect(cast.getAttribute('tabindex')).toBe('0');
    expect(clues.getAttribute('tabindex')).toBe('-1');

    cast.focus();
    fireEvent.keyDown(cast, { key: 'ArrowRight' });

    expect(clues.getAttribute('aria-selected')).toBe('true');
    expect(clues.getAttribute('tabindex')).toBe('0');
    expect(cast.getAttribute('tabindex')).toBe('-1');
    expect(document.activeElement).toBe(clues);
    expect(screen.getByText('Room sentence')).toBeTruthy();
  });

  it('lists the room sentence in grammar order and pins a clue with its inferred code', () => {
    renderRail({ defaultTab: 'clues' });
    expect(screen.getByText('Room sentence')).toBeTruthy();
    const chips = screen
      .getAllByRole('listitem')
      .filter((item) => item.classList.contains('mroom-rail__clue'))
      .map((item) => item.querySelector('small')?.textContent);
    expect(chips).toEqual(['Setting', 'Anchor', 'Data', 'Oddity', 'Turn', 'Climb', 'Rug']);

    const anchor = screen.getByRole('button', { name: /Ness closes unsafe routes/ });
    expect(anchor.getAttribute('aria-pressed')).toBe('false');
    expect(screen.queryByText('Infers')).toBeNull();

    fireEvent.click(anchor);
    expect(anchor.getAttribute('aria-pressed')).toBe('true');
    expect(screen.getByText('Prune immediately after a conflict.')).toBeTruthy();
    expect(screen.getByText('Infers')).toBeTruthy();
    const infers = document.querySelector('.mroom-rail__infers')!;
    expect(infers.querySelector('code')?.textContent).toBe('is_safe(row, col)\nbacktrack(row + 1)');
    expect(infers.querySelector('p:not(.mroom-rail__eyebrow)')?.textContent).toContain(
      'Skip a choice when is_safe(row, col) fails',
    );
  });

  it('shows the matching growth artwork when the climb clue is pinned', () => {
    const linearScene = {
      ...scene,
      facts: scene.facts.map((fact) =>
        fact.id === 'climb' ? { ...fact, value: 'O(n)', code: 'worst case O(n) — one pass' } : fact,
      ),
    } satisfies MemoryRoomSceneSpec;
    renderRail({ spec: linearScene, defaultTab: 'clues' });

    fireEvent.click(screen.getByRole('button', { name: /Climb O\(n\)/ }));
    expect(
      screen.getAllByRole('img', { name: /O\(n\): One pass/ })[0]?.getAttribute('src'),
    ).toContain('professor-quest-o-n-platforms.webp');
    expect(screen.getByText('Compare all Big O growth patterns')).toBeTruthy();
  });

  it('explains the clean plate when annotations are off, and offers no second switch', () => {
    renderRail({ defaultTab: 'clues' });
    // One switch, one name: the toolbar owns "Annotations". The rail must not
    // grow a "scene clues" toggle of its own for the same preference.
    expect(screen.queryByRole('button', { name: /scene clues/i })).toBeNull();
    expect(screen.queryByText(/Annotations are off/)).toBeNull();
    expect(screen.getByText('1 on the plate')).toBeTruthy();

    act(() => writeAnnotationsPref(false));
    expect(screen.getByText(/Annotations are off/)).toBeTruthy();

    act(() => writeAnnotationsPref(true));
    expect(screen.queryByText(/Annotations are off/)).toBeNull();
  });

  it('shows the cast card with the beacon meaning', () => {
    renderRail();
    expect(screen.getByText('1 in frame')).toBeTruthy();
    const card = screen.getByRole('button', { name: /Ness/ });
    expect(card.getAttribute('data-role')).toBe('anchor');
    expect(card.getAttribute('aria-pressed')).toBe('false');
    expect(within(card).getByText('Means')).toBeTruthy();
    expect(card.textContent).toContain('Reject a branch the moment a constraint fails.');
    expect(card.textContent).toContain('Pruning shears · focused');
    expect(within(card).queryByText('Recognize')).toBeNull();
  });

  it('covers the plate before the recall prompts open, then returns to study', () => {
    renderRail({ defaultTab: 'recall' });
    const questions = () =>
      screen.getAllByRole('button', { name: /Which room|Who was there|impossible detail/ });
    for (const question of questions()) expect((question as HTMLButtonElement).disabled).toBe(true);

    fireEvent.click(screen.getByRole('button', { name: 'Cover the plate and recall' }));
    for (const question of questions())
      expect((question as HTMLButtonElement).disabled).toBe(false);
    expect(screen.queryByText('The Pruning Conservatory')).toBeNull();

    fireEvent.click(screen.getByRole('button', { name: /Which room did you enter/ }));
    expect(
      screen
        .getByRole('button', { name: /Which room did you enter/ })
        .getAttribute('aria-expanded'),
    ).toBe('true');
    expect(screen.getByText('The Pruning Conservatory')).toBeTruthy();

    fireEvent.click(screen.getByRole('button', { name: 'Reveal the scene key' }));
    // A one-way action, not a toggle: once revealed the button retires.
    expect(
      (screen.getByRole('button', { name: 'Scene key revealed' }) as HTMLButtonElement).disabled,
    ).toBe(true);
    expect(screen.getByText('Reject a branch as soon as a constraint fails.')).toBeTruthy();

    fireEvent.click(screen.getByRole('button', { name: 'Return to study' }));
    expect(screen.getByRole('button', { name: 'Cover the plate and recall' })).toBeTruthy();
    for (const question of questions()) expect((question as HTMLButtonElement).disabled).toBe(true);
  });

  it('grades a revealed answer and shows the attempt once back in study', () => {
    renderRail({ defaultTab: 'recall' });
    fireEvent.click(screen.getByRole('button', { name: 'Cover the plate and recall' }));
    fireEvent.click(screen.getByRole('button', { name: /Which room did you enter/ }));
    fireEvent.click(screen.getByRole('button', { name: /Had it/ }));

    const raw = localStorage.getItem('linear-pad:memory-room:recall-log:v1')!;
    expect(JSON.parse(raw)['n-queens'][0].grades).toEqual(['got', null, null, null]);

    // Regrading the same prompt amends the same attempt rather than adding one.
    fireEvent.click(screen.getByRole('button', { name: /Missed it/ }));
    const amended = JSON.parse(localStorage.getItem('linear-pad:memory-room:recall-log:v1')!);
    expect(amended['n-queens']).toHaveLength(1);
    expect(amended['n-queens'][0].grades[0]).toBe('missed');

    fireEvent.click(screen.getByRole('button', { name: 'Return to study' }));
    // The denominator is the four prompts asked, not the count graded.
    expect(screen.getByText(/Last recall 0\/4 · today/)).toBeTruthy();
  });

  it('says a fully graded recall was not saved when the server refuses its rating', async () => {
    reviewGrade.refuse = 'You have reached today’s limit of 30 new review cards.';
    try {
      renderRail({ defaultTab: 'recall' });
      fireEvent.click(screen.getByRole('button', { name: 'Cover the plate and recall' }));
      for (const question of [/Which room/, /Who was there/, /impossible detail did/, /mean\?/]) {
        fireEvent.click(screen.getByRole('button', { name: question }));
      }
      for (const button of screen.getAllByRole('button', { name: /Had it/ }))
        fireEvent.click(button);

      const alert = await screen.findByRole('alert');
      expect(alert.textContent).toBe(
        'Your rating was not saved. You have reached today’s limit of 30 new review cards.',
      );
      expect(reviewGrade.posted).toBe(1);
    } finally {
      reviewGrade.refuse = null;
      reviewGrade.posted = 0;
    }
  });

  it('lands on the Recall tab when recall starts from outside the rail', () => {
    renderRail({ defaultTab: 'about' });
    expect(screen.getByRole('tab', { name: 'About' }).getAttribute('aria-selected')).toBe('true');

    act(() => {
      fireEvent.click(screen.getByRole('button', { name: 'Cover from outside' }));
    });

    expect(screen.getByRole('tab', { name: 'Recall' }).getAttribute('aria-selected')).toBe('true');
    expect(screen.getByText(/The plate is covered/)).toBeTruthy();
  });

  it('lets the learner leave the Recall tab while recall is still on', () => {
    // A host-owned tab is the page's setup: each pick round-trips through the host.
    function HostOwnedRail() {
      const [tab, setTab] = useState('about');
      return (
        <MemoryRoomStudyProvider
          subject={subject}
          rooms={[]}
          room={null}
          roomIndex={0}
          scene={scene}
          withSolution="never"
        >
          <CoverButton />
          <MemoryRoomStudyRail tab={tab} onTabChange={setTab} />
        </MemoryRoomStudyProvider>
      );
    }
    render(<HostOwnedRail />);
    act(() => {
      fireEvent.click(screen.getByRole('button', { name: 'Cover from outside' }));
    });
    expect(screen.getByRole('tab', { name: 'Recall' }).getAttribute('aria-selected')).toBe('true');

    fireEvent.click(screen.getByRole('tab', { name: 'Notes' }));
    expect(screen.getByRole('tab', { name: 'Notes' }).getAttribute('aria-selected')).toBe('true');
  });

  it('shows the passport with the approximate-dots badge for a legacy plate', () => {
    renderRail({ defaultTab: 'about' });
    expect(screen.getByText('Authored · dots approximate')).toBeTruthy();
    // Provenance folds by default; the full passport is one disclosure away.
    expect(screen.queryByText('Grammar')).toBeNull();
    fireEvent.click(screen.getByRole('button', { name: 'Provenance' }));
    const rows = new Map(
      Array.from(screen.getByRole('tabpanel').querySelectorAll('dl > div')).map((row) => [
        row.querySelector('dt')?.textContent,
        row.querySelector('dd')?.textContent,
      ]),
    );
    expect(rows.get('Setting')).toBe('The Pruning Conservatory');
    expect(rows.get('Climb')).toBe('Stairs splitting at every landing');
    expect(rows.get('Grammar')).toBe('v2.0');
    expect(rows.get('Cast')).toBe('Ness');
  });

  it('offers clues, notes and about for an unverified plate', () => {
    renderRail({ spec: unverified });
    // Notes survives the unverified branch on purpose: the learner's own
    // mnemonic does not wait on the art being checked against the sentence.
    expect(tabs().map((tab) => tab.textContent)).toEqual(['Clues', 'Notes', 'About']);
    expect(screen.getByRole('status').textContent).toContain(
      'Scene clues not authored for this plate yet',
    );
    expect(screen.queryByRole('button', { name: /scene clues/ })).toBeNull();

    fireEvent.click(screen.getByRole('tab', { name: 'About' }));
    expect(screen.getByText('Needs photo review')).toBeTruthy();
  });

  it('supports page layout: Code first, Cast omitted, tabs pinned at the top', () => {
    const { container } = render(
      <MemoryRoomStudyProvider
        subject={subject}
        rooms={[]}
        room={null}
        roomIndex={0}
        scene={scene}
        withSolution="never"
      >
        <MemoryRoomStudyRail
          leadingTabs={[{ id: 'solution', label: 'Code', content: <p>Solution and cast</p> }]}
          omitTabIds={['cast']}
          extraTabs={[
            { id: 'similar', label: 'Similar', content: <p>Similar rooms</p> },
            { id: 'map', label: 'Map', content: <p>House map</p> },
          ]}
          tabBarStart={<span>Language</span>}
          defaultTab="solution"
        />
      </MemoryRoomStudyProvider>,
    );
    expect(tabs().map((tab) => tab.textContent)).toEqual([
      'Code',
      'Clues',
      'Recall',
      'Notes',
      'About',
      'Similar',
      'Map',
    ]);
    expect(screen.queryByRole('tab', { name: 'Cast' })).toBeNull();
    expect(screen.getByRole('tab', { name: 'Code' }).getAttribute('aria-selected')).toBe('true');
    const rail = container.querySelector('.mroom-rail')!;
    expect(rail.getAttribute('data-tabs')).toBe('top');
    const tablist = rail.querySelector('.mroom-rail__tabs')!;
    const body = rail.querySelector('.mroom-rail__body')!;
    const dock = rail.querySelector('.mroom-rail__dock')!;
    expect(tablist.compareDocumentPosition(body) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(dock.querySelector('.mroom-rail__dock-tools')?.textContent).toBe('Language');
    expect(
      [...tablist.querySelectorAll('button[data-cluster="house"]')].map((tab) => tab.textContent),
    ).toEqual(['Similar', 'Map']);
    const roomCluster = tablist.querySelector('.mroom-rail__cluster:not([data-cluster])')!;
    const houseCluster = tablist.querySelector('.mroom-rail__cluster[data-cluster="house"]')!;
    expect(
      roomCluster.compareDocumentPosition(houseCluster) & Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy();
  });

  it('can host the tablist outside the rail when the page owns the header', () => {
    const { container } = render(
      <MemoryRoomStudyProvider
        subject={subject}
        rooms={[]}
        room={null}
        roomIndex={0}
        scene={scene}
        withSolution="never"
      >
        <MemoryRoomStudyRailProvider
          leadingTabs={[{ id: 'solution', label: 'Code', content: <p>Solution and cast</p> }]}
          omitTabIds={['cast']}
          railDockTabIds={['solution']}
          extraTabs={[{ id: 'similar', label: 'Similar', content: <p>Similar rooms</p> }]}
          defaultTab="solution"
        >
          <div className="page-bar">
            <MemoryRoomStudyRailTabs className="page-tabs" />
          </div>
          <MemoryRoomStudyRail hideTabBar tabBarStart={<span>Language</span>} />
        </MemoryRoomStudyRailProvider>
      </MemoryRoomStudyProvider>,
    );
    expect(container.querySelector('.page-tabs [role="tablist"]')).toBeTruthy();
    expect(container.querySelector('.mroom-rail')?.getAttribute('data-tabs')).toBe('host');
    const dock = container.querySelector<HTMLElement>('.mroom-rail__dock')!;
    expect(dock.getAttribute('data-tools')).toBeNull();
    expect(within(dock).getByRole('tab', { name: 'Code' }).getAttribute('aria-selected')).toBe(
      'true',
    );
    expect(
      within(container.querySelector<HTMLElement>('.page-tabs')!).queryByRole('tab', {
        name: 'Code',
      }),
    ).toBeNull();
    expect(dock.querySelector('.mroom-rail__dock-tools')?.textContent).toBe('Language');
    fireEvent.click(screen.getByRole('tab', { name: 'Clues' }));
    expect(screen.getByRole('tab', { name: 'Clues' }).getAttribute('aria-selected')).toBe('true');
    expect(screen.getByRole('tabpanel').textContent).toContain('Room sentence');
  });

  it('docks Clues onto the plate toolbar after Walk', () => {
    render(
      <MemoryRoomStudyProvider
        subject={subject}
        rooms={[]}
        room={null}
        roomIndex={0}
        scene={scene}
        withSolution="never"
      >
        <MemoryRoomStudyRailProvider
          leadingTabs={[{ id: 'solution', label: 'Code', content: <p>Solution and cast</p> }]}
          omitTabIds={['cast']}
          dockedTabIds={['clues']}
          railDockTabIds={['solution']}
          defaultTab="solution"
        >
          <MemoryRoomStudyToolbar
            controls={['walk', 'clues']}
            compact
            label="Plate study controls"
          />
          <MemoryRoomStudyRailTabs />
          <MemoryRoomStudyRail hideTabBar />
        </MemoryRoomStudyRailProvider>
      </MemoryRoomStudyProvider>,
    );

    expect(screen.queryByRole('tab', { name: 'Clues' })).toBeNull();
    expect(tabs().map((tab) => tab.textContent)).toEqual(['Recall', 'Notes', 'About']);
    expect(screen.getByRole('tab', { name: 'Code' }).getAttribute('aria-selected')).toBe('true');

    const tools = screen.getByRole('group', { name: 'Plate study controls' });
    const walk = within(tools).getByRole('button', { name: 'Walk' });
    const clues = within(tools).getByRole('button', { name: 'Clues' });
    expect(walk.compareDocumentPosition(clues) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();

    fireEvent.click(clues);
    expect(clues.getAttribute('aria-pressed')).toBe('true');
    expect(screen.getByRole('tab', { name: 'Code' }).getAttribute('aria-selected')).toBe('false');
    expect(screen.getByRole('tabpanel').textContent).toContain('Room sentence');

    fireEvent.click(clues);
    expect(clues.getAttribute('aria-pressed')).toBe('false');
    expect(screen.getByRole('tab', { name: 'Code' }).getAttribute('aria-selected')).toBe('true');
  });
});
