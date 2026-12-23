import { BanIcon, EyeIcon, EyeOffIcon, HammerIcon, ScaleIcon, type LucideIcon } from 'lucide-react';
import { rovingKeyDown } from '@/lib/utils/rovingFocus';

export type DepthRungId = 'notice' | 'ask' | 'rule' | 'build';
export type DepthLayout = 'panel' | 'strip' | 'rail';

export const RUNG_META: Readonly<
  Record<DepthRungId, Readonly<{ label: string; icon: LucideIcon; hint: string }>>
> = {
  notice: { label: 'Notice', icon: EyeIcon, hint: 'the impossible detail' },
  ask: { label: 'Ask', icon: BanIcon, hint: 'what the room rules out' },
  rule: { label: 'Rule', icon: ScaleIcon, hint: 'what must stay true' },
  build: { label: 'Build', icon: HammerIcon, hint: 'the code you write from it' },
};

export function MemoryRoomDepthBar({
  rungIds,
  open,
  depth,
  layout,
  practice,
  panelId,
  tabId,
  onSelect,
  onTogglePractice,
}: Readonly<{
  rungIds: readonly DepthRungId[];
  open: DepthRungId | null;
  depth: number;
  layout: DepthLayout;
  practice: boolean;
  panelId: string;
  tabId: (id: DepthRungId) => string;
  onSelect: (id: DepthRungId, opts?: { toggle?: boolean }) => void;
  onTogglePractice: () => void;
}>) {
  return (
    <div className="mroom-depth__bar">
      <div
        className="mroom-depth__steps"
        role="tablist"
        aria-label="Depth"
        aria-orientation={layout === 'rail' ? 'vertical' : 'horizontal'}
        onKeyDown={(event) =>
          rovingKeyDown(event, '[role="tab"]', {
            orientation: layout === 'rail' ? 'vertical' : 'horizontal',
            activate: false,
          })
        }
      >
        {rungIds.map((id, index) => {
          const meta = RUNG_META[id];
          const Icon = meta.icon;
          const selected = open === id;
          return (
            <button
              key={id}
              type="button"
              role="tab"
              id={tabId(id)}
              className="mroom-depth__step"
              data-rung={id}
              data-passed={depth > index ? 'true' : 'false'}
              aria-selected={selected}
              aria-controls={selected ? panelId : undefined}
              // Named by the label alone: on a phone the label is hidden.
              aria-label={meta.label}
              tabIndex={selected || (open === null && index === 0) ? 0 : -1}
              title={`${meta.label} — ${meta.hint}`}
              onClick={() => onSelect(id, { toggle: true })}
            >
              <span className="mroom-depth__step-index" aria-hidden="true">
                {index + 1}
              </span>
              <Icon aria-hidden="true" />
              <span className="mroom-depth__step-label">{meta.label}</span>
              {layout === 'rail' ? (
                <span className="mroom-depth__step-hint" aria-hidden="true">
                  {meta.hint}
                </span>
              ) : null}
            </button>
          );
        })}
      </div>
      <button
        tabIndex={0}
        type="button"
        className="mroom-depth__practice"
        aria-pressed={practice}
        aria-label="Try it first"
        title="Hide every answer and line of code until you have tried it"
        onClick={onTogglePractice}
      >
        {practice ? <EyeOffIcon aria-hidden="true" /> : <EyeIcon aria-hidden="true" />}
        <span className="mroom-depth__practice-label">Try it first</span>
      </button>
    </div>
  );
}
