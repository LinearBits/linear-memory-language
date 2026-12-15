# N-ary tree traversal iteratively — memory room

> Medium · Trees / Trees · pattern: N-ary iterative pre/post-order with stack · O(n)
> Folder: `problems/stairwell-landing/badger/prep-trees-nary-tree-traversal-iteratively/` · legacy plate: `memory-scenes/problems/trees/prep-trees-nary-tree-traversal-iteratively.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given the root of an n-ary tree (the tests list nodes as {val, children} with child indices, node 0 being the root), return its preorder traversal — each node's value before the values of its subtrees, children taken left to right — computed iteratively rather than recursively.
- **Idea:** Pre-order: pop, emit, push children reversed; post-order: prepend value.
- **Recipe:** pre: pop->emit->push reversed kids; post: prepend value on pop
- **Tags:** tree, stack · **Shared code:** guard-empty, dequeue, enqueue, node-struct, trie-descend

## The turn (five words)
**pop, emit, push children reversed**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "prep-trees-nary-tree-traversal-iteratively",
  "setting": "stairwell-landing",
  "kit": "badger",
  "settingLine": "Workshop stairwell landing with a six-node iterative preorder tree board.",
  "anchor": {
    "owner": "badger",
    "beacon": null,
    "performer": null,
    "action": "The miner badger points to the stack note and follows the node order 1, 2, 5, 6, 3, 4.",
    "face": "Determination — pickaxe mid-swing, brows down and in, lids narrowed, lower lip over set jaw, head low, weight on front paw."
  },
  "support": [
    {
      "owner": null,
      "beacon": null,
      "performer": "ness",
      "doing": "Standing full height on the landing above, boot on its first step, palm flat on that landing's iron rail, a flight rising over her head",
      "face": "Measuring stillness — full height, chin lifted, palm flat on the rail, gaze running up the well, weight even."
    }
  ],
  "cast": [
    "ness",
    "dex"
  ],
  "witness": {
    "human": "dex",
    "doing": "Two paces inside on the side wall at the plate's near edge, beside the trays sliding past him",
    "face": "Sheepish oops — shoulders to ears, half-smile, eyes down at the trays sliding back up the tower."
  },
  "null_marker": null,
  "data": "Root 1 has children 2, 3, 4; 2 has children 5, 6. Iterative preorder is [1,2,5,6,3,4].",
  "modifiers": [
    {
      "name": "reversal",
      "where": "the children Badger has just set out stand turned about in one row, facing back the way they came"
    }
  ],
  "props": [],
  "turn": "pop, emit, push children reversed",
  "oddity": "The trays Badger sets down keep sliding back onto the tower's top by themselves, the tower re-stacking itself in reverse behind him.",
  "tone": {
    "register": "steady craft",
    "intensity": "medium",
    "light": "Warm even wash from the doorway behind the viewer, sleeves-rolled daylight, the tray tower edge-lit.",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(n)"
  },
  "trap": "Push the children left to right — the stack hands them back reversed, so the pre-order comes out mirrored.",
  "probe": {
    "room": "workshop stairwell with a six-node N-ary tree board",
    "who": "a miner badger lifting the top tray, trenching the tread it names",
    "impossible": "the reversed stack push makes the leftmost child appear next",
    "means": "pop, emit, push the children reversed — the stack replays them left to right"
  },
  "notes": "Both images inspected at full size against Example 1: six unique nodes, five exact edges, reverse child push, and preorder output. Child arrays in the brief are zero-based indices."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`stairwell-landing`](../../../../assets/settings/stairwell-landing/prompt.md) — Stairwell landing
- Anchor owner: [BADGER](../../../../memory-language/characters/badger/badger.md)
- Witness: [DEX](../../../../memory-language/characters/dex/dex.md)
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — warm amber, 2 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_323 words after the style block, budget 490. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Workshop stairwell landing with a six-node iterative preorder tree board.

[OWNER:BADGER] Badger the miner — stocky badger, black-and-white striped face, yellow hard hat with a round headlamp, brown canvas overalls over grey fur, short pickaxe, small paws, big flat feet; stop-motion puppet chibi proportions; no other light on him. — The miner badger points to the stack note and follows the node order 1, 2, 5, 6, 3, 4.; Determination — pickaxe mid-swing, brows down and in, lids narrowed, lower lip over set jaw, head low, weight on front paw.

[WITNESS:DEX] Dex — boy wizard, wild purple hair, long rune-covered coat; stop-motion puppet chibi proportions. — Two paces inside on the side wall at the plate's near edge, beside the trays sliding past him; Sheepish oops — shoulders to ears, half-smile, eyes down at the trays sliding back up the tower.

[MODIFIERS] reversal: the children Badger has just set out stand turned about in one row, facing back the way they came

[DATA] Root 1 has children 2, 3, 4; 2 has children 5, 6. Iterative preorder is [1,2,5,6,3,4].

[ODDITY] The trays Badger sets down keep sliding back onto the tower's top by themselves, the tower re-stacking itself in reverse behind him.

[TONE] steady craft, medium: Warm even wash from the doorway behind the viewer, sleeves-rolled daylight, the tray tower edge-lit. Only DEX reacts; every other character holds their calm working expression.

[RUG] warm amber rug with 2 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one straight diagonal run of evenly spaced garden steps (O(n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Push the children left to right — the stack hands them back reversed, so the pre-order comes out mirrored.)
```

## Recall probe (§15)
1. **Which room?** workshop stairwell with a six-node N-ary tree board
2. **Who is in it, doing what?** a miner badger lifting the top tray, trenching the tread it names
3. **What is impossible?** the reversed stack push makes the leftmost child appear next
4. **What does it mean?** pop, emit, push the children reversed — the stack replays them left to right

## Encoder notes
Both images inspected at full size against Example 1: six unique nodes, five exact edges, reverse child push, and preorder output. Child arrays in the brief are zero-based indices.
