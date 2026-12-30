// @vitest-environment happy-dom
import { cleanup, fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import { MemoryRouter, Route, Routes, useLocation } from 'react-router-dom';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { createTestRuntime } from '@/lib/runtime/createAppRuntime';
import { RuntimeProvider } from '@/lib/runtime/RuntimeContext';
import type { GalleryRoom, RoomSpec } from '../lib/catalog';
import CityPage from './CityPage';
import GrammarPage from './GrammarPage';
import RoomDetailPage from './RoomDetailPage';
import RoomLibraryPage from './RoomLibraryPage';

const ROOMS: GalleryRoom[] = [
  {
    id: 'two-sum-sorted',
    title: 'two sum sorted',
    courseId: 'arrays',
    setting: 'pantry-run',
    pattern: 'Opposing two pointers',
    complexity: 'O(n)',
    scene: 'sum too big, right steps in',
    imageKeys: ['memory-scenes/two.webp'],
  },
  {
    id: 'max-heap',
    title: 'max heap',
    courseId: 'heaps',
    setting: 'junk-yard',
    pattern: 'Heap sift-up',
    complexity: 'O(log n)',
    imageKeys: ['memory-scenes/heap.webp'],
  },
];

const SPEC: RoomSpec = {
  id: 'max-heap',
  setting: 'junk-yard',
  settingLine: 'A junkyard crane lifts the heaviest crate to the top.',
  data: 'push 3, 9, 4; pop → 9',
  turn: 'The crane, not the pile.',
  oddity: 'The lightest crate sinks on its own.',
  trap: null,
  climb: { complexity: 'O(log n)' },
  tone: { register: 'steady craft' },
  probe: { means: 'sift up after push, sift down after pop' },
};

const GRAMMAR =
  '# The Memory Room Grammar — v2.18\n\nIntro.\n\n## 1. Prime Rules\n\n- **Walkable.** A room.\n\n### 1.1 Doors\n\nA door.\n\n## 2. The Room Sentence\n\n| Slot | Encodes |\n| --- | --- |\n| **SETTING** | furniture |\n';

function json(body: unknown): Response {
  return new Response(JSON.stringify(body), { headers: { 'content-type': 'application/json' } });
}

beforeEach(() => {
  window.localStorage.clear();
  vi.stubGlobal(
    'fetch',
    vi.fn(async (input: RequestInfo | URL) => {
      const url = String(input);
      if (url.endsWith('/data/rooms.json')) return json(ROOMS);
      if (url.includes('/api/learn/memory-rooms/max-heap'))
        return json({ itemId: 'max-heap', spec: SPEC });
      if (url.endsWith('/grammar.md')) {
        return new Response(GRAMMAR, { headers: { 'content-type': 'text/markdown' } });
      }
      return new Response('', { status: 404 });
    }),
  );
});

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

function Search() {
  return <output data-testid="search">{useLocation().search}</output>;
}

function renderAt(path: string) {
  const runtime = createTestRuntime();
  return render(
    <RuntimeProvider runtime={runtime}>
      <MemoryRouter initialEntries={[path]}>
        <Routes>
          <Route path="/learn/memory/city" element={<CityPage />} />
          <Route path="/learn/memory/city/rooms" element={<RoomLibraryPage />} />
          <Route path="/learn/memory/city/rooms/:slug" element={<RoomDetailPage />} />
          <Route path="/learn/memory/city/grammar" element={<GrammarPage />} />
        </Routes>
        <Search />
      </MemoryRouter>
    </RuntimeProvider>,
  );
}

describe('the city', () => {
  it('searches the district route and conceals clues until revealed', () => {
    renderAt('/learn/memory/city?chamber=city-hash-market');
    fireEvent.click(screen.getByRole('button', { name: 'Test recall' }));
    expect(screen.queryByText('Complexity')).toBeNull();
    fireEvent.click(screen.getByRole('button', { name: 'Reveal clues' }));
    expect(screen.getByText('Complexity')).toBeTruthy();
    fireEvent.change(screen.getByRole('searchbox', { name: 'Search districts' }), {
      target: { value: 'The Core' },
    });
    expect(screen.queryByRole('button', { name: /Hash Map/ })).toBeNull();
    fireEvent.click(screen.getByRole('button', { name: /The Core/ }));
    expect(screen.getByRole('button', { name: 'Reveal clues' })).toBeTruthy();
  });
  it('folds the route list in the guide', () => {
    renderAt('/learn/memory/city?chamber=city-hash-market');
    const route = screen.getByRole('button', { name: /^Route/ });
    expect(screen.getByRole('navigation', { name: 'Choose a district' })).toBeTruthy();
    fireEvent.click(route);
    expect(route.getAttribute('aria-expanded')).toBe('false');
    expect(screen.queryByRole('navigation', { name: 'Choose a district' })).toBeNull();
    expect(screen.getByRole('heading', { level: 2, name: 'Hash Map' })).toBeTruthy();
  });

  it('keeps the district guide when WebGL is unavailable and walks the route', () => {
    renderAt('/learn/memory/city?chamber=city-hash-market');
    expect(screen.getByText(/3D is unavailable on this device/)).toBeTruthy();
    expect(screen.getByRole('heading', { level: 2, name: 'Hash Map' })).toBeTruthy();
    expect(screen.getByText('District 3 of 16')).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: 'Next district' }));
    expect(screen.getByTestId('search').textContent).toBe('?chamber=city-donut-diner');
    fireEvent.click(screen.getByRole('button', { name: /The Core/ }));
    expect(screen.getByText('District 16 of 16')).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: 'Next district' }));
    expect(screen.getByText('District 1 of 16')).toBeTruthy();
  });

  it('steps districts with the arrow keys the header buttons name', () => {
    renderAt('/learn/memory/city?chamber=city-hash-market');
    expect(
      screen.getByRole('button', { name: 'Previous district' }).getAttribute('aria-keyshortcuts'),
    ).toBe('ArrowLeft');
    expect(
      screen.getByRole('button', { name: 'Next district' }).getAttribute('aria-keyshortcuts'),
    ).toBe('ArrowRight');
    fireEvent.keyDown(document.body, { key: 'ArrowRight' });
    expect(screen.getByTestId('search').textContent).toBe('?chamber=city-donut-diner');
    fireEvent.keyDown(document.body, { key: 'ArrowLeft' });
    expect(screen.getByText('District 3 of 16')).toBeTruthy();
  });

  it('remembers a closed guide', () => {
    renderAt('/learn/memory/city');
    fireEvent.click(screen.getByRole('button', { name: 'Guide' }));
    expect(screen.queryByRole('complementary', { name: 'District guide' })).toBeNull();
    expect(window.localStorage.getItem('lb.erp.big-o-city.guide')).toBe('closed');
  });
});

describe('the room library', () => {
  it('searches rooms and links each to its detail page', async () => {
    renderAt('/learn/memory/city/rooms?q=heap');
    const link = await screen.findByRole('link', { name: /max heap/ });
    expect(link.getAttribute('href')).toBe('/learn/memory/city/rooms/max-heap');
    expect(screen.queryByRole('link', { name: /two sum sorted/ })).toBeNull();
    expect(screen.getByText('1 room')).toBeTruthy();
    expect(screen.queryByText('sum too big, right steps in')).toBeNull();
    fireEvent.change(screen.getByRole('searchbox', { name: 'Search rooms' }), {
      target: { value: '' },
    });
    expect(await screen.findByText('2 rooms')).toBeTruthy();
    expect(screen.getByText('sum too big, right steps in')).toBeTruthy();
  });

  it('lists rooms as rows and keeps to bookmarked ones on request', async () => {
    window.localStorage.setItem('lb.erp.big-o-city.bookmarks', JSON.stringify(['max-heap']));
    renderAt('/learn/memory/city/rooms');
    expect(await screen.findByText('2 rooms')).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: 'List' }));
    const table = screen.getByRole('table');
    expect(within(table).getAllByRole('row')).toHaveLength(3);
    expect(within(table).getByRole('link', { name: 'max heap' }).getAttribute('href')).toBe(
      '/learn/memory/city/rooms/max-heap',
    );
    fireEvent.click(screen.getByRole('switch', { name: 'Bookmarked only' }));
    expect(screen.getByText('1 room')).toBeTruthy();
    expect(screen.queryByRole('link', { name: 'two sum sorted' })).toBeNull();
  });

  it('sorts the list by a column and keeps the order in the link', async () => {
    renderAt('/learn/memory/city/rooms');
    await screen.findByText('2 rooms');
    fireEvent.click(screen.getByRole('button', { name: 'List' }));
    const table = screen.getByRole('table', { name: 'Rooms' });
    const roomNames = () =>
      within(table)
        .getAllByRole('link')
        .map((link) => link.textContent);
    expect(roomNames()).toEqual(['two sum sorted', 'max heap']);
    fireEvent.click(within(table).getByRole('button', { name: 'Room' }));
    expect(screen.getByTestId('search').textContent).toBe('?sort=title');
    expect(roomNames()).toEqual(['max heap', 'two sum sorted']);
    expect(
      within(table).getByRole('columnheader', { name: /Room/ }).getAttribute('aria-sort'),
    ).toBe('ascending');
    fireEvent.click(within(table).getByRole('button', { name: 'Paintings' }));
    expect(screen.getByTestId('search').textContent).toBe('?sort=paintings');
    fireEvent.click(within(table).getByRole('button', { name: 'Paintings' }));
    expect(screen.getByTestId('search').textContent).toBe('?sort=-paintings');
    fireEvent.click(within(table).getByRole('button', { name: 'Paintings' }));
    expect(screen.getByTestId('search').textContent).toBe('');
    expect(roomNames()).toEqual(['two sum sorted', 'max heap']);
  });

  it('names and changes the card order from a sort menu', async () => {
    renderAt('/learn/memory/city/rooms?sort=title');
    await screen.findByText('2 rooms');
    const cardRooms = () =>
      within(screen.getByRole('list', { name: 'Rooms' }))
        .getAllByRole('link')
        .map((link) => link.getAttribute('href'));
    const sortMenu = screen.getByRole<HTMLSelectElement>('combobox', { name: 'Sort' });
    expect(sortMenu.value).toBe('title');
    expect(cardRooms()).toEqual([
      '/learn/memory/city/rooms/max-heap',
      '/learn/memory/city/rooms/two-sum-sorted',
    ]);
    expect(
      within(screen.getByRole('group', { name: 'Find rooms' })).getByRole('combobox', {
        name: 'Sort',
      }),
    ).toBe(sortMenu);
    expect(sortMenu.selectedOptions[0]?.textContent).toBe('Room, A to Z');
    fireEvent.change(sortMenu, { target: { value: '' } });
    expect(screen.getByTestId('search').textContent).toBe('');
    expect(cardRooms()).toEqual([
      '/learn/memory/city/rooms/two-sum-sorted',
      '/learn/memory/city/rooms/max-heap',
    ]);
    fireEvent.change(sortMenu, { target: { value: '-paintings' } });
    expect(screen.getByTestId('search').textContent).toBe('?sort=-paintings');
    fireEvent.click(screen.getByRole('button', { name: 'List' }));
    expect(screen.queryByRole('combobox', { name: 'Sort' })).toBeNull();
  });

  it('filters while typing and writes the search to the link once typing rests', async () => {
    renderAt('/learn/memory/city/rooms');
    await screen.findByText('2 rooms');
    fireEvent.change(screen.getByRole('searchbox', { name: 'Search rooms' }), {
      target: { value: 'heap' },
    });
    expect(await screen.findByText('1 room')).toBeTruthy();
    await waitFor(() => expect(screen.getByTestId('search').textContent).toBe('?q=heap'));
    fireEvent.change(screen.getByRole('combobox', { name: /Course/ }), {
      target: { value: 'heaps' },
    });
    expect(screen.getByTestId('search').textContent).toBe('?q=heap&course=heaps');
  });

  it('hands focus to the bookmarked switch after showing every room', async () => {
    window.localStorage.setItem('lb.erp.big-o-city.bookmarks', JSON.stringify(['max-heap']));
    renderAt('/learn/memory/city/rooms?q=two');
    expect(await screen.findByText('1 room')).toBeTruthy();
    const bookmarkedOnly = screen.getByRole('switch', { name: 'Bookmarked only' });
    fireEvent.click(bookmarkedOnly);
    expect(screen.getByText('No bookmarked rooms here')).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: 'Show every room' }));
    expect(screen.queryByText('No bookmarked rooms here')).toBeNull();
    expect(screen.getByRole('link', { name: /two sum sorted/ })).toBeTruthy();
    expect(bookmarkedOnly.getAttribute('aria-checked')).toBe('false');
    expect(document.activeElement).toBe(bookmarkedOnly);
  });

  it('hands focus to the search box when no bookmark is left to switch back to', async () => {
    window.localStorage.setItem('lb.erp.big-o-city.bookmarks', JSON.stringify(['max-heap']));
    const first = renderAt('/learn/memory/city/rooms');
    await screen.findByText('2 rooms');
    fireEvent.click(screen.getByRole('switch', { name: 'Bookmarked only' }));
    first.unmount();
    window.localStorage.removeItem('lb.erp.big-o-city.bookmarks');
    renderAt('/learn/memory/city/rooms');
    expect(await screen.findByText('No bookmarked rooms here')).toBeTruthy();
    const showAll = screen.getByRole('button', { name: 'Show every room' });
    showAll.focus();
    fireEvent.click(showAll);
    expect(screen.queryByText('No bookmarked rooms here')).toBeNull();
    expect(
      screen.getByRole<HTMLButtonElement>('switch', { name: 'Bookmarked only' }).disabled,
    ).toBe(true);
    expect(document.activeElement).toBe(screen.getByRole('searchbox', { name: 'Search rooms' }));
  });

  it('offers to clear a search that hides every bookmarked room', async () => {
    window.localStorage.setItem('lb.erp.big-o-city.bookmarks', JSON.stringify(['max-heap']));
    renderAt('/learn/memory/city/rooms?q=two');
    expect(await screen.findByText('1 room')).toBeTruthy();
    fireEvent.click(screen.getByRole('switch', { name: 'Bookmarked only' }));
    expect(screen.getByText('No bookmarked rooms here')).toBeTruthy();
    expect(screen.getByRole('button', { name: 'Show every room' })).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: 'Clear the search' }));
    expect(await screen.findByRole('link', { name: /max heap/ })).toBeTruthy();

    const search = screen.getByRole('searchbox', { name: 'Search rooms' });
    expect(document.activeElement).toBe(search);
    fireEvent.change(search, { target: { value: 'atlantis' } });
    expect(await screen.findByText('No rooms match this search')).toBeTruthy();
    const clear = screen.getByRole('button', { name: 'Clear the search' });
    clear.focus();
    fireEvent.click(clear);
    expect(screen.getByTestId('search').textContent).toBe('');
    expect(document.activeElement).toBe(search);
  });

  it('jumps to the room search with /', async () => {
    renderAt('/learn/memory/city/rooms');
    await screen.findByText('2 rooms');
    fireEvent.keyDown(document.body, { key: '/' });
    expect(document.activeElement).toBe(screen.getByRole('searchbox', { name: 'Search rooms' }));
  });

  it('offers the bookmarked filter only once a room is bookmarked', async () => {
    renderAt('/learn/memory/city/rooms');
    await screen.findByText('2 rooms');
    expect(screen.getByRole('switch', { name: 'Bookmarked only' }).hasAttribute('disabled')).toBe(
      true,
    );
  });

  it('shows one room with its meaning and paintings', async () => {
    renderAt('/learn/memory/city/rooms/max-heap');
    expect(await screen.findByRole('heading', { level: 2, name: SPEC.settingLine })).toBeTruthy();
    expect(screen.getByText(SPEC.probe.means)).toBeTruthy();
    expect(screen.getByText('Scene').nextElementSibling?.textContent).toBe(SPEC.turn);
    expect(screen.queryByText('The turn')).toBeNull();
    expect(screen.getByRole('img', { name: 'max heap room, painting 1' }).getAttribute('src')).toBe(
      '/catalog/memory-scenes/heap.webp',
    );
    expect(screen.getByRole('region', { name: /Room painting/ })).toBeTruthy();
    expect(screen.getByRole('link', { name: /Practice in Coding Studio/ })).toBeTruthy();
    expect(screen.getByRole('link', { name: /Open in Memory House/ })).toBeTruthy();
    expect(screen.queryByRole('link', { name: /Read the room spec/ })).toBeNull();
  });

  it('reads the room spec from the paywalled Learn endpoint and shows the lock when refused', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn(async (input: RequestInfo | URL) => {
        const url = String(input);
        if (url.endsWith('/data/rooms.json')) return json(ROOMS);
        if (url.includes('/api/learn/memory-rooms/')) {
          return new Response(JSON.stringify({ error: 'Pro required' }), {
            status: 402,
            headers: { 'content-type': 'application/json' },
          });
        }
        return new Response('', { status: 404 });
      }),
    );
    renderAt('/learn/memory/city/rooms/max-heap');
    expect(await screen.findByText('This room opens with LinearBits Pro')).toBeTruthy();
    expect(screen.queryByText(SPEC.probe.means)).toBeNull();
  });

  it('drops the previous room while the next one loads', async () => {
    renderAt('/learn/memory/city/rooms/max-heap');
    await screen.findByRole('heading', { level: 2, name: SPEC.settingLine });
    fireEvent.click(screen.getByRole('link', { name: /Previous room/ }));
    expect(screen.queryByRole('heading', { level: 2, name: SPEC.settingLine })).toBeNull();
    expect(screen.queryByRole('link', { name: /Next room/ })).toBeNull();
    expect(await screen.findByText('This room is not in the library')).toBeTruthy();
  });

  it('steps to the neighbouring room with the arrow keys', async () => {
    renderAt('/learn/memory/city/rooms/max-heap');
    await screen.findByRole('heading', { level: 2, name: SPEC.settingLine });
    expect(
      screen.getByRole('link', { name: /Previous room/ }).getAttribute('aria-keyshortcuts'),
    ).toBe('ArrowLeft');
    fireEvent.keyDown(document.body, { key: 'ArrowRight' });
    expect(screen.getByRole('heading', { level: 2, name: SPEC.settingLine })).toBeTruthy();
    expect(screen.queryByRole('link', { name: /Next room/ })).toBeNull();
    fireEvent.keyDown(document.body, { key: 'ArrowLeft' });
    expect(await screen.findByText('This room is not in the library')).toBeTruthy();
  });

  it('explains a room that is not in the library', async () => {
    renderAt('/learn/memory/city/rooms/atlantis');
    expect(await screen.findByText('This room is not in the library')).toBeTruthy();
  });
});

describe('the grammar', () => {
  it('renders the document with a contents rail', async () => {
    renderAt('/learn/memory/city/grammar');
    expect(await screen.findByRole('heading', { level: 2, name: '1. Prime Rules' })).toBeTruthy();
    expect(screen.getByRole('table')).toBeTruthy();
    const contents = screen.getByRole('navigation', { name: 'Grammar contents' });
    expect(contents.textContent).toContain('2. The Room Sentence');
    fireEvent.change(screen.getByRole('searchbox', { name: 'Find a section' }), {
      target: { value: 'sentence' },
    });
    expect(contents.textContent).not.toContain('Prime Rules');
  });

  it('moves focus to the section a contents entry opens', async () => {
    renderAt('/learn/memory/city/grammar');
    await screen.findByRole('heading', { level: 2, name: '1. Prime Rules' });
    const contents = screen.getByRole('navigation', { name: 'Grammar contents' });
    expect(contents.getAttribute('data-print')).toBe('hide');
    fireEvent.click(within(contents).getByRole('link', { name: '2. The Room Sentence' }));
    const heading = screen.getByRole('heading', { level: 2, name: '2. The Room Sentence' });
    expect(document.activeElement).toBe(heading);
    expect(screen.getByTestId('search').textContent).toBe('?section=2-the-room-sentence');
    expect(heading.hasAttribute('data-landing')).toBe(true);
    screen.getByRole('searchbox', { name: 'Find a section' }).focus();
    await waitFor(() => expect(heading.hasAttribute('data-landing')).toBe(false));
  });

  it('moves focus to the section an in-document link names', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn(
        async () =>
          new Response('## Rules\n\nSee [the doors](#doors).\n\n## Doors\n\nA door.\n', {
            headers: { 'content-type': 'text/markdown' },
          }),
      ),
    );
    renderAt('/learn/memory/city/grammar');
    const link = await screen.findByRole('link', { name: 'the doors' });
    expect(link.getAttribute('href')).toBe('#boc-grammar-doors');
    fireEvent.click(link);
    const heading = screen.getByRole('heading', { level: 2, name: 'Doors' });
    expect(document.activeElement).toBe(heading);
    expect(heading.hasAttribute('data-landing')).toBe(true);
  });

  it('counts the sections a filter finds for screen readers', async () => {
    renderAt('/learn/memory/city/grammar');
    await screen.findByRole('heading', { level: 2, name: '1. Prime Rules' });
    const contents = screen.getByRole('navigation', { name: 'Grammar contents' });
    expect(within(contents).getByRole('status').textContent).toBe('');
    fireEvent.change(screen.getByRole('searchbox', { name: 'Find a section' }), {
      target: { value: 'r' },
    });
    expect(within(contents).getByRole('status').textContent).toBe('3 sections');
  });

  it('says a document without headings has no sections', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn(
        async () =>
          new Response('Just a paragraph.', { headers: { 'content-type': 'text/plain' } }),
      ),
    );
    renderAt('/learn/memory/city/grammar');
    expect(await screen.findByText('Just a paragraph.')).toBeTruthy();
    expect(screen.getByText('This document has no sections')).toBeTruthy();
    expect(screen.queryByText('No section matches')).toBeNull();
  });

  it('keeps the page title as the only level-1 heading', async () => {
    renderAt('/learn/memory/city/grammar');
    expect(
      await screen.findByRole('heading', { level: 2, name: 'The Memory Room Grammar — v2.18' }),
    ).toBeTruthy();
    expect(screen.getAllByRole('heading', { level: 1 }).map((h) => h.textContent)).toEqual([
      'Memory Language grammar',
    ]);
  });

  it('offers the contents toggle once the grammar loads and clears a filter that finds nothing', async () => {
    renderAt('/learn/memory/city/grammar');
    expect(screen.queryByRole('button', { name: 'Contents' })).toBeNull();
    await screen.findByRole('heading', { level: 2, name: '1. Prime Rules' });
    expect(screen.getByRole('button', { name: 'Contents' })).toBeTruthy();
    const search = screen.getByRole('searchbox', { name: 'Find a section' });
    fireEvent.change(search, { target: { value: 'nowhere' } });
    expect(screen.getByText('No section matches')).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: 'Clear the filter' }));
    const contents = screen.getByRole('navigation', { name: 'Grammar contents' });
    expect(contents.textContent).toContain('1. Prime Rules');
    expect(document.activeElement).toBe(search);
  });

  it('folds the outline to chapters and hides the rail until / asks for it', async () => {
    renderAt('/learn/memory/city/grammar');
    await screen.findByRole('heading', { level: 2, name: '1. Prime Rules' });
    const contents = screen.getByRole('navigation', { name: 'Grammar contents' });
    expect(contents.textContent).toContain('1.1 Doors');
    fireEvent.keyDown(document.body, { key: '/' });
    expect(document.activeElement).toBe(screen.getByRole('searchbox', { name: 'Find a section' }));
    fireEvent.click(within(contents).getByRole('switch', { name: 'Subsections' }));
    expect(contents.textContent).not.toContain('1.1 Doors');
    expect(contents.textContent).toContain('2. The Room Sentence');

    fireEvent.click(screen.getByRole('button', { name: 'Contents' }));
    expect(screen.queryByRole('navigation', { name: 'Grammar contents' })).toBeNull();
    expect(screen.getByRole('heading', { level: 2, name: '1. Prime Rules' })).toBeTruthy();
    fireEvent.keyDown(document.body, { key: '/' });
    expect(document.activeElement).toBe(screen.getByRole('searchbox', { name: 'Find a section' }));
  });

  it('keeps a closed rail closed when / is pressed before the grammar loads', async () => {
    const first = renderAt('/learn/memory/city/grammar');
    await screen.findByRole('heading', { level: 2, name: '1. Prime Rules' });
    fireEvent.click(screen.getByRole('button', { name: 'Contents' }));
    first.unmount();

    let finish: (response: Response) => void = () => undefined;
    vi.stubGlobal(
      'fetch',
      vi.fn(
        () =>
          new Promise<Response>((resolve) => {
            finish = resolve;
          }),
      ),
    );
    renderAt('/learn/memory/city/grammar');
    fireEvent.keyDown(document.body, { key: '/' });
    finish(new Response(GRAMMAR, { headers: { 'content-type': 'text/markdown' } }));
    await screen.findByRole('heading', { level: 2, name: '1. Prime Rules' });
    expect(screen.queryByRole('navigation', { name: 'Grammar contents' })).toBeNull();
    expect(screen.getByRole('button', { name: 'Contents' }).getAttribute('aria-pressed')).toBe(
      'false',
    );
  });
});
