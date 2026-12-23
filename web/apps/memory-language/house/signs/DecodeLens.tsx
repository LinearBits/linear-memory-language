import { CheckIcon, Code2Icon, GraduationCapIcon } from 'lucide-react';
import type { ReactNode } from 'react';
import { useMemoryRoomStudy } from '../../rooms/house';
import { cueCodeBlock, humanizeSlot, useMemoryRoomScene } from '../../rooms/houseConsole';
import { useOptionalRoomConsole } from '../console/consoleContext';
import { CipherSign } from './CipherSign';
import { SIGN_LANE_LABEL } from './lanes';
import { PlateLoupe } from './PlateLoupe';
import {
  languageLabel,
  linesMention,
  signForFocus,
  useRoomSigns,
  type RoomSign,
} from './roomSigns';
import { useSignMastery } from './signMastery';

const NO_CODE = 'Part of how the room is remembered — no code.';

function withArticle(noun: string): string {
  const lower = noun.trim().toLowerCase();
  return `${/^[aeiou]/.test(lower) ? 'an' : 'a'} ${lower}`;
}

function CodeChips({ code }: Readonly<{ code: string | null }>) {
  const block = cueCodeBlock(code);
  if (!block.fragments.length && !block.prose) return null;
  // Prose that only re-spells the chips ("`a` / `b`") says nothing new.
  const said = block.fragments.reduce((text, fragment) => text.replace(fragment, ''), block.prose);
  const prose = /[A-Za-z]{2}/.test(said) ? block.prose : '';
  return (
    <div className="mroom-lens__code">
      {block.fragments.length ? (
        <p className="mroom-lens__chips">
          {block.fragments.map((fragment) => (
            <code key={fragment}>{fragment}</code>
          ))}
        </p>
      ) : null}
      {prose ? <p className="mroom-lens__prose">{prose}</p> : null}
    </div>
  );
}

/** MEANS, per slot: what this sign says, and the code it says it in. */
function meaning(sign: RoomSign, turnMeans: string | undefined): ReactNode {
  switch (sign.slot) {
    case 'setting':
      return (
        <>
          <p>The room is {withArticle(sign.meaning ?? sign.value)}.</p>
          <CodeChips code={sign.code} />
        </>
      );
    case 'anchor':
    case 'support':
    case 'null':
      return (
        <>
          {sign.meaning ? <p>{sign.meaning}</p> : null}
          <CodeChips code={sign.code} />
          {sign.carriedBy.length ? (
            <p className="mroom-lens__carried">
              Carried by {sign.carriedBy.join(' & ')} — a retrieval aid. The move belongs to the
              sign.
            </p>
          ) : null}
        </>
      );
    case 'witness':
      return <p>Reacts — carries no code.</p>;
    case 'modifier':
    case 'prop':
      return (
        <>
          {/* A prop's idea is already its name in SIGN. */}
          {sign.meaning && sign.meaning !== sign.name ? <p>{sign.meaning}</p> : null}
          <CodeChips code={sign.code} />
        </>
      );
    case 'turn':
      return <p>{turnMeans ?? sign.meaning ?? sign.value}</p>;
    case 'climb':
      return <p className="mroom-lens__mono">{sign.code ?? sign.value}</p>;
    case 'trap':
      return <p className="mroom-lens__trap">Do not: {sign.value}</p>;
    default:
      return (
        <>
          <p>{sign.value}</p>
          <p className="mroom-lens__muted">{NO_CODE}</p>
        </>
      );
  }
}

/** The first line of MEANS, for the full plate's compact card. */
function meansLine(sign: RoomSign, turnMeans: string | undefined): string {
  switch (sign.slot) {
    case 'setting':
      return `The room is ${withArticle(sign.meaning ?? sign.value)}.`;
    case 'witness':
      return 'Reacts — carries no code.';
    case 'turn':
      return turnMeans ?? sign.meaning ?? sign.value;
    case 'climb':
      return sign.code ?? sign.value;
    case 'trap':
      return `Do not: ${sign.value}`;
    default:
      return sign.meaning ?? sign.value;
  }
}

function placementLabel(sign: RoomSign): string | null {
  if (sign.standIn) return 'stand-in';
  switch (sign.placement) {
    case 'measured':
      return 'measured';
    case 'authored':
      return 'authored';
    case 'derived':
      return 'approximate ≈';
    default:
      return null;
  }
}

/**
 * One sign, decoded in four steps: what you SEE in the painting, the SIGN of
 * the language it is, what it MEANS, and the LINES of the solution that
 * mention it. Each step is the previous one's answer; the beam on the page
 * runs from the dot into the first.
 *
 * `compact` is the full plate's card: picture, name, the first line of the
 * meaning and the line count — the layer has the code drawer for the rest.
 */
export function DecodeLens({
  variant,
  codeLink = true,
}: Readonly<{
  variant: 'full' | 'compact';
  /** "Show in code" needs a solution pane to land on; a room comparison has none. */
  codeLink?: boolean;
}>) {
  const { spec, activeFocus, mode, dotsSealed } = useMemoryRoomScene();
  const study = useMemoryRoomStudy();
  const trainSign = useOptionalRoomConsole()?.trainSign;
  const signs = useRoomSigns();
  const { mastered } = useSignMastery();
  if (mode !== 'study' || !spec) return null;
  const sign = signForFocus(signs, activeFocus);
  if (!sign) return null;

  const match = study.cueLines.get(sign.factId);
  const lang = study.variant?.lang;
  const first = match?.lines[0];
  const lineCount = match?.lines.length ?? 0;
  const linesLabel = linesMention(lineCount);
  const trained = Boolean(sign.questionId && mastered.has(sign.questionId));
  const showInCode = () => {
    if (first === undefined) return;
    study.focusSolution();
    study.setCodeOpen(true);
    study.revealLine(first);
  };
  const badge = `${SIGN_LANE_LABEL[sign.lane]} · ${humanizeSlot(sign.slot)}`;

  if (variant === 'compact') {
    // Data and oddity cues are named by their own value; saying it twice
    // would spend the card's two lines on one sentence.
    const line = meansLine(sign, spec.probe?.means);
    return (
      <section
        className="mroom-lens"
        data-variant="compact"
        data-lane={sign.lane}
        data-mroom-slot={sign.slot}
        aria-label={`Decoding ${sign.name}`}
      >
        <CipherSign sign={sign} size="tile" decorative />
        <div className="mroom-lens__compact">
          <p className="mroom-lens__badge">
            {sign.dotNumber !== null ? (
              <span className="mroom-lens__num">{sign.dotNumber}</span>
            ) : null}
            {badge}
          </p>
          <strong className="mroom-lens__name">{sign.name}</strong>
          {line !== sign.name ? <p className="mroom-lens__line">{line}</p> : null}
          {sign.hasCode ? (
            <p className="mroom-lens__count">
              {lineCount
                ? `${linesLabel} ${match?.matched.slice(0, 3).join(', ') ?? ''}`.trim()
                : 'No line mentions it'}
            </p>
          ) : null}
        </div>
      </section>
    );
  }

  const hotspot = sign.hotspotId
    ? spec.hotspots.find((candidate) => candidate.id === sign.hotspotId)
    : undefined;
  // The Act lane is named by its sign, never by the person on the plate: a
  // human is a retrieval aid, credited only in MEANS.
  const seeLabel = sign.lane === 'act' ? sign.name : (hotspot?.label ?? sign.label);
  const placement = placementLabel(sign);
  const preview = study.variant?.text.split('\n') ?? [];

  return (
    <section
      key={sign.factId}
      className="mroom-lens"
      data-variant="full"
      data-lane={sign.lane}
      data-mroom-slot={sign.slot}
      aria-label={`Decoding ${sign.name}`}
      tabIndex={-1}
    >
      <header className="mroom-lens__head">
        <p className="mroom-lens__badge">
          {sign.dotNumber !== null ? (
            <span className="mroom-lens__num">{sign.dotNumber}</span>
          ) : null}
          {badge}
        </p>
        {placement ? (
          <span className="mroom-lens__placement" data-placement={sign.placement ?? undefined}>
            {placement}
          </span>
        ) : null}
      </header>

      <ol className="mroom-lens__chain">
        {!dotsSealed ? (
          <li className="mroom-lens__cell" data-cell="see" data-decode-anchor>
            <span className="mroom-lens__kicker">See</span>
            <div className="mroom-lens__body">
              <PlateLoupe sign={sign} />
              <div className="mroom-lens__text">
                {seeLabel !== sign.name ? <strong>{seeLabel}</strong> : null}
                <p>{sign.value}</p>
                {sign.placement === 'derived' ? (
                  <p className="mroom-lens__honesty">Position approximate</p>
                ) : sign.standIn ? (
                  <p className="mroom-lens__honesty">Not in this painting — nearest stand-in</p>
                ) : null}
              </div>
            </div>
          </li>
        ) : null}
        <li className="mroom-lens__cell" data-cell="sign">
          <span className="mroom-lens__kicker">Sign</span>
          <div className="mroom-lens__body">
            <CipherSign sign={sign} size="lens" />
            <div className="mroom-lens__text">
              <strong>{sign.name}</strong>
              <p className="mroom-lens__kind">{sign.kindLabel}</p>
            </div>
          </div>
        </li>
        <li className="mroom-lens__cell" data-cell="means">
          <span className="mroom-lens__kicker">Means</span>
          <div className="mroom-lens__text">{meaning(sign, spec.probe?.means)}</div>
        </li>
        <li className="mroom-lens__cell" data-cell="lines">
          <span className="mroom-lens__kicker">Lines</span>
          <div className="mroom-lens__text">
            {!sign.hasCode ? (
              <p>Carries no code.</p>
            ) : !study.variant ? (
              <p className="mroom-lens__muted">Lines appear once the solution opens.</p>
            ) : !match || !lineCount ? (
              <p>No line of this solution mentions it.</p>
            ) : (
              <>
                <p>
                  {linesLabel}{' '}
                  {match.matched.slice(0, 3).map((name, index) => (
                    <span key={name}>
                      {index ? ', ' : ''}
                      <code>{name}</code>
                    </span>
                  ))}
                  {lang ? ` in ${languageLabel(lang)}` : ''}
                </p>
                <div className="mroom-lens__previews">
                  {match.lines.slice(0, 3).map((line) => (
                    <pre key={line} className="mroom-lens__preview">
                      <span className="mroom-lens__ln">L{line + 1}</span>
                      {preview[line]?.trim() ?? ''}
                    </pre>
                  ))}
                </div>
                {codeLink ? (
                  <button
                    tabIndex={0}
                    type="button"
                    className="mroom-lens__show"
                    onClick={showInCode}
                  >
                    <Code2Icon aria-hidden="true" /> Show in code
                  </button>
                ) : null}
              </>
            )}
          </div>
        </li>
      </ol>

      {trainSign ? (
        <footer className="mroom-lens__foot">
          <button
            tabIndex={!sign.questionId ? -1 : 0}
            type="button"
            className="mroom-lens__train"
            disabled={!sign.questionId}
            title={
              sign.questionId ? undefined : 'The City Decoder has no question for this sign yet'
            }
            onClick={() => trainSign(sign.trainKey)}
          >
            <GraduationCapIcon aria-hidden="true" /> Train this sign
          </button>
          {trained ? (
            <span className="mroom-lens__trained">
              <CheckIcon aria-hidden="true" /> Trained
            </span>
          ) : null}
        </footer>
      ) : null}
    </section>
  );
}
