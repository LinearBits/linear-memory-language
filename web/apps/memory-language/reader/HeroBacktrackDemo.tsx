import { useEffect, useRef, useState } from 'react';
import { ContentMark } from '@/components/shared/ContentMark';
import { useReducedMotion } from '@/lib/utils/useReducedMotion';

/**
 * The second hero cipher: backtracking as a room you walk.
 *
 * The district clip from the retired landing hero, framed the same way as the
 * Gigabyte BFS scene beside it — a full-bleed still, a cipher number, a
 * question, and the two moves it could be. Nothing above the frame names the
 * pattern: together the two cards open the page unanswered.
 *
 * The clip is decoration for a claim the copy already makes, so it carries no
 * controls: muted, looping, and inline. A poster replaces it when motion is
 * reduced, the page is hidden, or the clip leaves view. The answer chips are
 * hidden from assistive tech; the real quiz is below.
 */
const asset = (file: string) => `${import.meta.env.BASE_URL}assets/landing/${file}`;

const CLIP = {
  video: asset('hero-backtracking-quest.mp4'),
  poster: asset('hero-backtracking-quest.webp'),
  alt: 'Quest explores a digital labyrinth — backtracking, rebuilt as a walkable room',
} as const;

export function HeroBacktrackDemo() {
  const reducedMotion = useReducedMotion();
  const frameRef = useRef<HTMLElement>(null);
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
    <article
      ref={frameRef}
      className="mlbible-demo lb-mark-host"
      aria-label="Example BigO City visual clue: the digital labyrinth"
    >
      {!playVideo ? (
        <img
          src={CLIP.poster}
          width={854}
          height={480}
          loading="lazy"
          decoding="async"
          alt={CLIP.alt}
        />
      ) : (
        <video
          src={CLIP.video}
          poster={CLIP.poster}
          width={854}
          height={480}
          muted
          autoPlay
          loop
          playsInline
          preload="none"
          aria-label={CLIP.alt}
        />
      )}
      <ContentMark />
      <div className="mlbible-scene-question">
        <span>Second cipher</span>
        <strong>What is he doing?</strong>
        <div aria-hidden>
          <i>BACKTRACK?</i>
          <i>GREEDY?</i>
        </div>
      </div>
    </article>
  );
}
