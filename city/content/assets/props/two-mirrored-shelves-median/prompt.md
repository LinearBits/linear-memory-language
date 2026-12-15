# Two mirrored shelves (median) — `two-mirrored-shelves-median`
> Family: props · Grammar v2.0 · Drop renders in this folder: `sheet.png` (reference sheet), `hero.png` (three-quarter hero), `variants/<state>.png`, `in-situ.png`.

## What it is
Two staircase trophy shelves leaning back to back so their two top slots meet side by side at the peak: trophies climb up one side and shrink down the other, and the two trophies at the top are the middle of everything.

## What it means in a room
- **Stable meaning:** "Two trophy shelves back to back, their top slots at the same height side by side at the centre; the left shelf's trophies grow toward its top slot, the right shelf's shrink toward its top slot; both hold the same count (or one more); the `shelf-rank` instant is lifting the top trophy off the fuller shelf onto the other's top slot."
- **What the student infers:** "`heappush(low, -x); heappush(high, -heappop(low)); if len(high) > len(low): heappush(low, -heappop(high))`; median = `-low[0]` or the mean of the two tops."
- **Reads at thumbnail by:** a symmetrical peaked silhouette — two flights of steps rising toward each other to a pair of top slots at the centre — with a trophy size ramp climbing one flight and continuing down the other, so the whole reads as one rising line of trophies broken at the peak; no bin, no output row.

## Canonical look — the spec every render must match
- **Two shelves, one unit:** two `trophy-shelf` staircases in honey oak **#C4884A** (end grain **#A06A34**), mirror images, their tall ends adjoining at the centre so the two top slots sit side by side at the same height; the two 8 × 8 cm end posts stand 10 cm apart (canon choice), leaving a narrow slot of clear floor between them; the staircases descend away from the centre in opposite directions.
- **Slots:** each shelf has 3 slots (canon choice; 2–4 in rooms): open cubbies 30 × 30 × 26 cm, rise 22 cm, tread 30 cm; lowest slot floor at 60 cm, top slot floor at 104 cm on both sides — identical.
- **Trophies:** the shelf's plain two-handled gold cups on walnut bases (Trophy Gold **#D9A83C**, Walnut **#4B3422**), heights from the canon ramp 12 / 17 / 22 / 27 / 32 cm. **Left shelf (lower half, max-heap):** trophies grow toward its top slot — 12, 17, 22 climbing to the centre. **Right shelf (upper half, min-heap):** trophies shrink toward its top slot — 32 at its low end, 27 in its top slot. Read across the peak the sizes run 12, 17, 22 | 27, 32 — one monotonic line broken only by the gap between the posts.
- **Balance:** the two shelves hold the same count, or the left holds one more (3 and 2 on the reference sheet); the two top trophies are the median pair.
- **The instant (`shelf-rank`):** one hand lifting the top trophy off the fuller shelf across the gap onto the other shelf's top slot, the other hand nudging the next trophy up one slot; no bin, no output row — nothing leaves the unit (canon choice).
- **Empty slot:** a slot with no trophy is bare oak lit like its neighbours (`cross-empty-slot`) — only at the low ends, never at the centre.
- **Scale:** top slots at a chibi's chest; the whole unit two arm spans wide; stands free on the floor, its peak toward the room's light.
- **Deliberately absent:** no bin under either top slot, no output table, no second gap or missing trophy mid-ramp, no plaques, no numerals, no dial or balance beam, no third shelf.

## States & variants
- `balanced` (default) — left one more than right: left 12/17/22, right 27/32 with its lowest slot bare; median = the left top cup.
- `rebalance` — the top trophy of the fuller shelf lifted across toward the other's top slot, a bare slot momentarily at the fuller side's top.
- `even` — equal counts, median = the two top trophies read together.
- Slot count per side: 3 (default) / 2 / 4.

## Never
- Never a bin beneath a top slot (the bounded `trophy-shelf`) or an output row beside it (`output-bench`) — nothing is ejected from the median unit.
- Never two separate shelves apart on different walls (+1, and the mirrored peak is lost); never one long shelf with a ramp up and down (a single shelf is one heap).
- Never the ramps running the same way (both growing toward the centre) — the left grows to its top, the right shrinks to its top, so sizes read continuously across the peak.
- Never people on the shelves (`taller-arrival` / `height-lineup` are people on the floor); never plates (`plate-tower`).
- Never a horizontal graded row with a gap and a grabbing hand (`greedy-grab`); never a balance scale or beam standing in for the median (a balancing scale is the target / goal cue).
- Never a `lashed-pair` tag on the median trophies unless the spec stages tuples.

## Where it lives
Setting `trophy-shelf` (the heap room) — this unit IS the setting's furniture (density free as one double-sided unit; +1 as a second separate shelf). Rides under `shelf-rank` performed by any free-repertory human (the re-ranking instant across the peak); structure-star under `magnifying-glass` with the lens on the two top slots. Attached props: `cross-empty-slot` (a bare low slot), `lashed-pair` only when entries are tuples.

## RENDER PROMPT — reference sheet
```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
key light from beside and above the doorway raking across the room at 45°, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SUBJECT] Reference sheet of a double-sided trophy shelf on a plain neutral studio ground: (1) three-quarter hero — two honey-oak staircase shelves of three open slots each, mirror images, their tall ends meeting at the centre on two posts a hand apart so the two top slots sit side by side at one height, the steps descending away on both sides; gold two-handled cups on walnut bases climb the left flight 12, 17, 22 cm to its top slot, and on the right a 27 cm cup sits in the top slot with a 32 cm cup one step down and the lowest right slot bare; (2) straight-on front view of the peak; (3) profile view; (4) a 200-px thumbnail crop; (5) a strip of states — balanced, rebalance (the left top cup lifted across the gap toward the right top slot), even counts.
[DETAIL] Oak #C4884A, end grain #A06A34; slots 30 × 30 × 26 cm, rise 22 cm, top slot floors at 104 cm; posts 8 × 8 cm, 10 cm apart; cups #D9A83C on #4B3422, heights 12/17/22/27/32 cm; no bin, no output table.
[NEGATIVE] No words, no characters, no room, no bin, no output row, no plaques, no numerals, no people on shelves, no balance scale, no gap mid-ramp, no glow, no extra props.
```

## RENDER PROMPT — in-situ plate
```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
key light from beside and above the doorway raking across the room at 45°, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SUBJECT] The trophy shelf room, no characters, key light raking from beside and above the doorway. One free-standing double-sided honey-oak staircase shelf stands mid-room with its peak toward the light: two mirrored flights of three open slots meet at two side-by-side top slots, gold cups growing up the near flight 12, 17, 22 cm and shrinking down the far flight from 27 at its top slot to 32 one step below, the lowest far slot bare; clear floor between the two centre posts; no bin, no table. Cream plaster walls, warm-oak floor, a plain rug under the near flight's foot; nothing else salient.
[DETAIL] Oak #C4884A, cups #D9A83C on #4B3422, top slot floors at 104 cm, posts 10 cm apart; walls #EDE3D1, floor #B07F4A.
[NEGATIVE] No characters, no words, no bin, no output row, no second separate shelf, no second light source.
```

## For the room author
- Spec: `setting: trophy-shelf`, `props: [two-mirrored-shelves-median: two 3-slot shelves back to back, left grows to its top (<sizes>), right shrinks to its top (<sizes>), counts <a>/<b>; rebalance: <performer> lifting the fuller shelf's top cup across]`; `anchor: shelf-rank performed by <human>`.
- Prompt `[MODIFIERS]` line: "two-mirrored-shelves-median: two mirrored trophy shelves back to back, top slots side by side at the centre, the left ramp growing to its top, the right ramp shrinking to its top, equal counts or one more on the left; no bin, no output row".
- `[BEACON]` paste block (verbatim): `shelf-rank` — a trophy shelf in visible size order, the watched extreme in the top slot, a bin below (or an output row beside it); one hand lifting a trophy into or off the shelf, the other nudging the next. In this unit the "bin below / output row" clause is void — the lift crosses the peak; say so in `notes:`.
