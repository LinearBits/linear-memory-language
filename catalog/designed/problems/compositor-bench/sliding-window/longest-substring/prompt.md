# Longest substring w/o repeat — memory room

> **Selected scene-texture painting:** [`room-audit-scene-texture-v1.png`](variants/room-audit-scene-texture-v1.png) teaches this room.

> Medium · Arrays / Sliding window · pattern: Variable-size sliding window · O(n)
> Folder: `problems/compositor-bench/sliding-window/longest-substring/` · legacy plate: `memory-scenes/problems/sliding-window/longest-substring.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given a string s, return the length of the longest substring of s (a contiguous run of characters) that contains no repeated character.
- **Idea:** Grow a window one character at a time; when a character repeats inside it, jump the left edge just past its last occurrence and keep the longest unique span.
- **Recipe:** expand right; move left past repeated characters; update last-seen positions; track the longest window
- **Tags:** array, sliding-window · **Shared code:** dequeue, running-best, window-slide, visited-mark

## The turn (five words)
**left jumps past the repeat**

## Room spec (reviewed legacy wall-runtime variant under grammar v2.14)
```json
{
  "id": "longest-substring",
  "setting": "compositor-bench",
  "kit": "sliding-window",
  "settingLine": "Compositor's bench on one side of a traversable near-to-far aisle, with one long tile rail, deep far shelves, and a wall key cabinet within reach.",
  "anchor": {
    "owner": null,
    "beacon": "sliding-window",
    "performer": "leo",
    "action": "Leo holds a frame around bca after the repeated fourth-letter a moved its left edge beyond the first a; Buffer sets the fifth letter b beside it.",
    "face": "Caught thinking: brows up, mouth flattened, head and shoulders tipped toward the jumped upright, weight rocked back, both hands still flat on the uprights"
  },
  "support": [
    {
      "owner": "buffer",
      "beacon": null,
      "performer": null,
      "doing": "touching the fifth tile b immediately beyond the frame's leading edge, with cbb still ahead on the same rail",
      "face": "Unbothered serenity: half-lidded, tiny smile, deliberate hands setting the tile perfectly straight"
    }
  ],
  "cast": [
    "leo"
  ],
  "witness": null,
  "null_marker": null,
  "data": "All eight letters of abcabcbb remain visible in one modest row. The frame encloses the second through fourth letters bca after the first a is excluded; the fifth b is next. The longest unique span has length 3.",
  "modifiers": [
    {
      "name": "duplicate detection",
      "where": "the fifth b under Buffer's hand matches the b inside the frame; the earlier repeated a remains outside its left edge"
    },
    {
      "name": "visited or seen",
      "where": "the a, b, and c hooks each carry one last-seen pouch; after the fourth a, their zero-based last positions are 3, 1, and 2 respectively, and an occurrence before the current left edge cannot rewind it"
    }
  ],
  "props": [
    {
      "id": "map-bare-tag-vs-keyed-tag",
      "where": "MAP: the hung a tag has exactly 3 pebbles, b has exactly 1, and c has exactly 2 in small separate pouches on cords, recording zero-based last-seen positions after processing the fourth a; the fifth b is still unprocessed"
    },
    {
      "id": "high-water-peg",
      "where": "a sliding peg at 3 on the bench's wall post for the longest span so far, no hand on it"
    }
  ],
  "turn": "left jumps past the repeat",
  "oddity": "The frame's left upright sprang past the first a on its own and a tiny pawl caught in the one-way notches behind it, barring a backward move.",
  "tone": {
    "register": "quiet suspense",
    "intensity": "medium",
    "light": "one pool of bench-lamp light over the rail and cabinet, the rest of the bench dim, dust still",
    "deepSource": true
  },
  "climb": {
    "complexity": "O(n)"
  },
  "trap": "test every substring with a fresh set: the quadratic start-at-each-index loop",
  "probe": {
    "room": "the tile bench with the key cabinet above it",
    "who": "Leo holds a glassless frame over exactly b,c,a, the second through fourth tiles, while Buffer touches the unprocessed fifth b",
    "impossible": "the frame left upright sprang past the first a on its own and its tiny one-way pawl latched behind it",
    "means": "expand right; on a repeat inside the window set left to max(left, lastSeen[character] + 1), update lastSeen, and keep the longest unique length, here 3"
  },
  "notes": "Rules fired: sliding-window (variable window) and Buffer (string owner); the cabinet stores each letter last-seen zero-based position. At this freeze after the fourth a, the visible pouches encode a=3, b=1, c=2, and Buffer touches the unprocessed fifth b. The rail shows the complete literal abcabcbb in one modest row with current unique bca inside the frame and first a behind it. On a repeat, left = max(left, lastSeen[ch] + 1), then lastSeen[ch] updates; the pawl on the frame makes that no-backward rule physical. The wall peg marks best length 3. Preserve traversable foreground, middle, and far depth. The reviewed legacy O(n) wall picture has three tiny painted minions walking uphill inside it in place of environmental danger; the room itself remains 3D. The near flanking trap recess holds small successive restart rows with fresh empty pouches; Destiny peeks behind the ajar boarded leaf. Leo takes the direct-contact reaction; Buffer stays serene. Keep the cabinet and peg together as a quiet wall station and the climb/trap peripheral. Two subordinate textures mark the old left boundary: a short chipped split in the bench apron below the first excluded a, and a tiny frayed cut in the plain rug field. The reviewed scene-texture painting is selected for this room."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`compositor-bench`](../../../../assets/settings/compositor-bench/prompt.md) — Compositor's bench
- Anchor beacon: [`sliding-window`](../../../../assets/beacons/sliding-window/prompt.md) performed by [LEO](../../../../memory-language/characters/leo/leo.md)
- Support owner: [BUFFER](../../../../memory-language/characters/buffer/buffer.md)
- Prop: [`map-bare-tag-vs-keyed-tag`](../../../../assets/props/map-bare-tag-vs-keyed-tag/prompt.md) — set vs map vs counter — which structure to declare
- Prop: [`high-water-peg`](../../../../assets/props/high-water-peg/prompt.md) — best-so-far / running max or min, updated inside the loop
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — neutral, 2 stripes for Medium
- Reviewed legacy wall-runtime climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n), three tiny painted climbers
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_Review draft; verify the current grammar budget and image before publication._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9; traversable foreground, middle ground, and far-room depth. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Compositor's bench on one side of a clear near-to-far aisle, one tile rail along its top, deep far shelves, and a small keyed cabinet on the wall within reach.

[CAST:LEO] Leo — eight-year-old boy, huge round glasses, olive jacket, oversized boots; small frame; stop-motion puppet chibi proportions.

[BEACON:sliding-window performed by LEO] A glassless rectangular wooden frame around exactly b,c,a, the second through fourth tiles; one hand flat on each upright. The first a is outside its left edge. Caught thinking: brows up, mouth flat, body leaning toward the shifted left upright.

[OWNER:BUFFER] Buffer — green tortoise, round glasses, grey cap reading "BUFFERING…", patterned shell, deliberate hands; stop-motion puppet chibi proportions. — touching the fifth b immediately to the right of the frame, with c,b,b still farther along the same rail; serene half-lidded focus.

[MODIFIERS] Duplicate detection: fifth b matches b inside the frame; the older a remains outside. Seen MAP: under wall tags a,b,c, count exactly 3,1,2 separate pebbles respectively for their zero-based last positions after the fourth a. The fifth b is not yet stored. Best: separate wall peg at 3; no hand on it.

[DATA] One modest, fully legible row of exactly eight literal lowercase tiles a,b,c,a,b,c,b,b; frame on the second through fourth tiles b,c,a; fifth b under Buffer's hand before placement; best unique length 3.

[ODDITY] The left upright sprang past the first a by itself; its tiny pawl caught in one-way notches behind it, so an older duplicate can never drag left backward.

[TONE] quiet suspense, medium: one pool of bench-lamp light over the rail and cabinet, the rest of the bench dim, dust still. The single primary source sits deep in the room, not at the door (deep-source exception, named).

[RUG] Neutral undyed rug with two countable border stripes for Medium, underfoot and understated.

[CLIMB] On a side wall, one modest unlit framed picture of straight diagonal garden steps for verified O(n) time; three tiny painted minions walk uphill inside it; no text.

[TRAP] Entry flank: ajar boarded leaf; Destiny behind it; dim successive start-at-each-index tile rows each begin beside a fresh empty pouch, showing repeated substring tests.

[TEXTURE] Short chipped split in the bench apron below the first excluded a, near the jumped left boundary; tiny frayed cut in the plain rug field, clear of both Medium stripes. The wall picture is inside this 3D room.
```

## Recall probe (§15)
1. **Which room?** the tile bench with the key cabinet above it
2. **Who is in it, doing what?** Leo holds the frame over exactly b,c,a while Buffer touches the unprocessed fifth b
3. **What is impossible?** the left upright sprang past the first a and its tiny pawl latched against moving backward
4. **What does it mean?** expand right; on a repeat inside the window set left to max(left, lastSeen[character] + 1), update lastSeen, and track the longest unique length, here 3

## Encoder notes
The complete example remains visible while the room freezes immediately after the first repeat-driven jump. Buffer touches the actual fifth character b without placing it. The MAP pouches encode last-seen positions a=3, b=1, c=2, while the one-way pawl on Leo's frame visualizes `left = max(left, lastSeen[ch] + 1)`. The best peg marks 3. The O(n) picture is on an interior wall of the 3D room; the dim trap recess stages fresh substring restarts. Keep the room traversable from the foreground through the middle ground to its far wall. Leo takes the direct-contact reaction; Buffer stays serene. The reviewed scene-texture painting is selected for this room.
