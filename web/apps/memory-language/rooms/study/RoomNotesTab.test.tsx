/** @vitest-environment happy-dom */
import { act, cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import type { MemoryRoomSceneSpec } from '@/surfaces/learning/learn/memory-room/decoder/types';
import { AuthContext, type AuthApi } from '@/platform/session/authContext';
import { MemoryRoomStudyProvider } from './MemoryRoomStudyProvider';
import { RoomNotesTab } from './RoomNotesTab';
import {
  MEMORY_ROOM_NOTES_KEY,
  resetMemoryRoomNotesForTests,
  roomNoteFor,
  setRoomNote,
} from '@/surfaces/learning/learn/memory-room/study/roomNotes';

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

const subject = { itemId: 'two-sum', title: 'Two Sum', difficulty: 'easy' };

function renderTab(auth: Partial<AuthApi> | null = null) {
  return render(
    <AuthContext.Provider value={auth as AuthApi | null}>
      <MemoryRoomStudyProvider
        subject={subject}
        rooms={[]}
        room={null}
        roomIndex={0}
        scene={scene}
        withSolution="never"
      >
        <RoomNotesTab />
      </MemoryRoomStudyProvider>
    </AuthContext.Provider>,
  );
}

const box = () => screen.getByLabelText('Your sentence for this room') as HTMLTextAreaElement;
const state = () => screen.getByRole('status');

afterEach(() => {
  cleanup();
  resetMemoryRoomNotesForTests();
});

describe('RoomNotesTab', () => {
  it('shows the authored turn above a visibly labelled box', () => {
    renderTab();
    expect(screen.getByText('Remember what you already passed.')).toBeTruthy();
    expect(screen.getByText('Your sentence for this room').tagName).toBe('LABEL');
    expect(box().value).toBe('');
  });

  it('starts from the note already stored for this room', () => {
    setRoomNote('two-sum', 'Ledger remembers the gap.');
    renderTab();
    expect(box().value).toBe('Ledger remembers the gap.');
  });

  it('hides the prompt, saves with the keyboard and restores a cleared note', () => {
    renderTab();
    fireEvent.click(screen.getByRole('button', { name: 'Hide room sentence' }));
    expect(screen.queryByText(scene.turn)).toBeNull();
    fireEvent.change(box(), { target: { value: 'Remember the complement.' } });
    fireEvent.keyDown(box(), { key: 's', ctrlKey: true });
    expect(roomNoteFor('two-sum')).toBe('Remember the complement.');
    fireEvent.click(screen.getByRole('button', { name: /^Clear/ }));
    fireEvent.click(screen.getByRole('button', { name: 'Undo clear' }));
    expect(roomNoteFor('two-sum')).toBe('Remember the complement.');
    expect(document.activeElement).toBe(box());
    fireEvent.click(screen.getByRole('button', { name: 'Show room sentence' }));
    expect(screen.getByText(scene.turn)).toBeTruthy();
  });

  it('keeps a stored room note hidden until the account is verified', () => {
    setRoomNote('two-sum', 'Private learner sentence.');
    renderTab({ configured: false, loading: true, isAnonymous: true, userId: null });
    expect(screen.getByText('Remember what you already passed.')).toBeTruthy();
    expect(screen.getByRole('status').textContent).toMatch(/checking your saved learning access/i);
    expect(screen.queryByLabelText('Your sentence for this room')).toBeNull();
    expect(screen.queryByText('Private learner sentence.')).toBeNull();
  });

  it('autosaves after the debounce and announces it once, not per keystroke', async () => {
    renderTab();
    fireEvent.change(box(), { target: { value: 'Ledger rem' } });
    fireEvent.change(box(), { target: { value: 'Ledger remembers the gap.' } });
    // Mid-burst the live region stays empty: role="status" must not fire on
    // every character.
    expect(state().textContent).toBe('');
    expect(roomNoteFor('two-sum')).toBe('');

    await waitFor(() => expect(state().textContent).toBe('Saved on this device'));
    expect(roomNoteFor('two-sum')).toBe('Ledger remembers the gap.');
  });

  it('saves immediately on blur rather than waiting out the debounce', async () => {
    renderTab();
    fireEvent.change(box(), { target: { value: 'Walk once, remember once.' } });
    fireEvent.blur(box());
    expect(roomNoteFor('two-sum')).toBe('Walk once, remember once.');
    await waitFor(() => expect(state().textContent).toBe('Saved on this device'));
  });

  it('Escape restores the stored sentence and does not save the draft', () => {
    vi.useFakeTimers();
    try {
      setRoomNote('two-sum', 'Ledger remembers the gap.');
      renderTab();
      fireEvent.change(box(), { target: { value: 'A draft I do not want.' } });
      fireEvent.keyDown(box(), { key: 'Escape' });
      expect(box().value).toBe('Ledger remembers the gap.');
      act(() => {
        vi.advanceTimersByTime(1_000);
      });
      expect(roomNoteFor('two-sum')).toBe('Ledger remembers the gap.');
      expect(state().textContent).toBe('');
    } finally {
      vi.useRealTimers();
    }
  });

  it('flushes a pending save when the panel unmounts', () => {
    const { unmount } = renderTab();
    fireEvent.change(box(), { target: { value: 'Typed, then closed the tab.' } });
    unmount();
    expect(roomNoteFor('two-sum')).toBe('Typed, then closed the tab.');
  });

  it('saves what was just typed when the page closes', () => {
    renderTab();
    fireEvent.change(box(), { target: { value: 'Typed, then closed the window.' } });
    fireEvent(window, new Event('pagehide'));
    expect(roomNoteFor('two-sum')).toBe('Typed, then closed the window.');
  });

  it('clears the note and disables the button when there is nothing left to clear', () => {
    setRoomNote('two-sum', 'Ledger remembers the gap.');
    renderTab();
    const clear = screen.getByRole('button', { name: /^Clear/ });
    expect(clear.hasAttribute('disabled')).toBe(false);

    fireEvent.click(clear);
    expect(box().value).toBe('');
    expect(roomNoteFor('two-sum')).toBe('');
    expect(state().textContent).toBe('Cleared');
    expect(screen.getByRole('button', { name: /^Clear/ }).hasAttribute('disabled')).toBe(true);
  });

  it('counts down only once the cap is in sight, and describes the box while it does', () => {
    renderTab();
    fireEvent.change(box(), { target: { value: 'x'.repeat(1_699) } });
    expect(screen.queryByText(/of 2000 characters/)).toBeNull();
    expect(box().getAttribute('aria-describedby')).toBeNull();

    fireEvent.change(box(), { target: { value: 'x'.repeat(1_700) } });
    const count = screen.getByText('1700 of 2000 characters');
    expect(box().getAttribute('aria-describedby')).toBe(count.getAttribute('id'));
  });

  it('adopts a note written in another tab', async () => {
    renderTab();
    act(() => {
      localStorage.setItem(
        MEMORY_ROOM_NOTES_KEY,
        JSON.stringify({ 'two-sum': { body: 'Written next door.', at: 9 } }),
      );
      window.dispatchEvent(new StorageEvent('storage', { key: MEMORY_ROOM_NOTES_KEY }));
    });
    await waitFor(() => expect(box().value).toBe('Written next door.'));
  });

  it('never clobbers the box the learner is typing in', () => {
    renderTab();
    const field = box();
    field.focus();
    fireEvent.change(field, { target: { value: 'Mine, half written' } });
    act(() => {
      localStorage.setItem(
        MEMORY_ROOM_NOTES_KEY,
        JSON.stringify({ 'two-sum': { body: 'Written next door.', at: 9 } }),
      );
      window.dispatchEvent(new StorageEvent('storage', { key: MEMORY_ROOM_NOTES_KEY }));
    });
    expect(box().value).toBe('Mine, half written');
  });
});
