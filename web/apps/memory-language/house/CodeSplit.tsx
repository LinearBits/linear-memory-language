import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
  type MutableRefObject,
  type ReactNode,
} from 'react';
import { HighlightedCode } from '@/components/code/HighlightedCode';
import { compareCode, type CodeLink, type CodeSimilarity } from '@/lib/echoes/pairSimilarity';
import { isEditableTarget } from '@/lib/utils/keyboard';
import { useReducedMotion } from '@/lib/utils/useReducedMotion';
import {
  comparableSolutionVariants,
  pickComparableVariant,
  sharedLanguages,
  useMemoryRoomSolution,
  type MemoryRoomSolution,
} from '../rooms/house';
import {
  ContentLockChip,
  lockChipKind,
  type LockChipKind,
} from '@/surfaces/commerce/billing/cards/ContentLockChip';
import type { MemoryRoomDoor } from '@/surfaces/learning/learn/memory-rooms/useMemoryRoomWalk';
import { CodeSplitDock } from './CodeSplitDock';
import { CodeSplitHeader, STRENGTH_ORDER } from './CodeSplitHeader';
import { CodeSplitPane, toneStyle } from './CodeSplitPane';
import { codePaneShare, linkState, type CodeSplitSide } from './codeSplitGeometry';
import { useCodeSplitGeometry } from './useCodeSplitGeometry';
import './code-split.css';

export type { CodeSplitSide } from './codeSplitGeometry';

/** What a host may drive from its own key handling (the dialog's panel). */
export type CodeSplitControl = Readonly<{
  /** Clears a picked part; true when there was one to clear. */
  escape: () => boolean;
  /** Moves to the next or previous part; false when there is none. */
  step: (delta: 1 | -1) => boolean;
}>;

const LOCKED_SOLUTION_COPY: Record<LockChipKind, string> = {
  'sign-in': 'Sign in to read this solution beside the other one.',
  plan: 'This solution is part of Pro. Unlock it to compare the two side by side.',
  locked: 'This solution is locked for your account.',
};

function PaneStatus({
  solution,
  onRetry,
}: Readonly<{ solution: MemoryRoomSolution | null; onRetry: () => void }>) {
  if (!solution) return null;
  if (solution.unreachable) {
    return (
      <div className="code-split__status code-split__status--centered" role="status">
        <p>The solution couldn’t load — the content service is unreachable.</p>
        <button tabIndex={0} type="button" className="code-split__retry" onClick={onRetry}>
          Try again
        </button>
      </div>
    );
  }
  if (solution.locked) {
    return (
      <div className="code-split__status code-split__status--locked" role="status">
        <p>{LOCKED_SOLUTION_COPY[lockChipKind(solution.unlock)]}</p>
        <ContentLockChip unlock={solution.unlock} itemKind="problem" />
      </div>
    );
  }
  return (
    <p className="code-split__status" role="status">
      No solution is published for this problem yet.
    </p>
  );
}

export function CodeSplit({
  left,
  right,
  onSwap,
  onApproach,
  labels = ['This problem', 'Similar'],
  caption,
  emptyHint = 'Pick a second problem to compare the two solutions.',
  onClose,
  controlRef,
  preferredLang,
  onPreferredLangChange,
  showLineNumbers: controlledLineNumbers,
  onToggleLineNumbers,
  linked: controlledLinked,
  onToggleLinked,
}: Readonly<{
  left: MemoryRoomDoor;
  right: MemoryRoomDoor | null;
  onSwap: () => void;
  onApproach?: () => void;
  labels?: readonly [string, string];
  caption?: (door: MemoryRoomDoor, side: CodeSplitSide) => ReactNode;
  emptyHint?: ReactNode;
  onClose?: () => void;
  controlRef?: MutableRefObject<CodeSplitControl | null>;
  /** Optional controlled preferences so switching neighbours or modes preserves them. */
  preferredLang?: string | undefined;
  onPreferredLangChange?: (lang: string) => void;
  showLineNumbers?: boolean;
  onToggleLineNumbers?: () => void;
  linked?: boolean;
  onToggleLinked?: () => void;
}>) {
  const { solution: leftSolution, retry: retryLeft } = useMemoryRoomSolution(left);
  const { solution: rightSolution, retry: retryRight } = useMemoryRoomSolution(right);
  const leftCaption = useMemo(() => caption?.(left, 'left'), [caption, left]);
  const rightCaption = useMemo(
    () => (right ? caption?.(right, 'right') : undefined),
    [caption, right],
  );
  const reducedMotion = useReducedMotion();

  const [localLang, setLocalLang] = useState<string>();
  const [localLineNumbers, setLocalLineNumbers] = useState(false);
  const [localLinked, setLocalLinked] = useState(true);
  const lang = preferredLang ?? localLang;
  const setLang = useCallback(
    (next: string) => {
      if (onPreferredLangChange) onPreferredLangChange(next);
      else setLocalLang(next);
    },
    [onPreferredLangChange],
  );
  const showLineNumbers = controlledLineNumbers ?? localLineNumbers;
  const toggleLineNumbers = useCallback(() => {
    if (onToggleLineNumbers) onToggleLineNumbers();
    else setLocalLineNumbers((shown) => !shown);
  }, [onToggleLineNumbers]);
  const linked = controlledLinked ?? localLinked;
  const setLinkedNext = useCallback(
    (next: boolean) => {
      if (onToggleLinked) {
        if (next !== linked) onToggleLinked();
      } else {
        setLocalLinked(next);
      }
    },
    [linked, onToggleLinked],
  );

  const [hot, setHot] = useState<string | null>(null);
  const [active, setActive] = useState<string | null>(null);
  const partsRef = useRef<HTMLOListElement>(null);
  const linksRef = useRef<readonly CodeLink[]>([]);

  const languages = useMemo(() => {
    if (!leftSolution) return [];
    const leftComparable = comparableSolutionVariants(leftSolution.variants);
    if (!right) {
      return [
        ...new Set(
          leftComparable.map((variant) => (variant.lang ?? '').toLowerCase()).filter(Boolean),
        ),
      ];
    }
    return rightSolution
      ? sharedLanguages(leftComparable, comparableSolutionVariants(rightSolution.variants))
      : [];
  }, [leftSolution, right, rightSolution]);

  const activeLang =
    lang && languages.includes(lang) ? lang : languages.includes('java') ? 'java' : languages[0];
  const leftVariant = leftSolution
    ? pickComparableVariant(leftSolution.variants, activeLang)
    : undefined;
  const rightVariant =
    right && rightSolution ? pickComparableVariant(rightSolution.variants, activeLang) : undefined;
  const crossLanguage =
    Boolean(leftVariant && rightVariant) &&
    (leftVariant?.lang ?? '').toLowerCase() !== (rightVariant?.lang ?? '').toLowerCase();

  const leftText = leftVariant?.text;
  const leftLang = leftVariant?.lang;
  const rightText = rightVariant?.text;
  const rightLang = rightVariant?.lang;
  const leftShare = useMemo(() => codePaneShare(leftText, rightText), [leftText, rightText]);

  const similarity: CodeSimilarity | null = useMemo(
    () =>
      leftText && rightText
        ? compareCode({ text: leftText, lang: leftLang }, { text: rightText, lang: rightLang })
        : null,
    [leftLang, leftText, rightLang, rightText],
  );
  const links = useMemo(() => similarity?.links ?? [], [similarity]);
  const tones = useMemo(() => new Map(links.map((link, index) => [link.id, index])), [links]);
  linksRef.current = links;

  const paired = Boolean(right);
  const settled = Boolean(leftSolution && (!right || rightSolution));
  const missingCode = paired && settled && (!leftVariant || !rightVariant);
  const lockedDoor =
    missingCode && !leftVariant && leftSolution?.locked
      ? left
      : missingCode && !rightVariant && rightSolution?.locked
        ? right
        : null;

  useEffect(() => {
    setHot(null);
    setActive(null);
  }, [similarity]);

  const {
    splitRef,
    svgRef,
    leftRefs,
    rightRefs,
    hasGeometry,
    onMetrics,
    onScroll,
    onDrive,
    reveal,
    syncFrom,
    bindRibbon,
  } = useCodeSplitGeometry({
    links,
    linked,
    settled,
    reducedMotion,
    leftItemId: left.itemId,
    rightItemId: right?.itemId,
  });

  const pick = useCallback(
    (id: string) => {
      const link = linksRef.current.find((candidate) => candidate.id === id);
      if (!link) return;
      setActive(id);
      reveal(link);
      partsRef.current
        ?.querySelector<HTMLElement>(`[data-link="${id}"]`)
        ?.scrollIntoView?.({ block: 'nearest', inline: 'nearest' });
    },
    [reveal],
  );

  const step = useCallback(
    (delta: number): boolean => {
      const list = linksRef.current;
      if (!list.length) return false;
      const at = list.findIndex((link) => link.id === active);
      const next =
        at < 0
          ? delta > 0
            ? list[0]!
            : list[list.length - 1]!
          : list[(at + delta + list.length) % list.length]!;
      pick(next.id);
      return true;
    },
    [active, pick],
  );

  useEffect(() => {
    if (!controlRef) return;
    controlRef.current = {
      escape: () => {
        if (!active) return false;
        setActive(null);
        return true;
      },
      step,
    };
    return () => {
      controlRef.current = null;
    };
  }, [active, controlRef, step]);

  useEffect(() => {
    if (!onClose) return;
    const onKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key !== 'Escape' || event.defaultPrevented) return;
      if (isEditableTarget(event.target) || event.isComposing) return;
      if (active) setActive(null);
      else onClose();
      event.preventDefault();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [active, onClose]);

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey) return;
    if (event.key !== '[' && event.key !== ']') return;
    if (isEditableTarget(event.target) || event.nativeEvent.isComposing) return;
    if (step(event.key === ']' ? 1 : -1)) event.preventDefault();
  };

  const toggleLinked = () => {
    const next = !linked;
    setLinkedNext(next);
    if (next) syncFrom('left');
  };

  const leftCodeNode = useMemo(
    () =>
      leftText ? (
        <HighlightedCode code={leftText} lang={leftLang ?? 'go'} gutter={showLineNumbers} wrap />
      ) : null,
    [leftLang, leftText, showLineNumbers],
  );
  const rightCodeNode = useMemo(
    () =>
      rightText ? (
        <HighlightedCode code={rightText} lang={rightLang ?? 'go'} gutter={showLineNumbers} wrap />
      ) : null,
    [rightLang, rightText, showLineNumbers],
  );
  const leftStatusNode = useMemo(
    () => <PaneStatus solution={leftSolution} onRetry={retryLeft} />,
    [leftSolution, retryLeft],
  );
  const rightStatusNode = useMemo(
    () => <PaneStatus solution={rightSolution} onRetry={retryRight} />,
    [rightSolution, retryRight],
  );

  const strengths = useMemo(
    () => STRENGTH_ORDER.filter((strength) => links.some((link) => link.strength === strength)),
    [links],
  );
  const hasAnyCode = Boolean(leftText || rightText);
  const canSwap = Boolean(leftText && rightText);

  return (
    <div
      className="code-split"
      data-paired={paired ? 'true' : 'false'}
      data-state={!settled ? 'loading' : missingCode ? 'missing' : 'ready'}
      data-focus={hot || active ? 'true' : undefined}
      onKeyDown={onKeyDown}
    >
      <CodeSplitHeader
        similarity={similarity}
        links={links}
        strengths={strengths}
        paired={paired}
        lockedTitle={lockedDoor?.title ?? null}
        missingCode={missingCode}
        languages={languages}
        activeLang={activeLang}
        showLineNumbers={showLineNumbers}
        linked={linked}
        hasAnyCode={hasAnyCode}
        canSwap={canSwap}
        onSetLang={setLang}
        onToggleLineNumbers={toggleLineNumbers}
        onToggleLinked={toggleLinked}
        onSwap={onSwap}
        onClose={onClose}
      />

      {crossLanguage ? (
        <p className="code-split__note">
          These two solutions are published in different languages, so only lines with the same
          shape in both can match.
        </p>
      ) : null}

      <div
        ref={splitRef}
        className="code-split__split"
        style={
          {
            '--split-left': `${leftShare}fr`,
            '--split-right': `${100 - leftShare}fr`,
          } as CSSProperties
        }
      >
        <CodeSplitPane
          side="left"
          title={left.title}
          label={labels[0]}
          loading={!leftSolution}
          text={leftText}
          lang={leftLang}
          showLang={languages.length <= 1}
          links={links}
          tones={tones}
          hot={hot}
          active={active}
          coverage={similarity?.left ?? null}
          caption={leftCaption}
          codeNode={leftCodeNode}
          statusNode={leftStatusNode}
          refs={leftRefs}
          onMetrics={onMetrics}
          onHover={setHot}
          onPick={pick}
          onScroll={onScroll}
          onDrive={onDrive}
        />
        {right ? (
          <>
            <div className="code-split__gutter" aria-hidden="true" />
            <CodeSplitPane
              side="right"
              title={right.title}
              label={labels[1]}
              loading={!rightSolution}
              text={rightText}
              lang={rightLang}
              showLang={languages.length <= 1}
              links={links}
              tones={tones}
              hot={hot}
              active={active}
              coverage={similarity?.right ?? null}
              caption={rightCaption}
              codeNode={rightCodeNode}
              statusNode={rightStatusNode}
              refs={rightRefs}
              onMetrics={onMetrics}
              onHover={setHot}
              onPick={pick}
              onScroll={onScroll}
              onDrive={onDrive}
            />
          </>
        ) : (
          <section
            className="code-split__pane code-split__pane--empty"
            aria-label="Second solution"
          >
            <p>{emptyHint}</p>
          </section>
        )}
        {hasGeometry && leftText && rightText ? (
          <svg ref={svgRef} className="code-split__edges" aria-hidden="true">
            {links.map((link) => (
              <g
                key={link.id}
                ref={(node) => bindRibbon(link.id, node)}
                className="code-split__ribbon"
                data-strength={link.strength}
                data-state={linkState(link.id, hot, active)}
                style={toneStyle(tones.get(link.id) ?? 0)}
                onPointerEnter={() => setHot(link.id)}
                onPointerLeave={() => setHot(null)}
                onClick={() => pick(link.id)}
              >
                <path />
                <rect width={3} rx={1.5} />
                <rect width={3} rx={1.5} />
              </g>
            ))}
          </svg>
        ) : null}
      </div>

      {similarity ? (
        <CodeSplitDock
          links={links}
          tones={tones}
          hot={hot}
          active={active}
          partsRef={partsRef}
          onStep={step}
          onHover={setHot}
          onPick={pick}
          onApproach={onApproach}
        />
      ) : null}
    </div>
  );
}
