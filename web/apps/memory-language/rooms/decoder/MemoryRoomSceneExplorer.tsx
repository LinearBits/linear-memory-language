import { useEffect, useId, useMemo, useRef } from 'react';
import { rovingKeyDown } from '@/lib/utils/rovingFocus';
import { readReducedMotion } from '@/lib/utils/useReducedMotion';
import {
  BadgeCheckIcon,
  BrainCircuitIcon,
  CircleAlertIcon,
  EyeIcon,
  EyeOffIcon,
  FootprintsIcon,
  ImageIcon as ImageIcon,
  SparklesIcon,
  UsersIcon,
} from 'lucide-react';
import {
  focusFor,
  focusMatches,
  GRAMMAR_ORDER,
  humanizeSlot,
  orderedFacts,
  relatedHotspot,
} from '../study/studyFocus';
import { causalChainProps, MemoryRoomCausalChain } from './MemoryRoomCausalChain';
import { MemoryRoomCharacterCard } from './MemoryRoomCharacterCard';
import { useMemoryRoomFocusTarget } from './MemoryRoomFocusTargets';
import { useMemoryRoomScene } from './MemoryRoomSceneProvider';
import { memoryRoomDotsMeasured, memoryRoomPlateClaim } from './plateClaim';
import { platePassportRows, plateFileName } from './platePassport';
import type {
  MemoryRoomSceneFact,
  MemoryRoomSceneSpec,
} from '@/surfaces/learning/learn/memory-room/decoder/types';
import './memory-room-decoder.css';

function FactCard({ fact }: Readonly<{ fact: MemoryRoomSceneFact }>) {
  const { spec, activeFocus, pinnedFocus, previewFocus, pinFocus, domId } = useMemoryRoomScene();
  const targetId = useMemoryRoomFocusTarget(domId('fact', fact.id));
  if (!spec) return null;
  const hotspot = relatedHotspot(spec, { factId: fact.id });
  const focus = focusFor(hotspot, { factId: fact.id });
  const active = focusMatches(activeFocus, focus);
  const pinned = focusMatches(pinnedFocus, focus);
  const content = (
    <>
      <small>{humanizeSlot(fact.slot)}</small>
      <strong>{fact.value}</strong>
      {fact.detail ? <span>{fact.detail}</span> : null}
    </>
  );

  if (!hotspot) {
    return (
      <article className="memory-room-scene-explorer__fact" id={targetId}>
        {content}
      </article>
    );
  }

  return (
    <button
      tabIndex={0}
      type="button"
      className="memory-room-scene-explorer__fact memory-room-scene-explorer__fact--linked"
      id={targetId}
      data-active={active ? 'true' : 'false'}
      aria-pressed={pinned}
      aria-controls={domId('hotspot', hotspot.id)}
      onPointerEnter={() => previewFocus(focus)}
      onPointerLeave={() => previewFocus(null)}
      onFocus={() => previewFocus(focus)}
      onBlur={() => previewFocus(null)}
      onClick={() => pinFocus(focus)}
    >
      {content}
    </button>
  );
}

const EXPLORER_CHARACTER_CLASSES = {
  root: 'memory-room-scene-explorer__character',
  portrait: 'memory-room-scene-explorer__portrait',
  copy: 'memory-room-scene-explorer__character-copy',
  head: 'memory-room-scene-explorer__character-heading',
  row: 'memory-room-scene-explorer__character-row',
  meta: 'memory-room-scene-explorer__character-meta',
  portraitNote: 'memory-room-scene-explorer__portrait-note',
} as const;

function EmptyDecode({ spec }: Readonly<{ spec: MemoryRoomSceneSpec | null }>) {
  return (
    <div className="memory-room-scene-explorer__empty" role="status">
      <CircleAlertIcon aria-hidden="true" />
      <div>
        <p>Scene clues not authored for this plate yet</p>
        <h3>{spec?.title ?? 'This memory-room plate'}</h3>
        <span>
          No cast or clue locations are shown until they are verified against the actual photo.
        </span>
        {spec?.assetPath ? <code>{plateFileName(spec.assetPath)}</code> : null}
      </div>
    </div>
  );
}

function ReviewHeader({ spec }: Readonly<{ spec: MemoryRoomSceneSpec }>) {
  return (
    <header className="memory-room-scene-explorer__header memory-room-scene-explorer__header--review">
      <div>
        <p className="memory-room-scene-explorer__eyebrow">
          <BrainCircuitIcon aria-hidden="true" /> Scene decoder
        </p>
        <h3>{spec.title}</h3>
        <p>{spec.route ?? `Memory House / ${spec.kindLabel} / ${spec.roomName}`}</p>
      </div>
      <span className="memory-room-scene-explorer__verified" data-verified="false">
        <CircleAlertIcon aria-hidden="true" /> Needs photo review
      </span>
    </header>
  );
}

function SceneHeader({ spec }: Readonly<{ spec: MemoryRoomSceneSpec }>) {
  const { mode, setMode, isVerified, domId } = useMemoryRoomScene();
  const claim = memoryRoomPlateClaim(spec, isVerified);
  return (
    <header className="memory-room-scene-explorer__header">
      <div>
        <p className="memory-room-scene-explorer__eyebrow">
          <BrainCircuitIcon aria-hidden="true" /> Scene decoder
        </p>
        <h3>{spec.title}</h3>
        <p>{spec.route ?? `Memory House / ${spec.kindLabel} / ${spec.roomName}`}</p>
      </div>
      {/* Three separate claims, and conflating them is how a panel starts lying:
          whether the room SENTENCE is authored, whether the painting on screen
          is the one it was written for, and whether the dots were read off this
          render. `memoryRoomPlateClaim` is where they are kept apart. */}
      <span
        className="memory-room-scene-explorer__verified"
        data-verified={claim.verified ? 'true' : 'false'}
        title={claim.title}
      >
        {claim.verified ? (
          <BadgeCheckIcon aria-hidden="true" />
        ) : (
          <CircleAlertIcon aria-hidden="true" />
        )}
        {claim.label}
      </span>
      {/* Roving tabIndex without arrow keys left the unselected tab unreachable
          by keyboard — Tab enters the list and stops on the active tab only. */}
      <div
        className="memory-room-scene-explorer__tabs"
        role="tablist"
        aria-label="Scene mode"
        onKeyDown={(event) => rovingKeyDown(event, '[role="tab"]', { orientation: 'horizontal' })}
      >
        <button
          type="button"
          role="tab"
          id={domId('panel', 'study-tab')}
          aria-selected={mode === 'study'}
          aria-controls={domId('panel', 'study')}
          tabIndex={mode === 'study' ? 0 : -1}
          onClick={() => setMode('study')}
        >
          Study
        </button>
        <button
          type="button"
          role="tab"
          id={domId('panel', 'recall-tab')}
          aria-selected={mode === 'recall'}
          aria-controls={domId('panel', 'recall')}
          tabIndex={mode === 'recall' ? 0 : -1}
          onClick={() => setMode('recall')}
        >
          Recall
        </button>
      </div>
    </header>
  );
}

function StudyPanel({
  spec,
  plateOnScreen,
}: Readonly<{ spec: MemoryRoomSceneSpec; plateOnScreen: boolean }>) {
  const { cluesVisible, setCluesVisible, activeFocus, pinnedFocus, previewFocus, pinFocus, domId } =
    useMemoryRoomScene();
  const sentence = useMemo(() => orderedFacts(spec), [spec]);
  // The clue cards list every fact: the sentence first, then the room's
  // address facts (route, locus) that are not part of it.
  const clues = useMemo(
    () => [
      ...sentence,
      ...spec.facts.filter(
        (fact) => !GRAMMAR_ORDER.includes(fact.slot as (typeof GRAMMAR_ORDER)[number]),
      ),
    ],
    [sentence, spec.facts],
  );

  return (
    <div
      className="memory-room-scene-explorer__panel"
      role="tabpanel"
      id={domId('panel', 'study')}
      aria-labelledby={domId('panel', 'study-tab')}
      tabIndex={0}
    >
      <section className="memory-room-scene-explorer__section memory-room-scene-explorer__sentence">
        <div className="memory-room-scene-explorer__section-heading">
          <div>
            <p>Room sentence</p>
            <span>door → anchor → data → oddity</span>
          </div>
          {spec.hotspots.length ? (
            <button
              tabIndex={0}
              type="button"
              className="memory-room-scene-explorer__clue-toggle"
              aria-pressed={cluesVisible}
              aria-controls={domId('panel', 'clues')}
              onClick={() => setCluesVisible(!cluesVisible)}
            >
              {cluesVisible ? <EyeOffIcon aria-hidden="true" /> : <EyeIcon aria-hidden="true" />}
              {cluesVisible ? 'Hide scene clues' : 'Show scene clues'}
            </button>
          ) : null}
        </div>
        <div className="memory-room-scene-explorer__grammar">
          {sentence.map((fact) => {
            const hotspot = relatedHotspot(spec, { factId: fact.id });
            const focus = focusFor(hotspot, { factId: fact.id });
            const active = focusMatches(activeFocus, focus);
            const pinned = focusMatches(pinnedFocus, focus);
            return (
              <button
                tabIndex={0}
                type="button"
                key={fact.id}
                data-active={active ? 'true' : 'false'}
                aria-pressed={pinned}
                aria-controls={
                  hotspot ? `${domId('hotspot', hotspot.id)} ${domId('fact', fact.id)}` : undefined
                }
                onPointerEnter={() => previewFocus(focus)}
                onPointerLeave={() => previewFocus(null)}
                onFocus={() => previewFocus(focus)}
                onBlur={() => previewFocus(null)}
                onClick={() => pinFocus(focus)}
              >
                <small>{humanizeSlot(fact.slot)}</small>
                <strong>{fact.value}</strong>
              </button>
            );
          })}
        </div>
        <MemoryRoomCausalChain
          {...causalChainProps(spec)}
          headingId={domId('panel', 'causal-chain')}
        />
      </section>

      <section
        className="memory-room-scene-explorer__section"
        aria-labelledby={domId('panel', 'cast')}
      >
        <div className="memory-room-scene-explorer__section-heading">
          <div>
            <p id={domId('panel', 'cast')}>
              <UsersIcon aria-hidden="true" /> Characters in this scene
            </p>
            <span>identity, role, action, and recognition cue</span>
          </div>
          <small>{spec.characters.length} in frame</small>
        </div>
        {spec.characters.length ? (
          <div className="memory-room-scene-explorer__characters">
            {spec.characters.map((character) => (
              <MemoryRoomCharacterCard
                character={character}
                classes={EXPLORER_CHARACTER_CLASSES}
                showMode
                showPortraitNote
                key={character.id}
              />
            ))}
          </div>
        ) : (
          <p className="memory-room-scene-explorer__inline-empty">
            No visible character is authored for this plate.
          </p>
        )}
      </section>

      <section
        className="memory-room-scene-explorer__section"
        id={domId('panel', 'clues')}
        aria-labelledby={domId('panel', 'clues-heading')}
      >
        <div className="memory-room-scene-explorer__section-heading">
          <div>
            <p id={domId('panel', 'clues-heading')}>
              <SparklesIcon aria-hidden="true" /> Scene clues
            </p>
            <span>
              {plateOnScreen
                ? 'select a card to pin its dot on the photo'
                : 'select a card to read its clue — the plate is hidden in this view'}
            </span>
          </div>
          {/* "Verified" is a claim about the PLATE, not a count of dots — so
              this counts what the dots themselves are: placed by hand on this
              render, measured off it, or still sitting on a grammar zone. */}
          <small>
            {spec.hotspots.length}
            {spec.plateAlignment === 'aligned'
              ? ' placed'
              : memoryRoomDotsMeasured(spec)
                ? ' measured'
                : ' approximate'}
          </small>
        </div>
        {spec.hotspots.length ? (
          <div className="memory-room-scene-explorer__facts">
            {clues.map((fact) => (
              <FactCard fact={fact} key={fact.id} />
            ))}
          </div>
        ) : (
          <p className="memory-room-scene-explorer__inline-empty">
            Scene clues are not authored for this plate yet. Photo facts remain available below.
          </p>
        )}
      </section>

      <PhotoInformation spec={spec} plateOnScreen={plateOnScreen} />
    </div>
  );
}

function PhotoInformation({
  spec,
  authored = true,
  plateOnScreen = true,
}: Readonly<{ spec: MemoryRoomSceneSpec; authored?: boolean; plateOnScreen?: boolean }>) {
  const { domId } = useMemoryRoomScene();
  const passport = platePassportRows(spec, authored);
  const details = authored
    ? [
        ...passport.facts,
        ...passport.address,
        passport.plate,
        passport.media,
        passport.cast,
        passport.grammar,
      ]
    : [...passport.facts, passport.route, passport.plate, passport.media, passport.grammar];

  return (
    <section
      className="memory-room-scene-explorer__section"
      aria-labelledby={domId('panel', 'photo-info')}
    >
      <div className="memory-room-scene-explorer__section-heading">
        <div>
          <p id={domId('panel', 'photo-info')}>
            <ImageIcon aria-hidden="true" />{' '}
            {plateOnScreen ? 'About this painting' : 'About the room'}
          </p>
          <span>the complete plate passport</span>
        </div>
      </div>
      <dl className="memory-room-scene-explorer__photo-info">
        {details.map(([label, value]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
      <p className="memory-room-scene-explorer__asset">
        <FootprintsIcon aria-hidden="true" /> {plateFileName(spec.assetPath)}
      </p>
    </section>
  );
}

function RecallPanel({ spec }: Readonly<{ spec: MemoryRoomSceneSpec }>) {
  const { revealedAnswers, revealAnswer, recallSceneRevealed, revealScene, setMode, domId } =
    useMemoryRoomScene();
  const answers = [
    spec.probe?.identity ?? spec.probe?.room ?? 'No authored answer for this plate.',
    spec.probe?.who ?? 'No authored answer for this plate.',
    spec.probe?.impossible ?? 'No authored answer for this plate.',
    spec.probe?.means ?? 'No authored answer for this plate.',
  ] as const;
  const questions = [
    spec.probe?.identity
      ? 'Which problem and algorithmic domain does this scene suggest?'
      : 'Which room did you enter?',
    'Who was there, and what were they doing?',
    'What impossible detail did you notice?',
    'What does that impossible detail mean?',
  ] as const;

  return (
    <div
      className="memory-room-scene-explorer__panel memory-room-scene-explorer__recall"
      role="tabpanel"
      id={domId('panel', 'recall')}
      aria-labelledby={domId('panel', 'recall-tab')}
      tabIndex={0}
    >
      <div className="memory-room-scene-explorer__recall-intro">
        <BrainCircuitIcon aria-hidden="true" />
        <div>
          <p>Attempt before reveal</p>
          <span>The photo and its clue dots stay concealed until you reveal the scene key.</span>
        </div>
      </div>
      <ol className="memory-room-scene-explorer__questions">
        {questions.map((question, index) => {
          const revealed = revealedAnswers.has(index);
          return (
            <li key={question} data-revealed={revealed ? 'true' : 'false'}>
              <button
                tabIndex={0}
                type="button"
                aria-expanded={revealed}
                aria-controls={domId('panel', `answer-${index}`)}
                onClick={() => revealAnswer(index)}
              >
                <span>{index + 1}</span>
                <strong>{question}</strong>
                <small>{revealed ? 'shown' : 'reveal'}</small>
              </button>
              {revealed ? <p id={domId('panel', `answer-${index}`)}>{answers[index]}</p> : null}
            </li>
          );
        })}
      </ol>
      <button
        tabIndex={0}
        type="button"
        className="memory-room-scene-explorer__reveal"
        aria-pressed={recallSceneRevealed}
        onClick={revealScene}
      >
        <EyeIcon aria-hidden="true" />
        {recallSceneRevealed ? 'Scene key revealed' : 'Reveal the scene key'}
      </button>
      <button
        tabIndex={0}
        type="button"
        className="memory-room-scene-explorer__return"
        onClick={() => setMode('study')}
      >
        Return to Study
      </button>
    </div>
  );
}

export function MemoryRoomSceneExplorer({ plateOnScreen = true }: { plateOnScreen?: boolean }) {
  const { spec, mode, activeFocus, isVerified, domId } = useMemoryRoomScene();
  const rootRef = useRef<HTMLDivElement>(null);
  const componentId = useId();

  useEffect(() => {
    if (!activeFocus) return;
    const targetId = activeFocus.characterId
      ? domId('character', activeFocus.characterId)
      : activeFocus.factId
        ? domId('fact', activeFocus.factId)
        : null;
    if (!targetId) return;
    const target = document.getElementById(targetId);
    if (!target || !rootRef.current?.contains(target)) return;
    target.scrollIntoView?.({
      block: 'nearest',
      behavior: readReducedMotion() ? 'auto' : 'smooth',
    });
  }, [activeFocus, domId]);

  if (!spec) {
    return (
      <aside
        className="memory-room-scene-explorer memory-room-scene-explorer--empty"
        aria-label="Memory room scene decoder"
      >
        <EmptyDecode spec={spec} />
      </aside>
    );
  }

  if (!isVerified) {
    return (
      <div className="memory-room-scene-explorer memory-room-scene-explorer--review">
        <ReviewHeader spec={spec} />
        <div className="memory-room-scene-explorer__review-body">
          <EmptyDecode spec={spec} />
          <PhotoInformation spec={spec} authored={false} />
        </div>
      </div>
    );
  }

  return (
    <div
      className="memory-room-scene-explorer"
      ref={rootRef}
      data-mode={mode}
      data-component-id={componentId}
    >
      <SceneHeader spec={spec} />
      {mode === 'study' ? (
        <StudyPanel spec={spec} plateOnScreen={plateOnScreen} />
      ) : (
        <RecallPanel spec={spec} />
      )}
      <footer className="memory-room-scene-explorer__footer">
        <span>
          {mode === 'study'
            ? 'Study · all authored cues'
            : 'Recall · cue → attempt → reveal → repair'}
        </span>
        <strong>{spec.total ? `${spec.ordinal ?? 1}/${spec.total} plates` : spec.kindLabel}</strong>
      </footer>
    </div>
  );
}
