import { Link } from 'react-router-dom';
import { ArrowRightIcon } from 'lucide-react';
import { cn, focusRing } from '@linearbits/sdk/ui';
import { plural } from '@/lib/utils/plural';
import { countOf, formatCount } from '@memory/chrome/format';
import { paletteStyle, type LibraryTotals } from '../library';
import type { PalaceDefinition } from '../palaces';
import { palacePlayPath } from '../paths';
import { PalacePortrait } from './PalacePortrait';

/** The banner over the gallery: the palace to resume (or begin) and the library at a glance. */
export function FeaturedPalace({
  palace,
  resuming,
  remembered,
  totals,
}: {
  readonly palace: PalaceDefinition;
  readonly resuming: boolean;
  readonly remembered: number;
  readonly totals: LibraryTotals;
}) {
  return (
    <section
      className="palaces-featured"
      style={paletteStyle(palace)}
      aria-label={`Featured palace: ${palace.name}`}
    >
      <div className="palaces-featured__copy">
        <p className="palaces-eyebrow">
          <span className="palaces-eyebrow__dot" aria-hidden="true" />
          {resuming ? 'Resume your journey' : 'Featured journey'} · {palace.eyebrow}
        </p>
        <h2>
          Don&apos;t just study it. <span>Go there.</span>
        </h2>
        <p className="palaces-featured__lede">
          Enter {palace.name}, walk from room to room, and recall each idea before the room reveals
          it.
        </p>
        <div className="palaces-featured__actions">
          <Link
            to={palacePlayPath(palace.id)}
            className={cn(focusRing, 'palaces-featured__cta')}
            data-print="hide"
          >
            {resuming ? `Resume ${palace.name}` : `Begin with ${palace.name}`}
            <ArrowRightIcon aria-hidden="true" className="size-4 rtl:-scale-x-100" />
          </Link>
          <span className="palaces-featured__note">
            {formatCount(remembered)} of {countOf(palace.sceneCount, 'scene')} remembered
          </span>
        </div>
        <dl className="palaces-stats" aria-label="Palace library">
          <div>
            <dt>{plural(totals.worlds, 'living world')}</dt>
            <dd>{formatCount(totals.worlds)}</dd>
          </div>
          <div>
            <dt>{plural(totals.scenes, 'memory scene')}</dt>
            <dd>{formatCount(totals.scenes)}</dd>
          </div>
          <div>
            <dt>remembered here</dt>
            <dd>{formatCount(totals.remembered)}</dd>
          </div>
        </dl>
      </div>
      <div className="palaces-featured__stage">
        <PalacePortrait palaceId={palace.id} />
        <div className="palaces-featured__caption">
          <span>{countOf(palace.rooms.length, 'room')}</span>
          <span className="palaces-featured__rule" aria-hidden="true" />
          <span>{countOf(palace.sceneCount, 'scene')}</span>
        </div>
      </div>
    </section>
  );
}
