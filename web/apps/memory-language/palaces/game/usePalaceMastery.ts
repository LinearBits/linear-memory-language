import { useEffect, useRef, useState, type Dispatch, type SetStateAction } from 'react';

/** Opens the completion dialog once per completion: a later sync never reopens a closed one. */
export function usePalaceMastery(
  complete: boolean,
): readonly [boolean, Dispatch<SetStateAction<boolean>>] {
  const [open, setOpen] = useState(false);
  const shownRef = useRef(false);

  useEffect(() => {
    if (!complete) {
      shownRef.current = false;
      return undefined;
    }
    if (shownRef.current) return undefined;
    const frame = window.requestAnimationFrame(() => {
      shownRef.current = true;
      setOpen(true);
    });
    return () => window.cancelAnimationFrame(frame);
  }, [complete]);

  return [open, setOpen];
}
