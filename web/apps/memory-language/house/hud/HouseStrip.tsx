import { lazy, Suspense, useMemo, type ReactNode } from 'react';
import { ChevronLeft, ChevronRight, Eye, House, Search } from 'lucide-react';
import { AppHeaderPageBar, useAppHeaderPageBarInHeader } from '@/shell/AppHeaderContext';
import { MemoryRoomDoorGlyph } from '../../rooms/MemoryRoomArt';
import { TOUR_ANCHORS, tourAnchor } from '@/surfaces/learning/learn/tour';
import { MemoryRoomsCaption } from '../MemoryRoomsCaption';
import type {
  MemoryRoomDoor,
  MemoryRoomWalk,
} from '@/surfaces/learning/learn/memory-rooms/useMemoryRoomWalk';
import { WalkModePill, type WalkModePillProps } from './WalkModePill';

const ProblemScratchButton = lazy(() =>
  import('@/shell/ProblemScratchButton').then((module) => ({
    default: module.ProblemScratchButton,
  })),
);

export type HouseStripProps = Readonly<{
  door: MemoryRoomDoor;
  /** What the arrows step: the due queue when it is on, else the house. */
  pagerWalk: MemoryRoomWalk;
  /**
   * The pager is ACTUALLY stepping the due queue / the session plan. Distinct
   * from the flags on purpose: a stale `#due` whose queue is empty degrades to
   * the browse walk, and calling that "N due today" is a lie the hash told.
   */
  reviewing: boolean;
  planning: boolean;
  /** The pager is stepping the Practice set the room was opened from. */
  practicing?: boolean;
  practiceTitle?: string;
  onStepDoor: (delta: number) => void;
  /** Clears the hash and returns to the foyer. */
  onGoHome: () => void;
  pill: WalkModePillProps;
  houseOpen: boolean;
  onToggleHouse: () => void;
  onOpenPalette: () => void;
  identityConcealed?: boolean;
  onToggleIdentity?: () => void;
  /** What a comparison shows (room, rooms, code); null outside one. */
  views?: ReactNode;
}>;

/**
 * The HUD over a single room: where you are in the walk, what the walk is
 * limited to, and the two ways out of it (search and the House). Inside the
 * app header it rides in the header's page bar; without one it heads the room.
 */
export function HouseStrip({
  door,
  pagerWalk,
  reviewing,
  planning,
  practicing = false,
  practiceTitle = '',
  onStepDoor,
  onGoHome,
  pill,
  houseOpen,
  onToggleHouse,
  onOpenPalette,
  identityConcealed = false,
  onToggleIdentity,
  views = null,
}: HouseStripProps) {
  /**
   * The address, read off the walk the ARROWS follow and NEVER mixed between
   * two of them. `door` carries its ordinal on the entitled walk, so printing
   * `door.ordinal` beside a narrowed walk's length says "door 143 of 10" —
   * two true numbers making one false sentence. Re-resolve instead.
   *
   * A door the pager walk does not carry is a real state (a deep link outside
   * tonight's plan, a room outside the scope), and it gets a phrase of its own
   * rather than a number that would be a guess.
   */
  const here = pagerWalk.door(door.itemId);
  const walkTotal = pagerWalk.doors.length;
  const stuck = walkTotal === 0 || (walkTotal === 1 && Boolean(here));
  const walkNoun = reviewing ? 'Due' : planning ? 'Tonight' : practicing ? 'Practice' : 'Door';
  const position = useMemo(() => {
    if (!here) {
      if (reviewing) {
        return {
          kind: 'away' as const,
          full: `${walkTotal} due today`,
          compact: `${walkTotal} due`,
        };
      }
      return planning
        ? {
            kind: 'away' as const,
            full: `Off tonight's walk · ${walkTotal} planned`,
            compact: `Off · ${walkTotal}`,
          }
        : {
            kind: 'away' as const,
            full: `Outside this slice · ${walkTotal}`,
            compact: `Out · ${walkTotal}`,
          };
    }
    return {
      kind: 'here' as const,
      full: `${walkNoun} ${here.ordinal} of ${walkTotal}`,
      compact: `${here.ordinal}/${walkTotal}`,
    };
  }, [here, planning, reviewing, walkNoun, walkTotal]);
  const inHeader = useAppHeaderPageBarInHeader();
  const Strip = inHeader ? 'div' : 'header';

  const strip = (
    <Strip className="mroom-page__house-strip" data-placement={inHeader ? 'header' : undefined}>
      <div className="mroom-page__home-walk">
        <button
          type="button"
          className="mroom-page__wordmark"
          aria-label="Back to the Memory House"
          title="Back to the Memory House"
          onClick={onGoHome}
        >
          <MemoryRoomDoorGlyph className="mroom-page__wordmark-glyph" />
          <span className="mroom-page__wordmark-text">Memory House</span>
        </button>
        <nav
          className="mroom-page__pager"
          aria-label="Walk the house"
          {...tourAnchor(TOUR_ANCHORS.roomsWalk)}
        >
          <button
            type="button"
            onClick={() => onStepDoor(-1)}
            // Nowhere to step: an empty walk, or a one-door walk already on
            // its door. Off-walk, the one door is still somewhere to go.
            disabled={stuck}
            aria-label="Previous room"
            title={identityConcealed ? 'Previous room' : pagerWalk.step(door.itemId, -1)?.title}
          >
            <ChevronLeft aria-hidden="true" />
          </button>
          <span
            className="mroom-page__pager-pos"
            data-kind={position.kind}
            aria-live="polite"
            data-practice={practicing ? '' : undefined}
            title={
              identityConcealed
                ? `Guess the ${door.previewInferenceLabel} problem and domain`
                : practicing && practiceTitle
                  ? `${position.full} in ${practiceTitle}: ${door.title}`
                  : `${position.full}: ${door.title}`
            }
          >
            {identityConcealed ? (
              `${door.previewInferenceLabel} room`
            ) : position.kind === 'here' && here ? (
              <>
                <span className="mroom-page__pager-noun">{walkNoun} </span>
                {here.ordinal}
                <span className="mroom-page__pager-sep"> of </span>
                {walkTotal}
              </>
            ) : (
              <>
                <span className="mroom-page__pager-wide">{position.full}</span>
                <span className="mroom-page__pager-tight" aria-hidden="true">
                  {position.compact}
                </span>
              </>
            )}
          </span>
          <button
            type="button"
            onClick={() => onStepDoor(1)}
            disabled={stuck}
            aria-label="Next room"
            title={identityConcealed ? 'Next room' : pagerWalk.step(door.itemId, 1)?.title}
          >
            <ChevronRight aria-hidden="true" />
          </button>
        </nav>
        <MemoryRoomsCaption density="chrome" door={door} concealIdentity={identityConcealed} />
      </div>

      <WalkModePill {...pill} />

      {views}

      <div className="mroom-page__hud-actions">
        {import.meta.env.DEV && door.previewInferenceLabel && onToggleIdentity ? (
          <button
            type="button"
            className="mroom-page__jump mroom-page__reveal"
            aria-pressed={!identityConcealed}
            aria-label={
              identityConcealed
                ? `Reveal ${door.previewInferenceLabel} problem and domain`
                : `Hide ${door.previewInferenceLabel} problem and domain`
            }
            title={
              identityConcealed ? 'Reveal problem and domain' : 'Hide the answer and guess again'
            }
            onClick={onToggleIdentity}
          >
            <Eye aria-hidden="true" />
            <span>{identityConcealed ? 'Reveal answer' : 'Hide answer'}</span>
          </button>
        ) : null}
        {!door.localPreviewOnly && !identityConcealed ? (
          <Suspense fallback={null}>
            <ProblemScratchButton
              itemId={door.itemId}
              itemTitle={door.title}
              variant="masthead"
              className="mroom-page__scratch shrink-0"
            />
          </Suspense>
        ) : null}
        <button
          type="button"
          className="mroom-page__jump"
          aria-label="Search the house"
          title="Jump to a room by name (/)"
          onClick={onOpenPalette}
        >
          <Search aria-hidden="true" />
          <span>Search</span>
          <kbd aria-hidden="true">/</kbd>
        </button>
        <button
          type="button"
          className="mroom-page__house"
          data-mroom-house-toggle
          data-blitz-toggle
          {...tourAnchor(TOUR_ANCHORS.roomsHouse)}
          aria-expanded={houseOpen}
          aria-controls={houseOpen ? 'mroom-house-panel' : undefined}
          aria-label="House"
          title="The house map, tonight's plan, and the record"
          onClick={onToggleHouse}
        >
          <House aria-hidden="true" />
          <span>House</span>
        </button>
      </div>
    </Strip>
  );

  return inHeader ? <AppHeaderPageBar className="mroom-chrome">{strip}</AppHeaderPageBar> : strip;
}
