/**
 * @vitest-environment happy-dom
 */
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import type { MemoryRoomDoor } from '@/surfaces/learning/learn/memory-rooms/useMemoryRoomWalk';
import { CodeCompare } from './CodeCompare';

const LEFT_DOOR: MemoryRoomDoor = {
  itemId: 'two-sum',
  pluginId: 'two-sum',
  title: 'Two Sum',
  difficulty: 'Easy',
  courseId: 'arrays',
  courseTitle: 'Arrays',
  topicId: 'two-pointers',
  topicTitle: 'Two pointers',
  ordinal: 1,
  roomKey: 'two-sum',
};

const RIGHT_DOOR: MemoryRoomDoor = {
  itemId: 'three-sum',
  pluginId: 'three-sum',
  title: 'Three Sum',
  difficulty: 'Medium',
  courseId: 'arrays',
  courseTitle: 'Arrays',
  topicId: 'two-pointers',
  topicTitle: 'Two pointers',
  ordinal: 2,
  roomKey: 'three-sum',
};

const CONVERGE = (name: string) => `func ${name}(nums []int, target int) bool {
  lo, hi := 0, len(nums)-1
  for lo < hi {
    sum := nums[lo] + nums[hi]
    if sum == target {
      return true
    }
    if sum < target {
      lo++
    } else {
      hi--
    }
  }
  return false
}`;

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
              variants:
                subject.itemId === 'unpublished'
                  ? []
                  : [
                      { lang: 'go', text: CONVERGE(subject.itemId.replace('-', '')) },
                      { lang: 'python', text: `# ${subject.itemId} in python` },
                    ],
              unavailable: subject.itemId === 'unpublished',
              unreachable: false,
            }
          : null,
        retry: vi.fn(),
      }),
    };
  },
);

afterEach(cleanup);

describe('CodeCompare', () => {
  it('shows the open room alone until a second problem is picked, and closes', () => {
    const onClear = vi.fn();
    render(<CodeCompare left={LEFT_DOOR} right={null} onSwap={vi.fn()} onClear={onClear} />);

    const pane = screen.getByRole('region', { name: 'This room: solution for Two Sum' });
    // The room's own plaque captions the pane.
    expect(within(pane).getByRole('heading', { name: 'Two Sum' })).toBeTruthy();
    expect(within(pane).getByText(/Arrays/)).toBeTruthy();
    expect(screen.getAllByText(/Pick a second problem from Similar/).length).toBeGreaterThan(0);
    expect(screen.queryByRole('button', { name: /Swap/ })).toBeNull();

    fireEvent.click(screen.getByRole('button', { name: 'Close comparison' }));
    expect(onClear).toHaveBeenCalledTimes(1);
  });

  it('closes on Escape with a single door', () => {
    const onClear = vi.fn();
    render(<CodeCompare left={LEFT_DOOR} right={null} onSwap={vi.fn()} onClear={onClear} />);
    fireEvent.keyDown(window, { key: 'Escape' });
    expect(onClear).toHaveBeenCalledTimes(1);
  });

  it('joins the two solutions on the parts they share', () => {
    const { container } = render(
      <CodeCompare left={LEFT_DOOR} right={RIGHT_DOOR} onSwap={vi.fn()} onClear={vi.fn()} />,
    );
    expect(screen.getByRole('region', { name: 'Compared: solution for Three Sum' })).toBeTruthy();
    expect(screen.getByText(/The two solutions are \d+% alike/)).toBeTruthy();
    const parts = within(screen.getByRole('navigation', { name: 'Matching parts' })).getAllByRole(
      'button',
    );
    expect(parts.length).toBeGreaterThan(0);
    expect(container.querySelectorAll('[data-side="right"] .code-split__band').length).toBe(
      parts.length,
    );
  });

  it('swaps, closes, and lets Escape drop a picked part before it closes', () => {
    const onSwap = vi.fn();
    const onClear = vi.fn();
    render(<CodeCompare left={LEFT_DOOR} right={RIGHT_DOOR} onSwap={onSwap} onClear={onClear} />);

    fireEvent.click(screen.getByRole('button', { name: /Swap/ }));
    expect(onSwap).toHaveBeenCalledTimes(1);

    const part = within(screen.getByRole('navigation', { name: 'Matching parts' })).getAllByRole(
      'button',
    )[0]!;
    fireEvent.click(part);
    expect(part.getAttribute('aria-pressed')).toBe('true');
    fireEvent.keyDown(window, { key: 'Escape' });
    expect(onClear).not.toHaveBeenCalled();
    expect(part.getAttribute('aria-pressed')).toBe('false');

    fireEvent.keyDown(window, { key: 'Escape' });
    expect(onClear).toHaveBeenCalledTimes(1);
    fireEvent.click(screen.getByRole('button', { name: 'Close comparison' }));
    expect(onClear).toHaveBeenCalledTimes(2);
  });

  it('says it cannot match when one side has no code', () => {
    render(
      <CodeCompare
        left={LEFT_DOOR}
        right={{ ...RIGHT_DOOR, itemId: 'unpublished', pluginId: 'unpublished' }}
        onSwap={vi.fn()}
        onClear={vi.fn()}
      />,
    );
    expect(screen.getByText('Can’t match yet')).toBeTruthy();
    expect(screen.getByText('No solution is published for this problem yet.')).toBeTruthy();
  });

  it('switches both panes to a shared language', () => {
    render(<CodeCompare left={LEFT_DOOR} right={RIGHT_DOOR} onSwap={vi.fn()} onClear={vi.fn()} />);
    const py = screen.getByRole('button', { name: 'PY' });
    fireEvent.click(py);
    expect(py.getAttribute('aria-pressed')).toBe('true');
  });
});
