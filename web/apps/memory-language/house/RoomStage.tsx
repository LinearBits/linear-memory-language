import { useEffect, useState } from 'react';
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  ImageOffIcon,
  MapPinIcon,
  ScanLineIcon,
} from 'lucide-react';
import {
  MemoryRoomPhotoStage,
  MemoryRoomPlateFooter,
  memoryRoomPlateAlignment,
  memoryRoomPlateSrcAttrs,
} from '../rooms/house';
import { memoryRoomChoiceLabel, memoryRoomSolutionLabel } from '../rooms/memoryRoomSolutionLabels';
import { PhotoSceneOverlay } from '@/shell/memoryLanguageUiSeam';
import { TWO_POINTER_MEMORY_BY_ID } from '@/shell/memoryLanguageContentSeam';
import { TwoPointerRoomStructureReference } from '../rooms/TwoPointerRoomStructureReference';
import type { MemoryRoomView } from './useMemoryRoomView';

/**
 * One painting, with the room's sentence decoded onto it as numbered dots.
 *
 * The dots walk the grammar's own read path — door → anchor → data → oddity,
 * then the later discoveries — so following 1, 2, 3 across the plate is the
 * order the room was built to be read in.
 */
export function RoomStage({
  view,
  onStepRoom,
  compact = false,
  cover,
}: Readonly<{
  view: MemoryRoomView;
  onStepRoom?: (delta: number) => void;
  /** Comparison panes are smaller and drop the chrome the single view carries. */
  compact?: boolean;
  /** Conceals the plate while a pairs recall drill runs beside it. */
  cover?: Readonly<{ title: string; detail: string }> | undefined;
}>) {
  const { room, roomIndex, rooms, scene, door } = view;
  const [imageFailed, setImageFailed] = useState(false);
  const [detailOpen, setDetailOpen] = useState(false);
  const alignment = memoryRoomPlateAlignment(scene);
  const solutionLabel = room ? memoryRoomSolutionLabel(door.itemId, room) : null;
  const family =
    TWO_POINTER_MEMORY_BY_ID.get(door.pluginId ?? '') ?? TWO_POINTER_MEMORY_BY_ID.get(door.itemId);

  useEffect(() => setImageFailed(false), [room?.imageUrl]);

  // Three states, three announcements. Naming the room while the image is a
  // broken URL tells a screen-reader user a painting is present when the page
  // is showing a placeholder — the one case where the sighted and non-sighted
  // readings disagree about what exists.
  const mediaLabel = !room
    ? `No published painting for ${door.title}`
    : imageFailed
      ? `${room.name}, memory room for ${door.title} — painting could not be loaded`
      : `${room.name}, memory room for ${door.title}`;

  return (
    <figure
      className={`mroom-stage${room?.illustrationOverlay?.cornerLabel ? ' mroom-stage--photo-label' : ''}`}
      data-compact={compact ? 'true' : 'false'}
    >
      <MemoryRoomPhotoStage
        presentation="expanded"
        label={cover ? cover.title : mediaLabel}
        className="mroom-stage__media"
        imageWidth={room?.imageWidth ?? null}
        imageHeight={room?.imageHeight ?? null}
        cover={cover}
      >
        {room && !imageFailed ? (
          <img
            src={room.imageUrl}
            alt={mediaLabel}
            decoding="async"
            {...(memoryRoomPlateSrcAttrs(room.imageUrl, '(max-width: 900px) 100vw, 800px') ?? {})}
            onError={() => setImageFailed(true)}
          />
        ) : (
          <p className="mroom-stage__fallback" role="img" aria-label={mediaLabel}>
            <ImageOffIcon aria-hidden="true" />
            <strong>{room ? room.name : 'No painting yet'}</strong>
            <span>
              {room
                ? 'The plate could not be loaded.'
                : 'No published painting is open on this door.'}
            </span>
          </p>
        )}
        {family && room?.id.startsWith('scene-book-memory-two-pointer-class-') && !imageFailed ? (
          <TwoPointerRoomStructureReference
            family={family}
            room={room}
            embedded
            compact={compact}
          />
        ) : null}
        {room?.illustrationOverlay && !imageFailed ? (
          <PhotoSceneOverlay {...room.illustrationOverlay} />
        ) : null}

        {rooms.length > 1 && onStepRoom ? (
          <>
            <button
              tabIndex={0}
              type="button"
              className="mroom-stage__nav mroom-stage__nav--prev"
              aria-label={`Previous painting of ${door.title}`}
              onClick={() => onStepRoom(-1)}
            >
              <ChevronLeftIcon aria-hidden="true" />
            </button>
            <button
              tabIndex={0}
              type="button"
              className="mroom-stage__nav mroom-stage__nav--next"
              aria-label={`Next painting of ${door.title}`}
              onClick={() => onStepRoom(1)}
            >
              <ChevronRightIcon aria-hidden="true" />
            </button>
            <span className="mroom-stage__count" aria-hidden="true">
              {roomIndex + 1} / {rooms.length}
            </span>
          </>
        ) : null}

        {room ? (
          <MemoryRoomPlateFooter
            scene={scene}
            problemId={door.itemId}
            pluginId={door.pluginId}
            ownPainting={room.kind === 'problem'}
            className={compact ? 'mroom-plate-footer--compact' : ''}
          />
        ) : null}
      </MemoryRoomPhotoStage>

      {!cover && !room?.id.startsWith('scene-book-memory-two-pointer-class-') ? (
        <TwoPointerRoomStructureReference family={family} room={room} compact={compact} />
      ) : null}

      {!cover ? (
        <figcaption className="mroom-stage__caption">
          {/*
          A `title` on a non-focusable span reaches a mouse and nothing else —
          no keyboard, no touch. This is the page's honesty badge, so its
          explanation is the most important sentence here. A real button
          carries it: focusable, and the full text is on the accessible name
          rather than in a tooltip.
        */}
          <button
            tabIndex={0}
            type="button"
            className="mroom-stage__alignment"
            data-alignment={alignment.key}
            title={alignment.detail}
            aria-label={`${alignment.label}. ${alignment.detail}`}
            aria-expanded={detailOpen}
            onClick={() => setDetailOpen((open) => !open)}
          >
            {alignment.derived ? (
              <ScanLineIcon aria-hidden="true" />
            ) : (
              <MapPinIcon aria-hidden="true" />
            )}
            {alignment.label}
          </button>
          {room && rooms.length > 1 && onStepRoom && roomIndex >= 0 && !compact ? (
            <select
              className="mroom-stage__choice"
              aria-label={`Choose solution or painting for ${door.title}`}
              value={room.id}
              onChange={(event) => {
                const next = rooms.findIndex((option) => option.id === event.target.value);
                if (next >= 0 && next !== roomIndex) onStepRoom(next - roomIndex);
              }}
            >
              {rooms.map((option, index) => (
                <option key={option.id} value={option.id}>
                  {`${index + 1}. ${memoryRoomChoiceLabel(door.itemId, option)}`}
                </option>
              ))}
            </select>
          ) : null}
          {solutionLabel || room?.variant ? (
            <span className="mroom-stage__variant">{solutionLabel ?? room?.variant}</span>
          ) : null}
          <span className="mroom-stage__turn">{scene.turn ?? scene.encoding}</span>
          {detailOpen ? <p className="mroom-stage__alignment-detail">{alignment.detail}</p> : null}
        </figcaption>
      ) : null}
    </figure>
  );
}
