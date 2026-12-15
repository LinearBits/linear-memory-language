import { ListTree } from 'lucide-react';
import { chromeText, cn, EmptyState, focusRing } from '@linearbits/sdk/ui';
import { Switch } from '@memory/chrome/controls';
import { noMatchesEmpty, SearchField } from '@memory/chrome/feedback';
import { countOf } from '@memory/chrome/format';
import { Stack } from '@memory/chrome/layout';
import type { Heading } from '../lib/markdown';

function entryClass(level: number, current: boolean): string {
  return cn(
    chromeText.xs,
    focusRing,
    'block truncate rounded-[calc(var(--radius)-2px)] px-2 py-1 pointer-coarse:py-2',
    level === 2 ? 'font-medium text-ink' : level === 3 ? 'ps-4 text-ink2' : 'ps-6 text-ink3',
    current ? 'bg-[var(--eh-soft-2)] text-[var(--eh-ink)]' : 'hover:bg-panel2',
  );
}

/** The grammar's contents rail: a section finder, the subsections switch, and the outline. */
export function GrammarContents({
  contents,
  filter,
  onFilterChange,
  subsections,
  onSubsectionsChange,
  current,
  onOpen,
  inputRef,
}: {
  readonly contents: readonly Heading[];
  readonly filter: string;
  readonly onFilterChange: (filter: string) => void;
  readonly subsections: boolean;
  readonly onSubsectionsChange: (subsections: boolean) => void;
  readonly current: string | null;
  readonly onOpen: (slug: string) => void;
  readonly inputRef: (input: HTMLInputElement | null) => void;
}) {
  const filtering = filter.trim() !== '';
  return (
    <nav
      aria-label="Grammar contents"
      data-print="hide"
      className="flex max-h-[35%] shrink-0 flex-col border-b border-edge bg-panel md:max-h-none md:w-72 md:border-e md:border-b-0"
    >
      <Stack tight className="border-b border-edge p-2">
        <SearchField
          slashFocus
          inputRef={inputRef}
          value={filter}
          onChange={onFilterChange}
          onClear={() => onFilterChange('')}
          label="Find a section"
          placeholder="Find a section…"
        />
        <Switch
          checked={subsections}
          onChange={onSubsectionsChange}
          label="Subsections"
          disabled={filtering}
          className="px-1"
        />
        <p role="status" className="sr-only">
          {filtering ? countOf(contents.length, 'section') : ''}
        </p>
      </Stack>
      {contents.length > 0 ? (
        <ol className="min-h-0 flex-1 overflow-y-auto p-2">
          {contents.map((heading) => (
            <li key={heading.id}>
              <a
                href={`?section=${encodeURIComponent(heading.id)}`}
                onClick={(event) => {
                  event.preventDefault();
                  onOpen(heading.id);
                }}
                aria-current={current === heading.id ? 'location' : undefined}
                className={entryClass(heading.level, current === heading.id)}
                title={heading.text}
              >
                {heading.text}
              </a>
            </li>
          ))}
        </ol>
      ) : filtering ? (
        <EmptyState
          className="min-h-0 overflow-y-auto"
          {...noMatchesEmpty({
            onClear: () => onFilterChange(''),
            clearLabel: 'Clear the filter',
            title: 'No section matches',
            hint: 'Try another word from a section title.',
          })}
        />
      ) : (
        <EmptyState
          className="min-h-0 overflow-y-auto"
          icon={<ListTree />}
          title="This document has no sections"
        />
      )}
    </nav>
  );
}
