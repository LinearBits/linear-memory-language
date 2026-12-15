import { Component, createRef, type ErrorInfo, type ReactNode } from 'react';
import { cn, FOCUSABLE_SELECTOR } from '@linearbits/sdk/ui';
import { reloadOnceForStaleChunk } from '@/lib/runtime/staleChunkRecovery';
import { reportCrash } from '@/lib/telemetry/crashReporter';
import { LoadFailed } from './feedback';
import { focusLanding, focusLost } from './focus';

interface PanelBoundaryProps {
  readonly children: ReactNode;
  /** Names the panel in the failure card ("Could not show the grammar document.") and the report. */
  readonly what?: string | undefined;
  /** The failure clears when any of these values changes (a room, a layout). */
  readonly resetKeys?: readonly unknown[] | undefined;
  /** No frame: the failure sits inside a section body or an inspector. */
  readonly bare?: boolean | undefined;
  readonly title?: string | undefined;
  /** Classes for the failure's wrapper; a custom `fallback`'s wrapper is `display: contents` without them. */
  readonly fallbackClassName?: string | undefined;
  /** Draws the failure instead of the standard card. */
  readonly fallback?: ((retry: () => void, error: Error) => ReactNode) | undefined;
  /**
   * Also moves lost focus to the failure's first button when the crash comes
   * on the first render: for a surface that fills the page (a game).
   */
  readonly focusOnCrash?: boolean | undefined;
}

interface PanelBoundaryState {
  readonly error: Error | null;
}

/** Where the failure card sat, so focus can land on what replaces it. */
interface Spot {
  readonly parent: Element;
  readonly before: ChildNode | null;
  readonly after: ChildNode | null;
}

function firstFocusableAt({ parent, before, after }: Spot): HTMLElement | null {
  const start = before?.parentNode === parent ? before.nextSibling : parent.firstChild;
  const end = after?.parentNode === parent ? after : null;
  for (let node = start; node && node !== end; node = node.nextSibling) {
    if (!(node instanceof HTMLElement)) continue;
    if (node.matches(FOCUSABLE_SELECTOR)) return node;
    const inner = node.querySelector<HTMLElement>(FOCUSABLE_SELECTOR);
    if (inner) return inner;
  }
  return null;
}

function changed(a: readonly unknown[] | undefined, b: readonly unknown[] | undefined): boolean {
  if (a === b) return false;
  if (!a || !b || a.length !== b.length) return true;
  return a.some((value, index) => !Object.is(value, b[index]));
}

/**
 * Keeps a render error inside one panel: a failure card with a retry replaces
 * it while the rest of the page keeps working. The crash is reported and a
 * stale deploy chunk reloads the page once. When the crash took focus with
 * it, focus moves to the retry, and back into the panel after a retry.
 */
export class PanelBoundary extends Component<PanelBoundaryProps, PanelBoundaryState> {
  override state: PanelBoundaryState = { error: null };
  private readonly fallbackRef = createRef<HTMLDivElement>();
  private restoreSpot: Spot | null = null;

  static getDerivedStateFromError(error: Error): PanelBoundaryState {
    return { error };
  }

  override componentDidCatch(error: Error, info: ErrorInfo) {
    if (reloadOnceForStaleChunk(error)) return;
    reportCrash(error, {
      where: 'memory-language-panel',
      tags: { panel: this.props.what ?? 'unnamed' },
      extra: { componentStack: info.componentStack?.split('\n').slice(0, 8).join('\n') ?? '' },
    });
  }

  override componentDidMount() {
    if (this.state.error !== null && this.props.focusOnCrash && focusLost()) this.focusFallback();
  }

  private focusFallback() {
    const box = this.fallbackRef.current;
    const target =
      box?.querySelector<HTMLElement>('button:not([disabled])') ??
      box?.querySelector<HTMLElement>(FOCUSABLE_SELECTOR);
    target?.focus({ preventScroll: true });
  }

  override getSnapshotBeforeUpdate(): Element | null {
    const active = document.activeElement;
    return active && active !== document.body ? active : null;
  }

  override componentDidUpdate(
    previous: PanelBoundaryProps,
    previousState: PanelBoundaryState,
    focused: Element | null,
  ) {
    const { error } = this.state;
    if (previousState.error !== null && error !== null) {
      if (changed(previous.resetKeys, this.props.resetKeys)) this.setState({ error: null });
      return;
    }
    if (
      previousState.error === null &&
      error !== null &&
      (this.props.focusOnCrash || (focused !== null && !focused.isConnected)) &&
      focusLost()
    ) {
      this.focusFallback();
    } else if (previousState.error !== null && error === null) {
      const spot = this.restoreSpot;
      this.restoreSpot = null;
      if (!spot?.parent.isConnected || !focusLost()) return;
      const landing = firstFocusableAt(spot);
      if (landing) {
        focusLanding(landing);
      } else if (spot.parent instanceof HTMLElement) {
        if (!spot.parent.hasAttribute('tabindex')) spot.parent.tabIndex = -1;
        focusLanding(spot.parent);
      }
    }
  }

  private readonly retry = () => {
    const { error } = this.state;
    if (error && reloadOnceForStaleChunk(error)) return;
    const box = this.fallbackRef.current;
    this.restoreSpot =
      box?.parentElement && box.contains(document.activeElement)
        ? { parent: box.parentElement, before: box.previousSibling, after: box.nextSibling }
        : null;
    this.setState({ error: null });
  };

  override render() {
    const { error } = this.state;
    if (!error) return this.props.children;
    const { fallback, what, bare = false, title, fallbackClassName } = this.props;
    if (fallback) {
      return (
        <div
          ref={this.fallbackRef}
          tabIndex={-1}
          className={cn('outline-none', fallbackClassName ?? 'contents')}
        >
          {fallback(this.retry, error)}
        </div>
      );
    }
    return (
      <div ref={this.fallbackRef} tabIndex={-1} className={cn('outline-none', fallbackClassName)}>
        <LoadFailed
          title={title ?? (what ? `Could not show ${what}.` : 'This panel could not be shown.')}
          hint="The rest of the page still works."
          onRetry={this.retry}
          bare={bare}
        />
      </div>
    );
  }
}
