import { useEffect, useRef, useState } from 'react';
import { MemoryRoomDoorGlyph } from '../../rooms/MemoryRoomArt';
import { memoryRoomPlateSrcAttrs, memoryRoomPlateThumb } from '@/lib/memory/memoryRoomPlate';
import type { TonightSource } from '@/surfaces/learning/learn/memory-rooms/buildTonightsWalk';
import type { TonightQueueRow } from '@/surfaces/learning/learn/memory-rooms/doorPlate';

export {
  memoryRoomDoorPlate,
  type TonightQueueRow,
} from '@/surfaces/learning/learn/memory-rooms/doorPlate';

const WHY: Readonly<Record<TonightSource, string>> = {
  due: 'Due',
  weak: 'Shaky',
  fresh: 'New',
};

const STATE: Readonly<Record<TonightQueueRow['state'], string>> = {
  faded: 'Faded',
  fading: 'Fading',
  firm: 'Firm',
  fresh: 'New',
};

function QueuePlate({ face }: Readonly<{ face: string }>) {
  const [near, setNear] = useState(false);
  const [failed, setFailed] = useState(false);
  const placeholder = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (near || !placeholder.current) return;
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
  }, [near]);

  if (failed) {
    return (
      <span className="mroom-tonight__fallback" aria-hidden="true">
        <MemoryRoomDoorGlyph />
      </span>
    );
  }

  return near ? (
    <img
      className="mroom-tonight__face"
      src={memoryRoomPlateThumb(face) ?? face}
      alt=""
      width={800}
      height={446}
      decoding="async"
      onError={() => setFailed(true)}
      {...(memoryRoomPlateSrcAttrs(face, '240px') ?? {})}
    />
  ) : (
    <span ref={placeholder} className="mroom-tonight__face" aria-hidden="true" />
  );
}

export function TonightQueue({
  rows,
  faces,
  onOpen,
  skipIndex,
}: Readonly<{
  rows: readonly TonightQueueRow[];
  faces: readonly (string | null)[];
  onOpen: (itemId: string) => void;
  /** Row already shown as the foyer plate, so the gallery does not repeat it. */
  skipIndex?: number | undefined;
}>) {
  if (!rows.length) {
    return (
      <p className="mroom-foyer__empty-queue">
        Nothing is due or shaky. Open a room from the index, or start a fresh walk.
      </p>
    );
  }

  const entries = rows
    .map((row, index) => ({ row, index, face: faces[index] ?? null }))
    .filter((entry) => entry.index !== skipIndex);
  if (!entries.length) return null;

  return (
    <ol className="mroom-tonight">
      {entries.map(({ row, face }, visibleIndex) => {
        return (
          <li key={row.itemId}>
            <button
              tabIndex={!row.door ? -1 : 0}
              type="button"
              className="mroom-tonight__row"
              data-state={row.state}
              data-dated={row.when ? 'true' : undefined}
              data-next={visibleIndex === 0 ? 'true' : undefined}
              disabled={!row.door}
              onClick={() => row.door && onOpen(row.itemId)}
            >
              <span className="mroom-tonight__media">
                {face ? (
                  <QueuePlate key={face} face={face} />
                ) : (
                  <span className="mroom-tonight__face" aria-hidden="true" />
                )}
                <span className="mroom-tonight__ord" aria-hidden="true">
                  {String(visibleIndex + 1).padStart(2, '0')}
                </span>
                <span className="mroom-tonight__state">{STATE[row.state]}</span>
              </span>
              <span className="mroom-tonight__body">
                <span className="mroom-tonight__copy">
                  <strong className="mroom-tonight__title">
                    {row.door?.title ?? 'Not on this walk'}
                  </strong>
                  {row.door ? (
                    <span className="mroom-tonight__cue">
                      {`${row.door.previewDomain ?? row.door.topicTitle}${
                        row.door.courseTitle ? ` · ${row.door.courseTitle}` : ''
                      }`}
                    </span>
                  ) : null}
                </span>
                {row.decay > 0 || row.when ? (
                  <span className="mroom-tonight__meta">
                    {row.decay > 0 ? (
                      <span className="mroom-tonight__decay" aria-hidden="true">
                        {Array.from({ length: 7 }, (_, pip) => (
                          <i key={pip} className={pip < row.decay ? 'on' : undefined} />
                        ))}
                      </span>
                    ) : null}
                    <span className="mroom-tonight__when">{row.when ?? WHY[row.source]}</span>
                  </span>
                ) : (
                  <span className="mroom-tonight__when">{WHY[row.source]}</span>
                )}
              </span>
            </button>
          </li>
        );
      })}
    </ol>
  );
}
