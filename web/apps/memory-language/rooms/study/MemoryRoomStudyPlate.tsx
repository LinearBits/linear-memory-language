import './memory-room-plate-chrome.css';

import { type CSSProperties, useEffect, useId, useRef, useState } from 'react';
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  MapPinIcon,
  PauseIcon,
  PlayIcon,
  ScanLineIcon,
} from 'lucide-react';
import { UnpaintedFrameGlyph } from '../MemoryRoomArt';
import { MemoryRoomPhotoStage } from '../decoder/MemoryRoomPhotoStage';
import { MemoryRoomPlateFooter } from '../decoder/MemoryRoomPlateFooter';
import { memoryRoomPlateAlignment } from '../decoder/plateClaim';
import { memoryRoomPlateSrcAttrs } from '@/lib/memory/memoryRoomPlate';
import { TWO_POINTER_MEMORY_BY_ID } from '@/shell/memoryLanguageContentSeam';
import { TwoPointerRoomStructureReference } from '../TwoPointerRoomStructureReference';
import { useMemoryRoomScene } from '../decoder/MemoryRoomSceneProvider';
import { memoryRoomChoiceLabel } from '../memoryRoomSolutionLabels';
import { MemoryRoomAnnotationHint } from './MemoryRoomAnnotationHint';
import { MemoryRoomCuePopover } from './MemoryRoomCuePopover';
import { MemoryRoomDotsDrill } from './DotsDrill';
import { MemoryRoomPick } from './MemoryRoomPick';
import { TwoPointerInferenceCard } from './TwoPointerInferenceCard';
import { useMemoryRoomStudy, useMemoryRoomStudyActivity } from './MemoryRoomStudyContext';
import { PhotoSceneOverlay } from '@/shell/memoryLanguageUiSeam';

/**
 * The painting — the thing the whole surface exists to show.
 *
 * Whole, never cropped: the box takes the image's own aspect ratio and the
 * picture sits `contain`-fitted inside it, because on a mnemonic the detail
 * you would crop is the one the learner was meant to keep. The dots, the
 * recall cover and the cue popover all ride on the stage underneath.
 *
 * Still-first. A room with motion shows its still and a play badge; the
 * `<video>` is not mounted until asked for, including when reduced motion is on.
 */
function startMutedVideoPlayback(video: HTMLVideoElement, onFailure: () => void): () => void {
  let stopped = false;
  video.muted = true;
  void video.play().catch((error: unknown) => {
    if (stopped || (error instanceof DOMException && error.name === 'AbortError')) return;
    onFailure();
  });
  return () => {
    stopped = true;
  };
}

export function MemoryRoomStudyPlate({
  caption = 'full',
  presentation = 'expanded',
  className = '',
  host = 'surface',
  navigation = true,
  concealIdentity = false,
  asides = 'below',
  cover,
}: Readonly<{
  /**
   * `full` carries the honesty badge, the variant and the turn under the plate;
   * `badge` leaves the turn to a host that already prints it (dialog);
   * `pin` is the page theater: an icon on the painting, no under-plate row;
   * `none` is for hosts that print everything elsewhere (the full-plate strip).
   */
  caption?: 'full' | 'badge' | 'pin' | 'none';
  /** `compact` draws no dots — a thumbnail-sized plate cannot carry them. */
  presentation?: 'expanded' | 'compact';
  className?: string;
  /**
   * `surface` is the page or dialog copy, which parks itself while the
   * full-plate layer is up; `immersive` is that layer's own copy.
   */
  host?: 'surface' | 'immersive';
  /**
   * Overlay previous/next on the painting: arrows at either edge and a row of
   * dots, shown while the pointer is over the plate (always on touch, and to
   * keyboard focus). Off for a host that pages from a control of its own.
   */
  navigation?: boolean;
  concealIdentity?: boolean;
  /**
   * `below` stacks the two-pointer family card and structure reference under
   * the plate; `none` leaves them to the host (a rail), which renders
   * `MemoryRoomPlateAsides` where it has room for them.
   */
  asides?: 'below' | 'none';
  /** Conceals the plate and its overlays while a recall drill runs beside it. */
  cover?: Readonly<{ title: string; detail: string }> | undefined;
}>) {
  const { subject, room, rooms, scene, onStepRoom, immersive, codeCuePreview } =
    useMemoryRoomStudy();
  const { dotsDrill, setDotsDrill } = useMemoryRoomStudyActivity();

  /**
   * Leaving the drill unmounts whatever the learner just pressed — its exit
   * button, or the crosshair Escape was aimed at — and focus falls to `<body>`,
   * so the next Tab restarts at the top of the document. Hand it back to the
   * control that owns the drill, the way the full-plate layer does on close.
   * Only when it was actually lost: a deliberate click elsewhere keeps its own
   * focus.
   */
  const wasDrillingRef = useRef(false);
  useEffect(() => {
    const wasDrilling = wasDrillingRef.current;
    wasDrillingRef.current = dotsDrill;
    if (dotsDrill || !wasDrilling) return;
    if (document.activeElement && document.activeElement !== document.body) return;
    // Inside the full plate, the layer's own toggle: a page that also mounts
    // one under the layer would otherwise win the document-order race.
    queueMicrotask(() => {
      const scope = (immersive ? document.querySelector('.mroom-immersive') : null) ?? document;
      scope.querySelector<HTMLButtonElement>('[data-memory-room-dots-toggle]')?.focus();
    });
  }, [dotsDrill, immersive]);
  const { activeFocus, clearFocus, mode } = useMemoryRoomScene();
  const [imageFailed, setImageFailed] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);
  const [playingRoomKey, setPlayingRoomKey] = useState<string | null>(null);
  const [detailOpen, setDetailOpen] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const detailId = useId();

  const alignment = memoryRoomPlateAlignment(scene);
  const pinCaption = caption === 'pin';
  const roomKey = room ? `${room.id}:${room.imageUrl}:${room.videoUrl ?? ''}` : null;
  // Still-first even when reduced motion is on: the clip stays unmounted until
  // the learner presses play.
  const canPlayVideo = Boolean(room?.videoUrl);
  const playVideo = canPlayVideo && roomKey !== null && playingRoomKey === roomKey;

  useEffect(() => {
    setImageFailed(false);
    setVideoFailed(false);
    setPlayingRoomKey(null);
    setDetailOpen(false);
  }, [room?.id, room?.imageUrl, room?.videoUrl]);

  useEffect(() => {
    if (!playVideo || !videoRef.current) return;
    return startMutedVideoPlayback(videoRef.current, () => {
      setPlayingRoomKey(null);
      setVideoFailed(true);
    });
  }, [playVideo, room?.videoUrl]);

  // Three states, three announcements. Naming the room while the image is a
  // broken URL tells a screen-reader user a painting is present when the page
  // is showing a placeholder.
  const roomTitle = room ? (room.variant ? `${room.name} (${room.variant})` : room.name) : '';
  const mediaLabel = !room
    ? concealIdentity
      ? 'No painting for this memory room'
      : `No published painting for ${subject.title}`
    : concealIdentity
      ? imageFailed
        ? 'Memory room painting could not be loaded'
        : 'Memory room painting'
      : imageFailed
        ? `${roomTitle}, memory room for ${subject.title} — painting could not be loaded`
        : roomTitle === subject.title
          ? `Memory room for ${subject.title}`
          : `${roomTitle}, memory room for ${subject.title}`;
  const codeCue =
    caption === 'pin' &&
    presentation === 'expanded' &&
    host === 'surface' &&
    room &&
    mode === 'study'
      ? codeCuePreview
      : null;
  const family =
    TWO_POINTER_MEMORY_BY_ID.get(subject.pluginId ?? '') ??
    TWO_POINTER_MEMORY_BY_ID.get(subject.itemId);

  // The full-plate layer mounts its own copy of this figure. Two copies in the
  // DOM would duplicate every dot's id, so this one steps aside while it is up.
  if (immersive && host === 'surface') {
    return (
      <div className={`mroom-plate mroom-plate--parked ${className}`.trim()} aria-hidden="true" />
    );
  }

  // The width cap that keeps the plate inside the viewport height needs the
  // ratio as a number; the stage sets `aspect-ratio` from the same two values.
  const ratioStyle =
    room?.imageWidth && room?.imageHeight
      ? ({ '--mroom-plate-ar': room.imageWidth / room.imageHeight } as CSSProperties)
      : undefined;

  return (
    // Clicking the painting itself — not a dot, not the popover, not a control —
    // lets go of the active cue. The same as Escape, for the pointer — and the
    // ONLY dismissal a touch user has, so it clears a hover-preview too (a tap
    // fires pointerenter with no pointerleave ever coming).
    <figure
      className={[
        'mroom-plate',
        codeCue ? 'mroom-plate--code-cue' : '',
        room?.illustrationOverlay?.cornerLabel ? 'mroom-plate--photo-label' : '',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      data-caption={caption}
      style={ratioStyle}
      onClick={(event) => {
        if (!activeFocus) return;
        if (
          event.target instanceof Element &&
          event.target.closest('button, a, .mroom-cue, .memory-room-photo-stage__hotspots')
        ) {
          return;
        }
        clearFocus();
      }}
    >
      <MemoryRoomPhotoStage
        presentation={codeCue ? 'compact' : presentation}
        label={
          cover
            ? cover.title
            : codeCue
              ? concealIdentity
                ? 'Code cue for this memory room'
                : `${codeCue.title}, code memory cue for ${subject.title}`
              : mediaLabel
        }
        className="mroom-plate__media"
        imageWidth={room?.imageWidth ?? null}
        imageHeight={room?.imageHeight ?? null}
        tooltip="none"
        cover={cover}
        overlay={
          !cover && !codeCue && (presentation === 'expanded' || pinCaption) ? (
            <>
              {presentation === 'expanded' ? (
                <>
                  <MemoryRoomAnnotationHint />
                  <MemoryRoomCuePopover />
                  {dotsDrill ? <MemoryRoomDotsDrill onExit={() => setDotsDrill(false)} /> : null}
                </>
              ) : null}
              {pinCaption ? (
                <div className="mroom-plate__pin">
                  <button
                    tabIndex={0}
                    type="button"
                    className="mroom-plate__alignment mroom-plate__alignment--pin"
                    data-alignment={alignment.key}
                    title={alignment.detail}
                    aria-label={`${alignment.label}. ${alignment.detail}`}
                    aria-expanded={detailOpen}
                    aria-controls={detailOpen ? detailId : undefined}
                    onClick={() => setDetailOpen((open) => !open)}
                  >
                    {alignment.derived ? (
                      <ScanLineIcon aria-hidden="true" />
                    ) : (
                      <MapPinIcon aria-hidden="true" />
                    )}
                  </button>
                  {detailOpen ? (
                    <p className="mroom-plate__alignment-detail" id={detailId}>
                      {alignment.detail}
                    </p>
                  ) : null}
                </div>
              ) : null}
            </>
          ) : null
        }
      >
        {codeCue ? (
          <div className="mroom-plate__code-cue">
            <div
              className="mroom-plate__code-cue-art"
              role="img"
              aria-label={`${codeCue.title} memory scene`}
              style={{
                backgroundImage: `url("/assets/typealong/${codeCue.art.asset}")`,
                backgroundPosition: codeCue.art.position,
                backgroundSize: codeCue.art.atlas ? '200% 200%' : 'cover',
              }}
            />
            <span className="mroom-plate__code-cue-step">
              Code cue {codeCue.step} / {codeCue.total}
            </span>
            <div className="mroom-plate__code-cue-copy" role="status" aria-live="polite">
              <strong>{codeCue.title}</strong>
              <span>{codeCue.detail}</span>
            </div>
          </div>
        ) : room && playVideo ? (
          <video
            ref={videoRef}
            className="mroom-plate__video"
            src={room.videoUrl!}
            poster={room.imageUrl}
            muted
            autoPlay
            playsInline
            preload="auto"
            aria-hidden="true"
            onEnded={() => setPlayingRoomKey(null)}
            onError={() => {
              setPlayingRoomKey(null);
              setVideoFailed(true);
            }}
          />
        ) : room && !imageFailed ? (
          <img
            src={room.imageUrl}
            alt={mediaLabel}
            {...(host === 'immersive'
              ? {}
              : (memoryRoomPlateSrcAttrs(room.imageUrl, '(max-width: 900px) 100vw, 800px') ?? {}))}
            onError={() => setImageFailed(true)}
          />
        ) : (
          <p className="mroom-plate__fallback" role="img" aria-label={mediaLabel}>
            <UnpaintedFrameGlyph />
            <strong>
              {concealIdentity ? 'Memory room' : room ? room.name : 'No painting yet'}
            </strong>
            <span>
              {room
                ? 'The plate could not be loaded.'
                : 'The room is written. Its painting has not been rendered.'}
            </span>
          </p>
        )}

        {family &&
        room?.id.startsWith('scene-book-memory-two-pointer-class-') &&
        !codeCue &&
        !imageFailed ? (
          <TwoPointerRoomStructureReference family={family} room={room} embedded />
        ) : null}

        {room?.illustrationOverlay && !codeCue && !imageFailed ? (
          <PhotoSceneOverlay {...room.illustrationOverlay} />
        ) : null}

        {canPlayVideo && !codeCue ? (
          <button
            tabIndex={0}
            type="button"
            className="mroom-plate__play"
            aria-label={
              playVideo
                ? `Pause ${mediaLabel}`
                : videoFailed
                  ? `Retry video for ${mediaLabel}`
                  : `Play ${mediaLabel}`
            }
            title={videoFailed ? 'Video could not load. Try again.' : undefined}
            onClick={() => {
              setVideoFailed(false);
              setPlayingRoomKey((key) => (key === roomKey ? null : roomKey));
            }}
          >
            {playVideo ? <PauseIcon aria-hidden="true" /> : <PlayIcon aria-hidden="true" />}
          </button>
        ) : null}

        {rooms.length > 1 && onStepRoom && !codeCue ? (
          <>
            {navigation ? (
              <PlateNavigation concealIdentity={concealIdentity} pinCaption={pinCaption} />
            ) : null}
            {!concealIdentity ? (
              <MemoryRoomPick
                itemId={subject.itemId}
                title={subject.title}
                room={room}
                rooms={rooms}
              />
            ) : null}
          </>
        ) : null}

        {room && !codeCue ? (
          <MemoryRoomPlateFooter
            scene={scene}
            problemId={subject.itemId}
            pluginId={subject.pluginId}
            ownPainting={room.kind === 'problem'}
            concealed={mode === 'recall'}
            className={presentation === 'compact' ? 'mroom-plate-footer--compact' : ''}
          />
        ) : null}
      </MemoryRoomPhotoStage>

      {asides === 'below' && !codeCue ? (
        <MemoryRoomPlateAsides compact={presentation === 'compact'} />
      ) : null}

      {caption !== 'none' && !pinCaption ? (
        <figcaption className="mroom-plate__caption">
          {/* The honesty badge is a real button: focusable, with the full
              explanation on its accessible name, not in a mouse-only title. */}
          <button
            tabIndex={0}
            type="button"
            className="mroom-plate__alignment"
            data-alignment={alignment.key}
            title={alignment.detail}
            aria-label={`${alignment.label}. ${alignment.detail}`}
            aria-expanded={detailOpen}
            aria-controls={detailOpen ? detailId : undefined}
            onClick={() => setDetailOpen((open) => !open)}
          >
            {alignment.derived ? (
              <ScanLineIcon aria-hidden="true" />
            ) : (
              <MapPinIcon aria-hidden="true" />
            )}
            {alignment.label}
          </button>
          {room?.variant ? <span className="mroom-plate__variant">{room.variant}</span> : null}
          {caption === 'full' ? (
            <span className="mroom-plate__turn">{scene.turn ?? scene.encoding}</span>
          ) : null}
          {detailOpen ? (
            <p className="mroom-plate__alignment-detail" id={detailId}>
              {alignment.detail}
            </p>
          ) : null}
        </figcaption>
      ) : null}
    </figure>
  );
}

/**
 * Previous / next at the painting's edges and a dot per painting along its
 * foot. They sit on the plate itself and surface while the pointer is over
 * it, so the painting is never crowded by a pager bar beneath it — CSS keeps
 * them visible on touch screens and whenever one has keyboard focus.
 */
function PlateNavigation({
  concealIdentity,
  pinCaption,
}: Readonly<{ concealIdentity: boolean; pinCaption: boolean }>) {
  const { subject, room, rooms, roomIndex, onStepRoom } = useMemoryRoomStudy();
  if (!onStepRoom || rooms.length < 2) return null;
  const total = rooms.length;
  // A room the list does not carry (a local preview) has no place in it: the
  // arrows still step, but no dot claims to be the one showing.
  const placed = roomIndex >= 0;
  const at = placed ? roomIndex : 0;
  const labelAt = (index: number) => {
    const option = rooms[(index + total) % total]!;
    return concealIdentity
      ? `Painting ${((index + total) % total) + 1}`
      : memoryRoomChoiceLabel(subject.itemId, option);
  };
  // A long run of paintings reads better as a number than a string of dots.
  const showDots = total <= 9 && placed;
  const showCount = !concealIdentity && placed;

  return (
    <>
      <span className="mroom-plate__edge mroom-plate__edge--prev" aria-hidden="true" />
      <span className="mroom-plate__edge mroom-plate__edge--next" aria-hidden="true" />
      <button
        tabIndex={0}
        type="button"
        className="mroom-plate__nav mroom-plate__nav--prev"
        aria-label={
          concealIdentity ? 'Previous painting' : `Previous memory room for ${subject.title}`
        }
        data-peek={labelAt(placed ? at - 1 : total - 1)}
        onClick={() => onStepRoom(-1)}
      >
        <ChevronLeftIcon aria-hidden="true" />
      </button>
      <button
        tabIndex={0}
        type="button"
        className="mroom-plate__nav mroom-plate__nav--next"
        aria-label={concealIdentity ? 'Next painting' : `Next memory room for ${subject.title}`}
        data-peek={labelAt(placed ? at + 1 : 0)}
        onClick={() => onStepRoom(1)}
      >
        <ChevronRightIcon aria-hidden="true" />
      </button>
      {/* An empty capsule (hidden identity, no dots) is drawn not at all. */}
      {showDots || showCount ? (
        <div className="mroom-plate__pager" role="group" aria-label="Paintings">
          {showDots
            ? rooms.map((option, index) => (
                <button
                  tabIndex={0}
                  key={option.id}
                  type="button"
                  className="mroom-plate__pager-dot"
                  aria-label={`Painting ${index + 1} of ${total}${concealIdentity ? '' : `: ${labelAt(index)}`}`}
                  aria-current={index === at ? 'true' : undefined}
                  title={concealIdentity ? undefined : labelAt(index)}
                  onClick={() => {
                    if (index !== at) onStepRoom(index - at);
                  }}
                />
              ))
            : null}
          {showCount ? (
            <span className="mroom-plate__count" aria-hidden="true">
              {at + 1} / {total}
              {pinCaption && room?.variant ? (
                <em className="mroom-plate__variant">{room.variant}</em>
              ) : null}
            </span>
          ) : null}
        </div>
      ) : null}
      {/* The visible counter is aria-hidden; stepping between paintings
          of one problem changes nothing else a reader would hear. */}
      {placed ? (
        <span className="sr-only" aria-live="polite">
          Painting {at + 1} of {total}
        </span>
      ) : null}
    </>
  );
}

/**
 * What a two-pointer family room adds beside its painting: the structure the
 * room draws and the one-question inference card. Under the plate by default;
 * a host with rails renders this in one of them instead.
 */
export function MemoryRoomPlateAsides({ compact = false }: Readonly<{ compact?: boolean }>) {
  const { subject, room } = useMemoryRoomStudy();
  const { mode, recallSceneRevealed } = useMemoryRoomScene();
  const family =
    TWO_POINTER_MEMORY_BY_ID.get(subject.pluginId ?? '') ??
    TWO_POINTER_MEMORY_BY_ID.get(subject.itemId);
  if (!family || !room) return null;
  const isFamilyRoom =
    room.kind === 'problem' && !room.approachId && !room.id.includes('alternate');
  const showReference =
    !room.id.startsWith('scene-book-memory-two-pointer-class-') &&
    (mode !== 'recall' || recallSceneRevealed);
  const showCard = isFamilyRoom && mode === 'study';
  if (!showReference && !showCard) return null;
  return (
    <>
      {showReference ? (
        <TwoPointerRoomStructureReference family={family} room={room} compact={compact} />
      ) : null}
      {showCard ? <TwoPointerInferenceCard key={family.id} family={family} /> : null}
    </>
  );
}
