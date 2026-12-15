# Self exclude product — memory room

> **Selected scene-texture painting:** [`room-audit-scene-texture-v2.png`](variants/room-audit-scene-texture-v2.png) teaches this room.

> Medium · Arrays / Arrays · pattern: Prefix + suffix pass · O(n)
> Folder: `problems/pantry-run/two-end-vessels/prep-arrays-self-exclude-product/` · legacy plate: `memory-scenes/problems/arrays/self-exclude-product.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given an integer array nums of length n ≥ 2, return an array out of the same length where out[i] is the product of every element of nums except nums[i], computed in O(n) time without using division.
- **Idea:** Left-product pass fills out[i], right-product pass multiplies it.
- **Recipe:** out[i]=prefix products; then *= suffix going right-to-left
- **Tags:** array · **Shared code:** —

## The turn (five words)
**everything except me, two passes**

## Room spec
```json
{
  "id": "prep-arrays-self-exclude-product",
  "setting": "pantry-run",
  "kit": "two-end-vessels",
  "settingLine": "Walkable farmhouse pantry with one modest four-bin run in the midground, a small output bench at its bright far end, a neutral two-stripe rug near the entry, and a green floor route into a distinct far indoor pantry.",
  "anchor": {
    "owner": null,
    "beacon": "prefix-suffix-pass",
    "performer": "bruno",
    "action": "Bruno marks both passes with exactly two identical end vessels: a first-ring jug in his free hand at the near end and a full twin on top of the run above its final bin. Short left-product 2 and right-product 4 traces bypass the untouched input 3 and meet as output 8; no product is divided or extracted.",
    "face": "pleased grin and lifted chin as the two product traces meet around the untouched 3"
  },
  "support": [],
  "cast": [
    "bruno"
  ],
  "witness": null,
  "null_marker": null,
  "data": "Learn Example 1: four input bins read [1,2,3,4] left to right. The left pass stores products before each index [1,1,2,6] in out; the right running product after each index is [24,12,4,1]. At input 3, 2 × 4 = 8 without using 3. Four separate finished answer tiles on the output bench read [24,12,8,6]. O(n) time and O(1) extra space besides out; division is never used.",
  "modifiers": [
    {
      "name": "running total or prefix accumulation",
      "where": "the near first-ring jug in Bruno’s free hand and its identical full twin standing on the run above the last bin; mirrored ends show the left-to-right and right-to-left passes, never a total-product jar or third vessel"
    }
  ],
  "props": [
    {
      "id": "output-bench",
      "where": "plain pale-beech trestle bench within reach of the run’s far end, carrying four small pale-maple finished answer tiles [24,12,8,6] in output order; no output jars or second data run"
    }
  ],
  "turn": "everything except me, two passes",
  "oddity": "two small product traces marked 2 and 4 travel in from opposite ends, pass around the still-untouched input 3, and meet in a finished 8 tile without taking anything from the 3 bin",
  "tone": {
    "register": "warm triumph",
    "intensity": "medium",
    "light": "one warm daylight key light across the bin run, with soft spill through the far indoor pantry",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(n)"
  },
  "trap": "one near-left flank boarded door stands slightly ajar with tiny Destiny behind its leaf; one cracked zero tile in the dim recess makes the tempting total-product-then-divide method visibly fail on zero",
  "probe": {
    "room": "walkable farmhouse pantry with one four-bin input run and a separate answer bench",
    "who": "Bruno holds the near first-ring vessel while its full twin stands at the far end of the run",
    "impossible": "left product 2 and right product 4 pass around the untouched 3 and meet as 8",
    "means": "fill out with left products, then multiply each position by a running right product; never divide by the current value"
  },
  "notes": "Use exact Learn Example 1 [1,2,3,4] → [24,12,8,6]. The left pass stores [1,1,2,6] in out; the right pass uses a scalar and multiplies by [24,12,4,1]. The index containing 3 demonstrates 2 × 4 = 8 while 3 remains untouched. Exactly two identical jugs at opposite ends mark the two passes, and the output bench contains finished tiles rather than vessels. Keep the run compact, a neutral Medium rug with two understated stripes, one boarded Destiny door with the zero-division trap, and one broad continuous green O(n) floor route into a far indoor room. The historical five-element note was wrong for the four-value example. Texture review candidate: a bold splinter below excluded input 3 and a separate rug slash within the two-stripe border. The reviewed scene-texture painting is selected for this room."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`pantry-run`](../../../../assets/settings/pantry-run/prompt.md) — Pantry / locker wall / shoe-cubby wall
- Anchor beacon: [`prefix-suffix-pass`](../../../../assets/props/two-end-vessels/prompt.md) performed by [BRUNO](../../../../memory-language/characters/bruno/bruno.md)
- Prop: [`output-bench`](../../../../assets/props/output-bench/prompt.md) — a result collection built up, vs in-place editing
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — neutral fill, two understated border stripes
- O(n) route: broad continuous green floor growth into a far indoor room
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready

```
[STYLE] Tactile 3D animated-film still, deep focus, eye-level entry camera, wide 16:9. One warm daylight key light; realistic walkable human-scale pantry. Only small data numerals, arithmetic symbols, and Bruno’s canonical UNO shirt are readable.

[SETTING] A modest straight four-bin honey-pine pantry run sits at mid-depth. A plain pale-beech answer bench stands at its bright far end. Behind it, an open arch leads into a distinct traversable indoor pantry room. Leave near, middle, and far floor visible.

[CAST:BRUNO] Bald muscular man with full beard and black UNO tee, pleased grin and lifted chin, standing beside the run. His free hand holds the near-end glass jug.

[BEACON:prefix-suffix-pass performed by BRUNO] Exactly two identical clear straight-sided glass measuring jugs with four molded rings and honey-amber fill: one in Bruno’s free hand at the near end filled to its first ring; its twin full to the top ring stands on the run above the last bin at the far end. No third jug or jug on the floor.

[MODIFIERS] The two jugs mark opposite accumulation passes. The answer bench holds four small finished pale-maple tiles in output order, never output vessels or a second input run.

[DATA] Four input bins read exactly 1,2,3,4 from left to right. The finished bench tiles read exactly 24,12,8,6. At the untouched 3 bin, compact left product 2 and right product 4 traces bypass the bin and meet at an 8 tile; one tiny adjacent wooden equation reads exactly 2 × 4 = 8. No division or product extracted from a total-product vessel.

[ODDITY] The two product traces pass around the 3 without taking the 3 and form the 8 answer tile. Keep this action small enough to leave the full array and room visible.

[TEXTURE] A bold wood splinter cuts the front base below excluded input 3; a separate diagonal frayed slash crosses only the rug interior. Keep equation, answer tiles, and rug stripes clear.

[TONE] Warm triumph at the successful 8, with one primary daylight source and soft spill through the far arch.

[RUG] One neutral woven entry rug with exactly two understated border stripes for Medium.

[CLIMB] One broad continuous green moss-and-foliage floor route passes the run and continues through the open arch into the far indoor room for O(n); no wall picture.

[TRAP] Exactly one near-left flank boarded wooden door stands slightly ajar. Tiny russet horned Destiny peeks from behind its leaf; a small broken zero tile rests in the dim recess as the clue that total-product-then-divide fails on zero. No floor hatch or second door.
```

## Recall probe
1. **Which room?** A walkable pantry with one four-bin run, a separate answer bench, and a green route to a far room.
2. **Who is in it, doing what?** Bruno holds the near first-ring vessel while its full twin stands at the far end.
3. **What is impossible?** Product 2 from the left and product 4 from the right meet around the untouched 3 to form 8.
4. **What does it mean?** Store left products in out, then multiply by a running right product at each index; never divide.
