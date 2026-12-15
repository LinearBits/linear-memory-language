# Nested List Weight Sum — memory room

> Easy · Backtracking / Reference problems · pattern: DFS nested integer depth sum · O(N)
> Folder: `problems/stairwell-landing/badger/imp-38-nested-list-weight-sum/` · legacy plate: `memory-scenes/problems/backtracking/nested-list-weight-sum.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given a nested list whose elements are integers or further nested lists, return the sum of each integer multiplied by its depth, where integers in the outermost list have depth 1.
- **Idea:** An integer contributes Val*depth; a list recurses at depth+1.
- **Recipe:** DFS nested integer depth sum; An integer contributes Val*depth; a list recurses at depth+1
- **Tags:** dfs, backtracking · **Shared code:** dequeue, enqueue, prefix-sum

## The turn (five words)
**depth multiplies each integer's weight**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "imp-38-nested-list-weight-sum",
  "setting": "stairwell-landing",
  "kit": "badger",
  "settingLine": "A stone stairwell whose staircase splits at every landing, each landing carrying a chest-high pebble niche.",
  "anchor": {
    "owner": "badger",
    "beacon": null,
    "performer": null,
    "action": "Tunneling through the two-depth nested list, assigning each integer a weight equal to its nesting depth.",
    "face": "Determination — brows down and in, lids narrowed, lower lip over a set jaw, head low, weight on the front paw, pickaxe mid-swing."
  },
  "support": [
    {
      "owner": null,
      "beacon": null,
      "performer": "h",
      "doing": "standing full height on the middle landing, palm flat on its rail, a flight rising above his head and one dropping below his boots",
      "face": "Measuring stillness — chin lifted, gaze running up the well, palm flat on the landing rail, spine straight, weight even."
    }
  ],
  "cast": [
    "h",
    "leo"
  ],
  "witness": {
    "human": "leo",
    "doing": "one pace in on the side wall at the plate's near edge, a lantern hook in both hands",
    "face": "Caught thinking — brows up, mouth flattened, finger to chin, head and shoulders tipped toward the swelling pebbles, weight rocked back."
  },
  "null_marker": null,
  "data": "Nested list [[1,1],2,[1,1]]. Four 1s at depth 2 and one 2 at depth 1: (1+1)×2 + 2×1 + (1+1)×2 = 10.",
  "modifiers": [
    {
      "name": "running total or prefix accumulation",
      "where": "a small graduated glass measure clipped at Badger's hip, its level risen one step per landing he has passed"
    }
  ],
  "props": [
    {
      "id": "landing-niche-value",
      "where": "each landing's chest-high niche holds that level's pebbles — the integers compared at the node"
    },
    {
      "id": "rail-end-cap",
      "where": "the deepest landing's handrail ends in a rounded cap on a short newel post, plain floor beyond — the base case"
    }
  ],
  "turn": "depth multiplies each integer's weight",
  "oddity": "Each depth-two 1 gains twice its face value while the standalone depth-one 2 keeps weight one.",
  "tone": {
    "register": "hushed wonder",
    "intensity": "theatrical",
    "light": "Cool dim well; Badger's headlamp the single primary source pooling on the deepest landing, dust hanging still.",
    "deepSource": true
  },
  "climb": {
    "complexity": "O(N)"
  },
  "trap": "Flatten the nested list first and lose the depth each integer had to be weighted by.",
  "probe": {
    "room": "the split stairwell with a pebble niche on every landing",
    "who": "a miner badger tunneling down one flight, a tall man measuring the well at full height",
    "impossible": "the pebbles swelling one size per landing, the deepest ones outgrowing their niche",
    "means": "recurse into each nested list at depth+1 and add value times depth"
  },
  "notes": "Reference solution walks children recursively — DFS fires, so Badger MUST appear; exactly one anchor-grade rule fires, so Badger anchors (§4.1) and the walk-beats-choice tiebreak is not needed. Setting is the tree room because the nested list IS a tree and depth is the invariant; §5 Tree row forces one depth-scale body, cast H for the adult frame and height (fastest read, no neighbour stars him). No maze, so no trench: Badger drives his tunnel down the flights. Accumulation modifier staged handless at his hip (never a basket). Reaction goes to a cast witness (rule 2) — Badger keeps his fixed determination. Three characters: Badger, H, Leo."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`stairwell-landing`](../../../../assets/settings/stairwell-landing/prompt.md) — Stairwell landing
- Anchor owner: [BADGER](../../../../memory-language/characters/badger/badger.md)
- Witness: [LEO](../../../../memory-language/characters/leo/leo.md)
- Prop: [`landing-niche-value`](../../../../assets/props/landing-niche-value/prompt.md) — node.val — the value compared at the node
- Prop: [`rail-end-cap`](../../../../assets/props/rail-end-cap/prompt.md) — null child / base case
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — soft green, 1 stripe
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_393 words after the style block, budget 490. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] A stone stairwell whose staircase splits at every landing, each landing carrying a chest-high pebble niche.

[OWNER:BADGER] Badger the miner — stocky badger, black-and-white striped face, yellow hard hat with a round headlamp, brown canvas overalls over grey fur, short pickaxe, small paws, big flat feet; stop-motion puppet chibi proportions; no other light on him. — Tunneling through the two-depth nested list, assigning each integer a weight equal to its nesting depth.; Determination — brows down and in, lids narrowed, lower lip over a set jaw, head low, weight on the front paw, pickaxe mid-swing.

[WITNESS:LEO] Leo — eight-year-old boy, huge round glasses, olive jacket, oversized boots; small frame; stop-motion puppet chibi proportions. — one pace in on the side wall at the plate's near edge, a lantern hook in both hands; Caught thinking — brows up, mouth flattened, finger to chin, head and shoulders tipped toward the swelling pebbles, weight rocked back.

[MODIFIERS] running total or prefix accumulation: a small graduated glass measure clipped at Badger's hip, its level risen one step per landing he has passed · landing-niche-value: each landing's chest-high niche holds that level's pebbles — the integers compared at the node · rail-end-cap: the deepest landing's handrail ends in a rounded cap on a short newel post, plain floor beyond — the base case

[DATA] Nested list [[1,1],2,[1,1]]. Four 1s at depth 2 and one 2 at depth 1: (1+1)×2 + 2×1 + (1+1)×2 = 10.

[ODDITY] Each depth-two 1 gains twice its face value while the standalone depth-one 2 keeps weight one.

[TONE] hushed wonder, theatrical: Cool dim well; Badger's headlamp the single primary source pooling on the deepest landing, dust hanging still. The single primary source sits deep in the room, not at the door (deep-source exception, named). Only LEO reacts; every other character holds their calm working expression.

[RUG] soft green rug with 1 border stripe, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one straight diagonal run of evenly spaced garden steps (O(n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Flatten the nested list first and lose the depth each integer had to be weighted by.)
```

## Recall probe (§15)
1. **Which room?** the split stairwell with a pebble niche on every landing
2. **Who is in it, doing what?** a miner badger tunneling down one flight, a tall man measuring the well at full height
3. **What is impossible?** the pebbles swelling one size per landing, the deepest ones outgrowing their niche
4. **What does it mean?** recurse into each nested list at depth+1 and add value times depth

## Encoder notes
Reference solution walks children recursively — DFS fires, so Badger MUST appear; exactly one anchor-grade rule fires, so Badger anchors (§4.1) and the walk-beats-choice tiebreak is not needed. Setting is the tree room because the nested list IS a tree and depth is the invariant; §5 Tree row forces one depth-scale body, cast H for the adult frame and height (fastest read, no neighbour stars him). No maze, so no trench: Badger drives his tunnel down the flights. Accumulation modifier staged handless at his hip (never a basket). Reaction goes to a cast witness (rule 2) — Badger keeps his fixed determination. Three characters: Badger, H, Leo.
