import {
  ArrowLeftRightIcon,
  Link2Icon,
  Link2OffIcon,
  ListOrderedIcon,
  Loader2Icon,
  XIcon,
} from 'lucide-react';
import type { CodeLink, CodeSimilarity, LinkStrength } from '@/lib/echoes/pairSimilarity';
import { similarityVerdict } from '@/lib/echoes/pairSimilarity';
import { resolveLanguageMeta } from '@/lib/editor/languageCatalog';
import { countLabel } from '@/lib/utils/plural';

export const STRENGTH_LABEL: Readonly<Record<LinkStrength, string>> = {
  same: 'Same shape',
  close: 'Close',
  idea: 'Same idea',
};

const STRENGTH_HINT: Readonly<Record<LinkStrength, string>> = {
  same: 'Line for line the same, names aside',
  close: 'The same block with a small edit',
  idea: 'The same move, written differently',
};

export const STRENGTH_ORDER = ['same', 'close', 'idea'] as const;

function ScoreRing({ score }: Readonly<{ score: number }>) {
  const pct = Math.round(score * 100);
  return (
    <svg className="code-split__ring" viewBox="0 0 36 36" aria-hidden="true">
      <circle className="code-split__ring-track" cx="18" cy="18" r="14.5" pathLength={100} />
      <circle
        className="code-split__ring-fill"
        cx="18"
        cy="18"
        r="14.5"
        pathLength={100}
        strokeDasharray={`${pct} 100`}
      />
    </svg>
  );
}

export function CodeSplitHeader({
  similarity,
  links,
  strengths,
  paired,
  lockedTitle,
  missingCode,
  languages,
  activeLang,
  showLineNumbers,
  linked,
  hasAnyCode,
  canSwap,
  onSetLang,
  onToggleLineNumbers,
  onToggleLinked,
  onSwap,
  onClose,
}: Readonly<{
  similarity: CodeSimilarity | null;
  links: readonly CodeLink[];
  strengths: readonly LinkStrength[];
  paired: boolean;
  lockedTitle: string | null;
  missingCode: boolean;
  languages: readonly string[];
  activeLang: string | undefined;
  showLineNumbers: boolean;
  linked: boolean;
  hasAnyCode: boolean;
  canSwap: boolean;
  onSetLang: (lang: string) => void;
  onToggleLineNumbers: () => void;
  onToggleLinked: () => void;
  onSwap: () => void;
  onClose?: (() => void) | undefined;
}>) {
  const pct = similarity ? Math.round(similarity.score * 100) : 0;
  const verdict = similarity ? similarityVerdict(similarity.score) : '';

  return (
    <header className="code-split__bar">
      <div className="code-split__score" aria-live="polite">
        {similarity ? (
          <>
            <span
              className="code-split__dial"
              data-band={pct >= 35 ? 'high' : pct >= 15 ? 'mid' : 'low'}
            >
              <ScoreRing score={similarity.score} />
              <span className="code-split__pct" aria-hidden="true">
                {pct}
                <small>%</small>
              </span>
            </span>
            <span className="code-split__verdict">
              <strong>{verdict}</strong>
              <small>
                {links.length
                  ? `${countLabel(links.length, 'matching part')} · ${similarity.left.linked}/${similarity.left.lines} lines`
                  : 'No part of the two solutions lines up'}
              </small>
            </span>
            <span className="sr-only">{`The two solutions are ${pct}% alike.`}</span>
          </>
        ) : !paired ? (
          <span className="code-split__verdict">
            <strong>One solution so far</strong>
            <small>Its shared parts light up once a second problem sits beside it.</small>
          </span>
        ) : lockedTitle ? (
          <span className="code-split__verdict">
            <strong>{lockedTitle} is locked</strong>
            <small>Unlock its solution to see the parts the two share.</small>
          </span>
        ) : missingCode ? (
          <span className="code-split__verdict">
            <strong>Can’t match yet</strong>
            <small>Both solutions are needed to find the parts they share.</small>
          </span>
        ) : (
          <span className="code-split__verdict">
            <Loader2Icon className="code-split__spin" aria-hidden="true" />
            <strong>Matching the two solutions…</strong>
          </span>
        )}
      </div>

      {strengths.length ? (
        <ul className="code-split__legend" aria-label="Match kinds">
          {strengths.map((strength) => (
            <li key={strength} data-strength={strength} title={STRENGTH_HINT[strength]}>
              <span aria-hidden="true" />
              {STRENGTH_LABEL[strength]}
            </li>
          ))}
        </ul>
      ) : null}

      <div className="code-split__tools">
        {languages.length > 1 ? (
          <div className="code-split__langs" role="group" aria-label="Language">
            {languages.map((candidate) => (
              <button
                tabIndex={0}
                key={candidate}
                type="button"
                aria-pressed={candidate === activeLang}
                onClick={() => onSetLang(candidate)}
              >
                {resolveLanguageMeta(candidate).short.toUpperCase()}
              </button>
            ))}
          </div>
        ) : null}
        <button
          tabIndex={!hasAnyCode ? -1 : 0}
          type="button"
          className="code-split__tool"
          aria-label="Line numbers"
          aria-pressed={showLineNumbers}
          disabled={!hasAnyCode}
          title={showLineNumbers ? 'Hide line numbers' : 'Show line numbers'}
          onClick={onToggleLineNumbers}
        >
          <ListOrderedIcon aria-hidden="true" />
          <span>Line numbers</span>
        </button>
        {paired ? (
          <>
            <button
              tabIndex={!canSwap ? -1 : 0}
              type="button"
              className="code-split__tool"
              aria-pressed={linked}
              disabled={!canSwap}
              title={linked ? 'Scroll each side on its own' : 'Scroll both sides together'}
              onClick={onToggleLinked}
            >
              {linked ? <Link2Icon aria-hidden="true" /> : <Link2OffIcon aria-hidden="true" />}
              <span>Linked scroll</span>
            </button>
            <button
              tabIndex={!canSwap ? -1 : 0}
              type="button"
              className="code-split__tool"
              disabled={!canSwap}
              onClick={onSwap}
              title="Swap left and right solutions"
            >
              <ArrowLeftRightIcon aria-hidden="true" />
              <span>Swap</span>
            </button>
          </>
        ) : null}
        {onClose ? (
          <button
            tabIndex={0}
            type="button"
            className="code-split__tool"
            aria-keyshortcuts="Escape"
            onClick={onClose}
          >
            <XIcon aria-hidden="true" />
            <span>Close comparison</span>
          </button>
        ) : null}
      </div>
    </header>
  );
}
