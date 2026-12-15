# High-water peg — `high-water-peg`
> Family: props · Grammar v2.0 · Drop renders in this folder: `sheet.png` (reference sheet), `hero.png` (three-quarter hero), `variants/<state>.png`, `in-situ.png`.

## What it is
A peg on a post beside the row that slides up to the highest thing seen so far — or one best thing set down alone on a little stool.

## What it means in a room
- **Stable meaning:** "**Numeric best:** a plain wall post or door-jamb beside the run with ONE sliding peg at the height of the best value already passed (riding low for a running minimum; at the floor before the first item = `-inf`); no hand on it, no notches beyond 4, no tag, no numerals; never in a booking-board room (its brass rod is the sweep), never a rod on a pedestal under the magnifying glass. **Object best** (the longest tile run, the heaviest parcel): a plain low stool or saucer at the performer's free side holding exactly ONE item of the data kind, set down, never in hand, no second slot, no bin beneath (a one-slot ledge with a bin is the k = 1 trophy shelf), no size-ordered row anywhere in the room (a gap in a graded row plus an item set aside is `greedy-grab`'s silhouette); never in a `rolled-sheet` room (its clipboard is the best-so-far), never a basket or vessel."
- **What the student infers:** `best = -inf; for x in run: best = max(best, x)`; `return best`.
- **Reads at thumbnail by:** a tall vertical post at the run's edge with one short horizontal peg jutting from it at a clear height — a single tick on a vertical line; or a low round stool with one lone object on it beside the performer.

## Canonical look — the spec every render must match
- **The post (numeric best):** one plain square-section timber post, 10 × 10 cm, 180 cm tall, pale oak `#C9A876`, standing flush against the wall at the run's deep (light) end, beside the last bin — never in the run (canon choice). A vertical through-slot 2.5 cm wide runs from 10 cm above the floor to 10 cm below the top; the peg rides in it.
- **The peg:** one turned wooden peg, walnut `#5B3E2B`, 2.5 cm diameter, 12 cm long, jutting horizontally out of the slot toward the room; a friction peg, no cord, no pulley, no hand on it. Its height is the best value passed so far — it sits level with the tallest item already opened (or the tallest data-person already passed); for a running minimum it rides low, level with the shortest; before the first item it rests on the floor at the slot's bottom (`-inf`).
- **Notches:** at most 4 faint horizontal saw-notches on the post's face, evenly spaced, unlabelled — or none; no numerals, no tag, no scale markings.
- **The stool (object best):** one plain three-legged round stool, pine `#D9B98A`, 30 cm seat, 35 cm tall, at the performer's free side on the floor; on it exactly ONE item of the room's data kind (a letter tile, a parcel, a wooden block), set down flat, nothing in the performer's hand about it; a plain saucer (ceramic `#F2EDE3`, 16 cm) on a bench top replaces the stool when the data is tile-sized. No second slot, no bin beneath, nothing else on the stool.
- **One per room:** either the post-and-peg OR the stool — never both (a room tracks one best).
- **Scale:** post top above a chibi's head; peg at any height from floor to 170 cm; stool seat at the performer's knee.

## States & variants
- `peg-max` — the peg high on the post, level with the tallest item already passed.
- `peg-min` — the peg low, level with the shortest item already passed (running minimum).
- `peg-floor` — the peg resting at the slot's bottom on the floor (`-inf`, before the first item).
- `stool-one-item` — the stool with one data item set down (object best); `saucer-one-tile` — the same on a bench top for tiles.

## Never
- Never a hand on the peg (helper staging is handless); never two pegs, never a peg with a tag or a numeral.
- Never in a `hotel-booking-board` room (its vertical brass rod is the sweep), never a rod on a pedestal under `magnifying-glass`, never in a `rolled-sheet` room (its clipboard is the best-so-far).
- Never a second slot on the stool and never a bin beneath it — a one-slot ledge with a bin is the k = 1 `trophy-shelf` / `shelf-rank`.
- Never a size-ordered row anywhere in the room — a gap in a graded row plus an item set aside is `greedy-grab`'s silhouette; never the item in a closed hand (also `greedy-grab`).
- Never a basket, jar or vessel for the best (vessels are the running-total family, baskets are `minion-basket`).
- Never a sentinel object in the run itself — the post stands beside the run, against the wall.

## Where it lives
Settings `pantry-run` (the bin run) and the `height-lineup` data cue in any room with a run of compared values; the saucer form on `compositor-bench`. It rides under whatever anchor walks the run (an owner, `adjacent-hands`, `long-arms`) — never `sliding-window`, whose frame stands on the compositor's tile rail; `rolled-sheet` rooms excluded. Related props: `open-lids-behind` (the passed prefix the peg summarises), `output-bench` (a collection, not a best).

## RENDER PROMPT — reference sheet
```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
key light from beside and above the doorway raking across the room at 45°, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SUBJECT] Reference sheet of the high-water peg on a plain neutral studio ground: (1) three-quarter hero — a plain square pale-oak post 180 cm tall with a vertical through-slot, one walnut peg jutting from the slot at two-thirds height, beside the end of a short run of three honey-pine cube bins of which two hold wooden blocks of different heights, the peg level with the taller; (2) front view; (3) profile view showing the peg's 12 cm projection; (4) a 200-px thumbnail crop; (5) a strip of states — peg high (running max), peg low (running minimum), peg resting on the floor at the slot's bottom (-inf), and the object-best form: a plain pine three-legged stool with exactly one wooden block set on it, and a ceramic saucer with one letter tile.
[DETAIL] Post 10 × 10 cm oak #C9A876, slot 2.5 cm wide, at most 4 faint unlabelled notches. Peg walnut #5B3E2B, 2.5 × 12 cm, no cord. Stool pine #D9B98A, 30 cm seat, 35 cm tall. Saucer #F2EDE3, 16 cm.
[NEGATIVE] No text, no numerals, no tag on the peg, no hand, no characters, no room, no bin under the stool, no second slot, no graded row, no basket or vessel, no glow as meaning, no extra props.
```

## RENDER PROMPT — in-situ plate
```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
key light from beside and above the doorway raking across the room at 45°, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SUBJECT] The pantry run, empty of characters, key light raking from beside and above the doorway. One straight built-in run of identical honey-pine cube bins at waist height along the wall, the nearer bins' lids flipped up against the wall showing wooden blocks of unordered heights, the farther bins shut. At the run's deep end a plain square pale-oak post stands flush against the wall, a single walnut peg jutting from its vertical slot exactly level with the tallest block already opened; no hand near it. A plain rug under the run's near end; nothing else salient (≤ 7 elements).
[DETAIL] Post #C9A876, peg #5B3E2B at 12 cm projection; bins honey pine #C9A66B 30 cm cubes, floors at 90 cm, top-hinged pine lids with one round knob; blocks unordered in height; no stool in this plate.
[NEGATIVE] No characters, no text, no tag or numeral, no graded row, no bin under anything, no second light.
```

## For the room author
- Spec: `props: [high-water-peg: <peg on the post at the run's deep end, level with the tallest opened item / at the floor before the first / stool at the performer's free side holding one <item>>]`.
- Prompt `[MODIFIERS]` line: "high-water-peg: one walnut peg in the pale-oak wall post's slot at the height of the best value passed, no hand on it" — or "…a pine stool at the free side holding one <item>, set down".
- No beacon paste block.
- Density: free (furniture at the edge of the data run); the stool +1 only if it must sit apart.
