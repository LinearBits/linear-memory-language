/**
 * @vitest-environment happy-dom
 */
import { beforeEach, describe, expect, it } from 'vitest';
import { STORAGE_KEYS } from '@/store/storageKeys';
import {
  clearMemoryLanguageQuizHide,
  hideMemoryLanguageQuizToday,
  isMemoryLanguageQuizHiddenToday,
  localCalendarDate,
} from './memoryLanguageQuizPrompt';

const AFTERNOON = new Date(2026, 8, 10, 15, 30, 0).getTime();
const SAME_NIGHT = new Date(2026, 8, 10, 23, 59, 59).getTime();
const NEXT_MORNING = new Date(2026, 8, 11, 0, 0, 1).getTime();

beforeEach(() => {
  window.localStorage.clear();
});

describe('memoryLanguageQuizPrompt', () => {
  it('names the local calendar date without a time', () => {
    expect(localCalendarDate(AFTERNOON)).toBe('2026-09-10');
  });

  it('hides the auto-open for the rest of the local day only', () => {
    expect(isMemoryLanguageQuizHiddenToday(AFTERNOON)).toBe(false);
    hideMemoryLanguageQuizToday(AFTERNOON);
    expect(localStorage.getItem(STORAGE_KEYS.MEMORY_LANGUAGE_QUIZ_HIDDEN_ON)).toBe('2026-09-10');
    expect(isMemoryLanguageQuizHiddenToday(AFTERNOON)).toBe(true);
    expect(isMemoryLanguageQuizHiddenToday(SAME_NIGHT)).toBe(true);
    expect(isMemoryLanguageQuizHiddenToday(NEXT_MORNING)).toBe(false);
  });

  it('ignores a garbage stored value', () => {
    localStorage.setItem(STORAGE_KEYS.MEMORY_LANGUAGE_QUIZ_HIDDEN_ON, 'nope');
    expect(isMemoryLanguageQuizHiddenToday(AFTERNOON)).toBe(false);
  });

  it('clears a hide so the next room visit asks again', () => {
    hideMemoryLanguageQuizToday(AFTERNOON);
    clearMemoryLanguageQuizHide();
    expect(isMemoryLanguageQuizHiddenToday(AFTERNOON)).toBe(false);
  });
});
