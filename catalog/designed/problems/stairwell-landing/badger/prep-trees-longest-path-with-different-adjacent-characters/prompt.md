# Longest Path With Different Adjacent Characters — memory room

> Hard · Trees / Trees · pattern: DFS tracking top-2 child contributions · O(n)
> Folder: `problems/stairwell-landing/badger/prep-trees-longest-path-with-different-adjacent-characters/` · legacy plate: `memory-scenes/problems/trees/prep-trees-longest-path-with-different-adjacent-characters.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given a tree of n nodes rooted at node 0 (parent[i] is the parent of node i, and parent[0] = −1) and a string s where s[i] is the letter of node i, return the number of nodes on the longest path in which no two adjacent nodes have the same letter.
- **Idea:** DFS: for each node, track the two longest child contributions where `s[child] != s[node]`.
- **Recipe:** DFS: for each node, track the two longest child contributions where `s[child] != s[node]`; Path through node = `max1 + max2 + 1`; return `max1 + 1` upward
- **Equation:** node = max1 + max2 + 1
- **Tags:** tree, dfs · **Shared code:** enqueue, running-best

## The turn (five words)
**same letter breaks the chain**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "prep-trees-longest-path-with-different-adjacent-characters",
  "setting": "stairwell-landing",
  "kit": "badger",
  "settingLine": "Stone stairwell with a six-node indexed letter tree carved into the central wall.",
  "anchor": {
    "owner": "badger",
    "beacon": null,
    "performer": null,
    "action": "The miner badger points to the lit a→b→c path while repeated-letter branches are barred.",
    "face": "Determination — pickaxe mid-swing, brows down and in, lids narrowed, lower lip over set jaw, head low, weight on front paw."
  },
  "support": [
    {
      "owner": "buffer",
      "beacon": null,
      "performer": null,
      "doing": "Laying the next single-letter tile into a landing niche, a trail of tile footprints along the treads behind him",
      "face": "Unbothered serenity — half-lidded eyes, tiny closed smile, deliberate hands setting the tile perfectly straight."
    },
    {
      "owner": null,
      "beacon": null,
      "performer": "h",
      "doing": "Standing full height on the landing above, boot on its first step, palm flat on that landing's rail, a flight rising over his head",
      "face": "Measuring stillness — full height, chin lifted, palm flat on the rail, gaze running up the well, weight even."
    }
  ],
  "cast": [
    "h",
    "leo"
  ],
  "witness": {
    "human": "leo",
    "doing": "Mid-depth beside the crumbling flight's mouth, a spare letter tile in his hands",
    "face": "Caught thinking — brows up, mouth flattened, finger to chin, head and shoulders tipped toward the crumbling flight, weight rocked back."
  },
  "null_marker": null,
  "data": "parent [-1,0,0,1,1,2], s=abacbe: 0:a children 1:b and 2:a; 1:b children 3:c and 4:b; 2:a child 5:e. Longest valid path has 3 nodes.",
  "modifiers": [],
  "props": [],
  "turn": "same letter breaks the chain",
  "oddity": "In the next flight over, every tread repeating the letter above it crumbles to sand the moment Badger's trench reaches its mouth.",
  "tone": {
    "register": "quiet suspense",
    "intensity": "medium",
    "light": "One pool of Badger's headlamp light in a dim stone well, long shadows climbing the flights.",
    "deepSource": true
  },
  "climb": {
    "complexity": "O(n)"
  },
  "trap": "Take the two tallest child returns regardless of letter — a child sharing its parent's character can never join the path.",
  "probe": {
    "room": "stone stairwell with a six-node letter tree",
    "who": "a miner badger trenching one flight down, a tortoise laying letter tiles",
    "impossible": "the same-letter edges show red barriers while the a-b-c route glows",
    "means": "DFS post-order; keep the two longest child returns whose letter differs; path through a node is max1 + max2 + 1"
  },
  "notes": "Both views inspected full-size against Example 1. Exact six indexed letters, five edges, crossed equal-letter edges and result 3 nodes. Density overflow: two fired owners, the mandatory depth-scale body and one witness justify four characters."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`stairwell-landing`](../../../../assets/settings/stairwell-landing/prompt.md) — Stairwell landing
- Anchor owner: [BADGER](../../../../memory-language/characters/badger/badger.md)
- Support owner: [BUFFER](../../../../memory-language/characters/buffer/buffer.md)
- Witness: [LEO](../../../../memory-language/characters/leo/leo.md)
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — deep red, 3 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_380 words after the style block, budget 565. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Stone stairwell with a six-node indexed letter tree carved into the central wall.

[OWNER:BADGER] Badger the miner — stocky badger, black-and-white striped face, yellow hard hat with a round headlamp, brown canvas overalls over grey fur, short pickaxe, small paws, big flat feet; stop-motion puppet chibi proportions; no other light on him. — The miner badger points to the lit a→b→c path while repeated-letter branches are barred.; Determination — pickaxe mid-swing, brows down and in, lids narrowed, lower lip over set jaw, head low, weight on front paw.

[OWNER:BUFFER] Buffer — green tortoise, round glasses, grey cap reading "BUFFERING…", patterned shell, deliberate hands; stop-motion puppet chibi proportions. — Laying the next single-letter tile into a landing niche, a trail of tile footprints along the treads behind him; Unbothered serenity — half-lidded eyes, tiny closed smile, deliberate hands setting the tile perfectly straight.

[WITNESS:LEO] Leo — eight-year-old boy, huge round glasses, olive jacket, oversized boots; small frame; stop-motion puppet chibi proportions. — Mid-depth beside the crumbling flight's mouth, a spare letter tile in his hands; Caught thinking — brows up, mouth flattened, finger to chin, head and shoulders tipped toward the crumbling flight, weight rocked back.

[DATA] parent [-1,0,0,1,1,2], s=abacbe: 0:a children 1:b and 2:a; 1:b children 3:c and 4:b; 2:a child 5:e. Longest valid path has 3 nodes.

[ODDITY] In the next flight over, every tread repeating the letter above it crumbles to sand the moment Badger's trench reaches its mouth.

[TONE] quiet suspense, medium: One pool of Badger's headlamp light in a dim stone well, long shadows climbing the flights. The single primary source sits deep in the room, not at the door (deep-source exception, named). Only LEO reacts; every other character holds their calm working expression.

[RUG] deep red rug with 3 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one straight diagonal run of evenly spaced garden steps (O(n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Take the two tallest child returns regardless of letter — a child sharing its parent's character can never join the path.)
```

## Recall probe (§15)
1. **Which room?** stone stairwell with a six-node letter tree
2. **Who is in it, doing what?** a miner badger trenching one flight down, a tortoise laying letter tiles
3. **What is impossible?** the same-letter edges show red barriers while the a-b-c route glows
4. **What does it mean?** DFS post-order; keep the two longest child returns whose letter differs; path through a node is max1 + max2 + 1

## Encoder notes
Both views inspected full-size against Example 1. Exact six indexed letters, five edges, crossed equal-letter edges and result 3 nodes. Density overflow: two fired owners, the mandatory depth-scale body and one witness justify four characters.
