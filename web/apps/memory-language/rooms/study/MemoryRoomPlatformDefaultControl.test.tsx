/** @vitest-environment happy-dom */
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import type { ProblemMemoryRoom } from '@/lib/memory/problemMemoryRoom';
import { MemoryRoomPlatformDefaultControl } from './MemoryRoomPlatformDefaultControl';

const identity = vi.hoisted(() => ({
  profile: null as null | {
    email: string;
    admin_role: string;
    admin_modules?: Record<string, string>;
  },
  userId: 'operator' as string | null,
  isAnonymous: false as boolean,
  impersonating: false,
}));
const save = vi.hoisted(() => vi.fn<() => Promise<void>>().mockResolvedValue());

vi.mock('@/platform/session/authContext', () => ({
  useAuthOptional: () => ({
    userId: identity.userId,
    isAnonymous: identity.isAnonymous,
    profile: identity.profile,
    loading: false,
    impersonating: identity.impersonating,
  }),
}));
vi.mock('@/platform/api/memoryRoomDefaultApi', () => ({
  setPlatformDefaultMemoryRoom: save,
}));

const room = { id: 'problem-extended', name: 'Extended', isDefault: false } as ProblemMemoryRoom;

afterEach(() => {
  cleanup();
  identity.profile = null;
  identity.userId = 'operator';
  identity.isAnonymous = false;
  identity.impersonating = false;
  save.mockClear();
});

describe('MemoryRoomPlatformDefaultControl', () => {
  it('requires company identity and Content manage in the operator session', () => {
    const view = render(
      <MemoryRoomPlatformDefaultControl itemId="n-queens" title="N-Queens" room={room} />,
    );
    expect(screen.queryByRole('button', { name: /platform default memory room/ })).toBeNull();

    identity.profile = {
      email: 'editor@linearbits.com',
      admin_role: 'editor',
      admin_modules: { content: 'manage' },
    };
    view.rerender(
      <MemoryRoomPlatformDefaultControl itemId="n-queens" title="N-Queens" room={room} />,
    );
    expect(screen.queryByRole('button', { name: /platform default memory room/ })).toBeNull();

    identity.profile = {
      email: 'editor@linearbits.com',
      admin_role: 'admin',
      admin_modules: { content: 'view' },
    };
    view.rerender(
      <MemoryRoomPlatformDefaultControl itemId="n-queens" title="N-Queens" room={room} />,
    );
    expect(screen.queryByRole('button', { name: /platform default memory room/ })).toBeNull();

    identity.profile = {
      email: 'editor@linearbits.com',
      admin_role: 'admin',
      admin_modules: { content: 'manage' },
    };
    view.rerender(
      <MemoryRoomPlatformDefaultControl itemId="n-queens" title="N-Queens" room={room} />,
    );
    expect(screen.getByRole('button', { name: /platform default memory room/ })).toBeTruthy();

    identity.userId = null;
    view.rerender(
      <MemoryRoomPlatformDefaultControl itemId="n-queens" title="N-Queens" room={room} />,
    );
    expect(screen.queryByRole('button', { name: /platform default memory room/ })).toBeNull();

    identity.userId = 'operator';
    identity.isAnonymous = true;
    view.rerender(
      <MemoryRoomPlatformDefaultControl itemId="n-queens" title="N-Queens" room={room} />,
    );
    expect(screen.queryByRole('button', { name: /platform default memory room/ })).toBeNull();
    identity.isAnonymous = false;

    identity.impersonating = true;
    view.rerender(
      <MemoryRoomPlatformDefaultControl itemId="n-queens" title="N-Queens" room={room} />,
    );
    expect(screen.queryByRole('button', { name: /platform default memory room/ })).toBeNull();

    identity.impersonating = false;
    identity.profile = {
      email: 'editor@example.com',
      admin_role: 'admin',
      admin_modules: { content: 'manage' },
    };
    view.rerender(
      <MemoryRoomPlatformDefaultControl itemId="n-queens" title="N-Queens" room={room} />,
    );
    expect(screen.queryByRole('button', { name: /platform default memory room/ })).toBeNull();
  });

  it('requires an audit reason before changing the site default', async () => {
    identity.profile = { email: 'admin@linearbits.com', admin_role: 'owner' };
    render(<MemoryRoomPlatformDefaultControl itemId="n-queens" title="N-Queens" room={room} />);
    fireEvent.click(
      screen.getByRole('button', {
        name: 'Set Extended as platform default memory room for N-Queens',
      }),
    );
    const submit = screen.getByRole('button', { name: 'Save default' });
    expect(submit.hasAttribute('disabled')).toBe(true);
    fireEvent.change(
      screen.getByRole('textbox', { name: 'Reason for changing the platform default' }),
      {
        target: { value: 'Better visual cue for this approach' },
      },
    );
    fireEvent.click(submit);
    await waitFor(() =>
      expect(save).toHaveBeenCalledWith(
        'n-queens',
        'problem-extended',
        'Better visual cue for this approach',
        expect.anything(),
      ),
    );
    await waitFor(() =>
      expect(
        screen.queryByRole('textbox', { name: 'Reason for changing the platform default' }),
      ).toBeNull(),
    );
  });

  it('keeps the reason and offers retry when the save conflicts', async () => {
    identity.profile = { email: 'admin@linearbits.com', admin_role: 'owner' };
    save.mockRejectedValueOnce(new Error('Room version changed'));
    render(<MemoryRoomPlatformDefaultControl itemId="n-queens" title="N-Queens" room={room} />);
    fireEvent.click(screen.getByRole('button', { name: /Set Extended as platform default/ }));
    expect(screen.getByRole('dialog', { name: 'Set platform default for N-Queens' })).toBeTruthy();
    fireEvent.change(
      screen.getByRole('textbox', { name: 'Reason for changing the platform default' }),
      { target: { value: 'Better visual cue for this approach' } },
    );
    fireEvent.click(screen.getByRole('button', { name: 'Save default' }));
    await waitFor(() => expect(screen.getByRole('alert').textContent).toBe('Room version changed'));
    expect(
      (
        screen.getByRole('textbox', {
          name: 'Reason for changing the platform default',
        }) as HTMLInputElement
      ).value,
    ).toBe('Better visual cue for this approach');
    fireEvent.click(screen.getByRole('button', { name: 'Save default' }));
    await waitFor(() => expect(save).toHaveBeenCalledTimes(2));
    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull());
  });

  it('keeps Tab inside the dialog while a save disables the focused button', () => {
    identity.profile = { email: 'admin@linearbits.com', admin_role: 'owner' };
    save.mockReturnValueOnce(new Promise<void>(() => {}));
    render(<MemoryRoomPlatformDefaultControl itemId="n-queens" title="N-Queens" room={room} />);
    fireEvent.click(screen.getByRole('button', { name: /Set Extended as platform default/ }));
    const reason = screen.getByRole('textbox', {
      name: 'Reason for changing the platform default',
    });
    fireEvent.change(reason, { target: { value: 'Better visual cue for this approach' } });
    const submit = screen.getByRole('button', { name: 'Save default' });
    submit.focus();
    fireEvent.click(submit);
    expect(screen.getByRole('button', { name: 'Saving…' }).hasAttribute('disabled')).toBe(true);
    expect(document.activeElement).toBe(submit);

    // Both buttons are disabled now, so the field is the only stop left.
    const tab = fireEvent.keyDown(submit, { key: 'Tab' });
    expect(tab).toBe(false);
    expect(document.activeElement).toBe(reason);
  });

  it('lets a save for one plate settle without touching the next plate’s form', async () => {
    identity.profile = { email: 'admin@linearbits.com', admin_role: 'owner' };
    let settle: () => void = () => {};
    save.mockReturnValueOnce(
      new Promise<void>((resolve) => {
        settle = resolve;
      }),
    );
    const other = { id: 'problem-second', name: 'Second', isDefault: false } as ProblemMemoryRoom;
    const view = render(
      <MemoryRoomPlatformDefaultControl itemId="n-queens" title="N-Queens" room={room} />,
    );
    const reasonBox = () =>
      screen.getByRole('textbox', { name: 'Reason for changing the platform default' });
    fireEvent.click(screen.getByRole('button', { name: /Set Extended as platform default/ }));
    fireEvent.change(reasonBox(), { target: { value: 'Better visual cue for this approach' } });
    fireEvent.click(screen.getByRole('button', { name: 'Save default' }));
    // Escape closes the form mid-save; the learner steps to the next plate.
    fireEvent.keyDown(reasonBox(), { key: 'Escape' });
    view.rerender(
      <MemoryRoomPlatformDefaultControl itemId="n-queens" title="N-Queens" room={other} />,
    );

    fireEvent.click(screen.getByRole('button', { name: /Set Second as platform default/ }));
    fireEvent.change(reasonBox(), { target: { value: 'Second plate reads more clearly' } });
    expect(screen.getByRole('button', { name: 'Save default' }).hasAttribute('disabled')).toBe(
      false,
    );

    settle();
    await Promise.resolve();
    await Promise.resolve();
    expect((reasonBox() as HTMLInputElement).value).toBe('Second plate reads more clearly');
    expect(screen.getByRole('dialog', { name: 'Set platform default for N-Queens' })).toBeTruthy();
  });

  it('shows which room is already the platform default', () => {
    identity.profile = { email: 'admin@linearbits.com', admin_role: 'owner' };
    render(
      <MemoryRoomPlatformDefaultControl
        itemId="n-queens"
        title="N-Queens"
        room={{ ...room, isDefault: true }}
      />,
    );
    expect(screen.getByText('Platform default')).toBeTruthy();
    expect(screen.queryByRole('button', { name: /platform default memory room/ })).toBeNull();
  });
});
