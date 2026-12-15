import {
  createContext,
  type ReactNode,
  useContext,
  useLayoutEffect,
  useState,
  useSyncExternalStore,
} from 'react';

/**
 * Which clue and cast cards are mounted right now, so a dot's `aria-controls`
 * names only targets that exist.
 *
 * Opt-in. The page drops Clues and Cast from its rail and mounts the scene
 * explorer only while comparing, so without this every dot would point at
 * ids that are not on the page. A host without a provider (the problem
 * dialog) keeps naming every fact and character exactly as before.
 */
type FocusTargets = Readonly<{
  mount: (id: string) => () => void;
  has: (id: string) => boolean;
  subscribe: (listener: () => void) => () => void;
  version: () => number;
}>;

function createFocusTargets(): FocusTargets {
  const mounted = new Map<string, number>();
  const listeners = new Set<() => void>();
  let version = 0;
  const emit = () => {
    version += 1;
    for (const listener of listeners) listener();
  };
  return {
    // Counted, not a set: StrictMode and a card that remounts under the same
    // id must not drop a target that is still on the page.
    mount: (id) => {
      const count = mounted.get(id) ?? 0;
      mounted.set(id, count + 1);
      if (count === 0) emit();
      return () => {
        const left = (mounted.get(id) ?? 1) - 1;
        if (left > 0) {
          mounted.set(id, left);
          return;
        }
        mounted.delete(id);
        emit();
      };
    },
    has: (id) => mounted.has(id),
    subscribe: (listener) => {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    version: () => version,
  };
}

const FocusTargetsContext = createContext<FocusTargets | null>(null);

export function MemoryRoomFocusTargetsProvider({ children }: Readonly<{ children: ReactNode }>) {
  const [targets] = useState(createFocusTargets);
  return <FocusTargetsContext.Provider value={targets}>{children}</FocusTargetsContext.Provider>;
}

/** Registers `id` for as long as the caller is mounted, and returns it. */
export function useMemoryRoomFocusTarget(id: string): string {
  const targets = useContext(FocusTargetsContext);
  // Layout, not passive: the plate re-renders with the reference before paint.
  useLayoutEffect(() => targets?.mount(id), [id, targets]);
  return id;
}

const noSubscribe = () => () => {};
const noVersion = () => 0;

/** Whether an id-ref may name `id`. Always true without a provider. */
export function useMemoryRoomFocusTargetMounted(): (id: string) => boolean {
  const targets = useContext(FocusTargetsContext);
  useSyncExternalStore(targets?.subscribe ?? noSubscribe, targets?.version ?? noVersion);
  return (id) => !targets || targets.has(id);
}
