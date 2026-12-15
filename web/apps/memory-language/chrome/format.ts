import { plural } from '@/lib/utils/plural';

const countFormat = new Intl.NumberFormat(undefined, { maximumFractionDigits: 0 });

export function formatCount(value: number): string {
  return countFormat.format(Number.isFinite(value) ? value : 0);
}

/** A grouped count with a count-aware noun: `countOf(1, 'entry', 'entries')` → "1 entry". */
export function countOf(value: number, one: string, many?: string): string {
  const n = Number.isFinite(value) ? value : 0;
  return `${countFormat.format(n)} ${plural(n, one, many)}`;
}

type SortKey = string | number | null | undefined;

const collator = new Intl.Collator(undefined, { numeric: true, sensitivity: 'base' });

function present(value: SortKey): value is string | number {
  return value !== null && value !== undefined && value !== '' && !Number.isNaN(value);
}

function compareKeys(a: string | number, b: string | number): number {
  if (typeof a === 'number' && typeof b === 'number') return a - b;
  return collator.compare(String(a), String(b));
}

/**
 * `rows` ordered by `sort` (a field, `-field` for descending) read through
 * `readers`. Empty values go last either way and ties keep their order; no
 * sort or an unknown field returns `rows` as given.
 */
export function sortRowsBy<T>(
  rows: readonly T[],
  sort: string | undefined,
  readers: Readonly<Record<string, (row: T) => SortKey>>,
): readonly T[] {
  const descending = sort?.startsWith('-') ?? false;
  const field = descending ? sort?.slice(1) : sort;
  if (!field || !Object.hasOwn(readers, field)) return rows;
  const read = readers[field]!;
  return rows
    .map((row, index) => ({ row, index, value: read(row) }))
    .sort((a, b) => {
      if (present(a.value) && present(b.value)) {
        const order = compareKeys(a.value, b.value);
        return (descending ? -order : order) || a.index - b.index;
      }
      if (present(a.value) !== present(b.value)) return present(a.value) ? -1 : 1;
      return a.index - b.index;
    })
    .map((entry) => entry.row);
}
