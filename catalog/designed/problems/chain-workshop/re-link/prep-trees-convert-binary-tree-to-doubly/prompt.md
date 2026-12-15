# Convert binary tree to doubly linked list — memory room

> Medium · Trees / Trees · pattern: Inorder flatten · O(n)
> Folder: `problems/chain-workshop/re-link/prep-trees-convert-binary-tree-to-doubly/` · legacy plate: `memory-scenes/problems/trees/prep-trees-convert-binary-tree-to-doubly.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given the root of a binary tree, return the head of a new non-circular doubly linked list that holds the tree's values in in-order sequence (left subtree, node, right subtree). Each list node's Prev and Next point to its neighbours, both ends are nil, and an empty tree returns null.
- **Idea:** Inorder walk; link prev<->cur as each node is visited.
- **Recipe:** dfs left; link prev,cur; prev=cur; dfs right
- **Tags:** tree · **Shared code:** guard-empty, dequeue, enqueue, node-struct

## The turn (five words)
**The in-order walk sets order.**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "prep-trees-convert-binary-tree-to-doubly",
  "setting": "chain-workshop",
  "kit": "re-link",
  "settingLine": "Tiled chain workshop with exact five-node tree and linear five-node list boards.",
  "anchor": {
    "owner": null,
    "beacon": "re-link",
    "performer": "leo",
    "action": "Leo clips the inorder sequence 4,3,5,1,2 into a linear doubly linked list.",
    "face": "Live-link calm — brows level, lids relaxed, closed-mouth smile, both hands steady on the live link, unhurried shoulders."
  },
  "support": [
    {
      "owner": "badger",
      "beacon": null,
      "performer": null,
      "doing": "tunnelling down the nested stair unit's flights, pickaxe mid-swing into the left flight's tread, the finished flights behind him trenched dark",
      "face": "Determination — brows down and in, lids narrowed, lower lip over a set jaw, head low, weight on the front paw"
    }
  ],
  "cast": [
    "leo",
    "dex"
  ],
  "witness": {
    "human": "dex",
    "doing": "one pace in on the side wall by the hook row, coat sleeves pushed back",
    "face": "Sly delight — crooked grin, chin down, eyes up at the vanishing stair, one hand half-raised toward the warm new link"
  },
  "null_marker": null,
  "data": "Tree [1,3,2,4,5] → NIL←4⇄3⇄5⇄1⇄2→NIL.",
  "modifiers": [],
  "props": [],
  "turn": "The in-order walk sets order.",
  "oddity": "The stair landing Badger leaves vanishes, and a new link is already hanging warm on the hook beside Leo, still un-clipped.",
  "tone": {
    "register": "steady craft",
    "intensity": "subtle",
    "light": "warm even wash off the white tile, air still, sleeves rolled",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(n)"
  },
  "trap": "Read the values into an array and build the chain afterwards — the in-order visit already gives prev exactly when you need it.",
  "probe": {
    "room": "chain workshop with five-node tree and linear list board",
    "who": "a boy clipping each new link onto the live end while a miner badger tunnels the stair unit",
    "impossible": "the tree nodes becoming a linear chain 4⇄3⇄5⇄1⇄2 with NIL at both terminal pointers",
    "means": "in-order DFS; make a node for each visit and clip prev to cur both ways; keep the first as head"
  },
  "notes": "Both views show the non-search tree [1,3,2,4,5] and a linear, not circular, five-node result. Visit order is 4,3,5,1,2. The sorted circular chain belongs to the BST conversion."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`chain-workshop`](../../../../assets/settings/chain-workshop/prompt.md) — Chain workshop
- Anchor beacon: [`re-link`](../../../../assets/beacons/re-link/prompt.md) performed by [LEO](../../../../memory-language/characters/leo/leo.md)
- Support owner: [BADGER](../../../../memory-language/characters/badger/badger.md)
- Witness: [DEX](../../../../memory-language/characters/dex/dex.md)
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — warm amber, 2 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_372 words after the style block, budget 490. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Tiled chain workshop with exact five-node tree and linear five-node list boards.

[CAST:LEO] Leo — eight-year-old boy, huge round glasses, olive jacket, oversized boots; small frame; stop-motion puppet chibi proportions.

[BEACON:re-link performed by LEO] chains across the ceiling, each link clipped to its next (both ways only when the spec says doubly); both hands on one live link under them — Leo clips the inorder sequence 4,3,5,1,2 into a linear doubly linked list.; Live-link calm — brows level, lids relaxed, closed-mouth smile, both hands steady on the live link, unhurried shoulders.

[OWNER:BADGER] Badger the miner — stocky badger, black-and-white striped face, yellow hard hat with a round headlamp, brown canvas overalls over grey fur, short pickaxe, small paws, big flat feet; stop-motion puppet chibi proportions; no other light on him. — tunnelling down the nested stair unit's flights, pickaxe mid-swing into the left flight's tread, the finished flights behind him trenched dark; Determination — brows down and in, lids narrowed, lower lip over a set jaw, head low, weight on the front paw

[WITNESS:DEX] Dex — boy wizard, wild purple hair, long rune-covered coat; stop-motion puppet chibi proportions. — one pace in on the side wall by the hook row, coat sleeves pushed back; Sly delight — crooked grin, chin down, eyes up at the vanishing stair, one hand half-raised toward the warm new link

[DATA] Tree [1,3,2,4,5] → NIL←4⇄3⇄5⇄1⇄2→NIL.

[ODDITY] The stair landing Badger leaves vanishes, and a new link is already hanging warm on the hook beside Leo, still un-clipped.

[TONE] steady craft, subtle: warm even wash off the white tile, air still, sleeves rolled. Only DEX reacts; every other character holds their calm working expression.

[RUG] warm amber rug with 2 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one straight diagonal run of evenly spaced garden steps (O(n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Read the values into an array and build the chain afterwards — the in-order visit already gives prev exactly when you need it.)
```

## Recall probe (§15)
1. **Which room?** chain workshop with five-node tree and linear list board
2. **Who is in it, doing what?** a boy clipping each new link onto the live end while a miner badger tunnels the stair unit
3. **What is impossible?** the tree nodes becoming a linear chain 4⇄3⇄5⇄1⇄2 with NIL at both terminal pointers
4. **What does it mean?** in-order DFS; make a node for each visit and clip prev to cur both ways; keep the first as head

## Encoder notes
Both views show the non-search tree [1,3,2,4,5] and a linear, not circular, five-node result. Visit order is 4,3,5,1,2. The sorted circular chain belongs to the BST conversion.
