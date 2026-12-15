# Sum of nodes — memory room

> Easy · Trees / Trees · pattern: DFS sum · O(n)
> Folder: `problems/stairwell-landing/badger/prep-trees-sum-of-nodes/` · legacy plate: `memory-scenes/problems/trees/prep-trees-sum-of-nodes.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given the root of a binary tree, return the sum of all its node values, or 0 if the tree is empty.
- **Idea:** Total = value + left total + right total.
- **Recipe:** nil->0; val+sum(L)+sum(R)
- **Tags:** tree, dfs · **Shared code:** guard-empty, dequeue, enqueue, node-struct, prefix-sum

## The turn (five words)
**Value plus both children's totals.**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "prep-trees-sum-of-nodes",
  "setting": "stairwell-landing",
  "kit": "badger",
  "settingLine": "Warm timber stairwell with a seven-node tree and a glowing total of 28.",
  "anchor": {
    "owner": "badger",
    "beacon": null,
    "performer": null,
    "action": "Badger collects the values of all seven nodes and records their sum.",
    "face": "Determination — brows down and in, lids narrowed, lower lip out over a set jaw, head low, weight forward."
  },
  "support": [
    {
      "owner": null,
      "beacon": null,
      "performer": "bruno",
      "doing": "at full height on the top landing, boot on the first tread, palm flat on the rail, facing up the well — the room's depth unit",
      "face": "Measuring stillness — chin lifted, spine straight, mouth closed, gaze running up the well, palm flat on the rail"
    }
  ],
  "cast": [
    "bruno",
    "ben"
  ],
  "witness": {
    "human": "ben",
    "doing": "one pace in on the side wall at the plate's near edge, donut in one hand",
    "face": "Wide-eyed surprise — brows shot up, round eyes, mouth open, head and chest snapped toward the pebbles pouring uphill, grip loosened"
  },
  "null_marker": null,
  "data": "Tree [1,2,3,4,5,6,7] → 1+2+3+4+5+6+7=28.",
  "modifiers": [],
  "props": [],
  "turn": "Value plus both children's totals.",
  "oddity": "The two baskets on the capped landings below tip themselves and pour their pebbles uphill through the air into the basket at Badger's boot.",
  "tone": {
    "register": "warm triumph",
    "intensity": "medium",
    "light": "golden late light falling down the well, motes lifting, the oak treads warm",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(n)"
  },
  "trap": null,
  "probe": {
    "room": "stairwell with perfect seven-node tree 1 / 2,3 / 4,5,6,7",
    "who": "a miner badger tipping two baskets into one, a big man measuring the well, a big kid on the side wall",
    "impossible": "golden streams from all seven nodes joining at the sum of 28",
    "means": "nil returns zero; a node returns its own value plus the sum returned by each child"
  },
  "notes": "Both views show every published node and the correct 28 result. The old scene showed unrelated pebble counts and no complete input tree."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`stairwell-landing`](../../../../assets/settings/stairwell-landing/prompt.md) — Stairwell landing
- Anchor owner: [BADGER](../../../../memory-language/characters/badger/badger.md)
- Witness: [BEN](../../../../memory-language/characters/ben/ben.md)
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — soft green, 1 stripe
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n)

## Render prompt — paste-ready (§12 order)

_261 words after the style block, budget 490. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Warm timber stairwell with a seven-node tree and a glowing total of 28.

[OWNER:BADGER] Badger the miner — stocky badger, black-and-white striped face, yellow hard hat with a round headlamp, brown canvas overalls over grey fur, short pickaxe, small paws, big flat feet; stop-motion puppet chibi proportions; no other light on him. — Badger collects the values of all seven nodes and records their sum.; Determination — brows down and in, lids narrowed, lower lip out over a set jaw, head low, weight forward.

[WITNESS:BEN] Ben — big kid, navy hoodie with a badge, warm grin, pink frosted donut held in one hand; broad frame; stop-motion puppet chibi proportions. — one pace in on the side wall at the plate's near edge, donut in one hand; Wide-eyed surprise — brows shot up, round eyes, mouth open, head and chest snapped toward the pebbles pouring uphill, grip loosened

[DATA] Tree [1,2,3,4,5,6,7] → 1+2+3+4+5+6+7=28.

[ODDITY] The two baskets on the capped landings below tip themselves and pour their pebbles uphill through the air into the basket at Badger's boot.

[TONE] warm triumph, medium: golden late light falling down the well, motes lifting, the oak treads warm. Only BEN reacts; every other character holds their calm working expression.

[RUG] soft green rug with 1 border stripe, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one straight diagonal run of evenly spaced garden steps (O(n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.
```

## Recall probe (§15)
1. **Which room?** stairwell with perfect seven-node tree 1 / 2,3 / 4,5,6,7
2. **Who is in it, doing what?** a miner badger tipping two baskets into one, a big man measuring the well, a big kid on the side wall
3. **What is impossible?** golden streams from all seven nodes joining at the sum of 28
4. **What does it mean?** nil returns zero; a node returns its own value plus the sum returned by each child

## Encoder notes
Both views show every published node and the correct 28 result. The old scene showed unrelated pebble counts and no complete input tree.
