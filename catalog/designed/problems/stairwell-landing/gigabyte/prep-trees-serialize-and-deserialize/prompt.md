# Serialize and deserialize — memory room

> Hard · Trees / Trees · pattern: BFS serialize · O(n)
> Folder: `problems/stairwell-landing/gigabyte/prep-trees-serialize-and-deserialize/` · legacy plate: `memory-scenes/problems/trees/prep-trees-serialize-and-deserialize.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given the root of a binary tree, encode the tree as a string and decode that string back into a tree. Return both the string and the rebuilt tree, which must have exactly the same shape and values as the original. The reference writes the tree in level order, with # for every missing child and commas between tokens; an empty tree becomes the empty string.
- **Idea:** Encode the tree level by level with # placeholders for nil children; rebuild it level by level by assigning each queued parent its next two tokens.
- **Recipe:** BFS serialization emits every value and # placeholder; BFS deserialization queues non-nil parents and consumes two child tokens for each parent.
- **Tags:** tree, bfs · **Shared code:** guard-empty, dequeue, enqueue, node-struct, swap, two-pointer-move

## The turn (five words)
**Record the gaps; shape survives.**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "prep-trees-serialize-and-deserialize",
  "setting": "stairwell-landing",
  "kit": "gigabyte",
  "settingLine": "Cool blue stairwell with a five-node tree board, six missing-child markers and BFS token tape.",
  "anchor": {
    "owner": "gigabyte",
    "beacon": null,
    "performer": null,
    "action": "Gigabyte points from the tree to the level-order token stream, including the empty slots.",
    "face": "Hunger-joy — mouth wide open in a grin, eyes crescent, belly forward, claws spread at the landing, rings spreading."
  },
  "support": [
    {
      "owner": "buffer",
      "beacon": null,
      "performer": null,
      "doing": "laying numeral tiles left to right along the landing rail, one blank tile where a child is missing, a low spacer tile between each pair",
      "face": "Unbothered serenity — half-lidded, tiny smile, deliberate hands, tile footprints behind him"
    }
  ],
  "cast": [
    "ness"
  ],
  "witness": {
    "human": "ness",
    "doing": "at full height on the middle landing, boot on the first tread, palm flat on the rail — the room's depth unit",
    "face": "Doubting lean — chin tucked, one eye narrowed to a slit, mouth pulled to one side, weight back, head turned to the flattening ring"
  },
  "null_marker": null,
  "data": "Tree [1,2,3,null,null,4,5] serializes as 1,2,3,#,#,4,5,#,#,#,# and rebuilds identically.",
  "modifiers": [],
  "props": [],
  "turn": "Record the gaps; shape survives.",
  "oddity": "Each ring he throws peels off the well wall, lies flat, and slides onto Buffer's rail as a finished row of tiles.",
  "tone": {
    "register": "hushed wonder",
    "intensity": "theatrical",
    "light": "cool dim well, the flattening ring itself the single primary source, air completely still",
    "deepSource": true
  },
  "climb": {
    "complexity": "O(n)"
  },
  "trap": "Write only the values — without the gaps two different trees serialize to the very same line.",
  "probe": {
    "room": "blue stairwell with an exact BFS serialization board",
    "who": "a teal lizard mid-landing with rings in the floor, a green tortoise laying tiles on the rail, a teen detective measuring the well",
    "impossible": "six visible missing-child slots become # tokens that preserve the original shape",
    "means": "BFS the levels, emit each value and a marker for every nil child, join with commas; rebuild by walking the tokens in order"
  },
  "notes": "Both views inspected full-size against Example 1. Five distinct nodes, six missing-child markers and eleven exact BFS tokens."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`stairwell-landing`](../../../../assets/settings/stairwell-landing/prompt.md) — Stairwell landing
- Anchor owner: [GIGABYTE](../../../../memory-language/characters/gigabyte/gigabyte.md)
- Support owner: [BUFFER](../../../../memory-language/characters/buffer/buffer.md)
- Witness: [NESS](../../../../memory-language/characters/ness/ness.md)
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — deep red, 3 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_379 words after the style block, budget 490. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Cool blue stairwell with a five-node tree board, six missing-child markers and BFS token tape.

[OWNER:GIGABYTE] Gigabyte — chubby teal lizard-dinosaur, purple spines down the back, green glowing belly plate with a faint falling-dot pattern (no glyphs, no static, a soft self-glow that lights nothing), short arms, thick tail, crescent eyes; stop-motion puppet chibi proportions. — Gigabyte points from the tree to the level-order token stream, including the empty slots.; Hunger-joy — mouth wide open in a grin, eyes crescent, belly forward, claws spread at the landing, rings spreading.

[OWNER:BUFFER] Buffer — green tortoise, round glasses, grey cap reading "BUFFERING…", patterned shell, deliberate hands; stop-motion puppet chibi proportions. — laying numeral tiles left to right along the landing rail, one blank tile where a child is missing, a low spacer tile between each pair; Unbothered serenity — half-lidded, tiny smile, deliberate hands, tile footprints behind him

[WITNESS:NESS] Ness — teen detective, long dark curls, black jacket, gold badge on the lapel; lean frame; stop-motion puppet chibi proportions. — at full height on the middle landing, boot on the first tread, palm flat on the rail — the room's depth unit; Doubting lean — chin tucked, one eye narrowed to a slit, mouth pulled to one side, weight back, head turned to the flattening ring

[DATA] Tree [1,2,3,null,null,4,5] serializes as 1,2,3,#,#,4,5,#,#,#,# and rebuilds identically.

[ODDITY] Each ring he throws peels off the well wall, lies flat, and slides onto Buffer's rail as a finished row of tiles.

[TONE] hushed wonder, theatrical: cool dim well, the flattening ring itself the single primary source, air completely still. The single primary source sits deep in the room, not at the door (deep-source exception, named). Only NESS reacts; every other character holds their calm working expression.

[RUG] deep red rug with 3 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one straight diagonal run of evenly spaced garden steps (O(n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Write only the values — without the gaps two different trees serialize to the very same line.)
```

## Recall probe (§15)
1. **Which room?** blue stairwell with an exact BFS serialization board
2. **Who is in it, doing what?** a teal lizard mid-landing with rings in the floor, a green tortoise laying tiles on the rail, a teen detective measuring the well
3. **What is impossible?** six visible missing-child slots become # tokens that preserve the original shape
4. **What does it mean?** BFS the levels, emit each value and a marker for every nil child, join with commas; rebuild by walking the tokens in order

## Encoder notes
Both views inspected full-size against Example 1. Five distinct nodes, six missing-child markers and eleven exact BFS tokens.
