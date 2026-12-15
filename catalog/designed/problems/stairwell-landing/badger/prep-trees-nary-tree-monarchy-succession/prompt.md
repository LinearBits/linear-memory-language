# Monarchy succession order — memory room

> Hard · Trees / Trees · pattern: Tree build + iterative pre-order · O(n)
> Folder: `problems/stairwell-landing/badger/prep-trees-nary-tree-monarchy-succession/` · legacy plate: `memory-scenes/problems/trees/prep-trees-nary-tree-monarchy-succession.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given lines where each line is a parent's name followed by their children's names in birth order (the first line starts with the monarch, and every other person is listed as a child exactly once), return the order of succession: the monarch, then each child's entire line of descent in birth order — a preorder walk of the family tree.
- **Idea:** Parse parent->children lines into a map, then iterative pre-order of names.
- **Recipe:** buildMonarchyMap -> pre-order stack (push successors reversed)
- **Tags:** tree · **Shared code:** guard-empty, dequeue, enqueue

## The turn (five words)
**heir first, then their descendants**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "prep-trees-nary-tree-monarchy-succession",
  "setting": "stairwell-landing",
  "kit": "badger",
  "settingLine": "Palace stairwell with a six-person family tree board and a succession banner.",
  "anchor": {
    "owner": "badger",
    "beacon": null,
    "performer": null,
    "action": "The miner badger points to the eldest branch while the succession banner follows preorder.",
    "face": "Determination — pickaxe mid-swing, brows down and in, lids narrowed, lower lip over set jaw, head low, weight on front paw."
  },
  "support": [
    {
      "owner": "buffer",
      "beacon": null,
      "performer": null,
      "doing": "At the pegboard alcove, laying split name tiles onto a short rail, low blank spacer tiles standing between the fields",
      "face": "Unbothered serenity — half-lidded eyes, tiny closed smile, deliberate hands setting each name tile perfectly straight."
    },
    {
      "owner": null,
      "beacon": null,
      "performer": "h",
      "doing": "Standing full height on the monarch's landing, boot on its first step, palm flat on that landing's rail, a flight above his head and one below",
      "face": "Measuring stillness — full height, chin lifted, palm flat on the rail, gaze running up the well, weight even."
    }
  ],
  "cast": [
    "h",
    "tya"
  ],
  "witness": {
    "human": "tya",
    "doing": "One pace inside on the side wall at the plate's near edge, an empty name plate in both hands",
    "face": "Shock — O-mouth, round eyes, whole body twisted toward the crown leaping to the next name plate."
  },
  "null_marker": null,
  "data": "Lines king alice bob; alice carol dave; bob erin make the order king→alice→carol→dave→bob→erin.",
  "modifiers": [
    {
      "name": "reversal",
      "where": "the row of heir plates waiting on the landing stands turned about, every plate facing back the way it came"
    }
  ],
  "props": [],
  "turn": "heir first, then their descendants",
  "oddity": "The crown leaves each newel Badger's trench passes and reappears on the very next name plate, the plates behind it going blank.",
  "tone": {
    "register": "quiet suspense",
    "intensity": "theatrical",
    "light": "A single candle sconce at the monarch's landing, its pool crawling after the crown, everything beyond in shadow.",
    "deepSource": true
  },
  "climb": {
    "complexity": "O(n)"
  },
  "trap": "Read the succession off the map's insertion order — the order is a pre-order walk of the tree, not the order the lines arrived.",
  "probe": {
    "room": "palace stairwell with a six-person named family tree",
    "who": "a miner badger trenching the eldest heir's flight, a tortoise splitting name tiles",
    "impossible": "the crown's order traverses each heir's descendants before moving to the next sibling",
    "means": "parse parent-and-children lines into a name map, then pre-order the tree with a stack, children pushed reversed"
  },
  "notes": "Both images inspected at full size against Example 1: six distinct names, five parent-child edges, and exact preorder succession. Density overflow: the four-character cast is justified by two fired owners, the mandatory depth-scale body, and the reaction witness."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`stairwell-landing`](../../../../assets/settings/stairwell-landing/prompt.md) — Stairwell landing
- Anchor owner: [BADGER](../../../../memory-language/characters/badger/badger.md)
- Support owner: [BUFFER](../../../../memory-language/characters/buffer/buffer.md)
- Witness: [TYA](../../../../memory-language/characters/tya/tya.md)
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — deep red, 3 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_414 words after the style block, budget 565. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Palace stairwell with a six-person family tree board and a succession banner.

[OWNER:BADGER] Badger the miner — stocky badger, black-and-white striped face, yellow hard hat with a round headlamp, brown canvas overalls over grey fur, short pickaxe, small paws, big flat feet; stop-motion puppet chibi proportions; no other light on him. — The miner badger points to the eldest branch while the succession banner follows preorder.; Determination — pickaxe mid-swing, brows down and in, lids narrowed, lower lip over set jaw, head low, weight on front paw.

[OWNER:BUFFER] Buffer — green tortoise, round glasses, grey cap reading "BUFFERING…", patterned shell, deliberate hands; stop-motion puppet chibi proportions. — At the pegboard alcove, laying split name tiles onto a short rail, low blank spacer tiles standing between the fields; Unbothered serenity — half-lidded eyes, tiny closed smile, deliberate hands setting each name tile perfectly straight.

[WITNESS:TYA] Tya — small girl, high ponytail, pink hoodie open over a tee printed with a single letter T; round face, big dark eyes; the smallest frame; stop-motion puppet chibi proportions. — One pace inside on the side wall at the plate's near edge, an empty name plate in both hands; Shock — O-mouth, round eyes, whole body twisted toward the crown leaping to the next name plate.

[MODIFIERS] reversal: the row of heir plates waiting on the landing stands turned about, every plate facing back the way it came

[DATA] Lines king alice bob; alice carol dave; bob erin make the order king→alice→carol→dave→bob→erin.

[ODDITY] The crown leaves each newel Badger's trench passes and reappears on the very next name plate, the plates behind it going blank.

[TONE] quiet suspense, theatrical: A single candle sconce at the monarch's landing, its pool crawling after the crown, everything beyond in shadow. The single primary source sits deep in the room, not at the door (deep-source exception, named). Only TYA reacts; every other character holds their calm working expression.

[RUG] deep red rug with 3 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one straight diagonal run of evenly spaced garden steps (O(n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Read the succession off the map's insertion order — the order is a pre-order walk of the tree, not the order the lines arrived.)
```

## Recall probe (§15)
1. **Which room?** palace stairwell with a six-person named family tree
2. **Who is in it, doing what?** a miner badger trenching the eldest heir's flight, a tortoise splitting name tiles
3. **What is impossible?** the crown's order traverses each heir's descendants before moving to the next sibling
4. **What does it mean?** parse parent-and-children lines into a name map, then pre-order the tree with a stack, children pushed reversed

## Encoder notes
Both images inspected at full size against Example 1: six distinct names, five parent-child edges, and exact preorder succession. Density overflow: the four-character cast is justified by two fired owners, the mandatory depth-scale body, and the reaction witness.
