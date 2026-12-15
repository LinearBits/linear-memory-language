/** @vitest-environment happy-dom */
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import type { MemoryRoomSceneSpec } from '@/surfaces/learning/learn/memory-room/decoder/types';
import { MemoryRoomStudyProvider } from './MemoryRoomStudyProvider';
import { MemoryRoomStudyRail, MemoryRoomStudyRailProvider } from './MemoryRoomStudyRail';
import { useMemoryRoomStudyRail } from './MemoryRoomStudyRailContext';
import { resetMemoryRoomRecallLogForTests } from '@/surfaces/learning/learn/memory-room/study/recallGrades';
import { resetMemoryRoomStudyPrefsForTests } from './studyPrefs';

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

const scene = {
  key: 'n-queens:primary',
  assetPath: 'memory-scenes/problems/backtracking/n-queens.webp',
  grammar: 'v2.0',
  verification: 'authored',
  status: 'verified',
  title: 'N-Queens',
  roomName: 'The Pruning Conservatory',
  kindLabel: 'Problem room',
  encoding: 'Ness places queens and cuts unsafe branches.',
  characters: [
    {
      id: 'ness',
      role: 'anchor',
      mode: 'detective',
      action: 'places a queen and closes every unsafe route',
    },
  ],
  facts: [
    { id: 'setting', slot: 'setting', label: 'Room', value: 'The Pruning Conservatory' },
    { id: 'anchor', slot: 'anchor', label: 'Anchor', value: 'Ness closes unsafe routes' },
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
} satisfies MemoryRoomSceneSpec;

const unverified = {
  ...scene,
  key: 'n-queens:draft',
  status: 'needs-review',
  hotspots: [],
} satisfies MemoryRoomSceneSpec;

const DOSSIER_OMIT = ['clues', 'cast'];

/** What the host reads as the selected tab — the console's own chrome keys off it. */
function SelectedTab() {
  return <output data-testid="rail-tab">{useMemoryRoomStudyRail()?.tab}</output>;
}

function dossier(spec: MemoryRoomSceneSpec, hosted: boolean) {
  return (
    <MemoryRoomStudyProvider
      subject={{ itemId: 'n-queens', title: 'N-Queens', difficulty: 'hard' }}
      rooms={[]}
      room={null}
      roomIndex={0}
      scene={spec}
      withSolution="never"
    >
      {hosted ? (
        <MemoryRoomStudyRailProvider omitTabIds={DOSSIER_OMIT}>
          <SelectedTab />
          <MemoryRoomStudyRail />
        </MemoryRoomStudyRailProvider>
      ) : (
        <MemoryRoomStudyRail omitTabIds={DOSSIER_OMIT} />
      )}
    </MemoryRoomStudyProvider>
  );
}

function renderDossier(spec: MemoryRoomSceneSpec, hosted: boolean) {
  return render(dossier(spec, hosted));
}

const tabs = () => within(screen.getByRole('tablist', { name: 'Room' })).getAllByRole('tab');

function expectPanelOwnedBy(name: string) {
  const tab = screen.getByRole('tab', { name });
  expect(tab.getAttribute('aria-selected')).toBe('true');
  const panel = screen.getByRole('tabpanel');
  const labelledBy = panel.getAttribute('aria-labelledby')!;
  expect(document.getElementById(labelledBy)).toBe(tab);
}

afterEach(() => {
  cleanup();
  resetMemoryRoomStudyPrefsForTests();
  resetMemoryRoomRecallLogForTests();
});

describe('MemoryRoomStudyRail as a dossier (Cast and Clues live elsewhere)', () => {
  for (const hosted of [true, false]) {
    it(`starts on Recall, not the omitted Cast (${hosted ? 'hosted' : 'standalone'})`, () => {
      renderDossier(scene, hosted);
      expect(tabs().map((tab) => tab.textContent)).toEqual(['Recall', 'Notes', 'About']);
      expect(screen.queryByRole('tab', { name: 'Cast' })).toBeNull();
      expectPanelOwnedBy('Recall');
      if (hosted) expect(screen.getByTestId('rail-tab').textContent).toBe('recall');
    });
  }

  it('starts on Notes when the plate is not verified', () => {
    renderDossier(unverified, true);
    expect(tabs().map((tab) => tab.textContent)).toEqual(['Notes', 'About']);
    expectPanelOwnedBy('Notes');
    expect(screen.getByTestId('rail-tab').textContent).toBe('notes');
  });

  it('moves to Recall once the plate verifies, unless a tab was picked', () => {
    const view = renderDossier(unverified, true);
    view.rerender(dossier(scene, true));
    expectPanelOwnedBy('Recall');

    fireEvent.click(screen.getByRole('tab', { name: 'About' }));
    view.rerender(dossier(unverified, true));
    view.rerender(dossier(scene, true));
    expectPanelOwnedBy('About');
  });
});
