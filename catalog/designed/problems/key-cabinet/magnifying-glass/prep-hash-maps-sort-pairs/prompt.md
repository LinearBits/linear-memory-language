# Sort pairs — memory room

> Medium · Hash Maps / Hash maps · pattern: Hash map chain reconstruction · O(n)
> Folder: `problems/key-cabinet/magnifying-glass/prep-hash-maps-sort-pairs/` · legacy plate: `memory-scenes/problems/hash-maps/sort-pairs.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given a map of origin → destination pairs that together form a single chain (no branches or cycles), return the pairs as "origin-destination" strings in the order the chain is traveled, starting from the origin that is never a destination.
- **Idea:** key->next chain; the head is the key that is never a value.
- **Recipe:** find start not in dest; walk the map building 'a-b'
- **Tags:** hash-map · **Shared code:** —

## The turn (five words)
**Head is never anyone's value**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "prep-hash-maps-sort-pairs",
  "setting": "key-cabinet",
  "kit": "magnifying-glass",
  "settingLine": "Cloakroom entry hall: a pegboard of numbered tags with pouches, one hook bare, a low output bench beneath the board.",
  "anchor": {
    "owner": null,
    "beacon": "magnifying-glass",
    "performer": "prof-quest",
    "action": "Quest finds a as the sole source absent from destination set {d,b,c}, then follows a→b→c→d and writes three route pairs.",
    "face": "Flustered scramble: knees bent, arms juggling lens and brush, mouth open, eyes and goggles turned to the chain swinging against the glass."
  },
  "support": [],
  "cast": [
    "prof-quest"
  ],
  "witness": null,
  "null_marker": null,
  "data": "Input pairs in unordered list (c,d),(a,b),(b,c). Destination set {d,b,c} excludes head a; following the next-pointer map yields output a-b,b-c,c-d.",
  "modifiers": [],
  "props": [
    {
      "id": "map-bare-tag-vs-keyed-tag",
      "where": "MAP: numbered tag with a pouch beneath whose pebble count is the next key"
    },
    {
      "id": "bare-hook",
      "where": "the hook for 4 bare — the tail's lookup misses, the walk ends"
    },
    {
      "id": "output-bench",
      "where": "a low bench under the board holding the route's linked pairs in order"
    }
  ],
  "turn": "Head is never anyone's value",
  "oddity": "Letter tags a,b,c,d clip into one chain from the unpointed-to head a, with d at the tail and no extra link.",
  "tone": {
    "register": "quiet suspense",
    "intensity": "medium",
    "light": "One pool of lamplight on the pegboard, long shadows down the cloakroom, still air.",
    "deepSource": true
  },
  "climb": {
    "complexity": "O(n)"
  },
  "trap": "Scan the pair list for each successor — an n-squared walk without the map.",
  "probe": {
    "room": "the cloakroom hall with numbered tags and one bare hook",
    "who": "a white-haired explorer with a lens on hook 1",
    "impossible": "tags clipping themselves into a chain hanging from hook 1",
    "means": "head = the key that is no value; follow map[cur] until it misses"
  },
  "notes": "A next-pointer map walked from the key that is never a value: no owner or technique beacon fires → structure-star magnifying-glass on the key cabinet, MAP variant (the 'never a value' head frozen under the lens; the dest set rides as the pouches no one holds — one cabinet kind per room). Bare hook = the tail's missing entry. Quest cast by personality (his second of six magnifying rooms in the batch — within the spread law; Bruno neighbour). Direct contact (the chain swings against the glass): Quest takes the reaction, solo cast. Quiet suspense, medium, one pool (deep-source named). The chain is the room's one impossibility (a map behaving as a list), not a chain-workshop cue. Element count 5. Worked-example audit: Exact Learn letter-pair input (c,d),(a,b),(b,c) replaces the unrelated numbered 1→2→3→4 scene. The reconstructed route is a-b,b-c,c-d."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`key-cabinet`](../../../../assets/settings/key-cabinet/prompt.md) — Entry-hall key cabinet
- Anchor beacon: [`magnifying-glass`](../../../../assets/beacons/magnifying-glass/prompt.md) performed by [PROF. QUEST](../../../../memory-language/characters/prof-quest/prof-quest.md)
- Prop: [`map-bare-tag-vs-keyed-tag`](../../../../assets/props/map-bare-tag-vs-keyed-tag/prompt.md) — set vs map vs counter — which structure to declare
- Prop: [`bare-hook`](../../../../assets/props/bare-hook/prompt.md) — a map miss / a failed membership test
- Prop: [`output-bench`](../../../../assets/props/output-bench/prompt.md) — a result collection built up, vs in-place editing
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — warm amber, 2 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_312 words after the style block, budget 340 · faces compressed to their tell. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Cloakroom entry hall: a pegboard of numbered tags with pouches, one hook bare, a low output bench beneath the board.

[CAST:PROF. QUEST] Prof. Quest — white-haired explorer, goggles on the forehead, giant backpack, khaki expedition jacket, sturdy boots; round face, lined eyes; stop-motion puppet chibi proportions.

[BEACON:magnifying-glass performed by PROF. QUEST] a dinner-plate-sized magnifying glass an inch from one structure detail mid-operation (a tag on its one hook, the top plate lifted), a brush in the other hand — Quest finds a as the sole source absent from destination set {d,b,c}, then follows a→b→c→d and writes three route pairs.; Flustered scramble: knees bent.

[MODIFIERS] map-bare-tag-vs-keyed-tag: MAP: numbered tag with a pouch beneath whose pebble count is the next key · bare-hook: the hook for 4 bare — the tail's lookup misses, the walk ends · output-bench: a low bench under the board holding the route's linked pairs in order

[DATA] Input pairs in unordered list (c,d),(a,b),(b,c). Destination set {d,b,c} excludes head a; following the next-pointer map yields output a-b,b-c,c-d.

[ODDITY] Letter tags a,b,c,d clip into one chain from the unpointed-to head a, with d at the tail and no extra link.

[TONE] quiet suspense, medium: One pool of lamplight on the pegboard, long shadows down the cloakroom, still air. The single primary source sits deep in the room, not at the door (deep-source exception, named).

[RUG] warm amber rug with 2 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one straight diagonal run of evenly spaced garden steps (O(n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Scan the pair list for each successor — an n-squared walk without the map.)
```

## Recall probe (§15)
1. **Which room?** the cloakroom hall with numbered tags and one bare hook
2. **Who is in it, doing what?** a white-haired explorer with a lens on hook 1
3. **What is impossible?** tags clipping themselves into a chain hanging from hook 1
4. **What does it mean?** head = the key that is no value; follow map[cur] until it misses

## Encoder notes
A next-pointer map walked from the key that is never a value: no owner or technique beacon fires → structure-star magnifying-glass on the key cabinet, MAP variant (the 'never a value' head frozen under the lens; the dest set rides as the pouches no one holds — one cabinet kind per room). Bare hook = the tail's missing entry. Quest cast by personality (his second of six magnifying rooms in the batch — within the spread law; Bruno neighbour). Direct contact (the chain swings against the glass): Quest takes the reaction, solo cast. Quiet suspense, medium, one pool (deep-source named). The chain is the room's one impossibility (a map behaving as a list), not a chain-workshop cue. Element count 5. Worked-example audit: Exact Learn letter-pair input (c,d),(a,b),(b,c) replaces the unrelated numbered 1→2→3→4 scene. The reconstructed route is a-b,b-c,c-d.
