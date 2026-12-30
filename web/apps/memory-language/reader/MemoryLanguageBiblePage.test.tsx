/**
 * @vitest-environment happy-dom
 */
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { act, fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import { MEMORY_LANGUAGE_PROMISE } from '@/lib/seo/site';
import {
  MEMORY_LANGUAGE_PROGRESS_STORAGE_KEY,
  MEMORY_LANGUAGE_PROGRESS_VERSION,
} from '@/store/persistence/memoryLanguageGuestProgress';
import { MemoryLanguageBiblePage } from './MemoryLanguageBiblePage';
import { MEMORY_LANGUAGE_HUB_H1 } from '@/lib/memory/memoryLanguageSeo';
import {
  MEMORY_LANGUAGE_QUIZ_CHAPTERS,
  MEMORY_LANGUAGE_QUIZ_QUESTION_COUNT,
} from './memoryLanguageQuizData';

const paint = vi.hoisted(() => ({ settled: undefined as (() => void) | undefined }));
vi.mock('@/lib/runtime/afterRoutePaint', () => ({
  afterRoutePaint: (task: () => void) => {
    const previous = paint.settled;
    paint.settled = () => {
      previous?.();
      task();
    };
    return () => {};
  },
}));

const progressKey = MEMORY_LANGUAGE_PROGRESS_STORAGE_KEY;
const COUNT = MEMORY_LANGUAGE_QUIZ_QUESTION_COUNT;
const firstQuestion = MEMORY_LANGUAGE_QUIZ_CHAPTERS[0]!.questions[0]!;

function renderPage() {
  return render(<MemoryLanguageBiblePage />);
}

function escapeRegExp(text: string) {
  return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function storedProgress() {
  return JSON.parse(window.localStorage.getItem(progressKey) ?? '{}') as {
    completed?: string[];
  };
}

async function findQuizDialog() {
  const scrim = await screen.findByTestId('memory-language-quiz-dialog');
  return within(scrim.querySelector('[role="dialog"]') as HTMLElement);
}

beforeEach(() => {
  history.replaceState(null, '', '/learn/memory-language');
  window.localStorage.clear();
  vi.clearAllMocks();
  paint.settled = undefined;
});

describe('MemoryLanguageBiblePage', () => {
  it('keeps authoring downloads and rule views off the public page', () => {
    renderPage();
    expect(screen.queryByRole('link', { name: /Download the book/i })).toBeNull();
    expect(screen.queryByText(/Complete source/i)).toBeNull();
    expect(screen.queryByText(/The rules added for version 2/i)).toBeNull();
    expect(screen.queryByRole('tab')).toBeNull();
  });

  it('focuses a direct cast link and filters characters by name and room', () => {
    history.replaceState(null, '', '/learn/memory#cast');
    renderPage();
    expect(document.activeElement).toBe(
      screen.getByRole('heading', { name: 'Familiar faces in every room.' }),
    );
    const search = screen.getByRole('searchbox', { name: 'Find a character' });
    fireEvent.change(search, { target: { value: 'Destiny' } });
    const cast = within(screen.getByRole('list', { name: 'BigO City characters' }));
    expect(cast.getAllByRole('listitem')).toHaveLength(1);
    fireEvent.click(screen.getByRole('button', { name: 'Reset cast filters' }));
    fireEvent.click(screen.getByRole('button', { name: 'With rooms' }));
    expect(cast.getAllByRole('listitem').every((item) => item.querySelector('details'))).toBe(true);
  });

  it('shows the established cast and readable character details without authoring rules', () => {
    renderPage();
    const cast = within(screen.getByRole('list', { name: 'BigO City characters' }));
    expect(cast.getAllByRole('listitem')).toHaveLength(15);
    expect(cast.getByRole('heading', { name: 'H' })).toBeTruthy();
    expect(cast.getByRole('heading', { name: 'Lumen' })).toBeTruthy();
    expect(cast.getByRole('heading', { name: 'Destiny' })).toBeTruthy();
    expect(cast.getByText(/two short charcoal horns/i)).toBeTruthy();
    expect(cast.queryByText(/invariant rule|code mapping|authoring limits/i)).toBeNull();
  });

  it('serves every featured problem painting through the published catalog', () => {
    renderPage();
    const pillars = screen.getByTestId('memory-language-code-pillars');
    const paintings = pillars.querySelectorAll<HTMLImageElement>(
      '.mlbible-pillars__media img, .mlbible-pillars__example > img',
    );
    expect(paintings).toHaveLength(6);
    for (const painting of paintings) {
      expect(painting.getAttribute('src')).toMatch(
        /^\/(?:assets\/memory-language\/cipher\/|catalog\/(?:memory-room-previews|memory-scenes\/problems)\/)/,
      );
      expect(painting.getAttribute('src')).not.toContain('/assets/memory-scene-previews/');
    }
    expect([...paintings].filter((painting) => painting.src.includes('/catalog/'))).toHaveLength(4);
  });

  it('opens with the advertised city pitch, not a catalog title', () => {
    renderPage();
    expect(screen.getByRole('heading', { level: 1 }).textContent).toBe(MEMORY_LANGUAGE_HUB_H1);
    expect(screen.getByText(MEMORY_LANGUAGE_PROMISE)).toBeTruthy();
  });

  it('demotes the hero heading to h2 when embedded inside MemoryHubPage', () => {
    render(<MemoryLanguageBiblePage embedded />);
    expect(screen.queryByRole('heading', { level: 1 })).toBeNull();
    expect(
      screen
        .getAllByRole('heading', { level: 2 })
        .some((h) => h.textContent === MEMORY_LANGUAGE_HUB_H1),
    ).toBe(true);
  });

  it('opens with the BFS scene and the backtracking demo side by side', () => {
    renderPage();

    const rail = document.querySelector('.mlbible-hero-rail');
    expect(rail).toBeTruthy();
    const cells = rail!.children;
    expect(cells).toHaveLength(2);
    // First cell: the Gigabyte BFS still, eager because it is the hero's LCP.
    expect(cells[0]!.classList.contains('mlbible-hero-scene')).toBe(true);
    const gigabyte = within(cells[0] as HTMLElement).getByRole('img', {
      name: /^Gigabyte landing/,
    });
    expect(gigabyte.getAttribute('src')).toContain(
      'memory-language/quiz/gigabyte-ripples-768.webp',
    );
    expect(gigabyte.getAttribute('srcset')).toContain('gigabyte-ripples-512.webp 512w');
    expect(gigabyte.getAttribute('srcset')).toContain('gigabyte-ripples-1200.webp 1200w');
    expect(gigabyte.getAttribute('srcset')).toContain('gigabyte-ripples.webp 1672w');
    expect(gigabyte.getAttribute('sizes')).toContain('410px');
    expect(gigabyte.getAttribute('loading')).toBe('eager');
    expect(cells[0]!.querySelector('[data-content-mark]')).toBeTruthy();

    // Second cell: the labyrinth clip, asked the same way.
    const demo = cells[1] as HTMLElement;
    expect(demo.classList.contains('mlbible-demo')).toBe(true);
    expect(demo.querySelector('video')).toBeNull();
    const poster = within(demo).getByRole('img', { name: /^Quest explores a digital labyrinth/ });
    expect(poster.getAttribute('src')).toContain('landing/hero-backtracking-quest.webp');

    // Both cells ask rather than tell: no code, and no caption naming the
    // pattern above the frame.
    expect(demo.textContent).not.toContain('Backtracking');
    const asked = [cells[0]!, cells[1]!].map(
      (cell) => cell.querySelector('.mlbible-scene-question strong')?.textContent,
    );
    expect(asked).toEqual(['What do the expanding rings mean?', 'What is he doing?']);
    expect(rail!.querySelector('pre')).toBeNull();
  });

  it('loads the decorative video only once the page settled and while the hero is visible', () => {
    let notify: ((visible: boolean) => void) | undefined;
    const callbacks: IntersectionObserverCallback[] = [];
    const disconnect = vi.fn();
    const hidden = vi.spyOn(document, 'hidden', 'get').mockReturnValue(false);
    class Observer {
      constructor(callback: IntersectionObserverCallback) {
        callbacks.push(callback);
        notify = (visible) => {
          for (const cb of callbacks) {
            cb(
              [
                {
                  isIntersecting: visible,
                  intersectionRatio: visible ? 1 : 0,
                } as IntersectionObserverEntry,
              ],
              this as unknown as IntersectionObserver,
            );
          }
        };
      }
      observe() {}
      disconnect = disconnect;
    }
    vi.stubGlobal('IntersectionObserver', Observer);
    try {
      const view = renderPage();
      const demo = document.querySelector('.mlbible-demo') as HTMLElement;
      expect(demo.querySelector('video')).toBeNull();

      act(() => notify?.(true));
      expect(document.querySelector('video')).toBeNull();

      act(() => paint.settled?.());
      const gigabyteClip = document.querySelector('.mlbible-hero-scene video');
      expect(gigabyteClip?.getAttribute('src')).toContain('memory-language/hero/gigabyte-jump.mp4');
      expect(
        gigabyteClip?.hasAttribute('muted') || (gigabyteClip as HTMLVideoElement | null)?.muted,
      ).toBeTruthy();
      expect(gigabyteClip?.hasAttribute('controls')).toBe(false);
      const clip = demo.querySelector('video');
      expect(clip?.getAttribute('src')).toContain('landing/hero-backtracking-quest.mp4');
      expect(clip?.getAttribute('poster')).toContain('landing/hero-backtracking-quest.webp');
      expect(clip?.hasAttribute('muted') || clip?.muted).toBeTruthy();
      expect(clip?.hasAttribute('controls')).toBe(false);

      act(() => {
        hidden.mockReturnValue(true);
        fireEvent(document, new Event('visibilitychange'));
      });
      expect(demo.querySelector('video')).toBeNull();

      act(() => {
        hidden.mockReturnValue(false);
        fireEvent(document, new Event('visibilitychange'));
      });
      expect(demo.querySelector('video')).toBeTruthy();

      act(() => notify?.(false));
      expect(demo.querySelector('video')).toBeNull();
      expect(demo.querySelector('img')?.getAttribute('src')).toContain(
        'hero-backtracking-quest.webp',
      );
      expect(document.querySelector('.mlbible-hero-scene video')).toBeNull();
      expect(document.querySelector('.mlbible-hero-scene img')?.getAttribute('src')).toContain(
        'gigabyte-ripples-768.webp',
      );
      view.unmount();
      expect(disconnect).toHaveBeenCalledTimes(2);
    } finally {
      hidden.mockRestore();
      vi.unstubAllGlobals();
    }
  });

  it('swaps the backtracking clip for its poster under reduced motion', () => {
    const original = window.matchMedia;
    window.matchMedia = ((query: string) =>
      ({
        matches: query.includes('prefers-reduced-motion'),
        media: query,
        onchange: null,
        addEventListener: () => {},
        removeEventListener: () => {},
        dispatchEvent: () => false,
      }) as unknown as MediaQueryList) as typeof window.matchMedia;
    try {
      renderPage();
      const demo = document.querySelector('.mlbible-demo') as HTMLElement;
      expect(demo.querySelector('video')).toBeNull();
      const poster = within(demo).getByRole('img', { name: /^Quest explores a digital labyrinth/ });
      expect(poster.getAttribute('src')).toContain('landing/hero-backtracking-quest.webp');
    } finally {
      window.matchMedia = original;
    }
  });

  it('fronts the quiz path with one launcher card per chapter, nothing locked', () => {
    renderPage();

    const path = screen.getByTestId('memory-language-quiz');
    // The quizzes themselves play in the dialog — the page renders launchers,
    // not a hundred cards.
    expect(path.querySelectorAll('article.mlbible-quiz-card')).toHaveLength(0);
    const launcher = within(path).getByRole('navigation', { name: 'Open a quiz chapter' });
    const cards = launcher.querySelectorAll('.mlquiz-launch-card');
    expect(cards).toHaveLength(MEMORY_LANGUAGE_QUIZ_CHAPTERS.length);
    for (const chapter of MEMORY_LANGUAGE_QUIZ_CHAPTERS) {
      expect(within(launcher).getByText(chapter.title)).toBeTruthy();
      expect(
        within(launcher).getByRole('link', { name: `Read chapter ${chapter.title}` }),
      ).toBeTruthy();
      expect(
        within(launcher)
          .getByRole('button', { name: `Practice ${chapter.title}` })
          .getAttribute('aria-haspopup'),
      ).toBe('dialog');
    }
    expect(path.querySelectorAll('button:disabled')).toHaveLength(0);

    expect(screen.getByLabelText('Memory language coverage').textContent).toContain(
      `${COUNT} picture quizzes · two to a spread`,
    );
    expect(screen.queryByRole('tab')).toBeNull();
    expect(
      screen
        .getByRole('progressbar', { name: 'Quiz path completion' })
        .getAttribute('aria-valuenow'),
    ).toBe('0');
  });

  it('filters chapters while keeping practice and reading as separate actions', () => {
    renderPage();
    fireEvent.change(screen.getByRole('searchbox', { name: 'Find a chapter' }), {
      target: { value: 'memoization' },
    });
    const path = screen.getByTestId('memory-language-quiz');
    expect(path.querySelectorAll('.mlquiz-launch-card')).toHaveLength(1);
    expect(
      within(path)
        .getByRole('link', { name: /Read chapter/ })
        .getAttribute('href'),
    ).toBe('/learn/memory/grammar/keepers-and-first-signs');
    fireEvent.change(screen.getByRole('searchbox', { name: 'Find a chapter' }), {
      target: { value: 'no such chapter' },
    });
    expect(within(path).getByText(/No chapters match/)).toBeTruthy();
    fireEvent.click(within(path).getByRole('button', { name: 'Clear filters' }));
    expect(document.activeElement?.id).toBe('mlquiz-chapter-search');
    expect(path.querySelectorAll('.mlquiz-launch-card')).toHaveLength(
      MEMORY_LANGUAGE_QUIZ_CHAPTERS.length,
    );
  });

  it('orders the filtered chapters and practices the first unfinished one', () => {
    renderPage();
    const sort = screen.getByRole<HTMLSelectElement>('combobox', { name: 'Sort chapters' });
    fireEvent.change(sort, { target: { value: 'title' } });
    const launcher = screen.getByRole('navigation', { name: 'Open a quiz chapter' });
    const first = within(launcher).getAllByRole('button')[0]!;
    const name = first.getAttribute('aria-label')!;
    const search = screen.getByRole('searchbox', { name: 'Find a chapter' });
    fireEvent.change(search, { target: { value: name.replace('Practice ', '') } });
    const path = within(screen.getByTestId('memory-language-quiz'));
    const next = path.getByRole('button', { name: name.replace('Practice ', 'Start ') });
    fireEvent.click(next);
    expect(location.search).toContain('quiz=decoder');
  });

  it('returns focus to the route when progress removes the launching card from the active filter', async () => {
    renderPage();
    const path = screen.getByTestId('memory-language-quiz');
    fireEvent.click(within(path).getByRole('button', { name: /^To try/ }));
    const opener = within(path).getByRole('button', {
      name: `Practice ${MEMORY_LANGUAGE_QUIZ_CHAPTERS[0]!.title}`,
    });
    opener.focus();
    fireEvent.click(opener);
    const dialog = await findQuizDialog();
    const correct = firstQuestion.choices.find(
      (option) => option.id === firstQuestion.correctChoice,
    )!;
    const question = within(
      dialog.getByRole('heading', { name: firstQuestion.prompt }).closest('article')!,
    );
    fireEvent.click(
      question.getByRole('button', { name: new RegExp(escapeRegExp(correct.label)) }),
    );
    await waitFor(() => expect(opener.isConnected).toBe(false));
    fireEvent.click(dialog.getByRole('button', { name: 'Close the quiz' }));
    await waitFor(() =>
      expect(document.activeElement).toBe(within(path).getByRole('heading', { level: 2 })),
    );
  });

  it('opens the quiz dialog from the hero and counts its answers on the passport', async () => {
    renderPage();

    fireEvent.click(screen.getByRole('button', { name: /Start the first quiz/i }));
    const dialog = await findQuizDialog();
    expect(dialog.getByRole('heading', { name: firstQuestion.prompt })).toBeTruthy();

    const correct = firstQuestion.choices.find(
      (choice) => choice.id === firstQuestion.correctChoice,
    )!;
    const card = within(
      dialog.getByRole('heading', { name: firstQuestion.prompt }).closest('article')!,
    );
    fireEvent.click(card.getByRole('button', { name: new RegExp(escapeRegExp(correct.label)) }));

    // The dialog's store write moves the page passport behind it.
    await waitFor(() =>
      expect(
        screen
          .getAllByRole('progressbar', { name: 'Quiz path completion' })[0]
          ?.getAttribute('aria-valuenow'),
      ).toBe('1'),
    );
    expect(storedProgress().completed).toContain(firstQuestion.id);

    fireEvent.click(dialog.getByRole('button', { name: 'Close the quiz' }));
    await waitFor(() => expect(screen.queryByTestId('memory-language-quiz-dialog')).toBeNull());
    expect(
      screen
        .getByRole('progressbar', { name: 'Quiz path completion' })
        .getAttribute('aria-valuenow'),
    ).toBe('1');
  });

  it('opens the code and picture guide beside the first quiz and restores it from the URL', async () => {
    const view = renderPage();
    fireEvent.click(screen.getByRole('button', { name: 'Code ↔ picture guide' }));
    let dialog = await screen.findByRole('dialog', { name: 'Code ↔ picture guide' });
    expect(dialog.querySelectorAll('.mlcg-card')).toHaveLength(2);
    expect(new URLSearchParams(location.search).get('quiz')).toBe('code-guide');

    view.unmount();
    renderPage();
    dialog = await screen.findByRole('dialog', { name: 'Code ↔ picture guide' });
    expect(dialog.querySelector('[data-guide-entry="array"]')).toBeTruthy();

    fireEvent.click(within(dialog).getByRole('button', { name: 'Close the code guide' }));
    await waitFor(() =>
      expect(screen.queryByRole('dialog', { name: 'Code ↔ picture guide' })).toBeNull(),
    );
    expect(location.search).toBe('');
  });

  it('opens the dialog at the chapter its launcher card names', async () => {
    const target = MEMORY_LANGUAGE_QUIZ_CHAPTERS.at(-1)!;
    renderPage();

    const launcher = screen.getByRole('navigation', { name: 'Open a quiz chapter' });
    fireEvent.click(within(launcher).getByText(target.title).closest('button')!);

    const dialog = await findQuizDialog();
    expect(dialog.getByRole('heading', { name: target.questions[0]!.prompt })).toBeTruthy();
  });

  it('keeps the open chapter quiz in the URL so a refresh reopens it', async () => {
    const target = MEMORY_LANGUAGE_QUIZ_CHAPTERS.at(-1)!;
    const view = renderPage();
    const launcher = screen.getByRole('navigation', { name: 'Open a quiz chapter' });
    fireEvent.click(within(launcher).getByText(target.title).closest('button')!);
    await findQuizDialog();
    expect(new URLSearchParams(location.search).get('quiz')).toBe(`decoder:${target.id}`);

    view.unmount();
    renderPage();
    const dialog = await findQuizDialog();
    expect(dialog.getByRole('heading', { name: target.questions[0]!.prompt })).toBeTruthy();

    fireEvent.click(dialog.getByRole('button', { name: 'Close the quiz' }));
    await waitFor(() => expect(screen.queryByTestId('memory-language-quiz-dialog')).toBeNull());
    expect(location.search).toBe('');
  });

  it('resumes past mastered spreads and ignores forged progress ids', async () => {
    const answered = MEMORY_LANGUAGE_QUIZ_CHAPTERS[0]!.questions.slice(0, 2);
    window.localStorage.setItem(
      progressKey,
      JSON.stringify({
        version: MEMORY_LANGUAGE_PROGRESS_VERSION,
        completed: [...answered.map((question) => question.id), 'not-a-real-clue'],
      }),
    );
    renderPage();

    // The forged id never counts.
    expect(
      screen
        .getByRole('progressbar', { name: 'Quiz path completion' })
        .getAttribute('aria-valuenow'),
    ).toBe('2');

    fireEvent.click(screen.getByRole('button', { name: /Continue decoding/i }));
    const dialog = await findQuizDialog();
    const nextQuestion = MEMORY_LANGUAGE_QUIZ_CHAPTERS[0]!.questions[2]!;
    expect(dialog.getByRole('heading', { name: nextQuestion.prompt })).toBeTruthy();
  });

  it('shows each chapter card score from the stored passport', () => {
    const firstChapter = MEMORY_LANGUAGE_QUIZ_CHAPTERS[0]!;
    window.localStorage.setItem(
      progressKey,
      JSON.stringify({
        version: MEMORY_LANGUAGE_PROGRESS_VERSION,
        completed: firstChapter.questions.map((question) => question.id),
      }),
    );
    renderPage();

    const launcher = screen.getByRole('navigation', { name: 'Open a quiz chapter' });
    const cards = [...launcher.querySelectorAll('.mlquiz-launch-card')];
    expect(cards[0]!.textContent).toContain(
      `${firstChapter.questions.length}/${firstChapter.questions.length}`,
    );
    expect(cards[0]!.className).toContain('is-mastered');
    const filters = within(screen.getByRole('group', { name: 'Chapter progress' }));
    fireEvent.click(filters.getByRole('button', { name: 'Mastered 1' }));
    expect(launcher.querySelectorAll('.mlquiz-launch-card')).toHaveLength(1);
    expect(within(launcher).getByText(firstChapter.title)).toBeTruthy();
    fireEvent.click(filters.getByRole('button', { name: 'In progress 0' }));
    expect(launcher.querySelectorAll('.mlquiz-launch-card')).toHaveLength(0);
    fireEvent.click(filters.getByRole('button', { name: /^To try/ }));
    expect(within(launcher).queryByText(firstChapter.title)).toBeNull();
    expect(launcher.querySelectorAll('.mlquiz-launch-card')).toHaveLength(
      MEMORY_LANGUAGE_QUIZ_CHAPTERS.length - 1,
    );
    expect(launcher.querySelector('.mlquiz-launch-card')?.textContent).toContain(
      `0/${MEMORY_LANGUAGE_QUIZ_CHAPTERS[1]!.questions.length}`,
    );
  });

  it('illustrates the three code pillars and embedded scene inferences instead of the original cover story', async () => {
    renderPage();
    const pillarsSection = screen.getByTestId('memory-language-code-pillars');
    const pillarsList = within(pillarsSection).getByRole('list', {
      name: 'The three code pillars',
    });
    expect(within(pillarsList).getAllByRole('listitem')).toHaveLength(3);
    expect(within(pillarsList).getByRole('heading', { name: 'Major data structure' })).toBeTruthy();
    expect(
      within(pillarsList).getByRole('heading', { name: 'Core implementation idea' }),
    ).toBeTruthy();
    expect(
      within(pillarsList).getByRole('heading', { name: 'Boundary guard & return' }),
    ).toBeTruthy();

    const examplesList = within(pillarsSection).getByRole('list', {
      name: 'Embedded inference examples',
    });
    expect(within(examplesList).getAllByRole('listitem')).toHaveLength(3);
    expect(within(examplesList).getByRole('heading', { name: 'Two Sum (Unsorted)' })).toBeTruthy();
    expect(within(examplesList).getByRole('heading', { name: 'Two Sum II (Sorted)' })).toBeTruthy();
    expect(
      within(examplesList).getByRole('heading', { name: 'Max Sum Subarray of Size K' }),
    ).toBeTruthy();

    fireEvent.click(
      within(pillarsSection).getByRole('button', {
        name: /Browse all 74 code ↔ picture mappings/i,
      }),
    );
    expect(await screen.findByRole('dialog', { name: 'Code ↔ picture guide' })).toBeTruthy();
  });

  it('jumps to clues, reveals hints independently and opens only one quiz in the chapter drawer', async () => {
    render(<MemoryLanguageBiblePage activeChapterId={MEMORY_LANGUAGE_QUIZ_CHAPTERS[0]!.id} />);
    const drawer = within(
      await screen.findByRole('dialog', { name: MEMORY_LANGUAGE_QUIZ_CHAPTERS[0]!.title }),
    );
    const jump = await drawer.findByRole('combobox', { name: 'Jump to clue' });
    fireEvent.change(jump, { target: { value: '0' } });
    expect(document.activeElement).toBe(drawer.getAllByRole('figure')[0]);
    fireEvent.click(drawer.getByRole('button', { name: 'Hide all hints' }));
    expect(drawer.queryByText(firstQuestion.hint)).toBeNull();
    fireEvent.click(drawer.getByRole('button', { name: 'Show hint for clue 1' }));
    expect(drawer.getByText(firstQuestion.hint)).toBeTruthy();
    fireEvent.click(drawer.getByRole('button', { name: /Start this chapter/ }));
    await screen.findByTestId('memory-language-quiz-dialog');
    expect(screen.getAllByTestId('memory-language-quiz-dialog')).toHaveLength(1);
  });

  it('says so when a chapter link names no chapter, instead of loading forever', async () => {
    const onCloseChapter = vi.fn();
    render(
      <MemoryLanguageBiblePage
        activeChapterId="no-such-chapter"
        onOpenChapter={vi.fn()}
        onCloseChapter={onCloseChapter}
      />,
    );
    const drawer = within(await screen.findByRole('dialog', { name: 'Memory language chapter' }));
    expect(drawer.getByRole('heading', { name: 'Chapter not found' })).toBeTruthy();
    expect(drawer.queryByLabelText('Loading chapter')).toBeNull();
    fireEvent.click(drawer.getByRole('button', { name: 'Browse all chapters' }));
    expect(onCloseChapter).toHaveBeenCalledTimes(1);
  });

  it('does not introduce a nested main landmark', () => {
    const { container } = renderPage();
    expect(container.querySelector('main')).toBeNull();
  });
});
