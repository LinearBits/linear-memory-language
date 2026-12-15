# Open lids behind — `open-lids-behind`
> Family: props · Grammar v2.0 · Drop renders in this folder: `sheet.png` (reference sheet), `hero.png` (three-quarter hero), `variants/<state>.png`, `in-situ.png`.

## What it is
In a long row of lidded bins, every bin you have already passed has its lid flipped open against the wall and every bin still ahead is shut.

## What it means in a room
- **Stable meaning:** "Bins behind the performer have their hinged lids flipped up and resting against the wall; bins ahead are lidded; the boundary sits at the performer's hip; lids stay full (no greedy gap), no footprints — the §3.3 visited modifier's pantry staging, and the base the three lid props below ride on."
- **What the student infers:** indices `< i` are done, `>= i` untouched — the loop has a past and a future in frame (§9 freeze rule).
- **Reads at thumbnail by:** one straight row of identical boxes with a crisp break: lids standing up against the wall on the near side, lids flat on the far side — a sawtooth that turns flat at one bin.

## Canonical look — the spec every render must match
- **The bins:** the `pantry-run` bins, quoted from the setting sheet — identical honey-pine cubes `#C9A66B`, 30 × 30 × 30 cm, built into one wall in a single straight run, no gap between bins, 2 cm dividers, the bin floors 90 cm above the room floor (waist height for an adult-frame chibi, so the run's mouths sit at the performer's hip line).
- **The lids:** one flat 1.5 cm pine panel per bin, the full size of the mouth, hinged along the TOP edge of the mouth with one small round pine knob centred at the bottom edge; no metal fittings, no latch, no hasp, no label. Open = flipped up and resting flat against the wall above its bin; closed = hanging flush over the mouth.
- **The boundary:** every bin behind the performer (door side) open, every bin ahead (light side) closed; the boundary is ONE bin-width wide at the performer's hip — the bin being worked may be open under the hands, the next is shut.
- **The contents:** open bins stay FULL — each holds its item (a pale-maple block `#E3CFA6`, unordered heights); nothing taken, no gap (a missing item is the greedy grab, an open bare bin is `cross-empty-slot`).
- **The floor:** no footprints, no chalk, no marks on the plinth — the lids alone are the visited mark.
- **Count:** 6–10 bins in a room; the open prefix is 2–5 bins; at least 3 closed bins remain ahead so the future reads.
- **Scale:** bin floors 90 cm, bins 30 cm deep, mouth tops at 120 cm; an open lid reaches to about 150 cm on the wall.

## States & variants
- `prefix-short` — 2 open, the rest closed (early in the loop).
- `prefix-long` — 5 open, 3+ closed (late in the loop).
- `all-closed` — before the loop (`i = 0`); `all-open` — the loop finished (every lid against the wall).
- The three lid props ride on this base: `lidded-run-ahead`, `skipped-lid`, and `adjacent-hands` at the boundary.

## Never
- Never a gap in the open bins — an item missing from an opened bin is `greedy-grab`; an open bin with nothing inside is `cross-empty-slot`, which must be declared.
- Never footprints, chalk, flipped tiles or lamps as the visited mark here (footprints are `looping-footprints` / `sad-return`; chalk is Badger's dead end; flipped tiles are `tile-march`).
- Never a closed lid among the open ones behind unless the room declares `skipped-lid` (exactly one); never an open lid ahead of the performer.
- Never latches, padlocks, numbers or colour on the lids; jar lids carry no meaning and are not this.
- Never on the `key-cabinet` pegboard (hung tags are its visited mark) or on the `tiled-floor` (its visited mark is the flipped tile).
- Never confused with `plate-and-lid` — those lids are round, plate-sized, and seat on a tower's top plate.

## Where it lives
Setting `pantry-run` (lidded bins), and the same law on `nesting-drawers` (open drawers behind, shut ahead). It rides under any anchor walking the run — an owner, `adjacent-hands`, `long-arms`, `big-head` along the bins (never `sliding-window`: its frame stands on the compositor's tile rail, and on a bin run the pointer beacon is `long-arms`). Base for `lidded-run-ahead`, `skipped-lid`; pairs with `high-water-peg` and `output-bench`.

## RENDER PROMPT — reference sheet
```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
key light from beside and above the doorway raking across the room at 45°, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SUBJECT] Reference sheet of the open-lids-behind bin run on a plain neutral studio ground, a plain backing wall behind the run: (1) three-quarter hero — eight identical honey-pine cube bins built in one straight run, the first three lids flipped up flat against the wall showing one pale-maple block in each, the remaining five lids hanging flush over their mouths, a crisp boundary at the fourth bin; (2) front view; (3) profile view down the row showing the open lids as a raised comb; (4) a 200-px thumbnail crop; (5) a strip of states — all closed, two open, five open, all open.
[DETAIL] Bins honey pine #C9A66B, 30 × 30 × 30 cm, floors at 90 cm, 2 cm dividers, no metal fittings; lids 1.5 cm pine, hinged at the top edge of the mouth, one round pine knob at the bottom edge, open lids flat against the wall above their bins; blocks #E3CFA6 of unordered height; every open bin full, no gap; no footprints.
[NEGATIVE] No text, no numerals, no characters, no room, no latches, knobs beyond the one per lid, or metal fittings, no empty opened bin, no chalk or footprints, no glow as meaning, no extra props.
```

## RENDER PROMPT — in-situ plate
```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
key light from beside and above the doorway raking across the room at 45°, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SUBJECT] The pantry run, empty of characters, key light raking from beside and above the doorway. One straight built-in run of identical honey-pine cube bins at waist height, receding from the door end toward the light: the nearer four bins' lids flipped up and resting flat against the wall, each open bin holding one pale-maple block; the farther five bins' lids hanging flush over their mouths; the boundary a single crisp step at hip height. A plain rug under the run's near end; warm-neutral walls; nothing else salient (≤ 7 elements).
[DETAIL] Bins honey pine #C9A66B 30 cm cubes, floors at 90 cm, top-hinged 1.5 cm pine lids with one round knob, no metal fittings; blocks #E3CFA6 unordered; no gaps, no footprints, no marks on the floor.
[NEGATIVE] No characters, no text, no latches, no empty opened bin, no chalk, no second light.
```

## For the room author
- Spec: `modifiers: [visited]` and `props: [open-lids-behind: <n> lids open against the wall behind <performer>, the rest closed ahead, boundary at the hip]`.
- Prompt `[MODIFIERS]` line: "open-lids-behind: hinged bin lids flipped up against the wall behind the performer, lidded ahead, the boundary at the performer's hip, every open bin still full, no footprints".
- No beacon paste block; density free (part of the bin run).
