# Get diameter — memory room

> Medium · Trees / Trees · pattern: Post-order diameter · O(n)
> Folder: `problems/stairwell-landing/badger/prep-trees-get-diameter/` · legacy plate: `memory-scenes/problems/trees/prep-trees-get-diameter.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given the root of a binary tree, return its diameter: the number of edges on the longest path between any two nodes (0 for an empty or single-node tree).
- **Idea:** Longest path bends through a node = leftHeight + rightHeight.
- **Recipe:** height dfs; best=max(best,L+R); return 1+max(L,R)
- **Equation:** best = max(best, L + R)
- **Tags:** tree · **Shared code:** guard-empty, node-struct, running-best

## The turn (five words)
**Left height plus right height**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "prep-trees-get-diameter",
  "setting": "stairwell-landing",
  "kit": "badger",
  "settingLine": "Split stairwell with the exact five-node tree and a highlighted longest route.",
  "anchor": {
    "owner": "badger",
    "beacon": null,
    "performer": null,
    "action": "Badger traces the path from node 4 through 2 and 1 to node 3.",
    "face": "Determination: brows down and in, lids narrowed, lower lip over a set jaw, head low, weight on the front paw, pickaxe mid-swing."
  },
  "support": [],
  "cast": [
    "bruno"
  ],
  "witness": {
    "human": "bruno",
    "doing": "full height on the landing above, palm flat on its rail, one flight rising over his head and one dropping below his boots",
    "face": "Protective frown: brows down, mouth pressed tight, stance widened, weight dropped, chest turned to the stretching handrail."
  },
  "null_marker": null,
  "data": "Tree [1,2,3,4,5] → diameter 3 edges along 4→2→1→3.",
  "modifiers": [],
  "props": [],
  "turn": "Left height plus right height",
  "oddity": "The handrail bends over Badger's head from one flight's deepest step to the other's, stretching taut as the peg jumps up its post.",
  "tone": {
    "register": "quiet suspense",
    "intensity": "subtle",
    "light": "one lamp pool on the middle landing, the flights above and below fading into cool shadow, air still",
    "deepSource": true
  },
  "climb": {
    "complexity": "O(n)"
  },
  "trap": "Call a fresh height() from inside every node's visit, recomputing the same depths and turning one pass into O(n squared).",
  "probe": {
    "room": "stairwell with tree 1 / 2,3 / 4,5 under 2",
    "who": "a miner badger between two flights with a basket of pebbles at each foot, a big man measuring the well above",
    "impossible": "the three-edge route across both branches lighting up",
    "means": "at each node the bend is left height plus right height; keep the largest and return one plus the taller side"
  },
  "notes": "Both views show the published tree and diameter of three edges. The previous pebble-basket counts and four-notch peg conflicted with this example."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`stairwell-landing`](../../../../assets/settings/stairwell-landing/prompt.md) — Stairwell landing
- Anchor owner: [BADGER](../../../../memory-language/characters/badger/badger.md)
- Witness: [BRUNO](../../../../memory-language/characters/bruno/bruno.md)
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — warm amber, 2 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_322 words after the style block, budget 415. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Split stairwell with the exact five-node tree and a highlighted longest route.

[OWNER:BADGER] Badger the miner — stocky badger, black-and-white striped face, yellow hard hat with a round headlamp, brown canvas overalls over grey fur, short pickaxe, small paws, big flat feet; stop-motion puppet chibi proportions; no other light on him. — Badger traces the path from node 4 through 2 and 1 to node 3.; Determination: brows down and in, lids narrowed, lower lip over a set jaw, head low, weight on the front paw, pickaxe mid-swing.

[WITNESS:BRUNO] Bruno — bald muscular man, full beard, black tee printed "UNO"; the biggest frame; stop-motion puppet chibi proportions. — full height on the landing above, palm flat on its rail, one flight rising over his head and one dropping below his boots; Protective frown: brows down, mouth pressed tight, stance widened, weight dropped, chest turned to the stretching handrail.

[DATA] Tree [1,2,3,4,5] → diameter 3 edges along 4→2→1→3.

[ODDITY] The handrail bends over Badger's head from one flight's deepest step to the other's, stretching taut as the peg jumps up its post.

[TONE] quiet suspense, subtle: one lamp pool on the middle landing, the flights above and below fading into cool shadow, air still. The single primary source sits deep in the room, not at the door (deep-source exception, named). Only BRUNO reacts; every other character holds their calm working expression.

[RUG] warm amber rug with 2 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one straight diagonal run of evenly spaced garden steps (O(n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Call a fresh height() from inside every node's visit, recomputing the same depths and turning one pass into O(n squared).)
```

## Recall probe (§15)
1. **Which room?** stairwell with tree 1 / 2,3 / 4,5 under 2
2. **Who is in it, doing what?** a miner badger between two flights with a basket of pebbles at each foot, a big man measuring the well above
3. **What is impossible?** the three-edge route across both branches lighting up
4. **What does it mean?** at each node the bend is left height plus right height; keep the largest and return one plus the taller side

## Encoder notes
Both views show the published tree and diameter of three edges. The previous pebble-basket counts and four-notch peg conflicted with this example.
