/** @vitest-environment happy-dom */
import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { TWO_POINTER_MEMORY_BY_ID } from '@/content/twoPointerMemoryFamily';
import type { ProblemMemoryRoom } from '@/lib/memory/problemMemoryRoom';
import { TwoPointerRoomStructureReference } from './TwoPointerRoomStructureReference';

const family = TWO_POINTER_MEMORY_BY_ID.get('prep-linked-lists-find-intersection-of-two-lists')!;
const room = {
  id: 'intersection-second',
  kind: 'problem',
  approachId: 'visited-node-set',
} as ProblemMemoryRoom;

afterEach(cleanup);

describe('TwoPointerRoomStructureReference', () => {
  it('shows the input chain and the second solution set', () => {
    render(<TwoPointerRoomStructureReference family={family} room={room} />);
    const reference = screen.getByRole('region', {
      name: 'Data structure references for Find Intersection of Two Lists',
    });
    expect(reference.querySelectorAll('img')).toHaveLength(2);
    expect(reference.textContent).toContain('linked list');
    expect(reference.textContent).toContain('set · second-solution working structure');
  });
});
