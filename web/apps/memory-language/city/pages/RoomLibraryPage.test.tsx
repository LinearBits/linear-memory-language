// @vitest-environment happy-dom
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { MemoryRouter, Route, Routes, useLocation } from 'react-router-dom';
import { afterEach, describe, expect, it, vi } from 'vitest';
import type { GalleryRoom } from '../lib/catalog';
import RoomLibraryPage from './RoomLibraryPage';

const catalog = vi.hoisted(() => ({
  load: vi.fn<() => Promise<readonly GalleryRoom[]>>(),
}));

vi.mock('../lib/catalog', async (importOriginal) => ({
  ...(await importOriginal<typeof import('../lib/catalog')>()),
  loadRoomCatalog: catalog.load,
}));

const ROOM: GalleryRoom = {
  id: 'max-heap',
  title: 'max heap',
  courseId: 'heaps',
  setting: 'junk-yard',
  pattern: 'Heap sift-up',
  complexity: 'O(log n)',
  imageKeys: [],
};

afterEach(() => {
  cleanup();
  catalog.load.mockReset();
  vi.restoreAllMocks();
  window.localStorage.clear();
});

function Destination() {
  return <p>{useLocation().pathname}</p>;
}

function renderLibrary(path = '/learn/memory/city/rooms') {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <Routes>
        <Route path="/learn/memory/city/rooms" element={<RoomLibraryPage />} />
        <Route path="*" element={<Destination />} />
      </Routes>
    </MemoryRouter>,
  );
}

describe('the room library page', () => {
  it('restores a painted-only link, resets the filters and picks from visible rooms', async () => {
    const painted = { ...ROOM, id: 'min-heap', title: 'min heap', imageKeys: ['one'] };
    catalog.load.mockResolvedValue([ROOM, painted]);
    renderLibrary('/learn/memory/city/rooms?art=painted&course=heaps');
    expect(await screen.findByRole('link', { name: /min heap/ })).toBeTruthy();
    expect(screen.queryByRole('link', { name: /max heap/ })).toBeNull();
    fireEvent.click(screen.getByRole('button', { name: 'Reset filters' }));
    expect(await screen.findByRole('link', { name: /max heap/ })).toBeTruthy();
    fireEvent.click(screen.getByRole('switch', { name: 'With paintings' }));
    fireEvent.click(screen.getByRole('button', { name: 'Random room' }));
    expect(await screen.findByText(/\/min-heap$/)).toBeTruthy();
  });
  it('says the library is empty, not that a search found nothing, when the catalog has no rooms', async () => {
    catalog.load.mockResolvedValue([]);
    renderLibrary();
    expect(await screen.findByText('The library has no rooms yet')).toBeTruthy();
    expect(screen.queryByText('No rooms match this search')).toBeNull();
    expect(screen.getByRole('status').textContent).toBe('0 rooms');
  });

  it('offers a retry when the catalog fails and shows the rooms once it loads', async () => {
    vi.spyOn(console, 'error').mockImplementation(() => {});
    catalog.load.mockRejectedValueOnce(new Error('offline')).mockResolvedValue([ROOM]);
    renderLibrary();
    expect(await screen.findByText('The room library could not be loaded')).toBeTruthy();
    expect(screen.getByRole('status').textContent).toBe('');
    fireEvent.click(screen.getByRole('button', { name: 'Try again' }));
    expect(await screen.findByRole('link', { name: /max heap/ })).toBeTruthy();
    expect(screen.getByRole('status').textContent).toBe('1 room');
    expect(catalog.load).toHaveBeenCalledTimes(2);
  });

  it('shows the search and course from the link in the toolbar', async () => {
    catalog.load.mockResolvedValue([ROOM]);
    renderLibrary('/learn/memory/city/rooms?q=heap&course=heaps');
    expect(await screen.findByRole('link', { name: /max heap/ })).toBeTruthy();
    const toolbar = screen.getByRole('group', { name: 'Find rooms' });
    expect(
      within(toolbar).getByRole<HTMLInputElement>('searchbox', { name: 'Search rooms' }).value,
    ).toBe('heap');
    expect(
      within(toolbar)
        .getAllByRole<HTMLSelectElement>('combobox')
        .map((select) => select.value),
    ).toEqual(['heaps', '']);
    expect(within(toolbar).getByRole('status').textContent).toBe('1 room');
  });

  it('names a linked course the catalog no longer has instead of showing every course', async () => {
    catalog.load.mockResolvedValue([ROOM]);
    renderLibrary('/learn/memory/city/rooms?course=linked-lists');
    expect(await screen.findByText('No rooms match this search')).toBeTruthy();
    const course = screen.getByRole<HTMLSelectElement>('combobox', { name: /Course/ });
    expect(course.value).toBe('linked-lists');
    expect(course.selectedOptions[0]?.textContent).toBe('linked lists');
    fireEvent.click(screen.getByRole('button', { name: 'Clear the search' }));
    expect(await screen.findByRole('link', { name: /max heap/ })).toBeTruthy();
    expect(course.value).toBe('');
    expect([...course.options].map((option) => option.value)).toEqual(['', 'heaps']);
  });
});
