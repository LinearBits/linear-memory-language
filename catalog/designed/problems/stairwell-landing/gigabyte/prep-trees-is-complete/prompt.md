# Is complete — memory room

> Medium · Trees / Trees · pattern: Level order fill · O(n)
> Folder: `problems/stairwell-landing/gigabyte/prep-trees-is-complete/` · legacy plate: `memory-scenes/problems/trees/prep-trees-is-complete.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given the root of a binary tree, return true if it is complete (every level except possibly the last is completely filled, and the last level's nodes are as far left as possible) and false otherwise. An empty tree is complete.
- **Idea:** BFS including nils; once a gap appears, no real node may follow.
- **Recipe:** queue with nils; nil sets end flag; real node after end -> false
- **Tags:** tree · **Shared code:** guard-empty, dequeue, enqueue, node-struct

## The turn (five words)
**After a gap, nothing allowed**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "prep-trees-is-complete",
  "setting": "stairwell-landing",
  "kit": "gigabyte",
  "settingLine": "Warm stairwell with a six-node complete-tree board and queue rope.",
  "anchor": {
    "owner": "gigabyte",
    "beacon": null,
    "performer": null,
    "action": "Gigabyte scans levels 1, then 2 and 3, then 4, 5, and 6 before the final empty slot.",
    "face": "Hunger-joy: mouth wide open in a grin, eyes crescent, belly forward, claws spread on the landing, rings spreading outward."
  },
  "support": [],
  "cast": [
    "bruno"
  ],
  "witness": {
    "human": "bruno",
    "doing": "full height on the level above, palm flat on its rail, one flight over his head and one below his boots",
    "face": "Protective frown: brows down, mouth pressed tight, stance widened, weight dropped, chest turned to the spreading bare slot."
  },
  "null_marker": null,
  "data": "Tree [1,2,3,4,5,6] is complete: true.",
  "modifiers": [
    {
      "name": "visited",
      "where": "the settled inner rings frozen in the landings Gigabyte's wavefront has already passed"
    }
  ],
  "props": [],
  "turn": "After a gap, nothing allowed",
  "oddity": "The bare slot's shape rides outward on Gigabyte's ring, and every landing the ring reaches past it goes bare too, tiles and all.",
  "tone": {
    "register": "comic chaos",
    "intensity": "medium",
    "light": "even door-side wash across every landing, short shadows under the raised rings, air full of shaken dust",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(n)"
  },
  "trap": "Check only that every level above the last is full, and miss a gap sitting inside the last level.",
  "probe": {
    "room": "stairwell with tree 1 / 2,3 / 4,5,6,empty",
    "who": "a teal lizard landed on the third level, rings lifting along it, a big bald man measuring the well above",
    "impossible": "the queue rope reaching the one final empty slot without a later node",
    "means": "level-order the tree with the empty children in the queue; once a gap is served, any real node after it fails"
  },
  "notes": "Both views show the published six-node complete tree and true verdict. The old 4/5/7-and-gap scene incorrectly suggested a node after a hole."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`stairwell-landing`](../../../../assets/settings/stairwell-landing/prompt.md) — Stairwell landing
- Anchor owner: [GIGABYTE](../../../../memory-language/characters/gigabyte/gigabyte.md)
- Witness: [BRUNO](../../../../memory-language/characters/bruno/bruno.md)
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — warm amber, 2 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_315 words after the style block, budget 415. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Warm stairwell with a six-node complete-tree board and queue rope.

[OWNER:GIGABYTE] Gigabyte — chubby teal lizard-dinosaur, purple spines down the back, green glowing belly plate with a faint falling-dot pattern (no glyphs, no static, a soft self-glow that lights nothing), short arms, thick tail, crescent eyes; stop-motion puppet chibi proportions. — Gigabyte scans levels 1, then 2 and 3, then 4, 5, and 6 before the final empty slot.; Hunger-joy: mouth wide open in a grin, eyes crescent, belly forward, claws spread on the landing, rings spreading outward.

[WITNESS:BRUNO] Bruno — bald muscular man, full beard, black tee printed "UNO"; the biggest frame; stop-motion puppet chibi proportions. — full height on the level above, palm flat on its rail, one flight over his head and one below his boots; Protective frown: brows down, mouth pressed tight, stance widened, weight dropped, chest turned to the spreading bare slot.

[MODIFIERS] visited: the settled inner rings frozen in the landings Gigabyte's wavefront has already passed

[DATA] Tree [1,2,3,4,5,6] is complete: true.

[ODDITY] The bare slot's shape rides outward on Gigabyte's ring, and every landing the ring reaches past it goes bare too, tiles and all.

[TONE] comic chaos, medium: even door-side wash across every landing, short shadows under the raised rings, air full of shaken dust. Only BRUNO reacts; every other character holds their calm working expression.

[RUG] warm amber rug with 2 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one straight diagonal run of evenly spaced garden steps (O(n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Check only that every level above the last is full, and miss a gap sitting inside the last level.)
```

## Recall probe (§15)
1. **Which room?** stairwell with tree 1 / 2,3 / 4,5,6,empty
2. **Who is in it, doing what?** a teal lizard landed on the third level, rings lifting along it, a big bald man measuring the well above
3. **What is impossible?** the queue rope reaching the one final empty slot without a later node
4. **What does it mean?** level-order the tree with the empty children in the queue; once a gap is served, any real node after it fails

## Encoder notes
Both views show the published six-node complete tree and true verdict. The old 4/5/7-and-gap scene incorrectly suggested a node after a hole.
