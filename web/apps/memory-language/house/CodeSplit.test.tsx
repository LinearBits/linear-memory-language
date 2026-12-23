/**
 * @vitest-environment happy-dom
 */
import { act, cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import type { MemoryRoomDoor } from '@/surfaces/learning/learn/memory-rooms/useMemoryRoomWalk';
import { CodeSplit, type CodeSplitControl } from './CodeSplit';

const SEARCH = `func search(nums []int, target int) int {
  lo, hi := 0, len(nums)-1
  for lo <= hi {
    mid := lo + (hi-lo)/2
    if nums[mid] == target {
      return mid
    }
    if nums[mid] < target {
      lo = mid + 1
    } else {
      hi = mid - 1
    }
  }
  return -1
}`;

const INSERT = `func searchInsert(nums []int, target int) int {
  lo, hi := 0, len(nums)-1
  for lo <= hi {
    mid := lo + (hi-lo)/2
    if nums[mid] < target {
      lo = mid + 1
    } else {
      hi = mid - 1
    }
  }
  return lo
}`;

const TWO_SUM = `func twoSum(nums []int, target int) []int {
  seen := map[int]int{}
  for i, n := range nums {
    if j, ok := seen[target-n]; ok {
      return []int{j, i}
    }
    seen[n] = i
  }
  return nil
}`;

const CODE: Record<string, { lang: string; text: string; role?: 'alternative' }[]> = {
  search: [
    { lang: 'go', text: SEARCH },
    { lang: 'python', text: 'def search(nums, target):\n    return -1' },
  ],
  insert: [
    { lang: 'go', text: INSERT },
    { lang: 'python', text: 'def search_insert(nums, target):\n    return 0' },
  ],
  'java-search': [
    { lang: 'go', text: SEARCH },
    {
      lang: 'java',
      text: 'class Solution {\n  int search(int[] nums, int target) { return -1; }\n}',
    },
  ],
  'java-insert': [
    { lang: 'go', text: INSERT },
    {
      lang: 'java',
      text: 'class Solution {\n  int searchInsert(int[] nums, int target) { return 0; }\n}',
    },
  ],
  'two-sum': [{ lang: 'go', text: TWO_SUM }],
  // Python exists only as an alternate approach, which the pane never shows.
  'alt-python': [
    { lang: 'go', text: SEARCH },
    { lang: 'python', text: 'def other(nums):\n    return 0', role: 'alternative' },
  ],
  unpublished: [],
};

const highlightRenders = vi.hoisted(() => ({ count: 0 }));
vi.mock('@/lib/editor/shikiSnippet', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@/lib/editor/shikiSnippet')>();
  return { ...actual, peekSnippetShiki: actual.highlightSnippetPlain };
});

vi.mock('@/components/code/HighlightedCode', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@/components/code/HighlightedCode')>();
  return {
    ...actual,
    HighlightedCode: (props: Parameters<typeof actual.HighlightedCode>[0]) => {
      highlightRenders.count += 1;
      return actual.HighlightedCode(props);
    },
  };
});

vi.mock(
  '@/surfaces/learning/learn/memory-room/study/memoryRoomSolutions',
  async (importOriginal) => {
    const actual =
      await importOriginal<
        typeof import('@/surfaces/learning/learn/memory-room/study/memoryRoomSolutions')
      >();
    // Stable per problem, like the real hook's cached read and memoized retry.
    const results = new Map<string, unknown>();
    const empty = { solution: null, retry: () => {} };
    return {
      ...actual,
      useMemoryRoomSolution: (subject: { itemId: string } | null) => {
        if (!subject) return empty;
        if (!results.has(subject.itemId)) {
          results.set(subject.itemId, {
            solution: {
              itemId: subject.itemId,
              variants: CODE[subject.itemId] ?? [],
              unavailable: !(CODE[subject.itemId] ?? []).length,
              unreachable: false,
              ...(subject.itemId === 'pro-only'
                ? {
                    locked: true,
                    unlock: { locked: true, min_plan: 'pro', access: 'read' as const },
                  }
                : {}),
            },
            retry: () => {},
          });
        }
        return results.get(subject.itemId);
      },
    };
  },
);

function door(itemId: string, title: string): MemoryRoomDoor {
  return {
    itemId,
    pluginId: itemId,
    title,
    difficulty: 'Easy',
    courseId: 'search',
    courseTitle: 'Search',
    topicId: 'binary',
    topicTitle: 'Binary search',
    ordinal: 1,
    roomKey: itemId,
  };
}

function renderSplit(leftId = 'search', rightId = 'insert') {
  const onSwap = vi.fn();
  const onApproach = vi.fn();
  const controlRef = { current: null as CodeSplitControl | null };
  const view = render(
    <CodeSplit
      left={door(leftId, 'Binary search')}
      right={door(rightId, 'Search insert position')}
      onSwap={onSwap}
      onApproach={onApproach}
      controlRef={controlRef}
    />,
  );
  return { ...view, onSwap, onApproach, controlRef };
}

afterEach(cleanup);

describe('CodeSplit', () => {
  it('scores the pair and lists the parts both solutions share', () => {
    const { container } = renderSplit();
    expect(screen.getByText(/The two solutions are \d+% alike/)).toBeTruthy();
    expect(screen.getByText('Near twins')).toBeTruthy();
    const parts = within(screen.getByRole('navigation', { name: 'Matching parts' })).getAllByRole(
      'button',
    );
    expect(parts.length).toBeGreaterThan(0);
    expect(parts[0]!.textContent).toMatch(/binary.search/i);
    // Each part is tinted in both panes.
    expect(container.querySelectorAll('[data-side="left"] .code-split__band').length).toBe(
      parts.length,
    );
    expect(container.querySelectorAll('[data-side="right"] .code-split__band').length).toBe(
      parts.length,
    );
  });

  it('marks the line only one side has inside a shared part', () => {
    const { container } = renderSplit();
    expect(
      container.querySelectorAll('[data-side="left"] .code-split__gap').length,
    ).toBeGreaterThan(0);
  });

  it('picks a part from the list and highlights it on both sides', () => {
    const { container } = renderSplit();
    const part = within(screen.getByRole('navigation', { name: 'Matching parts' })).getAllByRole(
      'button',
    )[0]!;
    fireEvent.click(part);
    expect(part.getAttribute('aria-pressed')).toBe('true');
    expect(container.querySelectorAll('.code-split__band[data-state="active"]').length).toBe(2);
  });

  it('steps through parts with ] from inside, and through the host control', () => {
    const { container, controlRef } = renderSplit();
    const root = container.querySelector('.code-split')!;
    const pressed = () => container.querySelector('.code-split__part[aria-pressed="true"]');
    const keyDown = fireEvent.keyDown(root, { key: ']' });
    // Marked handled, so the workspace's own `]` (next problem) stands down.
    expect(keyDown).toBe(false);
    expect(pressed()?.getAttribute('data-link')).toBe('link-1');
    // One shared part here, so stepping back wraps onto it again.
    act(() => controlRef.current?.step(-1));
    expect(pressed()?.getAttribute('data-link')).toBe('link-1');
  });

  it('leaves [ and ] alone outside the split', () => {
    const { container } = renderSplit();
    const outside = document.createElement('button');
    document.body.append(outside);
    expect(fireEvent.keyDown(outside, { key: ']' })).toBe(true);
    expect(container.querySelector('.code-split__part[aria-pressed="true"]')).toBeNull();
    outside.remove();
  });

  it('clears the pick through the host control before the host closes', () => {
    const { container, controlRef } = renderSplit();
    fireEvent.keyDown(container.querySelector('.code-split')!, { key: ']' });
    let consumed: boolean | undefined;
    act(() => {
      consumed = controlRef.current?.escape();
    });
    expect(consumed).toBe(true);
    expect(container.querySelector('.code-split__part[aria-pressed="true"]')).toBeNull();
    expect(controlRef.current?.escape()).toBe(false);
  });

  it('offers the approach split when nothing lines up', () => {
    const { onApproach } = renderSplit('search', 'two-sum');
    expect(screen.queryByText(/Near twins|Close cousins/)).toBeNull();
    fireEvent.click(screen.getByRole('button', { name: /Compare the approach instead/ }));
    expect(onApproach).toHaveBeenCalledTimes(1);
  });

  it('switches both panes to a shared language', () => {
    renderSplit();
    const go = screen.getByRole('button', { name: 'GO' });
    expect(go.getAttribute('aria-pressed')).toBe('true');
    fireEvent.click(screen.getByRole('button', { name: 'PY' }));
    expect(screen.getByRole('button', { name: 'PY' }).getAttribute('aria-pressed')).toBe('true');
    expect(
      screen.getByRole('group', { name: 'Binary search solution, scrollable' }).textContent,
    ).toMatch(/def search/);
  });

  it('gives the pane with longer lines more width', () => {
    const { container } = renderSplit('search', 'two-sum');
    const split = container.querySelector<HTMLElement>('.code-split__split')!;
    expect(parseFloat(split.style.getPropertyValue('--split-right'))).toBeGreaterThan(
      parseFloat(split.style.getPropertyValue('--split-left')),
    );
  });

  it('defaults to Java and lets readers show line numbers in both panes', () => {
    const { container } = renderSplit('java-search', 'java-insert');
    expect(screen.getByRole('button', { name: 'JAVA' }).getAttribute('aria-pressed')).toBe('true');
    expect(
      screen.getByRole('group', { name: 'Binary search solution, scrollable' }).textContent,
    ).toMatch(/class Solution/);
    expect(container.querySelectorAll('.piece-code-gutter').length).toBe(0);
    expect(container.querySelectorAll('.piece-code-wrap').length).toBe(2);

    const toggle = screen.getByRole('button', { name: 'Line numbers' });
    expect(toggle.getAttribute('aria-pressed')).toBe('false');
    fireEvent.click(toggle);
    expect(toggle.getAttribute('aria-pressed')).toBe('true');
    expect(container.querySelectorAll('.piece-code-gutter').length).toBeGreaterThan(0);
  });

  it('offers only languages both panes can show', () => {
    renderSplit('alt-python', 'insert');
    expect(screen.queryByRole('button', { name: 'PY' })).toBeNull();
    expect(screen.queryByText(/published in different languages/)).toBeNull();
  });

  it('leaves [ and ] to the workspace when there is nothing to step', () => {
    const { container } = renderSplit('search', 'two-sum');
    expect(fireEvent.keyDown(container.querySelector('.code-split')!, { key: ']' })).toBe(true);
  });

  it('says it cannot match when one side has no published code', () => {
    renderSplit('search', 'unpublished');
    expect(screen.getByText('Can’t match yet')).toBeTruthy();
    expect(screen.getByText('No solution is published for this problem yet.')).toBeTruthy();
  });

  it('asks for the unlock when the API withheld one side’s code', () => {
    renderSplit('search', 'pro-only');
    expect(screen.getByText('Search insert position is locked')).toBeTruthy();
    expect(screen.getByText(/This solution is part of Pro/)).toBeTruthy();
    expect(screen.queryByText('No solution is published for this problem yet.')).toBeNull();
  });

  it('captions each pane by which problem it holds, so a swap reads right', () => {
    render(
      <CodeSplit
        left={door('insert', 'Search insert position')}
        right={door('search', 'Binary search')}
        onSwap={vi.fn()}
        labels={['Similar', 'This problem']}
      />,
    );
    expect(
      screen.getByRole('region', { name: 'Similar: solution for Search insert position' }),
    ).toBeTruthy();
    expect(
      screen.getByRole('region', { name: 'This problem: solution for Binary search' }),
    ).toBeTruthy();
  });

  it('remeasures on a scroll frame without re-rendering either code pane', async () => {
    const { container } = renderSplit();
    const [leftSheet] = container.querySelectorAll<HTMLElement>('.code-split__sheet');
    const [leftScroll] = container.querySelectorAll<HTMLElement>('.code-split__scroll');
    let sheetTop = 0;
    const measureSheet = vi
      .spyOn(leftSheet!, 'getBoundingClientRect')
      .mockImplementation(() => new DOMRect(0, sheetTop, 200, 400));
    for (const line of leftSheet!.querySelectorAll('.piece-code-line')) {
      vi.spyOn(line, 'getBoundingClientRect').mockImplementation(() => new DOMRect(0, sheetTop));
    }
    const frame = () =>
      act(() => new Promise<void>((resolve) => requestAnimationFrame(() => resolve())));
    await frame();
    const before = highlightRenders.count;
    measureSheet.mockClear();

    sheetTop = -120;
    fireEvent.scroll(leftScroll!);
    await frame();
    expect(measureSheet).toHaveBeenCalled();
    expect(highlightRenders.count).toBe(before);
  });

  it('swaps sides on request', () => {
    const { onSwap } = renderSplit();
    fireEvent.click(screen.getByRole('button', { name: /Swap/ }));
    expect(onSwap).toHaveBeenCalled();
  });

  it('supports controlled language and line-number preferences across neighbour switches', () => {
    const onPreferredLangChange = vi.fn();
    const onToggleLineNumbers = vi.fn();
    const { container, rerender } = render(
      <CodeSplit
        left={door('search', 'Binary search')}
        right={door('insert', 'Search insert position')}
        onSwap={vi.fn()}
        preferredLang="python"
        onPreferredLangChange={onPreferredLangChange}
        showLineNumbers
        onToggleLineNumbers={onToggleLineNumbers}
      />,
    );
    expect(screen.getByRole('button', { name: 'PY' }).getAttribute('aria-pressed')).toBe('true');
    expect(container.querySelectorAll('.piece-code-gutter').length).toBeGreaterThan(0);

    fireEvent.click(screen.getByRole('button', { name: 'GO' }));
    expect(onPreferredLangChange).toHaveBeenCalledWith('go');
    fireEvent.click(screen.getByRole('button', { name: 'Line numbers' }));
    expect(onToggleLineNumbers).toHaveBeenCalledTimes(1);

    rerender(
      <CodeSplit
        left={door('search', 'Binary search')}
        right={door('two-sum', 'Two sum')}
        onSwap={vi.fn()}
        preferredLang="python"
        onPreferredLangChange={onPreferredLangChange}
        showLineNumbers
        onToggleLineNumbers={onToggleLineNumbers}
      />,
    );
    expect(container.querySelectorAll('.piece-code-gutter').length).toBeGreaterThan(0);
  });

  it('updates SVG ribbon path coordinates directly on scroll without re-rendering panes', async () => {
    let leftTop = 40;
    const rectSpy = vi
      .spyOn(HTMLElement.prototype, 'getBoundingClientRect')
      .mockImplementation(function (this: HTMLElement) {
        if (this.classList.contains('code-split__split')) return new DOMRect(0, 0, 800, 500);
        if (this.classList.contains('code-split__pane')) {
          return this.dataset.side === 'left'
            ? new DOMRect(0, 0, 360, 500)
            : new DOMRect(440, 0, 360, 500);
        }
        if (this.classList.contains('code-split__scroll')) {
          const isLeft = this.closest('[data-side="left"]') !== null;
          return new DOMRect(isLeft ? 0 : 440, 40, 360, 460);
        }
        if (this.classList.contains('code-split__sheet')) {
          const isLeft = this.closest('[data-side="left"]') !== null;
          return new DOMRect(isLeft ? 0 : 440, isLeft ? leftTop : 40, 360, 400);
        }
        if (this.classList.contains('piece-code-line')) {
          const parent = this.parentElement;
          const idx = parent ? [...parent.children].indexOf(this) : 0;
          const isLeft = this.closest('[data-side="left"]') !== null;
          return new DOMRect(0, (isLeft ? leftTop : 40) + idx * 20, 300, 20);
        }
        return new DOMRect(0, 0, 0, 0);
      });
    try {
      const { container } = renderSplit();
      const [leftScroll] = container.querySelectorAll<HTMLElement>('.code-split__scroll');
      const frame = () =>
        act(() => new Promise<void>((resolve) => requestAnimationFrame(() => resolve())));
      await frame();
      const pathEl = container.querySelector<SVGPathElement>('.code-split__ribbon path');
      const dBefore = pathEl?.getAttribute('d');
      expect(dBefore).toBeTruthy();
      const rendersBefore = highlightRenders.count;

      leftTop = 10;
      fireEvent.scroll(leftScroll!);
      await frame();
      expect(highlightRenders.count).toBe(rendersBefore);
      expect(pathEl?.getAttribute('d')).not.toBe(dBefore);
    } finally {
      rectSpy.mockRestore();
    }
  });

  it('disables toolbar controls when neither solution has code to display', () => {
    renderSplit('unpublished', 'unpublished');
    expect(
      (screen.getByRole('button', { name: 'Line numbers' }) as HTMLButtonElement).disabled,
    ).toBe(true);
    expect(
      (screen.getByRole('button', { name: /Linked scroll/ }) as HTMLButtonElement).disabled,
    ).toBe(true);
    expect((screen.getByRole('button', { name: /Swap/ }) as HTMLButtonElement).disabled).toBe(true);
  });
});
