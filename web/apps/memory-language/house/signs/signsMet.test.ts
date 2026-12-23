/** @vitest-environment happy-dom */
import { createElement, type ReactNode } from 'react';
import { act, cleanup, renderHook } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { createTestRuntime } from '@/lib/runtime/createAppRuntime';
import { RuntimeProvider } from '@/lib/runtime/RuntimeContext';
import { STORAGE_KEYS } from '@/store/storageKeys';
import { recordSignsMet, resetSignsMetForTests, signsMetSummary, useSignsMetLog } from './signsMet';

const KEY = STORAGE_KEYS.MEMORY_ROOMS_SIGNS_MET;

let runtime = createTestRuntime();
const wrapper = ({ children }: { children: ReactNode }) =>
  createElement(RuntimeProvider, { runtime }, children);

function stored() {
  return JSON.parse(localStorage.getItem(KEY) ?? 'null') as {
    version: number;
    keys: Record<string, string[]>;
  } | null;
}

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
  resetSignsMetForTests(runtime);
  runtime.dispose();
  runtime = createTestRuntime();
  localStorage.clear();
});

describe('signs met', () => {
  it('keeps free visits out of the saved signs log', () => {
    recordSignsMet(runtime, 'free-room', ['beacon/long-arms'], false);
    expect(stored()).toBeNull();
    recordSignsMet(runtime, 'pro-room', ['beacon/long-arms']);
    expect(stored()?.keys['beacon/long-arms']).toEqual(['pro-room']);
  });

  it('logs art keys per room under a versioned key', () => {
    expect(KEY).toBe('linear-pad:memory-rooms:signs-met:v1');
    recordSignsMet(runtime, 'two-sum-sorted', ['beacon/long-arms', 'setting/pantry-run']);
    recordSignsMet(runtime, '3sum', ['beacon/long-arms']);
    expect(stored()).toEqual({
      version: 1,
      keys: {
        'setting/pantry-run': ['two-sum-sorted'],
        'beacon/long-arms': ['two-sum-sorted', '3sum'],
      },
    });
  });

  it('keeps the latest fifty rooms per sign', () => {
    for (let index = 0; index < 60; index += 1)
      recordSignsMet(runtime, `room-${index}`, ['prop/bare-hook']);
    const rooms = stored()!.keys['prop/bare-hook']!;
    expect(rooms).toHaveLength(50);
    expect(rooms[0]).toBe('room-10');
    expect(rooms.at(-1)).toBe('room-59');
  });

  it('forgets the least recently met signs past four hundred', () => {
    for (let index = 0; index < 405; index += 1) recordSignsMet(runtime, 'room', [`prop/p${index}`]);
    const keys = Object.keys(stored()!.keys);
    expect(keys).toHaveLength(400);
    expect(keys[0]).toBe('prop/p5');
  });

  it('ignores garbage and a log from another version', () => {
    localStorage.setItem(KEY, '{"version":0,"keys":{"a":["x"]}}');
    const { result } = renderHook(() => useSignsMetLog(), { wrapper });
    expect(result.current).toEqual({});
    localStorage.setItem(KEY, 'not json');
    act(() => window.dispatchEvent(new StorageEvent('storage', { key: KEY })));
    expect(result.current).toEqual({});
  });

  it('tolerates storage that throws', () => {
    const blocked = () => {
      throw new DOMException('Blocked', 'SecurityError');
    };
    const throwing = {
      length: 0,
      key: () => null,
      getItem: vi.fn(blocked),
      setItem: vi.fn(blocked),
      removeItem: vi.fn(blocked),
      clear: vi.fn(blocked),
    } satisfies Storage;
    const real = globalThis.localStorage;
    Object.defineProperty(globalThis, 'localStorage', { configurable: true, value: throwing });
    try {
      const { result, unmount } = renderHook(() => useSignsMetLog(), { wrapper });
      expect(() => recordSignsMet(runtime, 'two-sum-sorted', ['beacon/long-arms'])).not.toThrow();
      expect(throwing.getItem).toHaveBeenCalled();
      expect(throwing.setItem).toHaveBeenCalled();
      expect(result.current).toEqual({});
      unmount();
    } finally {
      Object.defineProperty(globalThis, 'localStorage', { configurable: true, value: real });
    }
  });

  it('re-renders when a room is recorded', () => {
    const { result } = renderHook(() => useSignsMetLog(), { wrapper });
    act(() => recordSignsMet(runtime, 'two-sum-sorted', ['beacon/long-arms']));
    expect(result.current).toEqual({ 'beacon/long-arms': ['two-sum-sorted'] });
  });
});

describe('signsMetSummary', () => {
  it('counts only the signs met in OTHER rooms', () => {
    const log = {
      'beacon/long-arms': ['two-sum-sorted', '3sum'],
      'setting/pantry-run': ['two-sum-sorted'],
    };
    expect(
      signsMetSummary(log, 'two-sum-sorted', [
        'beacon/long-arms',
        'setting/pantry-run',
        'climb/one-straight-run',
        'beacon/long-arms',
      ]),
    ).toEqual({ total: 3, met: 1, fresh: 2 });
    expect(signsMetSummary(log, '3sum', ['setting/pantry-run'])).toEqual({
      total: 1,
      met: 1,
      fresh: 0,
    });
    expect(signsMetSummary({}, 'two-sum-sorted', [])).toEqual({ total: 0, met: 0, fresh: 0 });
  });
});
