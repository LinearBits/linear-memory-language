import { useEffect, useRef, useState } from 'react';
import { RotateCcwIcon } from 'lucide-react';
import type { TwoPointerMemoryEntry } from '@/shell/memoryLanguageContentSeam';

/** Two arrows closing on a pair — the family's one idea, drawn. */
function ConvergingPointersGlyph() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.7}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      focusable={false}
      className="mroom-plate__family-glyph"
    >
      <rect x="3" y="15" width="18" height="5" rx="1.2" />
      <path d="M9 15v5M15 15v5" opacity="0.6" />
      <path d="M5 4v6m0 0-2-2m2 2 2-2" />
      <path d="M19 4v6m0 0-2-2m2 2 2-2" />
      <path d="M8 7h3M16 7h-3" opacity="0.7" />
    </svg>
  );
}

/**
 * One prediction before the answer: which way does the pointer move?
 *
 * The two choices are dealt in a fresh order each time the card opens, so the
 * learner remembers the move rather than which side of the card it sat on,
 * and both the choice and the pointer trace can be taken again.
 */
export function TwoPointerInferenceCard({ family }: Readonly<{ family: TwoPointerMemoryEntry }>) {
  const [choice, setChoice] = useState<'move' | 'trap' | null>(null);
  const [step, setStep] = useState(0);
  const [moveFirst] = useState(() => Math.random() < 0.5);
  const choices = [
    { kind: 'move' as const, text: family.motion },
    { kind: 'trap' as const, text: family.wrongMove },
  ];
  if (!moveFirst) choices.reverse();
  const lastStep = (family.switchTrace?.positions.length ?? 1) - 1;
  // Each "again" button goes away with the state it resets; focus moves to
  // the control the learner continues from rather than falling to <body>.
  const nextRef = useRef<HTMLButtonElement>(null);
  const firstChoiceRef = useRef<HTMLButtonElement>(null);
  // "Next" is still disabled (at the last position) when restart is pressed;
  // it can take focus only once the reset has rendered.
  const focusNextAfterReset = useRef(false);
  useEffect(() => {
    if (!focusNextAfterReset.current) return;
    focusNextAfterReset.current = false;
    nextRef.current?.focus();
  }, [step]);

  return (
    <section className="mroom-plate__family" aria-label="Two-Pointer Memory Class prompt">
      <span className="mroom-plate__family-kicker">
        <ConvergingPointersGlyph />
        Two-Pointer Memory Class · {family.mechanism}
      </span>
      <p>{family.trace}</p>
      <strong>{family.question}</strong>
      {family.switchTrace ? (
        <div className="mroom-plate__switch-trace" aria-label="Pointer positions">
          <span>
            Position {step + 1} of {family.switchTrace.positions.length}
          </span>
          <div>
            {family.switchTrace.walkers.map((walker, index) => (
              <p key={walker}>
                <strong>{walker} walker</strong>
                <span>{family.switchTrace!.positions[step]?.[index]}</span>
              </p>
            ))}
          </div>
          {family.switchTrace.positions[step]?.includes('nil') ? (
            <p>Predict which start the nil walker takes next.</p>
          ) : null}
          <div className="mroom-plate__switch-actions">
            <button
              tabIndex={0}
              ref={nextRef}
              type="button"
              onClick={() => setStep((current) => current + 1)}
              disabled={step >= lastStep}
            >
              Next pointer position
            </button>
            {step > 0 ? (
              <button
                tabIndex={0}
                type="button"
                className="mroom-plate__family-again"
                onClick={() => {
                  focusNextAfterReset.current = true;
                  setStep(0);
                }}
              >
                <RotateCcwIcon aria-hidden="true" />
                Start the trace again
              </button>
            ) : null}
          </div>
          {step === lastStep ? <p>Both walkers now name the same node by identity.</p> : null}
        </div>
      ) : null}
      <div className="mroom-plate__family-choices" role="group" aria-label="Choose the next move">
        {choices.map((option, index) => (
          <button
            tabIndex={0}
            key={option.kind}
            ref={index === 0 ? firstChoiceRef : undefined}
            type="button"
            aria-pressed={choice === option.kind}
            data-result={choice === option.kind ? option.kind : undefined}
            onClick={() => setChoice(option.kind)}
          >
            {option.text}
          </button>
        ))}
      </div>
      {choice === 'trap' ? (
        <p role="status" className="mroom-plate__family-feedback" data-result="trap">
          {family.wrongResult}
        </p>
      ) : null}
      {choice === 'move' ? (
        <div className="mroom-plate__family-feedback" data-result="move" role="status">
          <p>{family.invariant}</p>
          <p>{family.contrast}</p>
          <code>{family.code}</code>
        </div>
      ) : null}
      {choice ? (
        <button
          tabIndex={0}
          type="button"
          className="mroom-plate__family-again"
          onClick={() => {
            setChoice(null);
            firstChoiceRef.current?.focus();
          }}
        >
          <RotateCcwIcon aria-hidden="true" />
          Ask me again
        </button>
      ) : null}
    </section>
  );
}
