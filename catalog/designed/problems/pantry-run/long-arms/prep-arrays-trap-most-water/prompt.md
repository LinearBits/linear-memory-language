# Trap most water — memory room

> **Selected scene-texture painting:** [`room-audit-scene-texture-v2.png`](variants/room-audit-scene-texture-v2.png) teaches this room.

> Medium · Arrays / Arrays · pattern: Two pointers · O(n)
> Folder: `problems/pantry-run/long-arms/prep-arrays-trap-most-water/` · legacy plate: `memory-scenes/problems/arrays/trap-most-water.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given an array height of n ≥ 2 non-negative integers, where height[i] is a vertical line at position i, return the most water a container formed by two of the lines and the x-axis can hold, i.e. the maximum over i < j of (j − i) × min(height[i], height[j]).
- **Idea:** Widest pair of lines; always move the shorter one inward.
- **Recipe:** area=(r-l)*min(h[l],h[r]); move shorter side
- **Equation:** area = (r - l) * min(h[l], h[r])
- **Tags:** array · **Shared code:** running-best, window-slide, binary-search-init, two-pointer-move

## The turn (five words)
**width times shorter; move shorter**

## Room spec (selected scene texture)
```json
{
  "id": "prep-arrays-trap-most-water",
  "setting": "pantry-run",
  "kit": "long-arms",
  "settingLine": "Walkable tiled bathhouse locker hall: one straight run of exactly eight equal open pine cubbies, each holding one slim height bottle, receding from the doorway toward an open arch and a distinct far indoor hall; a floor drain stays beside the run.",
  "anchor": {
    "owner": null,
    "beacon": "long-arms",
    "performer": "bruno",
    "action": "Bruno's two long flat hands rest directly on the height-8 bottles at zero-based indices 1 and 6. The shorter outer bottles at indices 0 and 7 have been discarded after inward moves, leaving width 5 and best area 40 between his hands.",
    "face": "focused surprise: raised brows, lips pressed, head turned toward one tied height-8 hand for the next permitted inward move, weight square and both hands still on the selected bottles"
  },
  "support": [],
  "cast": [
    "bruno"
  ],
  "witness": null,
  "null_marker": null,
  "data": "Learn Example 1 has exactly eight heights [1,8,6,2,5,4,8,3], each on one bottle in one run. Start at (0,7): discard shorter height 1 at index 0, then shorter height 3 at index 7. The remaining height-8 walls at zero-based indices 1 and 6 form width 5, so 5×min(8,8)=40. A compact arithmetic tile by the run reads 5×8=40; no ninth bottle, 49, or separate trapped-water pockets.",
  "modifiers": [],
  "props": [
    {
      "id": "high-water-peg",
      "where": "one unlabelled walnut peg high in the slot of a plain pale-oak wall post beside the run, storing the running best area; no numeral, tag, or hand on the peg"
    }
  ],
  "turn": "width times shorter; move shorter",
  "oddity": "one transparent, flat-topped rectangular sheet of water stands unsupported only between the two selected height-8 bottles, with its top level with both bottle tops; it is a single container span, not separate water trapped in interior dips",
  "tone": {
    "register": "steady craft",
    "intensity": "medium",
    "light": "warm doorway daylight across near, middle, and far tiled floor; gentle light continues through the open arch into the far indoor hall; no glowing props",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(n)"
  },
  "trap": "one near-flank boarded door stands ajar with tiny Destiny behind its leaf; a dim recess holds a receding series of two-bottle testing stands, physically showing the wrong choice to try every pair of lines",
  "probe": {
    "room": "a walkable tiled bathhouse locker hall with one eight-bottle cubby run and a far indoor arch",
    "who": "Bruno's long arms touch the two height-8 bottles at indices 1 and 6 after the short outer bottles are discarded",
    "impossible": "one unsupported rectangular water span stands only between his two selected hands, level with the height-8 bottle tops",
    "means": "start l and r at the ends, move the shorter wall inward, and retain max(width times min height); here (6-1) times 8 = 40, and an equal-height tie permits either next move"
  },
  "notes": "The exact Learn input is [1,8,6,2,5,4,8,3], output 40. Eight identical cubbies carry one height bottle each; small numerals on the bottles preserve all values without a large overlay. Indices 0 and 7 sit outside Bruno's hands as discarded shorter sides; the hands rest flat on the two height-8 bottles at indices 1 and 6, so the only water is a width-5 height-8 rectangle. At equal height the next inward move can use either hand. A small separate 5×8=40 arithmetic tile states the result; the canonical running-best peg remains unlabelled. This is container area, not the next room's sum of trapped pockets. The near-flank ajar boarded door shows tiny Destiny and repeated pair-testing stands in its dim recess. Keep one neutral Medium rug with two amber border stripes and a broad continuous green O(n) floor route through the open arch to the far indoor hall. Texture review candidate: a bold wood crack below the left selected height-8 bottle and a separate tiled-wall crack at the rear left. Rug and green route remain clear. The reviewed scene-texture painting is selected for this room."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`pantry-run`](../../../../assets/settings/pantry-run/prompt.md) — Pantry / locker wall / shoe-cubby wall
- Anchor beacon: [`long-arms`](../../../../assets/beacons/long-arms/prompt.md) performed by [BRUNO](../../../../memory-language/characters/bruno/bruno.md)
- Prop: [`high-water-peg`](../../../../assets/props/high-water-peg/prompt.md) — best-so-far / running max or min, updated inside the loop
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — warm amber, 2 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_The teaching contract is in the room spec above; this prompt describes the selected scene texture._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Walkable tiled bathhouse locker hall; one straight run of exactly eight equal open pine cubbies recedes door-to-light. One slim upright height bottle per cubby. A floor drain beside the run; an open arch leads to a distinct far indoor hall.

[CAST:BRUNO] Bruno — bald muscular man, full beard, black tee printed "UNO"; the biggest frame; stop-motion puppet chibi proportions.

[BEACON:long-arms performed by BRUNO] Arms at least three times canon length, elbows locked, horizontal at shoulder height, sleeves stretched to match; torso and legs canon; span wider than he is tall. Both flat hands directly touch the height-8 bottles at zero-based indices 1 and 6. The height-1 first bottle and height-3 last bottle remain outside his hands, already discarded. Raised brows, lips pressed, head turned toward one tied-height hand; either can move next.

[MODIFIERS] high-water-peg: one unlabelled walnut peg high in a plain pale-oak wall post's slot beside the run, storing the running best; no numeral, tag, or hand on it.

[DATA] Exactly eight height bottles in one run, in order [1,8,6,2,5,4,8,3], each with one small clear numeral. The selected index-1 and index-6 bottles are equally tall, the tallest. One compact arithmetic tile below their span reads 5×8=40. No ninth bottle or second array.

[ODDITY] One transparent flat-topped rectangular water sheet stands unsupported only between the selected height-8 bottles, reaching their tops. No water outside that span or separate pools in interior dips.

[TEXTURE] A bold shelf crack below the left selected 8 marks the container wall; a separate branching crack cuts the tiled rear-left wall. Keep rug stripes and green route clear.

[TONE] Steady warm doorway daylight across near, middle, and far floor; no glow or extra light source.

[RUG] One small neutral-fill rug underfoot with exactly two amber border stripes, partly under furniture, understated.

[CLIMB] A broad continuous green moss-and-foliage O(n) floor route crosses the near floor, passes the middle run, and continues through the arch into the far walkable indoor hall; no wall climb picture.

[TRAP] One near-flank boarded door ajar; tiny Destiny peeks from behind its leaf. In the dim recess, several two-bottle testing stands recede: the wrong repeated-pair trials. Keep the door peripheral.
```

## Recall probe (§15)
1. **Which room?** a walkable tiled bathhouse locker hall with one eight-bottle cubby run and a far indoor arch
2. **Who is in it, doing what?** Bruno's long arms touch the two height-8 bottles at indices 1 and 6 after the short outer bottles are discarded
3. **What is impossible?** one unsupported rectangular water span stands only between his two selected hands, level with the height-8 bottle tops
4. **What does it mean?** start l and r at the ends, move the shorter wall inward, and retain max(width times min height); here (6-1) times 8 = 40, and an equal-height tie permits either next move

## Encoder notes
The exact Learn input is [1,8,6,2,5,4,8,3], output 40. Eight identical cubbies carry one height bottle each; small numerals on the bottles preserve all values without a large overlay. Indices 0 and 7 sit outside Bruno's hands as discarded shorter sides; the hands rest flat on the two height-8 bottles at indices 1 and 6, so the only water is a width-5 height-8 rectangle. At equal height the next inward move can use either hand. A small separate 5×8=40 arithmetic tile states the result; the canonical running-best peg remains unlabelled. This is container area, not the next room's sum of trapped pockets. The near-flank ajar boarded door shows tiny Destiny and repeated pair-testing stands in its dim recess. Keep one neutral Medium rug with two amber border stripes and a broad continuous green O(n) floor route through the open arch to the far indoor hall. The reviewed scene-texture painting is selected for this room.
