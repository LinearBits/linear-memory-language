# Trap rain water — memory room

> **Selected scene-texture painting:** [`room-audit-scene-texture-v1.png`](variants/room-audit-scene-texture-v1.png) teaches this room.

> Hard · Arrays / Arrays · pattern: Two pointers · O(n)
> Folder: `problems/pantry-run/long-arms/prep-arrays-trap-rain-water/` · legacy plate: `memory-scenes/problems/arrays/trap-rain-water.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given an array height of non-negative integers describing an elevation map in which every bar has width 1, return the total units of rain water trapped between the bars after it rains.
- **Idea:** Two walls close in; the shorter wall decides trapped water.
- **Recipe:** move shorter side; add sideMax-height
- **Tags:** array · **Shared code:** guard-empty, dequeue, enqueue, running-best, window-slide, binary-search-init, two-pointer-move, mono-stack

## The turn (five words)
**lower side-max decides the water**

## Room spec (selected scene texture)
```json
{
  "id": "prep-arrays-trap-rain-water",
  "setting": "pantry-run",
  "kit": "long-arms",
  "settingLine": "Walkable stone cistern pantry: exactly six equal open pine cubbies in one straight run, one numbered height marker per slot (zero is floor-level), a floor gutter, one skylight, and an open arch to a distinct far indoor hall.",
  "anchor": {
    "owner": null,
    "beacon": "long-arms",
    "performer": "leo",
    "action": "Leo stands on a dry raised aisle behind the six-slot run. His continuous long arms stay horizontal at shoulder height, with flat hands on the equal-height rims of the end cubbies containing the left height-4 marker at index 0 and right height-5 marker at index 5. The lower left side maximum 4 sets the waterline for four interior pockets: 2,4,1,2 units, totaling 9.",
    "face": "brows raised, lips pressed, head and eyes turned to the lower left height-4 hand while the right hand stays anchored; weight square on dry tile"
  },
  "support": [],
  "cast": [
    "leo",
    "ness"
  ],
  "witness": {
    "human": "ness",
    "doing": "one pace in on a dry side tile, a bottle stopper in her fingers, body turned to the four interior rainwater pockets",
    "face": "doubting lean: chin tucked, one eye slitted, cheek up, mouth pulled to one side, head turned to the indoor rain, weight on far hip"
  },
  "null_marker": null,
  "data": "Learn Example 1 has exactly six heights [4,2,0,3,2,5], one small numeral on each of six equal slot plinths; the height-0 slot has no upright bar. The left height-4 and right height-5 boundary markers make leftMax=4 and rightMax=5; the lower maximum sets a common waterline at height 4. Only the four interior pockets contain 2,4,1,2 units, so a compact separate tile reads 2+4+1+2=9. The right height-5 marker rises above the waterline.",
  "modifiers": [
    {
      "name": "running total or prefix accumulation",
      "where": "one small graduated vessel on dry tile beside Ness, filled to the total 9; it remains separate from the four pockets and never sits in the run"
    }
  ],
  "props": [],
  "turn": "lower side-max decides the water",
  "oddity": "rain falls only over the four interior slots; four transparent water pockets fill the gaps above their bars to a common height-4 waterline, leaving the right height-5 boundary marker visibly taller, while Leo's dry aisle stays separate behind the run",
  "tone": {
    "register": "quiet suspense",
    "intensity": "subtle",
    "light": "one pale shaft from the skylight over the midground run, long shadows, a dry open arch to the far indoor hall, rain-hiss stillness; no second primary light",
    "deepSource": true
  },
  "climb": {
    "complexity": "O(n)"
  },
  "trap": "one near-flank boarded door stands ajar with tiny Destiny behind its leaf; its dim recess holds several small bar stands, each with two rulers searching left and right for a tallest neighbour: the wrong quadratic rescan",
  "probe": {
    "room": "a walkable stone cistern pantry with six height slots, a dry aisle, and a far indoor arch",
    "who": "Leo's horizontal long arms touch the two end-cubby rims around boundary heights 4 and 5 while Ness watches from dry tile",
    "impossible": "rain falls only over the four interior slots, whose separate pockets stop at the lower height-4 boundary without wetting Leo",
    "means": "track leftMax and rightMax, process the side with the lower max, add max minus current height at each interior bar, and sum 2+4+1+2=9"
  },
  "notes": "The selected scene-texture painting depicts Learn Example 1 [4,2,0,3,2,5] = 9. Exactly six small numbered slots carry the input; zero is a flat marker, not an extra bottle. Leo's hands lie flat on equal-height end-cubby rims so his long arms remain horizontal despite different boundary bar heights. The endpoint heights 4 and 5 physically show leftMax and rightMax, so remove the two high-water-pegs that contradicted the prop's one-per-room rule. Water sits in four separate interior pockets of 2,4,1,2 units at a common level 4, and a small separate arithmetic tile plus one graduated vessel give the total 9. Leo stands on a dry aisle behind the run, with the water on the foreground side; Ness watches from dry side tile. A neutral Hard rug has exactly three dark-red border stripes. A continuous green O(n) moss floor route reaches the far indoor hall through an open arch. One near-flank boarded door hides Destiny and repeated per-bar two-direction scans. Texture review candidate: a bold stone-wall crack above the interior pockets and a separate wood splinter below flat zero plinth; all heights and pocket water remain clear. The reviewed scene-texture painting is selected for this room."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`pantry-run`](../../../../assets/settings/pantry-run/prompt.md) — Pantry / locker wall / shoe-cubby wall
- Anchor beacon: [`long-arms`](../../../../assets/beacons/long-arms/prompt.md) performed by [LEO](../../../../memory-language/characters/leo/leo.md)
- Witness: [NESS](../../../../memory-language/characters/ness/ness.md)
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — neutral fill, 3 dark-red border stripes
- Runtime route: continuous green moss on the floor, O(n)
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

[SETTING] Walkable stone cistern pantry: one straight run of exactly six equal open pine cubbies in the midground, a foreground floor gutter, a dry raised aisle behind the run, one skylight, and an open arch to a distinct far indoor hall.

[CAST:LEO] Leo — eight-year-old boy, huge round glasses, olive jacket, oversized boots; small frame; stop-motion puppet chibi proportions.

[BEACON:long-arms performed by LEO] Only Leo has stretched arms: at least three times canon length, continuous olive sleeves from both shoulders, elbows locked, horizontal at shoulder height, span wider than he is tall. One flat hand rests on each equal-height end-cubby rim; the left cubby holds height 4 and the right holds height 5. Leo stands dry behind the run, brows raised, lips pressed, head turned to the lower left height-4 side. His torso and boots remain outside the water.

[WITNESS:NESS] Ness — teen detective, long dark curls, black jacket, gold badge; lean chibi frame, normal arms. On dry side tile, cork stopper in hand, she leans skeptically toward the four rainwater pockets, chin tucked and one eye narrowed.

[MODIFIERS] One small graduated vessel on dry tile beside Ness, filled to total 9, separate from the pockets. No high-water pegs; the end heights themselves show leftMax 4 and rightMax 5.

[DATA] Exactly six equal slots, in order [4,2,0,3,2,5], with one small legible numeral on each plinth. The 0 slot has a flat base marker, no upright bar. Left height 4 sets the waterline; right height 5 rises visibly above it. Four interior water pockets hold 2,4,1,2 units. One compact arithmetic tile below the run reads 2+4+1+2=9. No fifth or seventh slot.

[ODDITY] Indoor rain falls only over the four interior slots. Four clear water pockets rise to the same height-4 line, while Leo and his dry aisle behind the run remain visibly dry; no water sheet across his body.

[TEXTURE] A bold dark stone crack forks above the interior water pockets; a separate wood splinter cuts the plinth front just below flat zero. Keep 0, equation, and pocket water clear.

[TONE] Quiet suspense, subtle: one pale skylight shaft over the run, long shadows, dry far hall in soft falloff. Only Ness reacts; Leo keeps his focused working face.

[RUG] One small neutral-fill rug with exactly three dark-red border stripes, underfoot, partly under furniture, understated.

[CLIMB] A broad continuous green moss-and-foliage O(n) floor route crosses the near floor beside the gutter, passes the run, and continues through the arch into the far walkable indoor hall; no wall climb picture.

[TRAP] One near-flank boarded door ajar; tiny Destiny peeks behind its leaf. Dim recess: repeated small bar stands, each searched left and right with two rulers, the wrong quadratic rescan. Keep peripheral.
```

## Recall probe (§15)
1. **Which room?** a walkable stone cistern pantry with six height slots, a dry aisle, and a far indoor arch
2. **Who is in it, doing what?** Leo's horizontal long arms touch the two end-cubby rims around boundary heights 4 and 5 while Ness watches from dry tile
3. **What is impossible?** rain falls only over the four interior slots, whose separate pockets stop at the lower height-4 boundary without wetting Leo
4. **What does it mean?** track leftMax and rightMax, process the side with the lower max, add max minus current height at each interior bar, and sum 2+4+1+2=9

## Encoder notes
The selected scene-texture painting depicts Learn Example 1 [4,2,0,3,2,5] = 9. Exactly six small numbered slots carry the input; zero is a flat marker, not an extra bottle. Leo's hands lie flat on equal-height end-cubby rims so his long arms remain horizontal despite different boundary bar heights. The endpoint heights 4 and 5 physically show leftMax and rightMax, so remove the two high-water-pegs that contradicted the prop's one-per-room rule. Water sits in four separate interior pockets of 2,4,1,2 units at a common level 4, and a small separate arithmetic tile plus one graduated vessel give the total 9. Leo stands on a dry aisle behind the run, with the water on the foreground side; Ness watches from dry side tile. A neutral Hard rug has exactly three dark-red border stripes. A continuous green O(n) moss floor route reaches the far indoor hall through an open arch. One near-flank boarded door hides Destiny and repeated per-bar two-direction scans. The reviewed scene-texture painting is selected for this room.
