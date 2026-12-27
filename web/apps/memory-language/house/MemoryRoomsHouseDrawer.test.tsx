/** @vitest-environment happy-dom */
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import {
  HOUSE_DRAWER_PANELS,
  MemoryRoomsHouseDrawer,
  type HouseDrawerPanel,
} from './MemoryRoomsHouseDrawer';

function renderDrawer({
  open = true,
  panel = 'map' as HouseDrawerPanel,
  blitzDisabled = false,
} = {}) {
  const handlers = { onPanel: vi.fn(), onClose: vi.fn(), onBlitz: vi.fn() };
  const view = render(
    <>
      <button tabIndex={0} type="button" data-mroom-house-toggle>
        House
      </button>
      <MemoryRoomsHouseDrawer open={open} panel={panel} blitzDisabled={blitzDisabled} {...handlers}>
        <p>Panel body</p>
      </MemoryRoomsHouseDrawer>
    </>,
  );
  return { ...handlers, ...view };
}

afterEach(cleanup);

describe('MemoryRoomsHouseDrawer', () => {
  it('holds the house only: Map, Plan and Record', () => {
    expect(HOUSE_DRAWER_PANELS).toEqual(['map', 'plan', 'record']);
    renderDrawer();

    const dialog = screen.getByRole('dialog', { name: 'House' });
    expect(dialog.getAttribute('aria-modal')).toBe('true');
    const tabs = screen.getAllByRole('tab');
    expect(tabs.map((tab) => tab.textContent)).toEqual(['Map', 'Plan', 'Record']);
    expect(tabs.map((tab) => tab.tabIndex)).toEqual([0, -1, -1]);
    expect(document.activeElement).toBe(tabs[0]);
  });

  it('mounts on the page body, so no page panel can put the app header over it', () => {
    const { container } = renderDrawer();
    expect(container.contains(screen.getByRole('dialog', { name: 'House' }))).toBe(false);
  });

  it('labels the one panel by the selected tab', () => {
    renderDrawer({ panel: 'plan' });
    const panel = screen.getByRole('tabpanel');
    expect(panel.id).toBe('mroom-house-panel');
    expect(panel.getAttribute('aria-labelledby')).toBe('mroom-house-tab-plan');
    expect(document.getElementById('mroom-house-tab-plan')?.getAttribute('aria-controls')).toBe(
      'mroom-house-panel',
    );
  });

  it('switches panels from the tabs', () => {
    const { onPanel } = renderDrawer();
    fireEvent.click(screen.getByRole('tab', { name: 'Record' }));
    expect(onPanel).toHaveBeenCalledWith('record');
  });

  it('closes before it starts a blitz, and leaves the restore target to the HUD', () => {
    const { onClose, onBlitz } = renderDrawer();
    const blitz = screen.getByRole('button', { name: 'Blitz sweep' });
    expect(blitz.classList.contains('mroom-page__sweep')).toBe(true);
    expect(blitz.hasAttribute('data-blitz-toggle')).toBe(false);

    fireEvent.click(blitz);
    expect(onClose).toHaveBeenCalledTimes(1);
    expect(onBlitz).toHaveBeenCalledTimes(1);
    expect(onClose.mock.invocationCallOrder[0]).toBeLessThan(onBlitz.mock.invocationCallOrder[0]!);
  });

  it('cannot blitz a walk of fewer than two rooms', () => {
    renderDrawer({ blitzDisabled: true });
    expect(
      (screen.getByRole('button', { name: 'Blitz sweep' }) as HTMLButtonElement).disabled,
    ).toBe(true);
  });

  it('hands focus back to the House toggle when it closes', () => {
    const { rerender, onPanel, onClose, onBlitz } = renderDrawer();
    expect(document.activeElement?.getAttribute('role')).toBe('tab');

    rerender(
      <>
        <button tabIndex={0} type="button" data-mroom-house-toggle>
          House
        </button>
        <MemoryRoomsHouseDrawer
          open={false}
          panel="map"
          blitzDisabled={false}
          onPanel={onPanel}
          onClose={onClose}
          onBlitz={onBlitz}
        >
          <p>Panel body</p>
        </MemoryRoomsHouseDrawer>
      </>,
    );
    expect(document.activeElement).toBe(screen.getByRole('button', { name: 'House' }));
  });

  it('closes on Escape and on the scrim, and renders nothing while shut', () => {
    const { onClose } = renderDrawer();
    fireEvent.keyDown(document, { key: 'Escape' });
    expect(onClose).toHaveBeenCalledTimes(1);
    fireEvent.pointerDown(document.querySelector('.mroom-house')!);
    expect(onClose).toHaveBeenCalledTimes(2);

    cleanup();
    renderDrawer({ open: false });
    expect(screen.queryByRole('dialog')).toBeNull();
  });
});
