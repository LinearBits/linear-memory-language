import type { Catalog } from '@/content/catalog';
import type { SimilarProblem } from '@/content/similarProblems';
import {
  TWO_POINTER_MEMORY_BY_ID,
  TWO_POINTER_MEMORY_FAMILY,
  twoPointerMotion,
  type TwoPointerMemoryEntry,
} from '@/content/twoPointerMemoryFamily';
import {
  TWO_POINTER_FAMILY_CODE_SHARE,
  TWO_POINTER_FAMILY_CODE_SHARE_IDS,
} from '@/content/_generated/twoPointerFamilyCodeShare';
import { SHARED_MOVES_SCORE } from '@/lib/echoes/pairSimilarity';
import { SIMILAR_DIALOG_RELATIONS } from '@/surfaces/learning/learn/similar/useSimilarDialogNeighbours';

const SHARE_INDEX = new Map(TWO_POINTER_FAMILY_CODE_SHARE_IDS.map((id, index) => [id, index]));
const CLOSEST_CODE_ROWS = 3;

/** Percent of two class members' reference code the split lines up; 0 when unmeasured. */
export function familyCodeShare(left: string, right: string): number {
  const row = SHARE_INDEX.get(left);
  const column = SHARE_INDEX.get(right);
  return row === undefined || column === undefined
    ? 0
    : (TWO_POINTER_FAMILY_CODE_SHARE[row]?.[column] ?? 0);
}

/**
 * The Similar dialog's rail as pure data: the neighbour list and the groups it
 * is shown in, in display order. The first row of the first group is the pair
 * the dialog opens on, so this is what decides the default comparison.
 */

export type SimilarRailGroup<Row> = Readonly<{ key: string; label: string; rows: readonly Row[] }>;

export function familyMemberFor(
  item: Readonly<{ id: string; pluginId?: string | undefined }>,
): TwoPointerMemoryEntry | undefined {
  return TWO_POINTER_MEMORY_BY_ID.get(item.pluginId ?? '') ?? TWO_POINTER_MEMORY_BY_ID.get(item.id);
}

/** Every other class member the catalog holds, path-switchers first, then by level. */
export function familyNeighbours(
  catalog: Pick<Catalog, 'getItem'>,
  member: TwoPointerMemoryEntry,
): SimilarProblem[] {
  return TWO_POINTER_MEMORY_FAMILY.filter(
    (entry) => entry.id !== member.id && catalog.getItem(entry.id),
  )
    .sort((a, b) => {
      if (a.mechanism === 'switch paths' && b.mechanism !== 'switch paths') return -1;
      if (b.mechanism === 'switch paths' && a.mechanism !== 'switch paths') return 1;
      return a.level - b.level;
    })
    .map((entry) => {
      const target = catalog.getItem(entry.id)!;
      return {
        itemId: entry.id,
        title: target.title,
        ...(target.difficulty ? { difficulty: target.difficulty } : {}),
        relation: 'family' as const,
        relationLabel: `${entry.level === 0 ? 'Starting room' : `Level ${entry.level}`} · ${entry.mechanism}`,
      };
    });
}

function levelLabel(level: number): string {
  if (level === 0) return 'Starting room · path switching';
  if (level === 1) return 'Level 1 · direct matches';
  return `Level ${level} · transfer`;
}

export function similarRailGroups<Row extends Readonly<{ neighbour: SimilarProblem }>>(
  rows: readonly Row[],
  familyMember: TwoPointerMemoryEntry | undefined,
): SimilarRailGroup<Row>[] {
  if (!familyMember) {
    return SIMILAR_DIALOG_RELATIONS.flatMap((relation) => {
      const members = rows.filter((row) => row.neighbour.relation === relation);
      const label = members[0]?.neighbour.relationLabel;
      return members.length && label ? [{ key: relation, label, rows: members }] : [];
    });
  }
  // The levels rank the class around LCA III. Any other member leads with the
  // problems whose pointers move the way its own do, so the first pick is a
  // real neighbour, not a path-switch on a different structure. Inside every
  // group the member whose code lines up best comes first: the dialog opens on
  // the code split, so lesson order alone opened on unrelated programs.
  const share = (row: Row) => familyCodeShare(familyMember.id, row.neighbour.itemId);
  const byShare = (group: readonly Row[]) => [...group].sort((a, b) => share(b) - share(a));
  const motion = familyMember.level === 0 ? undefined : twoPointerMotion(familyMember);
  const sameMove =
    motion && motion.key !== 'switch'
      ? byShare(
          rows.filter((row) => {
            const entry = TWO_POINTER_MEMORY_BY_ID.get(row.neighbour.itemId);
            return entry ? twoPointerMotion(entry)?.key === motion.key : false;
          }),
        )
      : [];
  // A member alone in its motion still opens on real shared code when the
  // class has some, rather than on the starting room.
  const closest =
    familyMember.level !== 0 && motion?.key !== 'switch' && !sameMove.length
      ? byShare(rows.filter((row) => share(row) >= SHARED_MOVES_SCORE * 100)).slice(
          0,
          CLOSEST_CODE_ROWS,
        )
      : [];
  const placed = new Set<Row>([...sameMove, ...closest]);
  const levels = familyMember.level === 0 ? [1, 2, 3] : [0, 1, 2, 3];
  const byLevel = levels.flatMap((level) => {
    const members = rows.filter(
      (row) =>
        !placed.has(row) && TWO_POINTER_MEMORY_BY_ID.get(row.neighbour.itemId)?.level === level,
    );
    return members.length
      ? [{ key: `level-${level}`, label: levelLabel(level), rows: byShare(members) }]
      : [];
  });
  if (motion && sameMove.length) {
    return [
      { key: 'same-move', label: `Same move · ${motion.label.toLowerCase()}`, rows: sameMove },
      ...byLevel,
    ];
  }
  return closest.length
    ? [{ key: 'closest-code', label: 'Closest code in the class', rows: closest }, ...byLevel]
    : byLevel;
}
