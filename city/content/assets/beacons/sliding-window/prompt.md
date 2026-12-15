# One real sliding window — `sliding-window`
> Family: beacons · Grammar v2.0 · Drop renders in this folder: `sheet.png` (reference sheet), `hero.png` (three-quarter hero), `variants/<state>.png`, `in-situ.png`.

## What it is
A small wooden picture-frame with no glass stands on a rail of letter tiles so you can see three to five tiles through it, and a person holds it with one hand on each side, ready to slide it along.

## What it means in a room
- **Stable meaning:** Sliding-window technique.
- **What the student infers:** two indices; expand the right edge, shrink the left while the window is invalid.
- **Reads at thumbnail by:** silhouette (S-class) — one upright rectangle standing on a row of small squares, several squares inside it, two hands on its sides. Grayscale: the open rectangle over the tile row; profile: the frame's thin upright with a hand on it.

## Canonical look — the spec every render must match
- **The frame.** One **glassless rectangular wooden frame**, standing upright on the tile rail. Height = one letter tile (15 cm, canon tile height); width = **4 tiles** by default (canon choice; 3–5 allowed, each tile 12 cm wide plus 1 cm gaps → 51 cm). Frame stock 2 cm square, plain honey pine **#D9A85C** (canon choice), matte, square mitred corners, no moulding, no hinges, no pane, no sill.
- **How it stands.** Its two uprights stand on the rail itself, straddling the tile row, so the tiles inside it are fully visible through the opening; it slides along the rail.
- **The rail.** The compositor's bench tile rail: a long flat wooden rail holding single-letter tiles in one row, each tile 12 × 15 cm, pale cream face, one black letter; word ends are blank, slightly lower spacer tiles.
- **The hands.** **One hand flat on each upright** — always, in every instant. The performer leans in behind or beside the rail.
- **The performer.** Any cast human, canon chibi. Face and body: leading-edge focus — brows level, eyes locked on the frame's leading edge, small closed-mouth smile, leaning in, a hand on each upright, weight forward. Pairs naturally with Buffer (Buffer + one real sliding window is the string pair).
- **Deliberately absent.** No glass, no wall, no curtain, no sash, no second frame, no hinges, no numerals on the frame.

## States & variants
- **k = 3**, **k = 4** (default), **k = 5** — the span in tiles.
- **expanding** — the leading hand a finger's width ahead of the trailing hand's upright (the right edge moving).
- **shrinking** — the trailing upright just lifted clear of the tile it is leaving.
- none further.

## Never
- Never two frames or a one-tile frame — two one-tile frames on two parallel rails with no hand on either is `two-windows`.
- Never a frame in a room with a `long-arms` performer — a long-arms room has no window frame anywhere.
- Never a glazed window, a wall-mounted window, a sash, or a curtain; never "window" as architecture.
- Never without a hand on each upright — an idle frame on a rail is not this beacon.
- Never a frame on the conveyor (`stream-k-trough` is flat, no upright frame); never a frame over data-people.
- Never arrows, glow, or a lit edge as the meaning.

## Where it lives
- Setting: `compositor-bench` (tiles on the rail) by default; on a `pantry-run` the frame straddles bins in a row (same proportions, scaled to bin height) when the window is over an array.
- Performer: any cast human; Buffer may stand at the rail as the string owner.
- Implementation props: `spacer-blanks` (word-end spacers), `string-type-case` (a frequency array kept for the window), `high-water-peg` (best window length so far), `output-bench` (the result tray).

## RENDER PROMPT — reference sheet
```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
key light from beside and above the doorway raking across the room at 45°, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SUBJECT] Reference sheet of canonical Ness, matched exactly to the supplied Ness character reference, operating one glassless wooden frame standing upright on a short tile rail on a plain neutral studio ground: three-quarter view, straight front view, side profile, a 200-px thumbnail crop, and a strip of three states — spanning three tiles, four tiles, five tiles. In every state Ness keeps one hand flat on each upright. The rail holds a row of single-letter tiles, one letter each, the tiles inside the frame fully visible.
[DETAIL] Frame as tall as one tile, 15 cm; width 3 to 5 tiles, default four (51 cm); stock 2 cm square, honey pine #D9A85C, matte, square corners, no moulding, no glass, no hinges. Tiles 12 by 15 cm, cream face, one black letter each, 1 cm apart on a flat pale rail. Uprights stand on the rail straddling the tile row.
[NEGATIVE] No text beyond single letters on tiles, no generic character, no mannequin, no room, no wall, no glass, no curtain, no second frame, no one-tile frame, no arrows, no glow, no extra props.
```

## RENDER PROMPT — in-situ plate
```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
key light from beside and above the doorway raking across the room at 45°, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] The compositor's bench: a long wooden bench along the side wall carrying one flat tile rail with a row of single-letter tiles, a blank lower spacer tile at one word end. A flat empty output tray at the bench's far end. One rug underfoot, partly under the bench. Nothing else salient.
[BEACON:sliding-window] Canonical Ness alone behind the rail, matched exactly to the supplied Ness reference: a glassless rectangular wooden frame as tall as a letter tile, spanning three to five tiles, standing upright on the tile rail; one hand flat on each upright — the frame four tiles wide with its four tiles fully visible through the opening, Ness leaning in, eyes on the leading edge, small closed-mouth smile, weight forward.
[TONE] Steady craft, warm neutral key light from the doorway raking at 45°, the frame casting a short open-rectangle shadow on the tiles; at most seven salient elements. No text, no glass, no second frame, no glow.
```

## For the room author
- Reference: `setting: compositor-bench` with `[BEACON:sliding-window performed by <Human>]`; state `k` (3–5) in the spec; attach `props: [spacer-blanks]`, `[string-type-case]`, `[high-water-peg]` as needed.
- Paste block (verbatim): **a glassless rectangular wooden frame as tall as a letter tile, spanning three to five tiles, standing upright on the tile rail; one hand flat on each upright**
