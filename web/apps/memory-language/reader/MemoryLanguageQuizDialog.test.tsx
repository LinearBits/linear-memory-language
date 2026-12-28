/**
 * @vitest-environment happy-dom
 */
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { act, cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { MEMORY_LANGUAGE_PROGRESS_VERSION } from '@/store/persistence/memoryLanguageGuestProgress';
import {
  MEMORY_LANGUAGE_QUIZ_SPREADS as SPREADS_EXPORT,
  MemoryLanguageQuizDialog,
} from './MemoryLanguageQuizDialog';
import { EMPTY_QUIZ_ANSWER, MemoryLanguageQuizCard } from './MemoryLanguageQuizCard';
import { QUIZ_IMAGE_SIZES } from '@/lib/memory/memoryLanguageSeo';
import {
  MEMORY_LANGUAGE_QUIZ_CHAPTERS,
  MEMORY_LANGUAGE_QUIZ_QUESTION_COUNT,
} from './memoryLanguageQuizData';
import {
  MEMORY_LANGUAGE_QUIZ_PROGRESS_KEY,
  markMemoryLanguageQuizMastered,
  resetMemoryLanguageQuizProgressForTests,
} from '@/store/persistence/memoryLanguageQuizProgress';

const access = vi.hoisted(() => ({
  canMark: true,
  pending: false,
  accountBlocked: false,
  accountId: null as string | null,
  needsSignIn: true,
  requireAccount: vi.fn(() => true),
}));
vi.mock('@/hooks/usePersonalizationAccess', () => ({
  usePersonalizationAccess: () => access,
}));

const firstChapter = MEMORY_LANGUAGE_QUIZ_CHAPTERS[0]!;
const firstQuestion = firstChapter.questions[0]!;
const secondQuestion = firstChapter.questions[1]!;
const spreadCount = SPREADS_EXPORT.length;

function escapeRegExp(text: string) {
  return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function renderDialog(props: Partial<Parameters<typeof MemoryLanguageQuizDialog>[0]> = {}) {
  const onClose = vi.fn();
  const view = render(<MemoryLanguageQuizDialog onClose={onClose} {...props} />);
  return { onClose, view };
}

function dialog() {
  return screen.getByRole('dialog');
}

function storedProgress() {
  return JSON.parse(window.localStorage.getItem(MEMORY_LANGUAGE_QUIZ_PROGRESS_KEY) ?? '{}') as {
    completed?: string[];
  };
}

beforeEach(() => {
  window.localStorage.clear();
  resetMemoryLanguageQuizProgressForTests();
  vi.clearAllMocks();
  access.canMark = true;
  access.pending = false;
  access.accountId = null;
  access.needsSignIn = true;
  access.requireAccount.mockReturnValue(true);
});

describe('MemoryLanguageQuizDialog', () => {
  it('discards the previous learner’s unfinished quiz after an account switch', () => {
    access.canMark = false;
    access.accountId = 'first-learner';
    access.needsSignIn = false;
    const { onClose, view } = renderDialog();
    const group = within(dialog()).getByRole('group', { name: firstQuestion.prompt });
    const correct = firstQuestion.choices.find(
      (choice) => choice.id === firstQuestion.correctChoice,
    )!;
    fireEvent.click(
      within(group).getByRole('button', { name: new RegExp(escapeRegExp(correct.label)) }),
    );
    expect(within(dialog()).getByRole('progressbar').getAttribute('aria-valuenow')).toBe('1');

    access.canMark = true;
    access.accountId = 'second-learner';
    view.rerender(<MemoryLanguageQuizDialog onClose={onClose} />);

    expect(within(dialog()).getByRole('progressbar').getAttribute('aria-valuenow')).toBe('0');
    expect(storedProgress().completed ?? []).toEqual([]);
  });
  it('covers the whole bank in two-up spreads that never straddle a chapter', () => {
    const total = SPREADS_EXPORT.reduce((count, spread) => count + spread.questions.length, 0);
    expect(total).toBe(MEMORY_LANGUAGE_QUIZ_QUESTION_COUNT);
    for (const spread of SPREADS_EXPORT) {
      expect(spread.questions).toHaveLength(2);
      expect(new Set(spread.questions.map((question) => question.id)).size).toBe(2);
    }
  });

  it('opens as a modal on the first spread with two questions side by side', () => {
    renderDialog();

    const panel = dialog();
    expect(panel.getAttribute('aria-modal')).toBe('true');
    const cards = panel.querySelectorAll('article.mlbible-quiz-card');
    expect(cards).toHaveLength(2);
    expect(within(panel).getByRole('heading', { name: firstQuestion.prompt })).toBeTruthy();
    expect(within(panel).getByRole('heading', { name: secondQuestion.prompt })).toBeTruthy();
    expect(within(panel).getByText(`Spread 1 of ${spreadCount}`, { exact: false })).toBeTruthy();
    // The visible spread loads eagerly — the dialog exists to show it.
    for (const visual of panel.querySelectorAll('.mlbible-quiz-visual')) {
      expect(visual.className).toBe('mlbible-quiz-visual');
    }
    for (const image of panel.querySelectorAll('.mlbible-quiz-visual img')) {
      expect(image.getAttribute('loading')).toBe('eager');
    }
  });

  it('releases the next spread image preloads when the dialog closes', () => {
    const { view } = renderDialog();
    const preloads = document.head.querySelectorAll<HTMLLinkElement>(
      'link[rel="preload"][as="image"]',
    );
    expect(preloads).toHaveLength(SPREADS_EXPORT[1]!.questions.length);
    expect(Array.from(preloads, (link) => link.fetchPriority)).toEqual(
      SPREADS_EXPORT[1]!.questions.map(() => 'low'),
    );
    expect(Array.from(preloads, (link) => link.href)).toEqual(
      SPREADS_EXPORT[1]!.questions.map(
        (question) => new URL(question.imagePath, location.href).href,
      ),
    );

    view.unmount();
    expect(document.head.querySelectorAll('link[rel="preload"][as="image"]')).toHaveLength(0);
  });

  it('frames cipher-art questions on the full sheet, not the 4:3 thumb crop', () => {
    const cipherQuestion = MEMORY_LANGUAGE_QUIZ_CHAPTERS.flatMap(
      (chapter) => chapter.questions,
    ).find((question) => Boolean(question.artKey) && question.imagePath.endsWith('-sheet.webp'));
    expect(cipherQuestion).toBeTruthy();
    expect(cipherQuestion!.imagePath).toMatch(/-sheet\.webp$/);

    render(
      <MemoryLanguageQuizCard
        question={cipherQuestion!}
        ordinal={1}
        total={MEMORY_LANGUAGE_QUIZ_QUESTION_COUNT}
        answer={EMPTY_QUIZ_ANSWER}
        mastered={false}
        onAnswer={vi.fn()}
        onHint={vi.fn()}
      />,
    );

    const visual = document.querySelector('.mlbible-quiz-visual');
    expect(visual?.className).toBe('mlbible-quiz-visual');
    const image = visual!.querySelector('img');
    expect(visual!.querySelector('[data-content-mark]')).toBeTruthy();
    expect(image?.getAttribute('width')).toBeNull();
    expect(image?.getAttribute('height')).toBeNull();
    expect(image?.getAttribute('src')).toBe(cipherQuestion!.imagePath);
    expect(image?.getAttribute('srcset')).toContain('-sheet-768.webp 768w');
    expect(image?.getAttribute('sizes')).toBe(QUIZ_IMAGE_SIZES);
  });

  it('resumes at the first spread that still has an unmastered question', () => {
    window.localStorage.setItem(
      MEMORY_LANGUAGE_QUIZ_PROGRESS_KEY,
      JSON.stringify({
        version: MEMORY_LANGUAGE_PROGRESS_VERSION,
        completed: [firstQuestion.id, secondQuestion.id],
      }),
    );
    resetMemoryLanguageQuizProgressForTests();
    renderDialog();

    expect(within(dialog()).getByText(`Spread 2 of ${spreadCount}`, { exact: false })).toBeTruthy();
    expect(
      within(dialog()).getByRole('heading', { name: firstChapter.questions[2]!.prompt }),
    ).toBeTruthy();
  });

  it('resumes on the next unanswered spread when saved progress arrives after opening', () => {
    renderDialog();
    act(() => {
      markMemoryLanguageQuizMastered(firstQuestion.id);
      markMemoryLanguageQuizMastered(secondQuestion.id);
    });

    expect(within(dialog()).getByText(`Spread 2 of ${spreadCount}`, { exact: false })).toBeTruthy();
  });

  it('resumes a completed earlier course at the first v2.16 question', () => {
    const questions = MEMORY_LANGUAGE_QUIZ_CHAPTERS.flatMap((chapter) => chapter.questions);
    const firstAdded = questions.findIndex((question) => question.id === 'inference-stale-answer');
    const newQuestionIds = new Set(['beacon-shorter-arrival', 'modifier-sorting']);
    const completed = questions
      .slice(0, firstAdded)
      .filter((question) => !newQuestionIds.has(question.id))
      .map((question) => question.id);
    const firstNew = questions.find((question) => newQuestionIds.has(question.id))!;
    const firstNewSpread = SPREADS_EXPORT.findIndex((spread) =>
      spread.questions.some((question) => question.id === firstNew.id),
    );
    expect(completed).toHaveLength(106);
    window.localStorage.setItem(
      MEMORY_LANGUAGE_QUIZ_PROGRESS_KEY,
      JSON.stringify({
        version: 'v2.2',
        completed,
      }),
    );
    resetMemoryLanguageQuizProgressForTests();
    renderDialog();

    expect(within(dialog()).getByRole('heading', { name: firstNew.prompt })).toBeTruthy();
    expect(
      within(dialog()).getByText(`Spread ${firstNewSpread + 1} of ${spreadCount}`, {
        exact: false,
      }),
    ).toBeTruthy();
    expect(storedProgress().completed).toHaveLength(106);
  });

  it('opens at a requested chapter and jumps chapters from the rail', () => {
    const target = MEMORY_LANGUAGE_QUIZ_CHAPTERS.at(-1)!;
    renderDialog({ initialChapterId: target.id });
    expect(
      within(dialog()).getByRole('heading', { name: target.questions[0]!.prompt }),
    ).toBeTruthy();
    const firstVisual = dialog().querySelector<HTMLElement>('.mlbible-quiz-visual');
    expect(firstVisual?.style.aspectRatio).toBe(
      `${target.questions[0]!.imageWidth} / ${target.questions[0]!.imageHeight}`,
    );

    const rail = within(dialog()).getByRole('navigation', { name: 'Quiz chapters' });
    const second = MEMORY_LANGUAGE_QUIZ_CHAPTERS[1]!;
    fireEvent.click(
      within(rail).getByRole('button', { name: new RegExp(`^${escapeRegExp(second.title)} —`) }),
    );
    expect(
      within(dialog()).getByRole('heading', { name: second.questions[0]!.prompt }),
    ).toBeTruthy();
  });

  it('opens on the spread holding a requested question, ahead of a requested chapter', () => {
    const target = SPREADS_EXPORT.findIndex((spread) =>
      spread.questions.some((question) => question.id === 'beacon-long-arms'),
    );
    expect(target).toBeGreaterThan(0);
    const question = SPREADS_EXPORT[target]!.questions.find(
      (candidate) => candidate.id === 'beacon-long-arms',
    )!;
    renderDialog({
      initialQuestionId: 'beacon-long-arms',
      initialChapterId: MEMORY_LANGUAGE_QUIZ_CHAPTERS.at(-1)!.id,
    });

    expect(
      within(dialog()).getByText(`Spread ${target + 1} of ${spreadCount}`, { exact: false }),
    ).toBeTruthy();
    expect(within(dialog()).getByRole('heading', { name: question.prompt })).toBeTruthy();
  });

  it('falls back to the chapter, then the resume point, for an unknown question', () => {
    const chapter = MEMORY_LANGUAGE_QUIZ_CHAPTERS.at(-1)!;
    renderDialog({ initialQuestionId: 'no-such-question', initialChapterId: chapter.id });
    expect(
      within(dialog()).getByRole('heading', { name: chapter.questions[0]!.prompt }),
    ).toBeTruthy();
    cleanup();

    renderDialog({ initialQuestionId: 'no-such-question' });
    expect(within(dialog()).getByText(`Spread 1 of ${spreadCount}`, { exact: false })).toBeTruthy();
    expect(within(dialog()).getByRole('heading', { name: firstQuestion.prompt })).toBeTruthy();
  });

  it('resumes the completed inference course at the new core-rule chapter', () => {
    const oldChapters = MEMORY_LANGUAGE_QUIZ_CHAPTERS.filter(
      (chapter) => chapter.id !== 'separate-the-signals',
    );
    const completed = oldChapters.flatMap((chapter) => chapter.questions.map(({ id }) => id));
    expect(completed).toHaveLength(128);
    window.localStorage.setItem(
      MEMORY_LANGUAGE_QUIZ_PROGRESS_KEY,
      JSON.stringify({ version: MEMORY_LANGUAGE_PROGRESS_VERSION, completed }),
    );
    resetMemoryLanguageQuizProgressForTests();
    renderDialog();

    expect(within(dialog()).getByRole('heading', { name: 'Separate the signals' })).toBeTruthy();
    expect(
      within(dialog()).getByText(`Spread 65 of ${spreadCount}`, { exact: false }),
    ).toBeTruthy();
    expect(storedProgress().completed).toHaveLength(128);
  });

  it('records a correct answer in the shared passport and readies the page turn', () => {
    renderDialog();

    const first = within(
      screen.getByRole('heading', { name: firstQuestion.prompt }).closest('article')!,
    );
    const correctChoice = firstQuestion.choices.find(
      (choice) => choice.id === firstQuestion.correctChoice,
    )!;
    const wrongChoice = firstQuestion.choices.find(
      (choice) => choice.id !== firstQuestion.correctChoice,
    )!;

    fireEvent.click(
      first.getByRole('button', { name: new RegExp(escapeRegExp(wrongChoice.label)) }),
    );
    expect(first.getByRole('status').textContent).toContain('Look at the binding detail.');
    expect(storedProgress().completed ?? []).toHaveLength(0);

    fireEvent.click(
      first.getByRole('button', { name: new RegExp(escapeRegExp(correctChoice.label)) }),
    );
    expect(first.getByRole('status').textContent).toContain('You read the room.');
    // A miss leaves one option of two, so the click after it is not mastery.
    expect(storedProgress().completed ?? []).not.toContain(firstQuestion.id);
    expect(first.getByRole('status').textContent).toContain('second try');

    const next = screen.getByRole('button', { name: /Next/ });
    expect(next.className).not.toContain('is-ready');

    const second = within(
      screen.getByRole('heading', { name: secondQuestion.prompt }).closest('article')!,
    );
    const secondCorrect = secondQuestion.choices.find(
      (choice) => choice.id === secondQuestion.correctChoice,
    )!;
    fireEvent.click(
      second.getByRole('button', { name: new RegExp(escapeRegExp(secondCorrect.label)) }),
    );
    // A first-try reading is the one the passport keeps.
    expect(storedProgress().completed).toEqual([secondQuestion.id]);
    expect(second.getByRole('status').textContent).not.toContain('second try');
    expect(screen.getByRole('button', { name: /Next/ }).className).toContain('is-ready');
  });

  it("keeps a Free member's mastery in this dialog only, with one quiet save link", () => {
    access.canMark = false;
    access.requireAccount.mockReturnValue(false);
    const { view } = renderDialog();
    expect(screen.queryByRole('button', { name: 'Save your progress with Pro' })).toBeNull();

    const first = within(
      screen.getByRole('heading', { name: firstQuestion.prompt }).closest('article')!,
    );
    const correctChoice = firstQuestion.choices.find(
      (choice) => choice.id === firstQuestion.correctChoice,
    )!;
    fireEvent.click(
      first.getByRole('button', { name: new RegExp(escapeRegExp(correctChoice.label)) }),
    );

    expect(first.getByRole('status').textContent).toContain('You read the room.');
    expect(storedProgress().completed ?? []).toHaveLength(0);
    expect(
      screen
        .getByRole('progressbar', { name: 'Quiz path completion' })
        .getAttribute('aria-valuenow'),
    ).toBe('1');
    expect(access.requireAccount).not.toHaveBeenCalled();

    fireEvent.click(screen.getByRole('button', { name: 'Save your progress with Pro' }));
    expect(access.requireAccount).toHaveBeenCalledTimes(1);
    expect(storedProgress().completed ?? []).toHaveLength(0);

    // Upgrading while the dialog is open saves what was answered.
    access.canMark = true;
    access.accountId = 'signed-in-learner';
    access.needsSignIn = false;
    view.rerender(<MemoryLanguageQuizDialog onClose={vi.fn()} />);
    expect(storedProgress().completed).toContain(firstQuestion.id);
    expect(screen.queryByRole('button', { name: 'Save your progress with Pro' })).toBeNull();
  });

  it('turns spreads with the buttons and the arrow keys', () => {
    renderDialog();

    fireEvent.click(screen.getByRole('button', { name: /Next/ }));
    expect(within(dialog()).getByText(`Spread 2 of ${spreadCount}`, { exact: false })).toBeTruthy();

    fireEvent.click(screen.getByRole('button', { name: /Previous/ }));
    expect(within(dialog()).getByText(`Spread 1 of ${spreadCount}`, { exact: false })).toBeTruthy();
    expect(screen.getByRole('button', { name: /Previous/ }).hasAttribute('disabled')).toBe(true);

    fireEvent.keyDown(document.body, { key: 'ArrowRight' });
    expect(within(dialog()).getByText(`Spread 2 of ${spreadCount}`, { exact: false })).toBeTruthy();
    fireEvent.keyDown(document.body, { key: 'ArrowLeft' });
    expect(within(dialog()).getByText(`Spread 1 of ${spreadCount}`, { exact: false })).toBeTruthy();
  });

  it('turns one spread per press, not per auto-repeat, and still claims the held key', () => {
    renderDialog({ initialQuestionId: firstQuestion.id });
    fireEvent.keyDown(document.body, { key: 'ArrowRight' });
    expect(within(dialog()).getByText(`Spread 2 of ${spreadCount}`, { exact: false })).toBeTruthy();

    const held = fireEvent.keyDown(document.body, {
      key: 'ArrowRight',
      repeat: true,
      cancelable: true,
    });
    expect(held).toBe(false);
    expect(within(dialog()).getByText(`Spread 2 of ${spreadCount}`, { exact: false })).toBeTruthy();
  });

  it('leaves the arrows to a sheet stacked above it while that sheet holds focus', () => {
    renderDialog();
    const sheet = document.createElement('div');
    sheet.setAttribute('role', 'dialog');
    sheet.setAttribute('aria-modal', 'true');
    const button = document.createElement('button');
    sheet.append(button);
    document.body.append(sheet);
    button.focus();

    fireEvent.keyDown(button, { key: 'ArrowRight' });
    expect(
      within(screen.getByTestId('memory-language-quiz-dialog')).getByText(
        `Spread 1 of ${spreadCount}`,
        { exact: false },
      ),
    ).toBeTruthy();
    sheet.remove();
  });

  it('moves focus to the new question when paging replaces a focused answer', () => {
    renderDialog();
    const choice = dialog().querySelector<HTMLButtonElement>('.mlbible-choice')!;
    choice.focus();
    fireEvent.keyDown(choice, { key: 'ArrowRight' });
    expect(document.activeElement).toBe(dialog().querySelector('.mlbible-answer-panel h4'));

    const next = screen.getByRole('button', { name: /Next/ });
    next.focus();
    fireEvent.click(next);
    expect(document.activeElement).toBe(next);
  });

  it('keeps focus inside the dialog when the final spread and finale replace each other', () => {
    renderDialog();
    const target = MEMORY_LANGUAGE_QUIZ_CHAPTERS.at(-1)!;
    fireEvent.click(
      screen.getByRole('button', { name: new RegExp(`^${escapeRegExp(target.title)} —`) }),
    );
    for (let page = 1; page < target.questions.length / 2; page += 1) {
      fireEvent.click(screen.getByRole('button', { name: /Next/ }));
    }
    const hint = dialog().querySelector<HTMLButtonElement>('.mlbible-hint-button')!;
    hint.focus();
    fireEvent.keyDown(hint, { key: 'ArrowRight' });
    expect(document.activeElement).toBe(dialog().querySelector('.mlqd-finale h3'));

    const resume = screen.getByRole('button', { name: /Continue decoding/ });
    resume.focus();
    fireEvent.click(resume);
    expect(document.activeElement).toBe(dialog().querySelector('.mlbible-answer-panel h4'));
  });

  it('moves focus into the page when Finish or Previous disables the pressed button', () => {
    renderDialog();
    const next = screen.getByRole('button', { name: /Next/ });
    next.focus();
    fireEvent.click(next);
    const previous = screen.getByRole('button', { name: /Previous/ });
    previous.focus();
    fireEvent.click(previous);
    expect(previous.hasAttribute('disabled')).toBe(true);
    expect(document.activeElement).toBe(dialog().querySelector('.mlbible-answer-panel h4'));

    const target = MEMORY_LANGUAGE_QUIZ_CHAPTERS.at(-1)!;
    fireEvent.click(
      screen.getByRole('button', { name: new RegExp(`^${escapeRegExp(target.title)} —`) }),
    );
    for (let page = 1; page < target.questions.length / 2; page += 1) {
      fireEvent.click(screen.getByRole('button', { name: /Next/ }));
    }
    const finish = screen.getByRole('button', { name: /Finish/ });
    finish.focus();
    fireEvent.click(finish);
    expect(document.activeElement).toBe(dialog().querySelector('.mlqd-finale h3'));
  });

  it('offers a hide-today action only when the host asks for one', () => {
    const onHideToday = vi.fn();
    const { onClose } = renderDialog({ onHideToday });

    fireEvent.click(screen.getByRole('button', { name: "Don't show the dialog today" }));
    expect(onHideToday).toHaveBeenCalledTimes(1);
    // The host owns the close — a click here must not also fire onClose or
    // the room would dismiss the quiz twice.
    expect(onClose).not.toHaveBeenCalled();
  });

  it('keeps hide-today off when the host did not ask', () => {
    renderDialog();
    expect(screen.queryByRole('button', { name: "Don't show the dialog today" })).toBeNull();
  });

  it('docks at the corner when minimized, then expands or closes from there', () => {
    const { onClose } = renderDialog();
    const openDialog = dialog();
    expect(document.body.style.overflow).toBe('hidden');

    fireEvent.click(screen.getByRole('button', { name: 'Minimize the quiz' }));
    expect(document.body.style.overflow).toBe('');
    expect(screen.queryByRole('dialog')).toBeNull();
    expect(screen.getByRole('dialog', { hidden: true })).toBe(openDialog);
    expect(openDialog.textContent).toContain(firstQuestion.prompt);
    expect(document.activeElement).toBe(screen.getByRole('button', { name: /^Expand\./ }));

    const dock = screen.getByTestId('memory-language-quiz-dock');
    expect(dock.textContent).toContain('City Decoder');
    expect(dock.textContent).toContain(firstChapter.title);
    expect(dock.textContent).toContain(`Chapter 1 · Spread 1 of ${spreadCount}`);
    expect(dock.textContent).toContain(`0/${MEMORY_LANGUAGE_QUIZ_QUESTION_COUNT}`);

    fireEvent.keyDown(document, { key: 'Escape' });
    fireEvent.keyDown(document, { key: 'ArrowRight' });
    expect(onClose).not.toHaveBeenCalled();
    expect(screen.queryByRole('dialog')).toBeNull();

    fireEvent.keyDown(screen.getByRole('button', { name: /^Expand\./ }), { key: 'Escape' });
    expect(screen.getByRole('dialog')).toBe(openDialog);
    expect(document.body.style.overflow).toBe('hidden');
    expect(document.activeElement).toBe(openDialog.querySelector('.mlbible-answer-panel h4'));
    expect(within(dialog()).getByText(`Spread 1 of ${spreadCount}`, { exact: false })).toBeTruthy();

    fireEvent.click(screen.getByRole('button', { name: 'Minimize the quiz' }));
    expect(document.body.style.overflow).toBe('');
    fireEvent.click(screen.getByRole('button', { name: 'Close the quiz' }));
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('closes on Escape and on a scrim press, never on a panel press', () => {
    const { onClose } = renderDialog();

    fireEvent.pointerDown(dialog());
    expect(onClose).not.toHaveBeenCalled();

    fireEvent.pointerDown(screen.getByTestId('memory-language-quiz-dialog'));
    expect(onClose).toHaveBeenCalledTimes(1);

    fireEvent.keyDown(document, { key: 'Escape' });
    expect(onClose).toHaveBeenCalledTimes(2);
  });

  it('ends the path on a finale panel with the host action and a way back in', () => {
    const last = MEMORY_LANGUAGE_QUIZ_CHAPTERS.at(-1)!;
    const onAction = vi.fn();
    const { onClose } = renderDialog({
      initialChapterId: last.id,
      finale: { label: 'Open the full cipher', onAction },
    });

    const lastChapterSpreads = Math.ceil(last.questions.length / 2);
    for (let turn = 0; turn < lastChapterSpreads; turn += 1) {
      fireEvent.click(
        screen.getByRole('button', { name: turn === lastChapterSpreads - 1 ? /Finish/ : /Next/ }),
      );
    }

    const finale = screen.getByTestId('memory-language-quiz-finale');
    expect(finale.textContent).toContain(`of ${MEMORY_LANGUAGE_QUIZ_QUESTION_COUNT} clues`);
    fireEvent.click(within(finale).getByRole('button', { name: 'Open the full cipher' }));
    expect(onAction).toHaveBeenCalledTimes(1);

    fireEvent.click(within(finale).getByRole('button', { name: 'Continue decoding' }));
    expect(within(dialog()).getByText(`Spread 1 of ${spreadCount}`, { exact: false })).toBeTruthy();
    expect(onClose).not.toHaveBeenCalled();
  });

  it('resets spread and short-viewport dialog scroll to the top on spread navigation while preserving scroll across minimize', () => {
    renderDialog();
    const panel = dialog();

    // Move to spread 2 (quizzes 3 and 4) and answer both like a learner reading feedback.
    fireEvent.click(screen.getByRole('button', { name: /Next/ }));
    expect(within(panel).getByText(`Spread 2 of ${spreadCount}`, { exact: false })).toBeTruthy();

    for (const question of SPREADS_EXPORT[1]!.questions) {
      const card = within(
        screen.getByRole('heading', { name: question.prompt }).closest('article')!,
      );
      const correct = question.choices.find((choice) => choice.id === question.correctChoice)!;
      fireEvent.click(card.getByRole('button', { name: new RegExp(escapeRegExp(correct.label)) }));
    }

    const spread = panel.querySelector<HTMLElement>('.mlqd-spread')!;
    // Simulate scrolling both `.mlqd-spread` and `.mlqd` (short-viewport `@media (max-height: 620px)` scroller).
    spread.scrollTop = 260;
    panel.scrollTop = 84;

    // Next to spread 3 (chapter 2) resets both scroll containers so visual clues and quiz badges stay uncropped.
    fireEvent.click(screen.getByRole('button', { name: /Next/ }));
    expect(within(panel).getByText(`Spread 3 of ${spreadCount}`, { exact: false })).toBeTruthy();
    expect(spread.scrollTop).toBe(0);
    expect(panel.scrollTop).toBe(0);

    // Previous, scroll down, Next again resets both scroll containers each turn.
    spread.scrollTop = 190;
    panel.scrollTop = 48;
    fireEvent.click(screen.getByRole('button', { name: /Previous/ }));
    expect(within(panel).getByText(`Spread 2 of ${spreadCount}`, { exact: false })).toBeTruthy();
    expect(spread.scrollTop).toBe(0);
    expect(panel.scrollTop).toBe(0);

    spread.scrollTop = 240;
    panel.scrollTop = 64;
    fireEvent.click(screen.getByRole('button', { name: /Next/ }));
    expect(within(panel).getByText(`Spread 3 of ${spreadCount}`, { exact: false })).toBeTruthy();
    expect(spread.scrollTop).toBe(0);
    expect(panel.scrollTop).toBe(0);

    // Chapter rail jump and arrow keys also reset scroll.
    spread.scrollTop = 180;
    panel.scrollTop = 40;
    fireEvent.keyDown(document.body, { key: 'ArrowLeft' });
    expect(spread.scrollTop).toBe(0);
    expect(panel.scrollTop).toBe(0);

    spread.scrollTop = 210;
    panel.scrollTop = 55;
    const rail = within(panel).getByRole('navigation', { name: 'Quiz chapters' });
    const thirdChapter = MEMORY_LANGUAGE_QUIZ_CHAPTERS[2]!;
    fireEvent.click(
      within(rail).getByRole('button', {
        name: new RegExp(`^${escapeRegExp(thirdChapter.title)} —`),
      }),
    );
    expect(spread.scrollTop).toBe(0);
    expect(panel.scrollTop).toBe(0);

    // Minimizing and expanding on the same spread preserves scroll position.
    spread.scrollTop = 145;
    panel.scrollTop = 32;
    fireEvent.click(screen.getByRole('button', { name: 'Minimize the quiz' }));
    fireEvent.click(screen.getByRole('button', { name: /^Expand\./ }));
    expect(spread.scrollTop).toBe(145);
    expect(panel.scrollTop).toBe(32);
  });
});
