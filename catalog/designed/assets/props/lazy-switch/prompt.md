# Lazy switch — `lazy-switch`
> Family: props · Grammar v2.0 · Drop renders in this folder: `sheet.png` (reference sheet), `hero.png` (three-quarter hero), `variants/<state>.png`, `in-situ.png`.

## What it is
On the big wall panel of tiered switches, one large upper switch has been thrown down while the smaller switches under it still point the old way — the parent has changed and the children have not caught up yet.

## What it means in a room
- **Stable meaning:** lazy propagation — one large upper switch on the tiered panel stands thrown while the smaller switches it governs beneath it still hold their old positions, visibly disagreeing with their parent; the lens or hand is NOT on that upper switch but on a lower switch elsewhere being read, so the inconsistency is a standing state, not a flip mid-motion; a non-lazy panel shows every span consistent.
- **What the student infers:** store the pending update at the node; push it down only when a child is next visited.
- **Reads at thumbnail by:** a tiered pyramid of levers on a panel — one big lever at the top pointing the opposite way from the row of little levers directly under it, while every other lever column agrees.

## Canonical look — the spec every render must match
- The panel (the `breaker-panel` setting): a hinged sheet-steel cabinet, hammered enamel grey #8C9196, 70 cm wide × 110 cm tall × 14 cm deep, mounted with its top edge at 210 cm — above head height — and its bottom at 100 cm; the plain flat door stands open at 110°; inside, a cream backplate #E4DCCB; no window, no label plate, no lock, no dials, no gauges, no wires showing.
- Switches in **three sizes**, tiered so each upper switch sits centred over the span it governs: 1 large at the top (handle 12 cm), 2 medium beneath it (8 cm), 4 small beneath those (5 cm) — 7 switches in all, three tiers, spaced 28 cm; every handle black bakelite #1E1E1E on a chrome collar #C9CDD1; beneath every upper switch a thin black bus bar #1E1E1E, 6 mm thick, runs the exact width of the switches it governs and drops short vertical ties to each of them.
- Positions: **up = on, down = off** (the setting's convention); in a lazy span the parent has been thrown to the opposite position from its children. The whole panel reads by handle direction alone.
- The lazy state: the large top switch (or one medium switch) stands down while BOTH switches it governs and their children stand up — one column of disagreement; every other span on the panel is consistent (a medium switch and its two smalls all agree).
- The lens or the hand rests on a SMALL switch elsewhere — never on the thrown switch, never on its children — so nothing is mid-flip.
- Deliberately absent: no lit indicator, no glow, no numerals, no labels, no wires, no sparks, no open cover revealing internals, no eighth switch, no switches in a single flat row.

## States & variants
- **Consistent (non-lazy):** every upper switch agrees with its span; the comparison state, not this asset.
- **Lazy at the root (default):** the large top switch DOWN, all six below UP.
- **Lazy at a medium switch:** one medium DOWN, its two smalls UP, the rest consistent.
- Only one lazy span per room.

## Never
- Never a single flat row of eight identical hand-sized levers — that is `byte-switches` (bits); the panel is tiered in three sizes, never more than four in any row.
- Never the lens or hand on the thrown switch or its children; never two switches mid-flip; never a hand pushing a child switch down.
- Never glow, a lit lamp or a changed light anywhere to show the pending update; never a numeral or tally on a switch; never a wire drawn to carry meaning.
- Never a second disagreeing span; never a panel with a dial, gauge or meter (`bench-slot-lever-lip` has no dials either); never gears (`gear-nest`).
- Never confuse with the design machine's single lever (`bench-slot-lever-lip`) or the booking board's brass rod (`booking-board`).

## Where it lives
- Setting: `breaker-panel` (range query / segment tree) only.
- Rides under: `magnifying-glass` (structure-star room, Prof. Quest the default performer) with the depth-scale human in frame because the panel is a tree.
- Attached props: none beyond the panel's own switches (a missing switch is never drawn; `cross-empty-slot` has no form here).

## RENDER PROMPT — reference sheet
```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
key light from beside and above the doorway raking across the room at 45°, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SUBJECT] Reference sheet on a plain neutral studio ground: a hinged grey enamel breaker cabinet, door open, its cream backplate carrying seven bakelite toggle handles in three sizes tiered one-two-four — with a thin black bus bar under each upper switch running the exact width of the switches it governs and short ties down to each; the large top handle stands down while all six handles below it stand up. Views: three-quarter hero, straight-on front, side profile showing lever throw and panel depth, a 200-px thumbnail crop, and a three-frame state strip: (a) every span consistent, (b) top lever down, all below up, (c) one medium lever down, its two smalls up, the rest consistent.
[DETAIL] Cabinet 70 × 110 × 14 cm, hammered enamel #8C9196, top edge at 210 cm, door open at 110°, cream backplate #E4DCCB; handles 12 / 8 / 5 cm black bakelite #1E1E1E on chrome collars #C9CDD1, tiers 28 cm apart; black bus bars #1E1E1E 6 mm under each upper switch; up = on, down = off; no dials, no wires.
[NEGATIVE] No text, no numerals, no characters or hands, no room, no lit indicators or glow, no single flat row of eight levers, no dials or gauges, no gears, no extra props.
```

## RENDER PROMPT — in-situ plate
```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
key light from beside and above the doorway raking across the room at 45°, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Empty segment-tree room, no characters. On the far wall a hinged grey enamel breaker cabinet mounted with its top edge above head height and its bottom at chest height, door open at 110° on its cream backplate. Plain plaster walls, plank floor, one small framed picture on a side wall, a small rug with one full stripe edge clear.
[SUBJECT] Seven black bakelite handles tiered one-two-four on the backplate, a black bus bar under each upper switch running the width of the switches it governs; the large top handle is thrown down while the six handles under it still stand up, every other span consistent. Nothing stands below the panel.
[DETAIL] Cabinet #8C9196, backplate #E4DCCB, handles #1E1E1E on chrome collars #C9CDD1, bus bars #1E1E1E; up = on, down = off.
[NEGATIVE] No characters or hands, no stool or seat, no lit indicators or glow, no flat row of eight, no dials or gauges, no second light; at most seven salient elements.
```

## For the room author
- Density: free (a state of the panel's own switches).
- Reference as `props: [lazy-switch]` in a `setting: breaker-panel` spec under `[BEACON:magnifying-glass performed by <human>]` with the depth-scale human noted; in `[MODIFIERS]` write "lazy: the large upper switch stands thrown while the smaller switches beneath it hold their old positions; the lens is on a lower switch elsewhere, never on the thrown one". No paste block exists (not a beacon).
