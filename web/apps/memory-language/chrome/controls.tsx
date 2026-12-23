import {
  useEffect,
  useId,
  useRef,
  useState,
  type AnchorHTMLAttributes,
  type ReactNode,
  type Ref,
} from 'react';
import { Link } from 'react-router-dom';
import type { LucideIcon } from 'lucide-react';
import { Button, chromeText, cn, focusRing, RADIUS_CTRL } from '@linearbits/sdk/ui';

export interface ViewToggleOption<T extends string> {
  readonly value: T;
  readonly label: string;
  readonly icon: LucideIcon;
}

/** Icon segments for switching a list's layout (cards, list). */
export function ViewToggle<T extends string>({
  label,
  options,
  value,
  onChange,
}: {
  readonly label: string;
  readonly options: readonly ViewToggleOption<T>[];
  readonly value: T;
  readonly onChange: (value: T) => void;
}) {
  return (
    <div
      role="group"
      aria-label={label}
      className="inline-flex items-center gap-0.5 rounded-[var(--radius)] border border-border-default bg-surface-75 p-0.5"
    >
      {options.map(({ value: optionValue, label: optionLabel, icon: Icon }) => {
        const active = optionValue === value;
        return (
          <button
            tabIndex={0}
            key={optionValue}
            type="button"
            aria-pressed={active}
            title={optionLabel}
            onClick={() => onChange(optionValue)}
            className={cn(
              focusRing,
              'grid size-7 place-items-center rounded-[calc(var(--radius)-2px)] transition-colors motion-reduce:transition-none pointer-coarse:size-8',
              active
                ? 'bg-surface-100 text-text shadow-sm'
                : 'text-foreground-lighter hover:bg-surface-200 hover:text-text',
            )}
          >
            <Icon aria-hidden="true" className="size-3.5" />
            <span className="sr-only">{optionLabel}</span>
          </button>
        );
      })}
    </div>
  );
}

/** An on/off switch with its label (and an optional hint) beside it; the label toggles it too. */
export function Switch({
  checked,
  onChange,
  label,
  hint,
  disabled = false,
  className,
  ref,
}: {
  readonly checked: boolean;
  readonly onChange: (checked: boolean) => void;
  readonly label: string;
  readonly hint?: string | undefined;
  readonly disabled?: boolean | undefined;
  readonly className?: string | undefined;
  readonly ref?: Ref<HTMLButtonElement> | undefined;
}) {
  const labelId = useId();
  const hintId = useId();
  const switchId = useId();
  return (
    <div
      className={cn(
        'flex justify-between gap-3 pointer-coarse:min-h-[var(--studio-target-h,2.75rem)]',
        hint ? 'items-start' : 'items-center',
        className,
      )}
    >
      <span className="min-w-0">
        <label
          id={labelId}
          htmlFor={switchId}
          className={cn(chromeText.sm, 'block text-ink', !disabled && 'cursor-pointer')}
        >
          {label}
        </label>
        {hint && (
          <span id={hintId} className={cn(chromeText.xs, 'block text-ink3')}>
            {hint}
          </span>
        )}
      </span>
      <button
        tabIndex={disabled ? -1 : 0}
        ref={ref}
        id={switchId}
        type="button"
        role="switch"
        aria-checked={checked}
        aria-labelledby={labelId}
        aria-describedby={hint ? hintId : undefined}
        disabled={disabled}
        onClick={() => onChange(!checked)}
        className={cn(
          focusRing,
          'relative inline-flex h-5 w-9 shrink-0 items-center rounded-full border transition-colors motion-reduce:transition-none disabled:opacity-50',
          "pointer-coarse:before:absolute pointer-coarse:before:inset-x-[-0.25rem] pointer-coarse:before:inset-y-[-0.75rem] pointer-coarse:before:content-['']",
          hint && 'mt-0.5',
          checked ? 'border-transparent bg-[var(--eh,var(--accent))]' : 'border-edge2 bg-panel2',
        )}
      >
        <span
          aria-hidden="true"
          className={cn(
            'inline-block size-3.5 rounded-full shadow transition-transform motion-reduce:transition-none',
            checked
              ? 'translate-x-[1.1rem] bg-[var(--eh-contrast,var(--surface))] rtl:-translate-x-[1.1rem]'
              : 'translate-x-0.5 bg-ink3 rtl:-translate-x-0.5',
          )}
        />
      </button>
    </div>
  );
}

/** An in-app link drawn as a button. Anchor attributes (`title`, `aria-*`) pass through. */
export function ButtonLink({
  to,
  children,
  variant = 'ghost',
  icon,
  className,
  ...anchor
}: Omit<
  AnchorHTMLAttributes<HTMLAnchorElement>,
  'href' | 'children' | 'className' | 'dangerouslySetInnerHTML'
> & {
  readonly to: string;
  readonly children: ReactNode;
  readonly variant?: 'primary' | 'ghost';
  readonly icon?: ReactNode;
  readonly className?: string | undefined;
}) {
  return (
    <Button
      asChild
      variant={variant}
      size="sm"
      className={cn('shared-btn', `shared-btn--${variant}`, 'shared-btn--sm', className)}
    >
      <Link {...anchor} to={to}>
        {icon && <span className="shared-btn__icon">{icon}</span>}
        {children}
      </Link>
    </Button>
  );
}

/** A small panel of options that opens under its button; Escape or a click outside closes it. */
export function Menu({
  label,
  icon,
  text,
  children,
}: {
  readonly label: string;
  readonly icon: ReactNode;
  readonly text: string;
  readonly children: ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelId = useId();
  useEffect(() => {
    if (!open) return undefined;
    const onPointer = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      event.stopPropagation();
      setOpen(false);
      buttonRef.current?.focus();
    };
    document.addEventListener('pointerdown', onPointer);
    document.addEventListener('keydown', onKey, true);
    return () => {
      document.removeEventListener('pointerdown', onPointer);
      document.removeEventListener('keydown', onKey, true);
    };
  }, [open]);
  return (
    <div
      ref={rootRef}
      className="relative"
      onBlur={(event) => {
        const next = event.relatedTarget;
        if (open && next instanceof Node && !event.currentTarget.contains(next)) setOpen(false);
      }}
    >
      <button
        tabIndex={0}
        ref={buttonRef}
        type="button"
        title={label}
        aria-expanded={open}
        aria-controls={open ? panelId : undefined}
        onClick={() => setOpen((value) => !value)}
        className={cn(
          chromeText.xs,
          focusRing,
          RADIUS_CTRL,
          'inline-flex h-8 items-center gap-1.5 border border-border-default bg-control px-2 font-medium text-foreground-light hover:border-border-stronger hover:text-text [&>svg]:shrink-0',
          open && 'border-border-brand bg-accentbg text-text',
        )}
      >
        {icon}
        <span className="truncate">{text}</span>
      </button>
      {open && (
        <div
          id={panelId}
          role="group"
          aria-label={label}
          className="absolute end-0 top-full z-30 mt-1 w-max max-w-[calc(100vw-1rem)] rounded-[var(--radius)] border border-border-overlay bg-overlay p-1.5 shadow-theme-lg"
        >
          {children}
        </div>
      )}
    </div>
  );
}
