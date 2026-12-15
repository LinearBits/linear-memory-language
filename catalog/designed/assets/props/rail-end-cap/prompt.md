# Rail end cap — `rail-end-cap`
> Family: props · Grammar v2.0 · Drop renders in this folder: `sheet.png` (reference sheet), `hero.png` (three-quarter hero), `variants/<state>.png`, `in-situ.png`.

## What it is
On a stair landing, the handrail on one side just stops at a short post with a round cap, and there is plain floor where a staircase would have been.

## What it means in a room
- **Stable meaning:** null child / base case. At a landing with no child on one side the handrail ends in a rounded cap on a short newel post with plain floor beyond — no flight, same wood, plainly lit; a leaf is a landing capped on both sides; never dark, roped or folded (the discarded flight), never boarded (trap door), never striped (barrier).
- **What the student infers:** `if not node: return 0 / False / None` — the recursion's bottom
- **Reads at thumbnail by:** a landing where one side has descending stair silhouette and the other side has a rail that terminates in a post-and-dome with flat floor beyond; a leaf shows two post-and-domes and no flights down.

## Canonical look — the spec every render must match
- The newel post: square section 9 × 9 cm, 90 cm tall from the landing floor (canon choice), plain — no turning, no carving; the same wood as the whole staircase: warm oak (#B07F4A), satin.
- The cap: a smooth half-dome, 9 cm diameter, seated flush on the post top, same oak; the handrail (oval section 6 × 4.5 cm, same oak) runs level along the landing and dies into the post's side 8 cm below the cap.
- The floor beyond: plain landing floor continuing flat past the post for at least 60 cm to the wall — same boards, same light as the rest of the landing; no step, no edge, no opening, no balustrade continuing.
- The contrast that makes it read: on a landing with one child, the OTHER side carries a real flight descending with its own rail; on a leaf, both sides end in a capped post and no flight descends.
- Light: the capped side receives exactly the room's door-side wash — same brightness as the live flight's rail.
- Deliberately absent: no rope, no chain, no board, no stripe, no darkening, no sign, no different wood.

## States & variants
- `one-capped` — a landing with a live flight down one side and a capped post on the other (one null child).
- `leaf` — a landing capped on both sides, no flight descends.
- `cap-only` — the post and cap alone (sheet detail view).

## Never
- Never dark, roped, or folded flat — that is the DISCARDED flight of `split-staircase` (rejected subtree, a real flight that exists); the capped side has no flight at all.
- Never boarded or cobwebbed (`trap-door`), never striped across (`barrier` = pruning).
- Never static-textured or a doorway (`null-doorway` / Mr. Null).
- Never a gate, chain, or rope across an opening; never a sign.
- Never a second wood, paint, or brighter finish; never a glow.
- Never a missing rail with a drop — the floor continues flat and safe.

## Where it lives
- Setting: `stairwell-landing` only.
- Rides under the depth-scale body (the standing human who is the unit of depth) or under `split-staircase` (the BST lookup performer).
- Attaches with: `landing-niche-value` (the value on the same landing — a leaf still has its niche), `cross-empty-slot` (the emptiness law it instantiates in the tree).

## RENDER PROMPT — reference sheet
```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
key light from beside and above the doorway raking across the room at 45°, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SUBJECT] Reference sheet of a stair landing's rail end, alone on a plain warm-grey studio ground: a short section of landing floor with a level oak handrail running to a short square newel post topped by a smooth half-dome cap, plain floor continuing flat beyond the post — three-quarter view, straight-on front view, side profile, and a 200-px thumbnail crop. A state strip: (a) a landing with a real flight of four steps descending on one side and the capped post on the other; (b) a leaf landing capped on both sides with no flight descending.
[DETAIL] Post 9 × 9 cm square, 90 cm tall, plain; dome cap 9 cm; rail oval 6 × 4.5 cm dying into the post's side 8 cm below the cap; all warm oak #B07F4A, satin; floor the same oak boards, flat for 60 cm past the post. Same light on both sides of every landing.
[NEGATIVE] No text, no characters, no room, no rope, no chain, no boards, no stripes, no darkened side, no gate, no glow, no second wood, no extra props.
```

## RENDER PROMPT — in-situ plate
```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
key light from beside and above the doorway raking across the room at 45°, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] A stairwell landing: a warm-oak split staircase dividing in two at each landing, three landings below the entry visible, cream plaster walls, the key light entering from the doorway on the entry landing; empty, no characters.
[SUBJECT] At the nearest landing one flight descends on one side with its rail; on the other side the rail runs level to a short square newel post with a smooth dome cap and plain floor continues flat behind it to the wall — no flight, the same oak, the same door-side key light raking both sides evenly.
[DETAIL] Oak #B07F4A throughout; post 90 cm, cap 9 cm. Calm: staircase, landing, capped post, walls, floor — at most seven salient elements.
[NEGATIVE] No people, no rope or chain, no boarded opening, no stripes, no dark side, no glow, no signage.
```

## For the room author
- Reference: `props: [rail-end-cap: the capped post on the <left|right> side of the <n>th landing]` (or `…both sides — a leaf`). In `[MODIFIERS]`: "at that landing the rail ends in a rounded cap on a short newel post, plain floor beyond, same wood, same light".
- Density: free (part of the staircase's own rail).
- No §3.6 paste block (props carry none); under the BST beacon the block is: `[BEACON:split-staircase performed by <HUMAN>] a stairwell whose staircase splits in two at each landing, at most three landings visible; at a landing, one boot on one flight, the other flight dark, roped, or folded flat; a flat palm toward it` — the capped side is never the discarded flight.
