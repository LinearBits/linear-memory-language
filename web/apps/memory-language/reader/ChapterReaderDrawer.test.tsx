/** @vitest-environment happy-dom */
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { QueryClient } from '@tanstack/react-query';
import { RuntimeProvider } from '@/lib/runtime/RuntimeContext';
import { createAppRuntime } from '@/lib/runtime/createAppRuntime';

const loadCore = vi.hoisted(() => vi.fn());
vi.mock('./memoryLanguageQuizCore', () => ({
  get MEMORY_LANGUAGE_QUIZ_CORE_CHAPTERS() {
    return loadCore();
  },
}));

import { ChapterReaderDrawer } from './ChapterReaderDrawer';
import { MEMORY_LANGUAGE_CHAPTER_INDEX } from './memoryLanguageChapterIndex';

afterEach(() => {
  cleanup();
  loadCore.mockReset();
});

describe('ChapterReaderDrawer', () => {
  it('shows an alert with a Retry action when chapter loading fails and recovers on retry', async () => {
    const queryClient = new QueryClient({ defaultOptions: { queries: { retry: false } } });
    const runtime = createAppRuntime({ queryClient });
    const firstChapterId = MEMORY_LANGUAGE_CHAPTER_INDEX[0]!.id;
    let shouldFail = true;
    loadCore.mockImplementation(() => {
      if (shouldFail) throw new Error('network error');
      return [
        {
          id: firstChapterId,
          eyebrow: 'Chapter 1',
          title: MEMORY_LANGUAGE_CHAPTER_INDEX[0]!.title,
          summary: 'Summary',
          accent: '#f59e0b',
          questions: [],
        },
      ];
    });

    render(
      <RuntimeProvider runtime={runtime}>
        <ChapterReaderDrawer
          chapterId={firstChapterId}
          onClose={vi.fn()}
          onSelectChapter={vi.fn()}
        />
      </RuntimeProvider>,
    );

    const alert = await screen.findByRole('alert');
    expect(alert.textContent).toContain('Could not load this chapter right now.');
    shouldFail = false;
    fireEvent.click(screen.getByRole('button', { name: 'Try again' }));
    await waitFor(() => expect(screen.queryByRole('alert')).toBeNull());
  });
});
