# Find duplicate and missing — memory room

> **Selected scene-texture painting:** [`room-audit-scene-texture-v1.png`](variants/room-audit-scene-texture-v1.png) teaches this room.

> Medium · Arrays / Arrays · pattern: XOR + math · O(n)
> Folder: `problems/pantry-run/byte-switches/prep-arrays-find-duplicate-and-missing/` · legacy plate: `memory-scenes/problems/arrays/find-duplicate-and-missing.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given an array nums of n integers whose values should be exactly 1..n, where one value appears twice and one value is missing, return [duplicate, missing].
- **Idea:** XOR all numbers and 1..n leaves dup^missing; a set bit splits them into two buckets.
- **Recipe:** xor 1..n and arr; rightBit=x&-x; xor each bucket; scan arr: the bucket value found there is the duplicate
- **Equation:** rightBit = x & -x
- **Tags:** array, math · **Shared code:** hashmap-count, xor-fold

## The turn (five words)
**one set bit splits pairs**

## Room spec (selected scene texture under grammar v2.14)
```json
{
  "id": "prep-arrays-find-duplicate-and-missing",
  "setting": "pantry-run",
  "kit": "byte-switches",
  "settingLine": "Deep galley pantry with a low worktable on the walkable route, far shelves, and eight toggle levers on a pale birch right-wall board.",
  "anchor": {
    "owner": null,
    "beacon": "byte-switches",
    "performer": "dex",
    "action": "Dex flips one plain bit lever; a two-channel gate separates the unmatched 3 and 2 after equal expected and actual values cancel.",
    "face": "working focus: one finger on a lever, arm along the row, head still, eyes on that lever, brows level, lips pressed; other hand free."
  },
  "support": [],
  "cast": [
    "dex"
  ],
  "witness": null,
  "null_marker": null,
  "data": "Back expected cubbies read [1,2,3,4], with no jar in the 3 cubby. Front actual jars read [1,2,2,4], both 2 jars visible. The left candidate bowl holds 3; the right holds 2. Scanning the actual jars confirms [duplicate, missing] = [2,3].",
  "modifiers": [
    {
      "name": "partitioning",
      "where": "a hinged two-channel gate beneath the two rows; the lowest set bit routes odd-tagged 1 and 3 toward one side and even-tagged 2 and 4 toward the other, leaving candidate 3 and candidate 2"
    }
  ],
  "props": [],
  "turn": "one set bit splits pairs",
  "oddity": "The plain lever rocks the table gate; matched 1, one 2, and 4 cancel across the rows while a wooden 3 and glass 2 remain in opposite bowls.",
  "tone": {
    "register": "steady craft",
    "intensity": "focused",
    "light": "Warm practical pantry light reaches the worktable from above and deeper in the room; all eight switches remain unlit.",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(n)"
  },
  "trap": "Build a second n-slot counting tray to find the duplicate and missing value; it spends O(n) auxiliary space instead of O(1).",
  "probe": {
    "room": "the deep galley pantry with two four-position number rows and eight plain toggles on the wall",
    "who": "Dex, the wild-haired wizard, holds one unlit lever with his eyes on it",
    "impossible": "one lever rocks a two-channel gate and leaves 3 and 2 in opposite bowls beneath matching expected and actual rows",
    "means": "XOR [1,2,3,4] with [1,2,2,4] to get 2^3; its lowest set bit splits odd and even numbers, leaving candidate 3 in the odd bucket and 2 in the even bucket; scan the actual array to confirm 2 occurs twice and return [2,3]"
  },
  "notes": "The source example is [1,2,2,4] -> [2,3]. XOR of expected and actual is 2^3=1; rightBit=1. Odd expected 1,3 versus actual 1 leaves 3; even expected 2,4 versus actual 2,2,4 leaves 2. The reference solution scans the actual array to identify 2 as duplicate. Byte switches anchor bit manipulation: exactly eight plain levers, no lamps or glow. Two row tracks preserve the full input and expected set; the gate and bowls cue bucketing and cancellation without replacing the final scan. A small dark recessed pit with a visible rim sits only in the known empty expected 3 cubby, and a jagged chip cracks the table face below the adjacent actual 2 jars. Warm practical light, amber two-stripe rug, modest unlettered O(n) stair picture on an interior wall of the 3D room, foreground-to-far-shelves depth. Destiny peeks behind the ajar boarded side door; an n-slot counting tray sits in its dark recess. O(n) time, O(1) auxiliary space. The reviewed scene-texture painting is selected for this room."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`pantry-run`](../../../../assets/settings/pantry-run/prompt.md) — Pantry / locker wall / shoe-cubby wall
- Anchor beacon: [`byte-switches`](../../../../assets/beacons/byte-switches/prompt.md) performed by [DEX](../../../../memory-language/characters/dex/dex.md)
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — warm amber, 2 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — selected scene

Review image: `variants/room-audit-scene-texture-v1.png`. The legacy hero plate remains a reference until a separate release decision.

```
[STYLE] Cinematic rounded 3D character scene, eye-level 16:9 camera from the doorway, deep focus from foreground rug to far shelves. One walkable galley pantry with realistic human scale. No captions, signage, equations, arrows, or readable words; only the example numerals may appear on physical props.

[SETTING] A low wooden worktable occupies the middle ground; pantry shelves recede to a distinct far plane. The entrance-side floor stays walkable. Exactly eight toggle levers form one shoulder-height row on a plain pale birch board on the right wall.

[CAST:DEX] Dex, the wild-purple-haired boy wizard in his rune-covered coat, stretches one arm along the lever board. One index finger touches one switch; his head is still, eyes on that switch, brows level, lips pressed, other hand free.

[BEACON:byte-switches] Eight identical hand-sized black mechanical toggles in one horizontal row, some up and some down. The touched lever is mid-throw. The lever positions alone show the bits: no glow, lamps, labels, wires, or hierarchy.

[DATA] On the back of the table, four expected cubby plaques read 1, 2, 3, 4 in that order; the 3 cubby has no jar. In front, exactly four actual glass jars read 1, 2, 2, 4 in that order. Both actual 2 jars are present. Keep all eight numerals clear and small enough to fit the room naturally.

[MODIFIER:partitioning] A hinged two-channel gate under the table is caught moving. Tiny raised bit-dots on expected 1 and 3 and actual 1 distinguish the low-bit-set group; the other row tags have no dot. Equal values align across the rows for XOR cancellation. The gate leaves a wooden 3 candidate in the odd-side bowl and a glass 2 candidate in the even-side bowl.

[ODDITY] One plain lever rocks the gate and exposes the two unmatched candidates beneath the full input and expected rows. The repeated 2 and empty expected 3 cubby make the final check inferable.

[TONE] Steady craft, focused: warm practical light from above and deeper in the pantry. The numerals, candidate bowls, gate, and switch positions stay sharp. No switch emits light.

[RUG] Medium amber woven rug in the foreground with two cream border stripes, understated and partly under the table.

[CLIMB] Small unlit framed wall picture at the left side, showing one straight ascent of evenly spaced garden stairs. It has no words or complexity notation and is not a window.

[TRAP] At the near left flanking wall, a human-height boarded door is ajar; five rough horizontal planks and one diagonal plank mark the leaf. Tiny russet horned Destiny peeks from behind it. A dim n-slot counting tray sits inside the dark recess as the tempting extra-space method. Keep the doorway peripheral.

[NEGATIVE] No luminous switch, light beam, floor-line partition, extra numbered input jar, seven or nine levers, floor hatch, diagram, or text overlay.

[TEXTURE] A small black recessed pit with a visible wooden rim lies only in the known empty expected 3 cubby; a jagged chip cracks the table front below the two actual 2 jars. The stair picture stays on an interior wall of this 3D room.
```

## Recall probe (§15)
1. **Which room?** The deep galley pantry with two four-position rows and eight plain toggle levers.
2. **Who is in it, doing what?** Dex focuses on one unlit lever while a hinged table gate moves.
3. **What is impossible?** The lever exposes candidate 3 and candidate 2 in opposite bowls beneath the exact expected and actual rows.
4. **What does it mean?** XOR the expected 1..4 with actual [1,2,2,4]; the lowest set bit is 1. Odd values leave 3, even values leave 2. Scan the actual array: 2 occurs twice, so return [2,3].

## Encoder notes
Byte switches anchor the bit action. The bit dots and two-channel gate cue the lowest-set-bit partition; the intact rows preserve the exact input and expected set. The visual candidates are not yet labeled duplicate or missing: the final scan establishes which is present. The counting tray behind Destiny is the single extra-space wrong turn. The wall picture is an unlettered legacy O(n) cue on an interior wall; the room uses O(n) time and O(1) auxiliary space. The near rug, middle table, and far shelves preserve depth. The reviewed scene-texture painting is selected for this room.
