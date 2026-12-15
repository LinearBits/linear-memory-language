import type { Heading } from './markdown';

/**
 * The grammar's contents rail: chapters (with their sections when `subsections`
 * is on) while unfiltered, or every heading below the title that contains `filter`.
 */
export function outlineEntries(
  headings: readonly Heading[],
  filter: string,
  subsections = true,
): readonly Heading[] {
  const needle = filter.trim().toLowerCase();
  return headings.filter((heading) =>
    needle
      ? heading.level >= 2 && heading.text.toLowerCase().includes(needle)
      : heading.level === 2 || (subsections && heading.level === 3),
  );
}
