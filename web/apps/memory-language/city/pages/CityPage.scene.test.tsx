// @vitest-environment happy-dom
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import CityPage from './CityPage';

const scene = vi.hoisted(() => ({ failRenderer: false, motion: [] as boolean[] }));

vi.mock('@react-three/fiber', async () => {
  const React = await import('react');
  return {
    Canvas: ({ children }: { children: React.ReactNode }) => {
      if (scene.failRenderer) throw new Error('Error creating WebGL context.');
      return React.createElement('div', { 'data-testid': 'canvas' }, children);
    },
    useThree: () => ({
      camera: { position: { set: () => {} }, zoom: 1, updateProjectionMatrix: () => {} },
      invalidate: () => {},
      scene: { traverse: () => {} },
      gl: { domElement: null },
    }),
  };
});
vi.mock('@react-three/drei', () => ({ OrbitControls: () => null }));
vi.mock('@linearbits/rooms-3d/kitRooms', async () => {
  const React = await import('react');
  const { RoomMotionContext } = await import('@linearbits/rooms-3d/shared/useActiveFrame');
  const KitRoom = () => {
    scene.motion.push(React.useContext(RoomMotionContext));
    return null;
  };
  return { BIG_O_CITY_KIT_ROOMS: new Proxy({}, { get: () => KitRoom }) };
});

let visibility: DocumentVisibilityState = 'visible';

beforeEach(() => {
  window.localStorage.clear();
  vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue({
    getExtension: () => null,
  } as unknown as RenderingContext);
  vi.spyOn(document, 'visibilityState', 'get').mockImplementation(() => visibility);
});

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
  scene.failRenderer = false;
  scene.motion = [];
  visibility = 'visible';
});

function renderCity(chamber = 'city-hash-market') {
  return render(
    <MemoryRouter initialEntries={[`/learn/memory/city?chamber=${chamber}`]}>
      <CityPage />
    </MemoryRouter>,
  );
}

describe('the city scene', () => {
  it('shows a status without mounting the renderer when WebGL is unavailable', () => {
    vi.mocked(HTMLCanvasElement.prototype.getContext).mockReturnValue(null);
    renderCity();
    expect(screen.getByRole('status').textContent).toContain('3D is unavailable');
    expect(screen.queryByRole('alert')).toBeNull();
    expect(screen.queryByTestId('canvas')).toBeNull();
  });

  it('keeps the guide when the renderer fails and tries again in the next district', () => {
    vi.spyOn(console, 'error').mockImplementation(() => {});
    scene.failRenderer = true;
    renderCity();
    expect(screen.getByRole('alert').textContent).toBe(
      'This device could not draw the 3D room. The district guide is still available.',
    );
    expect(screen.queryByText('Preparing the room…')).toBeNull();
    expect(screen.getByRole('heading', { level: 2, name: 'Hash Map' })).toBeTruthy();

    scene.failRenderer = false;
    fireEvent.click(screen.getByRole('button', { name: 'Next district' }));
    expect(screen.getByTestId('canvas')).toBeTruthy();
    expect(screen.queryByRole('alert')).toBeNull();
  });

  it('checks again on reopening the city after a temporary WebGL failure', () => {
    const getContext = vi.mocked(HTMLCanvasElement.prototype.getContext);
    getContext.mockReturnValueOnce(null).mockReturnValueOnce(null);
    const first = renderCity();
    expect(screen.getByRole('status').textContent).toContain('3D is unavailable');
    first.unmount();
    renderCity();
    expect(screen.getByTestId('canvas')).toBeTruthy();
  });

  it('lets the district move only while the tab is visible', () => {
    renderCity();
    expect(screen.getByTestId('canvas')).toBeTruthy();
    expect(scene.motion.at(-1)).toBe(true);

    visibility = 'hidden';
    act(() => {
      document.dispatchEvent(new Event('visibilitychange'));
    });
    expect(scene.motion.at(-1)).toBe(false);
  });
});
