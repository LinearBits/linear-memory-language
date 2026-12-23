/**
 * Commands the jump palette lists after a `>`.
 *
 * The page owns a few house-wide actions itself; the room console registers
 * the ones only it can run (open a face, train a sign) while it is mounted.
 * A module store rather than a context because the palette is lazy and
 * mounted beside the workspace, not under it, and a provider at the page root
 * would re-render the house every time a face changed its list.
 */
import { useCallback, useSyncExternalStore } from 'react';
import { createRuntimeToken, type AppRuntime } from '@/lib/runtime/appRuntimeTypes';
import { useAppRuntime } from '@/lib/runtime/RuntimeContext';

export type JumpPaletteAction = Readonly<{
  id: string;
  label: string;
  group: 'Room' | 'House' | 'Practice';
  keys?: string;
  disabled?: boolean;
  run: () => void;
}>;

const EMPTY: readonly JumpPaletteAction[] = Object.freeze([]);

type Listener = () => void;

interface PaletteActionsStore {
  readonly owners: Map<string, readonly JumpPaletteAction[]>;
  readonly listeners: Set<Listener>;
  snapshot: readonly JumpPaletteAction[];
  readonly publish: () => void;
  readonly subscribe: (listener: Listener) => () => void;
}

const PALETTE_ACTIONS_TOKEN = createRuntimeToken<PaletteActionsStore>(
  'memory-language/paletteActions',
);

function paletteActionsStore(runtime: AppRuntime): PaletteActionsStore {
  return runtime.get(PALETTE_ACTIONS_TOKEN, () => {
    const store: PaletteActionsStore = {
      owners: new Map<string, readonly JumpPaletteAction[]>(),
      listeners: new Set<Listener>(),
      snapshot: EMPTY,
      publish() {
        const next = [...store.owners.values()].flat();
        store.snapshot = next.length ? Object.freeze(next) : EMPTY;
        for (const listener of store.listeners) listener();
      },
      subscribe(listener: Listener) {
        store.listeners.add(listener);
        return () => {
          store.listeners.delete(listener);
        };
      },
    };
    return store;
  });
}

/**
 * Replace `owner`'s actions. The returned function withdraws them — but only
 * while they are still the ones this call put there, so a late cleanup from a
 * previous render cannot erase the list that replaced it.
 */
export function registerPaletteActions(
  runtime: AppRuntime,
  owner: string,
  actions: readonly JumpPaletteAction[],
): () => void {
  const store = paletteActionsStore(runtime);
  store.owners.set(owner, actions);
  store.publish();
  return () => {
    if (store.owners.get(owner) !== actions) return;
    store.owners.delete(owner);
    store.publish();
  };
}

/** Every registered action, in registration order; the same array until one changes. */
export function usePaletteActions(): readonly JumpPaletteAction[] {
  const store = paletteActionsStore(useAppRuntime());
  const read = useCallback(() => store.snapshot, [store]);
  return useSyncExternalStore(store.subscribe, read, () => EMPTY);
}
