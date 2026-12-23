import {
  BrainCircuitIcon,
  Code2Icon,
  CrosshairIcon,
  ExternalLinkIcon,
  FootprintsIcon,
  KeyboardIcon,
  LanguagesIcon,
  LightbulbIcon,
  Maximize2Icon,
  Minimize2Icon,
  TagsIcon,
  Volume2Icon,
} from 'lucide-react';
import { useMemoryRoomScene } from '../decoder/MemoryRoomSceneProvider';
import { memoryRoomDotsDrillReady } from './DotsDrill';
import { useNarrationEnabled } from '@/shell/memoryLanguageHostSeam';
import { useFeatureFlag } from '@/platform/config/useSiteConfigFeatures';
import {
  useMemoryRoomStudy,
  useMemoryRoomStudyActivity,
  type MemoryRoomStudyControl,
} from './MemoryRoomStudyContext';
import { useMemoryRoomStudyRail } from './MemoryRoomStudyRailContext';

export type { MemoryRoomStudyControl } from './MemoryRoomStudyContext';

const STUDY_CLUSTER: Record<MemoryRoomStudyControl, 'study' | 'mode' | 'meta'> = {
  annotations: 'study',
  walk: 'study',
  clues: 'study',
  narrate: 'study',
  'dots-drill': 'study',
  recall: 'mode',
  immersive: 'mode',
  code: 'mode',
  language: 'meta',
  page: 'meta',
};

/** One line under each control's name, for the labelled list layout. */
const CONTROL_HINT: Record<MemoryRoomStudyControl, string> = {
  annotations: 'Numbered marks on the painting',
  walk: 'One cue at a time, in order',
  clues: 'The room sentence, read in order',
  narrate: 'The walk, read aloud',
  'dots-drill': 'Put the marks back yourself',
  recall: 'Cover it, rebuild it from memory',
  immersive: 'Let the painting fill the screen',
  code: 'The solution this room encodes',
  language: 'City Decoder picture quiz',
  page: 'Every tool, on the full page',
};

function Hint({ control, show }: Readonly<{ control: MemoryRoomStudyControl; show: boolean }>) {
  return show ? (
    <small className="mroom-tools__hint" aria-hidden="true">
      {CONTROL_HINT[control]}
    </small>
  ) : null;
}

/**
 * The study controls, as one quiet cluster.
 *
 * Each is a toggle with a single-letter key, and each names what it does in
 * plain words — "Annotations", not an icon-only eye — because a learner who
 * has not found the key yet must still find the control. Hosts pick the
 * subset that makes sense where they are: the page has no "open page" link,
 * the full-plate layer has no "full plate" button.
 */
export function MemoryRoomStudyToolbar({
  controls,
  className = '',
  dense = false,
  compact = false,
  help = true,
  label = 'Study controls',
  layout = 'bar',
}: Readonly<{
  controls: readonly MemoryRoomStudyControl[];
  className?: string;
  /** Icon-forward, for the strip under a compact plate or the full-plate layer. */
  dense?: boolean;
  /** Labeled and tight — the bar that sits on top of the memory scene. */
  compact?: boolean;
  /** The cheat-sheet trigger. Off when a second toolbar on the same surface already offers it. */
  help?: boolean;
  label?: string;
  /** `list` stacks the controls as labelled rows with a line of help each — a rail. */
  layout?: 'bar' | 'list';
}>) {
  const { mode, setMode, isVerified, spec } = useMemoryRoomScene();
  const {
    annotations,
    setAnnotations,
    immersive,
    setImmersive,
    codeOpen,
    setCodeOpen,
    pageHref,
    helpOpen,
    setHelpOpen,
    languageQuizOpen,
    setLanguageQuizOpen,
  } = useMemoryRoomStudy();
  const { walk, startWalk, stopWalk, narrating, setNarrating, dotsDrill, setDotsDrill } =
    useMemoryRoomStudyActivity();
  const rail = useMemoryRoomStudyRail();
  const languageEnabled = useFeatureFlag('memory_language');
  const narrationEnabled = useNarrationEnabled();
  const hasDots = Boolean(isVerified && spec?.hotspots.length);
  // The drill scores against MEASURED coordinates only, so a plate with dots
  // the grammar merely inferred has nothing to grade. Gate the button on the
  // drill's own test rather than on "has dots", or pressing it blanks the
  // plate and shows nothing.
  const canDrillDots = Boolean(spec && memoryRoomDotsDrillReady(spec));
  // The plate is saying "the marks are here"; the control that shows them
  // says it too, until they are on.
  const annotationsHint = hasDots && !annotations && !dotsDrill && mode === 'study';
  const list = layout === 'list';

  return (
    <div
      className={`mroom-tools ${className}`.trim()}
      role="group"
      aria-label={label}
      data-dense={dense && !compact ? 'true' : 'false'}
      data-compact={compact ? 'true' : 'false'}
      data-layout={layout}
    >
      {controls.includes('annotations') ? (
        <button
          tabIndex={!hasDots || dotsDrill ? -1 : 0}
          type="button"
          className="mroom-tools__button"
          data-cluster={STUDY_CLUSTER.annotations}
          aria-pressed={annotations && !dotsDrill}
          aria-label="Annotations"
          data-hint={annotationsHint ? 'true' : undefined}
          // The drill is asking where the dots go; turning them back on would
          // answer it. The preference itself is untouched and returns on exit.
          disabled={!hasDots || dotsDrill}
          title={
            dotsDrill
              ? 'The dots are hidden while you place them'
              : hasDots
                ? `Annotations ${annotations ? 'on' : 'off'} — the numbered cues on the plate (A)`
                : 'No clues are authored for this plate yet'
          }
          onClick={() => setAnnotations(!annotations)}
        >
          <TagsIcon aria-hidden="true" />
          <span>Annotations</span>
          <Hint control="annotations" show={list} />
          <kbd aria-hidden="true">A</kbd>
        </button>
      ) : null}

      {controls.includes('walk') ? (
        <button
          tabIndex={!isVerified || (dotsDrill && !walk) ? -1 : 0}
          type="button"
          className="mroom-tools__button"
          data-cluster={STUDY_CLUSTER.walk}
          aria-pressed={Boolean(walk)}
          aria-label="Walk"
          // A walk pins each step's dot, which is what the drill is asking
          // for — the two cannot both own the plate.
          disabled={!isVerified || (dotsDrill && !walk)}
          title={
            dotsDrill
              ? 'Leave the dot drill to walk the room'
              : isVerified
                ? 'Read the room one cue at a time, in sentence order (W)'
                : 'Walking needs an authored room'
          }
          onClick={() => (walk ? stopWalk() : startWalk())}
        >
          <FootprintsIcon aria-hidden="true" />
          <span>Walk</span>
          <Hint control="walk" show={list} />
          <kbd aria-hidden="true">W</kbd>
        </button>
      ) : null}

      {controls.includes('clues') && rail ? (
        <button
          tabIndex={0}
          type="button"
          className="mroom-tools__button"
          data-cluster={STUDY_CLUSTER.clues}
          id={rail.domId('panel', 'clues-tab')}
          aria-pressed={rail.tab === 'clues'}
          aria-label="Clues"
          aria-controls={rail.panelId}
          title="The room sentence in grammar read order"
          onClick={() => {
            if (rail.tab === 'clues') {
              const fallback =
                rail.panelTab && rail.panelTab.id !== 'clues'
                  ? rail.panelTab.id
                  : rail.tabs.find(
                      (candidate) => candidate.presentation !== 'sheet' && candidate.id !== 'clues',
                    )?.id;
              if (fallback) rail.selectTab(fallback);
              return;
            }
            rail.selectTab('clues');
          }}
        >
          <LightbulbIcon aria-hidden="true" />
          <span>Clues</span>
          <Hint control="clues" show={list} />
        </button>
      ) : null}

      {narrationEnabled && controls.includes('narrate') ? (
        <button
          tabIndex={0}
          type="button"
          className="mroom-tools__button"
          data-cluster={STUDY_CLUSTER.narrate}
          aria-pressed={narrating}
          aria-label={narrating ? 'Stop reading the room aloud' : 'Read the room aloud'}
          disabled={!isVerified || mode !== 'study' || (dotsDrill && !narrating)}
          title={
            dotsDrill
              ? 'Leave the dot drill to have the room read aloud'
              : isVerified
                ? 'Read the room aloud, one cue at a time — the walk steps itself (N)'
                : 'Reading aloud needs an authored room'
          }
          onClick={() => {
            const next = !narrating;
            setNarrating(next);
            // Turning the voice on with nothing to read is a dead control.
            if (next && !walk) startWalk();
          }}
        >
          <Volume2Icon aria-hidden="true" />
          <span>Aloud</span>
          <Hint control="narrate" show={list} />
          <kbd aria-hidden="true">N</kbd>
        </button>
      ) : null}

      {controls.includes('dots-drill') ? (
        <button
          tabIndex={0}
          type="button"
          className="mroom-tools__button"
          data-cluster={STUDY_CLUSTER['dots-drill']}
          data-memory-room-dots-toggle
          aria-pressed={dotsDrill}
          aria-label={dotsDrill ? 'Leave the dot drill' : 'Place the dots'}
          disabled={(!canDrillDots && !dotsDrill) || mode !== 'study'}
          title={
            canDrillDots
              ? 'Hide the dots and put them back yourself (D)'
              : "This plate's dots were never measured, so a placement cannot be scored"
          }
          onClick={() => {
            if (!dotsDrill && walk) stopWalk();
            setDotsDrill(!dotsDrill);
          }}
        >
          <CrosshairIcon aria-hidden="true" />
          <span>Place</span>
          <Hint control="dots-drill" show={list} />
          <kbd aria-hidden="true">D</kbd>
        </button>
      ) : null}

      {controls.includes('recall') ? (
        <button
          tabIndex={!isVerified ? -1 : 0}
          type="button"
          className="mroom-tools__button"
          data-cluster={STUDY_CLUSTER.recall}
          aria-pressed={mode === 'recall'}
          aria-label="Recall"
          disabled={!isVerified}
          title={
            isVerified
              ? 'Cover the plate and rebuild the room from memory (R)'
              : 'Recall needs an authored room'
          }
          onClick={() => setMode(mode === 'recall' ? 'study' : 'recall')}
        >
          <BrainCircuitIcon aria-hidden="true" />
          <span>Recall</span>
          <Hint control="recall" show={list} />
          <kbd aria-hidden="true">R</kbd>
        </button>
      ) : null}

      {controls.includes('code') ? (
        <button
          tabIndex={0}
          type="button"
          className="mroom-tools__button"
          data-cluster={STUDY_CLUSTER.code}
          aria-pressed={codeOpen}
          aria-label="Code"
          title={`${codeOpen ? 'Hide' : 'Show'} the solution (C)`}
          onClick={() => setCodeOpen(!codeOpen)}
        >
          <Code2Icon aria-hidden="true" />
          <span>Code</span>
          <Hint control="code" show={list} />
          <kbd aria-hidden="true">C</kbd>
        </button>
      ) : null}

      {controls.includes('immersive') ? (
        <button
          tabIndex={0}
          type="button"
          className="mroom-tools__button"
          data-cluster={STUDY_CLUSTER.immersive}
          aria-pressed={immersive}
          aria-label={immersive ? 'Leave full plate' : 'Full plate'}
          data-memory-room-immersive-toggle
          title={immersive ? 'Leave the full plate (F)' : 'Fill the screen with the plate (F)'}
          onClick={() => setImmersive(!immersive)}
        >
          {immersive ? <Minimize2Icon aria-hidden="true" /> : <Maximize2Icon aria-hidden="true" />}
          <span>{immersive ? (compact ? 'Leave' : 'Leave full plate') : 'Full plate'}</span>
          <Hint control="immersive" show={list} />
          <kbd aria-hidden="true">F</kbd>
        </button>
      ) : null}

      {controls.includes('language') && languageEnabled ? (
        <button
          tabIndex={0}
          type="button"
          className="mroom-tools__button"
          data-cluster={STUDY_CLUSTER.language}
          aria-pressed={languageQuizOpen}
          aria-label="Spatial"
          title="Learn Spatial — the City Decoder picture quiz"
          onClick={() => setLanguageQuizOpen(true)}
        >
          <LanguagesIcon aria-hidden="true" />
          <span>Spatial</span>
          <Hint control="language" show={list} />
        </button>
      ) : null}

      {controls.includes('page') && pageHref ? (
        <a
          className="mroom-tools__button mroom-tools__link"
          data-cluster={STUDY_CLUSTER.page}
          href={pageHref}
          aria-label="Open room page"
        >
          <ExternalLinkIcon aria-hidden="true" />
          <span>Open room page</span>
          <Hint control="page" show={list} />
        </a>
      ) : null}

      {help ? (
        <button
          tabIndex={0}
          type="button"
          className="mroom-tools__button mroom-tools__button--quiet"
          aria-pressed={helpOpen}
          aria-label="Keyboard shortcuts"
          title="Keyboard shortcuts (?)"
          onClick={() => setHelpOpen(!helpOpen)}
        >
          <KeyboardIcon aria-hidden="true" />
          {list ? (
            <>
              <span aria-hidden="true">Shortcuts</span>
              <small className="mroom-tools__hint" aria-hidden="true">
                Every key, on one sheet
              </small>
              <kbd aria-hidden="true">?</kbd>
            </>
          ) : null}
        </button>
      ) : null}
    </div>
  );
}
