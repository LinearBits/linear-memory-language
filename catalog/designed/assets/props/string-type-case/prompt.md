# String type case — `string-type-case`
> Family: props · Grammar v2.0 · Drop renders in this folder: `sheet.png` (reference sheet), `hero.png` (three-quarter hero), `variants/<state>.png`, `in-situ.png`.

## What it is
A flat wooden tray divided into a grid of little square pockets, lying on the bench; letter tiles pile up in some pockets while most stay empty — every pocket is there whether or not anything is in it.

## What it means in a room
- **Stable meaning:** a fixed-size frequency array indexed by character, vs a hash map — a flat wooden type case (a shallow tray of many identical small compartments in a fixed grid) lying on the bench; identical tiles stacked in some compartments (taller stack = more), most compartments visibly empty, every compartment present whether filled or not; Buffer takes or drops tiles from it; never free-standing, no hooks, no tags, no nesting, no levers. The same idea in the pantry is `pigeonhole-bucket-rack` — the setting decides.
- **What the student infers:** `cnt[ord(c) - 97] += 1` — every slot pre-allocated, indexed by the letter.
- **Reads at thumbnail by:** a flat rectangular grid of small square pockets on the bench top with a few short tile stacks standing proud of it and most pockets dark and empty — a waffle, not a rail.

## Canonical look — the spec every render must match
- A shallow open tray lying flat: the `compositor-bench` sheet's type case — outer 86 cm × 15 cm, 3 cm deep, walls 8 mm; inside, a fixed grid of **26 identical square compartments in 2 rows of 13**, each 6 cm × 6 cm clear (a hand's clearance round a 5 cm tile), dividers 5 mm thick; every compartment present whether filled or not. Thirteen clear widths, twelve dividers, and two walls total 85.6 cm, so the 86 cm width fits.
- Material: the bench's own dark walnut #5C4033, matte oil finish, fine straight grain; dividers the same wood, flush with the rim; no lid, no handles, no feet, no hinges.
- Tiles: the `compositor-bench`'s own letter tiles — 5 cm square, 1.2 cm thick, bone white #F2EBDC, corners lightly rounded; a compartment holds a stack of identical tiles (copies of one letter, or blank-faced), stacked flat, 1 to 4 high; taller stack = more frequent.
- Fill pattern: at most a third of compartments hold stacks (e.g. 6 of 26); the rest are visibly empty down to the bare wood bottom; no compartment is missing or blanked off.
- Sits: lying flat on the bench top, beside the long tile rail, within Buffer's reach; never on the floor, never on a wall, never tilted on a stand.
- Deliberately absent: no letters painted on the compartments, no numerals, no tags, no hooks, no lids, no nested smaller trays, no levers, no glass, no colour beyond wood and cream tiles.

## States & variants
- **Empty grid:** all 26 compartments bare — the array freshly allocated.
- **Frequency piles (default):** 5–7 compartments holding stacks of 1–4 identical tiles, the rest empty.
- **Mid-drop (in-room only):** one tile in Buffer's hand above its compartment; the asset itself is unchanged.
- The compartment count never changes within a room.

## Never
- Never free-standing, upright or wall-mounted; never a rack of cubbies or bins (`pigeonhole-bucket-rack` is the pantry's form; the pantry's bin run never appears on the bench).
- Never a rail — not a long 1- or 2-row tray (any shorter second rail is Buffer's pattern rail; the long rail is the setting); never a flat tray of set tiles in a row (`output-bench`, the string output) — the case has compartments, the output tray has none.
- Never hooks, numbered tags or pouches (`key-cabinet`, `map-bare-tag-vs-keyed-tag`); never jars (memo table, `prefix-vessel-row`); never nesting trays (`nesting-drawers`); never levers or switches (`lazy-switch`, `byte-switches`).
- Never words, letters on the wood, numerals or mixed-letter piles; tiles in one compartment are identical.
- Never a compartment removed, darkened, covered or filled with static to show zero — zero is the bare wood bottom (`cross-empty-slot`).
- Never spacer tiles inside it (`spacer-blanks` live in the rail).

## Where it lives
- Setting: `compositor-bench` (string) only.
- Rides under: Buffer (he takes or drops tiles from it); the frequency-counting modifier (piles) — the case is free when it hosts the piles.
- Attached props: `spacer-blanks` (in the rail beside it), `output-bench` (the flat tray of set tiles at the light end), `adjacent-hands`, `under-arm-temp`.

## RENDER PROMPT — reference sheet
```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
key light from beside and above the doorway raking across the room at 45°, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SUBJECT] One large nearly top-down three-quarter studio view on a plain neutral ground: a flat shallow dark-walnut tray divided into exactly two rows of thirteen identical square compartments. Five separated compartments hold neat stacks of blank-faced bone-white tiles one to three high; the other twenty-one are bare to the wood. Every column divider and both rows remain visible at full size, and the fixed two-row grid reads at 200 px.
[DETAIL] Tray 86 × 15 cm, 3 cm deep, walls 8 mm, dividers 5 mm flush with the rim, 26 compartments of 6 × 6 cm in 2 rows of 13, walnut #5C4033 matte oiled; tiles 5 cm square, 1.2 cm thick, bone white #F2EBDC, blank faces on this sheet; no lid, handles or feet.
[NEGATIVE] No text, letters, numerals, characters, room, hooks, tags, jars, lid, stand, one-dimensional tile rail, mixed pile, glow, extra compartment, or extra prop.
```

## RENDER PROMPT — in-situ plate
```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
key light from beside and above the doorway raking across the room at 45°, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Empty string room, no characters. A long dark-walnut compositor's bench runs along the side wall from the door end toward the light, its tile rail holding a row of single-letter bone-white tiles with one lower dove-grey spacer where a word ends. Plain cream plaster walls, warm-oak floorboards, one small framed picture on the opposite wall, a small rug partly under the bench with one full stripe edge clear.
[SUBJECT] Lying flat on the bench top beside the rail, a shallow walnut type case: a fixed grid of two rows of thirteen identical square compartments, six holding short stacks of identical tiles, the rest bare wood. At the far light end a flat walnut output tray with a few set tiles in a row.
[DETAIL] Case 86 × 15 × 3 cm walnut #5C4033, 26 compartments of 6 cm in 2 rows of 13; tiles 5 cm bone white #F2EBDC; spacer dove grey #BFB8AA.
[NEGATIVE] No characters or hands, no letters on the wood, no numerals, no hooks or tags, no jars, no lid or stand, no mixed piles, no glow, no second light; at most seven salient elements.
```

## For the room author
- Reference as `props: [string-type-case]` in a `setting: compositor-bench` spec with Buffer in frame; in `[MODIFIERS]` write "frequency: a flat beech type case of 2×13 fixed compartments lying on the bench, identical tiles stacked in a few (taller = more), most empty, every compartment present; Buffer dropping a tile into one". Density: free when it hosts the frequency piles, +1 otherwise. No paste block exists (not a beacon).
