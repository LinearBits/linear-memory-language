# Edge pairs on the desk — `edge-list-on-the-desk`
> Family: props · Grammar v2.0 · Drop renders in this folder: `sheet.png` (reference sheet), `hero.png` (three-quarter hero), `variants/<state>.png`, `in-situ.png`.

## What it is
On the desk under the detective's corkboard, a loose pile of photo pairs clipped together two by two — the raw list of who-is-connected-to-whom, waiting to be pinned up.

## What it means in a room
- **Stable meaning:** build the adjacency list from the edge list before traversing. On the desk below the corkboard a loose stack of photo pairs, two photos clipped together = one edge (the input); some pairs already pinned up as photos joined by string; no hand on them — the board's strung photos are the hand-off.
- **What the student infers:** `adj = defaultdict(list); for u, v in edges: adj[u].append(v); adj[v].append(u)`
- **Reads at thumbnail by:** a short loose stack of small paired rectangles on a desk top, each pair held by one clip, directly below a corkboard where the same photos already hang joined by string.

## Canonical look — the spec every render must match
- The desk: the detective room's plain pine desk (#B98A5A), 150 cm wide × 70 cm deep × 75 cm high, flat top, no drawers facing the camera, standing directly under the corkboard.
- The pairs: two corkboard prints (9 × 9 cm, white border #F4F0E6, one recognizable
canonical Tya, Dex, Ness or H portrait each) laid face-up overlapping by a third and held
by ONE plain steel paper clip (#8A8D90, 3 cm); the two portraits in one pair are different
identities, and one clip = one pair = one edge.
- The stack: 4–6 pairs in a loose, slightly fanned pile at the desk's centre, edges not squared; the top pair fully visible; beside the pile an empty place where pairs have been taken.
- The hand-off: on the board above, 2–3 of the same photos already pinned and joined by taut thin dark-red string (#B23A2E); every pinned photo matches a pair on the desk or one taken from it.
- No hand: nothing touches the pile; it sits at the door-side depth station.
- Deliberately absent: no list, no paper with writing, no arrows on the desk, no clip colours, no second stack.

## States & variants
- `fresh` — full stack, nothing pinned yet (room-only, rare).
- `half-built` — stack with an empty place beside it, some pairs already pinned and strung (the default).
- `pair` — one clipped pair alone (sheet detail).

## Never
- Never a hand on the stack — the board's strung photos are the hand-off; a hand here is a second action.
- Never a written or numbered list, never a ledger, never a map.
- Never a face-down pile (`shuffled-deck` = random; these pairs lie face-up).
- Never two photos lashed with cord (`lashed-pair` = tuple, on a hook, unlike objects) — these are two like photos under one steel clip.
- Never slats in a tray (`board-loose-slat-tray` = intervals' unsorted input on the booking board).
- Never a clipped pair pinned to the board still clipped — on the board, edges are string.
- Never outside `detective-corkboard`.
- Density: free (staged DATA on the setting's own desk).

## Where it lives
- Setting: `detective-corkboard` only, at the door-side depth station under the board.
- Rides under whatever anchors the room; it is staged DATA, handless.
- Attaches with: `graph-clusters-components` (the clusters these pairs build), `corkboard-photo-flip` (the visited state of the photos once pinned).

## RENDER PROMPT — reference sheet
```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
key light from beside and above the doorway raking across the room at 45°, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SUBJECT] Reference sheet of the edge-pair stack: a loose fanned pile of five photo pairs
on a pine desk section, each pair two different canonical Tya, Dex, Ness or H portrait
prints overlapping and held by one steel clip; three-quarter, front, profile, thumbnail,
one-pair and half-built views.
[DETAIL] Prints 9 × 9 cm, white border #F4F0E6, exact canonical face, hair, costume colors
and palette, two different identities per pair; clips #8A8D90, 3 cm, one per pair; pine
desk #B98A5A. Pile loose, edges unsquared, top pair fully visible.
[NEGATIVE] No text, written list, generic portrait, anonymous avatar, grey mannequin,
full-size character, hand, room, cord, face-down cards, slats, tray, glow, or extra props.
```

## RENDER PROMPT — in-situ plate
```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
key light from beside and above the doorway raking across the room at 45°, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] A detective case room: warm grey-green plaster walls, warm-oak floor, a large corkboard in a plain pine frame on the far wall above a plain pine desk; empty, no characters.
[SUBJECT] On the desk top, a loose fanned pile of photo pairs, each pair two different
canonical cast portrait prints under one steel clip, with an empty place beside the pile;
on the cork above, three of the same canonical portraits are pinned and joined by taut
dark-red string — the rest of the board bare.
[DETAIL] Pine desk #B98A5A; prints 9 × 9 cm with white borders #F4F0E6; plain steel clips #8A8D90; string #B23A2E 2 mm; brass pins #A8894F; cork #C7A27A. Calm: desk, pile, corkboard, floor, walls, one window — at most seven salient elements.
[NEGATIVE] No generic or anonymous portraits, grey mannequins, full-size people, hand on
the pile, writing, face-down pile, cord, or glow.
```

## For the room author
- Reference: `props: [edge-list-on-the-desk: the clipped photo pairs on the desk, some already pinned and strung above]`. In `[MODIFIERS]`/`[DATA]`: "on the desk below the board a loose stack of photo pairs, two photos under one clip, no hand on them; three of the same photos already pinned and strung on the cork above". Stage it at the door-side depth station; the board is the deep station.
- No §3.6 paste block (props carry none).
