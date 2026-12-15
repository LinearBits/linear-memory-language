import type { CSSProperties, HTMLAttributes, ReactNode } from 'react';
import { cn } from '@linearbits/sdk/ui';

type Block = Omit<HTMLAttributes<HTMLElement>, 'children'> & { readonly children: ReactNode };

/** A responsive card grid: as many columns as fit `min`; `fit` stretches a short row. */
export function Grid({
  min = '16rem',
  as: Tag = 'div',
  fit = false,
  label,
  className,
  style,
  role,
  children,
  ...rest
}: Block & {
  readonly min?: string | undefined;
  readonly as?: 'div' | 'ul' | undefined;
  readonly fit?: boolean | undefined;
  readonly label?: string | undefined;
}) {
  const list = Tag === 'ul';
  return (
    <Tag
      {...rest}
      role={role ?? (list ? 'list' : undefined)}
      aria-label={label ?? rest['aria-label']}
      className={cn(
        'grid gap-3',
        fit
          ? 'grid-cols-[repeat(auto-fit,minmax(min(var(--grid-min),100%),1fr))]'
          : 'grid-cols-[repeat(auto-fill,minmax(min(var(--grid-min),100%),1fr))]',
        list && 'm-0 list-none p-0',
        className,
      )}
      style={{ ...style, '--grid-min': min } as CSSProperties}
    >
      {children}
    </Tag>
  );
}

/** A vertical stack with the section rhythm between its children (`tight`: the item gap). */
export function Stack({
  tight = false,
  as: Tag = 'div',
  className,
  role,
  children,
  ...rest
}: Block & {
  readonly tight?: boolean | undefined;
  readonly as?: 'div' | 'ol' | 'dl' | undefined;
}) {
  return (
    <Tag
      {...rest}
      role={role ?? (Tag === 'ol' ? 'list' : undefined)}
      className={cn(
        'flex flex-col',
        tight ? 'gap-2' : 'gap-3',
        Tag !== 'div' && 'm-0 list-none p-0',
        className,
      )}
    >
      {children}
    </Tag>
  );
}

/** Side-by-side sections: one column on narrow screens, two from `lg`. */
export function Columns({ className, children, ...rest }: Block) {
  return (
    <div {...rest} className={cn('grid items-start gap-3 lg:grid-cols-2', className)}>
      {children}
    </div>
  );
}

/** A named bar of search and filter controls above a list: `start` grows, `end` sits at the end. */
export function Toolbar({
  label,
  start,
  end,
}: {
  readonly label: string;
  readonly start: ReactNode;
  readonly end?: ReactNode;
}) {
  return (
    <div
      role="group"
      aria-label={label}
      className="flex flex-wrap items-center gap-x-3 gap-y-2 rounded-[var(--radius)] border border-edge bg-panel p-2"
    >
      <div className="flex min-w-0 flex-[1_1_20rem] flex-wrap items-center gap-2">{start}</div>
      {end && <div className="ms-auto flex flex-wrap items-center gap-2">{end}</div>}
    </div>
  );
}
