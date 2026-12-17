import { Link } from 'react-router-dom';
import { BookOpenText, ChevronLeft, ChevronRight, LibraryBig, Route } from 'lucide-react';
import { Btn, chromeText, cn, focusRing } from '@linearbits/sdk/ui';
import type { Room } from '@linearbits/rooms-3d/types';
import { formatCount } from '@memory/chrome/format';
import { Grid, Stack } from '@memory/chrome/layout';
import { Section } from '@memory/chrome/Section';
import { GRAMMAR_PATH, LIBRARY_PATH, SOURCE_URL } from '../paths';
import { eyebrowClass, Fact, linkClass, OutLink } from './parts';

/** A district's stop on the route, two digits wide ("03"). */
export function routeNumber(order: number): string {
  return String(order).padStart(2, '0');
}

/** The city's side panel: the current district's facts, the whole route, and onward links. */
export function DistrictGuide({
  room,
  rooms,
  description,
  previousId,
  nextId,
  onSelect,
}: {
  readonly room: Room;
  readonly rooms: readonly Room[];
  readonly description: string;
  readonly previousId: string;
  readonly nextId: string;
  readonly onSelect: (id: string) => void;
}) {
  return (
    <aside
      aria-label="District guide"
      className="flex max-h-[45%] min-h-0 shrink-0 flex-col overflow-y-auto border-t border-border-overlay bg-overlay md:max-h-none md:w-[var(--studio-rail-w,14.5rem)] md:border-t-0 md:border-s"
    >
      <section className="p-3" aria-live="polite">
        <p className={cn(eyebrowClass, 'tabular-nums')}>
          District {formatCount(room.order)} of {formatCount(rooms.length)}
        </p>
        <h2 className="heading-subSection mt-1 text-text">{room.title}</h2>
        <p className={cn(chromeText.sm, 'mt-2 text-foreground-light')}>{room.metaphor}</p>
        <Stack as="dl" tight className="mt-3">
          <Fact label="Recall">{room.recallCue}</Fact>
          <Fact label="Use when">{room.useWhen}</Fact>
          <Fact label="Complexity">{room.complexity}</Fact>
        </Stack>
        <Grid min="6rem" fit className="mt-4">
          <Btn
            icon={<ChevronLeft aria-hidden="true" className="rtl:-scale-x-100" />}
            onClick={() => onSelect(previousId)}
          >
            Previous
          </Btn>
          <Btn onClick={() => onSelect(nextId)}>
            Next
            <ChevronRight aria-hidden="true" className="size-3.5 rtl:-scale-x-100" />
          </Btn>
        </Grid>
      </section>
      <Section
        title="Route"
        icon={Route}
        count={rooms.length}
        resetKeys={[room.id]}
        flush
        className="shrink-0 border-b border-border-default"
      >
        <nav aria-label="Choose a district" className="p-2">
          <ol className="grid gap-0.5">
            {rooms.map((entry) => {
              const current = entry.id === room.id;
              return (
                <li key={entry.id}>
                  <button
                    type="button"
                    aria-current={current ? 'true' : undefined}
                    onClick={() => onSelect(entry.id)}
                    className={cn(
                      focusRing,
                      'flex min-h-[var(--studio-row-h,1.875rem)] w-full items-center gap-2 rounded-[var(--studio-control,0.375rem)] px-2 text-start text-[length:var(--studio-nav-font,0.8125rem)] transition-colors pointer-coarse:min-h-[var(--studio-target-h,2.75rem)]',
                      current
                        ? 'bg-accentbg font-semibold text-text shadow-[inset_2px_0_var(--accent)] rtl:shadow-[inset_-2px_0_var(--accent)]'
                        : 'text-foreground-light hover:bg-surface-200 hover:text-text',
                    )}
                  >
                    <span className="w-5 shrink-0 font-semibold text-[var(--eh-ink)] tabular-nums">
                      {routeNumber(entry.order)}
                    </span>
                    <span className="min-w-0 truncate">{entry.title}</span>
                  </button>
                </li>
              );
            })}
          </ol>
        </nav>
      </Section>
      <section className={cn(chromeText.xs, 'grid gap-2 p-3 text-ink3')}>
        <p>{description}</p>
        <p className="flex flex-wrap gap-x-3">
          <Link to={LIBRARY_PATH} className={linkClass}>
            <LibraryBig aria-hidden="true" className="size-3.5" />
            Room library
          </Link>
          <Link to={GRAMMAR_PATH} className={linkClass}>
            <BookOpenText aria-hidden="true" className="size-3.5" />
            Grammar
          </Link>
          <OutLink href={SOURCE_URL} className={linkClass}>
            Source and licenses
          </OutLink>
        </p>
      </section>
    </aside>
  );
}
