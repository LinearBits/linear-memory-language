/** @vitest-environment happy-dom */
import { act, cleanup, renderHook } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { useNarratedWalk } from './useNarratedWalk';

class FakeUtterance {
  rate = 1;
  onend: (() => void) | null = null;
  onerror: (() => void) | null = null;
  constructor(readonly text: string) {}
}

/** `cancel()` fires `end`, as a browser does — the trap this hook must survive. */
function stubSpeech() {
  const spoken: FakeUtterance[] = [];
  let current: FakeUtterance | null = null;
  vi.stubGlobal('SpeechSynthesisUtterance', FakeUtterance);
  vi.stubGlobal('speechSynthesis', {
    speak(utterance: FakeUtterance) {
      spoken.push(utterance);
      current = utterance;
    },
    cancel() {
      const killed = current;
      current = null;
      killed?.onend?.();
    },
  });
  return {
    lines: () => spoken.map((utterance) => utterance.text),
    finish() {
      const speaking = current;
      current = null;
      act(() => speaking?.onend?.());
    },
  };
}

function stubReducedMotion(matches: boolean) {
  vi.stubGlobal('matchMedia', () => ({
    matches,
    addEventListener: () => {},
    removeEventListener: () => {},
  }));
}

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

describe('useNarratedWalk', () => {
  it('speaks the current cue and steps the walk once it is read', () => {
    stubReducedMotion(false);
    const speech = stubSpeech();
    const advance = vi.fn();
    renderHook(() =>
      useNarratedWalk({ enabled: true, line: 'Anchor: bronze turtle', advance, walking: true }),
    );

    expect(speech.lines()).toEqual(['Anchor: bronze turtle']);
    speech.finish();
    expect(advance).toHaveBeenCalledTimes(1);
  });

  it('speaks but does not take the pace under reduced motion', () => {
    stubReducedMotion(true);
    const speech = stubSpeech();
    const advance = vi.fn();
    renderHook(() =>
      useNarratedWalk({ enabled: true, line: 'Anchor: bronze turtle', advance, walking: true }),
    );

    expect(speech.lines()).toEqual(['Anchor: bronze turtle']);
    speech.finish();
    expect(advance).not.toHaveBeenCalled();
  });

  it('says nothing while no walk step is on screen', () => {
    stubReducedMotion(false);
    const speech = stubSpeech();
    renderHook(() =>
      useNarratedWalk({
        enabled: true,
        line: 'Anchor: bronze turtle',
        advance: vi.fn(),
        walking: false,
      }),
    );

    expect(speech.lines()).toEqual([]);
  });

  it('stops the moment the walk ends, without stepping on the way out', () => {
    stubReducedMotion(false);
    const speech = stubSpeech();
    const advance = vi.fn();
    const view = renderHook(
      ({ walking }: { walking: boolean }) =>
        useNarratedWalk({ enabled: true, line: 'Anchor: bronze turtle', advance, walking }),
      { initialProps: { walking: true } },
    );

    view.rerender({ walking: false });
    expect(view.result.current.speaking).toBe(false);
    expect(advance).not.toHaveBeenCalled();
    expect(speech.lines()).toHaveLength(1);
  });

  it('stops the moment narration is switched off', () => {
    stubReducedMotion(false);
    const speech = stubSpeech();
    const advance = vi.fn();
    const view = renderHook(
      ({ enabled }: { enabled: boolean }) =>
        useNarratedWalk({ enabled, line: 'Anchor: bronze turtle', advance, walking: true }),
      { initialProps: { enabled: true } },
    );

    view.rerender({ enabled: false });
    expect(view.result.current.speaking).toBe(false);
    expect(advance).not.toHaveBeenCalled();
    expect(speech.lines()).toHaveLength(1);
  });

  it('does not step the walk on unmount', () => {
    stubReducedMotion(false);
    stubSpeech();
    const advance = vi.fn();
    const view = renderHook(() =>
      useNarratedWalk({ enabled: true, line: 'Anchor: bronze turtle', advance, walking: true }),
    );

    view.unmount();
    expect(advance).not.toHaveBeenCalled();
  });

  it('keeps reading through a host re-render that rebuilds advance', () => {
    stubReducedMotion(false);
    const speech = stubSpeech();
    const second = vi.fn();
    const view = renderHook(
      ({ advance }: { advance: () => void }) =>
        useNarratedWalk({ enabled: true, line: 'Anchor: bronze turtle', advance, walking: true }),
      { initialProps: { advance: vi.fn() } },
    );

    view.rerender({ advance: second });
    expect(speech.lines()).toHaveLength(1);

    speech.finish();
    expect(second).toHaveBeenCalledTimes(1);
  });

  it('no-ops where the browser has no speech synthesis', () => {
    stubReducedMotion(false);
    vi.stubGlobal('speechSynthesis', undefined);
    const advance = vi.fn();
    const view = renderHook(() =>
      useNarratedWalk({ enabled: true, line: 'Anchor: bronze turtle', advance, walking: true }),
    );

    expect(view.result.current.speaking).toBe(false);
    expect(advance).not.toHaveBeenCalled();
    expect(() => view.unmount()).not.toThrow();
  });
});
