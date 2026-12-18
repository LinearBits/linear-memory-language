import { describe, expect, it } from 'vitest';
import type { SimilarProblem } from '@/content/similarProblems';
import { TWO_POINTER_MEMORY_FAMILY } from '@/content/twoPointerMemoryFamily';
import {
  familyCodeShare,
  familyNeighbours,
  similarRailGroups,
  stripGroupLevelPrefix,
} from './similarRail';

const catalog = {
  getItem: (id: string) => {
    const entry = TWO_POINTER_MEMORY_FAMILY.find((member) => member.id === id);
    return entry ? ({ id, title: entry.title, difficulty: 'Easy' } as never) : undefined;
  },
};

function rail(id: string) {
  const member = TWO_POINTER_MEMORY_FAMILY.find((entry) => entry.id === id)!;
  const rows = familyNeighbours(catalog, member).map((neighbour: SimilarProblem) => ({
    neighbour,
  }));
  return { member, groups: similarRailGroups(rows, member) };
}

describe('similarRailGroups for the two-pointer class', () => {
  it('opens Linked List Cycle on Linked List Cycle II, its closest code in the same move', () => {
    const { groups } = rail('linked-list-cycle');
    expect(groups[0]?.label).toBe('Same move · fast and slow walkers');
    expect(groups[0]?.rows[0]?.neighbour.itemId).toBe('prep-linked-lists-detect-loop');
  });

  it('keeps every member once and orders each group by shared code', () => {
    for (const entry of TWO_POINTER_MEMORY_FAMILY) {
      const { groups } = rail(entry.id);
      const ids = groups.flatMap((group) => group.rows.map((row) => row.neighbour.itemId));
      expect(new Set(ids).size, entry.id).toBe(TWO_POINTER_MEMORY_FAMILY.length - 1);
      for (const group of groups) {
        const shares = group.rows.map((row) => familyCodeShare(entry.id, row.neighbour.itemId));
        expect(shares, `${entry.id} · ${group.label}`).toEqual([...shares].sort((a, b) => b - a));
      }
    }
  });

  it('leaves the starting room on its lesson levels', () => {
    const { groups } = rail('prep-trees-lowest-common-ancestor-of-a-binary-tree-iii');
    expect(groups.map((group) => group.label)).toEqual([
      'Level 1 · direct matches',
      'Level 2 · transfer',
      'Level 3 · transfer',
    ]);
  });

  it('strips redundant level prefixes only when multiple groups are shown', () => {
    expect(stripGroupLevelPrefix('Level 1 · direct matches', 3, 'Level 1 · fast and slow')).toBe(
      'fast and slow',
    );
    expect(stripGroupLevelPrefix('Level 1 · direct matches', 1, 'Level 1 · fast and slow')).toBe(
      'Level 1 · fast and slow',
    );
    expect(stripGroupLevelPrefix('Same move · inward', 2, 'Level 2 · inward')).toBe(
      'Level 2 · inward',
    );
  });
});
