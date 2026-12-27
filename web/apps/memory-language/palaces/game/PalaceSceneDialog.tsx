import type { RefObject } from 'react';
import type { SceneVisual } from './roomArt';

interface PalaceSceneDialogProps {
  activeScene: SceneVisual;
  roomName: string;
  activeRemembered: boolean;
  /** The last change to the remembered scenes could not be stored in this browser. */
  saveFailed: boolean;
  answerRevealed: boolean;
  dialogRef: RefObject<HTMLDivElement | null>;
  firstDialogButtonRef: RefObject<HTMLButtonElement | null>;
  continueDialogButtonRef: RefObject<HTMLButtonElement | null>;
  solutionAnswerRef: RefObject<HTMLDivElement | null>;
  onRevealAnswer: () => void;
  onRemember: () => void;
  onClose: () => void;
}

/** Interactive memory-scene story, recall challenge, solution dossier, and remember action dialog. */
export function PalaceSceneDialog({
  activeScene,
  roomName,
  activeRemembered,
  saveFailed,
  answerRevealed,
  dialogRef,
  firstDialogButtonRef,
  continueDialogButtonRef,
  solutionAnswerRef,
  onRevealAnswer,
  onRemember,
  onClose,
}: PalaceSceneDialogProps) {
  return (
    <div className="scene-dialog__backdrop" role="presentation">
      <div
        ref={dialogRef}
        className="scene-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="scene-dialog-title"
        aria-describedby="scene-dialog-story"
      >
        <div className="scene-dialog__object">
          <span>{activeScene.kind}</span>
          <strong>{activeRemembered ? 'Memory restored' : 'Object awakened'}</strong>
        </div>
        <div className="scene-dialog__header">
          <div>
            <span className="scene-dialog__location">
              {roomName} · {activeScene.kind}
            </span>
            <h2 id="scene-dialog-title">{activeScene.scene.title}</h2>
          </div>
          <button
            tabIndex={0}
            className="scene-dialog__close"
            type="button"
            onClick={onClose}
            aria-label="Close scene"
          >
            ×
          </button>
        </div>
        <div className="scene-dialog__method">
          <span>Memory method</span>
          <strong>{activeScene.scene.method}</strong>
        </div>
        <p id="scene-dialog-story" className="scene-dialog__story">
          {activeScene.scene.story}
        </p>
        <div className="scene-dialog__problem">
          <span>Problem in this room</span>
          <p>{activeScene.scene.lesson.problem}</p>
        </div>
        <div className="scene-dialog__recall">
          <span className="scene-dialog__recall-label">Recall challenge</span>
          <p>{activeScene.scene.recallPrompt}</p>
          {answerRevealed ? (
            <div
              ref={solutionAnswerRef}
              className="scene-dialog__answer"
              aria-live="polite"
              tabIndex={-1}
            >
              <span>The object reveals</span>
              <p>{activeScene.scene.answer}</p>
            </div>
          ) : (
            <button
              tabIndex={0}
              ref={firstDialogButtonRef}
              className="scene-dialog__reveal"
              type="button"
              onClick={onRevealAnswer}
            >
              Reveal the answer
            </button>
          )}
        </div>
        {answerRevealed ? (
          <section className="scene-dialog__dossier" aria-label="Solution dossier">
            <div className="scene-dialog__dossier-heading">
              <span>Solution dossier</span>
              <strong>Keep the room, not a script</strong>
            </div>

            <div className="scene-dialog__dossier-core">
              <div className="scene-dialog__dossier-card">
                <span>Recognition cue</span>
                <p>{activeScene.scene.lesson.recognition}</p>
              </div>
              <div className="scene-dialog__dossier-card">
                <span>Invariant</span>
                <p>{activeScene.scene.lesson.invariant}</p>
              </div>
            </div>

            <div className="scene-dialog__dossier-section">
              <span className="scene-dialog__dossier-label">Worked examples</span>
              <div className="scene-dialog__examples">
                {activeScene.scene.lesson.examples.slice(0, 2).map((example) => (
                  <article className="scene-dialog__example" key={example.label}>
                    <strong>{example.label}</strong>
                    <dl>
                      <div>
                        <dt>Input</dt>
                        <dd>{example.input}</dd>
                      </div>
                      <div>
                        <dt>Output</dt>
                        <dd>{example.output}</dd>
                      </div>
                    </dl>
                    <p>{example.note}</p>
                  </article>
                ))}
              </div>
            </div>

            <div className="scene-dialog__dossier-section scene-dialog__solution-path">
              <span className="scene-dialog__dossier-label">Solution path</span>
              <ol>
                {activeScene.scene.lesson.steps.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ol>
            </div>

            <div className="scene-dialog__dossier-foot">
              <div className="scene-dialog__complexity">
                <span>Complexity</span>
                <p>
                  <strong>Time</strong> {activeScene.scene.lesson.time}
                </p>
                <p>
                  <strong>Space</strong> {activeScene.scene.lesson.space}
                </p>
              </div>
              <div className="scene-dialog__code-shape">
                <span>Code shape</span>
                <code>{activeScene.scene.lesson.codeShape}</code>
              </div>
            </div>

            <div className="scene-dialog__traps">
              <span>Failure guard</span>
              <ul>
                {activeScene.scene.lesson.traps.map((trap) => (
                  <li key={trap}>{trap}</li>
                ))}
              </ul>
            </div>
          </section>
        ) : null}
        {activeRemembered && saveFailed ? (
          <p className="scene-dialog__save-note">
            This browser could not save your progress. It lasts until you leave this palace.
          </p>
        ) : null}
        <div className="scene-dialog__actions">
          <button
            tabIndex={!answerRevealed || activeRemembered ? -1 : 0}
            ref={answerRevealed ? firstDialogButtonRef : undefined}
            className={`scene-dialog__remember${activeRemembered ? ' is-complete' : ''}`}
            type="button"
            onClick={onRemember}
            disabled={!answerRevealed || activeRemembered}
          >
            {activeRemembered ? '✓ Remembered' : 'Mark as remembered'}
          </button>
          <button
            tabIndex={0}
            ref={continueDialogButtonRef}
            className="scene-dialog__continue"
            type="button"
            onClick={onClose}
          >
            Return to the room
          </button>
        </div>
      </div>
    </div>
  );
}

interface PalaceMasteryDialogProps {
  palaceName: string;
  sceneCount: number;
  dialogRef: RefObject<HTMLDivElement | null>;
  masteryButtonRef: RefObject<HTMLButtonElement | null>;
  onContinue: () => void;
  onReplay: () => void;
  onExit: () => void;
}

/** Completion dialog: keep walking, start over (which clears the progress), or leave. */
export function PalaceMasteryDialog({
  palaceName,
  sceneCount,
  dialogRef,
  masteryButtonRef,
  onContinue,
  onReplay,
  onExit,
}: PalaceMasteryDialogProps) {
  return (
    <div className="scene-dialog__backdrop mastery-backdrop" role="presentation">
      <div
        ref={dialogRef}
        className="mastery-panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby="mastery-title"
      >
        <span className="mastery-panel__mark" aria-hidden="true">
          ✦
        </span>
        <span className="scene-dialog__location">Palace complete</span>
        <h2 id="mastery-title">You can find every memory.</h2>
        <p>
          Ada and Bit have restored all {sceneCount} objects in {palaceName}. Starting over marks
          every scene as not remembered.
        </p>
        <div className="mastery-panel__actions">
          <button tabIndex={0} ref={masteryButtonRef} type="button" onClick={onContinue}>
            Keep exploring
          </button>
          <button tabIndex={0} type="button" onClick={onReplay}>
            Start over
          </button>
          <button tabIndex={0} type="button" onClick={onExit}>
            Choose another palace
          </button>
        </div>
      </div>
    </div>
  );
}
