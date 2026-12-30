// @vitest-environment happy-dom
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { PALACES } from '../palaces';
import { progressKey, sceneIdsOf } from '../progress';
import PalacesPage from './PalacesPage';
import PlayPalacePage from './PlayPalacePage';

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

function keydown(target: EventTarget, init: KeyboardEventInit): KeyboardEvent {
  const event = new KeyboardEvent('keydown', { bubbles: true, cancelable: true, ...init });
  target.dispatchEvent(event);
  return event;
}

beforeEach(() => window.localStorage.clear());
afterEach(() => {
  cleanup();
});

describe('world picker', () => {
  it('filters and sorts both layouts and totals only the shown worlds', () => {
    const palace = PALACES[1]!;
    window.localStorage.setItem(progressKey(palace.id), JSON.stringify(sceneIdsOf(palace)));
    renderAt('/learn/memory/palaces');
    fireEvent.change(screen.getByRole('combobox', { name: 'Sort palaces' }), {
      target: { value: 'remaining' },
    });
    expect(screen.getAllByRole('heading', { level: 3 })[0]?.textContent).toBe(palace.name);
    fireEvent.change(screen.getByRole('combobox', { name: 'Palace progress' }), {
      target: { value: 'complete' },
    });
    fireEvent.click(screen.getByRole('button', { name: 'List' }));
    expect(screen.getAllByRole('row')).toHaveLength(3);
    expect(screen.getByRole('rowheader', { name: 'Shown worlds' })).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: 'Reset' }));
    expect(screen.getAllByRole('row')).toHaveLength(PALACES.length + 2);
  });
  it('lists every palace with its rooms, scenes, and a way in', () => {
    renderAt('/learn/memory/palaces');
    expect(screen.getByText('Choose your world')).toBeTruthy();
    expect(screen.getByText('65')).toBeTruthy();
    expect(screen.getByText('memory scenes')).toBeTruthy();
    expect(screen.getByRole('region', { name: /^Choose your world/ })).toBeTruthy();
    expect(screen.getByRole('list', { name: 'Palaces' }).children).toHaveLength(PALACES.length);
    for (const palace of PALACES) {
      expect(screen.getByRole('heading', { level: 3, name: palace.name })).toBeTruthy();
      expect(
        screen.getByRole('progressbar', { name: `${palace.name}: scenes remembered` }),
      ).toBeTruthy();
    }
    const links = screen
      .getAllByRole('link', { name: /Walk this palace/ })
      .map((link) => link.getAttribute('href'));
    expect(links).toEqual(PALACES.map((palace) => `/learn/memory/palaces/play/${palace.id}`));
    expect(screen.getByRole('link', { name: 'Enter a palace' }).getAttribute('href')).toBe(
      `/learn/memory/palaces/play/${PALACES[0]!.id}`,
    );
  });

  it('resumes the last palace and shows what this device remembers', () => {
    const palace = PALACES[1]!;
    const [first, second] = sceneIdsOf(palace);
    window.localStorage.setItem('lb.erp.palaces.last-palace', palace.id);
    window.localStorage.setItem(progressKey(palace.id), JSON.stringify([first, second]));
    renderAt('/learn/memory/palaces');
    expect(screen.getByRole('link', { name: 'Continue journey' }).getAttribute('href')).toBe(
      `/learn/memory/palaces/play/${palace.id}`,
    );
    expect(screen.getByText('Last visited')).toBeTruthy();
    expect(screen.getByText(`2 / ${palace.sceneCount} remembered`)).toBeTruthy();
    expect(screen.getByRole('link', { name: 'Continue walking' })).toBeTruthy();
  });

  it('switches to a remembered list with totals', () => {
    const palace = PALACES[0]!;
    window.localStorage.setItem(progressKey(palace.id), JSON.stringify(sceneIdsOf(palace)));
    renderAt('/learn/memory/palaces');
    fireEvent.click(screen.getByRole('button', { name: 'List' }));
    cleanup();
    renderAt('/learn/memory/palaces');

    expect(screen.getByRole('button', { name: 'List' }).getAttribute('aria-pressed')).toBe('true');
    expect(screen.queryByRole('heading', { level: 3 })).toBeNull();
    const rows = screen.getAllByRole('row');
    expect(rows).toHaveLength(PALACES.length + 2);
    expect(screen.getByText('Complete')).toBeTruthy();
    expect(screen.getByRole('link', { name: `Continue ${palace.name}` }).getAttribute('href')).toBe(
      `/learn/memory/palaces/play/${palace.id}`,
    );
    expect(screen.getByRole('rowheader', { name: 'All worlds' })).toBeTruthy();
    expect(screen.getByText(`${palace.sceneCount} / 65`)).toBeTruthy();
  });

  it('updates the library display when a preference changes in another tab', () => {
    renderAt('/learn/memory/palaces');
    const key = 'lb.memory.view.palaces.layout';

    act(() => {
      window.localStorage.setItem(key, 'list');
      window.dispatchEvent(new StorageEvent('storage', { key, newValue: 'list' }));
    });

    expect(screen.getByRole('button', { name: 'List' }).getAttribute('aria-pressed')).toBe('true');
    expect(screen.getByRole('rowheader', { name: 'All worlds' })).toBeTruthy();
  });

  it('leaves the walk buttons out of print', () => {
    renderAt('/learn/memory/palaces');
    const enter = screen.getAllByRole('link', { name: /Walk this palace/ });
    expect(enter.every((link) => link.getAttribute('data-print') === 'hide')).toBe(true);
    fireEvent.click(screen.getByRole('button', { name: 'List' }));
    const walk = screen.getAllByRole('link', { name: /^Walk / });
    expect(walk.every((link) => link.closest('td')?.getAttribute('data-print') === 'hide')).toBe(
      true,
    );
  });

  it('hides the featured journey and the palace art from library preferences', () => {
    const { container } = renderAt('/learn/memory/palaces');
    expect(container.querySelectorAll('.palaces-card .palace-portrait')).toHaveLength(
      PALACES.length,
    );
    fireEvent.click(screen.getByRole('button', { name: 'Preferences' }));
    expect(screen.getByRole('group', { name: 'Palace library preferences' })).toBeTruthy();
    fireEvent.click(screen.getByRole('switch', { name: 'Featured journey' }));
    fireEvent.click(screen.getByRole('switch', { name: 'Palace art' }));

    expect(screen.queryByText('memory scenes')).toBeNull();
    expect(container.querySelector('.palace-portrait')).toBeNull();
    expect(screen.getByRole('link', { name: 'Enter a palace' })).toBeTruthy();
  });
});

describe('play page', () => {
  it('explains an unknown world', () => {
    renderAt('/learn/memory/palaces/play/atlantis');
    expect(screen.getByText('This palace does not exist')).toBeTruthy();
  });

  it('mounts the game, remembers the palace, and exits to the gallery', () => {
    const palace = PALACES[2]!;
    renderAt(`/learn/memory/palaces/play/${palace.id}`);
    expect(window.localStorage.getItem('lb.erp.palaces.last-palace')).toBe(palace.id);
    expect(screen.getByLabelText(/Walk Ada with W A S D/)).toBeTruthy();
    expect(screen.getByRole('list', { name: 'Palace room route' }).children).toHaveLength(
      palace.rooms.length,
    );
    fireEvent.click(screen.getByRole('button', { name: 'Return to palace gallery' }));
    expect(screen.getByText('Choose your world')).toBeTruthy();
  });

  it('moves only from the focused canvas and leaves modified keys to the app', () => {
    renderAt(`/learn/memory/palaces/play/${PALACES[1]!.id}`);
    const canvas = screen.getByLabelText(/Walk Ada with W A S D/);
    const input = document.createElement('input');
    document.body.append(input);

    act(() => input.focus());
    expect(keydown(input, { key: 'w' }).defaultPrevented).toBe(false);

    act(() => canvas.focus());
    expect(keydown(canvas, { key: 'w' }).defaultPrevented).toBe(true);
    expect(keydown(canvas, { key: 'ArrowLeft' }).defaultPrevented).toBe(true);
    expect(keydown(canvas, { key: 'k', code: 'KeyK', altKey: true }).defaultPrevented).toBe(false);
    expect(keydown(canvas, { key: 'w', metaKey: true }).defaultPrevented).toBe(false);
    expect(keydown(canvas, { key: '[' }).defaultPrevented).toBe(false);
    expect(keydown(canvas, { key: '?' }).defaultPrevented).toBe(false);
    input.remove();
  });
});

describe('room chrome', () => {
  const resolvePath = (path: string) => fileURLToPath(new URL(path, import.meta.url).href);
  const read = (path: string) => readFileSync(resolvePath(path), 'utf8');
  const readCss = (filePath: string): string => {
    const dir = dirname(filePath);
    return readFileSync(filePath, 'utf8').replace(
      /^@import\s+['"](\.\/[^'"]+)['"];[ \t]*$/gm,
      (_, rel: string) => readCss(join(dir, rel)).trimEnd(),
    );
  };
  const game = `${read('../game/PalaceGame.tsx')}\n${read('../game/PalaceHudOverlays.tsx')}`;
  const styles = readCss(resolvePath('../palaces.css'));
  const library = read('../library.css');
  const portrait = read('../portrait.css');

  it('keeps the room HUD and object list compact and closed by default', () => {
    expect(game).toMatch(/<details[\s\S]*?className="palace-game__room-hud"/);
    expect(game).toMatch(/<details[\s\S]*?className="palace-game__scene-list"/);
    expect(game).not.toMatch(/className="palace-game__room-hud"[^>]*\sopen(?:=|\s|>)/);
    expect(game).not.toMatch(/className="palace-game__scene-list"[^>]*\sopen(?:=|\s|>)/);
    expect(styles).toMatch(/\.palace-game__scene-list\s*\{[\s\S]*?width:\s*44px;/);
    expect(styles).toMatch(/@container palace-game \(max-height:\s*760px\)/);
  });

  it.each([
    ['palaces.css', styles],
    ['library.css', library],
    ['portrait.css', portrait],
  ])('scopes every rule in %s to the module and keeps the game inside the page', (_, css) => {
    const selectors = css
      .replace(/\/\*[\s\S]*?\*\//g, '')
      .replace(/@keyframes[^{]+\{(?:[^{}]*\{[^{}]*\})*[^{}]*\}/g, '')
      .replace(/@(?:media|supports|container)[^{]*\{/g, '{')
      .match(/[^{}@;]+(?=\{)/g)!
      .flatMap((group) => group.split(','))
      .map((selector) => selector.trim())
      .filter(Boolean);
    expect(selectors.filter((selector) => !selector.startsWith('.erp-palaces'))).toEqual([]);
    expect(css).not.toMatch(/position:\s*fixed/);
    expect(css).not.toMatch(/\d(?:s|d)?vh\b/);
  });
});
