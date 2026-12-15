# Bare hook — `bare-hook`
> Family: props · Grammar v2.0 · Drop renders in this folder: `sheet.png` (reference sheet), `hero.png` (three-quarter hero), `variants/<state>.png`, `in-situ.png`.

## What it is
One empty hook on the key cabinet, in a row of hooks that all have tags — the key you looked for is not there.

## What it means in a room
- **Stable meaning:** a map miss / a failed membership test. The performer's hand on one EMPTY hook among hung ones, a tag in the other hand poised to hang (miss, then insert) — or an open palm over the bare hook with nothing to hang (pure lookup miss) — under `magnifying-glass`, the lens an inch from the bare hook; hooks around it hung as normal; no static, no doorway — emptiness is the bare hook.
- **What the student infers:** `if x not in d: d[x] = …` — check, then insert; the seen-set's first sighting
- **Reads at thumbnail by:** a gap in the rhythm — one hook silhouette with nothing hanging, flanked left and right by hung tags, same height, same light.

## Canonical look — the spec every render must match
- The hook: identical to every other cabinet hook — a small J-hook of dull brass #A8894F, 4 cm tall, carried on the free-standing oak lattice; on the cabinet's 18 cm × 26 cm grid.
- Bare means bare: nothing on it, nothing beneath it, no cord remnant, no dust ring, no shadow darker than its neighbours' — lit and finished exactly like the hung hooks beside it.
- Context that is part of the asset: at least one hung tag (pale cream card 6 × 9 cm #EFE6CF, charcoal #2B2B2B numeral, 5 cm twine loop — `map-bare-tag-vs-keyed-tag`) immediately on each side, so the emptiness is a gap in a pattern, not an empty board.
- Position: at the performer's chest height (between the lattice's 46 cm bottom row and 150 cm top row) so a hand or a dinner-plate lens can rest an inch from it; never at the board's edge or corner.
- One bare hook per room — the miss is singular; the rest of the board reads as the setting.
- Deliberately absent: no text, no X, no cap, no cover, no static texture, no doorway, no glow change, no tag lying on the floor beneath it.

## States & variants
- `lookup-miss` — the bare hook with an open palm held over it (room only; the sheet shows the hook alone).
- `miss-then-insert` — the bare hook with a tag poised an inch from it in the performer's other hand (room only).
- `bare` — the hook alone among hung neighbours (sheet and plate state).

## Never
- Never static-textured — that is Mr. Null (`null-doorway`); never dark, roped or folded (the discarded flight of `split-staircase`); never boarded (`trap-door`); never a glow change.
- Never a sentinel or marker object on or under the hook; never a tag on the floor.
- Never two bare hooks as "two misses"; never a whole empty board (an empty board is a new room, not a miss).
- Never confused with `cross-empty-slot` in other settings: in the cabinet, emptiness IS this hook, by id.
- Never on `hotel-booking-board` row-end hooks (those hold one brass key each and never go bare for meaning).
- Never a second hand at work on it — the anchor's own hand carries the verb.

## Where it lives
- Setting: `key-cabinet` only.
- Rides under `magnifying-glass` (lens an inch from the bare hook) or under the anchor's own hand (open palm, or a tag poised to hang).
- Attaches with: `map-bare-tag-vs-keyed-tag` (the hung neighbours that make the gap read); `cross-empty-slot` is the general law it instantiates.

## RENDER PROMPT — reference sheet
```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
key light from beside and above the doorway raking across the room at 45°, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SUBJECT] Reference sheet of a short section of the cabinet's oak lattice carrying three hooks, alone on a plain warm-grey studio ground: three-quarter view, straight-on front view, side profile, and a 200-px thumbnail crop. The centre hook is BARE — nothing on it; the left and right hooks each hang one pale cream card tag with a single charcoal numeral on a twine loop. A small strip repeats the bare hook alone, larger, so its shape reads.
[DETAIL] Hooks dull brass #A8894F J-hooks, 4 cm tall, 18 cm apart on the oak lattice; tags 6 × 9 cm pale cream card #EFE6CF, numerals #2B2B2B 4 cm, twine loops 5 cm. The bare hook lit and finished exactly like its neighbours — same sheen, same shadow length.
[NEGATIVE] No text beyond the two numerals, no characters, no hands, no room, no static texture, no dark or glowing hook, no cap or cover on the hook, no tag on the ground, no extra props.
```

## RENDER PROMPT — in-situ plate
```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
key light from beside and above the doorway raking across the room at 45°, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] An entry-hall key cabinet: a free-standing open lattice of honey-oak slats and dowels carrying identical dull-brass hooks, no board behind it, on a plain warm-oak floor; cream plaster walls; empty room, no characters.
[SUBJECT] Every hook hangs one pale cream numbered card tag — except one at chest height, dead centre, which is bare. The raking door-side key light crosses it exactly as it crosses its neighbours; nothing marks it but the gap.
[DETAIL] Hooks dull brass #A8894F, 18 cm × 26 cm grid; tags 6 × 9 cm #EFE6CF with #2B2B2B numerals on 5 cm twine loops. Calm: lattice, tags, floor, walls — at most seven salient elements.
[NEGATIVE] No people, no hand, no lens, no static, no glow, no darkened hook, no brass key, no writing.
```

## For the room author
- Reference: `props: [bare-hook: the empty hook under the lens]` (or `…under the open palm` / `…the tag poised an inch from it`). In `[MODIFIERS]`: "one bare hook among hung ones at chest height, lit like its neighbours; the performer's open palm over it / a tag poised to hang".
- Density: free (it is one of the cabinet's own hooks, emptied).
- No §3.6 paste block (props carry none); under the glass the beacon block is: `[BEACON:magnifying-glass performed by <HUMAN>] a dinner-plate-sized magnifying glass an inch from one structure detail mid-operation (a tag on its one hook, the top plate lifted), a brush in the other hand` — with the detail named as the bare hook.
