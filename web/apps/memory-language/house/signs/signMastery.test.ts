/** @vitest-environment happy-dom */
import { act, cleanup, renderHook } from '@testing-library/react';
import { createElement, type ReactNode } from 'react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { createTestRuntime } from '@/lib/runtime/createAppRuntime';
import { RuntimeProvider } from '@/lib/runtime/RuntimeContext';

const reads = vi.hoisted(() => ({ count: 0 }));
vi.mock('@/store/persistence/memoryLanguageGuestProgress', async (importOriginal) => {
  const actual =
    await importOriginal<typeof import('@/store/persistence/memoryLanguageGuestProgress')>();
  return {
    ...actual,
    memoryLanguageGuestProgressSnapshot: () => {
      reads.count += 1;
      return actual.memoryLanguageGuestProgressSnapshot();
    },
  };
});

import {
  MEMORY_LANGUAGE_PROGRESS_STORAGE_KEY,
  MEMORY_LANGUAGE_PROGRESS_VERSION,
} from '@/store/persistence/memoryLanguageGuestProgress';
import { refreshSignMastery, useSignMastery } from './signMastery';

function passport(completed: readonly string[]) {
  localStorage.setItem(
    MEMORY_LANGUAGE_PROGRESS_STORAGE_KEY,
    JSON.stringify({ version: MEMORY_LANGUAGE_PROGRESS_VERSION, completed }),
  );
}

let runtime = createTestRuntime();
const wrapper = ({ children }: { children: ReactNode }) =>
  createElement(RuntimeProvider, { runtime }, children);

afterEach(() => {
  cleanup();
  localStorage.clear();
  refreshSignMastery(runtime);
  runtime.dispose();
  runtime = createTestRuntime();
});

describe('useSignMastery', () => {
  it('reads the City Decoder passport', () => {
    passport(['beacon-long-arms', 'not-a-question']);
    refreshSignMastery(runtime);
    const { result } = renderHook(() => useSignMastery(), { wrapper });
    expect([...result.current.mastered]).toEqual(['beacon-long-arms']);
  });

  it('keeps one snapshot until something changes', () => {
    const { result, rerender } = renderHook(() => useSignMastery(), { wrapper });
    const first = result.current;
    rerender();
    expect(result.current).toBe(first);
  });

  it('catches up when the host refreshes it', () => {
    const { result } = renderHook(() => useSignMastery(), { wrapper });
    expect(result.current.mastered.size).toBe(0);
    passport(['setting-pantry-run']);
    // A write without a refresh or a storage event is not seen yet.
    expect(result.current.mastered.size).toBe(0);
    act(() => refreshSignMastery(runtime));
    expect(result.current.mastered.has('setting-pantry-run')).toBe(true);
  });

  it('follows the passport written by another tab', () => {
    const { result } = renderHook(() => useSignMastery(), { wrapper });
    passport(['beacon-null-doorway']);
    act(() => {
      window.dispatchEvent(
        new StorageEvent('storage', { key: MEMORY_LANGUAGE_PROGRESS_STORAGE_KEY }),
      );
    });
    expect(result.current.mastered.has('beacon-null-doorway')).toBe(true);
  });

  it('reads the passport once per storage event, however many surfaces listen', () => {
    const hooks = [0, 1, 2].map(() => renderHook(() => useSignMastery(), { wrapper }));
    passport(['beacon-long-arms']);
    reads.count = 0;
    act(() => {
      window.dispatchEvent(
        new StorageEvent('storage', { key: MEMORY_LANGUAGE_PROGRESS_STORAGE_KEY }),
      );
    });
    expect(reads.count).toBe(1);
    const first = hooks[0]!.result.current;
    expect(first.mastered.has('beacon-long-arms')).toBe(true);
    for (const hook of hooks) expect(hook.result.current).toBe(first);
  });
});
