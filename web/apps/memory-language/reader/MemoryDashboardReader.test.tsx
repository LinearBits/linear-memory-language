// @vitest-environment happy-dom
import { fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { MemoryLanguageBiblePage } from './MemoryLanguageBiblePage';
import { APPLIANCES } from '@/lib/memory/memoryDioramaCatalog';

const canvas = <nav aria-label="Study map" />;
beforeEach(() => {
  history.replaceState(null, '', '/learn/memory');
  window.localStorage.clear();
});

describe('Memory dashboard reader', () => {
  it('opens each illustrated clue at its authored quiz and records answers in the passport', async () => {
    render(<MemoryLanguageBiblePage embedded canvas={canvas} />);
    expect(screen.getByRole('navigation', { name: 'Study map' })).toBeTruthy();
    expect(screen.queryByTestId('palace-wings-atlas')).toBeNull();
    expect(screen.queryByTestId('memory-language-quiz')).toBeNull();

    fireEvent.click(screen.getByRole('button', { name: 'Open the expanding rings quiz' }));
    const bfs = await screen.findByRole('heading', { name: /Gigabyte lands and raised ripples/ });
    const question = within(bfs.closest('article')!);
    fireEvent.click(question.getByRole('button', { name: /Breadth-first search/ }));
    fireEvent.click(screen.getByRole('button', { name: 'Close the quiz' }));
    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull());
    expect(screen.getByRole('progressbar').getAttribute('aria-valuenow')).toBe('1');

    fireEvent.click(screen.getByRole('button', { name: 'Open the labyrinth quiz' }));
    expect(
      await screen.findByRole('heading', { name: /returns empty-handed from a blocked branch/ }),
    ).toBeTruthy();
    expect(location.search).toBe('?quiz=clue:sad-return');
  });

  it('keeps chapter filters when returning from a chapter quiz', async () => {
    const close = vi.fn();
    render(
      <MemoryLanguageBiblePage
        embedded
        canvas={canvas}
        section="chapters"
        onCloseSection={close}
      />,
    );
    const sheet = within(screen.getByRole('dialog', { name: 'Chapters & quizzes' }));
    const search = sheet.getByRole('searchbox');
    fireEvent.change(search, { target: { value: 'strategy' } });
    fireEvent.click(sheet.getByRole('button', { name: 'Practice Recognize strategy shapes' }));
    expect(await screen.findByRole('button', { name: 'Close the quiz' })).toBeTruthy();
    expect(screen.getAllByRole('dialog')).toHaveLength(1);
    fireEvent.click(screen.getByRole('button', { name: 'Close the quiz' }));
    await waitFor(() =>
      expect(screen.getByRole('dialog', { name: 'Chapters & quizzes' })).toBeTruthy(),
    );
    expect(sheet.getByRole<HTMLInputElement>('searchbox').value).toBe('strategy');
    fireEvent.click(sheet.getByRole('button', { name: 'Close Chapters & quizzes' }));
    expect(close).toHaveBeenCalledOnce();
  });

  it('opens a linked appliance with its real reveal action', async () => {
    const first = APPLIANCES[0]!;
    history.replaceState(null, '', '/learn/memory#appliance-' + first.id);
    render(
      <MemoryLanguageBiblePage
        embedded
        canvas={canvas}
        section="appliances"
        onCloseSection={() => {}}
      />,
    );
    const article = screen.getByTestId('appliance-card-' + first.id);
    await waitFor(() => expect(document.activeElement).toBe(article));
    fireEvent.click(within(article).getByRole('button', { name: 'Test & reveal code' }));
    expect(article.querySelector('code')?.textContent).toBe(first.codeSkeleton);
  });

  it('moves from the final chapter directly into the rooms workspace', async () => {
    const close = vi.fn();
    const explore = vi.fn();
    render(
      <MemoryLanguageBiblePage
        embedded
        canvas={canvas}
        activeChapterId="separate-the-signals"
        onCloseChapter={close}
        onExploreRooms={explore}
      />,
    );
    fireEvent.click(await screen.findByRole('link', { name: /Walk a problem room/ }));
    expect(explore).toHaveBeenCalledOnce();
    expect(close).not.toHaveBeenCalled();
  });
});
