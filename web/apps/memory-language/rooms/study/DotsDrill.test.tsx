/** @vitest-environment happy-dom */
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import type { MemoryRoomSceneSpec } from '@/surfaces/learning/learn/memory-room/decoder/types';
import { MemoryRoomDotsDrill, memoryRoomDotsDrillReady } from './DotsDrill';
import {
  drillScoresFor,
  resetMemoryRoomDrillScoresForTests,
} from '@/surfaces/learning/learn/memory-room/study/drillScores';
import { MemoryRoomStudyProvider } from './MemoryRoomStudyProvider';
import { resetMemoryRoomRecallLogForTests } from '@/surfaces/learning/learn/memory-room/study/recallGrades';
import { resetMemoryRoomStudyPrefsForTests } from './studyPrefs';

const personalization = vi.hoisted(() => ({
  canMark: true,
  canSave: true,
  savesToAccount: true,
  needsSignIn: true,
  pending: false,
  planUnresolved: false,
  requireAccount: vi.fn(),
}));
vi.mock('@/hooks/usePersonalizationAccess', () => ({
  usePersonalizationAccess: () => personalization,
}));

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

/** 400 x 200 on screen, 16:9 in the file — the plate box the stage hands over. */
const FIELD_WIDTH = 400;
const FIELD_HEIGHT = 200;

const TRUTHS: Readonly<Record<string, { x: number; y: number }>> = {
  Anchor: { x: 20, y: 30 },
  Rug: { x: 50, y: 50 },
  Climb: { x: 80, y: 70 },
};

const scene = {
  key: 'n-queens:primary',
  assetPath: 'memory-scenes/problems/backtracking/n-queens.webp',
  grammar: 'v2.0',
  verification: 'authored',
  status: 'verified',
  plateAlignment: 'aligned',
  title: 'N-Queens',
  roomName: 'The Pruning Conservatory',
  kindLabel: 'Problem room',
  encoding: 'Ness places queens and cuts unsafe branches.',
  imageWidth: 1600,
  imageHeight: 900,
  characters: [],
  facts: [
    { id: 'anchor', slot: 'anchor', label: 'Anchor', value: 'Ness closes unsafe routes' },
    { id: 'rug', slot: 'rug', label: 'Rug', value: 'Hard red rug' },
    { id: 'climb', slot: 'climb', label: 'Climb', value: 'Stairs splitting at every landing' },
  ],
  hotspots: [
    {
      id: 'anchor-dot',
      label: 'Ness, the anchor',
      x: 20,
      y: 30,
      factId: 'anchor',
      detail: 'She places one queen.',
      placement: 'measured',
    },
    {
      id: 'rug-dot',
      label: 'The rug',
      x: 50,
      y: 50,
      factId: 'rug',
      detail: 'Hard red rug under the table.',
      placement: 'authored',
    },
    {
      id: 'climb-dot',
      label: 'The stairs',
      x: 80,
      y: 70,
      factId: 'climb',
      detail: 'Stairs splitting at every landing.',
      placement: 'measured',
    },
  ],
} satisfies MemoryRoomSceneSpec;

const subject = { itemId: 'n-queens', title: 'N-Queens', difficulty: 'hard' };

function renderDrill(
  props: Readonly<{ spec?: MemoryRoomSceneSpec; onExit?: () => void }> = {},
): HTMLElement {
  render(
    <MemoryRoomStudyProvider
      subject={subject}
      rooms={[]}
      room={null}
      roomIndex={0}
      scene={props.spec ?? scene}
      withSolution="never"
    >
      <MemoryRoomDotsDrill onExit={props.onExit ?? (() => {})} />
    </MemoryRoomStudyProvider>,
  );
  const field = screen.getByRole('application');
  // happy-dom lays nothing out, so the plate box has to be declared. The
  // component reads this fresh on every click by design.
  field.getBoundingClientRect = () => new DOMRect(0, 0, FIELD_WIDTH, FIELD_HEIGHT);
  return field;
}

/** The cue on offer right now, read back off the prompt. */
function currentTruth(): { x: number; y: number } {
  const label = document.querySelector('.mroom-dots__prompt strong')?.textContent ?? '';
  const truth = TRUTHS[label];
  if (!truth) throw new Error(`No truth known for prompt "${label}"`);
  return truth;
}

function clickAt(field: HTMLElement, point: { x: number; y: number }): void {
  fireEvent.click(field, {
    clientX: (point.x / 100) * FIELD_WIDTH,
    clientY: (point.y / 100) * FIELD_HEIGHT,
  });
}

afterEach(() => {
  cleanup();
  resetMemoryRoomDrillScoresForTests();
  resetMemoryRoomRecallLogForTests();
  resetMemoryRoomStudyPrefsForTests();
  personalization.canMark = true;
  personalization.canSave = true;
  personalization.savesToAccount = true;
  personalization.needsSignIn = true;
  personalization.pending = false;
  personalization.planUnresolved = false;
  personalization.requireAccount.mockClear();
});

describe('memoryRoomDotsDrillReady', () => {
  const withHotspots = (hotspots: MemoryRoomSceneSpec['hotspots']): MemoryRoomSceneSpec => ({
    ...scene,
    hotspots,
  });

  it('accepts a plate with three measured or authored dots', () => {
    expect(memoryRoomDotsDrillReady(scene)).toBe(true);
  });

  it('refuses a plate with too few placed dots', () => {
    expect(memoryRoomDotsDrillReady(withHotspots(scene.hotspots.slice(0, 2)))).toBe(false);
    expect(memoryRoomDotsDrillReady(withHotspots([]))).toBe(false);
  });

  it('refuses derived dots — the grammar guessing where a cue sits is not an answer key', () => {
    const derived = scene.hotspots.map((hotspot) => ({
      ...hotspot,
      placement: 'derived' as const,
    }));
    expect(memoryRoomDotsDrillReady(withHotspots(derived))).toBe(false);
  });

  it('refuses dots with no placement at all, not just the ones that say derived', () => {
    const unstated = scene.hotspots.map(({ placement: _placement, ...rest }) => rest);
    expect(memoryRoomDotsDrillReady(withHotspots(unstated))).toBe(false);
  });

  it("refuses stand-ins: the coordinate is real but it is not the cue's own object", () => {
    const standIns = scene.hotspots.map((hotspot) => ({ ...hotspot, standIn: true }));
    expect(memoryRoomDotsDrillReady(withHotspots(standIns))).toBe(false);
  });
});

describe('MemoryRoomDotsDrill', () => {
  it('renders nothing on a plate it cannot score against', () => {
    render(
      <MemoryRoomStudyProvider
        subject={subject}
        rooms={[]}
        room={null}
        roomIndex={0}
        scene={{ ...scene, hotspots: [] }}
        withSolution="never"
      >
        <MemoryRoomDotsDrill onExit={() => {}} />
      </MemoryRoomStudyProvider>,
    );
    expect(document.querySelector('.mroom-dots')).toBeNull();
  });

  it('asks one cue at a time in its own words, and shows no answer until a guess lands', () => {
    renderDrill();
    expect(screen.getByText(/Cue 1 of 3/)).toBeTruthy();
    expect(document.querySelector('.mroom-dots__truth')).toBeNull();
    expect(document.querySelector('.mroom-dots__guess')).toBeNull();
    expect(document.querySelector('.mroom-dots__crosshair')).toBeTruthy();
    expect(screen.getByRole('status').textContent).toBe('');
  });

  it('takes focus so the crosshair is usable without tabbing into a picture', () => {
    const field = renderDrill();
    expect(document.activeElement).toBe(field);
  });

  it('scores a click on the cue as exact, then reveals the truth beside the guess', () => {
    const field = renderDrill();
    clickAt(field, currentTruth());
    expect(screen.getByRole('status').textContent).toBe('Exact — on the mark');
    expect(document.querySelector('.mroom-dots__truth')).toBeTruthy();
    expect(document.querySelector('.mroom-dots__guess')?.getAttribute('data-band')).toBe('exact');
  });

  it('names the band and the miss for a guess that is off', () => {
    const field = renderDrill();
    const truth = currentTruth();
    // Ten percent down a 16:9 plate is under five percent of its diagonal.
    clickAt(field, { x: truth.x, y: Math.min(truth.y + 10, 100) });
    expect(screen.getByRole('status').textContent).toBe('Close — 5% off');
  });

  it('ignores a second click in the same round', () => {
    const field = renderDrill();
    const truth = currentTruth();
    clickAt(field, truth);
    const guess = document.querySelector('.mroom-dots__guess');
    clickAt(field, { x: 0, y: 0 });
    expect(document.querySelector('.mroom-dots__guess')).toBe(guess);
    expect(screen.getByRole('status').textContent).toBe('Exact — on the mark');
  });

  it('nudges the crosshair one percent per arrow, a tenth with Shift', () => {
    const field = renderDrill();
    expect(field.getAttribute('aria-label')).toContain('50 percent across, 50 percent down');

    // The page pager stands down on a defaultPrevented arrow; without this the
    // learner would walk to the next room mid-drill.
    expect(fireEvent.keyDown(field, { key: 'ArrowRight' })).toBe(false);
    expect(field.getAttribute('aria-label')).toContain('51 percent across');

    fireEvent.keyDown(field, { key: 'ArrowDown' });
    expect(field.getAttribute('aria-label')).toContain('51 percent down');

    for (let press = 0; press < 10; press += 1) {
      fireEvent.keyDown(field, { key: 'ArrowRight', shiftKey: true });
    }
    expect(field.getAttribute('aria-label')).toContain('52 percent across');
  });

  it('clamps the crosshair to the plate', () => {
    const field = renderDrill();
    for (let press = 0; press < 60; press += 1) {
      fireEvent.keyDown(field, { key: 'ArrowUp' });
    }
    expect(field.getAttribute('aria-label')).toContain('0 percent down');
  });

  it('places with Enter and advances with the next Enter', () => {
    const field = renderDrill();
    const first = document.querySelector('.mroom-dots__prompt strong')?.textContent;
    fireEvent.keyDown(field, { key: 'Enter' });
    expect(document.querySelector('.mroom-dots__guess')).toBeTruthy();

    fireEvent.keyDown(field, { key: 'Enter' });
    expect(screen.getByText(/Cue 2 of 3/)).toBeTruthy();
    expect(document.querySelector('.mroom-dots__prompt strong')?.textContent).not.toBe(first);
    expect(document.querySelector('.mroom-dots__guess')).toBeNull();
    // A fresh round starts back at centre so the last truth cannot bias it.
    expect(field.getAttribute('aria-label')).toContain('50 percent across, 50 percent down');
  });

  it('ignores a held Enter, which would grade the remaining cues unseen', () => {
    const field = renderDrill();
    fireEvent.keyDown(field, { key: 'Enter' });
    for (let press = 0; press < 8; press += 1) {
      fireEvent.keyDown(field, { key: 'Enter', repeat: true });
    }
    expect(screen.getByText(/Cue 1 of 3/)).toBeTruthy();
    expect(drillScoresFor('n-queens')).toHaveLength(0);
  });

  it('lets a pointer learner advance without a keyboard', () => {
    const field = renderDrill();
    expect(screen.queryByRole('button', { name: 'Next cue' })).toBeNull();
    clickAt(field, currentTruth());
    fireEvent.click(screen.getByRole('button', { name: 'Next cue' }));
    expect(screen.getByText(/Cue 2 of 3/)).toBeTruthy();
    expect(document.activeElement).toBe(field);

    clickAt(field, currentTruth());
    fireEvent.click(screen.getByRole('button', { name: 'Next cue' }));
    clickAt(field, currentTruth());
    fireEvent.click(screen.getByRole('button', { name: 'See score' }));
    expect(screen.getByText(/3 of 3 cues landed/)).toBeTruthy();
    expect(drillScoresFor('n-queens')).toHaveLength(1);
  });

  it('records exactly one drill row when the round ends, and only then', () => {
    const field = renderDrill();
    for (let round = 0; round < 3; round += 1) {
      clickAt(field, currentTruth());
      // Nothing is filed mid-round: a drill abandoned halfway is not evidence.
      expect(drillScoresFor('n-queens')).toHaveLength(0);
      fireEvent.keyDown(field, { key: 'Enter' });
    }
    const scores = drillScoresFor('n-queens');
    expect(scores).toHaveLength(1);
    expect(scores[0]?.kind).toBe('dots');
    expect(scores[0]?.score).toBe(1);
    expect(scores[0]?.rounds).toBe(3);
    expect(typeof scores[0]?.ms).toBe('number');
    expect(screen.getByText('100%')).toBeTruthy();
    expect(screen.getByText(/3 of 3 cues landed/)).toBeTruthy();
  });

  it('keeps a guest drill in this browser and offers the account with Pro when finished', () => {
    personalization.canMark = false;
    personalization.savesToAccount = false;
    const field = renderDrill();
    for (let round = 0; round < 3; round += 1) {
      clickAt(field, currentTruth());
      fireEvent.keyDown(field, { key: 'Enter' });
    }
    expect(drillScoresFor('n-queens')).toHaveLength(1);
    fireEvent.click(
      screen.getByRole('button', {
        name: 'Sign in and get Pro to save drill scores to your account',
      }),
    );
    expect(personalization.requireAccount).toHaveBeenCalledTimes(1);
  });

  it('keeps no score anywhere while the viewer cannot save', () => {
    personalization.canMark = false;
    personalization.canSave = false;
    personalization.savesToAccount = false;
    const field = renderDrill();
    for (let round = 0; round < 3; round += 1) {
      clickAt(field, currentTruth());
      fireEvent.keyDown(field, { key: 'Enter' });
    }
    expect(drillScoresFor('n-queens')).toHaveLength(0);
    expect(screen.queryByRole('button', { name: /to your account/ })).toBeNull();
  });

  it('offers the exit as a button and on Escape', () => {
    const onExit = vi.fn();
    const field = renderDrill({ onExit });
    expect(fireEvent.keyDown(field, { key: 'Escape' })).toBe(false);
    expect(onExit).toHaveBeenCalledTimes(1);
    fireEvent.click(screen.getByRole('button', { name: 'Leave drill' }));
    expect(onExit).toHaveBeenCalledTimes(2);
  });

  it('turns the exit into a dismissal once the round is over', () => {
    const onExit = vi.fn();
    const field = renderDrill({ onExit });
    for (let round = 0; round < 3; round += 1) {
      clickAt(field, currentTruth());
      fireEvent.keyDown(field, { key: 'Enter' });
    }
    fireEvent.keyDown(field, { key: 'Enter' });
    expect(onExit).toHaveBeenCalledTimes(1);
    fireEvent.click(screen.getByRole('button', { name: 'Done' }));
    expect(onExit).toHaveBeenCalledTimes(2);
  });
});
