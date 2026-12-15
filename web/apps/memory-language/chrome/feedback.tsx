import { useEffect, useRef, type ReactNode, type Ref, type RefObject } from 'react';
import { CloudOff, Search, SearchX, X } from 'lucide-react';
import {
  Btn,
  cn,
  EmptyState,
  FOCUSABLE_SELECTOR,
  focusRing,
  INPUT_CLS,
  RADIUS_CTRL,
} from '@linearbits/sdk/ui';
import { focusLost } from './focus';
import { useKeys } from './useKeys';

/** A read that failed: what failed, why, and a retry (plus another way out). */
export function LoadFailed({
  title,
  error,
  hint,
  onRetry,
  action,
  bare = false,
  className,
}: {
  readonly title: string;
  readonly error?: string | null | undefined;
  readonly hint?: string | undefined;
  readonly onRetry?: (() => void) | undefined;
  readonly action?: ReactNode;
  readonly bare?: boolean | undefined;
  readonly className?: string | undefined;
}) {
  const detail = error || hint;
  return (
    <div
      role="alert"
      className={cn(
        !bare && 'rounded-[var(--radius)] border border-dashed border-edge2 bg-panel',
        className,
      )}
    >
      <EmptyState
        className={bare ? 'py-6' : 'py-8'}
        icon={<CloudOff />}
        title={title}
        {...(detail ? { hint: detail } : {})}
        {...(onRetry || action
          ? {
              action: (
                <span className="inline-flex flex-wrap items-center justify-center gap-2">
                  {onRetry && (
                    <Btn variant="primary" onClick={onRetry}>
                      Try again
                    </Btn>
                  )}
                  {action}
                </span>
              ),
            }
          : {})}
      />
    </div>
  );
}

const SEARCH_BOX = 'input[type="search"]:not(:disabled)';

/** The block's ancestors, nearest first, up to the page's main region. */
function scopesOf(node: Element | null): readonly Element[] {
  const scopes: Element[] = [];
  for (let at = node?.parentElement; at && at !== document.body; at = at.parentElement) {
    scopes.push(at);
    if (at.matches('main,[role="main"],[role="dialog"]')) break;
  }
  return scopes;
}

/** The nearest search box that remains, else the first control around the cleared block. */
function defaultLanding(scopes: readonly Element[]): HTMLElement | null {
  const live = scopes.filter((scope) => scope.isConnected);
  for (const scope of live) {
    const box = scope.querySelector<HTMLElement>(SEARCH_BOX);
    if (box) return box;
  }
  return live[0]?.querySelector<HTMLElement>(FOCUSABLE_SELECTOR) ?? null;
}

/** Clear for a filtered-empty block: clearing removes the block, so focus moves on, not to the page. */
function ClearAction({
  label,
  onClear,
  focusAfterClear,
}: {
  readonly label: string;
  readonly onClear: () => void;
  readonly focusAfterClear: RefObject<HTMLElement | null> | undefined;
}) {
  const ref = useRef<HTMLButtonElement>(null);
  const cleared = useRef<readonly Element[] | null>(null);
  const after = useRef(focusAfterClear);
  after.current = focusAfterClear;
  useEffect(
    () => () => {
      const scopes = cleared.current;
      cleared.current = null;
      if (!scopes || !focusLost()) return;
      const target = after.current?.current;
      if (target?.isConnected) {
        target.focus();
        if (document.activeElement === target) return;
      }
      defaultLanding(scopes)?.focus();
    },
    [],
  );
  return (
    <Btn
      ref={ref}
      variant="ghost"
      onClick={() => {
        cleared.current = scopesOf(ref.current);
        onClear();
      }}
      onBlur={(event) => {
        if (event.relatedTarget) cleared.current = null;
      }}
    >
      {label}
    </Btn>
  );
}

/** A search or filter that left nothing to show, as `EmptyState` props, with a way back. */
export function noMatchesEmpty({
  onClear,
  clearLabel = 'Clear filters',
  title,
  hint = 'Try fewer filters or a different search.',
  icon = <SearchX />,
  action,
  focusAfterClear,
}: {
  readonly onClear: () => void;
  readonly clearLabel?: string | undefined;
  readonly title: string;
  readonly hint?: string | undefined;
  readonly icon?: ReactNode;
  readonly action?: ReactNode;
  /** Where focus goes once Clear removed the block; by default the nearest search box. */
  readonly focusAfterClear?: RefObject<HTMLElement | null> | undefined;
}): {
  readonly icon: ReactNode;
  readonly title: string;
  readonly hint: string;
  readonly action: ReactNode;
} {
  const clear = (
    <ClearAction label={clearLabel} onClear={onClear} focusAfterClear={focusAfterClear} />
  );
  return {
    icon,
    title,
    hint,
    action: action ? (
      <span className="inline-flex flex-wrap items-center justify-center gap-2">
        {clear}
        {action}
      </span>
    ) : (
      clear
    ),
  };
}

/**
 * A search input with its icon and an accessible name; `slashFocus` makes `/`
 * jump to it (one per page), and `onClear` adds a clear button while there is text.
 */
export function SearchField({
  value,
  onChange,
  label,
  placeholder,
  className,
  inputRef,
  slashFocus = false,
  onClear,
}: {
  readonly value: string;
  readonly onChange: (value: string) => void;
  readonly label: string;
  readonly placeholder?: string | undefined;
  readonly className?: string | undefined;
  readonly inputRef?: Ref<HTMLInputElement> | undefined;
  readonly slashFocus?: boolean | undefined;
  readonly onClear?: (() => void) | undefined;
}) {
  const ownRef = useRef<HTMLInputElement | null>(null);
  useKeys({ '/': () => ownRef.current?.focus() }, slashFocus);
  const setRef = (node: HTMLInputElement | null) => {
    ownRef.current = node;
    if (typeof inputRef === 'function') inputRef(node);
    else if (inputRef) inputRef.current = node;
  };
  const clearable = Boolean(onClear && value);
  return (
    <div className={cn('relative min-w-0', className)}>
      <Search
        aria-hidden="true"
        className="pointer-events-none absolute start-2.5 top-1/2 size-3.5 -translate-y-1/2 text-ink3"
      />
      <input
        ref={setRef}
        type="search"
        aria-label={label}
        aria-keyshortcuts={slashFocus ? '/' : undefined}
        placeholder={placeholder ?? label}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className={cn(
          INPUT_CLS,
          'min-h-[var(--studio-control-h,2rem)] ps-8 pointer-coarse:min-h-[var(--studio-target-h,2.75rem)] pointer-coarse:text-base',
          (slashFocus || clearable) && 'pe-8 pointer-coarse:pe-12',
          clearable && '[&::-webkit-search-cancel-button]:appearance-none',
        )}
      />
      {clearable ? (
        <button
          type="button"
          aria-label="Clear search"
          title="Clear search"
          onClick={() => {
            onClear?.();
            ownRef.current?.focus();
          }}
          className={cn(
            focusRing,
            RADIUS_CTRL,
            'absolute end-1.5 top-1/2 grid size-6 -translate-y-1/2 place-items-center text-ink3 hover:bg-panel2 hover:text-ink pointer-coarse:end-0 pointer-coarse:size-[var(--studio-target-h,2.75rem)]',
          )}
        >
          <X aria-hidden="true" className="size-3.5" />
        </button>
      ) : (
        slashFocus &&
        !value && (
          <kbd
            aria-hidden="true"
            className="pointer-events-none absolute end-2 top-1/2 -translate-y-1/2 rounded border border-edge bg-panel2 px-1 font-mono text-[0.7rem] leading-4 text-ink3"
          >
            /
          </kbd>
        )
      )}
    </div>
  );
}
