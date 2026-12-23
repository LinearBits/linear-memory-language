import { useEffect, useId, useRef, useState, type ReactNode } from 'react';
import {
  ChevronRightIcon,
  PanelRightCloseIcon,
  PanelRightOpenIcon,
  type LucideIcon,
} from 'lucide-react';
import { chromeText, cn, focusRing, RADIUS_CTRL, RADIUS_SHELL } from '@linearbits/sdk/ui';
import { formatCount } from './format';
import { PanelBoundary } from './PanelBoundary';
import { usePref } from './usePref';

/**
 * A titled panel the reader can fold away. Its body is isolated: a render
 * error there shows a retry card and the rest of the page keeps working.
 */
export function Section({
  title,
  description,
  icon: Icon,
  count,
  actions,
  children,
  padded = false,
  flush = false,
  landmark = false,
  resetKeys,
  className,
}: {
  readonly title: string;
  readonly description?: string | undefined;
  readonly icon?: LucideIcon | undefined;
  /** A live figure beside the title. */
  readonly count?: number | undefined;
  readonly actions?: ReactNode;
  readonly children: ReactNode;
  readonly padded?: boolean | undefined;
  /** No frame of its own: a block inside a side panel. */
  readonly flush?: boolean | undefined;
  /** A named page region, for a page's main work area. */
  readonly landmark?: boolean | undefined;
  /** Retries a failed body when any of these values changes. */
  readonly resetKeys?: readonly unknown[] | undefined;
  readonly className?: string | undefined;
}) {
  const bodyId = useId();
  const headingId = useId();
  const [folded, setFolded] = useState(false);
  return (
    <section
      aria-labelledby={landmark ? headingId : undefined}
      className={cn(
        flush
          ? 'border-t border-border-default first:border-t-0'
          : cn(RADIUS_SHELL, 'overflow-hidden border border-border-default bg-surface-100'),
        className,
      )}
    >
      <header
        className={cn(
          'flex flex-wrap items-center gap-x-3 gap-y-1.5 px-3 py-1.5',
          !flush && 'bg-surface-75',
          !folded && 'border-b border-border-default',
        )}
      >
        <div className="min-w-[min(12rem,100%)] flex-1">
          <h2 id={headingId} className={cn(chromeText.sm, 'm-0 font-semibold text-ink')}>
            <button
              tabIndex={0}
              type="button"
              aria-expanded={!folded}
              aria-controls={folded ? undefined : bodyId}
              onClick={() => setFolded(!folded)}
              className={cn(
                focusRing,
                'group -mx-1 flex max-w-full items-center gap-1.5 rounded-sm px-1 text-start hover:text-[var(--eh-ink)]',
              )}
            >
              <ChevronRightIcon
                aria-hidden="true"
                className={cn(
                  'size-3.5 shrink-0 text-ink3 transition-transform motion-reduce:transition-none rtl:-scale-x-100',
                  !folded && 'rotate-90 rtl:-rotate-90',
                )}
              />
              {Icon && (
                <Icon aria-hidden="true" className="size-3.5 shrink-0 text-[var(--eh-ink)]" />
              )}
              <span className="min-w-0 wrap-anywhere">{title}</span>
              {count !== undefined && (
                <span className="shrink-0 rounded-full bg-panel2 px-1.5 text-[0.68rem] leading-4 font-medium text-ink2 tabular-nums">
                  <span className="sr-only">(</span>
                  {formatCount(count)}
                  <span className="sr-only">)</span>
                </span>
              )}
            </button>
          </h2>
          {description && !folded && (
            <p className={cn(chromeText.xs, 'mt-0.5 ps-5 text-ink3')}>{description}</p>
          )}
        </div>
        {actions && (
          <div className="ms-auto flex max-w-full min-w-0 flex-wrap items-center justify-end gap-1.5">
            {actions}
          </div>
        )}
      </header>
      {!folded && (
        <div id={bodyId} className={cn(padded && 'p-3')}>
          <PanelBoundary what={title} resetKeys={resetKeys} bare>
            {children}
          </PanelBoundary>
        </div>
      )}
    </section>
  );
}

/**
 * A main area with an inspector beside it on wide screens (below it on
 * narrow ones). The reader can hide the inspector; the choice is kept on
 * this device under `prefKey`.
 */
export function SplitView({
  children,
  inspector,
  inspectorTitle,
  inspectorResetKeys,
  prefKey,
}: {
  readonly children: ReactNode;
  readonly inspector: ReactNode;
  readonly inspectorTitle: string;
  readonly inspectorResetKeys?: readonly unknown[] | undefined;
  readonly prefKey: string;
}) {
  const [open, setOpen] = usePref<boolean>(prefKey, true);
  const hideRef = useRef<HTMLButtonElement>(null);
  const showRef = useRef<HTMLButtonElement>(null);
  const moveFocus = useRef(false);
  const asideId = useId();
  const toggle = (next: boolean) => {
    moveFocus.current = true;
    setOpen(next);
  };
  useEffect(() => {
    if (!moveFocus.current) return;
    moveFocus.current = false;
    (open ? hideRef : showRef).current?.focus();
  }, [open]);
  return (
    <div
      className={cn(
        'grid items-start gap-4',
        open
          ? 'lg:grid-cols-[minmax(0,1fr)_clamp(19rem,32%,26rem)]'
          : 'lg:grid-cols-[minmax(0,1fr)_auto]',
      )}
    >
      <div className="min-w-0">{children}</div>
      {open ? (
        <aside
          id={asideId}
          aria-label={inspectorTitle}
          className={cn(
            RADIUS_SHELL,
            'min-w-0 overflow-hidden border border-border-overlay bg-overlay lg:sticky lg:top-3 lg:max-h-[calc(100dvh-8rem)] lg:overflow-y-auto lg:overscroll-contain',
          )}
        >
          <header className="sticky top-0 z-10 flex items-center gap-2 border-b border-border-default bg-surface-75 px-3 py-2">
            <h2 className={cn(chromeText.sm, 'm-0 flex-1 truncate font-semibold text-text')}>
              {inspectorTitle}
            </h2>
            <button
              tabIndex={0}
              ref={hideRef}
              type="button"
              aria-expanded
              aria-controls={asideId}
              aria-label={`Hide ${inspectorTitle}`}
              title={`Hide ${inspectorTitle}`}
              onClick={() => toggle(false)}
              className={cn(
                focusRing,
                RADIUS_CTRL,
                'grid size-7 place-items-center text-ink3 hover:bg-panel2 hover:text-ink',
              )}
            >
              <PanelRightCloseIcon aria-hidden="true" className="size-3.5 rtl:-scale-x-100" />
            </button>
          </header>
          <PanelBoundary
            title={`${inspectorTitle} could not be shown.`}
            resetKeys={inspectorResetKeys}
            bare
          >
            {inspector}
          </PanelBoundary>
        </aside>
      ) : (
        <button
          tabIndex={0}
          ref={showRef}
          type="button"
          aria-expanded={false}
          aria-label={`Show ${inspectorTitle}`}
          title={`Show ${inspectorTitle}`}
          onClick={() => toggle(true)}
          className={cn(
            focusRing,
            RADIUS_CTRL,
            'inline-flex items-center gap-1.5 self-start border border-border-default bg-overlay px-2 py-1.5 text-foreground-light hover:border-border-stronger hover:text-text',
          )}
        >
          <PanelRightOpenIcon aria-hidden="true" className="size-3.5 rtl:-scale-x-100" />
          <span className={cn(chromeText.xs, 'font-medium lg:sr-only')}>{inspectorTitle}</span>
        </button>
      )}
    </div>
  );
}
