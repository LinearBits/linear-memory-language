# The empty slot — `cross-empty-slot`
> Family: props · Grammar v2.0 · Drop renders in this folder: `sheet.png` (reference sheet), `hero.png` (three-quarter hero), `variants/<state>.png`, `in-situ.png`.

## What it is
A place where something could be but nothing is — an open empty bin, a bare hook, an open clip at the end of a chain — looking exactly like its full neighbours, just empty.

## What it means in a room
- **Stable meaning:** None / a missing value — the slot exists but holds nothing. The emptiness law: emptiness is always the slot's own bare shape, lit and textured like its neighbours — an empty bin (lid open, no hand near it, no matching item anywhere in the room — never the greedy gap), a bare hook, a chain's last clip hanging open, a landing whose rail runs on capped, a drawer opening onto bare wood, the stack's bare trivet or table-top; never static (Mr. Null), never darkened / roped / folded (the rejected flight), never boarded (trap door), never a glow change.
- **What the student infers:** `if x is None` / `if k not in d` / `if not node` — a guard on the empty slot before touching it.
- **Reads at thumbnail by:** one slot in a row of identical slots whose interior is visibly vacant — same outline, same light, nothing inside — the negative space inside a repeated shape.

## Canonical look — the spec every render must match
- **It is a STATE, not an object.** The asset is the bare form of whichever slot the setting already has, rendered with the same material, the same wear and the same key light as the full slots beside it. Nothing is added, nothing is removed but the contents.
- **The six canonical forms:** (a) pantry bin — honey-pine `#C9A66B` 30 cm cube, its top-hinged pine lid flipped fully up against the wall, interior bare wood, no item; (b) key-cabinet hook — one dull-brass `#A8894F` J-hook among hung ones with no tag on it; (c) chain workshop — the last steel link's snap-clip hanging open with nothing clipped in; (d) stairwell — the handrail ending in a rounded cap on a short newel post, plain floor beyond (`rail-end-cap`); (e) trie wall — a drawer pulled open onto bare wood, no inner drawers, no box; (f) stack — the bare cork trivet `#B8946A`, 30 cm, or the bare pine table top where the tower stood.
- **Lit like its neighbours:** no darker interior, no vignette, no dust, no cobweb, no difference in colour temperature; a thumbnail in grayscale must still show the vacancy by outline alone.
- **No hand near it** in the pure-None reading; the guard is in the code, not a gesture. (A hand poised over a bare hook with a tag to hang is the `bare-hook` prop's miss-then-insert, a different prop.)
- **No matching item elsewhere in the room** — if the missing item exists somewhere, the slot is not None, it is a gap (the greedy grab's gap, or a swap's vacated slot).
- **Scale:** whatever its setting's slot is — a 30 cm bin, a finger-length hook, a palm-sized clip, a hip-height rail cap, a fist-sized drawer, a 30 cm trivet.
- **No sentinel:** the empty slot is never a special object at a run's end; it is one ordinary slot that happens to be empty, anywhere in the run.

## States & variants
- `bin-empty` — pantry bin, lid open, interior bare.
- `hook-bare` — key-cabinet hook with no tag.
- `clip-open` — chain's last clip hanging open.
- `rail-capped` — handrail ending in a cap on a newel post, floor beyond.
- `drawer-bare` — open drawer onto bare wood, no inner drawers, no box.
- `trivet-bare` — the stack's trivet or table top with no plates.
- Plus the in-machine miniature: a bare miniature hook inside `open-machine`.

## Never
- Never static-textured (that is Mr. Null, `null-doorway` — the ONLY gray static in a room).
- Never darkened, roped off or folded flat (that is the discarded flight of `split-staircase`).
- Never boarded, bricked or barred (that is the `trap-door`); never a striped bar across it (`barrier`).
- Never a glow change, a dimmed lamp or a drained tile (drained tiles are Mr. Null's sightline on `tiled-floor`).
- Never a gap with its item visible elsewhere (`greedy-grab`'s gap; `under-arm-temp`'s vacated bin).
- Never a sentinel block, cap-stone or marker standing at the end of a run; never a label, tag or numeral saying 'empty'.

## Where it lives
Every slot-bearing setting: `pantry-run`, `key-cabinet`, `chain-workshop`, `stairwell-landing` (as `rail-end-cap`), `nesting-drawers`, `plate-tower`, and miniaturised inside `open-machine` on `workshop-bench`. It rides under whatever anchor the room has; the related per-setting props are `bare-hook` (the miss with a hand), `rail-end-cap`, `trie-closed-box-end-of-word` (a drawer onto bare wood), `plate-and-lid` (the bare trivet), `open-lids-behind` (an open bin with nothing taken).

## RENDER PROMPT — reference sheet
```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
key light from beside and above the doorway raking across the room at 45°, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SUBJECT] Reference sheet of the empty slot as a state, on a plain neutral studio ground: (1) three-quarter hero — a short run of three identical honey-pine pantry bins with their top-hinged lids flipped up against a plain backing wall, the middle bin's interior bare wood, its neighbours each holding one plain wooden block; (2) front view of the same; (3) profile view; (4) a 200-px thumbnail crop; (5) a strip of the six canonical forms, each beside one full neighbour — bare brass hook among hung numbered tags, an open steel snap-clip at a chain's end, a handrail ending in a rounded cap on a short newel post, a small drawer open onto bare wood, a bare cork trivet on a table top.
[DETAIL] Every empty form lit and textured exactly like its full neighbour — same honey pine #C9A66B, same dull brass #A8894F, same cork #B8946A, no darkening, no dust, no vignette; vacancy reads by outline alone in grayscale. Bin 30 cm; hook finger-length; trivet 30 cm.
[NEGATIVE] No text, no characters, no hands, no room, no static texture, no boards or rope, no glow change, no sentinel object, no extra props.
```

## RENDER PROMPT — in-situ plate
```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
key light from beside and above the doorway raking across the room at 45°, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SUBJECT] The pantry run, empty of characters, key light raking from beside and above the doorway. One straight built-in run of identical honey-pine cube bins at waist height along the wall, the nearer bins with their top-hinged lids flipped up against the wall, the farther bins shut; among the open bins one bin's interior is bare wood while its open neighbours each hold one plain wooden block — the empty bin lit exactly like the rest, no hand near it, and no loose block anywhere in the room. A plain rug under the run's near end; nothing else salient (≤ 7 elements).
[DETAIL] Bins honey pine #C9A66B, 30 cm cubes, floors at 90 cm, 1.5 cm pine lids hinged at the top edge with one round knob, no metal fittings; the empty bin's interior the same shade as its neighbours'.
[NEGATIVE] No characters, no text, no static, no darkened or boarded slot, no sentinel at the run's end, no second light.
```

## For the room author
- Spec: `props: [cross-empty-slot: <which slot, in which form — e.g. the third bin open and bare / the far hook bare / the chain's last clip open>]`; say in `notes:` that no matching item exists in the room.
- Prompt `[MODIFIERS]` line: "cross-empty-slot: <slot> bare, lit and textured like its neighbours, no hand near it".
- No beacon paste block — it is a state of the setting's furniture; in the key cabinet with a hand poised, write `bare-hook` instead.
- Density: free (it is the setting's own slot, emptied).
