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
vi.mock('./roomRenderer', () => ({ renderRoom: () => undefined }));
vi.mock('./hallwayRenderer', () => ({ renderHallway: () => undefined }));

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
});
