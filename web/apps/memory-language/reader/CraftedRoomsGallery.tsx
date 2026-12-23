import { useState } from 'react';
import { EyeIcon, EyeOffIcon } from 'lucide-react';
import {
  CRAFTED_DIORAMA_ROOMS,
  type CraftedRoomPlateSpec,
} from '@/lib/memory/memoryDioramaCatalog';
import './memoryDiorama.css';

function RoomPlateCard({ room }: { readonly room: CraftedRoomPlateSpec }) {
  const [open, setOpen] = useState(false);
  return (
    <article className="mldio-appliance-card" data-testid={`crafted-room-${room.id}`}>
      <div className="mldio-appliance-card__media">
        <img
          src={room.image}
          alt={`${room.title} — ${room.pattern}`}
          loading="lazy"
          decoding="async"
        />
      </div>
      <div className="mldio-appliance-card__body">
        <span className="mldio-appliance-card__struct">
          {room.group} · {room.pattern}
        </span>
        <h3 className="mldio-appliance-card__name">{room.title}</h3>
        <p className="mldio-appliance-card__prompt">{room.paradox}</p>
        {open ? (
          <>
            <p className="mldio-appliance-card__story">{room.invariantRule}</p>
            <pre className="mldio-code">
              <code>{room.codeSnippet}</code>
            </pre>
          </>
        ) : null}
        <button
          tabIndex={0}
          type="button"
          className="mldio-reveal-btn is-ghost"
          style={{ marginTop: 'auto' }}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? (
            <>
              <EyeOffIcon size={13} aria-hidden="true" />
              <span>Hide invariant</span>
            </>
          ) : (
            <>
              <EyeIcon size={13} aria-hidden="true" />
              <span>Reveal invariant &amp; code</span>
            </>
          )}
        </button>
      </div>
    </article>
  );
}

/**
 * Gallery of the 17 newly crafted SQL relational vaults and missing/repaired
 * core algorithm room plates rendered in the 1:12 handcrafted miniature style.
 */
export function CraftedRoomsGallery() {
  const [group, setGroup] = useState<'all' | CraftedRoomPlateSpec['group']>('all');
  const visible =
    group === 'all'
      ? CRAFTED_DIORAMA_ROOMS
      : CRAFTED_DIORAMA_ROOMS.filter((room) => room.group === group);

  return (
    <section
      className="mldio-section"
      aria-labelledby="crafted-rooms-heading"
      data-testid="crafted-rooms-gallery"
    >
      <div className="mldio-head">
        <div>
          <span className="mldio-kicker">
            Freshly Crafted Plates · {CRAFTED_DIORAMA_ROOMS.length} Dioramas
          </span>
          <h2 id="crafted-rooms-heading" className="mldio-title">
            Relational SQL vaults &amp; repaired core rooms
          </h2>
          <p className="mldio-sub">
            All eleven SQL/database rooms plus six newly illustrated or corrected core algorithm
            scenes (including the linked-node Stack With Min fix and Coin Change II).
          </p>
        </div>

        <div className="mldio-links" role="group" aria-label="Filter crafted room plates">
          {(['all', 'SQL & Relational', 'Core Missing & Fixed'] as const).map((item) => (
            <button
              tabIndex={0}
              key={item}
              type="button"
              aria-pressed={group === item}
              className="mldio-link-chip"
              onClick={() => setGroup(item)}
              style={
                group === item
                  ? {
                      borderColor: 'var(--diorama-brass, var(--accent))',
                      background: 'var(--diorama-brass-soft, var(--accent-bg))',
                    }
                  : undefined
              }
            >
              {item === 'all' ? `All (${CRAFTED_DIORAMA_ROOMS.length})` : item}
            </button>
          ))}
        </div>
      </div>

      <div className="mldio-appliance-grid">
        {visible.map((room) => (
          <RoomPlateCard key={room.id} room={room} />
        ))}
      </div>
    </section>
  );
}
