# Pantry / locker wall / shoe-cubby wall — `pantry-run`
> Family: settings · Grammar v2.0 · Drop renders in this folder: `sheet.png` (reference sheet), `hero.png` (three-quarter hero), `variants/<state>.png`, `in-situ.png`.

## What it is
One long straight row of identical open boxes built into a wall — like a pantry of bins, a row of lockers or a shoe-cubby wall — where every box is a slot you can count along.

## What it means in a room
- **Stable meaning:** "Array / list — one long run of identical bins. Bins are unnumbered — position IS the index; paint index numerals only when index arithmetic is itself the idea."
- **What the student infers:** the run is the array; its props carry the loop's shape — "indices `< i` are done, `>= i` untouched — the loop has a past and a future in frame" (`open-lids-behind`); "`for x in run: if ok(x): return x` — the loop exits at the first hit; the rest is never examined" (`lidded-run-ahead`); "`for x in run: if not cond(x): continue; …`" (`skipped-lid`); "`if x is None`" — an empty bin with its lid open and nothing taken (`cross-empty-slot`).
- **Reads at thumbnail by:** one straight row of identical, equal-sized square mouths receding from the door toward the light — pure repetition with no size gradient; lids read as a stepped top edge (up = open, flush = closed) at the performer's hip.

## Canonical look — the spec every render must match
- **Overall shape:** a single straight run of identical open-fronted cube bins built into one wall, one row only, running from the door end toward the room's light source (order is depth, never left-to-right). The run is always longer than the data: the far end continues out of frame or meets the far wall flush.
- **Bin count:** 8 bins on the reference sheet (canon choice); a room shows at least 5 in frame.
- **Bin dimensions:** 30 × 30 × 30 cm, square open mouth; the bin floor 90 cm above the room floor — waist height for an adult-frame chibi (H's belt line); dividers 2 cm; no gap between bins; bins are identical in size and depth.
- **Material & colour:** honey pine #C9A66B, satin finish, grain running horizontally along the run; the bin backs are the same pine in shadow; no paint, no metal fittings, no glass.
- **Lids (optional, hinged):** one flat pine panel per bin, 1.5 cm thick, hinged along the top edge of the mouth, one small round pine knob centred at the bottom edge; no latch, hasp, lock or label. Open = flipped up and resting flat against the wall above the bin; closed = hanging flush over the mouth. Lids are all-or-nothing per run: a lidded run gives every bin a lid.
- **Contents:** a bin holds at most one data item set on its floor (a jar, a shoe, a parcel, a numeral tile) by default; piles of several like items in one bin appear only under `pigeonhole-bucket-rack` or the frequency modifier. The reference sheet shows the bins empty.
- **Index numerals:** none by default. When index arithmetic is itself the idea, one small painted numeral (0–9, 4 cm tall, charcoal #2B2B2B) sits on the lip below each mouth — the only text the setting ever carries.
- **Room:** cream plaster walls #EDE3D1, wide warm-oak floorboards #B07F4A matte, plain pine skirting; the run ends flush at a wall (the wall is the bound — the pantry form of `skirting-bounds`, no gesture).
- **Deliberately absent:** no sentinel bin, block or cap at either end; no shelf above the run (a shelf of jars appears only when `prefix-vessel-row` fires); no bin below anything; no hooks, tags, chains, trays, rails or baskets; no bin of a different size; no dials, glow, or second structure.

## States & variants
- **Bare run** (no lids) — default / reference state.
- **Lidded run, all closed** — untouched array.
- **`open-lids-behind`** — lids behind the performer flipped up against the wall, lids ahead closed, the boundary at the performer's hip.
- **`lidded-run-ahead`** — early return: one bin open and empty behind the performer who has stepped off the run line, everything ahead still lidded.
- **`skipped-lid`** — exactly one closed lid between opened ones behind the performer, never the door-end head of the run.
- **Empty bin, lid open, nothing taken** — None (`cross-empty-slot`).
- **Index numerals painted** — only when index arithmetic is the idea.
- **Run used as buckets** — piles in some bins, others empty (`pigeonhole-bucket-rack`) with the `output-bench` beside it.
- **Turntable** — the straight run replaced by the round toothless turntable of identical bins (`lazy-susan-ring-buffer`); a room uses the turntable or the straight run's corner wrap, never both.
- **Shelf of one jar per bin** above the run (`prefix-vessel-row`).
- **Height lineup carrier** — when people carry compared values, use 2–3 distinct canonical humans chosen from Tya, Dex, Ness and H, each retaining exact face, hair, costume and palette (`height-lineup`); never use anonymous stand-ins, grey coveralls or mannequins.
- **Locus dressings:** pantry (default, waist-high cubes), locker wall (same mouths, doors 90 cm tall hinged at the top edge — open = done), shoe-cubby wall (same cubes at knee height, 40 cm off the floor); one dressing per room, identical geometry rules.

## Never
- Never bins of graded size and never a gap with an item in a closed hand — that silhouette is `greedy-grab`; a sorted run has no gap and no hand on it.
- Never a sentinel object at the run's end; never a darkened, boarded, static-textured, missing or glowing bin — emptiness is the bare bin with its lid open (`cross-empty-slot`); static is Mr. Null's, boards are `trap-door`, a striped bar is `barrier`.
- Never a bin beneath a shelf of size-ordered slots — that is `trophy-shelf`; never drawers that nest — `nesting-drawers`; never a tray of many small compartments on a bench — `string-type-case` on the `compositor-bench`.
- Never hooks or tags (`key-cabinet`), never chains (`chain-workshop`), never stacked bins (`plate-tower`), never a letter-tile rail (`compositor-bench`), never a belt or wall slot (`conveyor-slot`).
- Never a turntable with teeth (teeth are gears — `gear-machine`); never a basket (a basket is only `minion-basket` or Badger's tunnel-end return); never a second surface unless `output-bench` fires.
- Never jar lids with meaning — only bin lids (and drawer fronts) carry open = done, closed = not yet.
- Never a footprint trail or chalk on the run — visited is the lids.
- Never a label, name, word or brand on a bin; numerals only under the index rule, capped at one per bin.

## Where it lives
- Setting for every **Array / list** room; the locker-wall and shoe-cubby dressings are locus variants of the same asset.
- Beacons that ride in it: direction-selected `big-head` (top-down memo table or bottom-up retained 1-D solution array; bottom-up uses waist-down 3:1 and a canon head), `rolled-sheet`, `greedy-grab`, `long-arms`, `too-hot-too-cold` (the narrowing run), `height-lineup` / `taller-arrival` (values as people), `shuffled-deck`, `magnifying-glass` (structure-star), `null-doorway` when a placement is invalid.
- Props that attach: `open-lids-behind`, `lidded-run-ahead`, `skipped-lid`, `cross-empty-slot`, `high-water-peg`, `under-arm-temp`, `output-bench`, `adjacent-hands`, `two-end-vessels`, `lashed-pair`, `lazy-susan-ring-buffer`, `pigeonhole-bucket-rack`, `prefix-vessel-row`, `skirting-bounds` (pantry variant: the run ends flush at the wall).
- Channels in every room: `difficulty-rug` underfoot, `climb-picture` on a side wall, `trap-door` only when the spec has `trap:`.

## RENDER PROMPT — reference sheet
```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
key light from beside and above the doorway raking across the room at 45°, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.
```

[SUBJECT] Asset reference sheet, not a room: one straight built-in run of eight identical open-fronted pine cube bins, set on a plain neutral studio ground. Four views: three-quarter hero, straight-on front, side profile showing the bin depth, and a 200-px thumbnail crop of the run. Below, a state strip of the same run: bare; all lids closed; lids open on the near half and closed on the far half with a crisp boundary; one closed lid between open ones; one bin open and empty; index numerals 0–7 painted on the lips.

[DETAIL] Bins 30 × 30 × 30 cm, square mouths, bin floor 90 cm above the ground, 2 cm dividers, no gaps; honey pine #C9A66B satin with horizontal grain; hinged lids are 1.5 cm pine panels with one small round knob, hinged at the top edge, open lids resting flat against the wall above; the run reads as repetition with no size gradient; warm-neutral ground; house key light from high left front.

[NEGATIVE] No text, labels or brand marks; no characters or hands; no room, rug or picture; no shelf above, no bin below, no baskets, hooks, tags, chains, trays or rails; no bins of differing size; no sentinel block at either end; no glow, beams, static or darkened bins; no extra props.

## RENDER PROMPT — in-situ plate
```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
key light from beside and above the doorway raking across the room at 45°, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.
```

[SETTING] Empty room plate, no characters: a calm pantry, one straight built-in run of identical honey-pine cube bins at waist height running from the door end toward the far wall where it ends flush, hinged lids all closed except the three nearest the door flipped up flat against the wall, the far bins still lidded; cream plaster walls, wide warm-oak floorboards, plain pine skirting; a soft green rug with one border stripe partly under the run, one full edge clear; one small plain-framed landscape of a single straight stair run on the side wall; the house key light from beside and above the doorway raking across the bins at 45°, open lids casting short shadows; nothing else in the room.

[NEGATIVE] No people, no data items in the bins, no labels or numerals, no shelf of jars, no baskets, no glow.

## For the room author
- Reference as `setting: pantry-run` (dressing noted as `pantry`, `locker-wall` or `shoe-cubby`); `[SETTING]` sentence: "pantry: one straight built-in run of identical pine bins, waist height, lidded, running door → light". Attach props by id, e.g. `props: [open-lids-behind, high-water-peg]`; `props: [lazy-susan-ring-buffer]` swaps the straight run for the turntable. Index numerals only with a spec note that index arithmetic is the idea. No §3.6 paste block exists for a setting.
