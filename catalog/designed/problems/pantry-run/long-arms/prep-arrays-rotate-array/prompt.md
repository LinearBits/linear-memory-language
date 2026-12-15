# Rotate array — memory room

> **Selected scene-texture painting:** [`room-audit-scene-texture-v1.png`](variants/room-audit-scene-texture-v1.png) teaches this room.

> Easy · Arrays / Arrays · pattern: Reverse segments · O(n)
> Folder: `problems/pantry-run/long-arms/prep-arrays-rotate-array/` · legacy plate: `memory-scenes/problems/arrays/rotate-array.webp` (reference only)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Rotate an integer array right by `k` steps in place. The final `k % n` values move to the front in their original order; nothing is returned.
- **Idea:** Reverse the whole array, then reverse the first `k % n` values and the remaining values separately.
- **Recipe:** For nonempty `nums`, set `k %= n`; reverse `0..n-1`, `0..k-1`, then `k..n-1`.
- **Tags:** array · **Shared code:** swap, two-pointer-move

## The turn (five words)
**reverse whole, then each piece**

## Room spec
```json
{
  "id": "prep-arrays-rotate-array",
  "setting": "pantry-run",
  "kit": "long-arms",
  "settingLine": "Walkable ship-galley pantry with a modest seven-slot brass-and-wood crock run at mid-depth, a neutral one-stripe rug near the doorway, and a green floor passage into a distinct far indoor galley.",
  "anchor": {
    "owner": null,
    "beacon": "long-arms",
    "performer": "h",
    "action": "H's exactly two impossibly long straight navy sleeves end in flat empty palms on the 1 crock in slot four and the 4 crock in slot seven, the endpoints of the last four-slot segment after its reversal. The first three crocks are already settled as [5,6,7]; all seven remain in one physical run.",
    "face": "brows raised, lips pressed, eyes following the final four-slot segment while his feet remain planted"
  },
  "support": [],
  "cast": [
    "h",
    "leo"
  ],
  "witness": {
    "human": "leo",
    "doing": "seated on a low stool clear of the run, a small tin resting in one hand, one finger at his chin",
    "face": "caught thinking with brows up and mouth flattened as the last segment's brass hinge sways behind upright crocks"
  },
  "null_marker": null,
  "data": "Learn Example 1 starts with seven values [1,2,3,4,5,6,7], engraved as small numerals beneath the seven positions. With k=3, full reversal yields [7,6,5,4,3,2,1], reversal of the first three yields [5,6,7,4,3,2,1], and reversal of the final four yields the live crock row [5,6,7,1,2,3,4]. A divider marked 3 stands after slot three. The same array is rotated in place; nothing is returned.",
  "modifiers": [
    {
      "name": "reversal",
      "where": "brass hinge wear and a faint physical swing behind the final four crocks recall the three in-place turns; the seven live crock numerals show their completed order"
    },
    {
      "name": "partitioning",
      "where": "one narrow brass-and-wood divider after the third crock separates the first k=3 positions from the remaining four without splitting or duplicating the array"
    }
  ],
  "props": [],
  "turn": "reverse whole, then each piece",
  "oddity": "the brass hinge behind the last four-slot segment still swings sideways while all seven crocks stand upright, aligned, and fully settled in one straight run",
  "tone": {
    "register": "steady craft",
    "intensity": "subtle",
    "light": "one warm brass-toned lantern key light across the run, with soft spill into the far indoor galley",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(n)"
  },
  "trap": "one near-left flank boarded door stands ajar with tiny Destiny behind its leaf; a small recessed side shelf of crowded unnumbered crocks and repeated scrape marks stages the wrong method of shifting every value right by one, k times",
  "probe": {
    "room": "ship-galley pantry with one seven-crock run and a divider after the first three",
    "who": "H's stretched arms touch the endpoint crocks 1 and 4 of the final four-slot segment while Leo watches the hinge",
    "impossible": "the last segment's hinge still swings behind seven upright crocks in their completed rotated order",
    "means": "reduce k modulo n, reverse the whole array, then reverse the first k and remaining n-k positions to rotate right in place"
  },
  "notes": "Use exact Learn Example 1 [1,2,3,4,5,6,7], k=3 → [5,6,7,1,2,3,4]. The historical six-crock draft and six-value extension review do not validate this example. Seven small original engravings show input without making a second working array; seven large live crock numerals show the completed output. The divider after slot three carries k=3. The three reversal states are specified in data; the still freezes the completed final segment rather than pretending all three operations happen simultaneously. No porthole or window frame in a long-arms room. Easy uses a neutral one-stripe rug, and O(n) is a broad continuous green floor route into a far indoor room. Destiny's near-flank recess alone contains the repeated-shift trap. Texture review candidate: a bold splinter below divider 3 marks the k boundary and a separate frayed rug cut stays within the one-stripe border. The reviewed scene-texture painting is selected for this room."
}
```

## Assets this room uses
- Setting: [`pantry-run`](../../../../assets/settings/pantry-run/prompt.md)
- Anchor beacon: [`long-arms`](../../../../assets/beacons/long-arms/prompt.md) performed by [H](../../../../memory-language/characters/h/h.md)
- Witness: [LEO](../../../../memory-language/characters/leo/leo.md)
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — neutral fill, one border stripe
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready

```
[STYLE] Tactile 3D animated-film still with expressive faces and deep focus from near rug to far room. Realistic walkable human-scale ship galley, eye-level entry camera, 16:9. One primary warm brass-toned lantern key light. No captions, signage, or readable text except numerals, single letters, arithmetic symbols, small arrowheads, and canonical costume symbols.

[SETTING] Near, middle, and far traversable floor. One modest waist-high seven-slot brass-and-wood crock run in the midground, occupying a little over half the image width. A far passage opens into a distinct indoor galley. No porthole, window frame, or wall picture.

[CAST:H] The tallest human: tall dad build, short dark hair, navy shirt, gold star badge on a chain. He stands left of the run, feet planted.

[BEACON:long-arms performed by H] Exactly two arms attached to his shoulders, each sleeve impossibly long, straight, and nearly horizontal with locked elbows. His flat empty hands touch the lid of the 1 crock in slot four and the lid of the 4 crock in slot seven, the ends of the final four-slot segment. Normal torso and legs; no extra limb, tool, or glow.

[WITNESS:LEO] Small eight-year-old with huge round glasses, olive jacket and oversized boots. Seated on a low stool clear of the run, tin in one hand and finger at chin, watching the swaying hinge behind the final four crocks. His arms remain normal length.

[MODIFIERS] Seven small original engravings beneath the crock positions read exactly 1,2,3,4,5,6,7. One narrow physical divider stands after slot three, marked only with 3. A faint brass hinge swing behind the final four positions recalls the last in-place reversal.

[DATA] Seven large live crock numerals read exactly 5,6,7,1,2,3,4 left to right. The first three are the former tail, now in original order; the remaining four follow in original order. All seven crocks occupy the same one physical run, no output row or missing slot.

[ODDITY] The brass hinge behind the final four still sways sideways although every crock stands upright and settled in the completed straight row.

[TEXTURE] A bold splinter cracks the front wood below divider 3 at the k boundary; a separate diagonal frayed slash crosses only the rug interior. Keep all numerals and the stripe clear.

[TONE] Steady craft, subtle, under one warm lantern; Leo alone reacts.

[RUG] Neutral woven rug near the entry with exactly one understated dark border stripe.

[CLIMB] A single broad continuous green moss-and-foliage floor route passes the run and continues through the far indoor galley, expressing linear travel without text or wall art.

[TRAP] One near-left boarded wooden door stands ajar; tiny Destiny peeks behind its leaf. Inside the small recess, crowded unnumbered crocks and repeated scrape marks show the wasteful one-step-right shift repeated k times.
```

## Recall probe
1. **Which room?** Ship-galley pantry with a seven-crock run split after three.
2. **Who is in it, doing what?** H reaches to the ends of the final four-slot segment while Leo watches.
3. **What is impossible?** The last hinge sways behind upright crocks already in their final order.
4. **What does it mean?** Reverse all, then reverse the first k and the rest to rotate right in place.
