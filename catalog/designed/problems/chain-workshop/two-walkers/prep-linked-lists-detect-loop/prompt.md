# Detect loop — memory room

> Medium · Linked Lists / Linked lists · pattern: Floyd cycle · O(n)
> Folder: `problems/chain-workshop/two-walkers/prep-linked-lists-detect-loop/` · legacy plate: `memory-scenes/problems/linked-lists/detect-loop.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given the head of a singly linked list, return the node where its cycle begins (the first node that following next pointers reaches twice), or null if the list has no cycle. In the samples, loopAt is the 0-based index the tail links back to, or −1 when the tail ends in null.
- **Idea:** Fast laps slow inside the loop; reset one to head, walk in lockstep to the entry.
- **Recipe:** meet -> slow=head; advance both by 1 until equal
- **Tags:** linked-list · **Shared code:** guard-empty, node-struct, list-advance, fast-slow-pointer

## The turn (five words)
**Reset slow; lockstep finds entry**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "prep-linked-lists-detect-loop",
  "setting": "chain-workshop",
  "kit": "two-walkers",
  "settingLine": "Cool blue chain workshop with a five-node list and one curved return link to node 2.",
  "anchor": {
    "owner": null,
    "beacon": "two-walkers",
    "performer": "dex, h",
    "action": "Dex and H point to the highlighted entry node 2 in the exact 1→2→3→4→5 loop.",
    "face": "Dex: been-here-before, brows up, mouth slightly open, weight caught on the back foot; H: long stride, eyes on Dex's back, mouth closed."
  },
  "support": [],
  "cast": [
    "dex",
    "h",
    "prof-quest"
  ],
  "witness": {
    "human": "prof-quest",
    "doing": "one pace in on the side wall, a coil of chain in his arms, body and goggles turned to the prints lifting and re-laying",
    "face": "flustered scramble: knees bent, arms juggling the coil, mouth open, eyes and goggles turned to the re-laying prints, weight forward"
  },
  "null_marker": null,
  "data": "values=[1,2,3,4,5]; tail node 5 points back to index 1 (value 2). Return the loop entry node 2.",
  "modifiers": [],
  "props": [],
  "turn": "Reset slow; lockstep finds entry",
  "oddity": "the doorway-to-loop prints lift and re-lay themselves from Dex's boot around the ring to the loop's mouth, the same count of prints.",
  "tone": {
    "register": "hushed wonder",
    "intensity": "medium",
    "light": "cool dim workshop, one soft pool where the chain closes on itself as the single primary source, slow dust",
    "deepSource": true
  },
  "climb": {
    "complexity": "O(n)"
  },
  "trap": "a visited set to find the first repeated node — it works, but spends the memory the pointer reset avoids.",
  "probe": {
    "room": "blue workshop with five numbered nodes and a return arrow from 5 to 2",
    "who": "Dex and H identifying the entry while Quest watches",
    "impossible": "the last link bending back to the second node",
    "means": "slow one, fast two until they meet; send slow back to the head; step both by one — they meet at the loop's entry"
  },
  "notes": "Published example has five nodes and loop entry at index 1, value 2. Both views show exact pointer."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`chain-workshop`](../../../../assets/settings/chain-workshop/prompt.md) — Chain workshop
- Anchor beacon: [`two-walkers`](../../../../assets/beacons/two-walkers/prompt.md) performed by [DEX](../../../../memory-language/characters/dex/dex.md) + [H](../../../../memory-language/characters/h/h.md)
- Witness: [PROF. QUEST](../../../../memory-language/characters/prof-quest/prof-quest.md)
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — warm amber, 2 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_396 words after the style block, budget 415. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Cool blue chain workshop with a five-node list and one curved return link to node 2.

[CAST:DEX] Dex — boy wizard, wild purple hair, long rune-covered coat; stop-motion puppet chibi proportions.

[CAST:H] H — the tallest human in the cast, tall dad build, navy shirt, gold star badge on a chain, short dark hair; stop-motion puppet chibi proportions, taller than every other human.

[BEACON:two-walkers performed by DEX + H] two walkers on one looping path, the rear one's prints twice as far apart as the front one's, about to land in the front walker's print — Dex and H point to the highlighted entry node 2 in the exact 1→2→3→4→5 loop.; Dex: been-here-before, brows up, mouth slightly open, weight caught on the back foot; H: long stride, eyes on Dex's back, mouth closed. Co-anchors: one shared action as a single visual unit.

[WITNESS:PROF. QUEST] Prof. Quest — white-haired explorer, goggles on the forehead, giant backpack, khaki expedition jacket, sturdy boots; round face, lined eyes; stop-motion puppet chibi proportions. — one pace in on the side wall, a coil of chain in his arms, body and goggles turned to the prints lifting and re-laying; flustered scramble: knees bent, arms juggling the coil, mouth open, eyes and goggles turned to the re-laying prints, weight forward

[DATA] values=[1,2,3,4,5]; tail node 5 points back to index 1 (value 2). Return the loop entry node 2.

[ODDITY] the doorway-to-loop prints lift and re-lay themselves from Dex's boot around the ring to the loop's mouth, the same count of prints.

[TONE] hushed wonder, medium: cool dim workshop, one soft pool where the chain closes on itself as the single primary source, slow dust. The single primary source sits deep in the room, not at the door (deep-source exception, named). Only PROF. QUEST reacts; every other character holds their calm working expression.

[RUG] warm amber rug with 2 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one straight diagonal run of evenly spaced garden steps (O(n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (a visited set to find the first repeated node — it works, but spends the memory the pointer reset avoids.)
```

## Recall probe (§15)
1. **Which room?** blue workshop with five numbered nodes and a return arrow from 5 to 2
2. **Who is in it, doing what?** Dex and H identifying the entry while Quest watches
3. **What is impossible?** the last link bending back to the second node
4. **What does it mean?** slow one, fast two until they meet; send slow back to the head; step both by one — they meet at the loop's entry

## Encoder notes
Published example has five nodes and loop entry at index 1, value 2. Both views show exact pointer.
