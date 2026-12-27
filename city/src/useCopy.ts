import { useCallback, useEffect, useRef, useState } from 'react';

export type CopyState = 'idle' | 'copied' | 'failed';

/** Copies text and reports the result for a moment. `reset` clears it when another item opens. */
export function useCopy() {
  const [state, setState] = useState<CopyState>('idle');
  const timer = useRef(0);
  const request = useRef(0);

  const reset = useCallback(() => {
    request.current += 1;
    window.clearTimeout(timer.current);
    setState('idle');
  }, []);

  useEffect(
    () => () => {
      request.current += 1;
      window.clearTimeout(timer.current);
    },
    [],
  );

  const copy = useCallback(async (text: string) => {
    const mine = ++request.current;
    let result: CopyState = 'copied';
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      result = 'failed';
    }
    if (mine !== request.current) return;
    window.clearTimeout(timer.current);
    setState(result);
    timer.current = window.setTimeout(() => setState('idle'), result === 'copied' ? 1800 : 2400);
  }, []);

  return { state, copy, reset };
}
