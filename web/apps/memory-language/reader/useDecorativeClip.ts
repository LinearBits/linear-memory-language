import { useEffect, useRef, useState, type RefObject } from 'react';
import { afterRoutePaint } from '@/lib/runtime/afterRoutePaint';
import { useReducedMotion } from '@/lib/utils/useReducedMotion';

function savesData(): boolean {
  const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
  return connection?.saveData === true;
}

/**
 * Whether a hero card may swap its still for its clip. The clips are decoration
 * and weigh megabytes, so they wait until the page has painted and is idle, and
 * never play off screen, in a hidden tab, or for a visitor saving data or motion.
 */
export function useDecorativeClip<T extends HTMLElement>(): {
  frameRef: RefObject<T | null>;
  playVideo: boolean;
} {
  const reducedMotion = useReducedMotion();
  const frameRef = useRef<T>(null);
  const [settled, setSettled] = useState(false);
  const [inView, setInView] = useState(false);
  const [pageVisible, setPageVisible] = useState(
    () => typeof document === 'undefined' || !document.hidden,
  );

  useEffect(() => {
    if (savesData()) return;
    return afterRoutePaint(() => setSettled(true));
  }, []);

  useEffect(() => {
    const frame = frameRef.current;
    if (!frame || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(Boolean(entry && entry.intersectionRatio >= 0.25)),
      { threshold: 0.25 },
    );
    observer.observe(frame);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const sync = () => setPageVisible(!document.hidden);
    document.addEventListener('visibilitychange', sync);
    return () => document.removeEventListener('visibilitychange', sync);
  }, []);

  return { frameRef, playVideo: settled && !reducedMotion && inView && pageVisible };
}
