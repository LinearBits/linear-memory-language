import type { LucideIcon } from 'lucide-react';
import { Tabs, type TabItem } from '@linearbits/sdk/ui';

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
}: Readonly<{
  tabsId: string;
  modes: readonly ModeTabItem<M>[];
  activeMode: M;
  disabled: boolean;
  onSelect: (mode: M) => void;
  onWarm?: (mode: M) => void;
}>) {
  const items: TabItem<M>[] = modes.map((item, index) => {
    const Icon = item.icon;
    const warm = !disabled && onWarm ? () => onWarm(item.mode) : undefined;
    return {
      id: item.mode,
      icon: <Icon aria-hidden="true" />,
      label: (
        <>
          <span className="psim-modes__full">{item.label}</span>
          <span className="psim-modes__short" aria-hidden="true">
            {item.shortLabel}
          </span>
        </>
      ),
      buttonProps: {
        id: `${tabsId}-${item.mode}`,
        'data-mode': item.mode,
        'aria-controls': `${tabsId}-panel`,
        'aria-keyshortcuts': String(index + 1),
        disabled,
        title: `${item.label} (${index + 1})`,
        ...(warm ? { onPointerEnter: warm, onFocus: warm } : {}),
      },
    };
  });

  return (
    <Tabs
      unstyled
      className="psim-modes"
      aria-label="Comparison mode"
      items={items}
      value={activeMode}
      onChange={(next) => {
        if (!disabled) onSelect(next);
      }}
    />
  );
}
