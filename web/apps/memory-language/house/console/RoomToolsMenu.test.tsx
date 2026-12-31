/** @vitest-environment happy-dom */
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { RoomToolsMenu } from './RoomToolsMenu';

afterEach(cleanup);

describe('RoomToolsMenu', () => {
  it('consumes Escape so outer handlers do not fire and returns focus to the trigger', () => {
    const outerEscape = vi.fn();
    document.addEventListener('keydown', outerEscape);
    try {
      render(
        <RoomToolsMenu
          onOpenShortcuts={vi.fn()}
          operatorInfo={null}
          launches={null}
          discussion={null}
          reactions={null}
        />,
      );
      const trigger = screen.getByRole('button', { name: 'More room tools' });
      trigger.focus();
      fireEvent.click(trigger);
      expect(screen.getByRole('menu', { name: 'Room actions' })).toBeTruthy();

      const item = screen.getByRole('menuitem', { name: /Keyboard shortcuts/ });
      item.focus();
      fireEvent.keyDown(item, { key: 'Escape', bubbles: true });

      expect(screen.queryByRole('menu')).toBeNull();
      expect(document.activeElement).toBe(trigger);
      expect(outerEscape).not.toHaveBeenCalled();
    } finally {
      document.removeEventListener('keydown', outerEscape);
    }
  });
});
