# Tile march — `tile-march`
> Family: beacons · Grammar v2.0 · Drop renders in this folder: `sheet.png` (reference sheet), `hero.png` (three-quarter hero), `variants/<state>.png`, `in-situ.png`.

## What it is
A person marches across a big checkerboard floor one tile at a time, and every tile they have stepped past has flipped to the opposite colour, with a sharp line right at their back heel between the flipped tiles and the untouched ones ahead.

## What it means in a room
- **Stable meaning:** Matrix simulation: the same rule applied cell by cell, in place — each tile changes by the board's _current_ state alone (neighbours' present values, a fixed rule).
- **What the student infers:** nested loops over rows and columns; mutate in place (or into a copy); past and future visible — if a tile's new value is built from earlier _answered_ tiles, it is the `big-head` on the tiled floor, not the march.
- **Reads at thumbnail by:** silhouette (S-class) — a bold checkerboard with one crisp straight boundary across it, one region inverted, a mid-stride figure standing on that boundary. Grayscale: the inversion reads as light/dark swap; profile: the stride.

## Canonical look — the spec every render must match
- **The floor.** Bold checkerboard of square tiles, 40 cm per tile, two shades only: bone **#EDE6D6** and charcoal **#3A3A3A** (the `tiled-floor` sheet's canon). Matte ceramic, 4 mm mid-grey grout lines **#8C877E**. The checkerboard stops one hand's width (10 cm) short of every wall behind a plain continuous 10 cm oak skirting strip (`skirting-bounds`), warm oak **#B07F4A**.
- **Flipped region.** Every tile behind the walker shows the opposite checker shade (cream where charcoal was, charcoal where cream was) — the pattern continues but inverted. The boundary between flipped and untouched is a **crisp straight line at the trailing heel**, running the full width of the floor across the walker's path — one straight line, never an L: the walker marches the board in one direction, so every tile behind the line is flipped and every tile ahead of it is untouched.
- **Marked-tile variant.** When tiles carry marks (one numeral or one dot each), processed tiles are turned face-down instead — a blank underside of the same tile colour, same size.
- **The performer.** Canonical H by default — the tallest cast human, navy shirt, gold star badge on a chain, exact face, costume and palette from his supplied character sheet; room specs may recast to another canonical human for variety. Mid-stride, one foot planted on the first untouched tile, trailing heel on the boundary. Face: metronome determination — brows level, jaw set, eyes on the next tile only, mouth closed, arms swinging evenly, weight mid-stride.
- **Count.** One walker. At least 4 flipped tiles behind and 4 untouched ahead in frame so both past and future read.
- **Deliberately absent.** No footprints, no chalk, no table of answers, no finger on an earlier tile, no missing or drained tiles, no glow on flipped tiles.

## States & variants
- **flip (in place)** — tiles behind inverted, boundary at the heel (default).
- **face-down (marked tiles)** — marked tiles behind turned face-down, blank side up.
- **laid-over (copy)** — the marcher carries a short stack of fresh tiles on the hip and lays one OVER each processed tile; laid tiles sit a tile's thickness proud with the old edge showing (`laid-over-tiles`); same crisp boundary.
- **held at the skirting** — the next step toward a wall lands on the skirting strip and the foot is held back (`skirting-bounds`).

## Never
- Never a hand indicating an earlier solved tile or a retained solution table in frame — that is the bottom-up `big-head` state on the tiled floor, with waist-down 3:1 proportions and a canon head.
- Never footprints on the tiles: the flipped tiles ARE the trail (the visited modifier); footprints belong to `looping-footprints`, `two-walkers` and `sad-return`.
- Never chalk marks (Badger's X, `chalk-pair`'s arrow).
- Never a missing, drained or dark tile (Mr. Null's sightline, `null-doorway`); blocked cells are maze panels rising from tiles, never crates.
- Never a ragged or diagonal boundary; never one tile left unflipped behind the walker (`skipped-lid` is banned on the tiled floor).
- Never a glow on flipped tiles as the meaning; never a second walker.

## Where it lives
- Setting: `tiled-floor` only.
- Performer: any cast human (a steady walker: H, Bruno, Ness, Quest).
- Implementation props: `skirting-bounds` (bounds check), `laid-over-tiles` (copy-based simulation), `checker-chip-state` (a stored cell as a palm-sized checker chip).

## RENDER PROMPT — reference sheet
```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
key light from beside and above the doorway raking across the room at 45°, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SUBJECT] Reference sheet of a checkerboard floor section, 6 by 6 tiles, on a plain neutral studio ground: three-quarter view, straight front view, low side profile, a 200-px thumbnail crop, and a strip of three states — flipped (the rear half of the tiles inverted to the opposite shade with one crisp straight boundary across the board); face-down (rear tiles turned over, blank undersides up); laid-over (fresh tiles laid on top of the rear tiles, sitting a tile's thickness proud, old edges showing). A plain wooden skirting strip runs along one edge, one hand's width from the last tile.
[DETAIL] Tiles 40 cm square, matte ceramic, bone #EDE6D6 and charcoal #3A3A3A, 4 mm mid-grey grout #8C877E. Skirting 10 cm warm oak #B07F4A over a hand's-width oak margin. The boundary is a single straight line across the full width; no tile on the far side is changed, no tile on the near side is unchanged. No figure on the sheet.
[NEGATIVE] No text, no numerals, no characters, no room walls, no footprints, no chalk, no missing or dark tiles, no glow, no table, no chips, no extra props.
```

## RENDER PROMPT — in-situ plate
```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
key light from beside and above the doorway raking across the room at 45°, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] The tiled floor room: a bold bone-and-charcoal checkerboard floor filling the room, 40 cm tiles, a 10 cm oak skirting strip round every wall one hand's width beyond the last tile, a plain oak apron between the doorway and the first tile row, plain plaster walls. The near third of the floor is flipped to the opposite checker shade, the far two-thirds untouched, one crisp straight boundary across the full width between them. One rug on the door-side apron, clear of the first tile row, one full edge clear. Nothing else salient: no footprints, no chalk, no chips, no bench.
[BEACON:tile-march] Canonical H alone — the tallest cast human, exact navy shirt, gold star badge on a chain, face, costume and palette from his supplied character sheet: a bold checkerboard floor; tiles behind him flipped to the opposite shade with a crisp boundary at the trailing heel, tiles ahead untouched; mid-stride — one foot planted on the first untouched tile, trailing heel on the boundary, brows level, jaw set, eyes on the next tile only, mouth closed, arms swinging evenly.
[TONE] Steady craft, warm neutral key light from the doorway raking across at 45°, grout lines casting short shadows; at most seven salient elements. No other character, generic person, anonymous avatar or grey mannequin; no text beyond canonical costume details, no footprints, no chalk, no glow.
```

## For the room author
- Reference: `setting: tiled-floor` with `[BEACON:tile-march performed by <Human>]`; state `flip`, `face-down`, or `laid-over` in the spec; attach `props: [skirting-bounds]`, `[laid-over-tiles]`, `[checker-chip-state]` as needed.
- Paste block (verbatim): **a bold checkerboard floor; tiles behind the walker flipped to the opposite shade with a crisp boundary at the trailing heel, tiles ahead untouched; mid-stride**
