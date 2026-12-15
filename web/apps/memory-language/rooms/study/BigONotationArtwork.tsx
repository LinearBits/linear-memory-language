import type { MemoryRoomClimbKey } from '@/lib/memory/roomSpec';
import { BIG_O_NOTATION_ART, BIG_O_NOTATION_ORDER } from '@/lib/memory/bigONotationArt';

function ArtImage({ notation }: Readonly<{ notation: MemoryRoomClimbKey }>) {
  const art = BIG_O_NOTATION_ART[notation];
  return (
    <img
      src={`${import.meta.env.BASE_URL}assets/complexity-stairs/${art.file}`}
      alt={`${notation}: ${art.description}`}
      loading="lazy"
      decoding="async"
    />
  );
}

export function BigONotationArtwork({
  notation,
  compare = false,
}: Readonly<{ notation: MemoryRoomClimbKey; compare?: boolean }>) {
  const art = BIG_O_NOTATION_ART[notation];
  return (
    <div className="mroom-big-o-art">
      <figure className="mroom-big-o-art__current">
        <ArtImage notation={notation} />
        <figcaption>
          <strong>
            {notation} · {art.name}
          </strong>
          <span>{art.description}</span>
        </figcaption>
      </figure>
      {compare ? (
        <details className="mroom-big-o-art__compare">
          <summary>Compare all Big O growth patterns</summary>
          <div className="mroom-big-o-art__gallery">
            {BIG_O_NOTATION_ORDER.map((key) => (
              <figure key={key} aria-current={key === notation ? 'true' : undefined}>
                <ArtImage notation={key} />
                <figcaption>
                  <strong>{key}</strong>
                  <span>{BIG_O_NOTATION_ART[key].name}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </details>
      ) : null}
    </div>
  );
}
