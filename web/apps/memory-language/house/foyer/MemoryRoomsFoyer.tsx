import { useEffect, useMemo, useRef, useState } from 'react';
import { canonicalItemId } from '@/lib/content/itemAliases';
import { ContentMark } from '@/components/shared/ContentMark';
import { ArrowRightIcon, LogInIcon } from 'lucide-react';
import { useMemoryRoomOverlayVersion } from '@/lib/memory/memoryRoomOverlayStore';
import { countLabel } from '@/lib/utils/plural';
import { openAuthDialog } from '@/platform/session/authDialogStore';
import { useAuthOptional } from '@/platform/session/authContext';
import { usePersonalizationAccess } from '@/hooks/usePersonalizationAccess';
import { useLockHold } from '@/surfaces/commerce/billing/cards/ContentLockChip';
import { useTokenPriceSheet } from '@/hooks/tokenPriceSheet';
import { liveMeterLine, tokenCount } from '@/surfaces/learning/learn/premium/unlockOutcome';
import { leitnerStateFor, localDaysBetween, useRecallLog } from '../../rooms/house';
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
import { FoyerSplitCatalog, type FoyerCatalogDoor } from './FoyerSplitCatalog';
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

/** Local calendar days, the unit every house label counts in. */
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
          <button tabIndex={0} type="button" onClick={() => onOpen(door.itemId)}>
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
  embedded = false,
  walk,
  dueQueue,
  lastDoor,
  guest,
  anonymous = false,
  onOpenDoor,
  onOpenPalette,
}: Readonly<{
  /** True when mounted inside MemoryHubPage, which already owns the page `<h1>`. */
  embedded?: boolean;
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
        // Due is the room's FSRS review; "since" is its last fully graded recall.
        const state = leitnerStateFor(recallLog[canonicalItemId(room.itemId)] ?? []);
        const since = state ? Math.max(0, localDaysBetween(state.reviewedAt, now)) : null;
        const faded = room.source === 'due' || dueQueue.dueIds.has(room.itemId);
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
    [dueQueue.dueIds, now, preview, recallLog, rosterWalk],
  );

  // Resolve each door's plate once per (overlays, roster) and share across queue + split catalog.
  const overlays = useMemoryRoomOverlayVersion();
  const plateById = useMemo(() => {
    void overlays;
    const map = new Map<string, string | null>();
    for (const door of roster) map.set(door.itemId, memoryRoomDoorPlate(door));
    return map;
  }, [overlays, roster]);
  const faces = useMemo(
    () => rows.map((row) => (row.door ? (plateById.get(row.door.itemId) ?? null) : null)),
    [plateById, rows],
  );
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

  const rowStateById = useMemo(() => {
    const map = new Map<string, TonightQueueRow['state']>();
    for (const row of rows) map.set(row.itemId, row.state);
    return map;
  }, [rows]);

  const catalogDoors: readonly FoyerCatalogDoor[] = useMemo(
    () =>
      roster.map((door) => {
        const id = canonicalItemId(door.itemId);
        const isDue = dueQueue.dueIds.has(door.itemId) || dueQueue.dueIds.has(id);
        const rowState = rowStateById.get(door.itemId);
        return {
          itemId: door.itemId,
          title: door.title,
          difficulty: door.difficulty,
          courseId: door.courseId,
          courseTitle: door.courseTitle,
          topicTitle: door.topicTitle,
          previewImageUrl: door.previewImageUrl,
          previewDomain: door.previewDomain,
          previewCue: door.previewCue,
          plate: plateById.get(door.itemId) ?? null,
          visited: visited.has(id),
          state: rowState ?? (isDue ? 'faded' : undefined),
        };
      }),
    [dueQueue.dueIds, plateById, roster, rowStateById, visited],
  );

  const wings = useMemo(() => groupDoorsByWing(roster), [roster]);
  const devCollections = useMemo(
    () =>
      import.meta.env.DEV
        ? (
            [
              {
                key: 'practice',
                headingId: 'mroom-practice-heading',
                title: 'More practice memory rooms',
                lead: 'Open a room to read the problem, its domain, and the code beside the painting.',
                cta: 'Try a practice room',
                doors: roster.filter((door) => door.previewCollections?.includes('practice')),
              },
              {
                key: 'design',
                headingId: 'mroom-design-heading',
                title: 'Design memory rooms',
                lead: 'Open a room to read the problem, its domain, and the code beside the painting.',
                cta: 'Try a Design room',
                doors: roster.filter((door) => door.previewCollections?.includes('design')),
              },
              {
                key: 'arrays',
                headingId: 'mroom-arrays-heading',
                title: 'Arrays memory rooms',
                lead: 'Open a room to read the array problem, its algorithm domain, and the code beside the painting.',
                cta: 'Try an Arrays room',
                doors: roster.filter((door) => door.previewCollections?.includes('arrays')),
              },
              {
                key: 'dynamic-programming',
                headingId: 'mroom-dynamic-programming-heading',
                title: 'Dynamic Programming memory rooms',
                lead: 'Open a room to read the problem, its technique, and the Go implementation beside the painting.',
                cta: 'Try a Dynamic Programming room',
                doors: roster.filter((door) =>
                  door.previewCollections?.includes('dynamic-programming'),
                ),
              },
              {
                key: 'author-beast',
                headingId: 'mroom-author-beast-heading',
                title: 'Author Beast rooms',
                lead: 'Open a daily-life scene, infer its problem and domain, then follow the physical steps into code.',
                cta: 'Open the first room',
                doors: roster.filter((door) => door.previewCollections?.includes('author-beast')),
              },
            ] as const
          ).filter((group) => group.doors.length > 0)
        : [],
    [roster],
  );
  const FoyerTitle = embedded ? 'h2' : 'h1';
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
            <FoyerTitle>
              {titleBefore}
              {titleEm ? <em>{titleEm}</em> : null}
              {titleAfter}
            </FoyerTitle>
            <p className="mroom-foyer__lead">{statement.lead}</p>
            <div className="mroom-foyer__acts">
              <button
                tabIndex={0}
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
                    <LogInIcon aria-hidden="true" /> Sign in free to walk
                  </>
                ) : resumeId ? (
                  <>
                    Resume tonight&apos;s walk · {countLabel(planLeft.length, 'room')} left
                    <ArrowRightIcon aria-hidden="true" />
                  </>
                ) : (
                  <>
                    Start tonight&apos;s walk{preview.length ? ` · ${preview.length}` : ''}
                    <ArrowRightIcon aria-hidden="true" />
                  </>
                )}
              </button>
              {canContinue ? (
                <button
                  tabIndex={0}
                  type="button"
                  className="mroom-foyer__btn mroom-foyer__btn--continue"
                  onClick={continueLast}
                >
                  Continue {lastDoor!.title}
                </button>
              ) : null}
              <button
                tabIndex={0}
                type="button"
                className="mroom-foyer__btn"
                onClick={onOpenPalette}
              >
                Browse
                <kbd aria-hidden="true">/</kbd>
              </button>
            </div>
          </div>
          <figure className={`mroom-foyer__scene${heroPlate ? ' mroom-foyer__scene--plate' : ''}`}>
            {heroPlate && heroDoor ? (
              <button
                tabIndex={0}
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

        {devCollections.map((group) => (
          <section key={group.key} className="mroom-foyer__sec" aria-labelledby={group.headingId}>
            <header className="mroom-foyer__sec-head">
              <h2 id={group.headingId}>{group.title}</h2>
              <span className="mroom-foyer__note">Local preview collection</span>
            </header>
            <p className="mroom-foyer__lead">{group.lead}</p>
            <div className="mroom-foyer__acts">
              <button
                tabIndex={0}
                type="button"
                className="mroom-foyer__btn mroom-foyer__btn--go"
                onClick={() => onOpenDoor(group.doors[0]!.itemId)}
              >
                {group.cta} <ArrowRightIcon aria-hidden="true" />
              </button>
            </div>
            <details className="mroom-foyer__author-index">
              <summary>
                {group.doors.length === 1
                  ? 'Browse 1 room'
                  : `Browse all ${countLabel(group.doors.length, 'room')}`}
              </summary>
              <PreviewRoomCards doors={group.doors} onOpen={onOpenDoor} />
            </details>
          </section>
        ))}

        <FoyerIdeaLoop />

        <FoyerSplitCatalog
          doors={catalogDoors}
          wings={wings.map((wing) => ({
            courseId: wing.id,
            courseTitle: wing.title,
            count: wing.floors.reduce((sum, floor) => sum + floor.doors.length, 0),
          }))}
          dueCount={dueQueue.dueIds.size}
          onOpenDoor={onOpenDoor}
          onOpenPalette={onOpenPalette}
          queueContent={
            rows.length === 0 || rows.some((_, index) => index !== featuredIndex) ? (
              <section aria-labelledby="mroom-tonight-heading">
                <div className="mroom-foyer__rail-meta">
                  <h2 id="mroom-tonight-heading">
                    {featuredIndex === undefined ? "Tonight's walk" : 'Up next'}
                  </h2>
                  <span className="mroom-foyer__note">
                    {walkMinutes ? (
                      <>
                        ~<span className="mroom-foyer__num">{walkMinutes}</span> min
                      </>
                    ) : (
                      'Due · shaky · new'
                    )}
                  </span>
                </div>
                <TonightQueue
                  rows={rows}
                  faces={faces}
                  onOpen={onOpenDoor}
                  skipIndex={featuredIndex}
                />
              </section>
            ) : null
          }
        />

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

        <footer className="mroom-foyer__foot">
          <span>Rooms &amp; Scenes</span>
          <span aria-hidden="true">·</span>
          <span>
            {roster.length} rooms across {wings.length} wings · Tonight&apos;s walk brings each room
            back before it fades.
          </span>
        </footer>
      </div>
    </div>
  );
}
