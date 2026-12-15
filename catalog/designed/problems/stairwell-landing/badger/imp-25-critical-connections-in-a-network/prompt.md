# Critical Connections in a Network — memory room

> Hard · Graphs / Reference problems · pattern: Tarjan's DFS (disc/low arrays) · O(V+E)
> Folder: `problems/stairwell-landing/badger/imp-25-critical-connections-in-a-network/` · legacy plate: `memory-scenes/problems/graphs/imp-25-critical-connections-in-a-network.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given n servers numbered 0 to n − 1 and a list of undirected connections that form a connected network, return every critical connection in any order. A connection is critical when removing it leaves some server unable to reach another.
- **Idea:** DFS with disc[] and low[] arrays; bridge when low[v] > disc[u].
- **Recipe:** Tarjan's DFS (disc/low arrays); DFS with disc[] and low[] arrays; bridge when low[v] > disc[u]
- **Tags:** graph, dfs, tarjan · **Shared code:** guard-empty, dequeue, enqueue, visited-mark

## The turn (five words)
**No back-rope means a bridge.**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "imp-25-critical-connections-in-a-network",
  "setting": "stairwell-landing",
  "kit": "badger",
  "settingLine": "Lighthouse stairwell: a staircase splitting at every landing, chest-height niches, back-ropes slung across the open well.",
  "anchor": {
    "owner": "badger",
    "beacon": null,
    "performer": null,
    "action": "Pickaxe mid-swing into the tread below him; trench cut down the flights behind, the flight just above him crossed by no rope.",
    "face": "Determination — brows down and in, lids narrowed, lower lip out over a set jaw, head low, shoulders driving forward.",
    "beacon_note": null
  },
  "support": [],
  "cast": [
    "h"
  ],
  "witness": {
    "human": "h",
    "doing": "full height on a landing, boot on the first step, palm on the rail, facing up the well",
    "face": "Measured double-take — brows up, mouth closed, head and chest turned up to the peeling flight, one hand paused on the rail."
  },
  "null_marker": null,
  "data": "Published five-node undirected graph: triangle 0–1,1–2,0–2 plus tail 2–3–4. Exactly two bridges, [2,3] and [3,4], disconnect the graph if removed.",
  "modifiers": [
    {
      "name": "visited",
      "where": "niches already holding their pebble count behind Badger; unreached landings' niches bare"
    }
  ],
  "props": [
    {
      "id": "landing-niche-value",
      "where": "the chest-height niche on each landing holding that landing's discovery pebbles"
    },
    {
      "id": "rail-end-cap",
      "where": "the lowest landing's rail ending in a rounded cap on a short newel post, plain floor beyond"
    }
  ],
  "turn": "No back-rope means a bridge.",
  "oddity": "Both tail spans 2–3 and 3–4 glow as fragile bridges while the triangle's three ropes remain safe under removal of any one rope.",
  "tone": {
    "register": "hushed wonder",
    "intensity": "theatrical",
    "light": "Cool dimness; the floating flight's own pale edge-light is the room's single source, Badger's headlamp small.",
    "deepSource": true
  },
  "climb": {
    "complexity": "O(V+E)"
  },
  "trap": "Remove each edge in turn and re-run a full traversal to see whether the network splits.",
  "probe": {
    "room": "a lighthouse stairwell of splitting flights with ropes slung back up the well",
    "who": "a miner badger trenching down the flights, the tallest man measuring the well from a landing",
    "impossible": "both tail spans 2–3 and 3–4 glow fragile while the triangle stays intact",
    "means": "one DFS carrying discovery and low numbers; an edge is critical when the child's low beats the parent's discovery."
  },
  "notes": "Only DFS fires an anchor-grade rule, so Badger anchors alone; disc and low ride as the niche pebbles, back-edges as the ropes. Setting departs from the maze because the invariant-carrying structure the solution maintains is the DFS tree with its discovery numbers — the network's non-tree edges nest as the ropes across the well — and because the neighbouring room is already a Badger maze. Tree room, so the depth-scale body is staged: H at full height on a landing, facing up the well, and since Badger keeps his fixed face H also carries the reaction along that same upward vector. Two characters. Hushed wonder takes the deep-source exception, named."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`stairwell-landing`](../../../../assets/settings/stairwell-landing/prompt.md) — Stairwell landing
- Anchor owner: [BADGER](../../../../memory-language/characters/badger/badger.md)
- Witness: [H](../../../../memory-language/characters/h/h.md)
- Prop: [`landing-niche-value`](../../../../assets/props/landing-niche-value/prompt.md) — node.val — the value compared at the node
- Prop: [`rail-end-cap`](../../../../assets/props/rail-end-cap/prompt.md) — null child / base case
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — deep red, 3 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_397 words after the style block, budget 415. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Lighthouse stairwell: a staircase splitting at every landing, chest-height niches, back-ropes slung across the open well.

[OWNER:BADGER] Badger the miner — stocky badger, black-and-white striped face, yellow hard hat with a round headlamp, brown canvas overalls over grey fur, short pickaxe, small paws, big flat feet; stop-motion puppet chibi proportions; no other light on him. — Pickaxe mid-swing into the tread below him; trench cut down the flights behind, the flight just above him crossed by no rope.; Determination — brows down and in, lids narrowed, lower lip out over a set jaw, head low, shoulders driving forward.

[WITNESS:H] H — the tallest human in the cast, tall dad build, navy shirt, gold star badge on a chain, short dark hair; stop-motion puppet chibi proportions, taller than every other human. — full height on a landing, boot on the first step, palm on the rail, facing up the well; Measured double-take — brows up, mouth closed, head and chest turned up to the peeling flight, one hand paused on the rail.

[MODIFIERS] visited: niches already holding their pebble count behind Badger; unreached landings' niches bare · landing-niche-value: the chest-height niche on each landing holding that landing's discovery pebbles · rail-end-cap: the lowest landing's rail ending in a rounded cap on a short newel post, plain floor beyond

[DATA] Published five-node undirected graph: triangle 0–1,1–2,0–2 plus tail 2–3–4. Exactly two bridges, [2,3] and [3,4], disconnect the graph if removed.

[ODDITY] Both tail spans 2–3 and 3–4 glow as fragile bridges while the triangle's three ropes remain safe under removal of any one rope.

[TONE] hushed wonder, theatrical: Cool dimness; the floating flight's own pale edge-light is the room's single source, Badger's headlamp small. The single primary source sits deep in the room, not at the door (deep-source exception, named). Only H reacts; every other character holds their calm working expression.

[RUG] deep red rug with 3 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one straight diagonal run of evenly spaced garden steps (O(n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Remove each edge in turn and re-run a full traversal to see whether the network splits.)
```

## Recall probe (§15)
1. **Which room?** a lighthouse stairwell of splitting flights with ropes slung back up the well
2. **Who is in it, doing what?** a miner badger trenching down the flights, the tallest man measuring the well from a landing
3. **What is impossible?** both tail spans 2–3 and 3–4 glow fragile while the triangle stays intact
4. **What does it mean?** one DFS carrying discovery and low numbers; an edge is critical when the child's low beats the parent's discovery.

## Encoder notes
Only DFS fires an anchor-grade rule, so Badger anchors alone; disc and low ride as the niche pebbles, back-edges as the ropes. Setting departs from the maze because the invariant-carrying structure the solution maintains is the DFS tree with its discovery numbers — the network's non-tree edges nest as the ropes across the well — and because the neighbouring room is already a Badger maze. Tree room, so the depth-scale body is staged: H at full height on a landing, facing up the well, and since Badger keeps his fixed face H also carries the reaction along that same upward vector. Two characters. Hushed wonder takes the deep-source exception, named.
