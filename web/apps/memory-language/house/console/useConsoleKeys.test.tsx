/** @vitest-environment happy-dom */
import type { ReactNode } from 'react';
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { createTestRuntime } from '@/lib/runtime/createAppRuntime';
import { RuntimeProvider } from '@/lib/runtime/RuntimeContext';
import { STORAGE_KEYS } from '@/store/storageKeys';
import type { ConsoleFace } from './consoleContext';
import { LetterKeysToggle } from './LetterKeysToggle';
import { useConsoleKeys, writeLetterKeysPref } from './useConsoleKeys';

type SetFace = (face: ConsoleFace, options?: Readonly<{ reveal?: boolean }>) => void;

let runtime = createTestRuntime();
function renderWithRuntime(ui: ReactNode) {
  return render(<RuntimeProvider runtime={runtime}>{ui}</RuntimeProvider>);
}

function Keys({ setFace }: Readonly<{ setFace: SetFace }>) {
  useConsoleKeys(setFace);
  return <input aria-label="Notes" />;
}

const press = (key: string, init: KeyboardEventInit = {}, target: Element = document.body) =>
  fireEvent.keyDown(target, { key, bubbles: true, cancelable: true, ...init });

beforeEach(() => {
  runtime = createTestRuntime();
  writeLetterKeysPref(runtime, true);
});

afterEach(() => {
  cleanup();
  runtime.dispose();
  vi.restoreAllMocks();
  localStorage.clear();
  document.querySelectorAll('[aria-modal]').forEach((node) => node.remove());
});

describe('useConsoleKeys', () => {
  it('turns L to Spatial and S to Similar, revealing the panel', () => {
    const setFace = vi.fn<SetFace>();
    renderWithRuntime(<Keys setFace={setFace} />);
    press('l');
    press('S');
    expect(setFace.mock.calls).toEqual([
      ['spatial', { reveal: true }],
      ['similar', { reveal: true }],
    ]);
  });

  it('stays out of typing, chords, auto-repeat and handled keys', () => {
    const setFace = vi.fn<SetFace>();
    renderWithRuntime(<Keys setFace={setFace} />);
    press('l', {}, screen.getByRole('textbox', { name: 'Notes' }));
    press('l', { metaKey: true });
    press('s', { ctrlKey: true });
    press('l', { altKey: true });
    press('l', { shiftKey: true });
    press('l', { repeat: true });
    const claim = (event: KeyboardEvent) => event.preventDefault();
    document.addEventListener('keydown', claim, true);
    press('s');
    document.removeEventListener('keydown', claim, true);
    expect(setFace).not.toHaveBeenCalled();
  });

  it('yields to any modal over the page', () => {
    const setFace = vi.fn<SetFace>();
    renderWithRuntime(<Keys setFace={setFace} />);
    const modal = document.createElement('div');
    modal.setAttribute('aria-modal', 'true');
    document.body.append(modal);
    press('l');
    expect(setFace).not.toHaveBeenCalled();
    modal.remove();
    press('l');
    expect(setFace).toHaveBeenCalledTimes(1);
  });

  it('does nothing once the letter keys are switched off', () => {
    const setFace = vi.fn<SetFace>();
    renderWithRuntime(<Keys setFace={setFace} />);
    writeLetterKeysPref(runtime, false);
    expect(localStorage.getItem(STORAGE_KEYS.MEMORY_ROOMS_LETTER_KEYS)).toBe('off');
    press('l');
    press('s');
    expect(setFace).not.toHaveBeenCalled();
  });

  it('binds one listener for the life of the console, reading the latest setter', () => {
    const add = vi.spyOn(document, 'addEventListener');
    const first = vi.fn<SetFace>();
    const latest = vi.fn<SetFace>();
    const { rerender } = renderWithRuntime(<Keys setFace={first} />);
    rerender(
      <RuntimeProvider runtime={runtime}>
        <Keys setFace={vi.fn<SetFace>()} />
      </RuntimeProvider>,
    );
    rerender(
      <RuntimeProvider runtime={runtime}>
        <Keys setFace={latest} />
      </RuntimeProvider>,
    );
    expect(add.mock.calls.filter(([type]) => type === 'keydown')).toHaveLength(1);
    press('l');
    expect(first).not.toHaveBeenCalled();
    expect(latest).toHaveBeenCalledWith('spatial', { reveal: true });
  });
});

describe('LetterKeysToggle', () => {
  it('switches the page letters off and on from the cheat sheet', () => {
    const setFace = vi.fn<SetFace>();
    renderWithRuntime(
      <>
        <Keys setFace={setFace} />
        <LetterKeysToggle />
      </>,
    );
    const toggle = screen.getByRole('checkbox', {
      name: 'Single-letter keys for this page (E, L, S)',
    });
    expect((toggle as HTMLInputElement).checked).toBe(true);

    fireEvent.click(toggle);
    expect((toggle as HTMLInputElement).checked).toBe(false);
    press('l');
    expect(setFace).not.toHaveBeenCalled();

    fireEvent.click(toggle);
    expect(localStorage.getItem(STORAGE_KEYS.MEMORY_ROOMS_LETTER_KEYS)).toBeNull();
    press('l');
    expect(setFace).toHaveBeenCalledWith('spatial', { reveal: true });
  });

  it('still disables the keys when writing the browser preference fails', () => {
    const setFace = vi.fn<SetFace>();
    vi.spyOn(window.localStorage, 'setItem').mockImplementationOnce(() => {
      throw new DOMException('Browser storage is full', 'QuotaExceededError');
    });
    renderWithRuntime(
      <>
        <Keys setFace={setFace} />
        <LetterKeysToggle />
      </>,
    );
    const toggle = screen.getByRole<HTMLInputElement>('checkbox', {
      name: 'Single-letter keys for this page (E, L, S)',
    });
    fireEvent.click(toggle);

    expect(toggle.checked).toBe(false);
    expect(localStorage.getItem(STORAGE_KEYS.MEMORY_ROOMS_LETTER_KEYS)).toBeNull();
    press('e');
    expect(setFace).not.toHaveBeenCalled();

    act(() => {
      window.dispatchEvent(new StorageEvent('storage', { storageArea: window.sessionStorage }));
    });
    expect(toggle.checked).toBe(false);

    fireEvent.click(toggle);
    press('e');
    expect(setFace).toHaveBeenCalledWith('depth', { reveal: true });
  });
});
