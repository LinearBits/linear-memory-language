import { useEffect, useId, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRightIcon, type LucideIcon } from 'lucide-react';
import { chromeText, cn, focusRing, useModuleScreen } from '@linearbits/sdk/ui';
import { pageTitle } from '@/lib/seo/site';

function useDocumentTitle(label: string): void {
  useEffect(() => {
    const previous = document.title;
    document.title = pageTitle(label);
    return () => {
      document.title = previous;
    };
  }, [label]);
}

/** The eyebrow, or a link back to the module's landing page from one of its inner pages. */
function Crumb({
  eyebrow,
  title,
}: {
  readonly eyebrow?: string | undefined;
  readonly title: string;
}) {
  const screen = useModuleScreen();
  const parent =
    screen && screen.path !== screen.modulePath && screen.moduleTitle !== title ? screen : null;
  if (!parent && !eyebrow) return null;
  return (
    <span
      className={cn(
        chromeText.xs,
        'inline-flex min-w-0 items-center gap-1 text-foreground-lighter',
      )}
    >
      {parent ? (
        <Link
          to={parent.modulePath}
          className={cn(
            focusRing,
            'inline-flex min-w-0 items-center rounded-sm text-foreground-light underline-offset-4 transition-colors hover:text-text hover:underline pointer-coarse:min-h-[var(--studio-target-h,2.75rem)]',
          )}
        >
          <span className="truncate">{parent.moduleTitle}</span>
        </Link>
      ) : (
        <span className="truncate">{eyebrow}</span>
      )}
      <ChevronRightIcon
        aria-hidden="true"
        className="size-3 shrink-0 text-foreground-muted rtl:-scale-x-100"
      />
    </span>
  );
}

/**
 * The frame of a Memory Language page inside the app shell: a header (module
 * tile, title, lede, actions) over a body that scrolls, or that fills the
 * remaining height (`fill`) for a canvas or a two-pane reader.
 */
export function Page({
  icon: Icon,
  eyebrow,
  title,
  description,
  actions,
  children,
  bodyClassName,
  fill = false,
}: {
  readonly icon?: LucideIcon | undefined;
  readonly eyebrow?: string | undefined;
  readonly title: string;
  readonly description?: string | undefined;
  readonly actions?: ReactNode;
  readonly children: ReactNode;
  readonly bodyClassName?: string | undefined;
  readonly fill?: boolean;
}) {
  const titleId = useId();
  const screen = useModuleScreen();
  const TileIcon = Icon ?? screen?.icon;
  useDocumentTitle(eyebrow && eyebrow !== title ? `${title} · ${eyebrow}` : title);
  return (
    <section className="flex min-h-0 min-w-0 flex-1 flex-col bg-studio" aria-labelledby={titleId}>
      <header className="flex min-h-[var(--studio-header-h,2.75rem)] shrink-0 flex-wrap items-center justify-between gap-x-3 gap-y-1 border-b border-border-default bg-studio px-[var(--hpad,0.75rem)] py-1.5">
        <div className="flex min-w-0 items-center gap-2">
          {TileIcon && (
            <span
              aria-hidden="true"
              className="grid size-[var(--studio-subrow-h,1.75rem)] shrink-0 place-items-center rounded-[var(--studio-control,0.375rem)] border border-border-brand bg-[var(--eh-soft,var(--accent-bg))] text-[var(--eh-ink,var(--accent-text))]"
            >
              <TileIcon className="size-[var(--studio-nav-icon,1rem)]" />
            </span>
          )}
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-x-1.5">
              <Crumb eyebrow={eyebrow} title={title} />
              <h1
                id={titleId}
                className="text-sm leading-tight font-semibold tracking-tight text-text"
              >
                {title}
              </h1>
            </div>
            {description && (
              <p
                className={cn(
                  chromeText.xs,
                  'mt-0.5 line-clamp-2 max-w-[65ch] text-foreground-light',
                )}
              >
                {description}
              </p>
            )}
          </div>
        </div>
        {actions && (
          <div className="flex min-w-0 flex-wrap items-center gap-1 [&_:is(button,select)]:min-h-[var(--studio-control-h,2rem)] pointer-coarse:[&_:is(button,select)]:min-h-[var(--studio-target-h,2.75rem)]">
            {actions}
          </div>
        )}
      </header>
      <div
        className={cn(
          'min-h-0 min-w-0 flex-1',
          fill ? 'flex flex-col overflow-hidden' : 'overflow-y-auto px-[var(--hpad,1rem)] py-3',
          bodyClassName,
        )}
      >
        {children}
      </div>
    </section>
  );
}
