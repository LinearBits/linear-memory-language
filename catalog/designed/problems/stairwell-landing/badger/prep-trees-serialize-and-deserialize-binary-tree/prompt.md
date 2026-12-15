# Serialize and Deserialize Binary Tree — memory room

> Medium · Trees / Trees · pattern: Preorder DFS · O(n)
> Folder: `problems/stairwell-landing/badger/prep-trees-serialize-and-deserialize-binary-tree/` · legacy plate: `memory-scenes/problems/trees/prep-trees-serialize-and-deserialize-binary-tree.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Design a Codec for binary trees. serialize(root) turns a tree into a string, and deserialize(data) rebuilds a tree from such a string, so that deserialize(serialize(root)) has exactly the same shape and values as root. Any string format is allowed; the reference writes a preorder walk with "null" for every missing child.
- **Idea:** **Serialize**: preorder DFS, write `val,` or `null,` for nil nodes.
- **Recipe:** **Serialize**: preorder DFS, write `val,` or `null,` for nil nodes; **Deserialize**: split by `,`, preorder DFS with a shared index counter
- **Tags:** tree, dfs · **Shared code:** guard-empty, dequeue, enqueue, node-struct

## The turn (five words)
**Preorder with nulls rebuilds exactly.**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "prep-trees-serialize-and-deserialize-binary-tree",
  "setting": "stairwell-landing",
  "kit": "badger",
  "settingLine": "Warm stairwell with a five-node tree board and eleven preorder token boxes.",
  "anchor": {
    "owner": "badger",
    "beacon": null,
    "performer": null,
    "action": "The miner badger traces preorder through the tree and records explicit null slots on the tape.",
    "face": "Determination — brows down and in, lids narrowed, lower lip out over a set jaw, head low, weight forward."
  },
  "support": [
    {
      "owner": "buffer",
      "beacon": null,
      "performer": null,
      "doing": "walking the rail one step behind Badger, laying the numeral tile for each landing entered and a blank tile for each capped rail, spacers between",
      "face": "Unbothered serenity — half-lidded, tiny smile, deliberate hands, tile footprints behind him"
    }
  ],
  "cast": [
    "prof-quest"
  ],
  "witness": {
    "human": "prof-quest",
    "doing": "at full height on the top landing, boot on the first tread, palm flat on the rail — the room's depth unit",
    "face": "Flustered scramble — knees bent, arms juggling, mouth open, goggles and eyes turned to the staircase growing out of the rail"
  },
  "null_marker": null,
  "data": "Tree [1,2,3,null,null,4,5] yields preorder tokens 1,2,null,null,3,4,null,null,5,null,null and round-trips all 5 nodes.",
  "modifiers": [],
  "props": [],
  "turn": "Preorder with nulls rebuilds exactly.",
  "oddity": "The tiles Buffer has laid behind Badger are re-growing a second staircase straight out of the rail, landing by landing.",
  "tone": {
    "register": "steady craft",
    "intensity": "medium",
    "light": "warm even wash down the well, sleeves rolled, faint dust over the pine treads",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(n)"
  },
  "trap": "Skip the null tokens — preorder alone cannot tell you where one subtree ended and the next began.",
  "probe": {
    "room": "warm stairwell with a preorder tree and token tape",
    "who": "a miner badger swinging into the left flight, a green tortoise laying tiles behind him, an explorer measuring the well",
    "impossible": "every absent child becomes a visible null token that reconstructs the same shape",
    "means": "preorder DFS writing value or null for every node; read back with one shared index, building left then right"
  },
  "notes": "Both views inspected full-size against Example 1. Five exact tree nodes and eleven exact preorder value/null tokens."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`stairwell-landing`](../../../../assets/settings/stairwell-landing/prompt.md) — Stairwell landing
- Anchor owner: [BADGER](../../../../memory-language/characters/badger/badger.md)
- Support owner: [BUFFER](../../../../memory-language/characters/buffer/buffer.md)
- Witness: [PROF. QUEST](../../../../memory-language/characters/prof-quest/prof-quest.md)
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — warm amber, 2 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_366 words after the style block, budget 490. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Warm stairwell with a five-node tree board and eleven preorder token boxes.

[OWNER:BADGER] Badger the miner — stocky badger, black-and-white striped face, yellow hard hat with a round headlamp, brown canvas overalls over grey fur, short pickaxe, small paws, big flat feet; stop-motion puppet chibi proportions; no other light on him. — The miner badger traces preorder through the tree and records explicit null slots on the tape.; Determination — brows down and in, lids narrowed, lower lip out over a set jaw, head low, weight forward.

[OWNER:BUFFER] Buffer — green tortoise, round glasses, grey cap reading "BUFFERING…", patterned shell, deliberate hands; stop-motion puppet chibi proportions. — walking the rail one step behind Badger, laying the numeral tile for each landing entered and a blank tile for each capped rail, spacers between; Unbothered serenity — half-lidded, tiny smile, deliberate hands, tile footprints behind him

[WITNESS:PROF. QUEST] Prof. Quest — white-haired explorer, goggles on the forehead, giant backpack, khaki expedition jacket, sturdy boots; round face, lined eyes; stop-motion puppet chibi proportions. — at full height on the top landing, boot on the first tread, palm flat on the rail — the room's depth unit; Flustered scramble — knees bent, arms juggling, mouth open, goggles and eyes turned to the staircase growing out of the rail

[DATA] Tree [1,2,3,null,null,4,5] yields preorder tokens 1,2,null,null,3,4,null,null,5,null,null and round-trips all 5 nodes.

[ODDITY] The tiles Buffer has laid behind Badger are re-growing a second staircase straight out of the rail, landing by landing.

[TONE] steady craft, medium: warm even wash down the well, sleeves rolled, faint dust over the pine treads. Only PROF. QUEST reacts; every other character holds their calm working expression.

[RUG] warm amber rug with 2 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one straight diagonal run of evenly spaced garden steps (O(n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Skip the null tokens — preorder alone cannot tell you where one subtree ended and the next began.)
```

## Recall probe (§15)
1. **Which room?** warm stairwell with a preorder tree and token tape
2. **Who is in it, doing what?** a miner badger swinging into the left flight, a green tortoise laying tiles behind him, an explorer measuring the well
3. **What is impossible?** every absent child becomes a visible null token that reconstructs the same shape
4. **What does it mean?** preorder DFS writing value or null for every node; read back with one shared index, building left then right

## Encoder notes
Both views inspected full-size against Example 1. Five exact tree nodes and eleven exact preorder value/null tokens.
