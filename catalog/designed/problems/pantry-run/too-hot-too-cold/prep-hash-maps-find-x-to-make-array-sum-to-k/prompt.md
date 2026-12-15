# Find X to make array sum to K — memory room

> Medium · Hash Maps / Hash maps · pattern: Binary search on answer · O(n log n + n log M)
> Folder: `problems/pantry-run/too-hot-too-cold/prep-hash-maps-find-x-to-make-array-sum-to-k/` · legacy plate: `memory-scenes/problems/hash-maps/find-x-to-make-array-sum-to-k.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given a non-empty array a of positive integers and a target with 1 ≤ target ≤ sum(a), return the smallest integer x with min(a) ≤ x ≤ max(a) such that replacing every element larger than x by x leaves an array sum of at least target.
- **Idea:** Cap each value at x; cappedSum rises monotonically with x.
- **Recipe:** binary-search x on cappedSum(a,x) >= target
- **Tags:** hash-map · **Shared code:** sort-call, window-slide, prefix-sum, binary-search-mid, binary-search-bound

## The turn (five words)
**Raise the cap, sum only rises**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "prep-hash-maps-find-x-to-make-array-sum-to-k",
  "setting": "pantry-run",
  "kit": "too-hot-too-cold",
  "settingLine": "Brick pantry: a bin run of pebble piles, a tall grooved post with a sliding cap-bar, a balance scale at the end.",
  "anchor": {
    "owner": null,
    "beacon": "too-hot-too-cold",
    "performer": "h",
    "action": "H sets the cap bar at 3 over four source bins while Bruno verifies 1+2+3+3=9 and cap 2 gives only 7.",
    "face": "Too cold: leaning in, brows knotted, lips pursed, hand on the frosted bar, other hand pushing the lower block away, weight off that side."
  },
  "support": [],
  "cast": [
    "h",
    "bruno"
  ],
  "witness": {
    "human": "bruno",
    "doing": "mid-depth beside the scale, a sack of pebbles against his hip, chest turned to the floating pebbles",
    "face": "Protective frown: brows down, mouth pressed tight, stance widened, weight dropped, chest turned to the floating pebbles."
  },
  "null_marker": null,
  "data": "Input [1,2,5,8], target K=9. At cap x=3, capped values [1,2,3,3] sum to 9; cap x=2 gives [1,2,2,2] sum 7. The smallest cap reaching at least 9 is x=3.",
  "modifiers": [
    {
      "name": "sorting",
      "where": "the piles graded small to large along the run — a.sort() first"
    },
    {
      "name": "prefix accumulation",
      "where": "the graduated glass vessel on the scale pan holding every capped pebble gathered — the capped sum against the target"
    }
  ],
  "props": [],
  "turn": "Raise the cap, sum only rises",
  "oddity": "Exactly the excess above cap 3 floats out of the 5 and 8 bins, leaving visible capped amounts 3 and 3 beneath the bar.",
  "tone": {
    "register": "quiet suspense",
    "intensity": "subtle",
    "light": "One low lamp pool over the post and scale, long shadows up the brick, frost breath hanging in the air.",
    "deepSource": true
  },
  "climb": {
    "complexity": "O(n log n)"
  },
  "trap": "Try every x from the smallest value upward, recomputing the capped sum each time.",
  "probe": {
    "room": "the brick pantry with a grooved post and a balance scale",
    "who": "the tallest man with his hand on a frosted cap-bar at the post's middle",
    "impossible": "pebbles above the bar floating weightless, rising with it",
    "means": "capped sum rises with x — binary-search x; if cappedSum(mid) >= target, hi = mid"
  },
  "notes": "Binary search on the answer: too-hot-too-cold fires and anchors (the only technique rule); the tested thing is the cap value x at the exact middle of the open range on the post, the closed half shown by stacked groove-blocks. Sorting and running-total modifiers (capped_sum into the vessel; the target as the scale that balances when met). H cast for the arm reach on the post and variety; state face kept, witness Bruno takes the reaction. Quiet suspense, subtle, one pool (deep-source named). The hi-doubling pre-loop rides in notes only. Element count 6. Worked-example audit: Binary search on cap x uses the monotone cappedSum, not an in-place array edit. The exact four input values and both cap checks certify x=3."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`pantry-run`](../../../../assets/settings/pantry-run/prompt.md) — Pantry / locker wall / shoe-cubby wall
- Anchor beacon: [`too-hot-too-cold`](../../../../assets/beacons/too-hot-too-cold/prompt.md) performed by [H](../../../../memory-language/characters/h/h.md)
- Witness: [BRUNO](../../../../memory-language/characters/bruno/bruno.md)
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — warm amber, 2 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n log n)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_390 words after the style block, budget 415 · faces compressed to their tell. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Brick pantry: a bin run of pebble piles, a tall grooved post with a sliding cap-bar, a balance scale at the end.

[CAST:H] H — the tallest human in the cast, tall dad build, navy shirt, gold star badge on a chain, short dark hair; stop-motion puppet chibi proportions, taller than every other human.

[BEACON:too-hot-too-cold performed by H] a narrowing place (sliding partitions or stacked grooves closing off visibly half); at the exact middle of what remains, the tested thing with steam or frost on it; one bare hand on it — H sets the cap bar at 3 over four source bins while Bruno verifies 1+2+3+3=9 and cap 2 gives only 7.; Too cold: leaning in.

[WITNESS:BRUNO] Bruno — bald muscular man, full beard, black tee printed "UNO"; the biggest frame; stop-motion puppet chibi proportions. — mid-depth beside the scale, a sack of pebbles against his hip, chest turned to the floating pebbles; Protective frown: brows down.

[MODIFIERS] sorting: the piles graded small to large along the run — a.sort() first · prefix accumulation: the graduated glass vessel on the scale pan holding every capped pebble gathered — the capped sum against the target

[DATA] Input [1,2,5,8], target K=9. At cap x=3, capped values [1,2,3,3] sum to 9; cap x=2 gives [1,2,2,2] sum 7. The smallest cap reaching at least 9 is x=3.

[ODDITY] Exactly the excess above cap 3 floats out of the 5 and 8 bins, leaving visible capped amounts 3 and 3 beneath the bar.

[TONE] quiet suspense, subtle: One low lamp pool over the post and scale, long shadows up the brick, frost breath hanging in the air. The single primary source sits deep in the room, not at the door (deep-source exception, named). Only BRUNO reacts; every other character holds their calm working expression.

[RUG] warm amber rug with 2 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one long diagonal run with a short switchback at each landing (O(n log n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Try every x from the smallest value upward, recomputing the capped sum each time.)
```

## Recall probe (§15)
1. **Which room?** the brick pantry with a grooved post and a balance scale
2. **Who is in it, doing what?** the tallest man with his hand on a frosted cap-bar at the post's middle
3. **What is impossible?** pebbles above the bar floating weightless, rising with it
4. **What does it mean?** capped sum rises with x — binary-search x; if cappedSum(mid) >= target, hi = mid

## Encoder notes
Binary search on the answer: too-hot-too-cold fires and anchors (the only technique rule); the tested thing is the cap value x at the exact middle of the open range on the post, the closed half shown by stacked groove-blocks. Sorting and running-total modifiers (capped_sum into the vessel; the target as the scale that balances when met). H cast for the arm reach on the post and variety; state face kept, witness Bruno takes the reaction. Quiet suspense, subtle, one pool (deep-source named). The hi-doubling pre-loop rides in notes only. Element count 6. Worked-example audit: Binary search on cap x uses the monotone cappedSum, not an in-place array edit. The exact four input values and both cap checks certify x=3.
