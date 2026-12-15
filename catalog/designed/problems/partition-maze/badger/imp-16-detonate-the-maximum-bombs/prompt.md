# Detonate the Maximum Bombs — memory room

> Medium · Graphs / Reference problems · pattern: Directed graph + DFS from each node · O(n³)
> Folder: `problems/partition-maze/badger/imp-16-detonate-the-maximum-bombs/` · legacy plate: `memory-scenes/problems/graphs/imp-16-detonate-the-maximum-bombs.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given bombs where bombs[i] = [xi, yi, ri] is a bomb centered at (xi, yi) with blast radius ri, return the maximum number of bombs you can detonate by setting off exactly one of them. Detonating a bomb also detonates every bomb whose center lies within its radius, and those bombs detonate others in turn.
- **Idea:** Edge i→j if distance(i,j) ≤ r_i; use squared distances to avoid floats.
- **Recipe:** Directed graph + DFS from each node; Edge i→j if distance(i,j) ≤ r_i; use squared distances to avoid floats
- **Tags:** graph, dfs · **Shared code:** guard-empty, dequeue, enqueue, running-best, visited-mark

## The turn (five words)
**Start over from every bomb.**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "imp-16-detonate-the-maximum-bombs",
  "setting": "partition-maze",
  "kit": "badger",
  "settingLine": "Rooftop hedge maze over a city plan: waist-high box hedges, one gate, chimney pots along the parapet.",
  "anchor": {
    "owner": "badger",
    "beacon": null,
    "performer": null,
    "action": "Pickaxe mid-swing into the next hedged square; one filled trench behind him, a fresh start canister under his other paw, three corridors dark ahead.",
    "face": "Determination — brows down and in, lids narrowed, jaw set with the lower lip out, head low, shoulders driving, headlamp on the trench."
  },
  "support": [],
  "cast": [
    "dex"
  ],
  "witness": {
    "human": "dex",
    "doing": "mid-depth on the parapet side, both hands still on a coiled hose",
    "face": "Sheepish oops — shoulders to ears, half-smile, eyes down at the trench smoothing itself shut beside his boots."
  },
  "null_marker": null,
  "data": "Published five bombs: A(10,10,r5), B(13,13,r5), C(16,16,r5), D(19,19,r5), E(40,40,r1). Consecutive A–D bombs reach one another; E is isolated, so maximum detonation is four.",
  "modifiers": [
    {
      "name": "visited",
      "where": "the trench and darkened hedges behind Badger, wiped clean the moment he begins from a new canister"
    }
  ],
  "props": [
    {
      "id": "skirting-bounds",
      "where": "the city plan stops a hand's width short of the parapet behind a plain wooden strip"
    }
  ],
  "turn": "Start over from every bomb.",
  "oddity": "Everywhere Badger's boot lands on a new canister the trenches behind him fill smooth and the hedges forget him — the maze resets under him.",
  "tone": {
    "register": "hushed wonder",
    "intensity": "theatrical",
    "light": "Cool dusk; the healing trench's own pale line is the room's single source, Badger's headlamp small against it.",
    "deepSource": true
  },
  "climb": {
    "complexity": "O(n³)"
  },
  "trap": "Assume the blasts are mutual — a bomb can reach its neighbour without the neighbour reaching back.",
  "probe": {
    "room": "a rooftop hedge maze laid over a city plan",
    "who": "a miner badger trenching out from one canister, a wizard boy watching the floor heal",
    "impossible": "the trenches filling smooth and the hedges forgetting him each time he restarts",
    "means": "build the one-way reach graph, DFS from every bomb with a fresh visited array, keep the largest count."
  },
  "notes": "DFS fires Badger (binding); no other anchor-grade rule fires, so he anchors alone and the outer restart loop rides in the oddity. Owner walking a graph ⇒ partition-maze; architecture kept distinct from the other two maze rooms in the batch (rooftop hedges over a city plan). Reaction goes to a cast witness since Badger keeps his fixed face; Dex cast for sheepishness with the resetting floor in frame. Hushed wonder takes the deep-source exception, named. Two characters."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`partition-maze`](../../../../assets/settings/partition-maze/prompt.md) — Partition maze
- Anchor owner: [BADGER](../../../../memory-language/characters/badger/badger.md)
- Witness: [DEX](../../../../memory-language/characters/dex/dex.md)
- Prop: [`skirting-bounds`](../../../../assets/props/skirting-bounds/prompt.md) — bounds check
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — warm amber, 2 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_374 words after the style block, budget 415. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Rooftop hedge maze over a city plan: waist-high box hedges, one gate, chimney pots along the parapet.

[OWNER:BADGER] Badger the miner — stocky badger, black-and-white striped face, yellow hard hat with a round headlamp, brown canvas overalls over grey fur, short pickaxe, small paws, big flat feet; stop-motion puppet chibi proportions; no other light on him. — Pickaxe mid-swing into the next hedged square; one filled trench behind him, a fresh start canister under his other paw, three corridors dark ahead.; Determination — brows down and in, lids narrowed, jaw set with the lower lip out, head low, shoulders driving, headlamp on the trench.

[WITNESS:DEX] Dex — boy wizard, wild purple hair, long rune-covered coat; stop-motion puppet chibi proportions. — mid-depth on the parapet side, both hands still on a coiled hose; Sheepish oops — shoulders to ears, half-smile, eyes down at the trench smoothing itself shut beside his boots.

[MODIFIERS] visited: the trench and darkened hedges behind Badger, wiped clean the moment he begins from a new canister · skirting-bounds: the city plan stops a hand's width short of the parapet behind a plain wooden strip

[DATA] Published five bombs: A(10,10,r5), B(13,13,r5), C(16,16,r5), D(19,19,r5), E(40,40,r1). Consecutive A–D bombs reach one another; E is isolated, so maximum detonation is four.

[ODDITY] Everywhere Badger's boot lands on a new canister the trenches behind him fill smooth and the hedges forget him — the maze resets under him.

[TONE] hushed wonder, theatrical: Cool dusk; the healing trench's own pale line is the room's single source, Badger's headlamp small against it. The single primary source sits deep in the room, not at the door (deep-source exception, named). Only DEX reacts; every other character holds their calm working expression.

[RUG] warm amber rug with 2 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one straight diagonal run of evenly spaced garden steps (O(n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Assume the blasts are mutual — a bomb can reach its neighbour without the neighbour reaching back.)
```

## Recall probe (§15)
1. **Which room?** a rooftop hedge maze laid over a city plan
2. **Who is in it, doing what?** a miner badger trenching out from one canister, a wizard boy watching the floor heal
3. **What is impossible?** the trenches filling smooth and the hedges forgetting him each time he restarts
4. **What does it mean?** build the one-way reach graph, DFS from every bomb with a fresh visited array, keep the largest count.

## Encoder notes
DFS fires Badger (binding); no other anchor-grade rule fires, so he anchors alone and the outer restart loop rides in the oddity. Owner walking a graph ⇒ partition-maze; architecture kept distinct from the other two maze rooms in the batch (rooftop hedges over a city plan). Reaction goes to a cast witness since Badger keeps his fixed face; Dex cast for sheepishness with the resetting floor in frame. Hushed wonder takes the deep-source exception, named. Two characters.
