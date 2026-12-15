import { useEffect, useId, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, type LucideIcon } from 'lucide-react';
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
    <p className={cn(chromeText.xs, 'flex min-w-0 items-center gap-1 text-ink3')}>
      {parent ? (
        <>
          <Link
            to={parent.modulePath}
            className={cn(focusRing, 'truncate rounded-sm underline-offset-2 hover:underline')}
          >
            {parent.moduleTitle}
          </Link>
          <ChevronRight aria-hidden="true" className="size-3 shrink-0 rtl:-scale-x-100" />
        </>
      ) : (
        <span className="truncate">{eyebrow}</span>
      )}
    </p>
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
    <section className="flex min-h-0 min-w-0 flex-1 flex-col" aria-labelledby={titleId}>
      <header className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-b border-edge px-[var(--hpad,1rem)] py-2">
        <div className="flex min-w-0 items-center gap-3">
          {TileIcon && (
            <span
              aria-hidden="true"
              className="grid size-9 shrink-0 place-items-center rounded-[var(--radius)] bg-[var(--eh-soft)] text-[var(--eh-ink)]"
            >
              <TileIcon className="size-4" />
            </span>
          )}
          <div className="min-w-0">
            <Crumb eyebrow={eyebrow} title={title} />
            <h1
              id={titleId}
              className="text-lg leading-tight font-semibold tracking-tight text-ink"
            >
              {title}
            </h1>
            {description && (
              <p className={cn(chromeText.xs, 'mt-0.5 line-clamp-2 max-w-[65ch] text-ink3')}>
                {description}
              </p>
            )}
          </div>
        </div>
        {actions && <div className="flex flex-wrap items-center gap-1.5">{actions}</div>}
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
