# Two real sliding windows — `two-windows`
> Family: beacons · Grammar v2.0 · Drop renders in this folder: `sheet.png` (reference sheet), `hero.png` (three-quarter hero), `variants/<state>.png`, `in-situ.png`.

## What it is
Two little wooden frames with no glass, each only one tile wide, stand on two side-by-side rails of tiles, and nobody is touching either of them.

## What it means in a room
- **Stable meaning:** Two-pointer technique — two independent indices over two sequences (selector below).
- **What the student infers:** `i` on one sequence, `j` on the other, each stepping forward on its own rule (merge two sorted arrays, compare version strings, interleave).
- **Reads at thumbnail by:** silhouette (S-class) — two parallel rows of small squares with one tall thin upright rectangle standing on each, at different positions along their rows, no hands. Grayscale: two thin portrait rectangles over two rows; profile: two uprights one behind the other.

## Canonical look — the spec every render must match
- **The frames.** Two **glassless wooden frames, each exactly one tile wide** — a point, not a range — each as tall as a tile (15 cm) and 12 cm wide inside, stock 2 cm square, honey pine **#D9A85C**, matte, square corners, identical to each other. No glass, no hinges, no sill.
- **The rails.** **Two parallel tile rails**, 30 cm apart (canon choice), on one bench, each holding its own row of tiles — numeral tiles (one numeral each) for number sequences (canon choice), or single-letter tiles only when the spec stages a non-string token sequence. Each rail has its own tiles; the rows may differ in length.
- **Placement.** One frame stands upright on each rail, straddling one tile; the two frames are at **different positions** along their rails (one further along than the other) so independence reads. Untouched tiles lie on both sides of each frame.
- **No hand.** No hand on either frame, ever. It is a furniture beacon — `performer: none`. Any human in frame is a support performer of another fired beacon or the room's witness, never idle between the frames.
- **Static cue.** No motion, no blur, no arrows.
- **Deliberately absent.** No third frame, no wide frame, no glass, no hands, no strings between the rails, no text beyond the tiles' single glyphs.

## States & variants
- **offset (default)** — the two frames at different positions along their rails.
- **aligned** — both frames at the same column (the instant both indices are equal).
- **one rail exhausted** — one frame standing on the bare rail beyond its last tile (the loop's tail).
- none further.

## Never
- Never a hand on either frame — a frame with a hand on each upright, spanning 3–5 tiles, is `sliding-window`.
- Never in a room with a `long-arms` performer — windows are furniture, arms are body; never both in one room.
- Never for two strings or the two ends of one string compared character by character — that is two Buffers, and neither `two-windows` nor `long-arms` fires.
- Never glazed, never wall-mounted, never a sash or curtain.
- Never one frame wider than a tile; never the two frames on one rail.
- Never arrows, glow or a lit edge as meaning.

## Where it lives
- Setting: `compositor-bench` (two parallel tile rails on the bench) or `pantry-run` (two parallel bin runs, each frame straddling one bin).
- Performer: none (furniture). Humans present are support or `witness:`.
- Implementation props: `output-bench` (the merged result assembling in arrival order), `spacer-blanks` (delimiters), `cross-empty-slot` (the bare rail past the last tile).

## RENDER PROMPT — reference sheet
```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
key light from beside and above the doorway raking across the room at 45°, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SUBJECT] Reference sheet of two identical glassless one-tile wooden frames standing on two short parallel tile rails on a plain neutral studio ground: three-quarter view, straight front view, side profile, a 200-px thumbnail crop, and a strip of three states — offset (the frames at different positions along their rails); aligned (both at the same column); one rail exhausted (one frame standing on bare rail past its last tile). No hands anywhere.
[DETAIL] Each frame as tall as one tile, 15 cm, exactly one tile wide inside, 12 cm; stock 2 cm square, honey pine #D9A85C, matte, square corners, no glass, no hinges. Two flat pale rails 30 cm apart, each with its own row of numeral tiles 12 by 15 cm, cream faces, one numeral each, 1 cm apart. Each frame straddles exactly one tile; untouched tiles on both sides.
[NEGATIVE] No text beyond single numerals on tiles, no characters, no hands, no room, no wall, no glass, no wide frame, no third frame, no strings, no arrows, no glow, no extra props.
```

## RENDER PROMPT — in-situ plate
```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
key light from beside and above the doorway raking across the room at 45°, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] The compositor's bench, deliberately empty of people — this beacon is furniture, nobody performs it and no hand ever touches a frame: a long wooden bench along the far wall carrying two parallel flat tile rails 30 cm apart, each with its own row of numeral tiles, the rows of different lengths. One glassless honey-pine one-tile frame stands upright on each rail, the two frames at different positions along their rails, untouched tiles either side, no hand on either and nobody standing between them. A flat empty output tray at the bench's far end. One rug underfoot, partly under the bench. Nothing else salient.
[TONE] Steady craft, warm neutral key light from the doorway raking across at 45°; at most seven salient elements. No text, no glass, no third frame, no glow.
```

## For the room author
- Reference: `setting: compositor-bench` (or `pantry-run`) with `[BEACON:two-windows] performer: none`; the spec notes name the selector clause "two independent indices over two sequences"; attach `props: [output-bench]` when the merge result assembles.
- Paste block (verbatim): **two glassless one-tile-wide wooden frames, one standing on each of two parallel tile rails, untouched tiles around them, no hand on either**
