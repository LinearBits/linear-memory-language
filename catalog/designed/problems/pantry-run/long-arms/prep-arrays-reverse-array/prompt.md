# Reverse array — memory room

> **Selected scene-texture painting:** [`room-audit-scene-texture-v1.png`](variants/room-audit-scene-texture-v1.png) teaches this room.

> Easy · Arrays / Arrays · pattern: Two pointers swap · O(n)
> Folder: `problems/pantry-run/long-arms/prep-arrays-reverse-array/` · legacy plate: `memory-scenes/problems/arrays/reverse-array.webp` (reference only)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Reverse an integer array in place using O(1) extra space. The array itself becomes the result; nothing is returned.
- **Idea:** Swap the values at two ends, then move both pointers inward until they meet.
- **Recipe:** While `i < j`, swap `nums[i]` and `nums[j]`, then increment `i` and decrement `j`.
- **Tags:** array · **Shared code:** swap, two-pointer-move

## The turn (five words)
**swap the ends, step inward**

## Room spec
```json
{
  "id": "prep-arrays-reverse-array",
  "setting": "pantry-run",
  "kit": "long-arms",
  "settingLine": "Enterable warm-wood mudroom with a modest waist-high five-cubby boot run at mid-depth, a neutral one-stripe rug near the doorway, and a floor passage into a distinct indoor mudroom beyond.",
  "anchor": {
    "owner": null,
    "beacon": "long-arms",
    "performer": "dex",
    "action": "Dex's exactly two impossibly long straight purple sleeves end in flat empty palms on boot pair 4 in slot two and boot pair 2 in slot four, the final inner pair just swapped. Outer values 5 and 1 are already settled; center 3 has not moved. All five pairs stay in the same five cubbies.",
    "face": "shoulders lifted, raised brows and a tight sheepish half-smile, eyes on the two inner values under his palms"
  },
  "support": [],
  "cast": [
    "dex"
  ],
  "witness": null,
  "null_marker": null,
  "data": "Learn Example 1 starts [1,2,3,4,5], engraved as five small original numerals beneath the five cubbies. The five large live boot numerals now read [5,4,3,2,1] after outer swap 1↔5 and final inner swap 2↔4. The 3 remains in the center; the same array is reversed in place and nothing is returned.",
  "modifiers": [
    {
      "name": "reversal",
      "where": "the five live boot numerals stand opposite the unchanged original numerals beneath the same five physical positions, with the center 3 fixed"
    }
  ],
  "props": [],
  "turn": "swap the ends, step inward",
  "oddity": "the five boot pairs have exchanged into exact reverse order above their unchanged original position engravings without any cubby becoming empty or a duplicate appearing; Dex's long palms still pin the final inner pair",
  "tone": {
    "register": "comic chaos",
    "intensity": "medium",
    "light": "one warm daylight key from the entry doorway, clear across the boot run and softly into the far room",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(n)"
  },
  "trap": "one near-right flank boarded door stands ajar with tiny Destiny behind its leaf; a small separate shelf of unnumbered copied boots inside its recess shows the wrong extra-array approach and wasted space",
  "probe": {
    "room": "walkable mudroom with one five-cubby boot run and an unchanged center 3",
    "who": "Dex reaches with two stretched arms to the 4 and 2 boots after the final inner swap",
    "impossible": "the boots stand in exact reverse order above their original position engravings with no second main row",
    "means": "swap the ends, step both pointers inward, leave the odd center alone, and reverse the same array using constant extra space"
  },
  "notes": "Use exact Learn Example 1 [1,2,3,4,5] → [5,4,3,2,1]. The historical six-cubby draft and six-value extension review do not establish this example. One boot pair represents one value, so there are exactly five array positions. The original numerals under those positions show input without adding a second working array. The live numerals show the completed in-place result; Dex's hands identify the last inner pair. Do not stage under-arm-temp here because its tucked item and both-hands-local action conflict with the two straight long-arms pointer span. Easy uses a neutral rug with one border stripe; O(n) is one continuous green floor route to a far indoor room, never wall art. The copied boots belong only behind Destiny's near-flank trap door. Texture review candidate: a bold chipped lip under fixed center 3 and a separate diagonal frayed rug slash within the stripe. The reviewed scene-texture painting is selected for this room."
}
```

## Assets this room uses
- Setting: [`pantry-run`](../../../../assets/settings/pantry-run/prompt.md)
- Anchor beacon: [`long-arms`](../../../../assets/beacons/long-arms/prompt.md) performed by [DEX](../../../../memory-language/characters/dex/dex.md)
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — neutral fill, one border stripe
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready

```
[STYLE] Tactile 3D animated-film still with rounded forms, expressive faces, and deep focus from near rug to far room. Realistic walkable human-scale mudroom, eye-level entry camera, 16:9. One primary warm doorway daylight source. No captions, signage, or readable text except numerals, single letters, arithmetic symbols, small arrowheads, and canonical costume symbols.

[SETTING] Near, middle, and far traversable floor. One modest waist-high five-cubby wooden boot run in the midground, occupying about half the image width. The far arch opens into a distinct indoor mudroom, with no window frame.

[CAST:DEX] Canonical boy wizard: spiky purple hair, round glasses, long rune-covered purple coat, dark trousers and purple shoes. He stands left of the run; no other foreground human.

[BEACON:long-arms performed by DEX] Exactly two arms, each attached to a shoulder, at least three times canon length, sleeves stretched long and straight, elbows locked and nearly horizontal. One flat empty palm rests directly on the boot cuff marked 4 in slot two; the other rests directly on the boot cuff marked 2 in slot four. His normal-size torso and legs stay planted, shoulders raised and eyes on the touched pair. No extra hand, detached sleeve, tool, or glow.

[MODIFIERS] The unchanged small engravings beneath the five cubbies read exactly 1,2,3,4,5 from left to right. The live numbered boots above them have exchanged positions, with center 3 untouched.

[DATA] Exactly five boot pairs in one physical row. Their large live numerals read exactly 5,4,3,2,1 from left to right. Outer 5 and 1 are settled; Dex touches the final inner pair 4 and 2. No sixth cubby, empty gap, output row, copied working row, or return value in the main room.

[ODDITY] Every cubby remains full as the boot pairs stand in exact reverse positions above the original engravings; Dex still pins the two inner pairs after their exchange.

[TEXTURE] A bold chipped, splintered lip under fixed center boot 3 marks the untouched midpoint; a separate diagonal rug slash stays inside the one-stripe border. Keep all numerals legible.

[TONE] Comic chaos under warm entry daylight; a small puff of ordinary boot dust is enough. No magical transfer.

[RUG] Neutral woven rug near the entry with exactly one understated dark border stripe.

[CLIMB] A single broad continuous green moss-and-foliage floor route crosses the near and middle floor into the far indoor room, expressing linear travel without words or wall art.

[TRAP] One near-right boarded wooden door stands ajar with tiny Destiny peeking behind its leaf. Only within this recess, a small separate shelf of unnumbered duplicated boots shows the wasteful second-array method.
```

## Recall probe
1. **Which room?** Mudroom with one five-cubby boot run.
2. **Who is in it, doing what?** Dex's long arms touch 4 and 2 after their inner swap.
3. **What is impossible?** All five boots have reversed above the old engravings without a second working row.
4. **What does it mean?** Swap ends inward; leave the center alone and use constant extra space.
