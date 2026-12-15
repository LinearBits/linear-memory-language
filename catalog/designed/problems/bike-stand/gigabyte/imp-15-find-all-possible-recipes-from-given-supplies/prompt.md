# Find All Possible Recipes from Given Supplies — memory room

> Medium · Graphs / Reference problems · pattern: Topological sort (Kahn's) · O(V+E)
> Folder: `problems/bike-stand/gigabyte/imp-15-find-all-possible-recipes-from-given-supplies/` · legacy plate: `memory-scenes/problems/graphs/imp-15-find-all-possible-recipes-from-given-supplies.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given n recipe names, where ingredients[i] lists everything recipes[i] needs, and a list of supplies available in unlimited amounts, return every recipe you can create, in any order. A recipe's ingredients may include other recipes, which become available once you have made them.
- **Idea:** Point each ingredient at the recipes that need it; peel recipes whose in-degree hits zero, so recipes caught in a cycle are never made.
- **Recipe:** Topological sort (Kahn's); Point each ingredient at the recipes that need it; peel recipes whose in-degree hits zero, so recipes caught in a cycle are never made
- **Tags:** graph, topological-sort, bfs · **Shared code:** guard-empty, dequeue, enqueue

## The turn (five words)
**Zero strings pulling means buildable.**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "imp-15-find-all-possible-recipes-from-given-supplies",
  "setting": "bike-stand",
  "kit": "gigabyte",
  "settingLine": "Kitchen-yard workshop: a half-built bicycle in its stand behind a bench of yeast, flour, meat, bread, and sandwich.",
  "anchor": {
    "owner": "gigabyte",
    "beacon": null,
    "performer": null,
    "action": "Just landed beside the stand; his first ring assembles bread from yeast and flour, and the next lifts sandwich from bread and meat.",
    "face": "Hunger-joy — mouth wide open in a grin, eyes crescent, belly forward, claws spread at the landing, rings spreading."
  },
  "support": [],
  "cast": [
    "tya"
  ],
  "witness": {
    "human": "tya",
    "doing": "beside the ingredient bench, a spanner held forgotten at her hip",
    "face": "Shock — O-mouth, round eyes, whole body twisted toward the newly assembled sandwich, up on her toes."
  },
  "null_marker": null,
  "data": "Published example: supplies yeast, flour, meat; bread needs yeast and flour, then sandwich needs bread and meat. Both recipes are made in that order.",
  "modifiers": [],
  "props": [],
  "turn": "Zero strings pulling means buildable.",
  "oddity": "Gigabyte's first ring assembles bread from yeast and flour; his next ring treats that finished bread as a fresh supply for sandwich with meat.",
  "tone": {
    "register": "steady craft",
    "intensity": "medium",
    "light": "Warm even door-side wash through the open yard door, sawdust hanging in the air, shadows short.",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(V+E)"
  },
  "trap": "Loop over every recipe again and again until a full pass adds nothing new.",
  "probe": {
    "room": "the bike stand behind a kitchen bench of ingredients and two recipes",
    "who": "a lizard whose ground ripples make bread first and sandwich second",
    "impossible": "finished bread immediately becomes a supply for the next recipe",
    "means": "queue the supplies, decrement each recipe's ingredient count, and take a recipe the moment its count hits zero."
  },
  "notes": "Kahn's BFS fires Gigabyte and topological sort mandates the bike stand. The queued supplies unlock bread, which then unlocks sandwich. Gigabyte anchors; Tya witnesses the two successive recipe tiers."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`bike-stand`](../../../../assets/settings/bike-stand/prompt.md) — The bike assembly stand
- Anchor owner: [GIGABYTE](../../../../memory-language/characters/gigabyte/gigabyte.md)
- Witness: [TYA](../../../../memory-language/characters/tya/tya.md)
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — warm amber, 2 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_328 words after the style block, budget 415. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Kitchen-yard workshop: a half-built bicycle in its stand behind a bench of yeast, flour, meat, bread, and sandwich.

[OWNER:GIGABYTE] Gigabyte — chubby teal lizard-dinosaur, purple spines down the back, green glowing belly plate with a faint falling-dot pattern (no glyphs, no static, a soft self-glow that lights nothing), short arms, thick tail, crescent eyes; stop-motion puppet chibi proportions. — Just landed beside the stand; his first ring assembles bread from yeast and flour, and the next lifts sandwich from bread and meat.; Hunger-joy — mouth wide open in a grin, eyes crescent, belly forward, claws spread at the landing, rings spreading.

[WITNESS:TYA] Tya — small girl, high ponytail, pink hoodie open over a tee printed with a single letter T; round face, big dark eyes; the smallest frame; stop-motion puppet chibi proportions. — beside the ingredient bench, a spanner held forgotten at her hip; Shock — O-mouth, round eyes, whole body twisted toward the newly assembled sandwich, up on her toes.

[DATA] Published example: supplies yeast, flour, meat; bread needs yeast and flour, then sandwich needs bread and meat. Both recipes are made in that order.

[ODDITY] Gigabyte's first ring assembles bread from yeast and flour; his next ring treats that finished bread as a fresh supply for sandwich with meat.

[TONE] steady craft, medium: Warm even door-side wash through the open yard door, sawdust hanging in the air, shadows short. Only TYA reacts; every other character holds their calm working expression.

[RUG] warm amber rug with 2 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one straight diagonal run of evenly spaced garden steps (O(n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Loop over every recipe again and again until a full pass adds nothing new.)
```

## Recall probe (§15)
1. **Which room?** the bike stand behind a kitchen bench of ingredients and two recipes
2. **Who is in it, doing what?** a lizard whose ground ripples make bread first and sandwich second
3. **What is impossible?** finished bread immediately becomes a supply for the next recipe
4. **What does it mean?** queue the supplies, decrement each recipe's ingredient count, and take a recipe the moment its count hits zero.

## Encoder notes
Kahn's BFS fires Gigabyte and topological sort mandates the bike stand. The queued supplies unlock bread, which then unlocks sandwich. Gigabyte anchors; Tya witnesses the two successive recipe tiers.
