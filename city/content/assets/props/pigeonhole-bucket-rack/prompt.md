# Pigeonhole bucket rack — `pigeonhole-bucket-rack`
> Family: props · Grammar v2.0 · Drop renders in this folder: `sheet.png` (reference sheet), `hero.png` (three-quarter hero), `variants/<state>.png`, `in-situ.png`.

## What it is
The row of pantry bins used as sorting pigeonholes: each thing is dropped into the bin whose place in the row is its number, so some bins pile up and others stay empty, and then the bins are emptied in order onto a table.

## What it means in a room
- **Stable meaning:** "The bin run itself used as buckets: items dropped into the bin whose POSITION is their value or count, so some bins hold piles and others stand empty; beside it the `output-bench` onto which bins are being emptied in order, the emptied bins' items already lined up on it; no hooks, no tags, no nesting, no size order on the run itself (the same idea on the compositor's bench is `string-type-case` — the setting decides)."
- **What the student infers:** "`buckets[key].append(x)`; `for b in buckets: out.extend(b)` (or reversed)."
- **Reads at thumbnail by:** one straight row of identical square bin mouths with uneven piles inside — a tall pile, an empty mouth, a short pile, empty, empty, a pile — and a flat table at the far end with a neat single row of the same items on it; piles of different heights in equal boxes, never a graded ramp.

## Canonical look — the spec every render must match
- **The run:** the `pantry-run` unchanged — identical honey pine bins **#C9A66B**, 30 cm cubes, bin floors at 90 cm, one straight row receding from the door toward the light, 8 bins on the reference sheet; no lids in this staging (canon choice — the bins are buckets, not a visited run).
- **Position is the key:** nothing is painted on the bins; the bin's place in the row is its value or count. When index arithmetic is itself the idea the pantry's small painted numeral (4 cm, charcoal **#2B2B2B**) may sit on the lip under each mouth — the only text.
- **The piles:** identical small goods — pale-maple blocks **#E3CFA6**, 6 cm cubes (canon choice) — stacked 0–4 high inside the bins; a pile is a stack of identical blocks (taller pile = more); some bins hold piles, some stand empty and bare (`cross-empty-slot`); the piles are NOT graded along the run — heights jump irregularly.
- **The output bench:** the `output-bench` — a plain beech trestle table **#D9C1A0**, 120 × 60 cm, top 75 cm, at the run's light end; blocks from the already-emptied bins stand on it in ONE row from the near end in the order their bins were emptied (or in reverse, for top-k), ungraded in kind; the bins already emptied are bare, the emptying front is one bin — its last block the one in the anchor's working hand — and the bins beyond still hold their piles.
- **Reading direction:** emptying proceeds from the door end toward the light (depth = phase order); reversed order is the same picture with the far bins emptied first.
- **Scale:** bins at hip height, blocks one-hand, the bench at hip.
- **Deliberately absent:** no hooks, no tags, no nesting, no size order across the run, no lids, no vessel, no basket, no second run, no numerals on blocks.

## States & variants
- `filling` — piles in the bins, the bench bare; the last dropped block in the anchor's hand above its bin.
- `emptying` (default) — near bins bare, the bench holding their blocks in order, one bin mid-emptying, far bins still piled.
- `reversed` — the same, emptied from the light end toward the door (top-k by frequency).
- Numeral lips: none (default) / painted index numerals when index arithmetic is the idea.

## Never
- Never a flat type case on a bench — the same idea in the string room is `string-type-case`; the setting decides.
- Never hooks or tags (`key-cabinet` — a counter by stacked tags is `map-bare-tag-vs-keyed-tag`), never pouches, never nesting (`nesting-drawers`).
- Never a size-graded ramp along the run (`trophy-shelf`, the sorting modifier) — pile heights stay irregular; never a gap with an item in a closed fist (`greedy-grab`).
- Never lids on the bins here (`open-lids-behind`); never a basket collecting the output (`minion-basket`); never a graduated vessel (`two-end-vessels`, `prefix-vessel-row`).
- Never a sliding peg beside the run (`high-water-peg`) — the tallest pile is read by eye, not by a marker.
- Never people as the piles (`height-lineup` — piles are goods, never people).

## Where it lives
Setting `pantry-run` (the array room — counting / bucket arrays); it replaces the straight run's ordinary contents (density free) or nests beside one (+1). Rides under the anchor doing the drop or the emptying (a free-repertory human; the frequency-counting modifier's piles). Attached props: `output-bench` (the emptying target), `cross-empty-slot` (empty buckets).

## RENDER PROMPT — reference sheet
```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
key light from beside and above the doorway raking across the room at 45°, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SUBJECT] Reference sheet of a bucket run on a plain neutral studio ground with a plain backing wall: (1) three-quarter hero — a straight row of eight identical open-fronted honey-pine cube bins on a waist-high plinth, inside them irregular piles of identical pale-maple blocks (three high, empty, one, empty, four, two, empty, one), and at the row's far end a plain beech trestle table holding a single neat row of the same blocks; (2) straight-on front view of the run; (3) profile view; (4) a 200-px thumbnail crop; (5) a strip of states — filling (piles, bare table), emptying (first three bins bare, their blocks on the table in order, a pile beyond), reversed (far bins bare).
[DETAIL] Bins #C9A66B, 30 cm cubes, floors 90 cm, no lids, nothing painted; blocks #E3CFA6, 6 cm; table beech #D9C1A0, 120 × 60 × 75 cm; pile heights irregular, never graded.
[NEGATIVE] No words, no characters, no room, no hooks or tags, no lids, no size ramp, no basket, no vessel, no type case, no numerals on blocks, no glow, no extra props.
```

## RENDER PROMPT — in-situ plate
```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
key light from beside and above the doorway raking across the room at 45°, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SUBJECT] The pantry room, no characters, key light raking from beside and above the doorway. One long row of identical honey-pine bins built into the left wall recedes toward the light; the near three bins stand bare, the next holds a pile of two pale-maple blocks, then an empty bin, then piles of four and one; at the run's far end a plain beech trestle table holds a single row of blocks in emptying order. Cream plaster walls, warm-oak floorboards, a plain rug under the run's near end; nothing else salient.
[DETAIL] Bins #C9A66B 30 cm, floors at 90 cm, no lids; blocks #E3CFA6 6 cm; table #D9C1A0; walls #EDE3D1, floor #B07F4A.
[NEGATIVE] No characters, no words, no lids, no hooks or tags, no graded ramp, no basket, no second light source.
```

## For the room author
- Spec: `setting: pantry-run`, `props: [pigeonhole-bucket-rack: piles <heights by bin> in the run, bins <1..j> emptied onto output-bench in order, the last block in <performer>'s hand; output-bench]`; `notes:` "position is the key — no tags, no type case".
- Prompt `[MODIFIERS]` line: "pigeonhole-bucket-rack: the bin run used as buckets — identical blocks piled in the bin whose position is their value, some bins empty, the near bins already emptied in order onto a plain beech bench at the light end — no hooks, no tags, no size order".
- No beacon paste block; density free when it replaces the straight run, +1 nested beside one.
