# Split staircase — `split-staircase`
> Family: beacons · Grammar v2.0 · Drop renders in this folder: `sheet.png` (reference sheet), `hero.png` (three-quarter hero), `variants/<state>.png`, `in-situ.png`.

## What it is
A staircase that forks in two at every landing, and at each landing one of the two ways down is shut off so only one flight stays open.

## What it means in a room
- **Stable meaning:** Binary-search-tree lookup: compare at the node, discard one subtree, descend into the other
- **What the student infers:** `if target < node.val: go left else go right`, one landing per level
- **Reads at thumbnail by:** silhouette (class S) — a stair forking at a landing, one fork open, the other fork roped / dark / folded, and a full-height figure on the landing with one boot on the open flight and a flat palm held toward the shut one. Survives grayscale and profile because the fork and the rope are shape, not colour.

## Canonical look — the spec every render must match
- Silhouette: a stairwell; from every landing two flights descend, one to each side, so the plan is a Y repeated downward; **at most three landings visible** from the doorway, never four.
- Scale (human, walkable): flight width 110 cm; 7 treads per flight, rise 17 cm, tread depth 28 cm; landing platform 220 × 110 cm; handrail at 90 cm on round-topped balusters; a 12 cm square newel post at every flight mouth (canon choice). A canon chibi body standing on a landing has one full flight rising above the head and one falling below the feet.
- Material and colour: treads, rails, newels and balusters in honey oak, satin finish (#B8804A); risers and stair-wall plaster warm cream (#EDE6D6); walls warm pale plaster (#E9E2D3). **Same wood and same light on every flight** — open and discarded flights differ by state only, never by material or colour.
- The discarded flight at the performer's landing is visibly shut in exactly one of three ways: **ROPED** (canon default) — one twisted jute rope (#A8895C), 4 cm thick, slung slack across the flight mouth from newel to newel at hip height; **DARK** — its treads fall into flat shadow (#3A332B) while the open flight stays lit; **FOLDED** — its treads hinged flat against the stringer like a folded ladder. The chosen flight is open, lit, untouched.
- The node value: a small wall niche at chest height on the landing holding ≤4 pebbles or one numeral tile (`landing-niche-value`). The target value rides on a round tag on a cord at the performer's chest, or on the open palm — never in a third hand.
- Performer staging (a performed beacon): at full height on the landing **facing DOWN the well**, one boot already on the first tread of the chosen flight, the free hand a flat palm held toward the discarded flight; head tilted from the niche to the chosen flight; one eye narrowed to a slit with the cheek pushed up, chin tucked. In a split-staircase room this performer is the room's depth-scale body.
- On sheets and in-situ plates the performer is canonical **H** — tall broad adult frame, short black hair, navy rolled-sleeve detective shirt, gold star badge, black trousers, and brown work boots — carrying the beacon's full working face. No generic stand-in appears.
- Deliberately absent: no signs, no numerals on treads, no carpet runner, no doors on landings, no chain, no striped bar, no boards, no glow on either flight, no arrowheads on the floor.

## States & variants
- Discarded flight — roped (default sheet state).
- Discarded flight — dark.
- Discarded flight — folded flat.
- Landings visible — 1, 2, or 3 (never more).
- Null child — a flight mouth where the handrail ends in a rounded cap on a short newel post with plain floor beyond, same wood, plainly lit (`rail-end-cap`); a leaf is a landing capped on both sides.
- Target on chest tag, or target on the open palm.

## Never
- Never a fourth landing; never open hillside, sky or railless flights — that is the `O(2ⁿ)` drawing inside the `climb-picture` frame, and in a stairwell room that frame must show no stair, rail or landing.
- The shut flight is never crossed by a striped bar or sawhorse (`barrier`), never boarded (`trap-door`), never chained (`re-link`, chain-workshop), never glowing, never static-textured (`null-doorway`).
- A capped rail (`rail-end-cap`) is never dark, roped or folded — emptiness is the bare capped rail, lit like its neighbours.
- The performer never faces UP the well with a palm on the rail — that is the non-BST depth-scale body; here the body faces DOWN, boot on the chosen flight, palm to the discarded one.
- Never sliding partitions, stacked grooves or a graded row of vessels — that is `too-hot-too-cold`.
- Never a third hand, never a tag on the treads, never a number painted on a landing.

## Where it lives
- Setting: `stairwell-landing` only.
- Rides under: any human performer (adult frames — H, Bruno, Prof. Quest, Ness — read depth fastest; the performer doubles as the depth-scale body).
- Implementation props: `rail-end-cap`, `landing-niche-value`.
- Channels: `climb-picture` hangs on the wall facing away from the stairwell and shows open landscape only; `difficulty-rug` lies at the landing's foot.

## RENDER PROMPT — reference sheet
```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
key light from beside and above the doorway raking across the room at 45°, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SUBJECT] Reference sheet of one split staircase: a stairwell unit whose stair forks in two at every landing, three landings visible. On a plain neutral studio ground: (1) three-quarter hero, (2) straight-on front view down the well, (3) side profile, (4) a 200-px thumbnail crop of one landing with its fork, (5) a strip of discarded-flight states — roped, dark, folded flat — plus one handrail ending in a rounded cap on a short newel with plain floor beyond. In the hero canonical H stands full height on the middle landing facing down, one boot on the first tread of one flight, a flat palm toward the other flight, which is roped.
[DETAIL] Honey oak treads, rails, newels (#B8804A), satin; cream plaster risers (#EDE6D6); flight width 110 cm, seven treads per flight, rise 17 cm; landing 220 × 110 cm; rail 90 cm; twisted jute rope (#A8895C) 4 cm thick slung slack newel to newel at hip height; chest-height wall niche on the landing holding three pebbles; same wood and light on every flight; stand-in in cream tee #F2EFE6, blue trousers #3B5A8A, short brown hair #5A3A22, warm mid skin #D9A27E; face tell — one eye narrowed to a slit, cheek pushed up, chin tucked, head tilted from the niche to the chosen flight.
[NEGATIVE] No text, numerals, signs; no generic human or extra cast member; no room beyond the stairwell; no striped bar, boards, chain; no glow or beams; no carpet; no extra props.
```

## RENDER PROMPT — in-situ plate
```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
key light from beside and above the doorway raking across the room at 45°, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] The stairwell landing room with H as its only human: a split staircase in honey oak built into warm pale plaster walls, three landings visible, the key light entering from beside and above the doorway. At the middle landing one flight is open and lit, the other roped off with a slack jute rope from newel to newel at hip height; a chest-height niche on that landing holds three pebbles; on the lowest landing one handrail ends in a rounded cap on a short newel with plain floor beyond. H stands full height on the middle landing facing down the well, one boot on the open flight's first tread, flat palm toward the rope; one eye narrowed to a slit, cheek pushed up, chin tucked. Nothing else in the room.
[TONE] Held-breath focus, warm neutral key light from the doorway raking down the well at 45°; at most seven salient elements. No text, no second light source, no glow.
[NEGATIVE] No generic human or extra cast member, no text or numerals, no second light source, no gears, no boards, no striped bars, no chains, no carpet.
```

## For the room author
- Reference: `setting: stairwell-landing` · `[BEACON:split-staircase performed by <HUMAN>]` · `props: [rail-end-cap, landing-niche-value]`.
- Paste block (verbatim, begins the `[BEACON]` block): `a stairwell whose staircase splits in two at each landing, at most three landings visible; at a landing, one boot on one flight, the other flight dark, roped, or folded flat; a flat palm toward it`
- Then add one frozen mid-action clause (boot on the chosen flight, target on the chest tag or palm, niche value in view) and the face tell: one eye narrowed to a slit, cheek pushed up, chin tucked, head tilted from niche to chosen flight.
