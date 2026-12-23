/** @vitest-environment happy-dom */
import type { ReactNode } from 'react';
import { act, cleanup, render, renderHook, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { createTestRuntime } from '@/lib/runtime/createAppRuntime';
import { RuntimeProvider } from '@/lib/runtime/RuntimeContext';
import {
  MEMORY_ROOM_ANNOTATIONS_KEY,
  MEMORY_ROOM_CODE_LANGUAGE_KEY,
  readAnnotationsPref,
  readCodeLanguagePref,
  resetMemoryRoomStudyPrefsForTests,
  useAnnotationsPref,
  useCodeLanguagePref,
  writeAnnotationsPref,
  writeCodeLanguagePref,
} from './studyPrefs';

function AnnotationsReader({ id }: { id: string }) {
  const [on] = useAnnotationsPref();
  return <output data-testid={id}>{on ? 'on' : 'off'}</output>;
}

function AnnotationsWriter() {
  const [, setOn] = useAnnotationsPref();
  return (
    <button tabIndex={0} type="button" onClick={() => setOn(false)}>
      hide
    </button>
  );
}

let runtime = createTestRuntime();
const wrapper = ({ children }: { children: ReactNode }) => (
  <RuntimeProvider runtime={runtime}>{children}</RuntimeProvider>
);

describe('studyPrefs', () => {
  beforeEach(() => {
    runtime = createTestRuntime();
    localStorage.clear();
    resetMemoryRoomStudyPrefsForTests(runtime);
  });

  afterEach(() => {
    cleanup();
    runtime.dispose();
    localStorage.clear();
  });

  describe('annotations pref', () => {
    it('defaults ON with empty storage', () => {
      expect(localStorage.getItem(MEMORY_ROOM_ANNOTATIONS_KEY)).toBeNull();
      expect(readAnnotationsPref()).toBe(true);
    });

    it('stores "off" when written false and reads back false', () => {
      writeAnnotationsPref(false);
      expect(localStorage.getItem(MEMORY_ROOM_ANNOTATIONS_KEY)).toBe('off');
      expect(readAnnotationsPref()).toBe(false);
    });

    it('removes the key when written true', () => {
      writeAnnotationsPref(false);
      writeAnnotationsPref(true);
      expect(localStorage.getItem(MEMORY_ROOM_ANNOTATIONS_KEY)).toBeNull();
      expect(readAnnotationsPref()).toBe(true);
    });

    it('treats any value other than "off" as ON', () => {
      localStorage.setItem(MEMORY_ROOM_ANNOTATIONS_KEY, 'garbage');
      expect(readAnnotationsPref()).toBe(true);
    });

    it('re-renders every consumer when another hook instance writes', () => {
      render(
        <RuntimeProvider runtime={runtime}>
          <AnnotationsReader id="a" />
          <AnnotationsReader id="b" />
          <AnnotationsWriter />
        </RuntimeProvider>,
      );
      expect(screen.getByTestId('a').textContent).toBe('on');
      expect(screen.getByTestId('b').textContent).toBe('on');

      act(() => {
        screen.getByRole('button', { name: 'hide' }).click();
      });

      expect(screen.getByTestId('a').textContent).toBe('off');
      expect(screen.getByTestId('b').textContent).toBe('off');
      expect(localStorage.getItem(MEMORY_ROOM_ANNOTATIONS_KEY)).toBe('off');
    });

    it('round-trips through the hook setter', () => {
      const { result } = renderHook(() => useAnnotationsPref());
      expect(result.current[0]).toBe(true);

      act(() => result.current[1](false));
      expect(result.current[0]).toBe(false);

      act(() => result.current[1](true));
      expect(result.current[0]).toBe(true);
    });
  });

  describe('code language pref', () => {
    it('defaults to null with empty storage', () => {
      expect(readCodeLanguagePref()).toBeNull();
    });

    it('normalises the language on write', () => {
      writeCodeLanguagePref('Python3');
      expect(localStorage.getItem(MEMORY_ROOM_CODE_LANGUAGE_KEY)).toBe('python');
      expect(readCodeLanguagePref()).toBe('python');

      writeCodeLanguagePref('golang');
      expect(readCodeLanguagePref()).toBe('go');
    });

    it('stores nothing for junk and clears a previous choice', () => {
      writeCodeLanguagePref('java');
      writeCodeLanguagePref('brainfuck');
      expect(localStorage.getItem(MEMORY_ROOM_CODE_LANGUAGE_KEY)).toBeNull();
      expect(readCodeLanguagePref()).toBeNull();
    });

    it('normalises junk already in storage to null on read', () => {
      localStorage.setItem(MEMORY_ROOM_CODE_LANGUAGE_KEY, 'cobol');
      expect(readCodeLanguagePref()).toBeNull();
    });

    it('round-trips through useCodeLanguagePref', () => {
      const { result } = renderHook(() => useCodeLanguagePref());
      expect(result.current[0]).toBeNull();

      act(() => result.current[1]('Python3'));
      expect(result.current[0]).toBe('python');

      act(() => result.current[1]('junk'));
      expect(result.current[0]).toBeNull();
    });
  });

  describe('cross-tab storage events', () => {
    it('updates annotation subscribers when another tab changes the key', () => {
      const { result } = renderHook(() => useAnnotationsPref());
      expect(result.current[0]).toBe(true);

      act(() => {
        localStorage.setItem(MEMORY_ROOM_ANNOTATIONS_KEY, 'off');
        window.dispatchEvent(new StorageEvent('storage', { key: MEMORY_ROOM_ANNOTATIONS_KEY }));
      });
      expect(result.current[0]).toBe(false);
    });

    it('updates language subscribers when another tab changes the key', () => {
      const { result } = renderHook(() => useCodeLanguagePref());

      act(() => {
        localStorage.setItem(MEMORY_ROOM_CODE_LANGUAGE_KEY, 'go');
        window.dispatchEvent(new StorageEvent('storage', { key: MEMORY_ROOM_CODE_LANGUAGE_KEY }));
      });
      expect(result.current[0]).toBe('go');
    });

    it('re-reads on a storage clear (null key)', () => {
      writeAnnotationsPref(false);
      const { result } = renderHook(() => useAnnotationsPref());
      expect(result.current[0]).toBe(false);

      act(() => {
        localStorage.clear();
        window.dispatchEvent(new StorageEvent('storage', { key: null }));
      });
      expect(result.current[0]).toBe(true);
    });

    it('ignores storage events for unrelated keys', () => {
      const { result } = renderHook(() => useAnnotationsPref());

      act(() => {
        localStorage.setItem(MEMORY_ROOM_ANNOTATIONS_KEY, 'off');
        window.dispatchEvent(new StorageEvent('storage', { key: 'some-other-key' }));
      });
      expect(result.current[0]).toBe(true);
    });

    it('stops listening after unmount', () => {
      const { result, unmount } = renderHook(() => useAnnotationsPref());
      unmount();
      expect(() =>
        act(() => {
          writeAnnotationsPref(false);
          window.dispatchEvent(new StorageEvent('storage', { key: MEMORY_ROOM_ANNOTATIONS_KEY }));
        }),
      ).not.toThrow();
      expect(result.current[0]).toBe(true);
    });
  });

  describe('resetMemoryRoomStudyPrefsForTests', () => {
    it('clears both choices and notifies subscribers', () => {
      writeAnnotationsPref(false);
      writeCodeLanguagePref('java');
      const annotations = renderHook(() => useAnnotationsPref(), { wrapper });
      const language = renderHook(() => useCodeLanguagePref(), { wrapper });
      expect(annotations.result.current[0]).toBe(false);
      expect(language.result.current[0]).toBe('java');

      act(() => resetMemoryRoomStudyPrefsForTests(runtime));

      expect(localStorage.getItem(MEMORY_ROOM_ANNOTATIONS_KEY)).toBeNull();
      expect(localStorage.getItem(MEMORY_ROOM_CODE_LANGUAGE_KEY)).toBeNull();
      expect(readAnnotationsPref()).toBe(true);
      expect(readCodeLanguagePref()).toBeNull();
      expect(annotations.result.current[0]).toBe(true);
      expect(language.result.current[0]).toBeNull();
    });
  });
});
