import { useSyncExternalStore } from 'react';
import { DecodeLens } from '../signs/DecodeLens';
import { DecodeBeam } from '../transmission/DecodeBeam';

const BEAM_QUERY = '(min-width: 640px)';

function beamQuery(): MediaQueryList | null {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return null;
  return window.matchMedia(BEAM_QUERY);
}

function subscribe(listener: () => void) {
  const query = beamQuery();
  if (!query || typeof query.addEventListener !== 'function') return () => {};
  query.addEventListener('change', listener);
  return () => query.removeEventListener('change', listener);
}

const roomForBeam = () => beamQuery()?.matches ?? false;

/**
 * The full plate's decode: the sign being pointed at as a small glass card
 * over the stage, and the beam from its dot into the code drawer. Rendered in
 * the layer's own slot, so the focus trap, the inert siblings and native
 * fullscreen all carry it. A phone-width layer has no room for a beam to
 * cross, only for the card.
 */
export function HoloDecode() {
  const beam = useSyncExternalStore(subscribe, roomForBeam, () => false);
  return (
    <div className="mroom-holo">
      <DecodeLens variant="compact" />
      {beam ? (
        <DecodeBeam frame=".mroom-immersive__body" target="code" requireBeside={false} />
      ) : null}
    </div>
  );
}
