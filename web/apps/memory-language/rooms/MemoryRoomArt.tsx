/**
 * Hand-drawn glyphs for the memory-room surfaces.
 *
 * Every mark is `currentColor` line art on a 24-unit grid, so it takes the
 * ink of whatever chip, rail heading or plate control it sits in and stays
 * crisp at any size. Decorative only: callers name the control in words.
 */

type GlyphProps = Readonly<{ className?: string }>;

const base = {
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.6,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  'aria-hidden': true,
  focusable: false,
};

/** An arched doorway with a lit lamp — "a room in the memory house". */
export function MemoryRoomDoorGlyph({ className }: GlyphProps) {
  return (
    <svg {...base} className={className}>
      <path d="M5 21V10a7 7 0 0 1 14 0v11" />
      <path d="M3 21h18" />
      <path d="M9 21v-7a3 3 0 0 1 6 0v7" />
      <circle cx="12" cy="7.2" r="1.15" fill="currentColor" stroke="none" />
      <path d="M12 4.2V3" opacity="0.7" />
      <path d="m8.4 5.4-.7-.8M15.6 5.4l.7-.8" opacity="0.7" />
    </svg>
  );
}

/** A pin with sonar rings — "there are marks hidden in this picture". */
export function HiddenCluesGlyph({ className }: GlyphProps) {
  return (
    <svg {...base} className={className}>
      <path d="M12 21s-5.5-5.1-5.5-9.6a5.5 5.5 0 0 1 11 0C17.5 15.9 12 21 12 21Z" />
      <circle cx="12" cy="11.3" r="1.9" />
      <path className="memory-room-glyph__ring" d="M3.6 6.4a9.6 9.6 0 0 1 2.3-2.6" opacity="0.75" />
      <path
        className="memory-room-glyph__ring"
        d="M20.4 6.4a9.6 9.6 0 0 0-2.3-2.6"
        opacity="0.75"
      />
      <path
        className="memory-room-glyph__ring memory-room-glyph__ring--far"
        d="M1.6 9.2A12 12 0 0 1 3 5.3M22.4 9.2A12 12 0 0 0 21 5.3"
        opacity="0.45"
      />
    </svg>
  );
}

/** A heavy opening quote mark for the room's one-line turn. */
export function TurnQuoteGlyph({ className }: GlyphProps) {
  return (
    <svg viewBox="0 0 32 24" aria-hidden focusable={false} className={className}>
      <path
        fill="currentColor"
        d="M3.4 22.6c-1.6-1.4-2.4-3.6-2.4-6.4C1 9.6 5 4 11.6 1.4l1.2 2.2C8.6 5.6 6.6 8.2 6.3 11.4c.4-.1.9-.2 1.4-.2 2.9 0 5 2.1 5 5.2 0 3.3-2.4 5.6-5.5 5.6-1.5 0-2.8-.5-3.8-1.4Zm17 0c-1.6-1.4-2.4-3.6-2.4-6.4 0-6.6 4-12.2 10.6-14.8l1.2 2.2c-4.2 2-6.2 4.6-6.5 7.8.4-.1.9-.2 1.4-.2 2.9 0 5 2.1 5 5.2 0 3.3-2.4 5.6-5.5 5.6-1.5 0-2.8-.5-3.8-1.4Z"
      />
    </svg>
  );
}

/** Three stacked frames — the paintings one problem can be remembered by. */
export function PaintingsGlyph({ className }: GlyphProps) {
  return (
    <svg {...base} className={className}>
      <rect x="3" y="7" width="14" height="11" rx="1.6" />
      <path d="M6 4.5h12.4A1.6 1.6 0 0 1 20 6.1V15" opacity="0.7" />
      <path d="m3.5 16 4.2-4.1 3.1 3 2.2-2 3.6 3.4" />
      <circle cx="13.2" cy="10.3" r="1.1" />
    </svg>
  );
}

/** Four ascending rungs — reading the room down to the code it builds. */
export function DepthLadderGlyph({ className }: GlyphProps) {
  return (
    <svg {...base} className={className}>
      <path d="M7 3v18M17 3v18" />
      <path d="M7 6.5h10M7 11h10M7 15.5h10" opacity="0.8" />
      <path d="M7 20h10" />
    </svg>
  );
}

/** A tool tray: a pencil and a lens crossing — the ways to study the plate. */
export function StudyToolsGlyph({ className }: GlyphProps) {
  return (
    <svg {...base} className={className}>
      <circle cx="9.5" cy="9.5" r="5" />
      <path d="m13.2 13.2 6.6 6.6" />
      <path d="M7.4 9.5h4.2M9.5 7.4v4.2" opacity="0.75" />
    </svg>
  );
}

/** An empty frame with a dashed brush stroke — "this part is not painted yet". */
export function UnpaintedFrameGlyph({ className }: GlyphProps) {
  return (
    <svg {...base} className={className}>
      <rect x="3.5" y="4.5" width="17" height="15" rx="2" />
      <path d="M7 15.5c2.2-3.8 4.5-3.8 6.4-1.6 1.2 1.4 2.4 1.4 3.6-.6" strokeDasharray="1.6 2.2" />
      <circle cx="9" cy="9" r="1.2" opacity="0.7" />
    </svg>
  );
}
