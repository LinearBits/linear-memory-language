import { useCallback, useEffect, useRef, useState } from 'react';
import { useLocation, useNavigate, useNavigationType } from 'react-router-dom';
import { createRuntimeToken } from '@/lib/runtime/appRuntimeTypes';
import { useAppRuntime } from '@/lib/runtime/RuntimeContext';

/** The query the setters wrote in the running event, before the router renders it. */
interface QueryParamBatch {
  written: { readonly key: string; readonly search: string; readonly pushed: boolean } | null;
}

const QUERY_PARAM_BATCH_TOKEN = createRuntimeToken<QueryParamBatch>(
  'memory-language/queryParamBatch',
);

/** A `''` fallback reads as any string, so `useQueryParam('q', '')` needs no type argument. */
type QueryValue<T extends string> = [T] extends [''] ? string : T;

interface QueryWrite {
  /** Add a history entry for a step the back button should undo (replace otherwise). */
  readonly push?: boolean | undefined;
  /** Other params to drop in the same write. */
  readonly resets?: readonly string[] | undefined;
}

type QuerySetter<V> = (next: V | null, how?: QueryWrite) => void;

/**
 * One piece of shareable view state kept in the URL query (`?chamber=…`), so
 * a link reopens the same view. The fallback is never written, and a value
 * outside `allowed` reads as the fallback. Several setters in one event land
 * in one URL with at most one history entry.
 */
export function useQueryParam<T extends string>(
  name: string,
  fallback: T,
  opts: { readonly allowed?: readonly T[] | undefined } = {},
): readonly [QueryValue<T>, QuerySetter<QueryValue<T>>] {
  const runtime = useAppRuntime();
  const location = useLocation();
  const navigate = useNavigate();
  const live = useRef({ key: location.key, search: location.search });
  live.current = { key: location.key, search: location.search };
  const raw = new URLSearchParams(location.search).get(name);
  const { allowed } = opts;
  const value =
    raw !== null && raw !== '' && (!allowed || (allowed as readonly string[]).includes(raw))
      ? raw
      : fallback;
  const setValue = useCallback(
    (next: string | null, how: QueryWrite = {}) => {
      const batch = runtime.get(QUERY_PARAM_BATCH_TOKEN, () => ({ written: null }));
      const { key, search } = live.current;
      const prior = batch.written?.key === key ? batch.written : null;
      const out = new URLSearchParams(prior ? prior.search : search);
      if (next === null || next === fallback || next === '') out.delete(name);
      else out.set(name, next);
      for (const other of how.resets ?? []) if (other !== name) out.delete(other);
      const query = out.toString();
      const nextSearch = query ? `?${query}` : '';
      if (batch.written === null) {
        queueMicrotask(() => {
          batch.written = null;
        });
      }
      const pushed = prior?.pushed === true;
      const push = how.push === true && !pushed;
      batch.written = { key, search: nextSearch, pushed: pushed || push };
      void navigate({ search: nextSearch }, { replace: !push });
    },
    [runtime, navigate, name, fallback],
  );
  return [value as QueryValue<T>, setValue] as const;
}

/** Typing rests this long before the URL follows. */
const TEXT_DELAY_MS = 300;

/**
 * Free text kept in the URL (`?q=`) for a search box: the input types into
 * local state and the URL follows once typing rests (at once when cleared).
 * Back, Forward, or an outside change to the param replaces the text.
 */
export function useQueryText(
  name: string,
): readonly [text: string, setText: (next: string) => void] {
  const [applied, setApplied] = useQueryParam(name, '');
  const { key: locationKey } = useLocation();
  const navigationType = useNavigationType();
  const [draft, setDraft] = useState<string | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const own = useRef<readonly string[]>([]);
  const seen = useRef({ applied, locationKey });

  useEffect(() => {
    const previous = seen.current;
    seen.current = { applied, locationKey };
    const traversedHistory = navigationType === 'POP' && locationKey !== previous.locationKey;
    const echo =
      !traversedHistory && navigationType === 'REPLACE' ? own.current.indexOf(applied) : -1;
    if (echo !== -1) {
      own.current = own.current.slice(echo + 1);
      return;
    }
    if (!traversedHistory && applied === previous.applied) return;
    own.current = [];
    if (timer.current !== null) clearTimeout(timer.current);
    timer.current = null;
    setDraft(null);
  }, [applied, locationKey, navigationType]);

  useEffect(
    () => () => {
      if (timer.current !== null) clearTimeout(timer.current);
    },
    [],
  );

  const setText = useCallback(
    (next: string) => {
      setDraft(next);
      if (timer.current !== null) clearTimeout(timer.current);
      timer.current = null;
      const write = () => {
        timer.current = null;
        if (own.current.length === 0 && next === seen.current.applied) return;
        own.current = [...own.current, next];
        setApplied(next);
      };
      if (next === '') write();
      else timer.current = setTimeout(write, TEXT_DELAY_MS);
    },
    [setApplied],
  );

  return [draft ?? applied, setText] as const;
}
