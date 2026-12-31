/** @vitest-environment happy-dom */
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { setSyncActive } from '@/store/persistence/sync/syncSession';
import type { MemoryRoomSceneSpec } from '@/surfaces/learning/learn/memory-room/decoder/types';
import { MemoryRoomStudyProvider } from './MemoryRoomStudyProvider';
import { RoomNotesTab } from './RoomNotesTab';
import { roomNoteFor } from '@/surfaces/learning/learn/memory-room/study/roomNotes';
import { resetStudySyncForTests } from '@/surfaces/learning/learn/memory-room/study/studySync';

const pushMock = vi.hoisted(() => vi.fn());

vi.mock('@/platform/api/memoryRoomStudyApi', () => ({
  pullMemoryRoomStudy: vi.fn(async () => ({
    ok: true,
    status: 200,
    data: { notes: [], recall: [], drills: [] },
  })),
  pushMemoryRoomStudy: pushMock,
}));

vi.mock('@/styles/ensureThemeCss', () => ({
  ensureThemeShellCssLoaded: () => Promise.resolve(),
}));

vi.mock(
  '@/surfaces/learning/learn/memory-room/study/memoryRoomSolutions',
  async (importOriginal) => {
    const actual =
      await importOriginal<
        typeof import('@/surfaces/learning/learn/memory-room/study/memoryRoomSolutions')
      >();
    return { ...actual, useMemoryRoomSolution: () => ({ solution: null, retry: () => {} }) };
  },
);

vi.mock('@/platform/api/contentApi', () => ({
  pullContentProblem: () => Promise.resolve(null),
}));

const scene = {
  key: 'two-sum:primary',
  assetPath: 'memory-scenes/problems/arrays/two-sum.webp',
  grammar: 'v2.0',
  verification: 'authored',
  status: 'verified',
  title: 'Two Sum',
  roomName: 'The Ledger Foyer',
  kindLabel: 'Problem room',
  encoding: 'Hash the complement as you walk the ledger.',
  turn: 'Remember what you already passed.',
  characters: [],
  facts: [{ id: 'turn', slot: 'turn', label: 'Turn', value: 'Remember what you already passed' }],
  hotspots: [],
} satisfies MemoryRoomSceneSpec;

function renderTab() {
  return render(
    <MemoryRoomStudyProvider
      subject={{ itemId: 'two-sum', title: 'Two Sum', difficulty: 'easy' }}
      rooms={[]}
      room={null}
      roomIndex={0}
      scene={scene}
      withSolution="never"
    >
      <RoomNotesTab />
    </MemoryRoomStudyProvider>,
  );
}

const box = () => screen.getByLabelText('Your sentence for this room') as HTMLTextAreaElement;
const state = () => screen.getByRole('status');
const OK = { ok: true, retryable: false, status: 200, code: 'synced' };

beforeEach(() => {
  localStorage.clear();
  pushMock.mockReset();
  pushMock.mockResolvedValue(OK);
});

afterEach(() => {
  cleanup();
  setSyncActive(false);
  resetStudySyncForTests();
  localStorage.clear();
});

/**
 * "Saved" has to mean the account has the note. While the write is only in
 * this browser — a guest, a push still pending, a push that failed — the line
 * says so, because that copy does not survive a sign-out.
 */
describe('RoomNotesTab save wording', () => {
  it('says the note is on this device for a guest, and never pushes it', async () => {
    renderTab();
    fireEvent.change(box(), { target: { value: 'Ledger remembers the gap.' } });
    fireEvent.blur(box());

    await waitFor(() => expect(state().textContent).toBe('Saved on this device'));
    await new Promise((resolve) => setTimeout(resolve, 1200));
    expect(state().textContent).toBe('Saved on this device');
    expect(pushMock).not.toHaveBeenCalled();
  });

  it('says "Saved on this device" while the push is pending, then "Saved" once the account has it', async () => {
    setSyncActive(true);
    renderTab();
    fireEvent.change(box(), { target: { value: 'Ledger remembers the gap.' } });
    fireEvent.blur(box());

    expect(roomNoteFor('two-sum')).toBe('Ledger remembers the gap.');
    expect(state().textContent).toBe('Saved on this device');

    await waitFor(() => expect(state().textContent).toBe('Saved'), { timeout: 4000 });
    expect(pushMock).toHaveBeenCalledTimes(1);
    expect(pushMock.mock.calls[0]?.[0].notes).toEqual([
      expect.objectContaining({ itemId: 'two-sum', body: 'Ledger remembers the gap.' }),
    ]);

    // A further edit is only on this device again until its own push lands.
    fireEvent.change(box(), { target: { value: 'Ledger remembers the gap, twice.' } });
    fireEvent.blur(box());
    expect(state().textContent).toBe('Saved on this device');
    await waitFor(() => expect(state().textContent).toBe('Saved'), { timeout: 4000 });
  });

  it('keeps saying "Saved on this device" when the push fails', async () => {
    pushMock.mockResolvedValue({ ok: false, retryable: false, status: 400, code: 'bad_request' });
    setSyncActive(true);
    renderTab();
    fireEvent.change(box(), { target: { value: 'Ledger remembers the gap.' } });
    fireEvent.blur(box());

    await waitFor(() => expect(pushMock).toHaveBeenCalled(), { timeout: 4000 });
    await new Promise((resolve) => setTimeout(resolve, 50));
    expect(state().textContent).toBe('Saved on this device');
  });

  it('keeps an unsaved draft when a local write fails and another tab updates the stored note', async () => {
    renderTab();
    const setItem = vi.spyOn(window.localStorage, 'setItem').mockImplementation(() => {
      throw new Error('quota exceeded');
    });
    try {
      fireEvent.change(box(), { target: { value: 'Unsaved local mnemonic.' } });
      fireEvent.blur(box());
      expect(state().textContent).toBe('This browser would not store the note.');
    } finally {
      setItem.mockRestore();
    }

    localStorage.setItem(
      'linear-pad:memory-room:notes',
      JSON.stringify({ 'two-sum': { body: 'Remote note', at: Date.now() } }),
    );
    window.dispatchEvent(new StorageEvent('storage', { key: 'linear-pad:memory-room:notes' }));
    expect(box().value).toBe('Unsaved local mnemonic.');
  });
});
