# Populate next pointers to right — memory room

> Medium · Trees / Trees · pattern: Level order connect · O(n)
> Folder: `problems/stairwell-landing/gigabyte/prep-trees-populate-next-pointers-to-right/` · legacy plate: `memory-scenes/problems/trees/prep-trees-populate-next-pointers-to-right.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given the root of a perfect binary tree (every internal node has two children and all leaves are on the same level), set each node's next pointer to the node immediately to its right on the same level, or to null for the last node of each level, and return the root.
- **Idea:** Use the next-links of the current level to wire the children below.
- **Recipe:** left.Next=right; right.Next=cur.Next.Left; drop to leftmost
- **Tags:** tree · **Shared code:** guard-empty, dequeue, enqueue, node-struct, list-advance

## The turn (five words)
**This level wires the next.**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "prep-trees-populate-next-pointers-to-right",
  "setting": "stairwell-landing",
  "kit": "gigabyte",
  "settingLine": "Window-lit stairwell with seven-node tree and levelwise next links.",
  "anchor": {
    "owner": "gigabyte",
    "beacon": null,
    "performer": null,
    "action": "Gigabyte wires 2 to 3, then 4 to 5 to 6 to 7 across the next level.",
    "face": "Hunger-joy — mouth wide open in a grin, eyes crescent, belly forward, claws spread at the landing, rings spreading."
  },
  "support": [
    {
      "owner": null,
      "beacon": null,
      "performer": "bruno",
      "doing": "at full height on the middle landing, boot on the first tread, palm flat on that landing's rail, facing up the well — the room's depth unit",
      "face": "Measuring stillness — chin lifted, spine straight, mouth closed, gaze running up the well, palm flat on the rail"
    }
  ],
  "cast": [
    "bruno",
    "tya"
  ],
  "witness": {
    "human": "tya",
    "doing": "two paces in on the side wall at the plate's near edge, a loose brass rail sleeve in both hands",
    "face": "Shock — O-mouth, round eyes, whole body twisted toward the handrails clipping themselves into one another"
  },
  "null_marker": null,
  "data": "Tree [1,2,3,4,5,6,7] → four non-null next links: 2→3, 4→5, 5→6, 6→7.",
  "modifiers": [],
  "props": [],
  "turn": "This level wires the next.",
  "oddity": "Each landing's handrail stretches sideways through empty air and clips itself into the next landing's rail as his ring passes beneath.",
  "tone": {
    "register": "steady craft",
    "intensity": "medium",
    "light": "warm even wash from the tall window over the well, dust hanging still in the shaft",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(n)"
  },
  "trap": "Queue every level — the extra memory the next-links have already given you for free.",
  "probe": {
    "room": "stairwell with perfect seven-node tree and green level links",
    "who": "a teal lizard mid-landing with rings in the floor, a big man measuring the well, a girl on the side wall",
    "impossible": "horizontal links reaching right neighbors without changing tree edges",
    "means": "walk the already-wired level; each node's next reaches the cousin, so wire left.next=right and right.next=cur.next.left, then drop to the leftmost"
  },
  "notes": "Both views show the full seven-node tree and exactly four non-null next links. The old three-pebble scene did not encode the source tree or result."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`stairwell-landing`](../../../../assets/settings/stairwell-landing/prompt.md) — Stairwell landing
- Anchor owner: [GIGABYTE](../../../../memory-language/characters/gigabyte/gigabyte.md)
- Witness: [TYA](../../../../memory-language/characters/tya/tya.md)
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — warm amber, 2 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_306 words after the style block, budget 490. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Window-lit stairwell with seven-node tree and levelwise next links.

[OWNER:GIGABYTE] Gigabyte — chubby teal lizard-dinosaur, purple spines down the back, green glowing belly plate with a faint falling-dot pattern (no glyphs, no static, a soft self-glow that lights nothing), short arms, thick tail, crescent eyes; stop-motion puppet chibi proportions. — Gigabyte wires 2 to 3, then 4 to 5 to 6 to 7 across the next level.; Hunger-joy — mouth wide open in a grin, eyes crescent, belly forward, claws spread at the landing, rings spreading.

[WITNESS:TYA] Tya — small girl, high ponytail, pink hoodie open over a tee printed with a single letter T; round face, big dark eyes; the smallest frame; stop-motion puppet chibi proportions. — two paces in on the side wall at the plate's near edge, a loose brass rail sleeve in both hands; Shock — O-mouth, round eyes, whole body twisted toward the handrails clipping themselves into one another

[DATA] Tree [1,2,3,4,5,6,7] → four non-null next links: 2→3, 4→5, 5→6, 6→7.

[ODDITY] Each landing's handrail stretches sideways through empty air and clips itself into the next landing's rail as his ring passes beneath.

[TONE] steady craft, medium: warm even wash from the tall window over the well, dust hanging still in the shaft. Only TYA reacts; every other character holds their calm working expression.

[RUG] warm amber rug with 2 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one straight diagonal run of evenly spaced garden steps (O(n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Queue every level — the extra memory the next-links have already given you for free.)
```

## Recall probe (§15)
1. **Which room?** stairwell with perfect seven-node tree and green level links
2. **Who is in it, doing what?** a teal lizard mid-landing with rings in the floor, a big man measuring the well, a girl on the side wall
3. **What is impossible?** horizontal links reaching right neighbors without changing tree edges
4. **What does it mean?** walk the already-wired level; each node's next reaches the cousin, so wire left.next=right and right.next=cur.next.left, then drop to the leftmost

## Encoder notes
Both views show the full seven-node tree and exactly four non-null next links. The old three-pebble scene did not encode the source tree or result.
