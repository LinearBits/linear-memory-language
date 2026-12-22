/** @vitest-environment happy-dom */
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { MemoryRoomPhotoStage } from './MemoryRoomPhotoStage';
import { MemoryRoomSceneExplorer } from './MemoryRoomSceneExplorer';
import { MemoryRoomSceneProvider } from './MemoryRoomSceneProvider';
import type { MemoryRoomSceneSpec } from '@/surfaces/learning/learn/memory-room/decoder/types';

const scene = {
  key: 'n-queens:primary',
  assetPath: 'memory-scenes/problems/backtracking/n-queens.webp',
  grammar: 'v1.10',
  verification: 'authored',
  status: 'verified',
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
    },
  ],
  facts: [
    {
      id: 'setting',
      slot: 'setting',
      label: 'Room',
      value: 'The Pruning Conservatory',
    },
    {
      id: 'anchor',
      slot: 'anchor',
      label: 'Anchor',
      value: 'Ness closes unsafe routes',
      detail: 'Prune immediately after a conflict.',
    },
    {
      id: 'data',
      slot: 'data',
      label: 'Data',
      value: 'Queens on a board',
    },
    {
      id: 'oddity',
      slot: 'oddity',
      label: 'Impossible detail',
      value: 'Red routes vanish before they are walked',
    },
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
  probe: {
    room: 'The Pruning Conservatory',
    who: 'Ness placed a queen and closed unsafe routes.',
    impossible: 'Red routes vanished before anyone walked them.',
    means: 'Reject a branch as soon as a constraint fails.',
  },
} satisfies MemoryRoomSceneSpec;

function SceneHarness({
  spec = scene,
  presentation = 'expanded',
}: Readonly<{
  spec?: MemoryRoomSceneSpec;
  presentation?: 'compact' | 'expanded';
}>) {
  return (
    <MemoryRoomSceneProvider spec={spec}>
      <MemoryRoomPhotoStage label="N-Queens memory room" presentation={presentation}>
        <img src="/n-queens.webp" alt="N-Queens room" />
      </MemoryRoomPhotoStage>
      <MemoryRoomSceneExplorer />
    </MemoryRoomSceneProvider>
  );
}

afterEach(cleanup);

describe('MemoryRoomSceneExplorer', () => {
  it('connects authored photo dots to character and fact cards', () => {
    render(<SceneHarness />);

    const hotspot = screen.getByRole('button', {
      name: 'Ness, the anchor. She places one queen and closes every unsafe route.',
    });
    expect(hotspot.getAttribute('aria-controls')).toContain('character-ness');
    expect(
      screen
        .getAllByRole('button', { name: /Ness.*anchor/i })
        .some((button) => button.classList.contains('memory-room-scene-explorer__character')),
    ).toBe(true);
    expect(document.querySelector('[data-content-mark]')).toBeTruthy();
    expect(screen.getByText('About this painting')).toBeTruthy();
    expect(screen.getByText('v1.10')).toBeTruthy();

    fireEvent.click(screen.getByRole('button', { name: 'Hide scene clues' }));
    expect(
      screen.queryByRole('button', {
        name: 'Ness, the anchor. She places one queen and closes every unsafe route.',
      }),
    ).toBeNull();
  });

  it('conceals dots in Recall until the learner reveals the exact four-part probe', () => {
    render(<SceneHarness />);
    fireEvent.click(screen.getByRole('tab', { name: 'Recall' }));

    expect(screen.queryByRole('img', { name: 'N-Queens room' })).toBeNull();
    expect(document.querySelector('[data-content-mark]')).toBeNull();
    expect(screen.getByText('Rebuild the room from memory')).toBeTruthy();
    expect(screen.getByText('Which room did you enter?')).toBeTruthy();
    expect(screen.getByText('Who was there, and what were they doing?')).toBeTruthy();
    expect(screen.getByText('What impossible detail did you notice?')).toBeTruthy();
    expect(screen.getByText('What does that impossible detail mean?')).toBeTruthy();
    expect(screen.queryByRole('button', { name: /^Ness, the anchor/ })).toBeNull();

    fireEvent.click(screen.getByRole('button', { name: 'Reveal the scene key' }));
    expect(screen.getByRole('img', { name: 'N-Queens room' })).toBeTruthy();
    expect(screen.getByText('Reject a branch as soon as a constraint fails.')).toBeTruthy();
    expect(screen.getByRole('button', { name: /^Ness, the anchor/ })).toBeTruthy();
  });

  it('asks for the problem and domain when the room authors that recognition cue', () => {
    render(
      <SceneHarness
        spec={{
          ...scene,
          probe: { ...scene.probe, identity: 'N-Queens — backtracking in a chessboard room' },
        }}
      />,
    );
    fireEvent.click(screen.getByRole('tab', { name: 'Recall' }));

    const question = screen.getByRole('button', {
      name: /Which problem and algorithmic domain does this scene suggest/,
    });
    fireEvent.click(question);
    expect(screen.getByText('N-Queens — backtracking in a chessboard room')).toBeTruthy();
    expect(screen.queryByText('Which room did you enter?')).toBeNull();
  });

  it('walks a v3.1 room from paradox to code, and labels a test-spec room unreviewed', () => {
    const v31 = {
      ...scene,
      grammar: 'v3.1',
      status: 'needs-review',
      plateAlignment: 'unknown',
      publicationState: 'test',
      causal_inference: {
        visual_paradox: 'Red routes vanish before they are walked.',
        constraint_question: 'Why is no queen ever placed on a red route?',
        invariant_rule: 'Every placed queen leaves its row, column and diagonals unsafe.',
        code_mapping: 'if !safe(row, col) { continue }',
        counterfactual: {
          scenario: 'Check only at the end.',
          consequence: 'Every board is walked.',
        },
      },
      worked_trace: { input: 'n=4', three_stages: ['place row 0', 'prune col', 'emit board'] },
      extra_inferences: [
        {
          id: 'diag-index',
          question: 'How do diagonals collide?',
          visual_cue: 'Matching r-c cords light together.',
          rule: 'Track r-c and r+c sets.',
          bug_prevented: 'Checking only rows and columns.',
        },
      ],
      edge_case_probes: [
        { case: 'n=2', trace: 'No safe second row.', lesson: 'Returns empty slice.' },
      ],
      recall_probe: [{ q: 'Which sets mark diagonals?', a: 'row-col and row+col.' }],
    } satisfies MemoryRoomSceneSpec;
    render(<SceneHarness spec={v31} />);

    const chain = screen.getByRole('region', { name: 'Why the room works' });
    expect(Array.from(chain.querySelectorAll('li small'), (label) => label.textContent)).toEqual([
      'Visual paradox',
      'Constraint question',
      'Invariant rule',
      'Code mapping',
    ]);
    expect(chain.querySelector('code')?.textContent).toBe('if !safe(row, col) { continue }');
    expect(screen.getByText('Worked trace (n=4)')).toBeTruthy();
    expect(screen.getByText('Deep recall inferences (1)')).toBeTruthy();
    expect(screen.getByText('Edge-case probes (1)')).toBeTruthy();
    expect(screen.getByText('Active recall quiz (1)')).toBeTruthy();
    expect(screen.getByText('Authored · unreviewed')).toBeTruthy();
    expect(screen.queryByText('Authored · photo verified')).toBeNull();
    expect(screen.getByRole('button', { name: /^Ness, the anchor/ })).toBeTruthy();
  });

  it('keeps compact and unreviewed plates free of inferred markers', () => {
    const { probe: _probe, ...sceneWithoutProbe } = scene;
    const needsReview = {
      ...sceneWithoutProbe,
      key: 'n-queens:alternate',
      status: 'needs-review',
      variantLabel: 'Alternate painting',
      characters: [],
      facts: [],
      hotspots: [],
    } satisfies MemoryRoomSceneSpec;
    const { rerender } = render(<SceneHarness presentation="compact" />);
    expect(screen.queryByRole('button', { name: /^Ness, the anchor/ })).toBeNull();

    rerender(<SceneHarness spec={needsReview} />);
    expect(screen.getByText('Scene clues not authored for this plate yet')).toBeTruthy();
    expect(screen.getByText('Alternate painting')).toBeTruthy();
    expect(screen.getByText('Ness places queens and cuts unsafe branches.')).toBeTruthy();
    expect(screen.queryByRole('button', { name: /scene clues/i })).toBeNull();
  });

  it('brings a pinned cue into view once, not again when the plate changes around it', () => {
    const scroll = vi.fn();
    const original = Element.prototype.scrollIntoView;
    Element.prototype.scrollIntoView = scroll;
    try {
      render(<SceneHarness />);
      fireEvent.click(
        screen.getByRole('button', {
          name: 'Ness, the anchor. She places one queen and closes every unsafe route.',
        }),
      );
      const settled = scroll.mock.calls.length;
      expect(settled).toBeGreaterThan(0);

      // Hiding the dots changes the scene, not the cue the decoder follows.
      fireEvent.click(screen.getByRole('button', { name: 'Hide scene clues' }));
      fireEvent.click(screen.getByRole('button', { name: 'Show scene clues' }));
      expect(scroll.mock.calls.length).toBe(settled);
    } finally {
      Element.prototype.scrollIntoView = original;
    }
  });
});
