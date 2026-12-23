// @vitest-environment happy-dom
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { PALACES } from '../palaces';
import PalacesPage from './PalacesPage';
import PlayPalacePage from './PlayPalacePage';

const broken = vi.hoisted(() => ({ banner: true, card: false, game: true }));
const crash = vi.hoisted(() => vi.fn());
const synced = vi.hoisted(() => ({ arrive: () => undefined as void }));

vi.mock('@/lib/telemetry/crashReporter', () => ({ reportCrash: crash }));
vi.mock('../components/FeaturedPalace', () => ({
  FeaturedPalace: () => {
    if (broken.banner) throw new Error('banner exploded');
    return <p>Featured banner</p>;
  },
}));
vi.mock('../components/PalaceCard', () => ({
  PalaceCard: ({ palace }: { readonly palace: { readonly name: string } }) => {
    if (broken.card) throw new Error('card exploded');
    return <p>{palace.name}</p>;
  },
}));
vi.mock('../progress', async (importOriginal) => ({
  ...(await importOriginal<object>()),
  subscribePalaceProgressHydration: (_palaces: unknown, onHydrated: () => void) => {
    synced.arrive = onHydrated;
    return () => undefined;
  },
}));
vi.mock('../game/PalaceGame', async () => {
  const { useState } = await import('react');
  return {
    default: function Game({ palace }: { readonly palace: { readonly name: string } }) {
      const [stumbled, setStumbled] = useState(false);
      if (broken.game || stumbled) throw new Error('game exploded');
      return (
        <button tabIndex={0} type="button" onClick={() => setStumbled(true)}>
          {`Walking ${palace.name}`}
        </button>
      );
    },
  };
});

function renderAt(path: string) {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <Routes>
        <Route path="/learn/memory/palaces" element={<PalacesPage />} />
        <Route path="/learn/memory/palaces/play/:worldId" element={<PlayPalacePage />} />
      </Routes>
    </MemoryRouter>,
  );
}

beforeEach(() => {
  broken.banner = true;
  broken.card = false;
  broken.game = true;
  crash.mockClear();
  window.localStorage.clear();
  vi.spyOn(console, 'error').mockImplementation(() => undefined);
});

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

describe('error isolation', () => {
  it('keeps the world picker working when the featured banner fails', () => {
    renderAt('/learn/memory/palaces');
    expect(screen.getByRole('alert').textContent).toContain('Could not show the featured journey.');
    expect(screen.getByRole('list', { name: 'Palaces' }).children).toHaveLength(PALACES.length);
    expect(crash).toHaveBeenCalledTimes(1);

    broken.banner = false;
    fireEvent.click(screen.getByRole('button', { name: 'Try again' }));
    expect(screen.getByText('Featured banner')).toBeTruthy();
  });

  it('retries the featured journey when synced progress arrives', () => {
    renderAt('/learn/memory/palaces');
    expect(screen.getByRole('alert').textContent).toContain('Could not show the featured journey.');

    broken.banner = false;
    act(() => synced.arrive());
    expect(screen.getByText('Featured banner')).toBeTruthy();
    expect(screen.queryByRole('alert')).toBeNull();
    expect(crash).toHaveBeenCalledTimes(1);
  });

  it('retries a failed world picker when the layout changes', () => {
    broken.banner = false;
    broken.card = true;
    renderAt('/learn/memory/palaces');
    expect(screen.getByRole('alert').textContent).toContain('Could not show Choose your world.');
    expect(screen.getByText('Featured banner')).toBeTruthy();
    expect(crash).toHaveBeenCalledWith(
      expect.objectContaining({ message: 'card exploded' }),
      expect.objectContaining({ tags: { panel: 'Choose your world' } }),
    );

    fireEvent.click(screen.getByRole('button', { name: 'List' }));
    expect(screen.queryByRole('alert')).toBeNull();
    expect(screen.getByRole('rowheader', { name: 'All worlds' })).toBeTruthy();
  });

  it('retries a failed world picker when synced progress arrives', () => {
    broken.banner = false;
    broken.card = true;
    renderAt('/learn/memory/palaces');
    expect(screen.getByRole('alert').textContent).toContain('Could not show Choose your world.');

    broken.card = false;
    act(() => synced.arrive());
    expect(screen.queryByRole('alert')).toBeNull();
    expect(screen.getByRole('list', { name: 'Palaces' }).children).toHaveLength(PALACES.length);
    expect(crash).toHaveBeenCalledTimes(1);
  });

  it('keeps the play page header and a way back when the game fails', () => {
    const palace = PALACES[0]!;
    renderAt(`/learn/memory/palaces/play/${palace.id}`);
    expect(screen.getByRole('heading', { level: 1, name: palace.name })).toBeTruthy();
    expect(screen.getByRole('alert').textContent).toContain(`Could not show ${palace.name}.`);
    const retry = screen.getByRole('button', { name: 'Try again' });
    expect(document.activeElement).toBe(retry);
    expect(retry.closest('[tabindex="-1"]')?.className).toContain('overflow-y-auto');
    expect(screen.getByRole('link', { name: 'Palace gallery' }).getAttribute('href')).toBe(
      '/learn/memory/palaces',
    );
    expect(crash).toHaveBeenCalledWith(
      expect.objectContaining({ message: 'game exploded' }),
      expect.objectContaining({ tags: { panel: palace.name } }),
    );

    broken.game = false;
    fireEvent.click(retry);
    expect(screen.getByText(`Walking ${palace.name}`)).toBeTruthy();
    expect(screen.queryByRole('alert')).toBeNull();
  });

  it('moves focus from a crashed walk to Try again, and back into the palace after it', () => {
    broken.game = false;
    const palace = PALACES[0]!;
    renderAt(`/learn/memory/palaces/play/${palace.id}`);
    const walk = screen.getByRole('button', { name: `Walking ${palace.name}` });
    walk.focus();
    fireEvent.click(walk);
    const retry = screen.getByRole('button', { name: 'Try again' });
    expect(document.activeElement).toBe(retry);

    fireEvent.click(retry);
    expect(document.activeElement).toBe(
      screen.getByRole('button', { name: `Walking ${palace.name}` }),
    );
  });

  it('moves focus to Try again when the walk crashes with focus already on the page', () => {
    broken.game = false;
    const palace = PALACES[0]!;
    renderAt(`/learn/memory/palaces/play/${palace.id}`);
    expect(document.activeElement).toBe(document.body);
    fireEvent.click(screen.getByRole('button', { name: `Walking ${palace.name}` }));
    expect(document.activeElement).toBe(screen.getByRole('button', { name: 'Try again' }));
  });
});
