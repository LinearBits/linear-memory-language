import { FootprintsIcon } from 'lucide-react';
import { Badge, chromeText, cn } from '@linearbits/sdk/ui';
import { ButtonLink } from '@memory/chrome/controls';
import { formatCount } from '@memory/chrome/format';
import { paletteStyle, type LibraryTotals } from '../library';
import type { PalaceDefinition } from '../palaces';
import { palacePlayPath } from '../paths';
import { PalaceProgressBar } from './PalaceProgressBar';

const CELL = 'px-3 py-2';
const LABEL = cn(chromeText.xs, 'font-semibold whitespace-nowrap text-ink2');
const HEAD = cn(LABEL, CELL);
const NUM = 'text-end tabular-nums';
const FIGURE = cn(chromeText.sm, CELL, NUM, 'text-ink2');

/** The worlds as one compact table: route size and what this device remembers of each. */
export function PalaceList({
  palaces,
  remembered,
  lastPalaceId,
  totals,
  filtered,
}: {
  readonly palaces: readonly PalaceDefinition[];
  readonly remembered: Readonly<Record<string, number>>;
  readonly lastPalaceId: string | null;
  readonly totals: LibraryTotals;
  readonly filtered: boolean;
}) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse">
        <caption className="sr-only">
          Memory palaces and the scenes remembered on this device
        </caption>
        <thead>
          <tr>
            <th scope="col" className={cn(HEAD, 'text-start')}>
              Palace
            </th>
            <th scope="col" className={cn(HEAD, NUM)}>
              Rooms
            </th>
            <th scope="col" className={cn(HEAD, NUM)}>
              Scenes
            </th>
            <th scope="col" className={cn(HEAD, 'w-[30%] text-start')}>
              Remembered
            </th>
            <th scope="col" className={HEAD} data-print="hide">
              <span className="sr-only">Walk</span>
            </th>
          </tr>
        </thead>
        <tbody>
          {palaces.map((palace) => {
            const done = remembered[palace.id] ?? 0;
            const complete = done >= palace.sceneCount;
            return (
              <tr key={palace.id} className="border-t border-edge" style={paletteStyle(palace)}>
                <th scope="row" className={cn(CELL, 'text-start font-normal')}>
                  <span className="flex min-w-0 items-center gap-2.5">
                    <span
                      aria-hidden="true"
                      className="size-2.5 shrink-0 rounded-full bg-[var(--palace-accent)]"
                    />
                    <span className="min-w-0">
                      <span className={cn(chromeText.sm, 'block truncate font-semibold text-ink')}>
                        {palace.name}
                      </span>
                      <span className={cn(chromeText.xs, 'block truncate text-ink3')}>
                        {palace.tagline}
                      </span>
                    </span>
                    {palace.id === lastPalaceId && <Badge tone="accent">Last visited</Badge>}
                    {complete && <Badge tone="good">Complete</Badge>}
                  </span>
                </th>
                <td className={FIGURE}>{formatCount(palace.rooms.length)}</td>
                <td className={FIGURE}>{formatCount(palace.sceneCount)}</td>
                <td className={CELL}>
                  <span className="flex min-w-36 items-center gap-2.5">
                    <span className="min-w-0 flex-1">
                      <PalaceProgressBar
                        done={done}
                        total={palace.sceneCount}
                        label={`${palace.name}: scenes remembered`}
                        onPanel
                      />
                    </span>
                    <span className={cn(chromeText.xs, NUM, 'text-ink2')}>
                      {formatCount(done)} / {formatCount(palace.sceneCount)}
                    </span>
                  </span>
                </td>
                <td className={cn(CELL, 'text-end')} data-print="hide">
                  <ButtonLink
                    to={palacePlayPath(palace.id)}
                    icon={<FootprintsIcon aria-hidden="true" className="size-3.5" />}
                  >
                    {done > 0 ? 'Continue' : 'Walk'}
                    <span className="sr-only"> {palace.name}</span>
                  </ButtonLink>
                </td>
              </tr>
            );
          })}
        </tbody>
        <tfoot>
          <tr className="border-t border-edge">
            <th scope="row" className={cn(LABEL, CELL, 'text-start')}>
              {filtered ? 'Shown worlds' : 'All worlds'}
            </th>
            <td className={cn(FIGURE, 'font-semibold')}>{formatCount(totals.rooms)}</td>
            <td className={cn(FIGURE, 'font-semibold')}>{formatCount(totals.scenes)}</td>
            <td className={cn(chromeText.xs, CELL, NUM, 'font-semibold text-ink2')}>
              {formatCount(totals.remembered)} / {formatCount(totals.scenes)}
            </td>
            <td data-print="hide" />
          </tr>
        </tfoot>
      </table>
    </div>
  );
}
