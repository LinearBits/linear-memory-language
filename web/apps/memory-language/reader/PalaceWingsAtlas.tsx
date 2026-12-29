import { useCallback, useLayoutEffect, useRef, useState, type KeyboardEvent } from 'react';
import { EyeIcon, EyeOffIcon, BookOpenIcon, DoorOpenIcon } from 'lucide-react';
import {
  PALACE_WINGS,
  appliancesForWing,
  type PalaceWingSpec,
} from '@/lib/memory/memoryDioramaCatalog';
import { MEMORY_LANGUAGE_CHAPTER_INDEX } from './memoryLanguageChapterIndex';
import './memoryDiorama.css';

const CHAPTER_LABELS: Readonly<Map<string, string>> = new Map(
  MEMORY_LANGUAGE_CHAPTER_INDEX.map((chapter, index) => [
    chapter.id,
    `Ch. ${index + 1}: ${chapter.title}`,
  ]),
);

export interface PalaceWingsAtlasProps {
  readonly onOpenChapter?: ((chapterId: string) => void) | undefined;
  readonly onExploreRooms?: (() => void) | undefined;
}

/**
 * Palace-First v3.1 front door for the Memory Language: all 10 canonical
 * architectural Palace Wings staged as 1:12 handcrafted miniature dioramas,
 * paired with an interactive Visual Paradox -> Constraint -> Invariant ->
 * 3-Line Code reveal loop.
 */
export function PalaceWingsAtlas({ onOpenChapter, onExploreRooms }: PalaceWingsAtlasProps) {
  const [selectedId, setSelectedId] = useState<string>(PALACE_WINGS[0]!.id);
  const [revealed, setRevealed] = useState<boolean>(false);
  const [loadedImages, setLoadedImages] = useState<ReadonlySet<string>>(() => new Set());
  const [failedImages, setFailedImages] = useState<ReadonlySet<string>>(() => new Set());
  const imgRef = useRef<HTMLImageElement | null>(null);
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  const active: PalaceWingSpec = PALACE_WINGS.find((w) => w.id === selectedId) ?? PALACE_WINGS[0]!;
  const matchingAppliances = appliancesForWing(active.id);
  const imageLoaded = loadedImages.has(active.image);
  const imageFailed = failedImages.has(active.image);
  const imageLoading = !imageLoaded && !imageFailed;

  const markImageLoaded = useCallback((src: string) => {
    setLoadedImages((prev) => (prev.has(src) ? prev : new Set(prev).add(src)));
    setFailedImages((prev) => {
      if (!prev.has(src)) return prev;
      const next = new Set(prev);
      next.delete(src);
      return next;
    });
  }, []);

  const markImageFailed = useCallback((src: string) => {
    setFailedImages((prev) => (prev.has(src) ? prev : new Set(prev).add(src)));
  }, []);

  useLayoutEffect(() => {
    const img = imgRef.current;
    if (!img || !img.complete || img.naturalWidth <= 0) return;
    markImageLoaded(active.image);
  }, [active.image, markImageLoaded]);

  const selectWing = useCallback((id: string) => {
    const target = PALACE_WINGS.find((w) => w.id === id);
    if (target) {
      setFailedImages((prev) => {
        if (!prev.has(target.image)) return prev;
        const next = new Set(prev);
        next.delete(target.image);
        return next;
      });
    }
    setSelectedId(id);
    setRevealed(false);
  }, []);

  const handleTabKeyDown = useCallback(
    (event: KeyboardEvent<HTMLDivElement>) => {
      const idx = PALACE_WINGS.findIndex((w) => w.id === active.id);
      if (idx < 0) return;
      let next = -1;
      if (event.key === 'ArrowRight') next = (idx + 1) % PALACE_WINGS.length;
      else if (event.key === 'ArrowLeft')
        next = (idx - 1 + PALACE_WINGS.length) % PALACE_WINGS.length;
      else if (event.key === 'Home') next = 0;
      else if (event.key === 'End') next = PALACE_WINGS.length - 1;
      if (next < 0) return;
      event.preventDefault();
      const target = PALACE_WINGS[next]!;
      selectWing(target.id);
      tabRefs.current[target.id]?.focus();
    },
    [active.id, selectWing],
  );

  return (
    <section
      className="mldio-section"
      aria-labelledby="palace-wings-atlas-heading"
      data-testid="palace-wings-atlas"
    >
      <div className="mldio-head">
        <div>
          <span className="mldio-kicker">Memory Palace v3.1 · 10 Architectural Wings</span>
          <h2 id="palace-wings-atlas-heading" className="mldio-title">
            Walk the ten Palace Wings
          </h2>
          <p className="mldio-sub">
            Every algorithm lives in a physical architectural wing crafted in wood, brass, clay, and
            wool. Pause on the visual paradox, reason from the constraint, then reveal the exact
            invariant and three-line whiteboard skeleton.
          </p>
        </div>
        {onExploreRooms ? (
          <button
            tabIndex={0}
            type="button"
            className="mldio-reveal-btn is-ghost"
            onClick={onExploreRooms}
          >
            <DoorOpenIcon size={14} aria-hidden="true" />
            <span>Open Memory House</span>
          </button>
        ) : null}
      </div>

      <div
        className="mldio-wing-strip"
        role="group"
        aria-label="Palace wings"
        onKeyDown={handleTabKeyDown}
      >
        {PALACE_WINGS.map((wing) => {
          const isActive = wing.id === active.id;
          return (
            <button
              tabIndex={0}
              key={wing.id}
              ref={(node) => {
                tabRefs.current[wing.id] = node;
              }}
              type="button"
              aria-pressed={isActive}
              className="mldio-wing-chip"
              onClick={() => selectWing(wing.id)}
            >
              <span className="mldio-wing-chip__num">Wing {wing.index}</span>
              <span className="mldio-wing-chip__label">{wing.title}</span>
              <span className="mldio-wing-chip__cat">{wing.category}</span>
            </button>
          );
        })}
      </div>

      <article className="mldio-stage" aria-live="polite">
        <div>
          <div
            className="mldio-stage__plate"
            data-loading={imageLoading ? 'true' : 'false'}
            aria-busy={imageLoading}
          >
            {imageLoading ? (
              <div className="mldio-stage__placeholder" role="status">
                <span className="mldio-stage__placeholder-label">
                  Loading Wing {active.index} scene…
                </span>
              </div>
            ) : null}
            {imageFailed ? (
              <div className="mldio-stage__placeholder is-error" role="status">
                <span className="mldio-stage__placeholder-label">
                  Wing {active.index} scene couldn&apos;t load.
                </span>
              </div>
            ) : (
              <img
                key={active.image}
                ref={imgRef}
                src={active.image}
                alt={`${active.title} — ${active.setting}`}
                loading="eager"
                decoding="async"
                fetchPriority="high"
                className={imageLoading ? 'is-loading' : 'is-loaded'}
                onLoad={() => markImageLoaded(active.image)}
                onError={() => markImageFailed(active.image)}
              />
            )}
          </div>
          <div className="mldio-stage__caption">
            <span>
              <strong>Wing {active.index}:</strong> {active.setting}
            </span>
            <span className="mldio-stage__materials">{active.materials}</span>
          </div>
        </div>

        <div className="mldio-inference">
          <div className="mldio-inference__step">
            <div className="mldio-inference__label">
              <span>1. Visual paradox</span>
              <span>{active.category}</span>
            </div>
            <p className="mldio-inference__text">{active.paradox}</p>
          </div>

          <div className="mldio-inference__step">
            <div className="mldio-inference__label">
              <span>2. Constraint question</span>
            </div>
            <p className="mldio-inference__text">{active.constraintQuestion}</p>
          </div>

          {revealed ? (
            <>
              <div className="mldio-inference__step is-invariant">
                <div className="mldio-inference__label">
                  <span>3. Invariant rule</span>
                </div>
                <p className="mldio-inference__text">{active.invariantRule}</p>
              </div>
              <pre className="mldio-code" aria-label={`4. Whiteboard code for ${active.title}`}>
                <code>{active.codeSkeleton}</code>
              </pre>
            </>
          ) : null}

          <button
            tabIndex={0}
            type="button"
            className={`mldio-reveal-btn${revealed ? ' is-ghost' : ''}`}
            aria-expanded={revealed}
            onClick={() => setRevealed((prev) => !prev)}
          >
            {revealed ? (
              <>
                <EyeOffIcon size={14} aria-hidden="true" />
                <span>Hide invariant &amp; code</span>
              </>
            ) : (
              <>
                <EyeIcon size={14} aria-hidden="true" />
                <span>Reveal invariant &amp; code</span>
              </>
            )}
          </button>

          <div className="mldio-links">
            {onOpenChapter
              ? active.chapterIds.map((chId) => (
                  <button
                    tabIndex={0}
                    key={chId}
                    type="button"
                    className="mldio-link-chip"
                    onClick={() => onOpenChapter(chId)}
                  >
                    <BookOpenIcon size={12} aria-hidden="true" />
                    <span>{CHAPTER_LABELS.get(chId) ?? chId}</span>
                  </button>
                ))
              : null}
            {matchingAppliances.map((app) => (
              <a key={app.id} className="mldio-link-chip" href={`#appliance-${app.id}`}>
                <span>{app.structure}</span>
              </a>
            ))}
          </div>
        </div>
      </article>
    </section>
  );
}
