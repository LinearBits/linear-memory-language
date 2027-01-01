import { useCallback, useEffect, useState, useSyncExternalStore, type ReactNode } from 'react';
import {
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
import { Page } from '@memory/chrome/Page';
import { useKeys } from '@memory/chrome/useKeys';
import { useQueryParam } from '@memory/chrome/useQueryParam';
import { readGuideOpen, subscribeBigOCityCloudHydration, writeGuideOpen } from '../lib/prefs';
import { RoomSceneHost } from '../../../../../city/src/RoomSceneHost';
import { DistrictGuide, routeNumber } from '../components/DistrictGuide';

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

function subscribePageVisibility(listener: () => void): () => void {
  document.addEventListener('visibilitychange', listener);
  return () => document.removeEventListener('visibilitychange', listener);
}

function readPageVisible(): boolean {
  return document.visibilityState !== 'hidden';
}

/**
 * Whether `element` is on screen in a visible tab. The district's anchors move
 * only then; hidden or scrolled away, the scene draws no frames. Without
 * IntersectionObserver it counts as on screen.
 */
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

function SceneNotice({
  role,
  children,
}: {
  readonly role: 'alert' | 'status';
  readonly children: ReactNode;
}) {
  return (
    <div
      role={role}
      className={cn(
        chromeText.sm,
        'absolute inset-0 grid place-items-center p-6 text-center text-white/90',
      )}
    >
      {children}
    </div>
  );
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
    <SceneNotice role={role}>
      <span>{message}</span>
    </SceneNotice>
  );
}

/** `/learn/memory/city`: the 3D city, one district at a time (`?chamber=<district id>`). */
export default function CityPage() {
  const [chamber, setChamber] = useQueryParam('chamber', '');
  const [guideOpen, setGuideOpen] = useState(readGuideOpen);
  useEffect(() => {
    setGuideOpen(readGuideOpen());
    return subscribeBigOCityCloudHydration(() => setGuideOpen(readGuideOpen()));
  }, []);
  const ensureGuideOpen = useCallback(() => {
    setGuideOpen(true);
  }, []);
  const [sceneHost, setSceneHost] = useState<HTMLElement | null>(null);
  const sceneShown = useSceneShown(sceneHost);
  const room = roomFor(city, chamber);
  const count = city.rooms.length;
  const previous = city.rooms[(room.order + count - 2) % count] ?? room;
  const next = city.rooms[room.order % count] ?? room;

  const selectChamber = (id: string) => {
    setChamber(id, { push: true });
  };
  const toggleGuide = () => {
    const open = !guideOpen;
    setGuideOpen(open);
    writeGuideOpen(open);
  };

  useKeys({
    ArrowLeft: () => selectChamber(previous.id),
    ArrowRight: () => selectChamber(next.id),
  });

  return (
    <Page
      icon={Building2Icon}
      title="Big O City"
      description={`Learn the city. Remember the code. ${countOf(count, 'district')} · one route.`}
      fill
      actions={
        <div className="flex w-full flex-wrap items-center gap-1.5 sm:w-auto sm:flex-nowrap">
          <label className="sr-only" htmlFor="boc-district">
            District
          </label>
          <select
            id="boc-district"
            value={room.id}
            onChange={(event) => selectChamber(event.target.value)}
            className={cn(
              INPUT_CLS,
              'min-w-[10rem] flex-1 py-1 text-[12px] sm:w-auto sm:max-w-[14rem] sm:flex-none max-sm:min-h-[2.75rem] pointer-coarse:min-h-[2.75rem]',
            )}
          >
            {city.rooms.map((entry) => (
              <option key={entry.id} value={entry.id}>
                {routeNumber(entry.order)} · {entry.title}
              </option>
            ))}
          </select>
          <div className="flex shrink-0 items-center gap-1">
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
        </div>
      }
    >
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
        {guideOpen && (
          <DistrictGuide
            room={room}
            rooms={city.rooms}
            description={city.description}
            previousId={previous.id}
            nextId={next.id}
            onSelect={selectChamber}
          />
        )}
      </div>
    </Page>
  );
}
