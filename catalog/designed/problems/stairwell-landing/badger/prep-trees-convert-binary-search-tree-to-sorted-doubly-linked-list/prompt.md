# Convert Binary Search Tree to Sorted Doubly Linked List — memory room

> Medium · Trees / Trees · pattern: Inorder DFS (first/last tracking) · O(n)
> Folder: `problems/stairwell-landing/badger/prep-trees-convert-binary-search-tree-to-sorted-doubly-linked-list/` · legacy plate: `memory-scenes/problems/trees/prep-trees-convert-binary-search-tree-to-sorted-doubly-linked-list.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given the root of a binary search tree with distinct values, rearrange its nodes in place into a sorted circular doubly linked list (left points to the previous node, right to the next, and the largest and smallest nodes point to each other) and return the smallest node, or null for an empty tree.
- **Idea:** In-order traversal: at each node, link `last.Right = node` and `node.Left = last`.
- **Recipe:** In-order traverse, linking each node to `last`; remember `first`, then connect `first.Left = last` and `last.Right = first` after traversal.
- **Tags:** tree, dfs · **Shared code:** guard-empty, dequeue, enqueue, node-struct

## The turn (five words)
**Last clips back to first.**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "prep-trees-convert-binary-search-tree-to-sorted-doubly-linked-list",
  "setting": "stairwell-landing",
  "kit": "badger",
  "settingLine": "Shipyard stairwell with exact five-node BST and five-link circular list boards.",
  "anchor": {
    "owner": "badger",
    "beacon": null,
    "performer": null,
    "action": "Badger walks the BST in order while the last link closes back to the first.",
    "face": "Determination — brows down and in, lids narrowed, lower lip over a set jaw, head low, weight on the back paw."
  },
  "support": [
    {
      "owner": null,
      "beacon": "re-link",
      "performer": "link",
      "doing": "clipping the landing's niche tile onto the live link with two clips, one up and one down, the graded finished chain hanging behind him down the well",
      "face": "Live-link calm — brows level, lids relaxed, closed-mouth smile, both hands steady on the live link, unhurried shoulders"
    },
    {
      "owner": null,
      "beacon": null,
      "performer": "prof-quest",
      "doing": "the depth-scale body on the lowest landing — full height, boot on the first step, palm on the rail, a flight above his head and one under his feet",
      "face": "Flustered scramble — knees bent, arms juggling his pack, mouth open, goggles slid down, body turned to the self-closing chain"
    }
  ],
  "cast": [
    "link",
    "prof-quest"
  ],
  "witness": null,
  "null_marker": null,
  "data": "BST [4,2,5,1,3] → circular doubly linked list 1⇄2⇄3⇄4⇄5⇄1; head=1.",
  "modifiers": [
    {
      "name": "sorting",
      "where": "the hanging chain is graded down its length, each link larger than the one above it"
    }
  ],
  "props": [],
  "turn": "Last clips back to first.",
  "oddity": "The chain's far end rises through the well by itself and clips into its own first link, closing a ring around the empty stairwell.",
  "tone": {
    "register": "warm triumph",
    "intensity": "medium",
    "light": "golden late light down the well, dust motes over the hanging chain, chins lifted",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(n)"
  },
  "trap": "Collect the nodes into an array first and stitch afterwards — the in-order walk already hands you the previous node.",
  "probe": {
    "room": "shipyard stairwell with five-node BST and circular list boards",
    "who": "a miner badger backing out of a left flight while a boy clips each tile onto the live link",
    "impossible": "the sorted chain linking tail 5 back to head 1 in both directions",
    "means": "in-order DFS; clip last.right to node and node.left to last, keep last; at the end join last and first"
  },
  "notes": "Both views show all five published nodes and a circular doubly linked result. The old four-link chain omitted value 5 and did not make the result legible."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`stairwell-landing`](../../../../assets/settings/stairwell-landing/prompt.md) — Stairwell landing
- Anchor owner: [BADGER](../../../../memory-language/characters/badger/badger.md)
- Support beacon: [`re-link`](../../../../assets/beacons/re-link/prompt.md) performed by [LINK](../../../../memory-language/characters/link/link.md)
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — warm amber, 2 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_357 words after the style block, budget 490. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Shipyard stairwell with exact five-node BST and five-link circular list boards.

[OWNER:BADGER] Badger the miner — stocky badger, black-and-white striped face, yellow hard hat with a round headlamp, brown canvas overalls over grey fur, short pickaxe, small paws, big flat feet; stop-motion puppet chibi proportions; no other light on him. — Badger walks the BST in order while the last link closes back to the first.; Determination — brows down and in, lids narrowed, lower lip over a set jaw, head low, weight on the back paw.

[CAST:LINK] Link — boy with goggles up on his hair, green jacket, short lengths of chain clipped at his belt (in both hands only in linked-list rooms); stop-motion puppet chibi proportions.

[BEACON:re-link performed by LINK] chains across the ceiling, each link clipped to its next (both ways only when the spec says doubly); both hands on one live link under them — clipping the landing's niche tile onto the live link with two clips, one up and one down, the graded finished chain hanging behind him down the well; Live-link calm — brows level, lids relaxed, closed-mouth smile, both hands steady on the live link, unhurried shoulders

[MODIFIERS] sorting: the hanging chain is graded down its length, each link larger than the one above it

[DATA] BST [4,2,5,1,3] → circular doubly linked list 1⇄2⇄3⇄4⇄5⇄1; head=1.

[ODDITY] The chain's far end rises through the well by itself and clips into its own first link, closing a ring around the empty stairwell.

[TONE] warm triumph, medium: golden late light down the well, dust motes over the hanging chain, chins lifted.

[RUG] warm amber rug with 2 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one straight diagonal run of evenly spaced garden steps (O(n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Collect the nodes into an array first and stitch afterwards — the in-order walk already hands you the previous node.)
```

## Recall probe (§15)
1. **Which room?** shipyard stairwell with five-node BST and circular list boards
2. **Who is in it, doing what?** a miner badger backing out of a left flight while a boy clips each tile onto the live link
3. **What is impossible?** the sorted chain linking tail 5 back to head 1 in both directions
4. **What does it mean?** in-order DFS; clip last.right to node and node.left to last, keep last; at the end join last and first

## Encoder notes
Both views show all five published nodes and a circular doubly linked result. The old four-link chain omitted value 5 and did not make the result legible.
