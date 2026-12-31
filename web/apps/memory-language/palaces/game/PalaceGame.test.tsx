// @vitest-environment happy-dom
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { publishAccountSession, resetAccountSessionForTests } from '@/lib/session/accountSession';
import { PALACES } from '../palaces';
import { sceneIdsOf } from '../progress';
import PalaceGame from './PalaceGame';
import { resolveRoomArt, ROOM_HEIGHT, ROOM_WIDTH } from './roomArt';

type ApplyRemote = (remote: unknown, accountId: string) => void;

const cloud = vi.hoisted(() => ({ arrive: new Map<string, ApplyRemote>() }));

vi.mock('@/lib/persistence/moduleState', async (importOriginal) => ({
  ...(await importOriginal<typeof import('@/lib/persistence/moduleState')>()),
  createModuleStateStore: () => ({
    scheduleWrite: () => undefined,
    hydrate: (key: string, applyRemote: ApplyRemote) => {
      cloud.arrive.set(key, applyRemote);
      return () => void cloud.arrive.delete(key);
    },
  }),
}));
import { renderRoom } from './roomRenderer';
import { renderHallway } from './hallwayRenderer';

vi.mock('./roomRenderer', () => ({ renderRoom: vi.fn() }));
vi.mock('./hallwayRenderer', () => ({ renderHallway: vi.fn() }));

const palace = PALACES[0]!;
const ACCOUNT = 'acct-1';

const world = () => document.querySelector('.palace-game')?.getAttribute('data-location');
const frames = (ms: number) => act(() => void vi.advanceTimersByTime(ms));

beforeEach(() => {
  vi.useFakeTimers();
  window.localStorage.clear();
  const draw = () => undefined;
  vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue({
    setTransform: draw,
    clearRect: draw,
    fillRect: draw,
    save: draw,
    translate: draw,
    scale: draw,
    restore: draw,
  } as never);
  vi.spyOn(Element.prototype, 'getBoundingClientRect').mockReturnValue({
    x: 0,
    y: 0,
    left: 0,
    top: 0,
    right: ROOM_WIDTH,
    bottom: ROOM_HEIGHT,
    width: ROOM_WIDTH,
    height: ROOM_HEIGHT,
    toJSON: () => ({}),
  });
});

afterEach(() => {
  cleanup();
  vi.useRealTimers();
  vi.restoreAllMocks();
  resetAccountSessionForTests();
});

describe('palace game', () => {
  it('leaves a room when its exit door is clicked from across the floor', () => {
    render(<PalaceGame palace={palace} onExit={() => undefined} />);
    frames(50);
    expect(world()).toBe('hallway');

    fireEvent.click(screen.getByRole('button', { name: /Room 1(?!\d)/, hidden: true }));
    frames(500);
    expect(world()).toBe('room');
    frames(50);

    const { trigger } = resolveRoomArt(palace, 0).doors[0]!;
    fireEvent.pointerDown(screen.getByLabelText(/Walk Ada with W A S D/), {
      clientX: trigger.x + trigger.width / 2,
      clientY: trigger.y + trigger.height / 2,
    });
    for (let step = 0; step < 60 && world() === 'room'; step += 1) frames(100);

    expect(world()).toBe('hallway');
  });

  it('shows scenes remembered on another device once the cloud copy arrives', () => {
    publishAccountSession({ id: ACCOUNT, anonymous: false });
    const [first, second] = sceneIdsOf(palace);
    render(<PalaceGame palace={palace} onExit={() => undefined} />);
    frames(50);
    const progress = screen.getByRole('progressbar', { name: 'Scenes remembered' });
    expect(progress.getAttribute('aria-valuenow')).toBe('0');

    act(() => cloud.arrive.get(`progress.${palace.id}`)?.([first, second], ACCOUNT));
    expect(progress.getAttribute('aria-valuenow')).toBe('2');

    cleanup();
    expect(cloud.arrive.size).toBe(0);
  });

  it('pauses continuous RAF render frames when hidden, offscreen, or modal-covered and resumes on wake', () => {
    let intersectCallback: IntersectionObserverCallback | undefined;
    vi.stubGlobal(
      'IntersectionObserver',
      class {
        constructor(cb: IntersectionObserverCallback) {
          intersectCallback = cb;
        }
        observe() {}
        disconnect() {}
      },
    );

    let hidden = false;
    vi.spyOn(document, 'hidden', 'get').mockImplementation(() => hidden);

    render(<PalaceGame palace={palace} onExit={() => undefined} />);
    frames(100);
    const totalDraws = () =>
      vi.mocked(renderHallway).mock.calls.length + vi.mocked(renderRoom).mock.calls.length;
    expect(totalDraws()).toBeGreaterThan(2);

    // 1. Tab hidden pauses continuous frames.
    hidden = true;
    act(() => {
      document.dispatchEvent(new Event('visibilitychange'));
    });
    const drawsWhenHidden = totalDraws();
    frames(300);
    expect(totalDraws()).toBe(drawsWhenHidden);

    // Tab visible resumes frames.
    hidden = false;
    act(() => {
      document.dispatchEvent(new Event('visibilitychange'));
    });
    frames(100);
    expect(totalDraws()).toBeGreaterThan(drawsWhenHidden);

    // 2. Stage scrolled offscreen pauses continuous frames.
    act(() => {
      intersectCallback?.(
        [{ isIntersecting: false } as IntersectionObserverEntry],
        {} as IntersectionObserver,
      );
    });
    const drawsOffscreen = totalDraws();
    frames(300);
    expect(totalDraws()).toBe(drawsOffscreen);

    // Stage re-entering viewport resumes frames.
    act(() => {
      intersectCallback?.(
        [{ isIntersecting: true } as IntersectionObserverEntry],
        {} as IntersectionObserver,
      );
    });
    frames(100);
    expect(totalDraws()).toBeGreaterThan(drawsOffscreen);

    // 3. Mastery modal covering the game pauses continuous frames until closed/replayed.
    publishAccountSession({ id: ACCOUNT, anonymous: false });
    act(() => cloud.arrive.get(`progress.${palace.id}`)?.(sceneIdsOf(palace), ACCOUNT));
    frames(50);
    const drawsUnderModal = totalDraws();
    frames(300);
    expect(totalDraws()).toBe(drawsUnderModal);

    fireEvent.click(screen.getByRole('button', { name: 'Start over' }));
    frames(100);
    expect(totalDraws()).toBeGreaterThan(drawsUnderModal);
  });

  it('cancels a pending room transition when Start over resets the palace', () => {
    render(<PalaceGame palace={palace} onExit={() => undefined} />);
    frames(50);
    // Start walking into Room 1, then trigger mastery + Start over before transition completes.
    fireEvent.click(screen.getByRole('button', { name: /Room 1(?!\d)/, hidden: true }));
    publishAccountSession({ id: ACCOUNT, anonymous: false });
    act(() => cloud.arrive.get(`progress.${palace.id}`)?.(sceneIdsOf(palace), ACCOUNT));
    frames(20);
    fireEvent.click(screen.getByRole('button', { name: 'Start over' }));
    frames(1000);
    expect(world()).toBe('hallway');
  });

  it('lets a finished palace be explored again without losing what was remembered', () => {
    const all = sceneIdsOf(palace);
    publishAccountSession({ id: ACCOUNT, anonymous: false });
    render(<PalaceGame palace={palace} onExit={() => undefined} />);
    frames(50);
    act(() => cloud.arrive.get(`progress.${palace.id}`)?.(all, ACCOUNT));
    frames(50);

    const keep = screen.getByRole('button', { name: 'Keep exploring' });
    frames(50);
    expect(document.activeElement).toBe(keep);
    fireEvent.click(keep);
    frames(50);
    const progress = screen.getByRole('progressbar', { name: 'Scenes remembered' });
    expect(progress.getAttribute('aria-valuenow')).toBe(String(all.length));

    act(() => publishAccountSession({ id: ACCOUNT, anonymous: false }));
    frames(50);
    expect(screen.queryByRole('dialog')).toBeNull();
  });

  it('keeps focus in the scene after it is marked as remembered', () => {
    render(<PalaceGame palace={palace} onExit={() => undefined} />);
    frames(50);
    fireEvent.click(screen.getByRole('button', { name: /Room 1(?!\d)/, hidden: true }));
    frames(500);
    const { scene, kind } = resolveRoomArt(palace, 0).scenes[0]!;
    fireEvent.click(
      screen.getByRole('button', { name: new RegExp(`${kind}.*${scene.title}`), hidden: true }),
    );
    frames(50);
    fireEvent.click(screen.getByRole('button', { name: 'Reveal the answer' }));
    frames(50);
    fireEvent.click(screen.getByRole('button', { name: 'Mark as remembered' }));
    frames(50);

    expect(document.activeElement).toBe(screen.getByRole('button', { name: 'Return to the room' }));
  });
});

describe('palace scene dialog', () => {
  const openFirstScene = () => {
    render(<PalaceGame palace={palace} onExit={() => undefined} />);
    frames(50);
    fireEvent.click(screen.getByRole('button', { name: /Room 1(?!\d)/, hidden: true }));
    frames(600);
    const { title } = palace.rooms[0]!.scenes[0]!;
    fireEvent.click(screen.getByRole('button', { name: new RegExp(title), hidden: true }));
    frames(50);
  };

  it('says on screen when a remembered scene could not be saved', () => {
    openFirstScene();
    fireEvent.click(screen.getByRole('button', { name: 'Reveal the answer' }));
    vi.spyOn(window, 'localStorage', 'get').mockImplementation(() => {
      throw new Error('storage blocked');
    });
    fireEvent.click(screen.getByRole('button', { name: 'Mark as remembered' }));
    expect(screen.getByRole('dialog').textContent).toContain(
      'This browser could not save your progress',
    );
  });

  it('brings Tab back into the dialog when focus has left it', () => {
    openFirstScene();
    (document.activeElement as HTMLElement | null)?.blur();
    fireEvent.keyDown(document.body, { key: 'Tab' });
    expect(screen.getByRole('dialog').contains(document.activeElement)).toBe(true);
  });

  it('opens the recall panel scrolled to the top on a 795x486 viewport without scrolling past the title and close button', () => {
    const algorithmsHouse = PALACES.find((candidate) => candidate.id === 'algorithms-house')!;
    const prevWidth = window.innerWidth;
    const prevHeight = window.innerHeight;
    Object.defineProperty(window, 'innerWidth', { configurable: true, value: 795 });
    Object.defineProperty(window, 'innerHeight', { configurable: true, value: 486 });

    // Simulate browser auto-scroll-on-focus when an offscreen lower button receives
    // `.focus()` without `{ preventScroll: true }`.
    const nativeFocus = HTMLElement.prototype.focus;
    const focusSpy = vi.spyOn(HTMLElement.prototype, 'focus').mockImplementation(function (
      this: HTMLElement,
      options?: FocusOptions,
    ) {
      if (!options?.preventScroll && this.classList.contains('scene-dialog__reveal')) {
        const dialog = this.closest<HTMLElement>('.scene-dialog');
        if (dialog) dialog.scrollTop = 280;
      }
      return nativeFocus.call(this, options);
    });

    try {
      render(<PalaceGame palace={algorithmsHouse} onExit={() => undefined} />);
      frames(50);
      fireEvent.click(screen.getByRole('button', { name: /Room 1(?!\d)/, hidden: true }));
      frames(600);

      const twoPointers = algorithmsHouse.rooms[0]!.scenes[0]!;
      expect(twoPointers.title).toBe('Two Pointers');

      const openTwoPointers = () => {
        fireEvent.click(
          screen.getByRole('button', { name: new RegExp(twoPointers.title), hidden: true }),
        );
        frames(50);
      };

      openTwoPointers();
      const dialog = screen.getByRole('dialog');
      expect(dialog.scrollTop).toBe(0);
      expect(document.activeElement).toBe(dialog);
      expect(screen.getByRole('heading', { name: 'Two Pointers' })).toBeTruthy();
      expect(screen.getByRole('button', { name: 'Close scene' })).toBeTruthy();
      expect(focusSpy).toHaveBeenCalledWith({ preventScroll: true });

      // Shift+Tab from the focused dialog container wraps cleanly inside the modal.
      fireEvent.keyDown(window, { key: 'Tab', shiftKey: true });
      expect(document.activeElement).toBe(
        screen.getByRole('button', { name: 'Return to the room' }),
      );

      // Closing and reopening starts back at the top with no scroll jump.
      dialog.scrollTop = 240;
      fireEvent.click(screen.getByRole('button', { name: 'Close scene' }));
      frames(50);
      openTwoPointers();
      const reopened = screen.getByRole('dialog');
      expect(reopened.scrollTop).toBe(0);
      expect(document.activeElement).toBe(reopened);

      // Reveal and Mark as remembered still work end-to-end.
      fireEvent.click(screen.getByRole('button', { name: 'Reveal the answer' }));
      frames(50);
      fireEvent.click(screen.getByRole('button', { name: 'Mark as remembered' }));
      frames(50);
      expect(document.activeElement).toBe(
        screen.getByRole('button', { name: 'Return to the room' }),
      );
    } finally {
      Object.defineProperty(window, 'innerWidth', { configurable: true, value: prevWidth });
      Object.defineProperty(window, 'innerHeight', { configurable: true, value: prevHeight });
    }
  });

  it('opens Array City Hash Brown Café Two Sum at the top and states distinct indices rather than distinct values', () => {
    const arrayCity = PALACES.find((candidate) => candidate.id === 'array-city')!;
    const hashBrownCafe = arrayCity.rooms[0]!;
    const twoSum = hashBrownCafe.scenes[0]!;
    expect(hashBrownCafe.name).toBe('Hash Brown Café');
    expect(twoSum.title).toBe('Two Sum');

    const prevWidth = window.innerWidth;
    const prevHeight = window.innerHeight;
    Object.defineProperty(window, 'innerWidth', { configurable: true, value: 795 });
    Object.defineProperty(window, 'innerHeight', { configurable: true, value: 486 });

    try {
      render(<PalaceGame palace={arrayCity} onExit={() => undefined} />);
      frames(50);
      fireEvent.click(screen.getByRole('button', { name: /Room 1(?!\d)/, hidden: true }));
      frames(600);

      fireEvent.click(
        screen.getByRole('button', { name: /ticket cubbies.*Two Sum/i, hidden: true }),
      );
      frames(50);

      const dialog = screen.getByRole('dialog');
      expect(dialog.scrollTop).toBe(0);
      expect(document.activeElement).toBe(dialog);
      expect(screen.getByRole('heading', { name: 'Two Sum' })).toBeTruthy();
      expect(screen.getByRole('button', { name: 'Close scene' })).toBeTruthy();
      expect(dialog.textContent).toContain('two distinct indices whose elements sum to the target');
      expect(dialog.textContent).not.toMatch(/two distinct values/i);
    } finally {
      Object.defineProperty(window, 'innerWidth', { configurable: true, value: prevWidth });
      Object.defineProperty(window, 'innerHeight', { configurable: true, value: prevHeight });
    }
  });
});
