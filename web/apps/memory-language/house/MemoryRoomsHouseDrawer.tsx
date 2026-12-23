import { useRef, type ReactNode } from 'react';
import {
  CalendarDaysIcon,
  HouseIcon,
  MapIcon as MapIcon,
  ScrollTextIcon,
  TimerIcon,
  XIcon,
  type LucideIcon,
} from 'lucide-react';
import { rovingKeyDown } from '@/lib/utils/rovingFocus';
import { useFocusTrap } from '@/lib/utils/useFocusTrap';

export const HOUSE_DRAWER_PANELS = ['map', 'plan', 'record'] as const;
export type HouseDrawerPanel = (typeof HOUSE_DRAWER_PANELS)[number];

const PANEL_META: Readonly<Record<HouseDrawerPanel, { label: string; Icon: LucideIcon }>> = {
  map: { label: 'Map', Icon: MapIcon },
  plan: { label: 'Plan', Icon: CalendarDaysIcon },
  record: { label: 'Record', Icon: ScrollTextIcon },
};

/**
 * The house, not the room: the map, tonight's plan, and the record, with Blitz
 * in the footer. Anything about the open room — similar rooms, pairs — lives
 * in its console instead.
 *
 * The footer's Blitz button does not carry `data-blitz-toggle`: it unmounts
 * with the drawer the moment it is pressed, so the sweep hands focus back to
 * the HUD's House button, which never does.
 */
export function MemoryRoomsHouseDrawer({
  open,
  panel,
  onPanel,
  onClose,
  onBlitz,
  blitzDisabled,
  children,
}: Readonly<{
  open: boolean;
  panel: HouseDrawerPanel;
  onPanel: (panel: HouseDrawerPanel) => void;
  onClose: () => void;
  onBlitz: () => void;
  blitzDisabled: boolean;
  children: ReactNode;
}>) {
  const panelRef = useRef<HTMLDivElement>(null);
  useFocusTrap(open, panelRef, {
    onEscape: onClose,
    initialFocusSelector: '[role="tab"][aria-selected="true"]',
    restoreFocusSelector: '[data-mroom-house-toggle]',
  });
  if (!open) return null;

  return (
    <div
      className="mroom-house"
      onPointerDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        ref={panelRef}
        className="mroom-house__panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby="mroom-house-title"
      >
        <header className="mroom-house__chrome">
          <p className="mroom-house__eyebrow" id="mroom-house-title">
            <HouseIcon aria-hidden="true" /> House
          </p>
          <button tabIndex={0} type="button" className="mroom-house__close" onClick={onClose}>
            <XIcon aria-hidden="true" />
            Close
          </button>
        </header>

        <div
          className="mroom-house__tabs"
          role="tablist"
          aria-label="House"
          onKeyDown={(event) => rovingKeyDown(event, '[role="tab"]', { orientation: 'horizontal' })}
        >
          {HOUSE_DRAWER_PANELS.map((id) => {
            const { label, Icon } = PANEL_META[id];
            const selected = panel === id;
            return (
              <button
                key={id}
                type="button"
                role="tab"
                id={`mroom-house-tab-${id}`}
                aria-selected={selected}
                aria-controls="mroom-house-panel"
                tabIndex={selected ? 0 : -1}
                onClick={() => onPanel(id)}
              >
                <Icon aria-hidden="true" />
                {label}
              </button>
            );
          })}
        </div>

        <div
          className="mroom-house__body"
          role="tabpanel"
          id="mroom-house-panel"
          aria-labelledby={`mroom-house-tab-${panel}`}
          data-mroom-scroller
        >
          {children}
        </div>

        <footer className="mroom-house__foot">
          <button
            tabIndex={blitzDisabled ? -1 : 0}
            type="button"
            className="mroom-page__sweep"
            aria-label="Blitz sweep"
            title="Name the turn against the clock, across many rooms"
            disabled={blitzDisabled}
            onClick={() => {
              onClose();
              onBlitz();
            }}
          >
            <TimerIcon aria-hidden="true" />
            <span>Blitz sweep</span>
          </button>
        </footer>
      </div>
    </div>
  );
}
