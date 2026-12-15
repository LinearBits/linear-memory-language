# Find duplicate number — memory room

> **Selected scene-texture painting:** [`room-audit-scene-texture-v1.png`](variants/room-audit-scene-texture-v1.png) teaches this room.

> Medium · Arrays / Arrays · pattern: Floyd cycle · O(n)
> Folder: `problems/pantry-run/two-walkers/prep-arrays-find-duplicate-number/` · legacy plate: `memory-scenes/problems/arrays/find-duplicate-number.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given an array nums of n + 1 integers, each in the range 1..n, in which exactly one value repeats (possibly more than twice), return that repeated value without modifying the array.
- **Idea:** Values are jump links; the cycle's entrance is the duplicate.
- **Recipe:** phase1 slow/fast till meet; phase2 reset slow=0, step both by 1
- **Tags:** array · **Shared code:** visited-mark

## The turn (five words)
**ring entrance is the duplicate**

## Room spec (selected scene texture under grammar v2.14)
```json
{
  "id": "prep-arrays-find-duplicate-number",
  "setting": "pantry-run",
  "kit": "two-walkers",
  "settingLine": "Deep walkable boot room with five indexed shoe cubbies across the far wall, one footprint loop in the middle ground, and an amber rug near the entry.",
  "anchor": {
    "owner": null,
    "beacon": "two-walkers",
    "performer": "leo, bruno",
    "action": "Leo and Bruno leave short- and double-spaced prints on one loop; an old shared scuff at 4 marks their first collision, then after Leo resets to 0 their one-step paths converge at entrance 2.",
    "face": "Leo: brows raised, eyes down at his fresh print beside 2, chin tucked, mouth slightly open in quiet recognition, not sadness. Bruno: one boot airborne just behind Leo, arms pumping, eyes on Leo's back, brows level, mouth closed in calm focus, not a scowl."
  },
  "support": [],
  "cast": [
    "leo",
    "bruno",
    "ben"
  ],
  "witness": {
    "human": "ben",
    "doing": "one pace in on the side wall, a stray shoe in his free hand and his pink donut in the other",
    "face": "wide-eyed surprise: brows shot up, round eyes, mouth open, head and chest turned toward Leo's entrance at 2, donut forgotten"
  },
  "null_marker": null,
  "data": "Five far cubbies show values [1,3,4,2,2] above smaller indices [0,1,2,3,4]. Their index jumps are 0->1->3->2->4->2. The first slow/fast collision is at index 4; after resetting slow to 0, equal one-step walks meet at cycle entrance 2, the duplicate value.",
  "modifiers": [],
  "props": [],
  "turn": "ring entrance is the duplicate",
  "oddity": "The third cubby, index 2 with stored value 4, opens two lids from one frame because indices 3 and 4 both point into it; an old 4 footprint mark recedes behind Leo's fresh entrance-2 print.",
  "tone": {
    "register": "quiet suspense",
    "intensity": "medium",
    "light": "Warm practical lamp light falls across the far cubbies and middle footprint loop while the near amber rug and side trap remain quieter.",
    "deepSource": true
  },
  "climb": {
    "complexity": "O(n)"
  },
  "trap": "Store every visited value in a separate seen-set tray; this finds the duplicate but spends O(n) auxiliary space.",
  "probe": {
    "room": "the deep boot room with five indexed cubbies, one looping footprint path, and a near amber rug",
    "who": "Leo notices the entrance-2 print with brows up and lips parted; calm Bruno approaches one stride behind; Ben reacts from the side",
    "impossible": "the index-2 cubby opens two lids, an old shared 4 scuff lies deep on the loop, and both walkers converge at the near 2",
    "means": "treat [1,3,4,2,2] as index links 0->1->3->2->4->2; slow/fast first meet at 4; reset slow to 0 and advance both one link at a time until they meet at cycle entrance 2, the duplicate"
  },
  "notes": "The reviewed scene-texture painting is selected for this room. Floyd's two walkers anchor the array-as-index-links cycle: Leo slow, Bruno fast, both on one dust-grey loop with Bruno's past prints at twice Leo's spacing and no arrows. With the designated Go initialization, phase-one pairs are (1,3),(3,4),(2,4),(4,4); phase two after reset gives (0,4),(1,2),(3,4),(2,2). The old 4 marker and current 2 marker stage those two moments in depth without duplicating characters. The five input values and five smaller index plaques stay in order. Leo's recognition is not dejection; Bruno is focused rather than angry; Ben carries the surprised reaction; Destiny's sly face stays tiny behind the sole human-height boarded side door. A dim visited-value tray cues the one seen-set wrong turn. A jagged floorboard crack beside the current entrance tile 2 and a worn cream knee bandage on Leo are visible but leave prints and numerals clear. Medium amber rug with two cream stripes, unlettered O(n) stairs pictured on an interior wall of the 3D room, and foreground-to-far-cubby depth. O(n) time, O(1) auxiliary space."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`pantry-run`](../../../../assets/settings/pantry-run/prompt.md) — Pantry / locker wall / shoe-cubby wall
- Anchor beacon: [`two-walkers`](../../../../assets/beacons/two-walkers/prompt.md) performed by [LEO](../../../../memory-language/characters/leo/leo.md) + [BRUNO](../../../../memory-language/characters/bruno/bruno.md)
- Witness: [BEN](../../../../memory-language/characters/ben/ben.md)
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — warm amber, 2 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — selected scene

Review image: `variants/room-audit-scene-texture-v1.png`. The legacy hero plate remains a reference until a separate release decision.

```
[STYLE] Cinematic rounded 3D character scene, eye-level 16:9 camera from the doorway, deep focus from near rug to far cubbies. One human-scale boot room with a walkable route; no caption, diagram, equation, arrows, or readable words other than example numerals and canonical costume text.

[SETTING] Five far shoe cubbies show the complete array, a single dust-grey footprint loop occupies the middle floor, and a short tail begins near the foreground. Receding side shelves and a distinct far wall preserve depth.

[CAST:LEO] Leo is the small boy with huge round glasses, olive jacket, and oversized boots. He is stopped on the loop at the near entrance 2, chin tucked, brows clearly up, eyes down at the fresh print, mouth slightly open in quiet recognition; no sad frown.

[CAST:BRUNO] Bruno is the bald muscular bearded man in the black UNO shirt. He follows on the same footprint line one long stride behind Leo, leading boot in the air, arms pumping, eyes on Leo's back, brows level, mouth closed in calm focus; no threatening scowl.

[BEACON:two-walkers] Exactly two walkers share one looping path. The old slow trail has one short print interval; the old fast trail has one print for every two slow intervals, same size and matte dust-grey material. Their past prints meet at 4; after the reset, their current one-step paths converge at 2. No colored arrows or third footprint trail.

[WITNESS:BEN] Ben stands at the near side wall with his pink donut and a loose shoe, facing Leo. His brows shoot up, eyes round, mouth open, weight back: surprised recognition, not another walker.

[DATA] The far cubby upper plaques read values 1, 3, 4, 2, 2 left to right. Smaller lower plaques read indices 0, 1, 2, 3, 4. Keep both complete rows visible and legible. The link route is 0 to 1 to 3 to 2 to 4 to 2. A near start tile reads 0, an old deeper shared print sits by tile 4, and Leo and Bruno approach a current entrance tile 2.

[ODDITY] The THIRD cubby is index 2 and stores value 4; two little lids open from its single frame because indices 3 and 4 both feed it. The old collision at 4 lies behind the current entrance at 2 along the room's depth.

[TONE] Warm practical lamp light keeps the indexed row, two walkers, and number-2 entrance clear. The side trap remains dim, the room walkable, and all meaning-bearing forms sharp.

[RUG] Medium amber rug near the doorway with exactly two cream border stripes, in neutral fill and underfoot.

[CLIMB] Modest unlit framed picture on the right side wall of one straight ascent of evenly spaced garden stairs, without any arrow, equation, or O(n) text.

[TRAP] Exactly one human-height boarded side door near the left entry, ajar. Tiny Destiny peeks slyly and patiently from behind the leaf, only face, one shoulder and one hand visible. A dim tray of many visited-value tokens in the recess suggests a separate seen set; keep it peripheral.

[NEGATIVE] No second boarded door, floor hatch, colored arrows, duplicated people, angry Bruno, sad Leo, missing value plaque, literal runtime text, or glowing data.

[TEXTURE] A jagged crack in one floorboard beside the current entrance tile 2; a worn cream bandage wraps Leo's bent knee above his boot. Keep the tile, footprints, rug stripes, and wall-hung stair picture clear within the 3D room.
```

## Recall probe (§15)
1. **Which room?** The deep boot room with five indexed shoe cubbies and one looping footprint path.
2. **Who is in it, doing what?** Leo notices the print at 2 with lifted brows and slightly open mouth; calm Bruno approaches just behind, while Ben reacts at the side.
3. **What is impossible?** An old meeting print remains at 4, a new meeting forms at 2, and the index-2 cubby opens two lids for its incoming links.
4. **What does it mean?** Follow array values as index links: 0 to 1 to 3 to 2 to 4 to 2. Slow and fast first meet at 4; reset slow to 0, step both once per turn, then meet at entrance 2. Return duplicate 2.

## Encoder notes
The two-walkers beacon carries Floyd's cycle method; the old double-spaced prints cue the fast phase and the two numbered meeting positions distinguish collision from entrance. The complete cubby row and index plaques preserve the example. Leo keeps quiet recognition, Bruno calm focus, Ben surprise, and tiny Destiny a sly patient peek. The only wrong turn is the extra-space seen set behind one boarded door. The unlettered O(n) stair picture, amber two-stripe rug, and near-to-far boot-room route are local review cues; the algorithm uses O(n) time and O(1) auxiliary space.
