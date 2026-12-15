import { useEffect, useMemo, useRef, useState } from 'react';
import { canonicalItemId } from '@/lib/content/itemAliases';
import { ContentMark } from '@/components/shared/ContentMark';
import { ArrowRight, LogIn } from 'lucide-react';
import { useMemoryRoomOverlayVersion } from '@/lib/memory/memoryRoomOverlayStore';
import { countLabel } from '@/lib/utils/plural';
import { openAuthDialog } from '@/platform/session/authDialogStore';
import { useAuthOptional } from '@/platform/session/authContext';
import { usePersonalizationAccess } from '@/hooks/usePersonalizationAccess';
import { useLockHold } from '@/surfaces/commerce/billing/cards/ContentLockChip';
import { useTokenPriceSheet } from '@/hooks/tokenPriceSheet';
import { liveMeterLine, tokenCount } from '@/surfaces/learning/learn/premium/unlockOutcome';
import {
  leitnerDaysUntilDue,
  leitnerStateFor,
  localDaysBetween,
  useRecallLog,
} from '../../rooms/house';
import { TOUR_ANCHORS, tourAnchor } from '@/surfaces/learning/learn/tour';
import { buildTonightsWalk } from '@/surfaces/learning/learn/memory-rooms/buildTonightsWalk';
import { groupDoorsByWing } from '@/surfaces/learning/learn/memory-rooms/houseIndex';
import { MemoryRoomsGuestPreview } from '../MemoryRoomsGuestPreview';
import { startSessionPlan, useSessionPlan } from '../sessionPlan';
import { useTonightWalkInput } from '../tonightWalkInput';
import type { DueMemoryRoomWalk } from '../useDueMemoryRoomWalk';
import type { EntitledMemoryRoomWalk } from '../useEntitledMemoryRoomWalk';
import {
  buildMemoryRoomWalk,
  type MemoryRoomDoor,
} from '@/surfaces/learning/learn/memory-rooms/useMemoryRoomWalk';
import { ROOMS_FREE_LINE, foyerStatement, foyerTitleParts } from './foyerCopy';
import { FoyerHouseMark, FoyerIdeaLoop, FoyerRoomScene } from './FoyerMarks';
import { HouseIndex } from './HouseIndex';
import { memoryRoomDoorPlate, TonightQueue, type TonightQueueRow } from './TonightQueue';
import { memoryRoomPlateSrcAttrs } from '@/lib/memory/memoryRoomPlate';
import '../memory-rooms-foyer.css';

const HERO_KICKER: Readonly<Record<TonightQueueRow['state'], string>> = {
  faded: 'Due now',
  fading: 'Fading',
  firm: 'Still firm',
  fresh: 'New room',
};

const TONIGHT_SIZE = 10;
const HOUR_MS = 60 * 60 * 1000;

/** Local calendar days, the unit the Leitner schedule beside it counts in. */
function daysAgoLabel(at: number, now: number): string {
  const days = Math.max(0, localDaysBetween(at, now));
  if (days <= 0) return 'today';
  if (days === 1) return '1 day ago';
  return `${days} days ago`;
}

function PreviewCardPlate({ src }: Readonly<{ src: string | undefined }>) {
  const [near, setNear] = useState(false);
  const placeholder = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (near || !src || !placeholder.current) return;
    if (typeof IntersectionObserver === 'undefined') {
      setNear(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        setNear(true);
        observer.disconnect();
      },
      { rootMargin: '240px 0px' },
    );
    observer.observe(placeholder.current);
    return () => observer.disconnect();
  }, [near, src]);

  if (!src || !near) {
    return <span ref={placeholder} aria-hidden="true" />;
  }
  return <img src={src} alt="" loading="lazy" decoding="async" />;
}

function PreviewRoomCards({
  doors,
  onOpen,
}: Readonly<{
  doors: readonly MemoryRoomDoor[];
  onOpen: (itemId: string) => void;
}>) {
  return (
    <ul className="mroom-foyer__author-list mroom-foyer__author-list--inference">
      {doors.map((door) => (
        <li key={door.itemId}>
          <button type="button" onClick={() => onOpen(door.itemId)}>
            <PreviewCardPlate src={door.previewImageUrl} />
            <span>
              <strong>{door.title}</strong>
              <small>
                {[door.previewCue, `${door.previewDomain ?? door.topicTitle} · ${door.courseTitle}`]
                  .filter(Boolean)
                  .join(' · ')}
              </small>
            </span>
          </button>
        </li>
      ))}
    </ul>
  );
}

export function MemoryRoomsFoyer({
  walk,
  dueQueue,
  lastDoor,
  guest,
  anonymous = false,
  onOpenDoor,
  onOpenPalette,
}: Readonly<{
  walk: EntitledMemoryRoomWalk;
  dueQueue: DueMemoryRoomWalk;
  lastDoor: MemoryRoomDoor | undefined;
  /** House exists but none of it is this viewer's — show the painting preview. */
  guest: boolean;
  /** Signed-out visitor — keep the wallet pitch even when the taste rooms are open. */
  anonymous?: boolean;
  onOpenDoor: (itemId: string) => void;
  onOpenPalette: () => void;
}>) {
  const recallLog = useRecallLog();
  const { weakness, visited } = useTonightWalkInput();
  const rosterWalk = useMemo(
    () => (walk.doors.length ? walk : { ...walk, ...buildMemoryRoomWalk(walk.freeAccountDoors) }),
    [walk],
  );
  const roster = rosterWalk.doors;

  const preview = useMemo(
    () =>
      buildTonightsWalk(rosterWalk, {
        dueIds: dueQueue.dueIds,
        weakness,
        visited,
        size: TONIGHT_SIZE,
        startAt: lastDoor?.itemId ?? roster[0]?.itemId,
      }),
    [dueQueue.dueIds, lastDoor?.itemId, roster, rosterWalk, visited, weakness],
  );

  // The clock to the hour: the rows' fade state and "days ago" labels follow it,
  // so a foyer left open overnight relabels on its next render, while renders
  // within the hour reuse one set of rows and the plates resolved from them.
  // The LOCAL hour: flooring to the UTC hour put a half-hour zone (UTC+5:30)
  // back across its own midnight, so for its first half hour the foyer still
  // read yesterday — a room due today showed as firm.
  const clock = Date.now();
  const localClock = clock - new Date(clock).getTimezoneOffset() * 60_000;
  const now = clock - (((localClock % HOUR_MS) + HOUR_MS) % HOUR_MS);
  const rows: readonly TonightQueueRow[] = useMemo(
    () =>
      preview.map((room) => {
        const door = rosterWalk.door(room.itemId);
        const state = leitnerStateFor(recallLog[canonicalItemId(room.itemId)] ?? []);
        const until = state ? leitnerDaysUntilDue(state, now) : null;
        const since = state ? Math.max(0, localDaysBetween(state.reviewedAt, now)) : null;
        const faded = room.source === 'due' || (until !== null && until <= 0);
        const rowState: TonightQueueRow['state'] =
          room.source === 'fresh'
            ? 'fresh'
            : faded
              ? 'faded'
              : (since ?? 0) >= 5
                ? 'fading'
                : 'firm';
        return {
          itemId: room.itemId,
          door,
          source: room.source,
          state: rowState,
          when: state ? daysAgoLabel(state.reviewedAt, now) : null,
          decay: Math.min(7, since ?? (room.source === 'fresh' ? 0 : 3)),
        };
      }),
    [now, preview, recallLog, rosterWalk],
  );

  // Resolving a plate walks the whole published manifest, so it follows the
  // rows and the admin overrides rather than running again on every render.
  const overlays = useMemoryRoomOverlayVersion();
  const faces = useMemo(() => {
    void overlays;
    return rows.map((row) => (row.door ? memoryRoomDoorPlate(row.door) : null));
  }, [overlays, rows]);
  const heroIndex = rows.findIndex((row) => row.door);
  const heroRow = heroIndex >= 0 ? rows[heroIndex] : undefined;
  const heroDoor = heroRow?.door;
  const heroPlate = heroIndex >= 0 ? (faces[heroIndex] ?? null) : null;
  const featuredIndex = heroPlate && heroDoor ? heroIndex : undefined;

  const canContinue = Boolean(lastDoor && walk.door(lastDoor.itemId));
  const auth = useAuthOptional();
  const lockHold = useLockHold();
  const priceSheet = useTokenPriceSheet();
  // Empty unless the server prices opening a problem again.
  const opensRoom =
    liveMeterLine(
      priceSheet,
      'problem_unlock',
      0,
      '',
      (cost) => `${tokenCount(cost)} ${cost === 1 ? 'opens' : 'open'} a problem and its room`,
      '',
    ) || undefined;
  const signedIn = Boolean(auth?.profile && !auth.isAnonymous);
  const planHold = signedIn && guest ? lockHold : null;
  const askSignIn = !signedIn && walk.doors.length === 0 && (anonymous || guest);
  const statement = foyerStatement({
    due: dueQueue.dueIds.size,
    shaky: preview.filter((room) => room.source === 'weak').length,
    fresh: preview.filter((room) => room.source === 'fresh').length,
    openDoors: walk.doors.length,
    houseTotal: walk.total,
    lastTitle: canContinue ? (lastDoor?.title ?? null) : null,
    guest: !signedIn && (anonymous || guest),
    planHold,
    signedInClosed: signedIn && guest && !planHold,
    opensRoom,
  });
  const [titleBefore, titleEm, titleAfter] = foyerTitleParts(statement);

  const { canSave: savePersonalization } = usePersonalizationAccess();
  // An unfinished plan is resumed at its next open room rather than replaced by
  // a fresh one; a plan with no room left that this walk can open is over.
  const plan = useSessionPlan();
  const planLeft = plan ? plan.itemIds.filter((id) => !plan.done.includes(id)) : [];
  const resumeId = planLeft.find((id) => rosterWalk.door(id)) ?? null;
  const startWalk = () => {
    if (resumeId) {
      onOpenDoor(resumeId);
      return;
    }
    const itemIds = preview.map((room) => room.itemId);
    const first = itemIds[0] ?? roster[0]?.itemId;
    if (!first) {
      if (askSignIn) openAuthDialog({ tab: 'signup', source: 'memory-rooms-foyer' });
      return;
    }
    if (itemIds.length) startSessionPlan(itemIds, savePersonalization);
    onOpenDoor(first);
  };

  const continueLast = () => {
    if (canContinue && lastDoor) onOpenDoor(lastDoor.itemId);
  };

  const wings = useMemo(() => groupDoorsByWing(roster), [roster]);
  const authorBeastDoors = useMemo(
    () =>
      import.meta.env.DEV
        ? roster.filter((door) => door.previewCollections?.includes('author-beast'))
        : [],
    [roster],
  );
  const designDoors = useMemo(
    () =>
      import.meta.env.DEV
        ? roster.filter((door) => door.previewCollections?.includes('design'))
        : [],
    [roster],
  );
  const practiceDoors = useMemo(
    () =>
      import.meta.env.DEV
        ? roster.filter((door) => door.previewCollections?.includes('practice'))
        : [],
    [roster],
  );
  const arraysDoors = useMemo(
    () =>
      import.meta.env.DEV
        ? roster.filter((door) => door.previewCollections?.includes('arrays'))
        : [],
    [roster],
  );
  const dynamicProgrammingDoors = useMemo(
    () =>
      import.meta.env.DEV
        ? roster.filter((door) => door.previewCollections?.includes('dynamic-programming'))
        : [],
    [roster],
  );
  const walkMinutes = rows.length ? rows.length * 3 : 0;
  const houseCount = walk.total > 0 ? walk.total : roster.length;

  return (
    <div className="mroom-foyer" data-testid="memory-rooms-foyer">
      <div className="mroom-foyer__inner">
        <section className="mroom-foyer__statement" {...tourAnchor(TOUR_ANCHORS.roomsFoyer)}>
          <div className="mroom-foyer__copy">
            <p className="mroom-foyer__kicker">
              <FoyerHouseMark />
              <span>{statement.kicker}</span>
              {houseCount ? (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="mroom-foyer__kicker-meta">{countLabel(houseCount, 'room')}</span>
                </>
              ) : null}
            </p>
            <h1>
              {titleBefore}
              {titleEm ? <em>{titleEm}</em> : null}
              {titleAfter}
            </h1>
            <p className="mroom-foyer__lead">{statement.lead}</p>
            <div className="mroom-foyer__acts">
              <button
                type="button"
                className="mroom-foyer__btn mroom-foyer__btn--go"
                onClick={planHold ? undefined : startWalk}
                disabled={planHold !== null}
              >
                {planHold === 'pending' ? (
                  'Checking your plan…'
                ) : planHold === 'unconfirmed' ? (
                  'Plan could not be confirmed'
                ) : askSignIn ? (
                  <>
                    <LogIn aria-hidden="true" /> Sign in free to walk
                  </>
                ) : resumeId ? (
                  <>
                    Resume tonight&apos;s walk · {countLabel(planLeft.length, 'room')} left
                    <ArrowRight aria-hidden="true" />
                  </>
                ) : (
                  <>
                    Start tonight&apos;s walk{preview.length ? ` · ${preview.length}` : ''}
                    <ArrowRight aria-hidden="true" />
                  </>
                )}
              </button>
              {canContinue ? (
                <button
                  type="button"
                  className="mroom-foyer__btn mroom-foyer__btn--continue"
                  onClick={continueLast}
                >
                  Continue {lastDoor!.title}
                </button>
              ) : null}
              <button type="button" className="mroom-foyer__btn" onClick={onOpenPalette}>
                Browse
                <kbd aria-hidden="true">/</kbd>
              </button>
            </div>
          </div>
          <figure className={`mroom-foyer__scene${heroPlate ? ' mroom-foyer__scene--plate' : ''}`}>
            {heroPlate && heroDoor ? (
              <button
                type="button"
                className="mroom-foyer__stage"
                onClick={
                  heroIndex === 0 && !resumeId ? startWalk : () => onOpenDoor(heroDoor.itemId)
                }
              >
                <img
                  src={heroPlate}
                  alt=""
                  width={1376}
                  height={768}
                  fetchPriority="high"
                  decoding="async"
                  {...(memoryRoomPlateSrcAttrs(heroPlate, '(max-width: 720px) 100vw, 720px') ?? {})}
                />
                <ContentMark />
                <span className="mroom-foyer__stage-copy">
                  <span className="mroom-foyer__stage-kicker">
                    {heroRow ? HERO_KICKER[heroRow.state] : 'Tonight'}
                  </span>
                  <strong>{heroDoor.title}</strong>
                  <span>
                    {`${heroDoor.previewDomain ?? heroDoor.topicTitle}${
                      heroDoor.courseTitle ? ` · ${heroDoor.courseTitle}` : ''
                    }`}
                    {heroRow?.when ? (
                      <>
                        {' · '}
                        <span className="mroom-foyer__stage-when">{heroRow.when}</span>
                      </>
                    ) : null}
                  </span>
                </span>
              </button>
            ) : null}
            <div className="mroom-foyer__legend">
              <FoyerRoomScene />
              <figcaption className="mroom-foyer__scene-cap">
                Live in the room. Walk the objects. Name them in the dark.
              </figcaption>
            </div>
          </figure>
        </section>

        {practiceDoors.length ? (
          <section className="mroom-foyer__sec" aria-labelledby="mroom-practice-heading">
            <header className="mroom-foyer__sec-head">
              <h2 id="mroom-practice-heading">More practice memory rooms</h2>
              <span className="mroom-foyer__note">Local preview collection</span>
            </header>
            <p className="mroom-foyer__lead">
              Open a room to read the problem, its domain, and the code beside the painting.
            </p>
            <div className="mroom-foyer__acts">
              <button
                type="button"
                className="mroom-foyer__btn mroom-foyer__btn--go"
                onClick={() => onOpenDoor(practiceDoors[0]!.itemId)}
              >
                Try a practice room <ArrowRight aria-hidden="true" />
              </button>
            </div>
            <details className="mroom-foyer__author-index">
              <summary>Browse all {countLabel(practiceDoors.length, 'room')}</summary>
              <PreviewRoomCards doors={practiceDoors} onOpen={onOpenDoor} />
            </details>
          </section>
        ) : null}

        {designDoors.length ? (
          <section className="mroom-foyer__sec" aria-labelledby="mroom-design-heading">
            <header className="mroom-foyer__sec-head">
              <h2 id="mroom-design-heading">Design memory rooms</h2>
              <span className="mroom-foyer__note">Local preview collection</span>
            </header>
            <p className="mroom-foyer__lead">
              Open a room to read the problem, its domain, and the code beside the painting.
            </p>
            <div className="mroom-foyer__acts">
              <button
                type="button"
                className="mroom-foyer__btn mroom-foyer__btn--go"
                onClick={() => onOpenDoor(designDoors[0]!.itemId)}
              >
                Try a Design room <ArrowRight aria-hidden="true" />
              </button>
            </div>
            <details className="mroom-foyer__author-index">
              <summary>Browse all {countLabel(designDoors.length, 'room')}</summary>
              <PreviewRoomCards doors={designDoors} onOpen={onOpenDoor} />
            </details>
          </section>
        ) : null}

        {arraysDoors.length ? (
          <section className="mroom-foyer__sec" aria-labelledby="mroom-arrays-heading">
            <header className="mroom-foyer__sec-head">
              <h2 id="mroom-arrays-heading">Arrays memory rooms</h2>
              <span className="mroom-foyer__note">Local preview collection</span>
            </header>
            <p className="mroom-foyer__lead">
              Open a room to read the array problem, its algorithm domain, and the code beside the
              painting.
            </p>
            <div className="mroom-foyer__acts">
              <button
                type="button"
                className="mroom-foyer__btn mroom-foyer__btn--go"
                onClick={() => onOpenDoor(arraysDoors[0]!.itemId)}
              >
                Try an Arrays room <ArrowRight aria-hidden="true" />
              </button>
            </div>
            <details className="mroom-foyer__author-index">
              <summary>Browse all {countLabel(arraysDoors.length, 'room')}</summary>
              <PreviewRoomCards doors={arraysDoors} onOpen={onOpenDoor} />
            </details>
          </section>
        ) : null}

        {dynamicProgrammingDoors.length ? (
          <section className="mroom-foyer__sec" aria-labelledby="mroom-dynamic-programming-heading">
            <header className="mroom-foyer__sec-head">
              <h2 id="mroom-dynamic-programming-heading">Dynamic Programming memory rooms</h2>
              <span className="mroom-foyer__note">Local preview collection</span>
            </header>
            <p className="mroom-foyer__lead">
              Open a room to read the problem, its technique, and the Go implementation beside the
              painting.
            </p>
            <div className="mroom-foyer__acts">
              <button
                type="button"
                className="mroom-foyer__btn mroom-foyer__btn--go"
                onClick={() => onOpenDoor(dynamicProgrammingDoors[0]!.itemId)}
              >
                Try a Dynamic Programming room <ArrowRight aria-hidden="true" />
              </button>
            </div>
            <details className="mroom-foyer__author-index">
              <summary>Browse all {countLabel(dynamicProgrammingDoors.length, 'room')}</summary>
              <PreviewRoomCards doors={dynamicProgrammingDoors} onOpen={onOpenDoor} />
            </details>
          </section>
        ) : null}

        {authorBeastDoors.length ? (
          <section className="mroom-foyer__sec" aria-labelledby="mroom-author-beast-heading">
            <header className="mroom-foyer__sec-head">
              <h2 id="mroom-author-beast-heading">Author Beast rooms</h2>
              <span className="mroom-foyer__note">Local preview collection</span>
            </header>
            <p className="mroom-foyer__lead">
              Open a daily-life scene, infer its problem and domain, then follow the physical steps
              into code.
            </p>
            <div className="mroom-foyer__acts">
              <button
                type="button"
                className="mroom-foyer__btn mroom-foyer__btn--go"
                onClick={() => onOpenDoor(authorBeastDoors[0]!.itemId)}
              >
                Open the first room <ArrowRight aria-hidden="true" />
              </button>
            </div>
            <details className="mroom-foyer__author-index">
              <summary>Browse all {countLabel(authorBeastDoors.length, 'room')}</summary>
              <PreviewRoomCards doors={authorBeastDoors} onOpen={onOpenDoor} />
            </details>
          </section>
        ) : null}

        <FoyerIdeaLoop />

        {rows.length === 0 || rows.some((_, index) => index !== featuredIndex) ? (
          <section className="mroom-foyer__sec" aria-labelledby="mroom-tonight-heading">
            <header className="mroom-foyer__sec-head">
              <h2 id="mroom-tonight-heading">
                {featuredIndex === undefined ? "Tonight's walk" : 'The rest of the walk'}
              </h2>
              <span className="mroom-foyer__note">
                Due · shaky · new
                {walkMinutes ? (
                  <>
                    {' '}
                    · ~<span className="mroom-foyer__num">{walkMinutes}</span> min
                  </>
                ) : null}
              </span>
            </header>
            <TonightQueue rows={rows} faces={faces} onOpen={onOpenDoor} skipIndex={featuredIndex} />
          </section>
        ) : null}

        {guest ? (
          <section className="mroom-foyer__sec" aria-labelledby="mroom-preview-heading">
            <header className="mroom-foyer__sec-head">
              <h2 id="mroom-preview-heading">The paintings</h2>
              <span className="mroom-foyer__note">
                {planHold === 'pending'
                  ? 'Checking your plan…'
                  : planHold === 'unconfirmed'
                    ? 'We could not confirm your plan just now. Nothing was charged.'
                    : !opensRoom
                      ? ROOMS_FREE_LINE
                      : signedIn
                        ? opensRoom
                        : 'Preview only — sign in free to walk a room'}
              </span>
            </header>
            <MemoryRoomsGuestPreview
              doors={walk.freeAccountDoors}
              total={walk.total}
              freeAccountRooms={walk.freeAccountRooms}
              limit={walk.limit}
              captionHeadingLevel={3}
            />
          </section>
        ) : null}

        <section className="mroom-foyer__sec" aria-labelledby="mroom-index-heading">
          <header className="mroom-foyer__sec-head">
            <h2 id="mroom-index-heading">The full index</h2>
            <span className="mroom-foyer__note">
              {roster.length} {roster.length === 1 ? 'room' : 'rooms'} · {wings.length}{' '}
              {wings.length === 1 ? 'wing' : 'wings'}
            </span>
          </header>
          <HouseIndex
            wings={wings}
            total={roster.length}
            seen={visited}
            onOpen={onOpenDoor}
            onBrowse={onOpenPalette}
          />
        </section>

        <footer className="mroom-foyer__foot">
          <span>Memory House</span>
          <span aria-hidden="true">·</span>
          <span>Tonight&apos;s walk brings each room back before it fades.</span>
        </footer>
      </div>
    </div>
  );
}
