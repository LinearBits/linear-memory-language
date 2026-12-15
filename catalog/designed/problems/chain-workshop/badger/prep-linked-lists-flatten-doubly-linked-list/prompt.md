# Flatten doubly linked list — memory room

> Medium · Linked Lists / Linked lists · pattern: DFS flatten · O(n)
> Folder: `problems/chain-workshop/badger/prep-linked-lists-flatten-doubly-linked-list/` · legacy plate: `memory-scenes/problems/linked-lists/flatten-doubly-linked-list.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given a multilevel doubly linked list as a node table (nodes[i] = {val, next, child}, with indices and −1 for none; node 0 is the head), where any node may point to the head of a child list, flatten it in place into one doubly linked level in which every child list appears right after its parent and before the parent's original next node; set every child pointer to null and return the head.
- **Idea:** DFS preorder: splice each child list in before moving to the sibling.
- **Recipe:** pop a node and link prev<->node; push next, then child, so the child pops first
- **Tags:** linked-list, dfs · **Shared code:** guard-empty, dequeue, enqueue, node-struct

## The turn (five words)
**Child first; tail becomes prev**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "prep-linked-lists-flatten-doubly-linked-list",
  "setting": "chain-workshop",
  "kit": "badger",
  "settingLine": "Chain workshop with an exact four-node doubly linked main line and a three-node child branch under node 2.",
  "anchor": {
    "owner": "badger",
    "beacon": null,
    "performer": null,
    "action": "Badger climbs from node 2 down its 7↔8↔9 child branch before returning to node 3.",
    "face": "startle: brows shot up, mouth open, recoil half-step up the chain, weight back, pickaxe paw frozen, free paw thrown up, ears back."
  },
  "support": [
    {
      "owner": null,
      "beacon": "re-link",
      "performer": "link",
      "doing": "below and behind Badger, both hands clipping the finished child chain's head link up to its parent and its tail link down to the parent's old next — prev and next both",
      "face": "live-link calm: brows level, lids relaxed, closed-mouth smile, steady hands on the live link, unhurried shoulders, weight even"
    }
  ],
  "cast": [
    "link"
  ],
  "witness": null,
  "null_marker": null,
  "data": "Main 1↔2↔3↔4; node 2 child 7↔8↔9. Flatten depth-first to 1↔2↔7↔8↔9↔3↔4; clear child pointers.",
  "modifiers": [],
  "props": [],
  "turn": "Child first; tail becomes prev",
  "oddity": "the child chain under Badger straightens into the main line as he climbs down, its tail link reaching up unaided to clip the next link.",
  "tone": {
    "register": "quiet suspense",
    "intensity": "medium",
    "light": "dim workshop, Badger's headlamp the one pool on the child chain, long shadows up the wall, still air",
    "deepSource": true
  },
  "climb": {
    "complexity": "O(n)"
  },
  "trap": "splice the sibling before the child, or drop the child's tail — preorder means child first and the tail becomes prev.",
  "probe": {
    "room": "chain workshop with main 1↔2↔3↔4 and child 7↔8↔9 from node 2",
    "who": "Badger exploring the child branch before the next main node",
    "impossible": "the child branch straightening into the seven-node doubly linked result",
    "means": "stack = [head]; pop; link prev<->node; push next then child so child pops first; clear child; prev = node"
  },
  "notes": "Published example has main [1,2,3,4] and child [7,8,9] at node 2. Both views show exactly the depth-first result [1,2,7,8,9,3,4] with bidirectional links."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`chain-workshop`](../../../../assets/settings/chain-workshop/prompt.md) — Chain workshop
- Anchor owner: [BADGER](../../../../memory-language/characters/badger/badger.md)
- Support beacon: [`re-link`](../../../../assets/beacons/re-link/prompt.md) performed by [LINK](../../../../memory-language/characters/link/link.md)
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — warm amber, 2 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_378 words after the style block, budget 415. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Chain workshop with an exact four-node doubly linked main line and a three-node child branch under node 2.

[OWNER:BADGER] Badger the miner — stocky badger, black-and-white striped face, yellow hard hat with a round headlamp, brown canvas overalls over grey fur, short pickaxe, small paws, big flat feet; stop-motion puppet chibi proportions; no other light on him. — Badger climbs from node 2 down its 7↔8↔9 child branch before returning to node 3.; startle: brows shot up, mouth open, recoil half-step up the chain, weight back, pickaxe paw frozen, free paw thrown up, ears back.

[CAST:LINK] Link — boy with goggles up on his hair, green jacket, short lengths of chain clipped at his belt (in both hands only in linked-list rooms); stop-motion puppet chibi proportions.

[BEACON:re-link performed by LINK] chains across the ceiling, each link clipped to its next (both ways only when the spec says doubly); both hands on one live link under them — below and behind Badger, both hands clipping the finished child chain's head link up to its parent and its tail link down to the parent's old next — prev and next both; live-link calm: brows level, lids relaxed, closed-mouth smile, steady hands on the live link, unhurried shoulders, weight even

[DATA] Main 1↔2↔3↔4; node 2 child 7↔8↔9. Flatten depth-first to 1↔2↔7↔8↔9↔3↔4; clear child pointers.

[ODDITY] the child chain under Badger straightens into the main line as he climbs down, its tail link reaching up unaided to clip the next link.

[TONE] quiet suspense, medium: dim workshop, Badger's headlamp the one pool on the child chain, long shadows up the wall, still air. The single primary source sits deep in the room, not at the door (deep-source exception, named).

[RUG] warm amber rug with 2 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one straight diagonal run of evenly spaced garden steps (O(n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (splice the sibling before the child, or drop the child's tail — preorder means child first and the tail becomes prev.)
```

## Recall probe (§15)
1. **Which room?** chain workshop with main 1↔2↔3↔4 and child 7↔8↔9 from node 2
2. **Who is in it, doing what?** Badger exploring the child branch before the next main node
3. **What is impossible?** the child branch straightening into the seven-node doubly linked result
4. **What does it mean?** stack = [head]; pop; link prev<->node; push next then child so child pops first; clear child; prev = node

## Encoder notes
Published example has main [1,2,3,4] and child [7,8,9] at node 2. Both views show exactly the depth-first result [1,2,7,8,9,3,4] with bidirectional links.
