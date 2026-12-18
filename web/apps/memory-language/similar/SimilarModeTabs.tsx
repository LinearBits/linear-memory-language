import type { KeyboardEvent } from 'react';
import type { LucideIcon } from 'lucide-react';

export type ModeTabItem<M extends string> = Readonly<{
  mode: M;
  label: string;
  shortLabel: string;
  icon: LucideIcon;
}>;

export function SimilarModeTabs<M extends string>({
  tabsId,
  modes,
  activeMode,
  disabled,
  onSelect,
  onWarm,
  onKeyDown,
}: Readonly<{
  tabsId: string;
  modes: readonly ModeTabItem<M>[];
  activeMode: M;
  disabled: boolean;
  onSelect: (mode: M) => void;
  onWarm?: (mode: M) => void;
  onKeyDown: (event: KeyboardEvent<HTMLDivElement>) => void;
}>) {
  return (
    <div className="psim-modes" role="tablist" aria-label="Comparison mode" onKeyDown={onKeyDown}>
      {modes.map((item, index) => {
        const Icon = item.icon;
        const on = item.mode === activeMode;
        const warm = !disabled && onWarm ? () => onWarm(item.mode) : undefined;
        return (
          <button
            key={item.mode}
            type="button"
            role="tab"
            id={`${tabsId}-${item.mode}`}
            data-mode={item.mode}
            aria-selected={on}
            aria-controls={`${tabsId}-panel`}
            aria-keyshortcuts={String(index + 1)}
            disabled={disabled}
            tabIndex={on && !disabled ? 0 : -1}
            title={`${item.label} (${index + 1})`}
            onPointerEnter={warm}
            onFocus={warm}
            onClick={() => onSelect(item.mode)}
          >
            <Icon aria-hidden="true" />
            <span className="psim-modes__full">{item.label}</span>
            <span className="psim-modes__short" aria-hidden="true">
              {item.shortLabel}
            </span>
          </button>
        );
      })}
    </div>
  );
}
