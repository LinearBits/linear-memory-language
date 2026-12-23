import { LayersIcon, SparklesIcon, type LucideIcon } from 'lucide-react';
import { rovingKeyDown } from '@/lib/utils/rovingFocus';
import { SpatialFace } from '../signs/SpatialFace';
import { SimilarFace } from '../similar/SimilarFace';
import type { EntitledMemoryRoomWalk } from '../useEntitledMemoryRoomWalk';
import type { MemoryRoomDoor } from '@/surfaces/learning/learn/memory-rooms/useMemoryRoomWalk';
import './memory-rooms-console.css';

export type CompareRailFace = 'decode' | 'similar';

const FACES: readonly { face: CompareRailFace; label: string; Icon: LucideIcon }[] = [
  { face: 'decode', label: 'Decode', Icon: SparklesIcon },
  { face: 'similar', label: 'Similar', Icon: LayersIcon },
];

const tabId = (face: CompareRailFace) => `mroom-rail-tab-${face}`;
const panelId = (face: CompareRailFace) => `mroom-rail-panel-${face}`;

/**
 * The glass panel beside a comparison, in the console's own language: the
 * open room decoded (the Spatial face, its chips pinning the LEFT plate's
 * dots — the right plate keeps a provider of its own), and Similar, to pick
 * the next room to hold beside it.
 *
 * Both faces stay mounted once shown, inert while hidden, so a lens or a
 * scrolled list survives a tab change.
 */
export function CompareRail({
  door,
  compareDoor,
  walk,
  face,
  onFace,
  plateOnScreen,
  onOpen,
  onCompareRoom,
  onCompareCode,
  onNextPainting,
}: Readonly<{
  door: MemoryRoomDoor;
  compareDoor: MemoryRoomDoor | null;
  walk: EntitledMemoryRoomWalk;
  face: CompareRailFace;
  onFace: (face: CompareRailFace) => void;
  plateOnScreen: boolean;
  onOpen: (itemId: string) => void;
  onCompareRoom: (itemId: string) => void;
  onCompareCode: (itemId: string) => void;
  /** Steps the held room to its next painting; absent when it has one. */
  onNextPainting?: (() => void) | undefined;
}>) {
  return (
    <aside className="mroom-page__rail mroom-compare-rail" aria-labelledby="mroom-rail-heading">
      <h2 className="sr-only" id="mroom-rail-heading">
        Related rooms
      </h2>
      <div className="mroom-console__panel mroom-compare-rail__panel">
        {/* Roving tabIndex WITHOUT an arrow-key handler is a trap, not a
            pattern: Tab stops on the selected tab only. */}
        <div
          className="mroom-console__tabs"
          role="tablist"
          aria-label="Side panel"
          onKeyDown={(event) => rovingKeyDown(event, '[role="tab"]', { orientation: 'horizontal' })}
        >
          {FACES.map(({ face: candidate, label, Icon }) => {
            const selected = face === candidate;
            return (
              <button
                key={candidate}
                type="button"
                role="tab"
                className="mroom-console__tab"
                id={tabId(candidate)}
                data-face={candidate}
                aria-selected={selected}
                aria-controls={panelId(candidate)}
                tabIndex={selected ? 0 : -1}
                onClick={() => onFace(candidate)}
              >
                <Icon aria-hidden="true" />
                <span>{label}</span>
              </button>
            );
          })}
        </div>
        <div className="mroom-console__faces">
          {FACES.map(({ face: candidate }) => {
            const active = face === candidate;
            return (
              <div
                key={candidate}
                className="mroom-console__face"
                role="tabpanel"
                id={panelId(candidate)}
                aria-labelledby={tabId(candidate)}
                data-face={candidate === 'decode' ? 'spatial' : 'similar'}
                data-active={active ? 'true' : 'false'}
                data-mroom-scroller=""
                {...(active ? {} : { inert: true, 'aria-hidden': true })}
              >
                {candidate === 'decode' ? (
                  <SpatialFace active={active} variant="compare" plateOnScreen={plateOnScreen} />
                ) : (
                  <SimilarFace
                    active={active}
                    door={door}
                    walk={walk}
                    onOpen={onOpen}
                    onCompareRoom={onCompareRoom}
                    onCompareCode={onCompareCode}
                  />
                )}
              </div>
            );
          })}
        </div>
        <footer className="mroom-compare-rail__pair">
          <p>
            Holding <strong>{compareDoor?.title ?? 'nothing'}</strong> beside{' '}
            <strong>{door.title}</strong>.
          </p>
          {onNextPainting ? (
            <button
              tabIndex={0}
              type="button"
              className="mroom-compare-rail__step"
              onClick={onNextPainting}
            >
              Next painting of {compareDoor?.title}
            </button>
          ) : null}
        </footer>
      </div>
    </aside>
  );
}
