import { useEffect, useRef, useState } from 'react';
import { ContentMark } from '@/components/shared/ContentMark';
import { useReducedMotion } from '@/lib/utils/useReducedMotion';

/**
 * The first hero cipher: Gigabyte's landing, played as the clip beside the
 * backtracking demo.
 *
 * The still stays the first paint (it is the hero's LCP image) and the stand-in
 * when motion is reduced, the page is hidden, or the card leaves view. The clip
 * is decoration for the question under it: muted, looping, and inline.
 */
const ALT =
  'Gigabyte landing at the center of concentric ripples spreading through connected paths';

const asset = (file: string) => `${import.meta.env.BASE_URL}assets/memory-language/${file}`;

const STILL = {
  src: asset('quiz/gigabyte-ripples-768.webp'),
  srcSet: [
    `${asset('quiz/gigabyte-ripples-512.webp')} 512w`,
    `${asset('quiz/gigabyte-ripples-768.webp')} 768w`,
    `${asset('quiz/gigabyte-ripples-1200.webp')} 1200w`,
    `${asset('quiz/gigabyte-ripples.webp')} 1672w`,
  ].join(', '),
  sizes:
    '(max-width: 420px) calc(100vw - 22px), (max-width: 920px) calc(100vw - 32px), (max-width: 1180px) 48vw, 410px',
} as const;

const CLIP = asset('hero/gigabyte-jump.mp4');

export function HeroGigabyteScene() {
  const reducedMotion = useReducedMotion();
  const frameRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  const [pageVisible, setPageVisible] = useState(
    () => typeof document === 'undefined' || !document.hidden,
  );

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

  const playVideo = !reducedMotion && inView && pageVisible;

  return (
    <div
      ref={frameRef}
      className="mlbible-hero-scene"
      role="group"
      aria-label="Example BigO City visual clue: BFS"
    >
      {playVideo ? (
        <video
          src={CLIP}
          poster={STILL.src}
          width={1280}
          height={720}
          muted
          autoPlay
          loop
          playsInline
          preload="none"
          aria-label={ALT}
        />
      ) : (
        <img
          src={STILL.src}
          srcSet={STILL.srcSet}
          sizes={STILL.sizes}
          alt={ALT}
          loading="eager"
          decoding="async"
        />
      )}
      <ContentMark />
      <div className="mlbible-scene-question">
        <span>First cipher</span>
        <strong>What do the expanding rings mean?</strong>
        <div aria-hidden>
          <i>BFS?</i>
          <i>DFS?</i>
        </div>
      </div>
    </div>
  );
}
