/**
 * Commands the jump palette lists after a `>`.
 *
 * The page owns a few house-wide actions itself; the room console registers
 * the ones only it can run (open a face, train a sign) while it is mounted.
 * A module store rather than a context because the palette is lazy and
 * mounted beside the workspace, not under it, and a provider at the page root
 * would re-render the house every time a face changed its list.
 */
import { useSyncExternalStore } from 'react';

export type JumpPaletteAction = Readonly<{
  id: string;
  label: string;
  group: 'Room' | 'House' | 'Practice';
  keys?: string;
  disabled?: boolean;
  run: () => void;
}>;

const EMPTY: readonly JumpPaletteAction[] = Object.freeze([]);

const owners = new Map<string, readonly JumpPaletteAction[]>();
let snapshot: readonly JumpPaletteAction[] = EMPTY;

type Listener = () => void;
const listeners = new Set<Listener>();

function publish() {
  const next = [...owners.values()].flat();
  snapshot = next.length ? Object.freeze(next) : EMPTY;
  for (const listener of listeners) listener();
}

function subscribe(listener: Listener) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

/**
 * Replace `owner`'s actions. The returned function withdraws them — but only
 * while they are still the ones this call put there, so a late cleanup from a
 * previous render cannot erase the list that replaced it.
 */
export function registerPaletteActions(
  owner: string,
  actions: readonly JumpPaletteAction[],
): () => void {
  owners.set(owner, actions);
  publish();
  return () => {
    if (owners.get(owner) !== actions) return;
    owners.delete(owner);
    publish();
  };
}

/** Every registered action, in registration order; the same array until one changes. */
export function usePaletteActions(): readonly JumpPaletteAction[] {
  return useSyncExternalStore(
    subscribe,
    () => snapshot,
    () => EMPTY,
  );
}
