# Laughing minion with a basket — `minion-basket`
> Family: beacons · Grammar v2.0 · Drop renders in this folder: `sheet.png` (reference sheet), `hero.png` (three-quarter hero), `variants/<state>.png`, `in-situ.png`.

## What it is
A little half-size copy of a person running back laughing, holding out a basket of finished work in both hands.

## What it means in a room
- **Stable meaning:** A subproblem has succeeded and is returning a value for combination.
- **What the student infers:** `return combine(left, right)` — the recursive call came back holding something.
- **Reads at thumbnail by:** silhouette alone (class S) — a half-height figure mid-stride, both arms straight out in front holding a basket at arm's length, chin up. Survives grayscale and profile.

## Canonical look — the spec every render must match
- A performed beacon, always a **minion**: a matching copy of the room's main human shrunk uniformly to half height (head-top at the main human's waist), same costume colours, hair, beard or glasses; canon head-to-body proportion; on the floor.
- **The basket:** a plain oval wicker basket, natural willow #C9A46A with a darker rim weave #A8834A, ≈ 40 × 28 cm and 18 cm deep at human scale (canon choice) — large against the minion, about the width of its shoulders; two fixed rope-wrapped side handles; no lid, no lining, no ribbon, no label.
- **The hold:** **held out in both hands at arm's length**, one hand on each side handle, arms straight, the basket at chest height in front of the body, presented toward the main human.
- **The contents:** a concrete result of the room's data kind, visibly finished — canon sheet: five small plain wooden balls #D9B77A already in size order from one rim to the other; the result is always visible over the rim.
- **Body (the success recipe):** mid-stride toward the main human, weight forward on the front foot, stride long, chin up.
- **Face:** brows up, eyes crescent, mouth open wide in a laugh, corners up, chin up — the one minion whose face shows.
- **Performer (canon choice):** canonical Tya, matched to `Tya.png`, rendered at half height as the returning recursion minion; never a generic substitute or mannequin.
- **Deliberately absent:** no gap in any row, no single closed hand, no second basket on the same figure, no readable text.

## States & variants
- **Returning (canon):** mid-stride toward the main human, basket out, laughing.
- **Arrived:** basket already at the main human's open hands, still held by the minion in both hands.
- **Contents:** the room's data kind (jars, tiles, parcels) in its finished order — one kind per room.

## Never
- Never one closed hand on one item with a gap in a graded row — that is `greedy-grab`; here two hands hold out a basket.
- Never a transparent graduated vessel, measuring cup or tank — the running-total modifier; a basket in frame is always a result that came back or was collected, **never a running total** (`two-end-vessels`, `prefix-vessel-row` never use a basket).
- Never the basket on the floor in this beacon — a basket set unheld on the floor is Badger's finished tunnel end; here it is held out.
- Never a full-size figure with the basket; never a big head (`big-head`); never a second minion laughing (only the returning minion laughs).
- Never empty-handed, palms out, head down — that is `sad-return`.
- Never a basket on the plate tower, trophy shelf bin or delivery lip; never a basket as a bin.
- Never glow, beams or light as the meaning; never a label.

## Where it lives
- Settings: wherever `minions` plays — `pantry-run` (merge sort's long table), `chain-workshop`, `detective-corkboard`.
- Rides as: support under `minions` (the pair "the D&C call and its return"); a state beacon — it anchors only when nothing else drives the loop.
- Props: none attach; `output-bench` may receive the basket's contents.

## RENDER PROMPT — reference sheet
```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
key light from beside and above the doorway raking across the room at 45°, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SUBJECT] Reference sheet on a plain neutral studio ground: canonical Tya, matched exactly
to the supplied Tya character reference and rendered at half height, holding a basket out
in both hands at arm's length, chin up, mid-stride toward the main human. Panels: three-quarter view, front view,
profile view, a 200-px thumbnail crop, and a strip of two states (mid-stride returning; the
basket arrived at a pair of open full-size palms at frame edge).
[DETAIL] Plain oval wicker basket, natural willow, two rope-wrapped side handles, about the
minion's shoulder width, one hand on each handle, arms straight, chest height; inside, five
small plain wooden balls already in size order, visible over the rim. Face: brows up, eyes
crescent, mouth open wide in a laugh, corners up, chin up; weight forward on the front foot,
stride long.
[NEGATIVE] No text, no generic character, no mannequin, no full-size figure (except the edge palms in the
second state), no room, no gap in any row, no single closed hand, no vessel or cup, no
basket on the floor, no glow or beams, no extra props.
```

## RENDER PROMPT — in-situ plate
```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
key light from beside and above the doorway raking across the room at 45°, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] A calm pantry: a long plain table at the light end of a run of identical
unnumbered bins, plain jars of graded sizes on the table.
[BEACON:minion-basket] Canonical Tya at half height, matched exactly to the supplied Tya reference:
a basket held out in both hands at arm's length, chin up,
mid-stride toward the main human — the main human only as full-size open palms at the
frame's edge; the wicker basket holding jars already small to large. Face: brows up, eyes
crescent, mouth open wide in a laugh; weight forward on the front foot.
[TONE] Warm triumph, golden key light from the doorway; room otherwise quiet; at most
seven salient elements. No text, no vessel, no glow, no extra props.
```

## For the room author
- Reference: `[BEACON:minion-basket performed by <HUMAN>]` (the same human as the `minions` main human) — then the paste block verbatim, one action clause (what the basket brings back), and the face tell "basket out in both hands, chin up, laughing".
- Paste block (verbatim): `a shrunk copy of the main human, a basket held out in both hands at arm's length, chin up, mid-stride toward the main human`
- In `[TONE]` add "Only the returning minion laughs; the working minion's face is hidden; the main human's lips are parted, not laughing."
