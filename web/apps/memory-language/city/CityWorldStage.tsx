import { useCallback, useEffect, useState, useSyncExternalStore } from 'react';
import {
  ArrowLeftIcon,
  Building2Icon,
  ChevronLeftIcon,
  ChevronRightIcon,
  PanelRightCloseIcon,
  PanelRightOpenIcon,
} from 'lucide-react';
import { Btn, chromeText, cn, INPUT_CLS } from '@linearbits/sdk/ui';
import { BIG_O_CITY_KIT_ROOMS } from '@linearbits/rooms-3d/kitRooms';
import {
  RoomScene,
  type RoomSceneClassNames,
  type RoomSceneRooms,
} from '@linearbits/rooms-3d/RoomScene';
import { BIG_O_CITY as city } from '@linearbits/rooms-3d/big-o-city/world';
import { roomFor } from '@linearbits/rooms-3d/palace';
import { countOf } from '@memory/chrome/format';
import { useKeys } from '@memory/chrome/useKeys';
import { readGuideOpen, writeGuideOpen } from './lib/prefs';
import { RoomSceneHost } from '../../../../city/src/RoomSceneHost';
import { DistrictGuide, routeNumber } from './components/DistrictGuide';

const CITY_ROOMS: RoomSceneRooms = { kits: BIG_O_CITY_KIT_ROOMS };

const SCENE_CLASSES: RoomSceneClassNames = {
  canvasRoot: 'relative size-full',
  host: 'relative size-full',
  focusButton:
    'absolute top-3 end-3 z-[2] rounded-[var(--radius,6px)] border border-border-overlay bg-overlay/90 px-3 py-1.5 text-[12px] font-medium text-text shadow-sm backdrop-blur hover:bg-overlay focus-visible:outline-2 focus-visible:outline-[var(--eh,currentColor)] disabled:opacity-45 max-sm:min-h-[2.75rem] pointer-coarse:min-h-[2.75rem]',
  status:
    'absolute inset-0 z-[1] grid place-items-center bg-overlay/90 p-6 text-center text-sm text-text',
};

const GUIDE_FALLBACK = 'The district guide is still available.';

export const BIG_O_CITY_WORLD_CARD = {
  id: 'big-o-city',
  kind: '3d' as const,
  name: city.name,
  eyebrow: `3D City · ${city.rooms.length} Districts`,
  tagline: city.description,
  roomCount: city.rooms.length,
} as const;

function subscribePageVisibility(listener: () => void): () => void {
  document.addEventListener('visibilitychange', listener);
  return () => document.removeEventListener('visibilitychange', listener);
}

function readPageVisible(): boolean {
  return document.visibilityState !== 'hidden';
}

function useSceneShown(element: HTMLElement | null): boolean {
  const pageVisible = useSyncExternalStore(subscribePageVisibility, readPageVisible, () => true);
  const [onScreen, setOnScreen] = useState(true);
  useEffect(() => {
    if (!element || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver((entries) => {
      const entry = entries[entries.length - 1];
      if (entry) setOnScreen(entry.isIntersecting);
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, [element]);
  return pageVisible && onScreen;
}

function FallbackNotice({
  role,
  message,
  onEnsureGuideOpen,
}: {
  role: 'alert' | 'status';
  message: string;
  onEnsureGuideOpen: () => void;
}) {
  useEffect(() => {
    onEnsureGuideOpen();
  }, [onEnsureGuideOpen]);
  return (
    <div
      role={role}
      className={cn(
        chromeText.sm,
        'absolute inset-0 grid place-items-center p-6 text-center text-white/90',
      )}
    >
      <span>{message}</span>
    </div>
  );
}

export interface CityWorldStageProps {
  readonly chamberId?: string | undefined;
  readonly onSelectChamber?: ((chamberId: string) => void) | undefined;
  readonly onExit?: (() => void) | undefined;
  readonly showStageHeader?: boolean | undefined;
}

/** Router-free 3D BigO City stage for the `/learn/memory/worlds` tab and standalone wrapper. */
export function CityWorldStage({
  chamberId,
  onSelectChamber,
  onExit,
  showStageHeader = true,
}: CityWorldStageProps) {
  const [localChamber, setLocalChamber] = useState(chamberId ?? '');
  const activeChamber = chamberId !== undefined ? chamberId : localChamber;
  const [guideOpen, setGuideOpen] = useState(readGuideOpen);
  const ensureGuideOpen = useCallback(() => {
    setGuideOpen((open) => {
      if (open) return true;
      writeGuideOpen(true);
      return true;
    });
  }, []);
  const [sceneHost, setSceneHost] = useState<HTMLElement | null>(null);
  const sceneShown = useSceneShown(sceneHost);

  const room = roomFor(city, activeChamber);
  const count = city.rooms.length;
  const previous = city.rooms[(room.order + count - 2) % count] ?? room;
  const next = city.rooms[room.order % count] ?? room;

  const selectChamber = useCallback(
    (id: string) => {
      if (onSelectChamber) onSelectChamber(id);
      else setLocalChamber(id);
    },
    [onSelectChamber],
  );

  const toggleGuide = useCallback(() => {
    const nextOpen = !guideOpen;
    setGuideOpen(nextOpen);
    writeGuideOpen(nextOpen);
  }, [guideOpen]);

  useKeys({
    ArrowLeft: () => selectChamber(previous.id),
    ArrowRight: () => selectChamber(next.id),
  });

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      {showStageHeader ? (
        <header className="flex min-h-[2.75rem] shrink-0 flex-wrap items-center justify-between gap-2 border-b border-border-default bg-studio px-3 py-1.5">
          <div className="flex min-w-0 items-center gap-2">
            {onExit ? (
              <Btn
                icon={<ArrowLeftIcon aria-hidden="true" className="size-4 rtl:-scale-x-100" />}
                onClick={onExit}
                className="max-sm:min-h-[2.75rem] pointer-coarse:min-h-[2.75rem]"
              >
                All Worlds
              </Btn>
            ) : null}
            <span
              aria-hidden="true"
              className="grid size-7 shrink-0 place-items-center rounded-[var(--radius,6px)] border border-border-brand bg-accent-bg text-accent-text"
            >
              <Building2Icon className="size-4" />
            </span>
            <div className="min-w-0">
              <h2 className="truncate text-sm font-semibold text-text">{city.name}</h2>
              <p className={cn(chromeText.xs, 'truncate text-foreground-lighter')}>
                {countOf(city.rooms.length, 'district')} · {room.title}
              </p>
            </div>
          </div>

          <div className="flex w-full items-center gap-1.5 sm:w-auto">
            <select
              id="city-district-select"
              name="district"
              aria-label="Choose a district"
              value={room.id}
              onChange={(event) => selectChamber(event.target.value)}
              className={cn(
                INPUT_CLS,
                'min-w-0 flex-1 cursor-pointer pe-7 sm:w-56 sm:flex-none max-sm:min-h-[2.75rem] pointer-coarse:min-h-[2.75rem]',
              )}
            >
              {city.rooms.map((entry) => (
                <option key={entry.id} value={entry.id}>
                  {routeNumber(entry.order)} · {entry.title}
                </option>
              ))}
            </select>
            <Btn
              icon={<ChevronLeftIcon aria-hidden="true" className="size-4 rtl:-scale-x-100" />}
              onClick={() => selectChamber(previous.id)}
              title="Previous district (←)"
              aria-label="Previous district"
              aria-keyshortcuts="ArrowLeft"
              className="max-sm:min-h-[2.75rem] max-sm:min-w-[2.75rem] pointer-coarse:min-h-[2.75rem] pointer-coarse:min-w-[2.75rem]"
            />
            <Btn
              icon={<ChevronRightIcon aria-hidden="true" className="size-4 rtl:-scale-x-100" />}
              onClick={() => selectChamber(next.id)}
              title="Next district (→)"
              aria-label="Next district"
              aria-keyshortcuts="ArrowRight"
              className="max-sm:min-h-[2.75rem] max-sm:min-w-[2.75rem] pointer-coarse:min-h-[2.75rem] pointer-coarse:min-w-[2.75rem]"
            />
            <Btn
              icon={
                guideOpen ? (
                  <PanelRightCloseIcon aria-hidden="true" className="size-4 rtl:-scale-x-100" />
                ) : (
                  <PanelRightOpenIcon aria-hidden="true" className="size-4 rtl:-scale-x-100" />
                )
              }
              onClick={toggleGuide}
              aria-pressed={guideOpen}
              title="Show or hide the district guide"
              className="max-sm:min-h-[2.75rem] pointer-coarse:min-h-[2.75rem]"
            >
              Guide
            </Btn>
          </div>
        </header>
      ) : null}

      <div className="flex min-h-0 flex-1 flex-col md:flex-row">
        <section
          ref={setSceneHost}
          className="relative min-h-[18rem] min-w-0 flex-1 overflow-hidden"
          style={{ backgroundColor: city.atmosphere.background }}
          aria-label={`3D view of ${room.title}`}
        >
          <RoomSceneHost
            roomId={room.id}
            failure={
              <FallbackNotice
                role="alert"
                message={`This device could not draw the 3D room. ${GUIDE_FALLBACK}`}
                onEnsureGuideOpen={ensureGuideOpen}
              />
            }
            unavailable={
              <FallbackNotice
                role="status"
                message={`3D is unavailable on this device. ${GUIDE_FALLBACK}`}
                onEnsureGuideOpen={ensureGuideOpen}
              />
            }
          >
            <RoomScene
              room={room}
              palace={city}
              rooms={CITY_ROOMS}
              active={sceneShown}
              classNames={SCENE_CLASSES}
              rendererFallback={GUIDE_FALLBACK}
            />
          </RoomSceneHost>
        </section>
        {guideOpen ? (
          <DistrictGuide
            room={room}
            rooms={city.rooms}
            description={city.description}
            previousId={previous.id}
            nextId={next.id}
            onSelect={selectChamber}
          />
        ) : null}
      </div>
    </div>
  );
}
