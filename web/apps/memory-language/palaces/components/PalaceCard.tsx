import { Link } from 'react-router-dom';
import { ArrowRightIcon } from 'lucide-react';
import { cn, focusRing } from '@linearbits/sdk/ui';
import { countOf, formatCount } from '@memory/chrome/format';
import { paletteStyle } from '../library';
import type { PalaceDefinition } from '../palaces';
import { palacePlayPath } from '../paths';
import { PalacePortrait } from './PalacePortrait';
import { PalaceProgressBar } from './PalaceProgressBar';

/** One world in the gallery: its façade, route size, and what this device remembers. */
export function PalaceCard({
  palace,
  index,
  remembered,
  isLast,
  showArt,
}: {
  readonly palace: PalaceDefinition;
  readonly index: number;
  readonly remembered: number;
  readonly isLast: boolean;
  readonly showArt: boolean;
}) {
  const started = remembered > 0;
  return (
    <article className="palaces-card" style={paletteStyle(palace)}>
      <div className="palaces-card__topline">
        <span>{String(index + 1).padStart(2, '0')}</span>
        <span>{isLast ? 'Last visited' : palace.eyebrow}</span>
      </div>
      {showArt && <PalacePortrait palaceId={palace.id} />}
      <div className="palaces-card__copy">
        <p className="palaces-card__tagline">{palace.tagline}</p>
        <h3>{palace.name}</h3>
        <p className="palaces-card__description">{palace.description}</p>
        <div className="palaces-card__meta">
          <span>{countOf(palace.rooms.length, 'room')}</span>
          <span>{countOf(palace.sceneCount, 'scene')}</span>
        </div>
        <div className="palaces-card__progress">
          <PalaceProgressBar
            done={remembered}
            total={palace.sceneCount}
            label={`${palace.name}: scenes remembered`}
          />
          <span>
            {formatCount(remembered)} / {formatCount(palace.sceneCount)} remembered
          </span>
        </div>
      </div>
      <Link
        to={palacePlayPath(palace.id)}
        className={cn(focusRing, 'palaces-card__enter')}
        data-print="hide"
      >
        {started ? 'Continue walking' : 'Walk this palace'}
        <ArrowRightIcon aria-hidden="true" className="size-4 rtl:-scale-x-100" />
      </Link>
    </article>
  );
}
