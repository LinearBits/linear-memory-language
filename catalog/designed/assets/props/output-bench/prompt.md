# Output bench — `output-bench`
> Family: props · Grammar v2.0 · Drop renders in this folder: `sheet.png` (reference sheet), `hero.png` (three-quarter hero), `variants/<state>.png`, `in-situ.png`.

## What it is
A second plain table at the far bright end of the room where finished things are lined up in the order they were finished.

## What it means in a room
- **Stable meaning:** "A plain second surface at the deep / light end holding finished items in ARRIVAL order (visibly ungraded), the newest being the one in the anchor's working hand — no second hand setting down, no hand-off prop, no separate station (it is the answer assembling, not a second phase, §2); in-place rooms have no second surface — changed things stay in their bins or tiles. On the compositor's bench the output is a flat tray of set tiles — never a second rail (any shorter second rail is Buffer's pattern rail); a single piece on the design machine's delivery lip is a returned value, not a collection; never a basket."
- **What the student infers:** `res = []; … res.append(x); return res` — versus `a[i] = …` in place when no bench exists.
- **Reads at thumbnail by:** a second flat surface deeper in the room than the data run, carrying a short unordered row of the same items the run holds, with a visible empty length still ahead of the last one.

## Canonical look — the spec every render must match
- **The bench:** one plain rectangular wooden trestle table, pale beech `#D9C1A0`, 120 × 60 cm top, 75 cm tall (the performer's hip), two plain trestle legs, no drawer, no rail, no lip (canon choice). It stands at the deep / light end of the room, its long side toward the camera, within the performer's reach from the run's end — never a separate station with its own hand-off prop.
- **The items on it:** finished items of the room's data kind (blocks, parcels, tiles), standing in one row from the near end in ARRIVAL order — visibly ungraded in size and kind — the row filling toward the far end with bare table left ahead; never sorted, never stacked, never touching in a graded ramp.
- **The newest item:** the last item of the row is the one in the anchor's working hand, just being set at the row's end — no second hand and no second person setting down.
- **Compositor's bench form:** the setting's own output tray — a flat plain rectangular tray of the bench's dark walnut `#5C4033`, 40 × 25 cm with a 2 cm rim, resting flat on the bench top at the light end behind the rail, holding the set letter tiles (5 × 5 × 1.2 cm, bone white `#F2EBDC`) in arrival order; never a second rail.
- **Trophy-shelf form:** the shelf's output row — a plain ledge beside the shelf where popped trophies stand in pop order, unordered by size.
- **Conveyor form:** a plain table at the belt's end receiving parcels in the order processed.
- **Absence means in-place:** a room with no second surface edits its bins or tiles in place; the bench's presence IS the `res = []`.
- **Scale:** table top at hip height; items one-hand size.

## States & variants
- `pantry-table` — trestle table at the run's deep end, 2–4 items in arrival order, bare length ahead.
- `bench-tray` — flat lipped tray of set tiles on the compositor's bench.
- `shelf-output-row` — the trophy shelf's ledge of popped trophies in pop order.
- `conveyor-table` — table at the belt's end with processed parcels.
- `bare` — the bench or tray empty at the start (`res = []`).

## Never
- Never a basket (`minion-basket` — a returned subproblem value) and never a vessel, jar or cup (the running-total family, `two-end-vessels`, `prefix-vessel-row`).
- Never a second tile rail on the compositor's bench — any shorter second rail is Buffer's pattern rail (`compositor-bench`), never output.
- Never a row on the design machine's delivery lip — the lip holds one returned piece (`bench-slot-lever-lip`); a collection needs this bench.
- Never size-graded (a graded row with a hand is `greedy-grab`, a graded shelf is `trophy-shelf`); never a bin beneath it (the heap's overflow).
- Never a separate depth station with a hand-off prop, never a second person setting down — the anchor's working hand places the newest item.
- Never present in an in-place room (`under-arm-temp`, `tile-march`, reversal modifier) — its presence claims `res = []`.

## Where it lives
Settings `pantry-run`, `compositor-bench` (as the flat tray), `trophy-shelf` (its output row), `conveyor-slot`. It rides under whatever anchor builds the result — an owner on the run, `shelf-rank`, `sliding-window`, `big-head`. Related: `pigeonhole-bucket-rack` empties its bins onto this bench; `bench-slot-lever-lip`'s lip is the one-piece cousin; `under-arm-temp` is its in-place opposite.

## RENDER PROMPT — reference sheet
```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
key light from beside and above the doorway raking across the room at 45°, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SUBJECT] Reference sheet of the output bench on a plain neutral studio ground: (1) three-quarter hero — a plain pale-beech trestle table, 120 × 60 cm, carrying three pale-maple blocks of unordered heights standing in one row from the near end with bare table left ahead of them; (2) front view; (3) profile view; (4) a 200-px thumbnail crop; (5) a strip of states — the table bare, the table with a row in arrival order, a flat walnut tray with a 2 cm rim holding four single-letter tiles in a row, a plain ledge with three unordered trophies in pop order, a table with three plain untaped kraft parcels.
[DETAIL] Table beech #D9C1A0, 75 cm tall, two trestle legs, no drawer, rail or lip. Compositor tray walnut #5C4033, 40 × 25 cm, 2 cm rim. Blocks #E3CFA6 unordered; tiles 5 cm bone white #F2EBDC, one letter each; parcels plain kraft #C59A66 25 cm cubes, no tape. Arrival order always: the newest item at the row's open end, bare surface ahead.
[NEGATIVE] No text beyond single-letter tiles, no characters, no room, no basket, no vessel, no second rail, no size grading, no bin beneath, no glow as meaning, no extra props.
```

## RENDER PROMPT — in-situ plate
```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
key light from beside and above the doorway raking across the room at 45°, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SUBJECT] The pantry run, empty of characters, key light raking from beside and above the doorway. One straight built-in run of identical honey-pine cube bins at waist height along the wall, near lids flipped up against the wall, far lids shut, each open bin holding one pale-maple block; at the run's deep, brighter end a plain pale-beech trestle table stands within reach of the last bin, carrying three blocks of unordered heights in one row from its near end, bare table ahead of them. A plain rug under the run's near end; nothing else salient (≤ 7 elements).
[DETAIL] Table #D9C1A0 at hip height, no rail or lip; bins honey pine #C9A66B 30 cm cubes, floors at 90 cm, top-hinged pine lids with one round knob; blocks #E3CFA6; the row visibly ungraded.
[NEGATIVE] No characters, no text, no basket, no vessel, no size order, no bin under the table, no second light.
```

## For the room author
- Spec: `props: [output-bench: trestle table at the run's deep end, <n> items in arrival order, the newest in <performer>'s working hand]` — or `output-bench: flat tray of set tiles on the bench`; omit it entirely in an in-place room.
- Prompt `[MODIFIERS]` line: "output-bench: a plain beech table at the light end holding finished items in arrival order, visibly ungraded, the newest in the anchor's working hand".
- Density: +1 when a new table is added; free where the setting already has a surface (the compositor's bench, the trophy shelf's ledge).
