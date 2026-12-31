/** @vitest-environment happy-dom */
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { useState } from 'react';
import { afterEach, describe, expect, it } from 'vitest';
import { ReaderDrawer } from './ReaderDrawer';

function Page() {
  const [open, setOpen] = useState(false);
  return (
    <main>
      <button tabIndex={0} type="button" onClick={() => setOpen(true)}>
        Open the spec
      </button>
      {open ? (
        <ReaderDrawer
          label="Spec"
          eyebrow="v3.1"
          title="Room grammar"
          closeLabel="Close the spec"
          onClose={() => setOpen(false)}
        >
          <a href="#one">First section</a>
        </ReaderDrawer>
      ) : null}
    </main>
  );
}

afterEach(cleanup);

describe('ReaderDrawer', () => {
  it('mounts outside the page, takes focus, and gives it back on Escape', () => {
    render(<Page />);
    const opener = screen.getByRole('button', { name: 'Open the spec' });
    opener.focus();
    fireEvent.click(opener);

    const dialog = screen.getByRole('dialog', { name: 'Spec' });
    expect(document.querySelector('main')?.contains(dialog)).toBe(false);
    expect(document.activeElement).toBe(screen.getByRole('button', { name: 'Close the spec' }));

    fireEvent.keyDown(document.activeElement!, { key: 'Escape' });
    expect(screen.queryByRole('dialog')).toBeNull();
    expect(document.activeElement).toBe(opener);
  });

  it('keeps Tab inside the drawer', () => {
    render(<Page />);
    fireEvent.click(screen.getByRole('button', { name: 'Open the spec' }));
    screen.getByRole('link', { name: 'First section' }).focus();
    fireEvent.keyDown(document.activeElement!, { key: 'Tab' });
    expect(document.activeElement).toBe(screen.getByRole('button', { name: 'Expand drawer width' }));
  });
});
