# N-ary tree diameter — memory room

> Medium · Trees / Trees · pattern: N-ary tree diameter via top-2 heights · O(n·h)
> Folder: `problems/stairwell-landing/badger/prep-trees-nary-tree-diameter/` · legacy plate: `memory-scenes/problems/trees/prep-trees-nary-tree-diameter.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given the root of an N-ary tree, return its diameter: the number of edges on the longest path between any two nodes (0 for an empty or single-node tree).
- **Idea:** Through a node = its two tallest child heights + 2; also check child diameters.
- **Recipe:** top1 + top2 + 2, compared against max child diameter
- **Tags:** tree · **Shared code:** guard-empty, node-struct, running-best

## The turn (five words)
**two tallest children, joined through**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "prep-trees-nary-tree-diameter",
  "setting": "stairwell-landing",
  "kit": "badger",
  "settingLine": "Brick stairwell with a six-node tree board and a red five-edge diameter route.",
  "anchor": {
    "owner": "badger",
    "beacon": null,
    "performer": null,
    "action": "The miner badger traces the complete path from 6 through the root to 5.",
    "face": "Determination — pickaxe mid-swing, brows down and in, lids narrowed, lower lip over set jaw, head low, weight on front paw."
  },
  "support": [
    {
      "owner": null,
      "beacon": null,
      "performer": "bruno",
      "doing": "Standing full height on the landing below, boot on its first step, palm flat on that landing's iron rail, a flight rising above his head",
      "face": "Measuring stillness — full height, chin lifted, palm flat on the rail, gaze running up the well, weight even."
    }
  ],
  "cast": [
    "bruno",
    "tya"
  ],
  "witness": {
    "human": "tya",
    "doing": "One pace inside on the side wall at the plate's near edge, a numeral tile held against her chest",
    "face": "Shock — O-mouth, round eyes, whole body twisted toward the welded arch overhead."
  },
  "null_marker": null,
  "data": "Binary-indexed sample [1,2,3,4,null,5,null,6] forms edges 1–2, 1–3, 2–4, 3–5, 4–6. Diameter 6→4→2→1→3→5 is 5 edges.",
  "modifiers": [],
  "props": [],
  "turn": "two tallest children, joined through",
  "oddity": "The two tallest flights below have bent toward each other and welded into one arch over Badger's head, treads running straight through.",
  "tone": {
    "register": "warm triumph",
    "intensity": "medium",
    "light": "Golden-hour light raking across the landing from a tall stair window, dust motes drifting through the arch.",
    "deepSource": true
  },
  "climb": {
    "complexity": "O(n)"
  },
  "trap": "Assume the diameter passes through the root — the longest path can sit entirely inside one child's subtree.",
  "probe": {
    "room": "brick stairwell with a six-node diameter board",
    "who": "a miner badger at the landing lip, every child flight trenched below him",
    "impossible": "one red route spans the complete tree from leaf 6 to leaf 5",
    "means": "height each child; through a node it is the two tallest heights + 2, checked against each child's own diameter"
  },
  "notes": "Both views inspected full-size against Example 1. The initially generated image highlighted only four edges; it was rejected and corrected to show the complete five-edge route."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`stairwell-landing`](../../../../assets/settings/stairwell-landing/prompt.md) — Stairwell landing
- Anchor owner: [BADGER](../../../../memory-language/characters/badger/badger.md)
- Witness: [TYA](../../../../memory-language/characters/tya/tya.md)
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — warm amber, 2 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_329 words after the style block, budget 490. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Brick stairwell with a six-node tree board and a red five-edge diameter route.

[OWNER:BADGER] Badger the miner — stocky badger, black-and-white striped face, yellow hard hat with a round headlamp, brown canvas overalls over grey fur, short pickaxe, small paws, big flat feet; stop-motion puppet chibi proportions; no other light on him. — The miner badger traces the complete path from 6 through the root to 5.; Determination — pickaxe mid-swing, brows down and in, lids narrowed, lower lip over set jaw, head low, weight on front paw.

[WITNESS:TYA] Tya — small girl, high ponytail, pink hoodie open over a tee printed with a single letter T; round face, big dark eyes; the smallest frame; stop-motion puppet chibi proportions. — One pace inside on the side wall at the plate's near edge, a numeral tile held against her chest; Shock — O-mouth, round eyes, whole body twisted toward the welded arch overhead.

[DATA] Binary-indexed sample [1,2,3,4,null,5,null,6] forms edges 1–2, 1–3, 2–4, 3–5, 4–6. Diameter 6→4→2→1→3→5 is 5 edges.

[ODDITY] The two tallest flights below have bent toward each other and welded into one arch over Badger's head, treads running straight through.

[TONE] warm triumph, medium: Golden-hour light raking across the landing from a tall stair window, dust motes drifting through the arch. The single primary source sits deep in the room, not at the door (deep-source exception, named). Only TYA reacts; every other character holds their calm working expression.

[RUG] warm amber rug with 2 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one straight diagonal run of evenly spaced garden steps (O(n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Assume the diameter passes through the root — the longest path can sit entirely inside one child's subtree.)
```

## Recall probe (§15)
1. **Which room?** brick stairwell with a six-node diameter board
2. **Who is in it, doing what?** a miner badger at the landing lip, every child flight trenched below him
3. **What is impossible?** one red route spans the complete tree from leaf 6 to leaf 5
4. **What does it mean?** height each child; through a node it is the two tallest heights + 2, checked against each child's own diameter

## Encoder notes
Both views inspected full-size against Example 1. The initially generated image highlighted only four edges; it was rejected and corrected to show the complete five-edge route.
