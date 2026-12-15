import type { MouseEvent, ReactNode } from 'react';
import { chromeText, cn, focusRing } from '@linearbits/sdk/ui';
import { navigateToAppUrl } from '@/lib/navigation/appRoute';

/** A hued link with room for a leading icon, tall enough to tap in a list of links. */
export const linkClass = cn(
  focusRing,
  'inline-flex min-h-8 items-center gap-1 rounded-sm text-[var(--eh-ink)] hover:underline',
);

/** The small hued capitals above a district, room, or card title. */
export const eyebrowClass = cn(
  chromeText.xs,
  'font-semibold tracking-wide text-[var(--eh-ink)] uppercase',
);

/** One labelled fact, the term above its value; wrap several in a `<dl>`. */
export function Fact({
  label,
  children,
}: {
  readonly label: string;
  readonly children: ReactNode;
}) {
  return (
    <div>
      <dt className={cn(chromeText.xs, 'font-semibold text-[var(--eh-ink)]')}>{label}</dt>
      <dd className={cn(chromeText.sm, 'mt-0.5 text-ink2')}>{children}</dd>
    </div>
  );
}

/** A plain left click with no modifier, which the app handles itself instead of the browser. */
function isPlainClick(event: MouseEvent): boolean {
  return event.button === 0 && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey;
}

/** A link to another app surface (Coding Studio, Memory House) that opens in place. */
export function AppLink({
  href,
  className,
  children,
}: {
  readonly href: string;
  readonly className?: string | undefined;
  readonly children: ReactNode;
}) {
  return (
    <a
      href={href}
      onClick={(event) => {
        if (!isPlainClick(event)) return;
        event.preventDefault();
        navigateToAppUrl(href);
      }}
      className={className}
    >
      {children}
    </a>
  );
}

/** A link that opens outside the app in a new tab. */
export function OutLink({
  href,
  className,
  children,
}: {
  readonly href: string;
  readonly className?: string | undefined;
  readonly children: ReactNode;
}) {
  return (
    <a href={href} target="_blank" rel="noreferrer" className={className}>
      {children}
    </a>
  );
}
