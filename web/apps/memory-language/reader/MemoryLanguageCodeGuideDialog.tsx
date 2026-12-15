import { useCallback, useEffect, useId, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { MEMORY_LANGUAGE_CIPHER_ART } from '@/content/_generated/memoryLanguageCipherArt';
import { PROGRAMMING_LANGUAGES, PROGRAMMING_LANGUAGE_LABELS } from '@/lib/programmingLanguage';
import { isEditableTarget } from '@/lib/utils/keyboard';
import { keepFocusWhenDisabled } from '@/lib/utils/keepFocusWhenDisabled';
import { useBodyScrollLock } from '@/lib/utils/useBodyScrollLock';
import { useFocusTrap } from '@/lib/utils/useFocusTrap';
import { ContentMark } from '@/components/shared/ContentMark';
import {
  MEMORY_LANGUAGE_CODE_GUIDE_CHAPTERS,
  MEMORY_LANGUAGE_CODE_GUIDE_SPREADS,
  type CodeGuideEntry,
} from './memoryLanguageCodeGuideData';
import { MEMORY_LANGUAGE_QUIZ_CHAPTERS } from './memoryLanguageQuizData';
import type { MemoryLanguageQuizQuestion } from './memoryLanguageQuizData';
import './memoryLanguageQuizDialog.css';
import './memoryLanguageCodeGuideDialog.css';

const QUESTIONS_BY_ID = new Map<string, MemoryLanguageQuizQuestion>(
  MEMORY_LANGUAGE_QUIZ_CHAPTERS.flatMap((chapter) =>
    chapter.questions.map((question) => [question.id, question] as const),
  ),
);

function visualFor(question: MemoryLanguageQuizQuestion) {
  const art = question.artKey ? MEMORY_LANGUAGE_CIPHER_ART[question.artKey] : undefined;
  return {
    src: art?.thumb ?? question.imagePath,
    alt: art?.alt ?? question.imageAlt,
    label:
      question.choices.find((choice) => choice.id === question.correctChoice)?.label ??
      question.prompt,
  };
}

function CodeGuideCard({ entry }: { entry: CodeGuideEntry }) {
  const [visualIndex, setVisualIndex] = useState(0);
  const visuals = useMemo(
    () =>
      entry.imageIds
        .map((id) => QUESTIONS_BY_ID.get(id))
        .filter((question): question is MemoryLanguageQuizQuestion => Boolean(question))
        .map(visualFor)
        .concat(entry.assets ?? []),
    [entry],
  );
  const safeIndex = visualIndex < visuals.length ? visualIndex : 0;
  const visual = visuals[safeIndex] ?? visuals[0];
  const headingId = 'mlcg-' + entry.id;

  return (
    <article className="mlcg-card" aria-labelledby={headingId} data-guide-entry={entry.id}>
      <header className="mlcg-card-head">
        <span className="mlbible-mini-label">Code ↔ City shape</span>
        <h3 id={headingId}>{entry.title}</h3>
        <p>{entry.cue}</p>
      </header>
      <div className="mlcg-card-body">
        <section className="mlcg-code" aria-label={entry.title + ' code examples'}>
          <span className="mlcg-side-label">Code · Java / Python / Go</span>
          <div
            className="mlcg-code-list"
            role="region"
            aria-label={entry.title + ' code list'}
            tabIndex={0}
          >
            {PROGRAMMING_LANGUAGES.map((language) => (
              <section
                key={language}
                className="mlcg-code-sample"
                aria-label={entry.title + ' code in ' + PROGRAMMING_LANGUAGE_LABELS[language]}
              >
                <span className="mlcg-code-sample-label">
                  {PROGRAMMING_LANGUAGE_LABELS[language]}
                </span>
                <pre>
                  <code>{entry.code[language]}</code>
                </pre>
              </section>
            ))}
          </div>
          {entry.note ? <p className="mlcg-note">{entry.note}</p> : null}
        </section>
        <section className="mlcg-visual" aria-label={entry.title + ' City image'}>
          <span className="mlcg-side-label">Shape · Big O City</span>
          {visual ? (
            <>
              <figure>
                <img src={visual.src} alt={visual.alt} loading="eager" decoding="async" />
                <ContentMark />
                <figcaption>{visual.label}</figcaption>
              </figure>
              {visuals.length > 1 ? (
                <div className="mlcg-gallery" role="group" aria-label={'Images for ' + entry.title}>
                  {visuals.map((item, index) => (
                    <button
                      key={entry.id + '-' + index}
                      type="button"
                      aria-label={'Show image ' + (index + 1) + ': ' + item.label}
                      aria-pressed={index === safeIndex}
                      onClick={() => setVisualIndex(index)}
                    >
                      <img src={item.src} alt="" loading="lazy" decoding="async" />
                    </button>
                  ))}
                </div>
              ) : null}
            </>
          ) : null}
        </section>
      </div>
    </article>
  );
}

export function MemoryLanguageCodeGuideDialog({ onClose }: Readonly<{ onClose: () => void }>) {
  const titleId = useId();
  const panelId = useId();
  const panelRef = useRef<HTMLDivElement>(null);
  const scrimRef = useRef<HTMLDivElement>(null);
  const dockRef = useRef<HTMLButtonElement>(null);
  const spreadRef = useRef<HTMLDivElement>(null);
  const focusAfterTurn = useRef(false);
  const [index, setIndex] = useState(0);
  const [minimized, setMinimized] = useState(false);
  const spread = MEMORY_LANGUAGE_CODE_GUIDE_SPREADS[index]!;
  const spreadCount = MEMORY_LANGUAGE_CODE_GUIDE_SPREADS.length;
  const chapterNumber =
    MEMORY_LANGUAGE_CODE_GUIDE_CHAPTERS.findIndex((chapter) => chapter.id === spread.chapter.id) +
    1;

  const changeSpread = useCallback(
    (next: number) => {
      const clamped = Math.min(Math.max(next, 0), spreadCount - 1);
      if (clamped === index) return;
      focusAfterTurn.current = spreadRef.current?.contains(document.activeElement) ?? false;
      setIndex(clamped);
    },
    [index, spreadCount],
  );
  const step = useCallback((delta: number) => changeSpread(index + delta), [changeSpread, index]);

  useFocusTrap(!minimized, panelRef, {
    onEscape: onClose,
    initialFocusSelector: '[data-mlcg-close]',
  });
  useBodyScrollLock(!minimized);

  useLayoutEffect(() => {
    if (spreadRef.current) spreadRef.current.scrollTop = 0;
    if (focusAfterTurn.current) {
      focusAfterTurn.current = false;
      spreadRef.current
        ?.querySelector<HTMLElement>('.mlcg-code-list, button')
        ?.focus({ preventScroll: true });
    }
  }, [index]);

  useLayoutEffect(() => {
    const scrim = scrimRef.current;
    if (!scrim) return;
    if (minimized) scrim.setAttribute('inert', '');
    else scrim.removeAttribute('inert');
  }, [minimized]);

  useEffect(() => {
    if (minimized) dockRef.current?.focus({ preventScroll: true });
  }, [minimized]);

  useEffect(() => {
    if (minimized) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey) return;
      if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
      if (isEditableTarget(event.target) || event.isComposing) return;
      if (
        event.target instanceof Element &&
        event.target.closest('[role="region"], [role="group"], [role="radiogroup"]')
      ) {
        return;
      }
      const focusedModal =
        document.activeElement instanceof Element
          ? document.activeElement.closest('[aria-modal="true"]')
          : null;
      if (focusedModal && focusedModal !== panelRef.current) return;
      event.preventDefault();
      // One spread per press: a held key would flip spreads (and their
      // eager images) at key-repeat speed.
      if (event.repeat) return;
      step(event.key === 'ArrowRight' ? 1 : -1);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [minimized, step]);

  if (typeof document === 'undefined') return null;

  return createPortal(
    <>
      {minimized ? (
        <div
          className="mlqd-dock mlcg-dock"
          onKeyDown={(event) => {
            if (event.key === 'Escape') {
              event.preventDefault();
              onClose();
            }
          }}
        >
          <button
            ref={dockRef}
            type="button"
            className="mlqd-dock-open"
            aria-expanded={false}
            aria-controls={panelId}
            onClick={() => setMinimized(false)}
          >
            <span className="mlqd-dock-title">Code ↔ picture guide</span>
            <span className="mlqd-score">
              {index + 1}/{spreadCount}
            </span>
          </button>
          <button
            type="button"
            className="mlqd-close"
            aria-label="Close the code guide"
            onClick={onClose}
          >
            ×
          </button>
        </div>
      ) : null}
      <div
        ref={scrimRef}
        className="mlqd-scrim mlcg-scrim"
        hidden={minimized}
        onPointerDown={(event) => {
          if (event.target === event.currentTarget) onClose();
        }}
      >
        <div
          ref={panelRef}
          id={panelId}
          className="mlbible mlqd mlcg"
          role="dialog"
          aria-modal={minimized ? undefined : true}
          aria-labelledby={titleId}
          style={{ ['--district-accent' as string]: spread.chapter.accent }}
        >
          <header className="mlqd-head">
            <div className="mlqd-head-copy">
              <span className="mlbible-mini-label">City Decoder · Code and scene</span>
              <h2 id={titleId}>Code ↔ picture guide</h2>
              <p>See Java, Python, and Go on the left and the City shape on the right.</p>
            </div>
            <div className="mlqd-head-meta">
              <span className="mlqd-score">
                {index + 1}/{spreadCount}
              </span>
              <div className="mlqd-window-controls">
                <button
                  type="button"
                  className="mlqd-close"
                  aria-label="Minimize the code guide"
                  aria-expanded
                  aria-controls={panelId}
                  onClick={() => setMinimized(true)}
                >
                  <span className="mlqd-minimize-mark" aria-hidden />
                </button>
                <button
                  type="button"
                  className="mlqd-close"
                  data-mlcg-close
                  aria-label="Close the code guide"
                  onClick={onClose}
                >
                  ×
                </button>
              </div>
            </div>
          </header>

          <nav className="mlqd-chapter-rail mlcg-chapters" aria-label="Code guide chapters">
            {MEMORY_LANGUAGE_CODE_GUIDE_CHAPTERS.map((chapter, chapterIndex) => (
              <button
                key={chapter.id}
                type="button"
                className="mlqd-chapter"
                style={{ ['--district-accent' as string]: chapter.accent }}
                aria-current={spread.chapter.id === chapter.id ? 'true' : undefined}
                aria-label={'Chapter ' + (chapterIndex + 1) + ': ' + chapter.title}
                title={chapter.title}
                onClick={() =>
                  changeSpread(
                    MEMORY_LANGUAGE_CODE_GUIDE_SPREADS.findIndex(
                      (candidate) => candidate.chapter.id === chapter.id,
                    ),
                  )
                }
              >
                {chapterIndex + 1}
              </button>
            ))}
          </nav>

          <div ref={spreadRef} className="mlqd-spread mlcg-spread" data-spread-index={index}>
            {spread.entries.map((entry) => (
              <CodeGuideCard key={entry.id} entry={entry} />
            ))}
          </div>

          <footer className="mlqd-foot mlcg-foot">
            <button
              type="button"
              className="mlqd-page-button"
              {...keepFocusWhenDisabled(index === 0, () => step(-1))}
            >
              <span aria-hidden>←</span> Previous
            </button>
            <div className="mlqd-position" aria-live="polite">
              Chapter {chapterNumber} · {spread.chapter.title} · Spread {index + 1} of {spreadCount}
            </div>
            <button
              type="button"
              className="mlqd-page-button mlqd-page-next"
              {...keepFocusWhenDisabled(index === spreadCount - 1, () => step(1))}
            >
              Next <span aria-hidden>→</span>
            </button>
          </footer>
        </div>
      </div>
    </>,
    document.body,
  );
}
