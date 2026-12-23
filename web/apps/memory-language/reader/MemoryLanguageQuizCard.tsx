import { ContentMark } from '@/components/shared/ContentMark';
import type { MemoryLanguageQuizQuestion } from './memoryLanguageQuizData';
import { QUIZ_IMAGE_SIZES, quizImageSrcSet } from '@/lib/memory/memoryLanguageSeo';

type MemoryLanguageQuizAnswerState = 'idle' | 'wrong' | 'correct';

export interface MemoryLanguageQuizAnswer {
  selectedChoice: string | null;
  state: MemoryLanguageQuizAnswerState;
  hintOpen: boolean;
}

export const EMPTY_QUIZ_ANSWER: MemoryLanguageQuizAnswer = {
  selectedChoice: null,
  state: 'idle',
  hintOpen: false,
};

/**
 * One picture quiz: the scene, two readings, the visual hint, and the
 * canonical feedback. Shared by every host of the quiz dialog; the DOM is the
 * card the Language Bible page always rendered, unchanged, so its styles and
 * tests carry over.
 */
export function MemoryLanguageQuizCard({
  question,
  ordinal,
  total,
  answer,
  mastered,
  eager = false,
  onAnswer,
  onHint,
}: {
  question: MemoryLanguageQuizQuestion;
  ordinal: number;
  total: number;
  answer: MemoryLanguageQuizAnswer;
  mastered: boolean;
  /** Load the scene immediately (the visible spread); others stay lazy. */
  eager?: boolean;
  onAnswer: (question: MemoryLanguageQuizQuestion, choice: string) => void;
  onHint: (questionId: string) => void;
}) {
  const headingId = `memory-language-question-${question.id}`;
  const solved = answer.state === 'correct' || mastered;
  return (
    <article
      id={`memory-language-quiz-${question.id}`}
      className={`mlbible-quiz-card${solved ? ' is-solved' : ''}`}
      aria-labelledby={headingId}
      data-quiz={question.id}
    >
      <figure
        className="mlbible-quiz-visual"
        style={
          question.imageWidth && question.imageHeight
            ? { aspectRatio: `${question.imageWidth} / ${question.imageHeight}` }
            : undefined
        }
      >
        <img
          src={question.imagePath}
          srcSet={quizImageSrcSet(question)}
          sizes={question.imageSources ? QUIZ_IMAGE_SIZES : undefined}
          alt={question.imageAlt}
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
        />
        <ContentMark />
        <figcaption>
          <span aria-hidden>{solved ? '✓' : '◌'}</span> Quiz {ordinal} of {total}
        </figcaption>
      </figure>
      <div className="mlbible-answer-panel">
        <h4 id={headingId} tabIndex={-1}>
          {question.prompt}
        </h4>
        <div className="mlbible-choices" role="group" aria-labelledby={headingId}>
          {question.choices.map((choice, index) => {
            const selected = answer.selectedChoice === choice.id;
            const state = selected ? answer.state : 'idle';
            return (
              <button
                tabIndex={0}
                key={choice.id}
                type="button"
                className={`mlbible-choice is-${state}`}
                aria-pressed={selected}
                disabled={answer.state === 'correct'}
                onClick={() => onAnswer(question, choice.id)}
              >
                <span>{String.fromCharCode(65 + index)}</span>
                <strong>{choice.label}</strong>
                <i aria-hidden>{state === 'correct' ? '✓' : state === 'wrong' ? '×' : '→'}</i>
              </button>
            );
          })}
        </div>

        <button
          tabIndex={0}
          type="button"
          className="mlbible-hint-button"
          aria-expanded={answer.hintOpen}
          aria-describedby={headingId}
          onClick={() => onHint(question.id)}
        >
          <span aria-hidden>✦</span> {answer.hintOpen ? 'Hide the visual hint' : 'Visual hint'}
        </button>
        {answer.hintOpen ? <p className="mlbible-hint">{question.hint}</p> : null}

        {answer.state !== 'idle' ? (
          <div className={`mlbible-feedback is-${answer.state}`} role="status" aria-live="polite">
            <span aria-hidden>{answer.state === 'correct' ? '✓' : '↺'}</span>
            <div>
              <strong>
                {answer.state === 'correct' ? 'You read the room.' : 'Look at the binding detail.'}
              </strong>
              <p>{question.feedback[answer.state]}</p>
              {answer.state === 'correct' && !mastered ? (
                <p>Read on a second try, so it stays on the path: get it first time to keep it.</p>
              ) : null}
            </div>
          </div>
        ) : mastered ? (
          <div className="mlbible-feedback is-mastered">
            <span aria-hidden>✓</span>
            <div>
              <strong>Already in your passport.</strong>
              <p>Answer it again for recall.</p>
            </div>
          </div>
        ) : null}
      </div>
    </article>
  );
}
