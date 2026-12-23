/** @vitest-environment happy-dom */
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { FoyerSplitCatalog, type FoyerCatalogDoor } from './FoyerSplitCatalog';

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

describe('FoyerSplitCatalog', () => {
  it('precomputes normalized door haystacks once and filters synchronously per keystroke', () => {
    vi.stubGlobal(
      'fetch',
      vi.fn(async () => new Response('', { status: 404 })),
    );

    let cueReads = 0;
    const doors: FoyerCatalogDoor[] = [
      {
        itemId: 'two-sum-sorted',
        title: 'Two Sum II (Sorted)',
        courseId: 'arrays',
        courseTitle: 'Arrays',
        topicTitle: 'Two Pointers',
        get previewCue() {
          cueReads += 1;
          return 'Bruno compares two wooden rods at the pantry table.';
        },
        visited: false,
      },
      {
        itemId: 'climbing-stairs',
        title: 'Climbing Stairs',
        courseId: 'dp',
        courseTitle: 'Dynamic Programming',
        topicTitle: '1-D DP',
        previewCue: 'Tya chooses a path up the stone steps.',
        visited: true,
        state: 'fading',
      },
    ];

    render(
      <FoyerSplitCatalog
        doors={doors}
        wings={[
          { courseId: 'arrays', courseTitle: 'Arrays', count: 1 },
          { courseId: 'dp', courseTitle: 'Dynamic Programming', count: 1 },
        ]}
        dueCount={1}
        onOpenDoor={vi.fn()}
        onOpenPalette={vi.fn()}
        queueContent={<div>Queue</div>}
      />,
    );

    const input = screen.getByRole('searchbox', { name: /Filter rooms and scenes/i });
    const initialReads = cueReads;

    for (const q of ['p', 'pa', 'pan', 'pantry']) {
      fireEvent.change(input, { target: { value: q } });
    }

    expect(screen.getByText('Two Sum II (Sorted)')).toBeTruthy();
    expect(screen.queryByText('Climbing Stairs')).toBeNull();
    // Only the rendered matching card reads `door.previewCue` for JSX display;
    // non-matching or repeated filter passes do not re-normalize door haystacks.
    const nonMatchCueSpy = vi.fn(() => 'Tya chooses a path up the stone steps.');
    const trackedDoors: FoyerCatalogDoor[] = [
      doors[0]!,
      {
        ...doors[1]!,
        get previewCue() {
          return nonMatchCueSpy();
        },
      },
    ];
    cleanup();
    render(
      <FoyerSplitCatalog
        doors={trackedDoors}
        wings={[]}
        dueCount={1}
        onOpenDoor={vi.fn()}
        onOpenPalette={vi.fn()}
        queueContent={<div>Queue</div>}
      />,
    );
    const input2 = screen.getByRole('searchbox', { name: /Filter rooms and scenes/i });
    const readsAfterMount = nonMatchCueSpy.mock.calls.length;
    expect(initialReads).toBeGreaterThanOrEqual(1);

    for (const q of ['w', 'wo', 'woo', 'wood', 'wooden']) {
      fireEvent.change(input2, { target: { value: q } });
    }
    expect(nonMatchCueSpy.mock.calls.length).toBe(readsAfterMount);
    expect(screen.getByText('Two Sum II (Sorted)')).toBeTruthy();
  });
});
