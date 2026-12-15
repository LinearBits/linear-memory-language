# Barrier before the walk — `barrier`
> Family: beacons · Grammar v2.0 · Drop renders in this folder: `sheet.png` (reference sheet), `hero.png` (three-quarter hero), `variants/<state>.png`, `in-situ.png`.

## What it is
A low striped sawhorse set across the mouth of one path at a fork, closing it before anyone has walked in, while the path next to it stays open.

## What it means in a room
- **Stable meaning:** Pruning / branch-and-bound: cut the branch before descending.
- **What the student infers:** `if bound >= best: continue` — the test runs _before_ the recursive call; the subtree is never visited.
- **Reads at thumbnail by:** its setting (class D) — a fork of two or more branch mouths, one closed low across its mouth by a striped bar, its floor beyond dark and unmarked, the sibling mouth open. Survives grayscale (the stripes) and profile.

## Canonical look — the spec every render must match
- A furniture beacon with an optional performer: **a striped sawhorse (canon) or a striped bar** across one branch mouth at floor level, at a fork, inside the structure.
- **The sawhorse (canon choice):** a plain carpenter's sawhorse, 60 cm tall × 90 cm wide × 45 cm deep at the feet, pine legs #D8B98A splayed, a top rail 10 cm deep painted with **diagonal hazard stripes at 45°, 8 cm bands, warm amber-yellow #E0A322 alternating with charcoal #2B2B2B**; matte paint, slightly worn; no sign plate, no lamp, no wheels, no text.
- **The bar variant:** one straight striped bar (same stripes) 90–120 cm long resting on two low plain trestle feet, top of the bar at knee height (≈ 45 cm) — never higher than waist height, never door-sized.
- **Placement:** across the **mouth** of one branch — a corridor, tunnel, or path — at floor level, its feet on the threshold line; **always at a fork with at least one open sibling branch beside it**; inside the structure, never on the entry wall, never across the room's own door.
- **Beyond the bar:** the branch's ground **unmarked and dark** — no footprints, no trench, no items, no light entering; the open sibling branch lit normally.
- **Performer (when cast):** canon chibi human, **one hand lowering the bar while the body already turns away**, gaze past the barrier to the next open branch; face: brows level, mouth closed and firm, chin down; **no footprints beyond the bar**, none of the performer's prints inside it.
- **Reference-sheet cast (canon choice):** canonical Ness — long dark curls, black detective jacket and trousers, gold badge, canonical face and palette. The sheet's hero panels show the sawhorse alone; Ness appears only in the state strip.
- **Deliberately absent:** no chain, no boards, no rope across the mouth, no sign, no footprints beyond, no readable text.

## States & variants
- **Sawhorse (canon):** striped sawhorse across the mouth, floor level.
- **Bar:** striped bar on two low feet, knee height.
- **Lowered / being lowered:** standing set (furniture only) · one hand lowering it, body turning away (performed).
- **Fork width:** two mouths (canon) · three mouths, one barred.

## Never
- Never a chain across a branch mouth — chains are the linked-list room's (`re-link`, `chain-workshop`); no chain anywhere near a barrier.
- Never boards — a boarded, cobwebbed, dust-coloured door on the flanking entry wall is the `trap-door` channel; the barrier is a striped bar or sawhorse at floor level across a branch mouth, never door-sized, never boarded, never on the entry wall.
- Never across an open doorway with Mr. Null in it — `null-doorway` stands in an **open** doorway on the attack line; nothing bars it.
- Never a striped handrail end on a stair — a null child is the plain capped rail (`rail-end-cap`); never a dark, roped or folded flight (`split-staircase`'s discarded flight).
- Never footprints, a trench, items or light beyond the bar; never a walker coming back from behind it (`sad-return` walks back after failing; the barrier is the cut before entering).
- Never a rope line (`ticket-hallway`, `shortest-rope`); never red-and-white stripes (red is the rug's budget).
- Never glow, beams or light as the meaning; never a label or sign.

## Where it lives
- Settings: `pantry-run` whose back wall opens into branch corridors (one per candidate), `partition-maze` (a branch mouth at a fork, beside Badger's open tunnel), `tiled-floor` branch rows, `stairwell-landing` never (flights are rejected by the flat palm, not a bar).
- Rides as: anchor (paradigm rung) when the cut drives the loop; support under `sad-return` or Badger (the next corridor barred while the walker comes back from the last).
- Props: none attach; `cross-empty-slot` is never drawn as a barrier.

## RENDER PROMPT — reference sheet
```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
key light from beside and above the doorway raking across the room at 45°, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SUBJECT] Object reference sheet on a plain neutral studio ground: a striped bar or
sawhorse across one branch mouth at floor level at a fork, an open sibling branch beside
it, dark unmarked ground beyond — the sawhorse alone as hero. Panels: three-quarter view,
front view, profile view, a 200-px thumbnail crop, and a strip of three states (the
sawhorse; the knee-height bar on two low feet; canonical Ness with one hand lowering the
sawhorse while turning away).
[DETAIL] Plain pine carpenter's sawhorse 60 cm tall, 90 cm wide, splayed legs; top rail
painted with diagonal 45° stripes in 8 cm bands of warm amber-yellow and charcoal, matte
and slightly worn. Behind it in the three-quarter panel a low plain corridor mouth, floor
beyond dark and unmarked; beside it a second identical mouth open and lit. Performer in the
strip: brows level, mouth closed and firm, chin down, gaze past the bar to the open mouth,
no footprints beyond the bar.
[NEGATIVE] No text or signs, no generic person, no anonymous child or adult, no grey
mannequin, no room beyond the two mouths, no chain, no boards, no rope, no footprints or
items beyond the bar, no red, no glow or beams, no extra props.
```

## RENDER PROMPT — in-situ plate
```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
key light from beside and above the doorway raking across the room at 45°, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] A calm pantry whose back wall opens into three short branch corridors side by
side, one plain jar of graded size standing at each mouth.
[BEACON:barrier] No characters — this beacon is furniture and its performer is optional;
the bar alone carries it here. A striped bar or sawhorse across one branch mouth at
floor level at a fork, an open sibling branch beside it, dark unmarked ground beyond — the
amber-and-charcoal striped sawhorse set across the mouth of the largest jar's corridor,
its floor beyond dark and untouched; the two sibling corridors open and lit, their floors
bare.
[TONE] Quiet suspense, one cool-neutral key light from the doorway; room otherwise still;
at most seven salient elements. No text, no chain, no boards, no footprints beyond the bar,
no glow, no extra props.
```

## For the room author
- Reference: furniture: `[BEACON:barrier]` + paste block + where it stands; performed: `[BEACON:barrier performed by <HUMAN>]` + paste block + "one hand lowering the bar while the body already turns away" + the face tell "gaze past the barrier to the next open branch, no footprints beyond the bar".
- Paste block (verbatim): `a striped bar or sawhorse across one branch mouth at floor level at a fork, an open sibling branch beside it, dark unmarked ground beyond`
- Name the open sibling branch in the action clause; keep `trap:` (the boarded door) on the flanking entry wall, never at the fork.
