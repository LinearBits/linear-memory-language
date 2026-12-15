# Spacer blanks — `spacer-blanks`
> Family: props · Grammar v2.0 · Drop renders in this folder: `sheet.png` (reference sheet), `hero.png` (three-quarter hero), `variants/<state>.png`, `in-situ.png`.

## What it is
Blank tiles, a little thinner than the letter tiles, sitting in the rail wherever one word ends and the next begins — the gaps between words made solid.

## What it means in a room
- **Stable meaning:** delimiters — blank, slightly lower spacer tiles sit in the rail wherever a word ends; Buffer steps over them without touching them (Valid Palindrome's flat punctuation tiles are this form).
- **What the student infers:** `s.split(' ')` / `if not c.isalnum(): continue`.
- **Reads at thumbnail by:** the rail's row of tiles dipping at regular places — a blank tile whose top sits visibly below its lettered neighbours, no gap in the row.

## Canonical look — the spec every render must match
- Same footprint as a letter tile of the `compositor-bench`: 5 cm × 5 cm; but **0.6 cm thick** against the letter tile's 1.2 cm, so its top face sits 6 mm lower — a visible step down on both sides at rail scale.
- Face: blank, matte **dove grey #BFB8AA** against the letter tiles' bone white #F2EBDC — the setting's canon; flat-edged, corners lightly rounded like the tiles, so it reads as a different kind in colour, in height and in grayscale.
- Material: the same stock as the letter tiles; no glyph, no dot, no line, no numeral.
- Sits: seated in the long tile rail, flush against the tiles either side, never loose, never lifted; one spacer per word break; two in a row only when the input has two consecutive delimiters.
- Never at the rail's very ends (a spacer at the end would read as a sentinel); the rail begins and ends with a letter tile.
- Deliberately absent: no punctuation marks on the face (Valid Palindrome's punctuation tiles are rendered as these same blank low tiles), no gap in the rail, no colour, no bevel.

## States & variants
- **Single spacer:** one low blank between two lettered runs (default).
- **Double spacer:** two adjacent low blanks (consecutive delimiters).
- **Flat punctuation form:** identical to the single spacer — blank, low; the spec names it, the render does not mark it.
- Buffer's stepping-over pose is his own staging; the tile itself has one look.

## Never
- Never a missing tile or an empty place in the rail — a gap with an item in hand is `greedy-grab`, and emptiness is never a hole here.
- Never a coloured, dark, static or glowing tile; never a tile with a mark, dot, dash or numeral; never a tile taller than the letters.
- Never a sentinel at either rail end; never a stop block.
- Never inside the type case (`string-type-case`), on the output tray (`output-bench`), or in a drawer (`nesting-drawers`).
- Never confuse with `skirting-bounds` (the floor's wooden strip), `under-arm-temp` (a tile tucked under the arm), or Buffer's short pattern rail.

## Where it lives
- Setting: `compositor-bench` (string) only.
- Rides under: Buffer (he steps over them, never touching), `sliding-window` on the rail (frames span letters; a spacer may sit inside a frame), two Buffers at opposite ends (palindrome check skipping punctuation).
- Attached props: `string-type-case`, `output-bench`, `adjacent-hands`, `under-arm-temp`.

## RENDER PROMPT — reference sheet
```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
key light from beside and above the doorway raking across the room at 45°, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SUBJECT] Reference sheet on a plain neutral studio ground: a short stub of the compositor's tile rail holding a row of cream single-letter tiles, with one blank spacer tile seated among them, flush to its neighbours and visibly lower; one loose spacer tile beside the rail. Views: three-quarter hero, straight-on front along the rail showing the step down, side profile end-on showing 6 mm against 10 mm, a 200-px thumbnail crop, and a two-frame state strip: (a) single spacer between two lettered runs, (b) two adjacent spacers.
[DETAIL] Spacer 5 × 5 cm, 0.6 cm thick, flat-edged, blank matte dove grey #BFB8AA; letter tiles 5 × 5 cm, 1.2 cm thick, bone white #F2EBDC, one upper-case letter each in ink black #1E1E1E; rail a 6 cm shallow groove in the dark-walnut #5C4033 bench top; the row begins and ends with a letter tile.
[NEGATIVE] No words, no numerals, no punctuation marks on tiles, no characters, no room, no gap in the rail, no dark or coloured tile, no glow, no type case, no second rail, no extra props.
```

## RENDER PROMPT — in-situ plate
```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
key light from beside and above the doorway raking across the room at 45°, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Empty string room, no characters. A long dark-walnut compositor's bench runs along the side wall from the door end toward the light. Plain cream plaster walls, warm-oak floorboards, one small framed picture on the opposite wall, a small rug partly under the bench with one full stripe edge clear.
[SUBJECT] The bench's tile rail holds a row of bone-white single-letter tiles in which two blank dove-grey spacer tiles sit flush but visibly lower, one at each word break, the row beginning and ending with a letter. The bench top is otherwise clear; at the far light end a flat walnut output tray with a few set tiles.
[DETAIL] Tiles 5 × 5 × 1.2 cm bone white #F2EBDC; spacers 5 × 5 × 0.6 cm dove grey #BFB8AA; bench walnut #5C4033.
[NEGATIVE] No characters or hands, no words, no punctuation marks on tiles, no gap in the rail, no second rail, no type case, no glow, no second light; at most seven salient elements.
```

## For the room author
- Density: free (part of the rail's own row).
- Reference as `props: [spacer-blanks]` in a `setting: compositor-bench` spec; in `[MODIFIERS]` write "word ends are blank, slightly lower spacer tiles in the rail; Buffer steps over them without touching them" (for Valid Palindrome add "punctuation rendered as these flat blank spacers"). No paste block exists (not a beacon).
