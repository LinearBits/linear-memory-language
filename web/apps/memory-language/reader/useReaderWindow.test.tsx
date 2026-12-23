// @vitest-environment happy-dom
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { useRef, useState } from 'react';
import { afterEach, expect, it, vi } from 'vitest';
import { useReaderWindow } from './useReaderWindow';

afterEach(cleanup);

function Reader({ step }: { step: (delta: number) => void }) {
  const panelRef = useRef<HTMLDivElement>(null);
  const [minimized, setMinimized] = useState(false);
  const { scrimRef } = useReaderWindow({
    panelRef,
    minimized,
    setMinimized,
    step,
    onClose: () => {},
    initialFocusSelector: 'button',
    extraArrowOwners: '[role="region"]',
  });
  return (
    <div ref={scrimRef}>
      <div role="dialog" aria-modal="true" ref={panelRef}>
        <button tabIndex={0} type="button">
          Close
        </button>
        <input aria-label="Answer" />
        <div role="radiogroup">
          <button tabIndex={0} type="button">
            Choice
          </button>
        </div>
        <div role="region">
          <button tabIndex={0} type="button">
            Code
          </button>
        </div>
        <div role="dialog" aria-modal="true">
          <button tabIndex={0} type="button">
            Upgrade
          </button>
        </div>
      </div>
    </div>
  );
}

it('leaves arrow navigation to controls and nested dialogs and ignores held keys', () => {
  const step = vi.fn();
  render(<Reader step={step} />);
  for (const control of [
    screen.getByLabelText('Answer'),
    screen.getByText('Choice'),
    screen.getByText('Code'),
  ]) {
    fireEvent.keyDown(control, { key: 'ArrowRight' });
  }
  fireEvent.keyDown(document, { key: 'ArrowLeft', repeat: true });
  fireEvent.keyDown(document, { key: 'ArrowLeft', isComposing: true });
  screen.getByText('Upgrade').focus();
  fireEvent.keyDown(document, { key: 'ArrowLeft' });
  expect(step).not.toHaveBeenCalled();
  screen.getByText('Close').focus();
  fireEvent.keyDown(document, { key: 'ArrowRight' });
  expect(step).toHaveBeenCalledExactlyOnceWith(1);
});
