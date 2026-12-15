# Topological sort (DFS post-order) — memory room

> Medium · Graphs / Ordering & cycles · pattern: Topological sort DFS post-order · O(V+E)
> Folder: `problems/bike-stand/badger/topological-sort/` · legacy plate: `memory-scenes/problems/graphs/topological-sort.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given a directed acyclic graph as adjacency lists adj (nodes 0..n−1; an edge u → v means u must come before v), return an ordering of all n nodes in which every edge's source appears before its target; any valid order is accepted.
- **Idea:** Push each node after its neighbors finish; reverse the stack.
- **Recipe:** Topological sort DFS post-order; Push each node after its neighbors finish; reverse the stack
- **Tags:** graph, dfs, stack · **Shared code:** —

## The turn (five words)
**Mount only after children finish**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "topological-sort",
  "setting": "bike-stand",
  "kit": "badger",
  "settingLine": "Far bay of the bike shop: unlabelled bicycle frames beneath a board showing the published five-node DAG.",
  "anchor": {
    "owner": "badger",
    "beacon": null,
    "performer": null,
    "action": "Climbing back from the DFS branch with the finished-node stack complete, ready to reverse it into a valid order.",
    "face": "Determination: brows down and in, lids narrowed, lower lip pushed over a set jaw, head low, pickaxe mid-swing, headlamp steady."
  },
  "support": [],
  "cast": [
    "link"
  ],
  "witness": {
    "human": "link",
    "doing": "one pace in on the side bay wall, a truing spanner held in both hands",
    "face": "Wince — shoulders up, teeth showing, head turned to the row of parts turning itself about, flinching lean-back"
  },
  "null_marker": null,
  "data": "Published Example 2: exactly five nodes 0..4 and directed edges 0→1, 0→3, 3→1, 1→2; node 4 is isolated. DFS finish stack [2,1,3,0,4] reverses to the valid topological order [4,0,3,1,2].",
  "modifiers": [
    {
      "name": "Reversal",
      "where": "a tray shows DFS finish stack [2,1,3,0,4] and an arrow reverses it to ORDER [4,0,3,1,2]"
    },
    {
      "name": "Visited or seen",
      "where": "all five nodes are finished, including isolated node 4 reached by the outer DFS loop"
    }
  ],
  "props": [
    {
      "id": "edge-list-on-the-desk",
      "where": "a small edge list names exactly 0→1, 0→3, 3→1, 1→2"
    }
  ],
  "turn": "Mount only after children finish",
  "oddity": "The finished-node stack flips itself over, placing isolated node 4 first and node 3 before node 1.",
  "tone": {
    "register": "steady craft",
    "intensity": "medium",
    "light": "Warm even wash from the high bay window, tool shadows soft, faint metal dust in the air.",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(V+E)"
  },
  "trap": "Emit nodes on DFS entry and obtain [0,1,2,3,4], which breaks the required edge 3→1 and may omit isolated node 4.",
  "probe": {
    "room": "the far bike-shop bay beneath a five-node DAG board",
    "who": "Badger climbs back from DFS while Link watches the finished stack reverse",
    "impossible": "the finished-node stack flips itself into [4,0,3,1,2]",
    "means": "DFS all nodes including isolated 4; push after outgoing neighbors finish, then reverse [2,1,3,0,4]"
  },
  "notes": "The board matches published Example 2 exactly: edges 0→1, 0→3, 3→1, 1→2 and isolated node 4. The displayed finish stack [2,1,3,0,4] reverses to [4,0,3,1,2]; every arrow goes left-to-right in that output. The bike hardware is an unlabelled analogy and adds no graph edges. A full outer loop includes node 4."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`bike-stand`](../../../../assets/settings/bike-stand/prompt.md) — The bike assembly stand
- Anchor owner: [BADGER](../../../../memory-language/characters/badger/badger.md)
- Witness: [LINK](../../../../memory-language/characters/link/link.md)
- Prop: [`edge-list-on-the-desk`](../../../../assets/props/edge-list-on-the-desk/prompt.md) — build the adjacency list from the edge list before traversing
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — warm amber, 2 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_381 words after the style block, budget 415. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Far bay of the bike shop: unlabelled bicycle frames beneath a board showing the published five-node DAG.

[OWNER:BADGER] Badger the miner — stocky badger, black-and-white striped face, yellow hard hat with a round headlamp, brown canvas overalls over grey fur, short pickaxe, small paws, big flat feet; stop-motion puppet chibi proportions; no other light on him. — Climbing back from the DFS branch with the finished-node stack complete, ready to reverse it into a valid order.; Determination: brows down and in, lids narrowed, lower lip pushed over a set jaw, head low, pickaxe mid-swing, headlamp steady.

[WITNESS:LINK] Link — boy with goggles up on his hair, green jacket, short lengths of chain clipped at his belt (in both hands only in linked-list rooms); stop-motion puppet chibi proportions. — one pace in on the side bay wall, a truing spanner held in both hands; Wince — shoulders up, teeth showing, head turned to the row of parts turning itself about, flinching lean-back

[MODIFIERS] Reversal: a tray shows DFS finish stack [2,1,3,0,4] and an arrow reverses it to ORDER [4,0,3,1,2] · Visited or seen: all five nodes are finished, including isolated node 4 reached by the outer DFS loop · edge-list-on-the-desk: a small edge list names exactly 0→1, 0→3, 3→1, 1→2

[DATA] Published Example 2: exactly five nodes 0..4 and directed edges 0→1, 0→3, 3→1, 1→2; node 4 is isolated. DFS finish stack [2,1,3,0,4] reverses to the valid topological order [4,0,3,1,2].

[ODDITY] The finished-node stack flips itself over, placing isolated node 4 first and node 3 before node 1.

[TONE] steady craft, medium: Warm even wash from the high bay window, tool shadows soft, faint metal dust in the air. Only LINK reacts; every other character holds their calm working expression.

[RUG] warm amber rug with 2 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one straight diagonal run of evenly spaced garden steps (O(n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Emit nodes on DFS entry and obtain [0,1,2,3,4], which breaks the required edge 3→1 and may omit isolated node 4.)
```

## Recall probe (§15)
1. **Which room?** the far bike-shop bay beneath a five-node DAG board
2. **Who is in it, doing what?** Badger climbs back from DFS while Link watches the finished stack reverse
3. **What is impossible?** the finished-node stack flips itself into [4,0,3,1,2]
4. **What does it mean?** DFS all nodes including isolated 4; push after outgoing neighbors finish, then reverse [2,1,3,0,4]

## Encoder notes
The board matches published Example 2 exactly: edges 0→1, 0→3, 3→1, 1→2 and isolated node 4. The displayed finish stack [2,1,3,0,4] reverses to [4,0,3,1,2]; every arrow goes left-to-right in that output. The bike hardware is an unlabelled analogy and adds no graph edges. A full outer loop includes node 4.
