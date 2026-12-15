# Shelf rank — `shelf-rank`
> Family: beacons · Grammar v2.0 · Drop renders in this folder: `sheet.png` (reference sheet), `hero.png` (three-quarter hero), `variants/<state>.png`, `in-situ.png`.

## What it is
A tall shelf of trophies kept in size order, and someone lifting a new trophy into its place while the one that no longer fits tips into the bin below — or lifting the top trophy off onto a side table while the next one slides up.

## What it means in a room
- **Stable meaning:** Heap push/pop loop (size-k heap, k-th largest, top-k, merge-k, a priority queue popped in order)
- **What the student infers:** `heappush` / `heappop`; `if len(heap) > k: heappop`; `while heap: pop the best`
- **Reads at thumbnail by:** a prop held above the shoulder line against negative space (class P) — one trophy lifted high in a hand beside a tall vertical shelf of graded trophies with a bin below (or a low table beside it). The lifted silhouette and the vertical size ramp survive grayscale and profile.

## Canonical look — the spec every render must match
- The shelf is the `trophy-shelf` setting: a **tall, narrow, vertical shelf unit** of stacked open slots (ledges) one above another, wall-mounted at a side wall, top slot at the performer's eye line; slot pitch 32 cm; unit 60 cm wide, 28 cm deep (canon choice). Dark walnut, satin (#5B3E27).
- Slots are a **visible size order**: the trophies grade in size slot by slot, the **watched extreme in the top slot** — largest at the top for a max-heap, smallest at the top for a min-heap, whichever the solution tracks. Never a gap: a vacated slot refills at once (the next-best slides up).
- Trophies: simple two-handled cups on round bases, brushed brass cup (#C9A24A), walnut base (#4E3421); heights graded 12 → 30 cm across the slots; no engraving, no plaque, no text.
- **Bounded (size-k) state:** exactly **k slots** (sheet: k = 4, canon choice) and an open **bin** directly below the bottom slot — plain galvanised metal, 40 cm wide, 35 cm tall (#8C8F8A) — holding the ejected loser; nothing else in it.
- **Unbounded state:** 5 slots (canon choice), no bin, and an **output row** beside the shelf — a plain low bench at the light end holding the popped trophies in arrival order (`output-bench`, visibly ungraded).
- The one instant is a **re-ranking**, push and pop in one body: bounded — one hand lifting the newcomer trophy into its graded slot while the other hand nudges the loser over the bottom slot's edge into the bin; unbounded — one hand lifting the top trophy off onto the output row while the next-best slides up one slot. Face: brows drawn down, chin tucked, lips pursed, eyes on the watched top slot only; weight on the back foot. The lifted trophy is **above the shoulder line**.
- On sheets and in-situ plates the performer is canonical **H**, matched exactly to `H.png` — adult broad frame, short black hair, navy rolled-sleeve detective shirt, gold star badge, black trousers, and brown work boots. H carries the beacon's full working face; no generic substitute or mannequin appears. When no hand is shown, no trophy floats — every trophy rests in a slot, in the bin, or on the output row.
- Deliberately absent in ordinary shelf-rank rooms: no numbers or plaques, no ribbons, no glass doors, no second shelf unless the median variant, no gap in the ramp, no plates. The `heap-sort` teaching variant is the sole numbered-block exception and uses parent-child heap order instead of a total ramp.

## States & variants
- Bounded — k slots + bin (sheet default k = 4; k = 1, 3, 5 variants).
- Unbounded — slots + output row, no bin.
- Max-heap (largest on top) / min-heap (smallest on top).
- Two mirrored shelves — two units back to back, top slots side by side at the centre, one growing toward its top, the other shrinking toward its top, equal counts or one more (`two-mirrored-shelves-median`); the instant is lifting the top trophy off the fuller shelf onto the other's top slot.
- Tuple entries — a trophy with an unlike object lashed to it by one short slack cord (`lashed-pair`).
- Instant — push (newcomer rising) or pop (top lifted off); the sheet shows the bounded push with the loser tipping.
- In-place heap sort (`heap-sort` only) — the same performer's re-ranking hand seats the replacement root after sift-down while the previously largest value locks into the attached tail socket. The active rack is a binary heap, not a fully graded ramp; no value is ejected into a new collection. The exact first-extraction state is [8,5,3,1,2 | 9] from input [5,2,8,1,9,3].

## Never
- Never a horizontal row with a gap and no bin — that is `greedy-grab`; here the shelf is vertical, has a bin or output row, and never a gap.
- Never a plain tower of unordered plates and never a top plate lifted by nothing — that is the `plate-tower` (stack) and the `magnifying-glass` structure-star; a human's hand re-ranking graded objects is the heap.
- Never people on the shelf and never figures stepping aside — that is `taller-arrival` on the `height-lineup`.
- Never a basket (a returned value) and never a graduated vessel; the bin is an open metal bin, the output row a plain bench.
- Never engraved text, plaques, ribbons, or a glow on the watched trophy.

## Where it lives
- Setting: `trophy-shelf`.
- Rides under: any human performer (two-handed — never Ben, whose donut keeps one hand busy); Gigabyte's old heap mode is retired, the heap is furniture worked by this beacon.
- Implementation props: `output-bench` (the unbounded output row), `lashed-pair` (tuple entries), `two-mirrored-shelves-median`.

## RENDER PROMPT — reference sheet
```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
key light from beside and above the doorway raking across the room at 45°, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SUBJECT] Reference sheet of a shelf rank on a plain neutral studio ground: a tall narrow dark-walnut shelf unit of four stacked slots holding brass trophies graded largest on top to smallest at the bottom, an open metal bin directly below. Canonical H, matched exactly to the supplied H character reference, lifts a newcomer trophy high above the shoulder toward the second slot while the other hand nudges the smallest trophy over the bottom slot's edge into the bin. Three-quarter hero plus front, profile, close-up, and state views arranged on a true 16:9 canvas.
[DETAIL] Walnut satin (#5B3E27), slot pitch 32 cm, unit 60 cm wide; brass cups (#C9A24A) on walnut bases (#4E3421), 12 to 30 cm tall; galvanised bin (#8C8F8A) 40 × 35 cm; H remains on-model; face tell — brows drawn down, chin tucked, lips pursed, eyes on the watched top slot only, weight on the back foot; no gap in the ramp.
[NEGATIVE] No text, plaques or numerals, no generic character, no mannequin, no room, no plates, no basket, no floating trophy, no glow or beams, no extra props.
```

## RENDER PROMPT — in-situ plate
```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
key light from beside and above the doorway raking across the room at 45°, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] The trophy shelf room with canonical H: a warm-neutral plaster room, plank floor, key light from beside and above the doorway raking at 45°, deep focus. On the side wall a tall narrow dark-walnut shelf of four stacked slots holding brass trophies graded largest at the top to smallest at the bottom, no gap, an open galvanised bin directly below it with one small trophy lying tipped inside. H, matched exactly to the supplied H character reference, holds a newcomer trophy high above the shoulder toward the second slot, the other hand at the bottom slot's edge, brows drawn down, chin tucked, lips pursed, weight on the back foot. Nothing else.
[TONE] Steady craft, warm neutral key light from the doorway raking at 45°; at most seven salient elements. No text, no second light, no glow.
[NEGATIVE] No generic character, no mannequin, no text or numerals, no plates, no basket, no horizontal row, no second light, no glow, no extra props.
```

## For the room author
- Reference: `setting: trophy-shelf` · `[BEACON:shelf-rank performed by <HUMAN>]` · `props: [output-bench]` or `[lashed-pair]` or `[two-mirrored-shelves-median]` as the room needs; state `k` and max/min in the spec.
- Paste block (verbatim, begins the `[BEACON]` block): `a trophy shelf in visible size order, the watched extreme in the top slot, a bin below (or an output row beside it); one hand lifting a trophy into or off the shelf, the other nudging the next`
- Then one mid-action clause (push with the loser tipping, or pop onto the output row) and the face tell: brows drawn down, chin tucked, lips pursed, eyes on the top slot only, weight on the back foot.
