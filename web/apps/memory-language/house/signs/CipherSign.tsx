import { useState, type CSSProperties } from 'react';
import { climbArtFor, RUG_ART, TONE_SWATCHES } from '@/lib/memory/memoryLanguageGlyphs';
import type { MemoryRoomSceneFact } from '../../rooms/houseConsole';
import { useRoomSigns, type RoomSign } from './roomSigns';
import { useCipherArt } from './useCipherArt';

type CipherSignSize = 'tile' | 'chip' | 'lens';

/** Rendered size of each use, in CSS pixels; the thumbs are 4:3 crops. */
const SIZES: Readonly<Record<CipherSignSize, readonly [number, number]>> = {
  tile: [56, 42],
  chip: [32, 24],
  lens: [160, 120],
};

const RUG_STRIPES: Readonly<Record<string, number>> = { Easy: 1, Medium: 2, Hard: 3 };

function ClimbGlyph({ climbKey }: Readonly<{ climbKey: string }>) {
  const art = climbArtFor(climbKey);
  if (!art) return null;
  return (
    <svg className="mroom-sign__svg" viewBox="0 0 120 80" aria-hidden="true" focusable="false">
      <path className="mroom-sign__hill" d={art.hill} />
      {art.stairs.map((stair) => (
        <path key={stair.d} d={stair.d} strokeWidth={stair.width ?? 2} />
      ))}
    </svg>
  );
}

function RugGlyph({ difficulty }: Readonly<{ difficulty: string }>) {
  const art = RUG_ART.find((rug) => rug.difficulty === difficulty);
  if (!art) return null;
  const stripes = RUG_STRIPES[art.difficulty] ?? 1;
  return (
    <svg className="mroom-sign__svg" viewBox="0 0 120 80" aria-hidden="true" focusable="false">
      <rect x="14" y="18" width="92" height="44" rx="6" fill={art.fill} />
      {Array.from({ length: stripes }, (_, index) => (
        <rect
          key={index}
          x={60 - stripes * 6 + index * 12 + 3}
          y="18"
          width="6"
          height="44"
          fill={art.stripe}
        />
      ))}
    </svg>
  );
}

/**
 * A sign's picture: its cipher crop when the manifest has one, else the drawn
 * v2.0 glyph (climb staircase, striped rug, tone swatch), else the lane glyph.
 *
 * `decorative` is for hosts that already name the sign in text (a ribbon
 * tile's label, a strip chip): the picture then says nothing of its own.
 */
export function CipherSign({
  sign,
  size,
  decorative = false,
}: Readonly<{
  sign: Pick<RoomSign, 'artKey' | 'svg' | 'glyph' | 'slot' | 'name'> &
    Partial<Pick<RoomSign, 'drawKey'>>;
  size: CipherSignSize;
  decorative?: boolean;
}>) {
  const manifest = useCipherArt();
  const entry = sign.artKey ? manifest?.[sign.artKey] : undefined;
  const [width, height] = SIZES[size];
  // A manifest-listed crop that 404s falls back to the drawn sign, as the
  // other memory screens do, instead of a broken tile.
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const src = entry ? (size === 'lens' ? entry.thumb : entry.tile) : null;

  if (entry && src && src !== failedSrc && sign.svg !== 'rug') {
    return (
      <img
        className="mroom-sign"
        data-size={size}
        src={src}
        onError={() => setFailedSrc(src)}
        alt={decorative ? '' : entry.alt}
        loading="lazy"
        decoding="async"
        width={width}
        height={height}
      />
    );
  }

  const swatch = sign.slot === 'tone' && sign.drawKey ? TONE_SWATCHES[sign.drawKey] : undefined;
  const drawn =
    sign.svg === 'climb' && sign.drawKey ? (
      <ClimbGlyph climbKey={sign.drawKey} />
    ) : sign.svg === 'rug' && sign.drawKey ? (
      <RugGlyph difficulty={sign.drawKey} />
    ) : null;
  const style = swatch
    ? ({
        '--mroom-swatch-inner': swatch.inner,
        '--mroom-swatch-outer': swatch.outer,
      } as CSSProperties)
    : undefined;

  return (
    <span
      className="mroom-sign mroom-sign--drawn"
      data-size={size}
      data-mroom-slot={sign.slot}
      data-swatch={swatch ? 'true' : undefined}
      style={style}
      {...(decorative ? { 'aria-hidden': true } : { role: 'img', 'aria-label': sign.name })}
    >
      {drawn ?? (swatch ? null : <span className="mroom-sign__glyph">{sign.glyph}</span>)}
    </span>
  );
}

/**
 * The strip chip's lead in the full plate: the same sign the ribbon shows,
 * at chip size. Decorative; the chip's own name says what it is.
 */
export function SignGlyph({ fact }: Readonly<{ fact: MemoryRoomSceneFact }>) {
  const sign = useRoomSigns().find((candidate) => candidate.factId === fact.id);
  return sign ? <CipherSign sign={sign} size="chip" decorative /> : null;
}
