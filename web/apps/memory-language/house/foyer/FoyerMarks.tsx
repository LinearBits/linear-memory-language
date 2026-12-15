/**
 * Marks that explain a memory room without a paragraph of pedagogy.
 *
 * The painting hangs the algorithm as furniture. You walk the objects in
 * order. Then the lights go out — if you can still name each thing, you
 * own the pattern.
 */

const deco = {
  fill: 'none' as const,
  xmlns: 'http://www.w3.org/2000/svg',
  'aria-hidden': true as const,
  focusable: false as const,
};

export function FoyerHouseMark() {
  return (
    <svg {...deco} className="mroom-foyer__house-mark" viewBox="0 0 20 18">
      <path
        d="M1.8 8.4 10 2.2 18.2 8.4"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path d="M3.8 8.6V16.2h12.4V8.6" stroke="currentColor" strokeWidth="1.4" />
      <rect x="8.15" y="11" width="3.7" height="5.2" rx="0.45" fill="currentColor" />
      <rect x="5" y="10" width="2.4" height="2.4" rx="0.35" className="mroom-foyer__mark-fill" />
      <rect x="12.6" y="10" width="2.4" height="2.4" rx="0.35" className="mroom-foyer__mark-fill" />
    </svg>
  );
}

/** Cutaway: the painting is furniture → you walk the numbers → you name them in the dark. */
export function FoyerRoomScene() {
  return (
    <svg
      className="mroom-foyer__scene-svg"
      viewBox="0 0 348 158"
      role="img"
      aria-labelledby="mroom-scene-title"
    >
      <title id="mroom-scene-title">
        Three rooms: furniture is the algorithm, a path walks it, then you name it in the dark
      </title>
      <defs>
        <clipPath id="mroom-house">
          <rect x="8" y="18" width="332" height="126" rx="14" />
        </clipPath>
      </defs>

      <g clipPath="url(#mroom-house)">
        <rect
          className="mroom-foyer__scene-room mroom-foyer__scene-room--live"
          x="8"
          y="18"
          width="110"
          height="126"
        />
        <rect
          className="mroom-foyer__scene-room mroom-foyer__scene-room--walk"
          x="118"
          y="18"
          width="112"
          height="126"
        />
        <rect
          className="mroom-foyer__scene-room mroom-foyer__scene-room--speak"
          x="230"
          y="18"
          width="110"
          height="126"
        />
      </g>
      <rect className="mroom-foyer__scene-wall" x="8" y="18" width="332" height="126" rx="14" />
      <path className="mroom-foyer__scene-floor" d="M20 128h308" />
      <path className="mroom-foyer__scene-ink" d="M118 18v70M118 124v20M230 18v70M230 124v20" />
      <path className="mroom-foyer__scene-door" d="M118 90v32M230 90v32" />

      <text className="mroom-foyer__scene-label" x="63" y="36">
        live
      </text>
      <text className="mroom-foyer__scene-label" x="174" y="36">
        walk
      </text>
      <text className="mroom-foyer__scene-label" x="285" y="36">
        speak
      </text>

      {/* Room 1 — a lit room: painting, lamp, table */}
      <rect className="mroom-foyer__scene-pane" x="64" y="44" width="44" height="30" rx="3" />
      <rect className="mroom-foyer__scene-plate" x="68" y="48" width="36" height="22" rx="2" />
      <circle className="mroom-foyer__scene-pin" cx="76" cy="56" r="3.1" />
      <circle className="mroom-foyer__scene-pin" cx="86" cy="64" r="3.1" />
      <circle className="mroom-foyer__scene-pin" cx="96" cy="56" r="3.1" />
      <circle className="mroom-foyer__scene-glow" cx="40" cy="78" r="16" />
      <path className="mroom-foyer__scene-shade" d="M28 82 40 66 52 82Z" />
      <path className="mroom-foyer__scene-accent" d="M40 82v14" />
      <circle className="mroom-foyer__scene-lamp" cx="40" cy="74" r="3.2" />
      <rect className="mroom-foyer__scene-fill" x="20" y="96" width="52" height="12" rx="2.2" />
      <rect className="mroom-foyer__scene-fill" x="24" y="108" width="5" height="14" rx="1" />
      <rect className="mroom-foyer__scene-fill" x="63" y="108" width="5" height="14" rx="1" />
      <rect className="mroom-foyer__scene-solid" x="22" y="116" width="14" height="10" rx="1.4" />
      <rect className="mroom-foyer__scene-solid" x="56" y="116" width="14" height="10" rx="1.4" />

      {/* Room 2 — the dots leave the wall and become a route */}
      <path className="mroom-foyer__scene-path" d="M146 64c20 10 38 18 52 24" />
      <path className="mroom-foyer__scene-path" d="M198 92c-8 10-26 18-40 22" />
      <circle className="mroom-foyer__scene-pin" cx="146" cy="58" r="11" />
      <circle className="mroom-foyer__scene-pin" cx="202" cy="88" r="11" />
      <circle className="mroom-foyer__scene-pin" cx="156" cy="118" r="11" />
      <text className="mroom-foyer__scene-num" x="146" y="62">
        1
      </text>
      <text className="mroom-foyer__scene-num" x="202" y="92">
        2
      </text>
      <text className="mroom-foyer__scene-num" x="156" y="122">
        3
      </text>

      {/* Room 3 — empty room; one bubble holds the missing furniture */}
      <rect className="mroom-foyer__scene-ghost" x="246" y="100" width="44" height="10" rx="2" />
      <rect className="mroom-foyer__scene-ghost" x="250" y="110" width="4" height="12" rx="1" />
      <rect className="mroom-foyer__scene-ghost" x="282" y="110" width="4" height="12" rx="1" />
      <circle className="mroom-foyer__scene-ghost" cx="268" cy="86" r="8" />

      <g className="mroom-foyer__scene-bubble">
        <rect x="248" y="42" width="70" height="28" rx="8" />
        <path d="M292 70v6l8-6z" />
        <circle className="mroom-foyer__scene-lamp" cx="262" cy="54" r="4" />
        <path className="mroom-foyer__scene-accent" d="M262 58v6" />
        <rect
          className="mroom-foyer__scene-bubble-icon"
          x="276"
          y="52"
          width="16"
          height="6"
          rx="1.2"
        />
        <rect
          className="mroom-foyer__scene-bubble-icon"
          x="300"
          y="50"
          width="8"
          height="10"
          rx="1.2"
        />
      </g>

      <circle className="mroom-foyer__scene-walker" cx="322" cy="116" r="5" />
      <path className="mroom-foyer__scene-walker-body" d="M322 122v16" />
      <path
        className="mroom-foyer__scene-walker-body"
        d="M322 128h-8M322 138l-6 6M322 138 328 144"
      />

      <path
        className="mroom-foyer__scene-path mroom-foyer__scene-path--long"
        d="M40 92C76 110 108 84 146 58c30 10 42 22 56 30 18 4 42-4 86 18"
      />
    </svg>
  );
}

function LiveMark() {
  return (
    <svg {...deco} viewBox="0 0 64 48">
      <rect className="mroom-foyer__mark-room" x="5" y="7" width="54" height="36" rx="6" />
      <rect
        x="34"
        y="13"
        width="18"
        height="13"
        rx="2"
        className="mroom-foyer__mark-fill"
        stroke="currentColor"
        strokeWidth="1.2"
      />
      <circle cx="39" cy="18" r="2" className="mroom-foyer__mark-pin" />
      <circle cx="44.5" cy="22" r="2" className="mroom-foyer__mark-pin" />
      <circle cx="50" cy="18" r="2" className="mroom-foyer__mark-pin" />
      <rect x="11" y="28" width="22" height="7" rx="1.5" className="mroom-foyer__mark-fill" />
      <circle cx="22" cy="20" r="5" className="mroom-foyer__mark-glow" />
      <path d="M22 22v6" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}

function WalkMark() {
  return (
    <svg {...deco} viewBox="0 0 64 48">
      <rect className="mroom-foyer__mark-room" x="5" y="7" width="54" height="36" rx="6" />
      <path className="mroom-foyer__mark-path" d="M16 34c8-10 14-16 24-16 8 0 12 8 20 8" />
      <circle cx="16" cy="34" r="5.4" className="mroom-foyer__mark-pin" />
      <circle cx="40" cy="18" r="5.4" className="mroom-foyer__mark-pin" />
      <circle cx="54" cy="26" r="5.4" className="mroom-foyer__mark-pin" />
      <text x="16" y="36.8" textAnchor="middle" className="mroom-foyer__mark-num">
        1
      </text>
      <text x="40" y="20.8" textAnchor="middle" className="mroom-foyer__mark-num">
        2
      </text>
      <text x="54" y="28.8" textAnchor="middle" className="mroom-foyer__mark-num">
        3
      </text>
    </svg>
  );
}

function SpeakMark() {
  return (
    <svg {...deco} viewBox="0 0 64 48">
      <rect className="mroom-foyer__mark-room" x="5" y="7" width="54" height="36" rx="6" />
      <rect x="12" y="28" width="18" height="6" rx="1.3" className="mroom-foyer__mark-ghost" />
      <rect x="36" y="12" width="18" height="14" rx="5" className="mroom-foyer__mark-fill" />
      <path d="M44 26v3l4-3z" className="mroom-foyer__mark-fill" />
      <circle cx="41" cy="19" r="2" className="mroom-foyer__mark-pin" />
      <rect x="45" y="17.4" width="6" height="2.4" rx="0.6" fill="currentColor" />
      <circle cx="50" cy="34" r="3.6" fill="currentColor" />
      <path d="M50 37.6v6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

const BEATS = [
  {
    id: 'live',
    title: 'The pattern is furniture',
    lead: 'Every moving part hangs in the room as a thing you can see.',
    Mark: LiveMark,
  },
  {
    id: 'walk',
    title: 'Walk it in order',
    lead: 'Numbered objects, door to door. You take a route, not a list.',
    Mark: WalkMark,
  },
  {
    id: 'speak',
    title: 'Then say it in the dark',
    lead: 'The painting goes away. Name each object and you own the pattern.',
    Mark: SpeakMark,
  },
] as const;

export function FoyerIdeaLoop() {
  return (
    <ol
      className="mroom-foyer__loop"
      aria-label="How a memory room works"
      data-testid="memory-rooms-foyer-idea"
    >
      {BEATS.map(({ id, title, lead, Mark }) => (
        <li key={id} className="mroom-foyer__beat">
          <span className="mroom-foyer__beat-mark" data-beat={id}>
            <Mark />
          </span>
          <strong>{title}</strong>
          <span>{lead}</span>
        </li>
      ))}
    </ol>
  );
}
