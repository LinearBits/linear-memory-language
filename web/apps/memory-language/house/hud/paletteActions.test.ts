/** @vitest-environment happy-dom */
import { createElement, type ReactNode } from 'react';
import { act, cleanup, renderHook } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { createTestRuntime } from '@/lib/runtime/createAppRuntime';
import { RuntimeProvider } from '@/lib/runtime/RuntimeContext';
import {
  registerPaletteActions,
  usePaletteActions,
  type JumpPaletteAction,
} from './paletteActions';

function action(id: string, group: JumpPaletteAction['group'] = 'Room'): JumpPaletteAction {
  return { id, label: `Action ${id}`, group, run: vi.fn() };
}

let runtime = createTestRuntime();
const wrapper = ({ children }: { children: ReactNode }) =>
  createElement(RuntimeProvider, { runtime }, children);

const cleanups: (() => void)[] = [];
function register(owner: string, actions: readonly JumpPaletteAction[]) {
  const unregister = registerPaletteActions(runtime, owner, actions);
  cleanups.push(unregister);
  return unregister;
}

afterEach(() => {
  act(() => {
    for (const unregister of cleanups.splice(0)) unregister();
  });
  cleanup();
  runtime.dispose();
  runtime = createTestRuntime();
});

describe('palette actions store', () => {
  it('lists what each owner registered, in registration order', () => {
    const { result } = renderHook(() => usePaletteActions(), { wrapper });
    expect(result.current).toEqual([]);

    act(() => {
      register('console', [action('spatial'), action('similar')]);
      register('train', [action('drill', 'Practice')]);
    });

    expect(result.current.map((entry) => entry.id)).toEqual(['spatial', 'similar', 'drill']);
  });

  it("replaces an owner's list in place rather than appending to it", () => {
    const { result } = renderHook(() => usePaletteActions(), { wrapper });
    act(() => {
      register('console', [action('spatial'), action('similar')]);
    });
    act(() => {
      register('console', [action('code')]);
    });

    expect(result.current.map((entry) => entry.id)).toEqual(['code']);
  });

  it('withdraws a list on unregister, but never the list that replaced it', () => {
    const { result } = renderHook(() => usePaletteActions(), { wrapper });
    let first = () => {};
    act(() => {
      first = register('console', [action('spatial')]);
      register('house', [action('blitz', 'Practice')]);
    });
    act(() => {
      register('console', [action('code')]);
    });
    act(() => first());
    expect(result.current.map((entry) => entry.id)).toEqual(['code', 'blitz']);

    let current = () => {};
    act(() => {
      current = register('console', [action('similar')]);
    });
    act(() => current());
    expect(result.current.map((entry) => entry.id)).toEqual(['blitz']);
  });

  it('hands back the same array until a registration changes it', () => {
    const { result, rerender } = renderHook(() => usePaletteActions(), { wrapper });
    const empty = result.current;
    rerender();
    expect(result.current).toBe(empty);

    act(() => {
      register('console', [action('spatial')]);
    });
    const listed = result.current;
    expect(listed).not.toBe(empty);
    rerender();
    expect(result.current).toBe(listed);
    expect(Object.isFrozen(listed)).toBe(true);
  });
});
